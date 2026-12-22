import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Convoy } from "../src/client/convoy";
import { RIG } from "../src/client/giant_rig";
import { carries, Giant, GIANT_AT, GIANT_ID, GIANT_ROUND, giantAt, giantBegins, GiantPump, onGiant, PUMP_LEAK_MS, PUMPS } from "../src/shared/giant";
import { TownGrid } from "../src/shared/grid";
import { BinOp, Dir, encodePos, FLAG_MOVING } from "../src/shared/protocol";
import { packDir, Ride, rideSpec } from "../src/shared/rides";
import { type RoomSocket, TownRoomEngine } from "../src/shared/room";
import type { ToyEvent } from "../src/shared/toys";

describe("Hisoutensoku's walk", () => {
  test("goes from plinth to lake and home without a jump, and never faster than a passenger may be carried", () => {
    const grid = new TownGrid(REAL_WORLD);
    expect(giantAt(-1)).toBeNull();
    expect(giantAt(GIANT_ROUND)).toBeNull();
    let last = giantAt(0)!;
    expect([last.x, last.y, last.phase]).toEqual([GIANT_AT.x, GIANT_AT.y, Giant.Stir]);
    const seen = new Set<Giant>([last.phase]);
    const trodden = new Set<number>();
    for (let t = 0.05; t < GIANT_ROUND; t += 0.05) {
      const p = giantAt(t)!;
      seen.add(p.phase);
      expect(Math.hypot(p.x - last.x, p.y - last.y)).toBeLessThan(1.3);
      expect(Math.abs(p.z - last.z)).toBeLessThan(40);
      if (carries(p)) expect(Math.hypot(p.x - last.x, p.y - last.y) / 0.05).toBeLessThan(rideSpec(Ride.Tow).cap);
      // The road it walks is one that people can walk, so nobody has to be fetched out of a wall
      if (p.phase === Giant.Walk && !grid.isWalkable(Math.round(p.x), Math.round(p.y))) trodden.add(Math.round(p.x));
      if (p.phase === Giant.Stand || p.phase === Giant.Salute) expect(grid.isWalkable(Math.round(p.x), Math.round(p.y))).toBe(true);
      if (p.phase === Giant.Lake) expect(grid.isWater(Math.round(p.x), Math.round(p.y))).toBe(true);
      last = p;
    }
    expect(seen.size).toBe(10);
    // One lamp post, which it steps over
    expect(trodden.size).toBeLessThan(2);
    expect([last.x, last.y]).toEqual([GIANT_AT.x, GIANT_AT.y]);
    expect(last.air).toBeCloseTo(1, 1);
  });

  test("only takes passengers who are near, and none once it has a hole in it", () => {
    const t = giantBegins(Giant.Walk) + 3;
    const p = giantAt(t)!;
    expect(onGiant(t, p.x + 1, p.y - 1, 0)).toBe(true);
    expect(onGiant(t, p.x + 6, p.y, 0.5)).toBe(false);
    expect(carries(giantAt(giantBegins(Giant.Leak) + 0.1))).toBe(false);
    const loose = giantAt(giantBegins(Giant.Loose) + 2)!;
    expect(onGiant(giantBegins(Giant.Loose) + 2, loose.x, loose.y, 3)).toBe(false);
  });

  test("the pump leaks when nobody works it, and has nothing to do while it is out", () => {
    const g = new GiantPump();
    for (let i = 1; i < PUMPS; i++) {
      expect(g.stroke(i * 0.3)).toBe(true);
      expect(g.pumps).toBe(i);
    }
    g.stroke(3 + PUMP_LEAK_MS / 1000 + 1);
    expect([g.pumps, g.trips]).toEqual([1, 0]);
    let at = 20;
    while (g.trips === 0) g.stroke((at += 0.3));
    expect(g.wokeAt).toBeCloseTo(at);
    expect(g.stroke(at + 30)).toBe(false);
    expect(g.stroke(at + GIANT_ROUND + 1)).toBe(true);
  });

  test("every passenger has a place, and every part of it is on the sheet", () => {
    const c = new Convoy();
    for (const id of [5, 6]) c.link(id, GIANT_ID, 0);
    c.update(1, (id) => ({ x: 3, y: 13, dir: Dir.Left, ride: id === GIANT_ID ? Ride.Boat : Ride.Tow }), [GIANT_ID]);
    expect(c.places.map((p) => [p.id, p.root])).toEqual([[5, GIANT_ID], [6, GIANT_ID]]);
    for (const [sx, , w, , x] of Object.values(RIG)) expect(sx + w <= 256 && x + w <= 98).toBe(true);
  });
});

describe("Hisoutensoku on the server", () => {
  function campus() {
    const clock = { now: 1_000_000 };
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => clock.now);
    const join = (x: number, y: number) => {
      const heard: ToyEvent[] = [];
      const box = { corrected: 0 };
      const read = (m: string) => {
        const msg = JSON.parse(m) as { t: string } & ToyEvent;
        if (msg.t === "play" && msg.k === "giant") heard.push(msg);
      };
      const sock: RoomSocket = { sendText: read, sendBinary: (m) => void ((m instanceof Uint8Array ? m : new Uint8Array(m))[0] === BinOp.Correct && box.corrected++), close: () => {} };
      const me = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: "Pal", roomId: "outside", x, y, dir: Dir.Up }));
      return { me, heard, box, sock, say: (m: object) => room.onMessage(sock, JSON.stringify({ t: "play", x: 0, y: 0, ...m })) };
    };
    const pass = (ms: number) => {
      clock.now += ms;
      room.tick(ms / 1000, clock.now);
    };
    return { clock, start: clock.now, room, join, pass };
  }

  test("friends pump together, the whole campus hears it wake, and so does whoever comes later", () => {
    const { join, pass, clock, start } = campus();
    const a = join(38, 19);
    const b = join(40, 19);
    const far = join(-20, -20);
    pass(1000);
    far.say({ k: "giant" });
    pass(300);
    expect(a.heard.length + far.heard.length).toBe(0);
    for (let i = 0; i < PUMPS; i++) {
      (i % 2 ? a : b).say({ k: "giant" });
      // Two at once is one each, and one of them leaning on the key is not
      if (i === 3) a.say({ k: "giant" });
      pass(150);
    }
    expect(a.heard.map((e) => e.a)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]);
    expect(b.heard.length).toBe(PUMPS);
    expect(far.heard.map((e) => [e.a, e.to])).toEqual([[0, 1]]);
    expect(far.heard[0]!.at).toBeGreaterThan(1);
    expect(far.heard[0]!.at! * 1000).toBeLessThan(clock.now - start);
    pass(12_000);
    a.say({ k: "giant" });
    pass(200);
    expect(a.heard.length).toBe(PUMPS);
    const late = join(0, -14);
    expect(late.heard.map((e) => [e.id, e.a, e.to, e.at])).toEqual([[0, 0, 1, far.heard[0]!.at!]]);
  });

  test("a passenger is carried over the press and into the lake, and not a moment longer than it is there", () => {
    const { join, pass, clock, room } = campus();
    const { me, box, say, sock, heard } = join(39, 19);
    say({ k: "hitch", a: 1, to: GIANT_ID });
    expect(me.hitch).toBe(0);
    pass(1000);
    for (let i = 0; i < PUMPS; i++) {
      say({ k: "giant" });
      pass(300);
    }
    const woke = 1_000_000 + heard.at(-1)!.at! * 1000;
    pass(400);
    say({ k: "hitch", a: 1, to: GIANT_ID });
    expect(me.hitch).toBe(GIANT_ID);
    const end = giantBegins(Giant.Leak);
    for (let t = (clock.now - woke) / 1000; t < end; t += 0.066) {
      clock.now = woke + t * 1000;
      const at = giantAt(Math.max(0, t - 0.25))!;
      room.onMessage(sock, encodePos(at.x, at.y, packDir(Dir.Down, Ride.Tow), FLAG_MOVING));
    }
    expect(box.corrected).toBe(0);
    expect(me.x).toBeLessThan(0);
    clock.now = woke + (giantBegins(Giant.Loose) + 3) * 1000;
    room.onMessage(sock, encodePos(me.x, me.y, packDir(Dir.Down, Ride.Tow), 0));
    // Nothing under them but water now
    expect(box.corrected).toBe(1);
  });
});
