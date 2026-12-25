import { describe, expect, test } from "bun:test";
import { CUSHION, FLOOR, FLOOR_MATS, matOf, Pray, PRAYER_SEC } from "../src/shared/prayer";
import { headingOf } from "../src/shared/project";
import { HALL } from "../src/shared/shrine";
import { open } from "./campus";
import { hall, standing } from "./hall";

const k = "prayer" as const;

describe("The orb in the shrine", () => {
  test("has a cushion one can get to, and mats everywhere it should", () => {
    expect(standing(CUSHION.x, CUSHION.y)).toBe(true);
    for (let i = 0; i < FLOOR_MATS; i++) expect(matOf(FLOOR.x + (i % FLOOR.w), FLOOR.y + Math.floor(i / FLOOR.w))).toBe(i);
    expect(matOf(4, 5)).toBe(-1);
  });

  test("never leaves the hall, whatever one does to it", () => {
    const h = hall([[1, CUSHION.x, CUSHION.y], [2, 9, 3]]);
    h.ask(1, { k, a: Pray.In });
    const p = h.s.prayer;
    let n = 0;
    h.pass(PRAYER_SEC - 1, () => {
      Object.assign(h.souls[1]!, { x: p.x + Math.cos(n) * 0.8, y: p.y + Math.sin(n) * 0.8 });
      h.ask(2, { k, a: Pray.Hit });
      h.ask(1, { k, a: Pray.Lean, to: 1 + (n++ % 8) });
      h.ask(1, { k, a: Pray.Hit });
      expect(standing(Math.round(p.x), Math.round(p.y))).toBe(true);
      expect(p.y).toBeGreaterThan(0.9);
      expect(Math.hypot(p.vx, p.vy)).toBeLessThan(8);
    });
  });

  test("somebody alone can turn every mat, and is let out", () => {
    const h = hall([[1, CUSHION.x, CUSHION.y]]);
    h.ask(1, { k, a: Pray.In });
    const p = h.s.prayer;
    h.pass(PRAYER_SEC, () => {
      if (!p.busy) return;
      let best = -1, near = Infinity;
      for (let i = 0; i < FLOOR_MATS; i++) {
        const d = Math.hypot(FLOOR.x + (i % FLOOR.w) - p.x - p.vx * 0.4, FLOOR.y + Math.floor(i / FLOOR.w) - p.y - p.vy * 0.4);
        if (!(p.mats & (1 << i)) && d < near) [best, near] = [i, d];
      }
      const dx = FLOOR.x + (best % FLOOR.w) - p.x - p.vx * 0.4, dy = FLOOR.y + Math.floor(best / FLOOR.w) - p.y - p.vy * 0.4;
      h.ask(1, { k, a: Pray.Lean, to: headingOf(dx, dy) });
      if (Math.hypot(p.vx, p.vy) < 1.6) h.ask(1, { k, a: Pray.Hit });
    });
    const over = h.of(k, Pray.Over)[0]!;
    expect(over).toMatchObject({ id: 1, to: 1 });
    expect(over.ty).toBe(over.tx!);
    expect(p.busy).toBe(false);
  });

  test("whoever is in the way is told so, and Reimu hits it if she is in", () => {
    const h = hall([[1, CUSHION.x, CUSHION.y], [2, 11.5, 7.3]]);
    h.her.at = { x: 10, y: 6 };
    h.ask(1, { k, a: Pray.In });
    h.pass(0.3);
    h.ask(1, { k, a: Pray.Lean, to: 6 });
    h.ask(1, { k, a: Pray.Hit });
    h.pass(6);
    expect(h.of(k, Pray.Bonk).map((e) => e.id)).toContain(2);
    expect(h.of(k, Pray.Hit).some((e) => e.id === 0)).toBe(true);
    expect(h.of(k, Pray.Bonk).some((e) => e.id === 1)).toBe(false);
  });

  test("nobody hits it from afar, and it stops when its passenger leaves", () => {
    const h = hall([[1, CUSHION.x, CUSHION.y], [2, 2, 9]]);
    h.ask(2, { k, a: Pray.In });
    expect(h.s.prayer.busy).toBe(false);
    h.ask(1, { k, a: Pray.In });
    h.ask(2, { k, a: Pray.Hit });
    expect(h.of(k, Pray.Hit)).toHaveLength(0);
    h.s.left(1, h.now());
    expect(h.s.prayer.busy).toBe(false);
    expect(h.s.greet(h.now())).toEqual([]);
  });

  test("in the real hall, heard by whoever is in it", () => {
    const c = open(600), p = c.join(), away = c.join();
    p.put(-25, -12);
    p.send({ t: "enter", buildingId: "bldg_hakurei" });
    c.pass(0.5);
    expect(p.s.roomId).toBe(HALL);
    p.put(CUSHION.x, CUSHION.y);
    p.say({ k, a: Pray.In });
    c.pass(2);
    expect(p.heard.some((e) => e.k === k && e.a === Pray.Pose)).toBe(true);
    expect(away.heard.some((e) => e.k === k)).toBe(false);
    p.send({ t: "exit" });
    c.pass(0.5);
    expect(p.s.roomId).not.toBe(HALL);
    expect(p.heard.some((e) => e.k === k && e.a === Pray.Over)).toBe(false);
  });
});
