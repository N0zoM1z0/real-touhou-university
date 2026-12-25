import { describe, expect, test } from "bun:test";
import { OnLoan } from "../src/shared/onloan";
import { Dir } from "../src/shared/protocol";
import { BED, NEEDS, PACE, SIGN, Stroll, Yuuka } from "../src/shared/stroll";
import { Beam, KICK, LOADS, Parasols, STAND, WIND_MS } from "../src/shared/parasol";
import { FULL, Seed, Seeds, TALL, VOLLEY } from "../src/shared/seeds";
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

describe("the parasol", () => {
  const armed = (players: Array<[number, number, number]>, residents: Array<[string, number, number]> = []) => {
    const c = campus(residents, players), p = new Parasols(c.field);
    let now = 1000;
    const who = (id: number) => c.people.find((q) => q.id === id)!;
    const ask = (id: number, a: Beam, to = 0, tx = 0) => p.ask(who(id), { k: "parasol", x: 0, y: 0, a, to, tx }, now);
    const pass = (ms: number) => { for (let t = 0; t < ms; t += 50) { now += 50; p.tick(now); } };
    const take = (id: number) => { const w = who(id), at = { x: w.x, y: w.y }; Object.assign(w, STAND); ask(id, Beam.Take); Object.assign(w, at); };
    return { ...c, p, who, ask, pass, take, all: (a: Beam) => c.said.filter((e) => e.k === "parasol" && e.a === a) };
  };
  // A long way of nothing: the southern avenue
  const ROAD = { x: 0, y: -10 };

  test("the stand can be reached, and a parasol has to be fetched from it", () => {
    expect(grid.isWalkable(STAND.x, STAND.y)).toBe(true);
    const g = armed([[1, ROAD.x, ROAD.y]]);
    g.ask(1, Beam.Take);
    g.ask(1, Beam.Aim, 1, 3);
    g.pass(1000);
    expect(g.said).toEqual([]);
  });

  test("whoever holds it goes backwards, the longer it was held back the further", () => {
    let last = 0;
    for (const power of [1, 2, 3]) {
      const g = armed([[1, ROAD.x, ROAD.y]]);
      g.take(1);
      g.ask(1, Beam.Aim, 5, power);
      g.pass(WIND_MS + 60);
      const [n, x, y] = g.all(Beam.Fire)[0]!.list!;
      expect(n).toBe(LOADS - 1);
      expect(y! - 64).toBeGreaterThan(ROAD.y + last);
      expect(Math.hypot(x! - 64 - ROAD.x, y! - 64 - ROAD.y)).toBeLessThan(KICK[power - 1]! + 3);
      last = y! - 64 - ROAD.y;
    }
  });

  test("in front one goes forwards, close behind one goes along, and beside it nothing happens", () => {
    const g = armed([[1, 0, -10], [2, 0, -13], [3, 0, -9], [4, 3, -10]], [["cirno", 0, -14]]);
    g.take(1);
    g.ask(1, Beam.Aim, 5, 2);
    g.pass(WIND_MS + 60);
    const hits = new Map(g.all(Beam.Hit).map((e) => [e.id, e]));
    expect(hits.get(2)!.ty!).toBeLessThan(-13);
    expect(hits.get(3)!.ty!).toBeGreaterThan(-9);
    expect(hits.has(4)).toBe(false);
    expect(hits.has(g.npcs[0]!.id)).toBe(true);
    expect(g.lifted.size).toBe(0);
  });

  test("two of them head to head go twice as far, and so does the copy", () => {
    const g = armed([[1, 0, -8], [2, 0, -12]]);
    g.take(1);
    g.take(2);
    g.ask(1, Beam.Aim, 5, 2);
    g.pass(200);
    g.ask(2, Beam.Aim, 1, 2);
    g.pass(WIND_MS + 60);
    expect(g.all(Beam.Clash)).toHaveLength(1);
    expect(g.all(Beam.Fire)).toHaveLength(2);
    expect(g.all(Beam.Hit)).toEqual([]);
    const m = armed([[1, 0, -8]], [["marisa", 0, -12]]);
    m.take(1);
    m.ask(1, Beam.Aim, 5, 2);
    m.pass(WIND_MS + 60);
    expect(m.all(Beam.Clash)[0]!.to).toBe(m.npcs[0]!.id);
    expect(m.lifted.size).toBe(0);
  });

  test("it is spent after so many, and goes home with whoever leaves", () => {
    const g = armed([[1, ROAD.x, ROAD.y]]);
    g.take(1);
    for (let i = 0; i < LOADS + 2; i++) {
      g.ask(1, Beam.Aim, 5, 1);
      g.pass(1600);
    }
    expect(g.all(Beam.Fire)).toHaveLength(LOADS);
    expect(g.all(Beam.Back).map((e) => e.to)).toEqual([1]);
    g.take(1);
    g.p.left(1);
    expect(g.p.held.size).toBe(0);
    g.ask(1, Beam.Aim, 99, 7);
    expect(g.all(Beam.Aim)).toHaveLength(LOADS);
  });
});

describe("seeds", () => {
  const mouth = (players: Array<[number, number, number]>, residents: Array<[string, number, number]> = []) => {
    const c = campus(residents, players), s = new Seeds(c.field, (x, y) => BED.some((b) => b.x === x && b.y === y));
    let now = 1000;
    const who = (id: number) => c.people.find((q) => q.id === id)!;
    const ask = (id: number, a: Seed, to = 0) => s.ask(who(id), { k: "seed", x: 0, y: 0, a, to }, now);
    const pass = (ms: number) => { now += ms; s.tick(now); };
    const eat = (id: number, n: number) => { const w = who(id), at = { x: w.x, y: w.y }; Object.assign(w, TALL); for (let i = 0; i < n; i++) { ask(id, Seed.Stuff); pass(170); } Object.assign(w, at); };
    return { ...c, s, ask, pass, eat, now: () => now, all: (a: Seed) => c.said.filter((e) => e.k === "seed" && e.a === a) };
  };

  test("so many go in, and eight come out at a time", () => {
    expect(grid.isWalkable(TALL.x, TALL.y)).toBe(true);
    const g = mouth([[1, 0, -10]]);
    g.ask(1, Seed.Stuff);
    expect(g.said).toEqual([]);
    g.eat(1, FULL + 5);
    expect(g.s.cheeks.get(1)!.n).toBe(FULL);
    g.pass(500);
    for (let i = 0; i < 5; i++) { g.ask(1, Seed.Spit, 5); g.pass(500); }
    expect(g.all(Seed.Spit).map((e) => e.tx)).toEqual([VOLLEY, VOLLEY, VOLLEY]);
    expect(g.s.cheeks.size).toBe(0);
    expect(g.s.field.size).toBeGreaterThan(0);
    for (const f of g.s.field.values()) expect(grid.isWalkable(f.x, f.y)).toBe(true);
    g.pass(200_000);
    expect(g.s.field.size).toBe(0);
  });

  test("they grow on whoever is in front, and a bump lets all of them out", () => {
    const g = mouth([[1, 0, -10], [2, 0, -13], [3, 0, -7]]);
    g.eat(1, 12);
    g.pass(500);
    g.ask(1, Seed.Spit, 5);
    g.pass(500);
    expect(g.all(Seed.Ear).map((e) => e.id)).toEqual([2]);
    g.s.bumped(1, g.now());
    g.pass(500);
    expect(g.all(Seed.Spit).at(-1)).toMatchObject({ to: 0, tx: 4, ty: 0 });
    expect(g.all(Seed.Ear).map((e) => e.id).sort()).toEqual([2, 2, 3]);
  });

  test("a flower that somebody has spat out is still a flower", () => {
    const c = campus([["yuuka", HOME.x, HOME.y]], [[1, 0, -10]]);
    const s = new Seeds(c.field, () => false), y = new Yuuka(c.field, new OnLoan(c.field, "yuuka"), (a, b) => s.crush(a, b));
    s.field.set(1, { x: 0, y: -10, until: 1e9 });
    y.tick(0.1, 1000);
    expect(c.said.map((e) => [e.k, e.a])).toContainEqual(["stroll", Stroll.Trod]);
    expect(s.field.size).toBe(0);
  });
});
