import { describe, expect, test } from "bun:test";
import WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { BARE, bareness, HALF_MS, PATH, STEPS, Trails } from "../src/shared/trails";
import { campus, open } from "./campus";

function set(players: Array<[number, number, number]> = [[1, 0, -6]]) {
  const c = campus([], players), g = new TownGrid(WORLD as never), t = new Trails(c.field, () => g);
  let now = 1000;
  const tick = (ms = 66) => t.tick((now += ms));
  /** Up and down between two tiles, `n` times over each. */
  const pace = (n: number, ax = 0, bx = 1, y = -6) => {
    for (let i = 0; i < n * 2; i++) {
      Object.assign(c.people[0]!, { x: i & 1 ? bx : ax, y });
      tick();
    }
  };
  const heard = () => new Map(c.said.flatMap((e) => (e.k === "trail" ? e.list!.flatMap((_, i, l) => (i & 1 ? [] : [[l[i]!, l[i + 1]!] as const])) : [])));
  return { ...c, g, t, tick, pace, heard, at: (x: number, y = -6) => g.toIndex(x, y) };
}

describe("where people keep walking", () => {
  test("it takes a while, and standing about does not count", () => {
    const c = set();
    for (let i = 0; i < 500; i++) c.tick();
    expect(c.heard().size).toBe(0);
    c.pace(STEPS[0]);
    c.tick(1100);
    expect(c.heard().get(c.at(0))).toBe(1);
    c.pace(60);
    c.tick(1100);
    expect(c.heard().get(c.at(0))).toBe(BARE);
    expect(c.heard().size).toBe(2);
  });

  test("whoever sits on something has their feet elsewhere", () => {
    const c = set();
    c.riding.add(1);
    c.pace(40);
    c.tick(1100);
    expect(c.said).toEqual([]);
  });

  test("grows over when nobody comes, and is told once per step", () => {
    const c = set();
    c.pace(60);
    c.tick(1100);
    const n = c.said.length;
    c.tick(HALF_MS);
    c.tick(1100);
    expect(c.heard().get(c.at(0))).toBe(bareness(29.9));
    expect(c.said.length).toBeLessThanOrEqual(n + 2);
    for (let i = 0; i < 6; i++) c.tick(HALF_MS);
    c.tick(1100);
    expect(c.heard().get(c.at(0))).toBe(0);
    expect(c.t.greet()).toEqual([]);
  });

  test("is still there in the morning, a little fainter, and nonsense is not", () => {
    const c = set();
    c.pace(40);
    const kept = JSON.parse(JSON.stringify(c.t.remember()));
    expect(c.t.fresh).toBe(false);
    const d = set();
    d.t.recall(kept, HALF_MS);
    expect(d.t.greet()[0]!.list).toEqual([c.at(0), bareness(20), c.at(1), bareness(20)]);
    for (const bad of [null, "x", {}, [1], [-1, 9, 1.5, 9, 99_999, 9, "a", 9, 7, NaN, 8, -4, 9, 1e9]]) {
      const e = set();
      e.t.recall(bad, 0);
      expect(e.t.greet()).toEqual([]);
    }
  });

  test("residents notice", () => {
    const g = new TownGrid(WORLD as never), from = { x: -4, y: -6 }, to = { x: 6, y: -6 };
    const before = g.findPath(from.x, from.y, to.x, to.y, 0, false)!;
    // One row further on, somebody has made a path
    const row = -7;
    const ok = Array.from({ length: 11 }, (_, i) => g.isWalkable(from.x + i, row)).every(Boolean);
    expect(ok).toBe(true);
    expect(before.filter((p) => p.y === row).length).toBeLessThan(3);
    for (let x = from.x; x <= to.x; x++) g.wear(g.toIndex(x, row), true);
    const after = g.findPath(from.x, from.y, to.x, to.y, 0, false)!;
    expect(after.filter((p) => p.y === row).length).toBeGreaterThan(5);
    expect(PATH).toBeLessThan(BARE);
  });
});

test("on the real campus, a newcomer is shown the path, and the feet of the bus are not ours", () => {
  const { room, join, pass } = open(12 * 60);
  const a = join();
  for (let i = 0; i < 60; i++) {
    a.put(i % 6, -6);
    pass(0.07);
  }
  pass(1.2);
  expect(a.heard.some((e) => e.k === "trail")).toBe(true);
  const b = join();
  expect(b.heard.filter((e) => e.k === "trail").flatMap((e) => e.list!).length).toBeGreaterThanOrEqual(12);
  expect(room.trails.remember().length).toBeGreaterThanOrEqual(12);
});
