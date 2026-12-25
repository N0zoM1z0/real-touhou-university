import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { clockText, GATES, ghostAt, Lap, LapEvent, readBest } from "../src/client/circuit";
import { Convoy, type Head } from "../src/client/convoy";
import { Drive, DriveEvent, STEAM_GREEN, type DriveWorld } from "../src/client/drive";
import { LocalPlayer } from "../src/client/player";
import { rideSheet, seen } from "../src/client/vehicles";
import { TRAIN_FROM, TRAIN_ID, TRAIN_TO, TRAIN_Y, trainAt } from "../src/shared/train";
import { COMMUTES } from "../src/shared/commute";
import { campusMinute } from "../src/shared/campus_clock";
import { CHARMS, charmOf, cleanKit, HORNS, hornOf, packKit } from "../src/shared/kit";
import { TownGrid } from "../src/shared/grid";
import type { NpcSystem } from "../src/shared/npc";
import { BinOp, Dir, encodePos, FLAG_MOVING, SNAPSHOT_ENTRY_BYTES, SNAPSHOT_HEADER_BYTES } from "../src/shared/protocol";
import { type RoomSocket, TownRoomEngine } from "../src/shared/room";
import { packDir, Ride, rideOf, RIDES, trickOf, TRICK_BOOST, TRICK_STALL } from "../src/shared/rides";

const DT = 1 / 30;
const OPEN: DriveWorld = { land: () => true, water: () => false };

/** A 9 wide lane of water at x = 10..15, walls at |y| > 4 and x < -4 or x > 40. */
const LAKE: DriveWorld = {
  land: (x, y) => Math.abs(Math.round(y)) <= 4 && Math.round(x) >= -4 && Math.round(x) <= 40 && (Math.round(x) < 10 || Math.round(x) > 15),
  water: (x, y) => Math.abs(Math.round(y)) <= 4 && Math.round(x) >= 10 && Math.round(x) <= 15,
};

function run(d: Drive, sec: number, ride: number, ix: number, iy: number, hold: boolean, world: DriveWorld): DriveEvent[] {
  const all: DriveEvent[] = [];
  for (let t = 0; t < sec; t += DT) {
    d.step(DT, ride, ix, iy, ix || (iy ? 0 : 1), iy, hold, world);
    all.push(...d.events);
  }
  return all;
}

describe("rides", () => {
  test("direction, ride and trick share a byte", () => {
    for (const dir of [Dir.Down, Dir.Left, Dir.Right, Dir.Up]) {
      for (let ride = 0; ride < 16; ride++) {
        const b = packDir(dir, ride, TRICK_BOOST | TRICK_STALL);
        expect([b & 3, rideOf(b), trickOf(b), b < 256]).toEqual([dir, ride, 3, true]);
      }
    }
  });

  test("nothing outruns what the server believes, whatever is held", () => {
    for (let ride = 1; ride < RIDES.length; ride++) {
      const d = new Drive();
      if (RIDES[ride]!.swim) d.start(12, 0);
      let seed = 7;
      let far = 0;
      for (let i = 0; i < 30 * 120; i++) {
        if (i % 9 === 0) seed = (seed * 48271) % 2147483647;
        const x = d.x;
        const y = d.y;
        d.step(DT, ride, (seed % 3) - 1, ((seed >> 4) % 3) - 1, 1, 0, seed % 5 < 3, LAKE, 1.2);
        far = Math.max(far, Math.hypot(d.x - x, d.y - y) / DT);
        expect(LAKE.land(d.x, d.y) || (RIDES[ride]!.water && LAKE.water(d.x, d.y))).toBe(true);
      }
      expect(far).toBeLessThanOrEqual(RIDES[ride]!.cap);
      expect(far).toBeGreaterThan(6.5);
    }
  });

  test("the broom drifts where the scooter turns", () => {
    const slide = (ride: number) => {
      const d = new Drive();
      run(d, 1.5, ride, 1, 0, false, OPEN);
      const x = d.x;
      run(d, 1.2, ride, 0, 1, false, OPEN);
      return d.x - x;
    };
    expect(slide(Ride.Broom)).toBeGreaterThan(2);
    expect(slide(Ride.Scooter)).toBeLessThan(1);
  });

  test("a full dash crosses water, a plain ride stops at the bank, and stopping half way sinks", () => {
    const d = new Drive();
    d.start(4, 0);
    run(d, 3, Ride.Broom, 1, 0, false, LAKE);
    expect(d.x).toBeLessThan(10);
    run(d, 0.9, Ride.Broom, 0, 0, true, LAKE);
    const crossing = run(d, 1.6, Ride.Broom, 1, 0, false, LAKE);
    expect(d.x).toBeGreaterThan(15.5);
    expect(crossing).toContain(DriveEvent.OverWater);
    expect(crossing).toContain(DriveEvent.Ashore);
    expect(crossing).not.toContain(DriveEvent.Sink);

    const s = new Drive();
    s.start(9, 0);
    run(s, 0.9, Ride.Broom, 0, 0, true, LAKE);
    run(s, 0.2, Ride.Broom, 1, 0, false, LAKE);
    expect(s.overWater).toBe(true);
    expect(run(s, 5, Ride.Broom, 0, 1, false, { land: () => false, water: (_x, y) => Math.abs(y) < 1 })).toContain(DriveEvent.Sink);
  });

  test("steam let go in the green is a jet, held too long it bursts", () => {
    const d = new Drive();
    while (d.charge < STEAM_GREEN[0] + 0.05) d.step(DT, Ride.Scooter, 0, 0, 1, 0, true, OPEN);
    d.step(DT, Ride.Scooter, 0, 0, 1, 0, false, OPEN);
    expect(d.power).toBe(1);
    expect(d.speed).toBeGreaterThan(12);
    const b = new Drive();
    expect(run(b, 2, Ride.Scooter, 0, 0, true, OPEN)).toContain(DriveEvent.Burst);
    expect(b.stall).toBeGreaterThan(0);
    expect(b.speed).toBe(0);
  });

  test("the orb leaves a wall faster than it arrived, and settles down in the end", () => {
    const d = new Drive();
    const box: DriveWorld = { land: (x, y) => Math.abs(x) < 5 && Math.abs(y) < 3, water: () => false };
    run(d, 0.8, Ride.Orb, 0, 0, true, box);
    const hits = run(d, 3, Ride.Orb, 0, 0, false, box).filter((e) => e === DriveEvent.Bounce).length;
    expect(hits).toBeGreaterThanOrEqual(3);
    run(d, 10, Ride.Orb, 0, 0, false, box);
    expect(d.active).toBe(false);
    // Not even in an alley one tile wide
    const alley = new Drive();
    const lane: DriveWorld = { land: (_x, y) => Math.abs(y) < 0.5, water: () => false };
    run(alley, 0.8, Ride.Orb, 0, 1, true, lane);
    run(alley, 8, Ride.Orb, 0, 0, false, lane);
    expect(alley.active).toBe(false);
  });

  test("being put somewhere else, or walking by click, ends the drive", () => {
    const grid = new TownGrid(REAL_WORLD);
    const p = new LocalPlayer({ x: -20, y: -6 });
    p.driveWorld = { land: (x, y) => grid.isWalkable(x, y), water: (x, y) => grid.isWater(x, y) };
    p.ride = Ride.Scooter;
    p.speed = 7;
    const step = (n: number) => {
      for (let i = 0; i < n; i++) p.stepFixed(DT, grid, 1, false, new Map(), () => {});
    };
    p.onKeyDown("d");
    step(20);
    expect(p.driving).toBe(true);
    expect(p.x).toBeGreaterThan(-18);
    p.snapTo(22, -10);
    p.onKeyUp("d");
    step(3);
    expect([p.x, p.y, p.drive.speed]).toEqual([22, -10, 0]);

    // Rolling to a stop ends in the middle of a tile
    p.snapTo(-20, -6);
    p.onKeyDown("d");
    step(20);
    p.onKeyUp("d");
    step(90);
    expect(p.driving).toBe(false);
    expect([p.x % 1, p.y % 1].map(Math.abs)).toEqual([0, 0]);
    // And locking the controls does the same at once
    p.onKeyDown("d");
    step(9);
    p.stepFixed(DT, grid, 1, true, new Map(), () => {});
    expect(p.driving).toBe(false);
    expect(Number.isInteger(p.x)).toBe(true);
  });

  test("the real map knows its water, and dry land is never water you can walk on by mistake", () => {
    const grid = new TownGrid(REAL_WORLD);
    let wet = 0;
    for (let y = -28; y < 28; y++) for (let x = -40; x < 48; x++) {
      if (!grid.isWater(x, y)) continue;
      wet++;
      expect(grid.isWalkable(x, y)).toBe(false);
    }
    expect(wet).toBeGreaterThan(300);
  });

  test("the server believes a ride across the lake, even in bunched packets, and nobody walking on it", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => now);
    const sent: number[] = [];
    const sock: RoomSocket = {
      sendText: () => {},
      sendBinary: (m) => void sent.push((m instanceof Uint8Array ? m : new Uint8Array(m))[0]!),
      close: () => {},
    };
    const state = room.onOpen(sock);
    room.onMessage(sock, JSON.stringify({ t: "hello", name: "Rider", roomId: "outside", x: -27, y: 2, dir: Dir.Right }));
    sent.length = 0;
    const grid = new TownGrid(REAL_WORLD);
    const world: DriveWorld = { land: (x, y) => grid.isWalkable(x, y), water: (x, y) => grid.isWater(x, y) };
    const d = new Drive();
    d.start(state.x, state.y);
    let held: Array<ReturnType<typeof encodePos>> = [];
    for (let i = 0; i < 30 * 4; i++) {
      now += 1000 / 30;
      d.step(DT, Ride.Broom, i < 25 ? 0 : 1, 0, 1, 0, i < 25, world, 1.2);
      if (i % 2) held.push(encodePos(d.x, d.y, packDir(Dir.Right, Ride.Broom, 1), FLAG_MOVING));
      if (i % 10 === 9) {
        for (const m of held) room.onMessage(sock, m);
        held = [];
      }
    }
    expect(sent.filter((op) => op === BinOp.Correct)).toEqual([]);
    expect(state.x).toBeGreaterThan(-1);

    // The same place on foot is refused
    state.x = state.cellX = -4;
    state.y = state.cellY = 2;
    now += 1000;
    room.onMessage(sock, encodePos(-5, 2, packDir(Dir.Left, Ride.Foot), FLAG_MOVING));
    expect(sent).toContain(BinOp.Correct);
    expect(state.x).toBe(-4);
  });

  test("a train follows the path of its leader, bends with it, and closes up when somebody lets go", () => {
    const c = new Convoy();
    const at = new Map<number, Head>([[1, { x: 0, y: 0, dir: Dir.Right, ride: Ride.Orb }]]);
    for (const id of [2, 3, 4]) at.set(id, { x: 0, y: 0, dir: Dir.Right, ride: Ride.Tow });
    const lead = at.get(1)!;
    let now = 0;
    const go = (n: number, dx: number, dy: number, dir: Dir) => {
      for (let i = 0; i < n; i++) {
        lead.x += dx;
        lead.y += dy;
        lead.dir = dir;
        c.update((now += 16), (id) => at.get(id) ?? null, [1]);
      }
    };
    c.link(2, 1, now);
    c.link(3, c.tail(1), now);
    go(60, 0.1, 0, Dir.Right);
    c.link(4, c.tail(2), now);
    expect(c.train(1)).toEqual([2, 3, 4]);
    // Round a corner: the last ones are still on the old road
    go(20, 0, 0.1, Dir.Up);
    const [a, b, d] = c.places;
    expect(a!.x).toBeCloseTo(6, 1);
    expect(a!.y).toBeGreaterThan(0.5);
    expect(d!.y).toBeCloseTo(0, 1);
    expect(d!.dir).toBe(Dir.Right);
    expect(Math.hypot(a!.x - b!.x, a!.y - b!.y)).toBeLessThan(1.2);

    // Nobody can end up behind themselves
    c.link(1, 4, now);
    expect(c.aheadOf(1)).toBeNull();
    c.unlink(3);
    go(1, 0, 0, Dir.Up);
    expect(c.train(1)).toEqual([2, 4]);
    // Two who grabbed the same person are put in a row
    c.link(3, 1, now);
    go(1, 0, 0, Dir.Up);
    expect(c.places.length).toBe(3);
    expect(new Set(c.places.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)).size).toBe(3);
    // No word for a while
    now += 12_000;
    go(1, 0, 0, Dir.Up);
    expect(c.places.length).toBe(0);
  });

  test("a passenger is only as fast as a ride while there is somebody to hold on to", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => now);
    const join = (x: number) => {
      const got = { corrected: 0, text: "" };
      const sock: RoomSocket = {
        sendText: (t) => void (got.text += t),
        sendBinary: (m) => {
          const u = m instanceof Uint8Array ? m : new Uint8Array(m);
          if (u[0] === BinOp.Correct) got.corrected++;
          got.text += new TextDecoder().decode(u);
        },
        close: () => {},
      };
      const state = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: `P${x}`, roomId: "outside", x, y: -6, dir: Dir.Right }));
      return { got, sock, state };
    };
    const lead = join(-22);
    const pal = join(-24);
    const say = (who: typeof lead, x: number, ride: number) => room.onMessage(who.sock, encodePos(x, -6, packDir(Dir.Right, ride), FLAG_MOVING));
    const hold = (who: typeof lead, to: number, a = 1) => {
      now += 400;
      room.onMessage(who.sock, JSON.stringify({ t: "play", k: "hitch", x: 0, y: 0, a, to }));
    };
    // Nobody to hold on to: they are not riding anything
    hold(pal, lead.state.id);
    expect(pal.state.hitch).toBe(0);
    now += 100;
    say(lead, lead.state.x, Ride.Scooter);
    hold(pal, lead.state.id);
    expect(pal.state.hitch).toBe(lead.state.id);
    // No circles
    hold(lead, pal.state.id);
    expect(lead.state.hitch).toBe(0);
    const from = pal.state.x;
    for (let i = 1; i <= 10; i++) {
      now += 66;
      say(lead, lead.state.x + 1, Ride.Scooter);
      say(pal, pal.state.x + 1, Ride.Tow);
    }
    expect(pal.got.corrected).toBe(0);
    expect(pal.state.x).toBe(from + 10);
    expect(pal.state.ride).toBe(Ride.Tow);
    now += 200;
    for (let i = 0; i < 3; i++) room.tick();
    expect(lead.got.text).toContain('"k":"hitch"');
    // They let go, and are on foot again whatever they claim
    hold(pal, 0, 0);
    say(pal, pal.state.x, Ride.Tow);
    expect(pal.state.ride).toBe(Ride.Foot);
  });

  test("Genjii crawls on land, flies through water and never sinks; the UFO turns corners at full speed", () => {
    const d = new Drive();
    d.start(8, 0);
    expect(run(d, 1.2, Ride.Genjii, 1, 0, false, LAKE)).toContain(DriveEvent.OverWater);
    expect(run(d, 2, Ride.Genjii, 0, 0, false, LAKE)).not.toContain(DriveEvent.Sink);
    const sea: DriveWorld = { land: () => false, water: () => true };
    run(d, 2, Ride.Genjii, 1, 0, false, sea);
    expect(d.speed).toBeGreaterThan(10);
    const dry = new Drive();
    const said = run(dry, 1, Ride.Genjii, 1, 0, true, OPEN);
    expect(dry.speed).toBeLessThan(2.6);
    expect(said.filter((e) => e === DriveEvent.Story)).toHaveLength(1);

    const u = new Drive();
    run(u, 0.9, Ride.Ufo, 0, 0, true, OPEN);
    run(u, 0.1, Ride.Ufo, 1, 0, false, OPEN);
    const v = u.speed;
    u.step(DT, Ride.Ufo, 0, 1, 0, 1, false, OPEN);
    expect(u.vy).toBeGreaterThan(v - 0.1);
    expect(u.vx).toBe(0);
  });

  test("a UFO is something, and the same thing for a while, to whoever looks", () => {
    expect(seen(Ride.Broom, 5, 0)).toBe(Ride.Broom);
    const forms = new Set<number>();
    for (let id = 0; id < 60; id++) {
      const a = seen(Ride.Ufo, id, 1000);
      expect(a).toBe(seen(Ride.Ufo, id, 1500));
      expect(rideSheet(a)).toMatch(/^rides\/ufo[0-5]\.png$/);
      forms.add(a);
    }
    expect(forms.size).toBeGreaterThan(3);
  });

  test("residents ride in the barrow, and are put down on dry land when it is gone", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const heard: string[] = [];
    const sock: RoomSocket = { sendText: (t) => void heard.push(t), sendBinary: (m) => void heard.push(new TextDecoder().decode(m instanceof Uint8Array ? m : new Uint8Array(m))), close: () => {} };
    const me = room.onOpen(sock);
    room.onMessage(sock, JSON.stringify({ t: "hello", name: "Rin", roomId: "outside", x: -20, y: -6, dir: Dir.Right }));
    const sys = (room as unknown as { npcSystem: NpcSystem }).npcSystem;
    const free = [...sys.npcs.values()].filter((n) => sys.isFree(n));
    expect(free.length).toBeGreaterThan(3);
    const npc = free[0]!;
    npc.x = npc.fromX = npc.toX = me.x + 1;
    npc.y = npc.fromY = npc.toY = me.y;
    const ask = (to: number) => {
      now += 400;
      room.onMessage(sock, JSON.stringify({ t: "play", k: "hitch", x: 0, y: 0, a: 3, to }));
    };
    const push = (ride: number, x = me.x) => {
      now += 200;
      room.onMessage(sock, encodePos(x, me.y, packDir(Dir.Right, ride), FLAG_MOVING));
      room.tick();
    };
    ask(npc.id);
    expect(sys.carried.size).toBe(0);
    push(Ride.Barrow);
    ask(npc.id);
    expect(sys.carried.get(npc.id)).toBe(me.id);
    push(Ride.Barrow, me.x + 1);
    push(Ride.Barrow, me.x + 1);
    expect([npc.x, npc.y]).toEqual([me.x, me.y]);
    expect(sys.isFree(npc)).toBe(false);
    // Off the barrow: out they come
    push(Ride.Foot);
    push(Ride.Foot);
    expect(sys.carried.size).toBe(0);
    expect(new TownGrid(REAL_WORLD).isWalkable(Math.round(npc.x), Math.round(npc.y))).toBe(true);
    const news = heard.join("").match(/"k":"hitch"[^}]*"a":\d/g)!.map((m) => m.slice(-1));
    expect(news[0]).toBe("1");
    expect(news.at(-1)).toBe("0");
    for (let i = 0; i < 30; i++) push(Ride.Foot);
  });
});

describe("campus circuit", () => {
  /** Along the gates at `v` tiles a second. */
  const lapTo = (lap: Lap, stops: ReadonlyArray<readonly [number, number]>, from: { t: number; x: number; y: number }, v = 7): LapEvent[] => {
    const seen: LapEvent[] = [];
    for (const [tx, ty] of stops) {
      const d = Math.hypot(tx - from.x, ty - from.y);
      const n = Math.max(1, Math.ceil(d / (v / 60)));
      const [sx, sy] = [from.x, from.y];
      for (let i = 1; i <= n; i++) {
        from.t += 1000 / 60;
        from.x = sx + ((tx - sx) * i) / n;
        from.y = sy + ((ty - sy) * i) / n;
        const e = lap.update(from.t, from.x, from.y, true);
        if (e !== LapEvent.None) seen.push(e);
      }
    }
    return seen;
  };
  const LOOP = [[-14, -6], [-1, -5], [-1, 16], [-27, 16], [-27, -6], [-14, -6]] as const;
  const FULL = [LapEvent.Start, LapEvent.Gate, LapEvent.Gate, LapEvent.Gate, LapEvent.Finish];

  test("counts either way about, keeps the time, and leaves a ghost on the same road", () => {
    for (const stops of [LOOP, [...LOOP].reverse()]) {
      const lap = new Lap();
      const at = { t: 1000, x: -18, y: -6 };
      if (stops !== LOOP) at.x = -10;
      expect(lapTo(lap, stops, at)).toEqual(FULL);
      expect(lap.time).toBeGreaterThan(10_000);
      expect(lap.time).toBeLessThan(16_000);
      const best = { ms: lap.time, path: lap.path };
      expect(readBest(JSON.stringify(best))).toEqual(best);
      const half = ghostAt(best, lap.time / 2)!;
      expect(half.y).toBeGreaterThan(12);
      expect(ghostAt(best, lap.time + 5000)).toBeNull();
    }
  });

  test("a gate left out, a warp or getting off is not a lap", () => {
    const cut = new Lap();
    expect(lapTo(cut, [[-14, -6], [-1, -5], [-1, 5], [-1, -5], [-14, -6]], { t: 0, x: -18, y: -6 })).toEqual([LapEvent.Start, LapEvent.Gate]);
    const warp = new Lap();
    const at = { t: 0, x: -18, y: -6 };
    lapTo(warp, [[-14, -6], [-1, -5], [-1, 5]], at);
    expect(warp.update(at.t + 16, -14, 16, true)).toBe(LapEvent.Lost);
    const off = new Lap();
    const on = { t: 0, x: -18, y: -6 };
    lapTo(off, [[-14, -6]], on);
    expect(off.update(on.t + 16, on.x, on.y, false)).toBe(LapEvent.Lost);
    expect(off.running).toBe(false);
  });

  test("every gate can be reached, the times read well, and spoiled records are ignored", () => {
    const grid = new TownGrid(REAL_WORLD);
    for (const g of GATES) expect(grid.isWalkable(g.x, g.y)).toBe(true);
    for (let i = 0; i < GATES.length; i++) {
      const [a, b] = [GATES[i]!, GATES[(i + 1) % GATES.length]!];
      expect(grid.findPath(a.x, a.y, b.x, b.y, 0, false, grid.width * grid.height)).not.toBeNull();
    }
    expect([clockText(41_360), clockText(61_000), clockText(9_990)]).toEqual(["0:41.3", "1:01.0", "0:09.9"]);
    for (const bad of [null, "", "{", "[]", '{"ms":1,"path":[]}', '{"ms":9000,"path":[1]}', '{"ms":9000,"path":[1,"x"]}']) expect(readBest(bad)).toBeNull();
  });
});

describe("the abandoned train", () => {
  test("waits, runs over open ground from gap to gap, and is gone between times", () => {
    const grid = new TownGrid(REAL_WORLD);
    for (let x = Math.ceil(TRAIN_FROM); x < TRAIN_TO; x++) expect(grid.isWalkable(x, TRAIN_Y)).toBe(true);
    expect(trainAt(10)).toBeNull();
    let last = -Infinity;
    let still = 0;
    let ran = 0;
    for (let t = 60; t < 260; t += 0.1) {
      const p = trainAt(t);
      if (!p) continue;
      expect(p.x).toBeGreaterThanOrEqual(last);
      if (last > -Infinity) expect(p.x - last).toBeLessThan(0.95);
      last = p.x;
      if (p.moving) ran += 0.1;
      else still += 0.1;
    }
    expect(last).toBeGreaterThan(TRAIN_TO + 5);
    expect(still).toBeGreaterThan(12);
    expect(ran).toBeLessThan(20);
    expect(trainAt(250)).toBeNull();
    expect(trainAt(262)).not.toBeNull();
  });

  test("passengers sit in a row on the roof, and only while it is there does the server carry them", () => {
    const c = new Convoy();
    for (const id of [5, 6, 7]) c.link(id, TRAIN_ID, 0);
    c.update(1, (id) => (id === TRAIN_ID ? { x: -20, y: TRAIN_Y, dir: Dir.Right, ride: Ride.Boat } : { x: 0, y: 0, dir: Dir.Down, ride: Ride.Tow }), [TRAIN_ID]);
    expect(c.places.map((p) => p.ride)).toEqual([Ride.Roof, Ride.Roof, Ride.Roof]);
    expect(c.places[0]!.x).toBeGreaterThan(c.places[1]!.x);

    let now = 1_000_000;
    const start = now;
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => now);
    let corrected = 0;
    const sock: RoomSocket = { sendText: () => {}, sendBinary: (m) => void ((m instanceof Uint8Array ? m : new Uint8Array(m))[0] === BinOp.Correct && corrected++), close: () => {} };
    const me = room.onOpen(sock);
    room.onMessage(sock, JSON.stringify({ t: "hello", name: "Hobo", roomId: "outside", x: -30, y: -5, dir: Dir.Right }));
    const hold = () => room.onMessage(sock, JSON.stringify({ t: "play", k: "hitch", x: 0, y: 0, a: 1, to: TRAIN_ID }));
    now = start + 20_000;
    hold();
    expect(me.hitch).toBe(0);
    now = start + 75_000;
    hold();
    expect(me.hitch).toBe(TRAIN_ID);
    for (let t = 76; t < 60 + 3 + 16 + 7.4; t += 0.066) {
      now = start + t * 1000;
      // As far behind as a slow connection would have it
      const at = trainAt(t - 0.25)!;
      room.onMessage(sock, encodePos(at.x - 1.3, TRAIN_Y, packDir(Dir.Right, Ride.Tow), FLAG_MOVING));
    }
    expect(corrected).toBe(0);
    expect(me.x).toBeGreaterThan(20);
    now = start + 150_000;
    room.onMessage(sock, encodePos(me.x, TRAIN_Y, packDir(Dir.Right, Ride.Tow), FLAG_MOVING));
    expect(me.ride).toBe(Ride.Foot);
  });

  test("whoever is pulled over water is on skis, and Unzan's fist is not a push", () => {
    const c = new Convoy();
    c.link(2, 1, 0);
    const boat: Head = { x: 0, y: 0, dir: Dir.Right, ride: Ride.Boat };
    const pal: Head = { x: 0, y: 0, dir: Dir.Right, ride: Ride.Tow };
    for (let i = 0; i < 90; i++) {
      boat.x += 0.1;
      c.update(i, (id) => (id === 1 ? boat : pal), [1], (x) => x > 2);
    }
    expect(c.places[0]!.ride).toBe(Ride.Ski);
    expect(boat.x - c.places[0]!.x).toBeGreaterThan(2.4);
    const d = new Drive();
    run(d, 1, Ride.Unzan, 0, 0, true, OPEN);
    expect(run(d, 0.1, Ride.Unzan, 0, 0, false, OPEN)).toEqual([DriveEvent.Punch]);
    expect(d.speed).toBe(0);
    expect(d.power).toBe(1);
  });
});

describe("the garage", () => {
  test("the server passes on what is on the shelf and nothing else, and honks with that horn", () => {
    let now = 5_000_000;
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => now);
    const heard: Array<Record<string, unknown>> = [];
    const join = (log: boolean, kit?: number) => {
      const hear = (t: string) => void (log && t && heard.push(...[JSON.parse(t)].flat()));
      // Events ride along behind the snapshot
      const sendBinary = (m: ArrayBuffer | Uint8Array) => {
        const b = m instanceof Uint8Array ? m : new Uint8Array(m);
        if (b[0] !== BinOp.Snapshot) return;
        const n = new DataView(b.buffer, b.byteOffset).getUint16(SNAPSHOT_HEADER_BYTES - 2, true);
        hear(new TextDecoder().decode(b.slice(SNAPSHOT_HEADER_BYTES + n * SNAPSHOT_ENTRY_BYTES)));
      };
      const sock: RoomSocket = { sendText: hear, sendBinary, close: () => {} };
      const st = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: "Kappa", roomId: "outside", x: 0, y: 0, dir: Dir.Down, vw: 30, vh: 20, kit }));
      return { sock, st };
    };
    join(true);
    const painter = join(false, packKit(4, 2, 3));
    expect(painter.st.kit).toBe(packKit(4, 2, 3));
    const step = () => { now += 400; room.tick(); };
    step();
    step();
    expect(heard.some((m) => m.t === "meta" && m.id === painter.st.id && m.kit === packKit(4, 2, 3))).toBe(true);
    room.onMessage(painter.sock, JSON.stringify({ t: "play", k: "horn", x: 0, y: 0, a: 5 }));
    step();
    expect(heard.some((m) => m.k === "horn")).toBe(false);
    painter.st.ride = Ride.Scooter;
    room.onMessage(painter.sock, JSON.stringify({ t: "play", k: "horn", x: 0, y: 0, a: 5 }));
    step();
    expect(heard.find((m) => m.k === "horn")).toMatchObject({ id: painter.st.id, a: 3 });
    room.onMessage(painter.sock, JSON.stringify({ t: "play", k: "crash", x: 0, y: 0 }));
    step();
    expect(heard.some((m) => m.k === "crash")).toBe(false);
    for (const junk of [-1, 1e9, NaN, "7", null, 7 << 3, 7 << 6]) {
      const k = cleanKit(junk);
      expect(charmOf(k)).toBeLessThan(CHARMS.length);
      expect(hornOf(k)).toBeLessThan(HORNS.length);
    }
  });
});

describe("residents on rides", () => {
  test("each sets off once a day, gets there, and Marisa is late but back at her desk", () => {
    const grid = new TownGrid(REAL_WORLD);
    for (const c of COMMUTES) for (const l of c.legs) expect(grid.isWalkable(l.x, l.y)).toBe(true);
    let now = 9_000_000;
    const start = now;
    // The same day every time
    const dice = Math.random;
    let seed = 9;
    Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    // The campus sleeps while nobody is on it
    room.onOpen({ sendText: () => {}, sendBinary: () => {}, close: () => {} });
    const { npcSystem } = room;
    const said: string[] = [];
    const say = (room as unknown as { commuters: { hooks: { say(id: number, t: string): void } } }).commuters.hooks;
    say.say = (_id, t) => void said.push(t);
    const rode = new Map<string, Set<number>>();
    let desk = 0;
    const marisa = npcSystem.byChar("marisa")[0]!;
    // 07:50 to 17:30, at a slow server's pace
    for (; now < start + 420_000; now += 100) {
      room.tick();
      for (const n of npcSystem.npcs.values()) {
        const ride = rideOf((room as unknown as { store: { poseDir: Uint8Array } }).store.poseDir[n.id]!);
        if (ride) rode.set(n.charId, (rode.get(n.charId) ?? new Set()).add(ride));
      }
      const minute = campusMinute((now - start) / 1000);
      if (minute > 10 * 60 + 15 && minute < 10 * 60 + 20 && !marisa.absent && Math.hypot(marisa.x + 31, marisa.y - 18) > 3) desk++;
    }
    Math.random = dice;
    for (const c of COMMUTES) {
      expect([...(rode.get(c.who) ?? [])]).toEqual([c.ride]);
      expect(said.filter((t) => t === c.end).length).toBe(1);
    }
    expect(desk).toBeGreaterThan(3);
    expect(marisa.absent || (marisa.x === marisa.homeX && marisa.y === marisa.homeY)).toBe(true);
    // Whatever else they are up to by half past five, it is not that
    const { commuters } = room as unknown as { commuters: { has(id: number): boolean } };
    for (const c of COMMUTES) expect(npcSystem.byChar(c.who).some((n) => commuters.has(n.id))).toBe(false);
    // A whole day, on a machine that may be busy
  }, 30_000);
});
