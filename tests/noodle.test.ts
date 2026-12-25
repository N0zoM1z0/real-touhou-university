/** One noodle: it lies where one has walked, one goes back the same way, and nobody is left on it next year. */
import { afterAll, expect, test } from "bun:test";
import { hushNights } from "../src/shared/imperishable";
import { NOODLE_FROM } from "../src/shared/newyear";
import { appetite, DAZED_MS, eat, follow, GAP, HERS, lengthOf, LONGEST, Noodle, OneNoodle, OUT, POT, POT_REACH, spaced, TASTE_MS, THEIRS } from "../src/shared/noodle";
import { Season } from "../src/shared/season";
import { campus, clockAt, grid, open } from "./campus";

/** The other tests have a moon. */
afterAll(() => hushNights(false));

const RESIDENTS: Array<[string, number, number]> = [["yuyuko", 3, -13], ["sanae", -9, -13], ["akyuu", -4, -14], ["chen", -12, -12], ["alice", 30, 20]];
const EVENING = NOODLE_FROM + 60;

function pot(players: Array<[number, number, number]>, residents = RESIDENTS) {
  const c = campus(residents, players), on = { now: true, calm: true }, n = new OneNoodle(c.field, () => on.now, () => on.calm);
  let now = 1_000_000;
  const pass = (sec: number, minute = EVENING) => { for (let t = 0; t < sec; t += 0.05) { now += 50; n.tick(0.05, clockAt(0, minute), now); if (Math.round(t * 20) % 20 === 0) c.arrive(); } };
  const body = (id: number) => c.people.find((p) => p.id === id)!;
  const ask = (id: number, a: Noodle) => n.ask(c.field.at(id)!, { k: "noodle", x: 0, y: 0, a }, now);
  /** On foot, as people do. */
  const walk = (id: number, x: number, y: number) => {
    const p = body(id);
    for (let d = Math.hypot(x - p.x, y - p.y); d > 0.01; d = Math.hypot(x - p.x, y - p.y)) {
      const k = Math.min(1, 0.2 / d);
      Object.assign(p, { x: p.x + (x - p.x) * k, y: p.y + (y - p.y) * k });
      pass(0.05);
    }
  };
  const of = (id: number) => n.strands.find((s) => s.a.id === id || s.b?.id === id);
  /** What the client does with X: back along it, as long as there is some. */
  const reel = (ids: number[], sec: number) => {
    for (let t = 0; t < sec && ids.every(of); t += 0.05) for (const id of ids) {
      const s = of(id);
      if (!s) break;
      ask(id, Noodle.Slurp);
      const p = body(id), front = s.a.id === id, o = front ? s.b : s.a, left = eat([...s.pts], p, 0.25, front);
      if (left > 0) eat([{ x: o?.x ?? POT.x, y: o?.y ?? POT.y }], p, left, true);
      pass(0.05);
    }
  };
  pass(0.1);
  return { c, n, on, pass, body, ask, walk, of, reel, said: (a: Noodle) => c.said.filter((e) => e.k === "noodle" && e.a === a) };
}

test("it lies where one has walked, round the corner and not across", () => {
  const pts = [{ x: 0, y: 0 }];
  for (let x = 0; x <= 4; x += 0.2) follow(pts, { x, y: 0 }, false, false);
  for (let y = 0; y <= 4; y += 0.2) follow(pts, { x: 4, y }, false, false);
  expect(lengthOf(pts, pts[0]!, { x: 4, y: 4 })).toBeGreaterThan(7.5);
  for (const p of pts) expect(Math.min(Math.abs(p.y), Math.abs(p.x - 4))).toBeLessThan(0.05);
  const p = { x: 4, y: 4 };
  eat(pts, p, 5, false);
  expect(p.y).toBeLessThan(0.1);
  expect(p.x).toBeGreaterThan(2);
  expect(p.x).toBeLessThan(3.6);
});

test("she is not slowing down", () => {
  for (let s = 0; s < 30; s++) expect(appetite(s + 1)).toBeGreaterThanOrEqual(appetite(s));
  expect(appetite(20)).toBeGreaterThan(4.2);
});

test("two who eat get to the middle, and not to the pot", () => {
  const l = pot([[1, -9, -16], [2, -7, -16]]);
  l.ask(1, Noodle.Take);
  l.ask(2, Noodle.Take);
  expect(l.of(1)).toBe(l.of(2)!);
  l.walk(1, -12, -15);
  l.walk(2, -4, -15);
  l.reel([1, 2], 12);
  expect(l.said(Noodle.Bonk).some((e) => [e.id, e.to].sort().join() === "1,2")).toBe(true);
  expect(l.of(1)).toBeUndefined();
  expect(Math.hypot(l.body(1).x - l.body(2).x, l.body(1).y - l.body(2).y)).toBeLessThan(1.6);
});

test("alone, there is Yuyuko on the other end, and one is tasted and put back", () => {
  const l = pot([[1, -9, -16]]);
  l.pass(3);
  l.ask(1, Noodle.Take);
  expect([l.of(1)!.a.skin, l.of(1)!.b!.id]).toContain(1);
  l.walk(1, -12, -15);
  l.pass(30);
  const [bill] = l.said(Noodle.Taste);
  expect(bill).toMatchObject({ to: 1 });
  expect(grid.isWalkable(bill!.tx!, bill!.ty!)).toBe(true);
  expect(l.of(1)).toBeUndefined();
  l.pass(TASTE_MS / 1000 + 12);
  // And she sits down to the next
  expect(l.of(bill!.id)).toBeDefined();
});

test("between friends she can wait", () => {
  const l = pot([[1, -9, -16], [2, -7, -16]]);
  l.pass(3);
  l.ask(1, Noodle.Take);
  const her = [l.of(1)!.a.id, l.of(1)!.b!.id].find((id) => id !== 1)!;
  l.ask(2, Noodle.Take);
  expect(l.of(1)).toBe(l.of(2)!);
  expect(l.of(her)).not.toBe(l.of(1));
  expect(l.c.lifted.has(her)).toBe(false);
});

test("bitten through, both of them fly away from it", () => {
  const l = pot([[1, -9, -16], [2, -7, -16]]);
  l.ask(1, Noodle.Take);
  l.ask(2, Noodle.Take);
  l.walk(1, -11, -15);
  l.walk(2, -4, -15);
  l.ask(1, Noodle.Bite);
  const [e] = l.said(Noodle.Bite), at = new Map([[e!.id, e!.list!.slice(0, 2)], [e!.to!, e!.list!.slice(2, 4)]]);
  expect(e!.tx).toBe(1);
  expect(at.get(1)![0]!).toBeLessThan(-11);
  expect(at.get(2)![0]!).toBeGreaterThan(-4);
  for (const [x, y] of at.values()) expect(grid.isWalkable(x!, y!)).toBe(true);
  expect(l.of(1) ?? l.of(2)).toBeUndefined();
});

test("nobody walks off with more of it than there is", () => {
  const l = pot([[1, -9, -16], [2, -7, -16]]);
  l.ask(1, Noodle.Take);
  l.ask(2, Noodle.Take);
  for (let i = 0; i < 6 && l.of(1); i++) l.walk(1, i % 2 ? -9 : -19, -15 + i * 0.5);
  expect(l.of(1)).toBeUndefined();
  expect(l.said(Noodle.Bite).at(-1)!.list!.at(-1)!).toBeLessThan((LONGEST + 14) * 10);
});

test("at midnight it is over, and nobody is on it next year", () => {
  const l = pot([[1, -9, -16]]);
  l.pass(3);
  l.ask(1, Noodle.Take);
  l.walk(1, -11, -15);
  l.pass(0.1, 1);
  expect(l.said(Noodle.Bite).some((e) => e.tx === 0 && [e.id, e.to].includes(1))).toBe(true);
  l.pass(6, 1);
  expect([l.n.strands.length, l.c.lifted.size, l.c.errands.size, l.n.greet()]).toEqual([0, 0, 0, []]);
  l.ask(1, Noodle.Take);
  expect(l.of(1)).toBeUndefined();
});

test("everybody is given back: out of season, for an earthquake, with nobody there, and when the last one goes", () => {
  for (const how of ["season", "quake", "nobody", "emptied"]) {
    for (let sec = 1; sec < 14; sec += 3) {
      const l = pot([[1, -9, -16]]);
      l.pass(sec);
      expect(l.c.lifted.size + l.c.errands.size).toBeGreaterThan(0);
      if (how === "season") l.on.now = false;
      if (how === "quake") l.on.calm = false;
      if (how === "nobody") Object.assign(l.body(1), { x: 60, y: 30 });
      if (how === "emptied") l.n.emptied();
      else l.pass(14);
      expect([how, sec, l.c.lifted.size, l.c.errands.size, l.n.strands.length]).toEqual([how, sec, 0, 0, 0]);
    }
  }
});

test("whoever goes takes nobody along", () => {
  for (const how of ["left", "far"]) {
    const l = pot([[1, -9, -16], [2, -7, -16]]);
    l.ask(1, Noodle.Take);
    l.ask(2, Noodle.Take);
    if (how === "left") {
      l.c.people.splice(l.c.people.findIndex((p) => p.id === 1), 1);
      l.n.left(1, 1_000_000);
    } else Object.assign(l.body(1), { x: 30, y: 20 });
    l.pass(0.1);
    expect([how, l.of(1), l.of(2)]).toEqual([how, undefined, undefined]);
    l.ask(2, Noodle.Take);
    expect(l.of(2)).toBeDefined();
  }
});

test("with nobody to ask there is still the pot", () => {
  const l = pot([[1, -9, -16]], []);
  l.pass(1);
  l.ask(1, Noodle.Take);
  l.walk(1, -12, -15);
  l.reel([1], 12);
  expect(l.said(Noodle.Pot).map((e) => e.id)).toEqual([1]);
  expect(l.of(1)).toBeUndefined();
});

test("out of season nobody is cooking", () => {
  for (const season of [Season.None, Season.NewYear]) {
    const o = open(EVENING), a = o.join();
    o.room.season = () => season;
    a.put(-9, -14);
    o.pass(8);
    expect(a.heard.some((e) => e.k === "noodle" && e.a === Noodle.Lies)).toBe(season === Season.NewYear);
  }
});

test("the table is laid where one can walk", () => {
  for (const way of [HERS, ...THEIRS]) for (const p of spaced(way).slice(Math.ceil(1 / GAP))) expect([p.x, p.y, grid.isWalkable(Math.round(p.x), Math.round(p.y))]).toEqual([p.x, p.y, true]);
  expect(Math.hypot(OUT.x - POT.x, OUT.y - POT.y)).toBeLessThan(POT_REACH);
  expect(DAZED_MS).toBeLessThan(3000);
});
