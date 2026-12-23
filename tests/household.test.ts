import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { setCampusEpoch } from "../src/shared/campus_clock";
import { boardAt, BOARDS, CAKE, cakeAt, Mop, nearest, ROW0, ROWS, VASE_Y, VASES } from "../src/shared/cloth";
import { TownGrid } from "../src/shared/grid";
import { along, choreAt, DOWN_SEC, Hare, hareAt, HARES, HOLE, LINE, MARCH_LEN, marchAt, sinceHole } from "../src/shared/hares";
import { type HouseField, Household, Oops, type Tenant } from "../src/shared/household";
import { buildInteriorWorldData, getInteriorById } from "../src/shared/interiors";
import { Keep, keptAt, LOOP_SEC, PAUSE_SEC, POINTS } from "../src/shared/keeps";
import { GARDEN } from "../src/shared/lost";
import { CORRIDOR, PERIOD } from "../src/shared/moon";
import { bedOf, FLIGHT, FUTONS, Hush, MATS, Pillow, SLEEPERS } from "../src/shared/pillows";
import { decodeSnapshot, Dir } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";
import { LONGEST, spinSec, Wrap } from "../src/shared/wraps";

const gridOf = (id: string) => new TownGrid(buildInteriorWorldData(getInteriorById(id)!) as never);
/** Server seconds at a time of the campus day, which begins at 07:50 and is sixteen minutes long. */
const at = (hour: number) => (((hour * 60 - 470 + 1440) % 1440) / 1440) * 960;

type Soul = { -readonly [K in keyof Tenant]: Tenant[K] };

function home(hour = 10) {
  const said: Array<ToyEvent & { room: string }> = [];
  const souls: Soul[] = [];
  const family = { reisen: { x: 24, y: 16 }, kaguya: { x: 14, y: 18 } as { x: number; y: number } | null };
  const f: HouseField = { souls: (room) => souls.filter((s) => s.roomId === room), tell: (room, ev) => void said.push({ ...ev, room }), host: (who) => family[who] };
  const h = new Household(f);
  let now = 100_000;
  let clock = at(hour);
  return {
    h, said, souls, family,
    clock: () => clock,
    now: () => now,
    join(id: number, x: number, y: number, roomId = GARDEN): Soul {
      const s = { id, skinIdx: id, roomId, x, y, dir: Dir.Right };
      souls.push(s);
      return s;
    },
    ask: (s: Soul, k: ToyAsk["k"], a = 0, to = 0) => h.ask(s, { k, x: s.x, y: s.y, a, to }, clock, now),
    run(sec: number, each?: (dt: number) => void) {
      for (let t = 0; t < sec; t += 0.066) {
        now += 66;
        clock += 0.066;
        each?.(0.066);
        h.tick(0.066, clock, now);
      }
    },
    of: (k: string, a?: number) => said.filter((e) => e.k === k && (a === undefined || e.a === a)),
  };
}

describe("The day of a rabbit", () => {
  setCampusEpoch(null, null);
  const g = gridOf(GARDEN);

  test("wherever they are, one can stand there too", () => {
    for (let hour = 0; hour < 24; hour += 0.02) for (let k = 0; k < HARES; k++) {
      const p = hareAt(k, at(hour));
      const free = [0, 1, -1].some((dx) => [0, 1, -1].some((dy) => g.isWalkable(Math.round(p.x) + dx, Math.round(p.y) + dy)));
      expect(free, `${k} at ${hour}: ${p.x}, ${p.y}`).toBe(true);
    }
  });

  test("the washing is hung over dry land, and the march goes nowhere it could not", () => {
    for (let x = LINE.x0; x <= LINE.x1; x++) expect(g.isWalkable(x, LINE.y)).toBe(true);
    for (let s = 0; s <= MARCH_LEN; s += 0.25) expect(g.isWalkable(Math.round(along(s).x), Math.round(along(s).y))).toBe(true);
    expect(along(MARCH_LEN)).toMatchObject({ x: HOLE.x, y: HOLE.y });
  });

  test("everybody behind Tewi goes in, in order, and there is time for it before the next march", () => {
    expect(marchAt(at(10))).toBeNull();
    expect(marchAt(at(16.1))).not.toBeNull();
    const last = marchAt(at(16) + 39.9)!;
    expect(last.n).toBe(0);
    for (let k = 1; k <= HARES + 3; k++) expect(sinceHole(last.s, k)).toBeGreaterThan(DOWN_SEC);
    expect(sinceHole(20, 1)).toBeGreaterThan(sinceHole(20, 2));
  });
});

describe("Do as the front one does", () => {
  test("they come one at a time, all nine, and only to somebody who is going somewhere", () => {
    const t = home();
    const s = t.join(7, 9, 10);
    t.run(4);
    expect(t.of("hare")).toHaveLength(0);
    t.run(12, () => void (s.x = 9 + Math.sin(t.now() / 700) * 3));
    Object.assign(s, { x: 20, y: 16 });
    t.run(14, () => void (s.x = 20 + Math.sin(t.now() / 700) * 3));
    const joins = t.of("hare", Hare.Join);
    expect(joins).toHaveLength(HARES);
    expect(new Set(joins.map((e) => e.to)).size).toBe(HARES);
    expect(joins.map((e) => e.tx)).toEqual([...Array(HARES).keys()]);
    // And whoever comes in now sees the same row
    expect(t.h.greet(GARDEN, t.now()).map((e) => e.to)).toEqual(joins.map((e) => e.to));
    t.ask(s, "hare", Hare.Bow);
    expect(t.of("hare", Hare.Bow)).toHaveLength(1);
    t.run(5, () => void (s.x = 9 + Math.sin(t.now() / 700) * 3));
    expect(t.of("hare", Hare.Join)).toHaveLength(HARES);
  });

  test("nobody asleep gets up for this", () => {
    const t = home(13.2);
    const s = t.join(1, 22, 17);
    t.run(12, () => void (s.x = 22 + Math.sin(t.now() / 700) * 2));
    expect(t.of("hare")).toHaveLength(0);
  });

  test("two rows that meet are nine rabbits still", () => {
    const t = home();
    const a = t.join(1, 7, 10), b = t.join(2, 22, 16.5);
    t.run(30, () => {
      a.x = 8 + Math.sin(t.now() / 700) * 2;
      b.x = 22 + Math.sin(t.now() / 700) * 2;
    });
    const p = [...t.h.hares.lines.get(1)!.order], q = [...t.h.hares.lines.get(2)!.order];
    expect(p.length).toBeGreaterThan(0);
    expect(q.length).toBeGreaterThan(0);
    Object.assign(b, { x: a.x + 0.5, y: a.y });
    t.run(0.3);
    const p2 = t.h.hares.lines.get(1)!.order, q2 = t.h.hares.lines.get(2)!.order;
    expect(p2.at(-1)).toBe(q.at(-1)!);
    expect(q2.at(-1)).toBe(p.at(-1)!);
    expect(new Set([...p2, ...q2]).size).toBe(p2.length + q2.length);
  });

  test("when Tewi whistles they were never yours", () => {
    const t = home(15.8);
    const s = t.join(1, 9, 10);
    t.run(9, () => void (s.x = 9 + Math.sin(t.now() / 700) * 3));
    expect(choreAt(t.clock()).chore).toBe(marchAt(t.clock()) ? 5 : 4);
    expect(t.h.hares.lines.size).toBe(0);
  });
});

describe("The floor", () => {
  test("a board is the same board every time round", () => {
    for (let row = 0; row < ROWS; row++) for (let x = 44; x < 76; x++) {
      expect(boardAt(x, ROW0 + row)).toBe(boardAt(x - PERIOD, ROW0 + row));
      expect(boardAt(x, ROW0 + row)).toBeLessThan(BOARDS);
    }
    expect(boardAt(20, ROW0 - 1)).toBe(-1);
    expect(boardAt(20, ROW0 + ROWS)).toBe(-1);
    expect(nearest(8, 41)).toBe(40);
  });

  test("whoever polishes it leaves no board out, even at full speed, and across the join", () => {
    const t = home();
    const s = t.join(1, 60, 5, CORRIDOR);
    t.run(0.2);
    expect(t.of("cloth")).toHaveLength(0);
    t.ask(s, "cloth", Mop.On);
    t.run(3.6, (dt) => {
      s.x += 8.5 * dt;
      if (s.x >= 76) s.x -= PERIOD;
    });
    const done = new Set(t.of("cloth", Mop.Shine).map((e) => e.to));
    for (let x = 61; x < 88; x++) expect(done.has(boardAt(x, 5)), `${x}`).toBe(true);
    // One number a row is enough for somebody who comes later
    const rows = t.h.greet(CORRIDOR, t.now()).filter((e) => e.a === Mop.Row);
    expect(rows).toHaveLength(1);
    let bits = 0;
    for (let x = 0; x < PERIOD; x++) if (((rows[0]!.tx ?? 0) >>> x) & 1) bits++;
    expect(bits).toBe(done.size);
  });

  test("a vase breaks once, for somebody with a cloth, who was there", () => {
    const t = home();
    const s = t.join(1, 10, VASE_Y, CORRIDOR);
    t.ask(s, "cloth", Mop.Crash, 0);
    t.run(0.3);
    t.ask(s, "cloth", Mop.On);
    t.run(0.3);
    t.ask(s, "cloth", Mop.Crash, 1);
    t.run(0.3);
    t.ask(s, "cloth", Mop.Crash, 0);
    expect(t.of("cloth", Mop.Crash)).toHaveLength(1);
    t.run(0.3);
    t.ask(s, "cloth", Mop.On);
    t.run(0.3);
    t.ask(s, "cloth", Mop.Crash, 0);
    expect(t.of("cloth", Mop.Crash)).toHaveLength(1);
    expect(VASES.every((x) => x % 4 === 0)).toBe(true);
  });

  test("a rice cake comes by, stays on the boards, and can be met once", () => {
    let seen = 0;
    for (let c = 0; c < 400; c += 0.1) {
      const k = cakeAt(c);
      if (!k) continue;
      seen++;
      expect(k.y).toBeGreaterThan(ROW0);
      expect(k.y).toBeLessThan(ROW0 + ROWS);
    }
    expect(seen).toBeGreaterThan(500);
    const t = home();
    while (!cakeAt(t.clock())) t.run(0.5);
    const s = t.join(1, cakeAt(t.clock())!.x, 5, CORRIDOR);
    for (let i = 0; i < 2; i++) {
      t.ask(s, "cloth", Mop.On);
      t.run(0.3);
      t.ask(s, "cloth", Mop.Crash, CAKE);
      t.run(0.3);
    }
    expect(t.of("cloth", Mop.Crash)).toHaveLength(1);
  });

  test("one can only be scooped up by somebody who is there", () => {
    const t = home();
    const a = t.join(1, 20, 5, CORRIDOR), b = t.join(2, 30, 5, CORRIDOR);
    t.ask(a, "cloth", Mop.On);
    t.ask(b, "cloth", Mop.Aboard, 1);
    expect(t.of("cloth", Mop.Aboard)).toHaveLength(0);
    t.run(0.3);
    b.x = 21;
    t.ask(b, "cloth", Mop.Aboard, 1);
    expect(t.of("cloth", Mop.Aboard)).toMatchObject([{ id: 2, to: 1 }]);
  });
});

describe("Lights out", () => {
  const until = (t: ReturnType<typeof home>, h: Hush) => {
    for (let i = 0; i < 1200 && t.h.pillows.hush !== h; i++) t.run(0.066);
    expect(t.h.pillows.hush).toBe(h);
  };

  test("there is a bed for everybody", () => {
    const g = gridOf(FUTONS);
    for (let r = 0; r < SLEEPERS; r++) expect(g.isWalkable(Math.round(bedOf(r).x), Math.round(bedOf(r).y))).toBe(true);
  });

  test("whoever lies still is asleep, and whoever does not has buckets to hold", () => {
    const t = home();
    const good = t.join(1, 5, 4, FUTONS), bad = t.join(2, 9, 4, FUTONS), up = t.join(3, 14, 4, FUTONS);
    t.run(3);
    until(t, Hush.Steps);
    t.ask(good, "pillow", Pillow.Lie);
    t.ask(bad, "pillow", Pillow.Lie);
    until(t, Hush.Look);
    t.run(0.8);
    expect(t.of("pillow", Pillow.Caught).map((e) => e.to)).toEqual([up.id]);
    bad.x += 0.4;
    t.run(0.3);
    expect(t.of("pillow", Pillow.Caught).map((e) => e.to)).toEqual([up.id, bad.id]);
    until(t, Hush.Fight);
    expect(t.of("pillow", Pillow.Caught)).toHaveLength(2);
    expect(t.of("cloth", Mop.Bucket).map((e) => e.id)).toEqual([up.id, bad.id]);
    // Out into the corridor with them; home by any other way, and nobody ever knew
    t.h.left(up.id, FUTONS, CORRIDOR);
    t.h.left(bad.id, FUTONS, "outside");
    expect(t.h.greet(CORRIDOR, t.now()).filter((e) => e.a === Mop.Bucket).map((e) => e.id)).toEqual([up.id]);
  });

  test("somebody who has only just come in is let off", () => {
    const t = home();
    t.join(1, 5, 4, FUTONS);
    t.run(1);
    until(t, Hush.Steps);
    t.ask(t.souls[0]!, "pillow", Pillow.Lie);
    until(t, Hush.Look);
    t.join(2, 9, 3, FUTONS);
    t.run(1.5);
    expect(t.of("pillow", Pillow.Caught)).toHaveLength(0);
  });

  test("pillows stay in the room, get there when they said, and nobody is hit twice running", () => {
    const t = home();
    t.join(1, 9, 5, FUTONS);
    const hits: number[] = [];
    let seen = 0;
    t.run(90, () => {
      for (; seen < t.said.length; seen++) {
        const e = t.said[seen]!;
        if (e.k === "pillow" && e.a === Pillow.Hit && e.to === 1) hits.push(t.now());
      }
    });
    const thrown = t.of("pillow", Pillow.Throw);
    expect(thrown.length).toBeGreaterThan(20);
    for (const e of thrown) {
      expect(e.tx).toBeGreaterThanOrEqual(MATS.x0 - 0.5);
      expect(e.tx).toBeLessThanOrEqual(MATS.x1 + 0.5);
      expect(e.ty).toBeGreaterThanOrEqual(MATS.y0 - 0.5);
      expect(e.ty).toBeLessThanOrEqual(MATS.y1 + 0.5);
    }
    expect(FLIGHT).toBeGreaterThan(8.5);
    expect(hits.length).toBeGreaterThan(0);
    for (let i = 1; i < hits.length; i++) expect(hits[i]! - hits[i - 1]!).toBeGreaterThan(3000);
  });

  test("an empty room is a quiet one", () => {
    const t = home();
    t.run(60);
    expect(t.of("pillow")).toHaveLength(0);
  });
});

describe("A scraped knee", () => {
  test("a friend takes the end, runs, and that is how long one spins", () => {
    const t = home();
    const a = t.join(1, 24, 15), b = t.join(2, 23, 15);
    t.ask(a, "wrap", Wrap.On);
    t.run(0.3);
    t.ask(b, "wrap", Wrap.Take, 1);
    t.run(0.3);
    b.x = 18;
    t.ask(b, "wrap", Wrap.Pull);
    expect(t.of("wrap").map((e) => e.a)).toEqual([Wrap.On, Wrap.Take, Wrap.Pull]);
    expect(t.of("wrap", Wrap.Pull)[0]!.tx).toBe(6);
    expect(spinSec(6)).toBeGreaterThan(spinSec(2));
    expect(spinSec(LONGEST)).toBeLessThan(3.5);
  });

  test("it is only so long, and alone a rabbit will do it", () => {
    const t = home();
    const a = t.join(1, 24, 15), b = t.join(2, 23, 15);
    t.ask(a, "wrap", Wrap.On);
    t.run(0.3);
    t.ask(b, "wrap", Wrap.Take, 1);
    b.x = 12;
    t.run(0.1);
    expect(t.of("wrap", Wrap.Pull)[0]!.tx).toBe(LONGEST);
    t.run(3);
    t.ask(a, "wrap", Wrap.On);
    t.run(9);
    expect(t.of("wrap", Wrap.Take).at(-1)!.to).toBeLessThan(0);
    expect(t.of("wrap", Wrap.Pull)).toHaveLength(2);
  });

  test("not from across the garden, and one can always shrug it off", () => {
    const t = home();
    const a = t.join(1, 8, 6);
    t.ask(a, "wrap", Wrap.On);
    expect(t.of("wrap")).toHaveLength(0);
    a.x = 24;
    a.y = 15;
    t.run(0.3);
    t.ask(a, "wrap", Wrap.On);
    t.run(0.3);
    t.ask(a, "wrap", Wrap.Off);
    t.run(8);
    expect(t.of("wrap").map((e) => e.a)).toEqual([Wrap.On, Wrap.Off]);
  });
});

describe("Again", () => {
  test("she keeps the four seconds round the accident, and they go on happening", () => {
    const t = home();
    const s = t.join(1, 20, 9), her = t.join(2, 14, 16);
    t.ask(her, "again");
    expect(t.of("again")).toMatchObject([{ a: Keep.Dull }]);
    t.run(3, (dt) => void (s.x += dt));
    t.ask(s, "oops", Oops.Slip);
    t.run(3);
    t.ask(her, "again");
    const pts = t.of("again", Keep.Point);
    expect(pts).toHaveLength(POINTS);
    expect(pts.filter((e) => e.ty === Oops.Slip + 1)).toHaveLength(1);
    expect(pts.every((e) => e.id === 1)).toBe(true);
    const k = t.h.keeps.kept[0]!;
    const lap = LOOP_SEC + PAUSE_SEC;
    const p = keptAt(k, k.since + 1), q = keptAt(k, k.since + 1 + lap * 7);
    expect(q!.x).toBeCloseTo(p!.x, 5);
    expect(keptAt(k, k.since + LOOP_SEC + 0.5)).toBeNull();
    // The same again is not a new one, and when she goes in, so does it
    t.run(3);
    t.ask(her, "again");
    expect(t.of("again", Keep.Ready)).toHaveLength(1);
    expect(t.h.greet(GARDEN, t.now()).filter((e) => e.k === "again")).toHaveLength(POINTS + 1);
    t.family.kaguya = null;
    t.run(0.2);
    expect(t.of("again", Keep.Gone)).toHaveLength(1);
    expect(t.h.keeps.kept.every((x) => x === null)).toBe(true);
  });

  test("nobody can say they were unwound when they were not", () => {
    const t = home();
    const s = t.join(1, 20, 9);
    t.ask(s, "oops", Oops.Spin);
    t.ask(s, "oops", 77);
    expect(t.of("oops")).toHaveLength(0);
  });
});

describe("In the house itself", () => {
  test("in at the back, along the corridor, to bed, and out into the corridor with two buckets", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const heard: ToyEvent[] = [];
    const sock = {
      sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) if (m.t === "play") heard.push(m); },
      sendBinary: (b: Uint8Array) => { for (const m of decodeSnapshot(new Uint8Array(b))?.events ?? []) if ((m as { t: string }).t === "play") heard.push(m as never); return true; },
      close() {},
    } as never;
    const s = room.onOpen(sock);
    const pass = (ms = 66) => { now += ms; room.tick(0.066); };
    const say = (m: object) => { room.onMessage(sock, JSON.stringify(m)); pass(300); };
    const stand = (x: number, y: number) => {
      s.x = s.cellX = x;
      s.y = s.cellY = y;
      room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
    };
    const clinic = getInteriorById("eientei_clinic")!;
    stand(clinic.returnDoor.x, clinic.returnDoor.y);
    say({ t: "enter", buildingId: clinic.buildingId });
    expect(s.roomId).toBe("eientei_clinic");
    stand(18, 11);
    say({ t: "portal", id: "back" });
    expect(s.roomId).toBe(GARDEN);
    stand(18, 19);
    say({ t: "portal", id: "door" });
    expect(s.roomId).toBe(CORRIDOR);
    stand(54, 6);
    say({ t: "portal", id: "futons" });
    expect(s.roomId).toBe(FUTONS);
    for (let i = 0; i < 700 && !heard.some((e) => e.k === "pillow" && e.a === Pillow.Caught); i++) pass();
    expect(heard.find((e) => e.k === "pillow" && e.a === Pillow.Caught)?.to).toBe(s.id);
    // From wherever they are standing
    stand(3, 8);
    say({ t: "portal", id: "out" });
    expect(s.roomId).toBe(CORRIDOR);
    pass(400);
    expect(heard.some((e) => e.k === "cloth" && e.a === Mop.Bucket && e.id === s.id)).toBe(true);
    say({ t: "play", k: "cloth", x: 0, y: 0, a: Mop.Down });
    expect(heard.some((e) => e.k === "cloth" && e.a === Mop.Down && e.id === s.id)).toBe(true);
    room.onClose(sock);
  });
});
