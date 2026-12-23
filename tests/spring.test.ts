import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { TownGrid } from "../src/shared/grid";
import { fakeMoonOn } from "../src/shared/imperishable";
import { Dir } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import { ARMFUL, Ending, enough, GIVE_REACH, PETALS, SHRINE, Spring, springAt, StolenSpring, TREE, type Walker, YOUMU_SEC } from "../src/shared/spring";
import type { ToyEvent } from "../src/shared/toys";

/** Server clock at a time of day. */
const clockAt = (day: number, minute: number) => ((day * DAY_MINUTES + minute - START_MINUTE) / DAY_MINUTES) * CAMPUS_DAY_SEC;

function field(people: Array<{ id: number; x: number; y: number }>) {
  const said: ToyEvent[] = [];
  let n = 0;
  const walkers: Array<Walker & { x: number; y: number }> = people.map((p) => ({ ...p, skinIdx: 1 }));
  const s = new StolenSpring({ walkers: () => walkers, spot: () => ({ x: 100 + (n++ % 200) * 3, y: 0 }), open: () => true, tell: (ev) => void said.push(ev) });
  let now = 5000;
  let clock = clockAt(2, 9 * 60);
  const run = (sec: number) => { for (let t = 0; t < sec; t += 0.2) { now += 200; clock += 0.2; s.tick(clock, now); } };
  /** Walk over them until our arms are full enough. */
  const gather = (w: { id: number; x: number; y: number }, want: number) => {
    for (let guard = 0; s.held(w.id) < want && guard < 400; guard++) {
      const gone = new Set(said.filter((e) => e.a === Spring.Took).map((e) => e.to));
      const p = said.filter((e) => e.a === Spring.Petal && !gone.has(e.to)).at(-1);
      if (p) { w.x = p.x; w.y = p.y; }
      run(0.2);
    }
  };
  return { s, said, walkers, run, gather, now: () => now, clock: (c: number) => void (clock = c) };
}

describe("One day in three", () => {
  test("in working hours, and never before a night with a fake moon", () => {
    for (let day = 0; day < 9; day++) {
      const c = clockAt(day, 12 * 60);
      expect(springAt(c) !== null).toBe(day % 3 === 2);
      if (day % 3 === 2) expect(fakeMoonOn(clockAt(day, 23 * 60))).toBe(false);
      expect(springAt(clockAt(day, 7 * 60))).toBeNull();
      expect(springAt(clockAt(day, 18 * 60))).toBeNull();
    }
  });
});

describe("Spring, in pieces", () => {
  test("picked up by walking, an armful at most, and handed to whoever is closer", () => {
    const h = field([{ id: 1, x: 0, y: 0 }]);
    h.run(1);
    expect(h.said.filter((e) => e.a === Spring.Petal)).toHaveLength(PETALS);
    const me = h.walkers[0]!;
    h.gather(me, ARMFUL + 3);
    expect(h.s.held(1)).toBe(ARMFUL);
    // Not from over here
    h.s.give(me);
    expect(h.s.held(1)).toBe(ARMFUL);
    Object.assign(me, SHRINE);
    h.s.give(me);
    expect(h.s.held(1)).toBe(0);
    expect(h.s.shrine).toBe(ARMFUL);
    expect(GIVE_REACH * 2).toBeLessThan(Math.hypot(SHRINE.x - TREE.x, SHRINE.y - TREE.y));
  });

  test("enough of it at the shrine, and that is that until the next time", () => {
    const h = field([{ id: 1, x: 0, y: 0 }]);
    const me = h.walkers[0]!;
    h.run(1);
    for (let i = 0; i < 2; i++) {
      h.gather(me, ARMFUL);
      Object.assign(me, SHRINE);
      h.s.give(me);
    }
    expect(h.said.at(-1)).toMatchObject({ a: Spring.Done, to: Ending.Shrine });
    h.run(30);
    expect(h.s.running).toBe(false);
    expect(h.s.greet()).toHaveLength(0);
    h.clock(clockAt(5, 9 * 60));
    h.run(1);
    expect(h.s.running).toBe(true);
    expect(h.s.shrine).toBe(0);
  });

  test("Youmu alone fills the tree before the day is out, but only for a small campus", () => {
    const h = field([]);
    h.run(YOUMU_SEC * enough(1) + 5);
    expect(h.said.at(-1)).toMatchObject({ a: Spring.Done, to: Ending.Tree });
    const day = springAt(clockAt(2, 8 * 60))!.left;
    expect(YOUMU_SEC * enough(1)).toBeLessThan(day);
    expect(YOUMU_SEC * enough(4)).toBeGreaterThan(day);
  });

  test("a bump spills all of it, and it can be picked up again", () => {
    const h = field([{ id: 1, x: 0, y: 0 }, { id: 2, x: -50, y: 0 }]);
    h.run(1);
    const [a, b] = h.walkers as [Walker & { x: number; y: number }, Walker & { x: number; y: number }];
    h.gather(a, 6);
    const n = h.s.held(1);
    h.s.bumped(a, h.now());
    expect(h.s.held(1)).toBe(0);
    const spilt = h.said.slice(h.said.findLastIndex((e) => e.a === Spring.Spilt) + 1).filter((e) => e.a === Spring.Petal);
    expect(spilt).toHaveLength(n);
    const at = { x: a.x, y: a.y };
    a.x = -200;
    h.run(1.2);
    for (const p of spilt) { b.x = p.x; b.y = p.y; h.run(0.2); }
    expect(h.s.held(2)).toBeGreaterThanOrEqual(n);
    expect(Math.hypot(spilt[0]!.x - at.x, spilt[0]!.y - at.y)).toBeLessThan(4);
  });

  test("five o'clock comes, and so does spring", () => {
    const h = field([1, 2, 3, 4, 5, 6].map((id) => ({ id, x: -id * 9, y: 0 })));
    h.run(1);
    h.clock(clockAt(2, 17 * 60));
    h.run(0.4);
    expect(h.said.at(-1)).toMatchObject({ a: Spring.Done, to: Ending.Late });
  });
});

describe("On campus", () => {
  test("every bit of it lies where one can walk, and latecomers hear about it", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    now += clockAt(2, 10 * 60) * 1000;
    const join = () => {
      const heard: ToyEvent[] = [];
      const sock = { sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) if (m.k === "spring") heard.push(m); }, sendBinary: () => true, close() {} } as never;
      return { heard, s: room.onOpen(sock), say: (m: object) => room.onMessage(sock, JSON.stringify(m)) };
    };
    const pass = (ms = 200) => { now += ms; room.tick(0.066); };
    const a = join();
    for (let i = 0; i < 4; i++) pass();
    const late = join();
    const lying = late.heard.filter((e) => e.a === Spring.Petal);
    expect(late.heard[0]).toMatchObject({ a: Spring.State, to: enough(1) });
    expect(lying.length).toBeGreaterThanOrEqual(PETALS - 4);
    const grid = new TownGrid(REAL_WORLD as never);
    for (const p of lying) expect(grid.isWalkable(p.x, p.y)).toBe(true);
    const home = grid.findNearestWalkable(0, 0, 12)!;
    for (const p of [...lying.slice(0, 6), SHRINE, TREE]) {
      const at = grid.findNearestWalkable(p.x, p.y, 2)!;
      expect(Math.hypot(at.x - p.x, at.y - p.y)).toBeLessThan(GIVE_REACH - 0.5);
      expect(grid.findPath(home.x, home.y, at.x, at.y, 0, false, 40_000)).not.toBeNull();
    }
    const p = lying[0]!;
    a.s.x = a.s.cellX = p.x;
    a.s.y = a.s.cellY = p.y;
    room.store.setPose(a.s.id, p.x, p.y, Dir.Down, 0, a.s.skinIdx);
    pass();
    pass();
    const at = grid.findNearestWalkable(SHRINE.x, SHRINE.y, 2)!;
    a.s.x = a.s.cellX = at.x;
    a.s.y = a.s.cellY = at.y;
    a.say({ t: "play", k: "spring", x: 0, y: 0 });
    pass();
    expect(late.heard.length).toBeGreaterThan(lying.length);
  });
});
