import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { Dir } from "../src/shared/protocol";
import {
  BACK_MAX, codeOf, COPIES, Do, doneBy, DOS, Gone, HAND_MAX, LIFE_SEC, MOST, RAN_SPOT, SIGH_SEC, Slip, SLIP_REACH, SLIP_TABLE, Slips, STEP_MS, STEPS, strideAt, type Strip, stripOf, When, WHENS,
} from "../src/shared/slips";
import { TOY_KINDS } from "../src/shared/toys";
import { campus, grid, open } from "./campus";

const A = { x: 7, y: -17 };
const strip = (when: When, act: Do, more: Partial<Strip> = {}): Strip => ({ when, act, gen: 0, slant: false, ...more });

function set(residents: Array<[string, number, number]> = [], players: Array<[number, number, number]> = [[1, SLIP_TABLE.x, SLIP_TABLE.y - 1], [2, SLIP_TABLE.x + 1, SLIP_TABLE.y - 1]]) {
  const c = campus(residents, players), s = new Slips(c.field);
  let now = 50_000, clock = 5000;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) s.tick(0.066, (clock += 0.066), (now += 66)); };
  const ask = (id: number, a: Slip, to?: number) => {
    now += 200;
    s.ask(c.people.find((p) => p.id === id)!, { k: "slip", x: 0, y: 0, a, to }, clock, now);
  };
  const body = (id: number) => c.field.at(id)!;
  const stick = (id: number, w: When, d: Do, by = 1, more: Partial<Strip> = {}) => s.stick(body(id), strip(w, d, more), by, 0, by, clock, now);
  const notice = (w: When, x: number, y: number, id = 0) => s.notice(w, x, y, id, now);
  const nudge = (id: number, w: When) => s.nudge(id, w, now);
  const fired = () => c.of(Slip.Fire).map((e) => [e.id, e.ty]);
  return { ...c, s, pass, ask, stick, notice, nudge, fired, body };
}

describe("a slip", () => {
  test("is two small numbers, and survives being sent", () => {
    for (let w = 0; w < WHENS.length; w++) for (let d = 0; d < DOS.length; d++) for (const slant of [false, true]) expect(stripOf(codeOf(strip(w, d, { gen: 3, slant })))).toEqual(strip(w, d, { gen: 3, slant }));
    for (const bad of [-1, 5, 6 << 3, 4096, 1.5, "hop", null, undefined, NaN]) expect(stripOf(bad)).toBeNull();
  });

  test("with a stroke wrong does the next thing down, and never makes more of itself by mistake", () => {
    for (let d = 0; d < DOS.length; d++) {
      const done = doneBy(strip(0, d, { slant: true }));
      if (d === Do.Copy) expect(done).toBe(Do.Copy);
      else expect([d, done === d, done === Do.Copy]).toEqual([d, false, false]);
    }
  });

  test("three steps are three steps", () => {
    expect(strideAt(0, STEPS)).toBe(0);
    expect(strideAt(STEP_MS * STEPS, STEPS)).toBe(STEPS);
    let last = 0;
    for (let ms = 0; ms < 2000; ms += 10) {
      const d = strideAt(ms, STEPS);
      expect(d).toBeGreaterThanOrEqual(last);
      last = d;
    }
  });
});

describe("from the table onto a back", () => {
  test("brushed, slapped on, peeled off, and slapped on somebody else", () => {
    const c = set();
    c.ask(1, Slip.Take, codeOf(strip(When.Noise, Do.Hop)));
    expect(c.s.hands.get(1)).toHaveLength(1);
    c.ask(1, Slip.Stick, 2);
    expect(c.s.hands.has(1)).toBe(false);
    expect(c.of(Slip.Stick)[0]).toMatchObject({ id: 1, to: 2 });
    // Not one's own, whatever one tries
    c.ask(2, Slip.Peel, 2);
    c.ask(2, Slip.Reach);
    expect(c.s.backs.get(2)).toHaveLength(1);
    expect(c.of(Slip.Reach)).toHaveLength(1);
    c.ask(1, Slip.Peel, 2);
    expect(c.s.backs.size).toBe(0);
    expect(c.s.hands.get(1)).toEqual([strip(When.Noise, Do.Hop)]);
    c.ask(1, Slip.Drop);
    expect(c.s.hands.size).toBe(0);
  });

  test("only at the table, only so many, and never with a number on it already", () => {
    const c = set();
    for (let i = 0; i < HAND_MAX + 3; i++) c.ask(1, Slip.Take, codeOf(strip(0, 0, { gen: 9, slant: true })));
    expect(c.s.hands.get(1)).toEqual(Array.from({ length: HAND_MAX }, () => strip(0, 0)));
    Object.assign(c.people[1]!, { x: 0, y: 0 });
    c.ask(2, Slip.Take, 0);
    expect(c.s.hands.has(2)).toBe(false);
  });

  test("three on one back, and not on Ran, who wrote them", () => {
    const c = set([["ran", SLIP_TABLE.x, SLIP_TABLE.y], ["koishi", SLIP_TABLE.x - 1, SLIP_TABLE.y - 1]]);
    for (let i = 0; i < BACK_MAX; i++) expect(c.stick(2, i, i)).toBe(true);
    expect(c.stick(2, 0, 0)).toBe(false);
    expect(c.stick(101, 0, 0)).toBe(false);
    c.ask(1, Slip.Take, 0);
    c.ask(1, Slip.Stick, 100);
    expect(c.of(Slip.Caught)).toHaveLength(1);
    expect(c.s.backs.has(100)).toBe(false);
  });
});

describe("when, and what", () => {
  test("all on one back go off in order, and none of them twice in a breath", () => {
    const c = set([], [[1, A.x, A.y]]);
    c.stick(1, When.Noise, Do.Hop, 9);
    c.stick(1, When.Greeted, Do.Sneeze, 9);
    c.stick(1, When.Noise, Do.Turn, 9);
    c.notice(When.Noise, A.x + 3, A.y);
    c.notice(When.Noise, A.x + 3, A.y);
    c.pass(0.6);
    expect(c.fired()).toEqual([[1, Do.Hop]]);
    c.pass(2);
    expect(c.fired()).toEqual([[1, Do.Hop], [1, Do.Turn]]);
    c.notice(When.Noise, A.x + 30, A.y);
    c.pass(2);
    expect(c.fired()).toHaveLength(2);
  });

  test("standing still is three seconds of it, and walking up to somebody is a bump", () => {
    const c = set([], [[1, A.x, A.y], [2, A.x + 5, A.y]]);
    c.stick(1, When.Still, Do.Turn, 9);
    c.stick(1, When.Bumped, Do.Hop, 9);
    c.pass(2.5);
    expect(c.fired()).toEqual([]);
    c.pass(1);
    expect(c.fired()).toEqual([[1, Do.Turn]]);
    c.people[1]!.x = A.x + 1;
    c.pass(0.4);
    expect(c.fired()).toEqual([[1, Do.Turn], [1, Do.Hop]]);
  });

  test("whoever slaps it on has not bumped into them", () => {
    const c = set([], [[1, A.x, A.y], [2, A.x + 1, A.y]]);
    c.stick(1, When.Bumped, Do.Hop, 2);
    c.pass(2);
    expect(c.fired()).toEqual([]);
  });

  test("a chain down the bus queue", () => {
    const q: Array<[string, number, number]> = [["cirno", A.x, A.y], ["reimu", A.x + 1, A.y], ["youmu", A.x + 2, A.y], ["sanae", A.x + 3, A.y], ["alice", A.x + 4, A.y]];
    const c = set(q, [[1, A.x - 3, A.y - 1]]);
    for (const n of c.npcs) Object.assign(n, { dir: Dir.Right });
    // Bumped, she hops onto a toe; that one bows; the bow is returned with a sneeze; the sneeze is loud, and makes one walk into the last
    c.stick(100, When.Magic, Do.Hop);
    c.stick(101, When.Bumped, Do.Bow);
    c.stick(102, When.Greeted, Do.Sneeze);
    c.stick(103, When.Noise, Do.Walk);
    c.stick(104, When.Bumped, Do.Turn);
    c.notice(When.Magic, A.x, A.y, 1);
    c.pass(6);
    const order = [...new Set(c.fired().map(([id]) => id))];
    expect(order).toEqual([100, 101, 102, 103, 104]);
  });

  test("bowing back and forth stops when the paper does", () => {
    const c = set([], [[1, A.x, A.y], [2, A.x + 1, A.y]]);
    c.stick(1, When.Greeted, Do.Bow, 9);
    c.stick(2, When.Greeted, Do.Bow, 9);
    c.notice(When.Greeted, A.x, A.y, 1);
    c.pass(10);
    expect(c.fired().length).toBeGreaterThan(5);
    c.pass(LIFE_SEC);
    const n = c.fired().length;
    c.pass(10);
    expect(c.fired()).toHaveLength(n);
    expect(c.s.backs.size).toBe(0);
  });

  test("the campus gets no more than so many a second", () => {
    const many = Array.from({ length: 15 }, (_, i): [number, number, number] => [i + 1, A.x + (i % 5), A.y + Math.floor(i / 5)]);
    const c = set([], many);
    for (const [id] of many) c.stick(id, When.Magic, Do.Turn, 99);
    c.pass(0.2);
    for (const [id] of many) c.nudge(id, When.Magic);
    c.pass(0.5);
    expect(c.fired().length).toBeLessThan(13);
  });
});

describe("getting rid of it", () => {
  test("it lasts a minute, and then one is left alone by the same person for a while", () => {
    const c = set();
    c.stick(2, When.Noise, Do.Hop, 1);
    c.pass(LIFE_SEC + 0.5);
    expect(c.of(Slip.Off).map((e) => e.to)).toEqual([Gone.Late]);
    expect(c.stick(2, When.Noise, Do.Hop, 1)).toBe(false);
    expect(c.stick(2, When.Noise, Do.Hop, 3)).toBe(true);
    c.pass(26);
    expect(c.stick(2, When.Noise, Do.Hop, 1)).toBe(true);
  });

  test("water has it off", () => {
    let lake = { x: 0, y: 0 };
    for (let x = -60; x < 60; x++) for (let y = -60; y < 60; y++) if (grid.isWater(x, y)) lake = { x, y };
    const c = set();
    c.stick(2, When.Noise, Do.Hop);
    c.ask(2, Slip.Wash);
    expect(c.of(Slip.Off).map((e) => e.to)).toEqual([Gone.Wet]);
    c.stick(1, When.Noise, Do.Hop, 5);
    Object.assign(c.people[0]!, lake);
    c.pass(0.3);
    expect(c.s.backs.size).toBe(0);
  });

  test("three steps give the legs back, on open ground", () => {
    const c = set([["cirno", A.x, A.y]], [[1, A.x, A.y - 4]]);
    Object.assign(c.npcs[0]!, { dir: Dir.Right });
    c.stick(100, When.Magic, Do.Walk);
    c.nudge(100, When.Magic);
    c.pass(0.6);
    expect(c.lifted.has(100)).toBe(true);
    c.pass(2);
    expect(c.lifted.size).toBe(0);
    expect(c.npcs[0]!.x).toBe(A.x + STEPS);
    expect(grid.isWalkable(c.npcs[0]!.x, c.npcs[0]!.y)).toBe(true);
  });

  test("leaving, or everybody leaving, leaves nothing behind", () => {
    const c = set([["cirno", A.x, A.y], ["ran", 12, 0]]);
    c.stick(2, When.Noise, Do.Hop);
    c.ask(1, Slip.Take, 0);
    c.s.left(1);
    c.s.left(2);
    expect([c.s.backs.size, c.s.hands.size]).toEqual([0, 0]);
    c.stick(100, When.Magic, Do.Walk);
    c.nudge(100, When.Magic);
    c.pass(0.7);
    c.s.emptied();
    expect([c.lifted.size, c.errands.size, c.s.backs.size]).toEqual([0, 0, 0]);
    expect(c.s.greet(0, 0)).toEqual([]);
  });
});

describe("pass it on", () => {
  const crowd = Array.from({ length: 14 }, (_, i): [string, number, number] => [["cirno", "reimu", "youmu", "sanae", "alice", "meiling", "nitori"][i % 7]!, A.x + (i % 5), A.y + Math.floor(i / 5)]);

  test("each copy is one paler, and when there are too many Ran comes for all of them", () => {
    const c = set([...crowd, ["ran", 0, 0]], [[1, A.x, A.y - 3]]);
    c.stick(100, When.Still, Do.Copy);
    c.pass(40);
    const gens = c.of(Slip.Stick).map((e) => stripOf(e.ty)!.gen);
    expect(Math.max(...gens)).toBeGreaterThan(1);
    expect(gens).toHaveLength(COPIES + 1);
    expect(c.of(Slip.Sigh)).toHaveLength(1);
    expect(c.of(Slip.Sigh)[0]!.id).toBe(114);
    c.pass(SIGH_SEC);
    expect(c.s.busy).toBe(false);
    expect(c.s.backs.size).toBe(0);
    expect(c.lifted.size).toBe(0);
    expect(c.field.at(114)).toMatchObject({ x: 0, y: 0 });
  });

  test("she comes for sheer numbers too, and nothing goes off while she counts", () => {
    const c = set(crowd, [[1, A.x, A.y - 3]]);
    for (let i = 0; i < MOST; i++) c.stick(100 + (i % 14), When.Noise, i % 5);
    const s = c.of(Slip.Sigh);
    expect(s).toHaveLength(1);
    // She was not to be found: only her sleeves came
    expect(s[0]).toMatchObject({ id: 0, to: MOST });
    c.notice(When.Noise, A.x, A.y);
    expect(c.stick(100, 0, 0)).toBe(false);
    c.pass(SIGH_SEC + 1);
    expect(c.fired()).toEqual([]);
    expect(c.s.backs.size).toBe(0);
  });
});

describe("whose they are", () => {
  test("Chen brings one of hers to somebody who is not looking, and goes", () => {
    const c = set([["chen", A.x + 6, A.y]], [[1, A.x, A.y]]);
    c.pass(80);
    const e = c.of(Slip.Stick).filter((q) => q.to === 1);
    expect(e).toHaveLength(0);
    // She has been sent for; in this world she is there a moment later
    expect(c.errands.has(100)).toBe(true);
    c.arrive();
    c.pass(1);
    expect(c.of(Slip.Stick).map((q) => [q.id, q.to])).toEqual([[100, 1]]);
    c.pass(5);
    expect(c.errands.size).toBe(0);
  });

  test("Ran comes to the table while somebody is there, and goes home after", () => {
    const c = set([["ran", 10, -1]]);
    c.pass(1);
    expect(c.errands.get(100)).toEqual({ ...RAN_SPOT });
    c.arrive();
    c.pass(1);
    c.people.length = 0;
    c.pass(1);
    expect(c.errands.size).toBe(0);
  });
});

describe("where it is", () => {
  test("on open ground, off the road, and out of the way of the queue", () => {
    for (const p of [SLIP_TABLE, RAN_SPOT]) expect(grid.isWalkable(p.x, p.y)).toBe(true);
    for (const b of BUS_STOPS) expect(Math.hypot(b.x - SLIP_TABLE.x, b.y - SLIP_TABLE.y)).toBeGreaterThan(SLIP_REACH + 4);
    expect(TOY_KINDS.at(-1)).toBe("slip");
    for (const d of ["slips", "slipped"]) expect(DEEDS).toContain(d as never);
  });

  test("on the real campus a slap, a word and a hop", () => {
    const o = open(1000), a = o.join(), b = o.join();
    a.put(SLIP_TABLE.x, SLIP_TABLE.y - 1);
    b.put(SLIP_TABLE.x + 1, SLIP_TABLE.y - 1);
    o.pass(1);
    a.say({ k: "slip", a: Slip.Take, to: codeOf(strip(When.Greeted, Do.Hop)) });
    o.pass(0.5);
    a.say({ k: "slip", a: Slip.Stick, to: b.s.id });
    o.pass(0.5);
    a.chat("Good evening");
    o.pass(1.5);
    const heard = b.heard.filter((e) => e.k === "slip" && e.id === b.s.id && e.a === Slip.Fire);
    expect(heard.length).toBeGreaterThan(0);
    expect(heard[0]).toMatchObject({ ty: Do.Hop });
    expect(JSON.stringify(b.heard.filter((e) => e.k === "slip"))).not.toContain("evening");
  });
});
