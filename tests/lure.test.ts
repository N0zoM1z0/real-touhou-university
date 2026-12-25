import { describe, expect, test } from "bun:test";
import { Crowd, isCarrier, LURE_ID } from "../src/shared/carrier";
import { Do, Fishing, JUMPS, Lure, ROD_MOST, RODS } from "../src/shared/lure";
import { OnLoan } from "../src/shared/onloan";
import { Dir } from "../src/shared/protocol";
import { campus, grid, open } from "./campus";

const ask = (a: number, to = 0) => ({ k: "lure" as const, x: 0, y: 0, a, to });
const HOME = { x: -24, y: -15 };

function fishing(people: Array<[number, number, number]>, more: Array<[string, number, number]> = []) {
  const h = campus([["reimu", HOME.x, HOME.y], ...more], people);
  h.field.posted = (id) => id === 100;
  const her = new OnLoan(h.field, "reimu"), g = new Fishing(h.field, her);
  let now = 10_000;
  const pass = (sec: number, each: (now: number) => void = () => {}) => {
    for (let t = 0; t < sec; t += 0.05) {
      now += 50;
      for (const p of h.people) if (g.riders.some((r) => r.id === p.id)) Object.assign(p, { x: g.x, y: g.y });
      each(now);
      h.arrive();
      her.tick(now);
      g.tick(0.05, now);
    }
  };
  const does = (what: Do) => h.of(Crowd.Act).filter((e) => e.to === what);
  return { h, g, her, pass, does, ask: (i: number, a: number, to = 0) => g.ask(h.people[i]!, ask(a, to), now), at: () => now };
}

describe("Fishing for Reimu", () => {
  test("has its rods where one can stand, and a number of its own", () => {
    expect(grid.isWalkable(RODS.x, RODS.y)).toBe(true);
    expect(isCarrier(LURE_ID)).toBe(true);
  });

  test("she comes for it, gets it, and is walked home", () => {
    const f = fishing([[1, RODS.x, RODS.y]]);
    f.ask(0, Crowd.Act, Do.Rod);
    Object.assign(f.h.people[0]!, { x: -31, y: -6, dir: Dir.Left });
    f.pass(0.2);
    expect(f.does(Do.Her).map((e) => e.id)).toContain(100);
    expect(f.h.lifted.has(100)).toBe(true);
    f.pass(12);
    expect(f.does(Do.Got).map((e) => e.id)).toEqual([1]);
    expect(f.h.of(Crowd.Over)[0]).toMatchObject({ to: Lure.Purse, tx: 1 });
    f.pass(2);
    expect(f.h.lifted.size + f.h.errands.size).toBe(0);
    expect(f.h.npcs[0]).toMatchObject(HOME);
  });

  test("everybody in between ends up beside it, on open ground", () => {
    const f = fishing([[1, RODS.x, RODS.y], [2, -30, -14]], [["cirno", -33, -12]]);
    f.ask(0, Crowd.Act, Do.Rod);
    Object.assign(f.h.people[0]!, { x: -37, y: -12, dir: Dir.Left });
    f.pass(8);
    const hit = f.does(Do.Knock);
    expect(hit.map((e) => e.id)).toContain(2);
    for (const e of hit) if (e.tx !== undefined) expect(grid.isWalkable(e.tx, e.ty!)).toBe(true);
    expect([...f.h.lifted].filter((id) => id !== 100)).toEqual([]);
  });

  test("with a coin before her nose she goes where one points, over anything, until the string gives", () => {
    const f = fishing([[1, RODS.x, RODS.y]]);
    f.ask(0, Crowd.Act, Do.Rod);
    f.pass(0.2);
    Object.assign(f.h.people[0]!, { x: f.g.x + 1, y: f.g.y, dir: Dir.Right });
    f.ask(0, Crowd.In);
    expect(f.g.riders).toHaveLength(1);
    f.ask(0, Crowd.Want, 3);
    const { x } = f.g;
    f.pass(5);
    expect(f.g.x).toBeGreaterThan(x + 12);
    for (let i = 0; i <= JUMPS; i++) {
      f.ask(0, Crowd.Act);
      f.pass(1.7);
    }
    expect(f.does(Do.Jump)).toHaveLength(JUMPS);
    expect(f.does(Do.Got)).toHaveLength(1);
    f.pass(4);
    expect(f.h.of(Crowd.Over)).toHaveLength(1);
    expect(f.g.riders).toHaveLength(0);
    f.pass(1);
    expect(f.h.npcs[0]).toMatchObject(HOME);
  });

  test("between two coins she cannot decide, and falls over", () => {
    const f = fishing([[1, RODS.x, RODS.y], [2, RODS.x, RODS.y]]);
    f.ask(0, Crowd.Act, Do.Rod);
    f.ask(1, Crowd.Act, Do.Rod);
    Object.assign(f.h.people[0]!, { x: -30, y: -15, dir: Dir.Left });
    Object.assign(f.h.people[1]!, { x: -18, y: -15, dir: Dir.Right });
    f.pass(3);
    expect(f.does(Do.Dizzy)).toHaveLength(1);
    f.pass(40);
    expect(f.does(Do.Got)).toHaveLength(2);
    expect(f.h.lifted.size).toBe(0);
  });

  test("whoever gets off pays, and whoever goes home leaves the rod", () => {
    const f = fishing([[1, RODS.x, RODS.y], [2, RODS.x, RODS.y]]);
    f.ask(0, Crowd.Act, Do.Rod);
    f.pass(0.2);
    Object.assign(f.h.people[0]!, { x: f.g.x, y: f.g.y });
    f.ask(0, Crowd.In);
    f.pass(0.5);
    f.ask(0, Crowd.Out);
    expect(f.does(Do.Got)).toHaveLength(1);
    f.ask(1, Crowd.Act, Do.Rod);
    f.h.people.splice(1, 1);
    f.g.left(2);
    expect(f.g.rods.size).toBe(0);
    f.g.emptied();
    expect(f.h.lifted.size + f.h.errands.size).toBe(0);
    expect(f.h.npcs[0]).toMatchObject(HOME);
  });

  test("there are only so many rods, and no thanks from afar", () => {
    const f = fishing([1, 2, 3, 4, 5].map((id) => [id, id === 5 ? 0 : RODS.x, RODS.y]));
    f.ask(4, Crowd.Act, Do.Rod);
    expect(f.g.rods.size).toBe(0);
    for (let i = 0; i < 4; i++) f.ask(i, Crowd.Act, Do.Rod);
    expect(f.g.rods.size).toBe(ROD_MOST);
  });

  test("on the real campus, at every hour, she is back where she stood", () => {
    for (const minute of [9 * 60, 12 * 60 + 30, 22 * 60]) {
      const c = open(minute), p = c.join();
      p.put(-14, 2);
      c.pass(2);
      p.put(RODS.x, RODS.y);
      p.say({ k: "lure", a: Crowd.Act, to: Do.Rod });
      c.pass(30);
      const heard = p.heard.filter((e) => e.k === "lure" && e.a === Crowd.Act);
      expect([minute, heard.some((e) => e.to === Do.Got && e.id === p.s.id)]).toEqual([minute, true]);
      c.pass(75);
      const sys = (c.room as unknown as { npcSystem: { byChar(c: string): Array<{ x: number; y: number; id: number; absent: boolean }>; errands: Map<number, unknown>; isLifted?: unknown } }).npcSystem;
      const out = sys.byChar("reimu")[0]!;
      expect(sys.errands.has(out.id)).toBe(false);
      if (!out.absent) expect([minute, Math.hypot(out.x + 24, out.y + 16) < 5]).toEqual([minute, true]);
    }
  });
});
