import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { Quake } from "../src/shared/quake";
import { HEAVES, RAIN_SEC, SAT_SEC, SEIJA_ID, Turn, TURN_SEC, turnAt, Turnover, WARN_SEC } from "../src/shared/tenchi";
import { campus, clockAt, grid, open } from "./campus";

const EVENING = clockAt(0, turnAt(0) + 1);

function set(residents: Array<[string, number, number]> = [["cirno", -24, -17], ["meiling", -22, -17], ["reimu", -23, -15], ["alice", 30, 20]], quiet = () => true) {
  const c = campus(residents, [[1, -25, -17], [2, -24, -16]]), q = new Turnover(c.field, quiet);
  let now = 80_000, clock = EVENING;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) q.tick((clock += 0.066), (now += 66)); };
  const ask = (id: number, a: Turn, tx?: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "turn", x: 0, y: 0, a, tx }, now);
  const wait = (ms: number) => void (now += ms);
  return { ...c, q, pass, ask, wait };
}

describe("the table", () => {
  test("is put down near somebody, once a day, and turned over when everybody has had time to read", () => {
    const c = set();
    c.pass(1);
    const at = c.of(Turn.Set)[0]!;
    expect(at.id).toBe(SEIJA_ID);
    expect(Math.min(...c.people.map((p) => Math.hypot(p.x - at.x, p.y - at.y)))).toBeLessThan(10);
    expect(grid.isWalkable(at.x, at.y)).toBe(true);
    c.pass(WARN_SEC - 2);
    expect(c.of(Turn.Flip).length).toBe(0);
    c.pass(3);
    expect(c.of(Turn.Flip).length).toBe(1);
    c.pass(TURN_SEC + RAIN_SEC + 5);
    expect(c.of(Turn.Right).map((e) => e.to)).toEqual([0]);
    c.pass(40);
    expect(c.of(Turn.Set).length).toBe(1);
    expect(c.q.busy).toBe(false);
  });

  test("not while something else is wrong with the ground, and not for nobody", () => {
    const c = set([], () => false);
    c.pass(5);
    expect(c.said).toEqual([]);
    const d = set();
    d.people.length = 0;
    d.pass(5);
    expect(d.said).toEqual([]);
  });

  test("residents near by fall, are kept off their feet for it, and all come down again on open ground", () => {
    const c = set();
    c.pass(WARN_SEC + 1);
    const fell = c.of(Turn.Fall).map((e) => e.id);
    expect(fell.length).toBeGreaterThan(0);
    expect(fell).not.toContain(103);
    expect([...c.lifted].sort()).toEqual([...fell].sort());
    c.pass(TURN_SEC + 0.2);
    const rain = c.of(Turn.Rain);
    expect(rain.map((e) => e.id).sort()).toEqual([...fell].sort());
    for (const e of rain) {
      expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
      expect(e.to!).toBeLessThanOrEqual(RAIN_SEC * 1000);
    }
    c.pass(RAIN_SEC + 0.5);
    expect(c.lifted.size).toBe(0);
  });

  test("whoever holds on does not fall; whoever has fallen cannot take hold again", () => {
    const c = set([]);
    c.pass(1);
    c.ask(1, Turn.Fall);
    expect(c.of(Turn.Fall).length).toBe(0);
    c.ask(1, Turn.Hold);
    c.pass(WARN_SEC + 1);
    c.ask(2, Turn.Fall);
    c.ask(2, Turn.Hold);
    expect([...c.q.holding.keys()]).toEqual([1]);
    expect([...c.q.fallen.keys()]).toEqual([2]);
    c.ask(1, Turn.Drift, 0.5);
    expect(c.of(Turn.Drift).length).toBe(0);
    c.ask(2, Turn.Drift, 7);
    c.ask(2, Turn.Drift, 0.2);
    c.wait(400);
    c.ask(2, Turn.Drift, NaN);
    expect(c.of(Turn.Drift).map((e) => e.tx)).toEqual([1]);
  });

  test("can be put back by hand, but not while she sits on it, not from afar, and not from the sky", () => {
    const c = set([]);
    c.pass(1);
    c.ask(1, Turn.Hold);
    c.ask(2, Turn.Hold);
    c.pass(WARN_SEC + 1);
    const t = c.of(Turn.Set)[0]!;
    Object.assign(c.people[0]!, { x: t.x + 1, y: t.y });
    c.ask(1, Turn.Heave);
    expect(c.of(Turn.Heave).length).toBe(0);
    c.pass(SAT_SEC);
    for (let i = 0; i < HEAVES; i++) {
      expect(c.of(Turn.Right).length).toBe(0);
      if (c.people[1]!.x !== t.x + 1) c.ask(2, Turn.Heave);
      c.ask(1, Turn.Heave);
      c.ask(1, Turn.Heave);
      c.wait(260);
    }
    expect(c.of(Turn.Heave).map((e) => e.id)).toEqual(Array(HEAVES).fill(1));
    expect(c.of(Turn.Right)[0]!.to).toBe(1);
  });

  test("somebody new is told everything; somebody who leaves is let go of; an empty campus is the right way up", () => {
    const c = set();
    expect(c.q.greet()).toEqual([]);
    c.pass(1);
    c.ask(1, Turn.Hold);
    c.pass(WARN_SEC + 1);
    c.ask(2, Turn.Fall);
    expect(c.q.greet().slice(0, 2).map((e) => e.a)).toEqual([Turn.Set, Turn.Flip]);
    expect(c.q.greet().filter((e) => e.id < 100 && e.id > 0).map((e) => [e.id, e.a])).toEqual([[1, Turn.Hold], [2, Turn.Fall]]);
    c.q.left(2);
    expect(c.of(Turn.Fall).at(-1)!.to).toBe(-1);
    expect(c.q.fallen.has(2)).toBe(false);
    c.q.emptied();
    expect(c.lifted.size).toBe(0);
    expect(c.q.greet()).toEqual([]);
  });

  test("on the real campus, for a real player, and nobody is left up there", () => {
    const o = open(turnAt(0) - 4), a = o.join();
    a.put(-14, -12);
    o.pass(4 + WARN_SEC + 2);
    const turn = (k: Turn) => a.heard.filter((e) => e.k === "turn" && e.a === k);
    expect(turn(Turn.Set).length).toBe(1);
    expect(turn(Turn.Flip).length).toBe(1);
    a.say({ k: "turn", a: Turn.Fall });
    o.pass(0.3);
    expect(turn(Turn.Fall).some((e) => e.id === a.s.id)).toBe(true);
    o.pass(0.5);
    a.say({ k: "turn", a: Turn.Drift, tx: -0.4 });
    o.pass(0.3);
    expect(turn(Turn.Drift)[0]!.tx).toBe(-0.4);
    expect(a.heard.some((e) => e.k === "quake" && e.a === Quake.Here && e.at! > turn(Turn.Set)[0]!.at!)).toBe(false);
    o.pass(TURN_SEC + RAIN_SEC);
    expect(turn(Turn.Right).length).toBe(1);
    const games = (o.room as unknown as { games: { turnover: Turnover } }).games;
    expect(games.turnover.busy).toBe(false);
    expect(turn(Turn.Rain).length).toBe(turn(Turn.Fall).filter((e) => e.id !== a.s.id).length);
  });

  test("the paper has words for all of it", () => {
    for (const d of ["fell", "hung", "righted"] as const) expect(DEEDS).toContain(d);
  });
});
