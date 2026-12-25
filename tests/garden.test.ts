import { describe, expect, test } from "bun:test";
import { OnLoan } from "../src/shared/onloan";
import { Dir } from "../src/shared/protocol";
import { BED, NEEDS, PACE, SIGN, Stroll, Yuuka } from "../src/shared/stroll";
import { campus, grid, open } from "./campus";

const HOME = { x: 28, y: -1 };

function garden(players: Array<[number, number, number]>, residents: Array<[string, number, number]> = []) {
  const c = campus([["yuuka", HOME.x, HOME.y], ...residents], players);
  const her = new OnLoan(c.field, "yuuka", PACE), y = new Yuuka(c.field, her);
  let now = 1000;
  const pass = (sec: number, each?: () => void) => { for (let t = 0; t < sec; t += 0.1) { now += 100; each?.(); her.tick(now); y.tick(0.1, now); } };
  const put = (id: number, x: number, y: number, dir = Dir.Down) => void Object.assign(c.people.find((p) => p.id === id)!, { x, y, dir });
  return { ...c, y, her, pass, put, now: () => now, all: (a: Stroll) => c.said.filter((e) => e.k === "stroll" && e.a === a), ask: (id: number, a: Stroll, to = 0) => y.ask(c.people.find((p) => p.id === id)!, { k: "stroll", x: 0, y: 0, a, to }, now) };
}

describe("she does not run", () => {
  test("the bed can be stepped on, all of it, and walked round", () => {
    for (const b of [...BED, SIGN]) expect(grid.isWalkable(b.x, b.y)).toBe(true);
    expect(grid.isWalkable(HOME.x, HOME.y)).toBe(true);
    expect(BED.some((b) => b.x === HOME.x && b.y === HOME.y)).toBe(false);
  });

  test("beside the flowers is not on them", () => {
    const g = garden([[1, 30, -1]]);
    g.pass(5);
    expect(g.said).toEqual([]);
  });

  test("she comes in a straight line at a walk, and whoever it was is planted, watered, and let go", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y]]);
    g.pass(0.2);
    g.put(1, 10, -4);
    expect(g.all(Stroll.Trod)).toHaveLength(1);
    let last = { x: HOME.x, y: HOME.y };
    g.pass(9, () => {
      expect(Math.hypot(g.y.x - last.x, g.y.y - last.y)).toBeLessThan(g.y.x ? PACE * 0.1 + 0.05 : 99);
      if (g.y.x) last = { x: g.y.x, y: g.y.y };
    });
    expect(g.all(Stroll.Plant)).toEqual([]);
    g.pass(6);
    expect(g.all(Stroll.Plant).map((e) => e.to)).toEqual([1]);
    g.pass(22);
    expect(g.all(Stroll.Water)).toHaveLength(NEEDS);
    expect(g.all(Stroll.Up).map((e) => e.to)).toEqual([1]);
    g.pass(3);
    expect(g.all(Stroll.Home)).toHaveLength(1);
    expect(g.lifted.size).toBe(0);
    expect(g.said.every((e) => Number.isFinite(e.x) && Number.isFinite(e.y))).toBe(true);
  });

  test("whoever stands still and looks at her gets a flower instead", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y]]);
    g.pass(0.2);
    g.put(1, 20, -1, Dir.Right);
    g.pass(9);
    expect(g.all(Stroll.Spared).map((e) => e.to)).toEqual([1]);
    expect(g.all(Stroll.Plant)).toEqual([]);
    g.pass(5);
    expect(g.all(Stroll.Home)).toHaveLength(1);
    // The other way round is only standing still
    const h = garden([[1, BED[2]!.x, BED[2]!.y]]);
    h.pass(0.2);
    h.put(1, 20, -1, Dir.Left);
    h.pass(9);
    expect(h.all(Stroll.Plant)).toHaveLength(1);
  });

  test("the petal goes to somebody else, not straight back, and she follows it", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y], [2, 12, -4], [3, 30, 8]]);
    g.pass(0.2);
    g.put(1, 13, -4);
    g.ask(1, Stroll.Pass, 3);
    expect(g.all(Stroll.Pass)).toEqual([]);
    g.ask(1, Stroll.Pass, 2);
    expect(g.all(Stroll.Pass)).toHaveLength(1);
    g.ask(2, Stroll.Pass, 1);
    g.ask(1, Stroll.Pass, 2);
    expect(g.all(Stroll.Pass)).toHaveLength(1);
    g.put(1, 5, -4);
    g.pass(14);
    expect(g.all(Stroll.Plant).map((e) => e.to)).toEqual([2]);
    // A friend is quicker
    g.put(1, 13, -4);
    for (let i = 0; i < NEEDS; i++) {
      g.ask(1, Stroll.Water, 2);
      g.ask(1, Stroll.Water, 2);
      g.pass(0.7);
    }
    expect(g.all(Stroll.Up)).toHaveLength(1);
    expect(g.all(Stroll.Water).every((e) => e.id === 1)).toBe(true);
  });

  test("a resident will do, runs, and is given back", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y]], [["cirno", 20, -2]]);
    const cirno = g.npcs[1]!.id;
    g.pass(0.2);
    g.put(1, 20, -1);
    g.ask(1, Stroll.Pass, cirno);
    expect(g.errands.has(cirno)).toBe(true);
    g.pass(12);
    expect(g.all(Stroll.Plant).map((e) => e.to)).toEqual([cirno]);
    expect(g.lifted.has(cirno)).toBe(true);
    g.pass(26);
    expect(g.lifted.size).toBe(0);
    expect(g.errands.has(cirno)).toBe(false);
  });

  test("behind a door one is safe for a while, and she is there when it opens", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y], [2, -20, 0]]);
    g.pass(0.2);
    g.put(1, 24, -1);
    g.pass(0.4);
    const [me] = g.people.splice(g.people.findIndex((p) => p.id === 1), 1);
    g.y.left(1);
    g.pass(10);
    expect(g.all(Stroll.Walk).at(-1)!.at).toBeGreaterThan(2);
    g.people.push(me!);
    g.pass(1);
    expect(g.all(Stroll.Plant)).toHaveLength(1);
    // And if it never does, she goes home
    const h = garden([[1, BED[2]!.x, BED[2]!.y], [2, -20, 0]]);
    h.pass(0.2);
    h.people.splice(0, 1);
    h.y.left(1);
    h.pass(45);
    expect(h.all(Stroll.Home)).toHaveLength(1);
  });

  test("one can climb out, and everybody can leave", () => {
    const g = garden([[1, BED[2]!.x, BED[2]!.y]]);
    g.pass(6);
    expect(g.y.planted.size).toBe(1);
    g.ask(1, Stroll.Up);
    expect(g.y.planted.size).toBe(0);
    g.put(1, 30, 0);
    g.pass(0.2);
    g.put(1, BED[7]!.x, BED[7]!.y);
    g.pass(2);
    g.y.emptied();
    expect(g.lifted.size).toBe(0);
  });

  test("on the real campus she leaves her post, and is back at it", () => {
    const h = open(12 * 60), a = h.join();
    a.put(BED[1]!.x, BED[1]!.y);
    h.pass(1);
    expect(a.heard.some((e) => e.k === "stroll" && e.a === Stroll.Trod)).toBe(true);
    h.pass(40);
    expect(a.heard.some((e) => e.k === "stroll" && e.a === Stroll.Home)).toBe(true);
    h.pass(25);
    const [y] = (h.room as unknown as { npcSystem: { byChar(id: string): Array<{ x: number; y: number }> } }).npcSystem.byChar("yuuka");
    expect(Math.hypot(y!.x - HOME.x, y!.y - HOME.y)).toBeLessThan(2.5);
  });
});
