import { describe, expect, test } from "bun:test";
import { Drive } from "../src/client/drive";
import { Aloof, ALOOF_SEC, FloatingAway, HAND_SEC, KEEPS_MS, KETTLE } from "../src/shared/aloof";
import { BinOp, COORD_SCALE, POS_BYTES } from "../src/shared/protocol";
import { Ride } from "../src/shared/rides";
import { campus, grid, open } from "./campus";

const ask = (a: number, to = 0) => ({ k: "aloof" as const, x: 0, y: 0, a, to });

function setting(people: Array<[number, number, number]>) {
  const h = campus([], people), g = new FloatingAway(h.field);
  let now = 10_000;
  const pass = (sec: number) => {
    for (let t = 0; t < sec; t += 0.1) g.tick((now += 100));
  };
  const cup = (id: number, x: number = KETTLE.x, y: number = KETTLE.y) => g.cup({ id, skinIdx: 0, x, y }, now);
  return { h, g, pass, cup, ask: (i: number, a: number, to = 0) => g.ask(h.people[i]!, ask(a, to), now), at: () => now };
}

describe("Floating away", () => {
  test("it works once one is out of doors, and wears off by itself", () => {
    const f = setting([[1, 0, 0]]);
    f.cup(1);
    f.pass(1);
    expect(f.h.of(Aloof.Up)).toMatchObject([{ id: 1, to: ALOOF_SEC }]);
    expect(f.g.lets(1, f.at())).toBe(true);
    f.pass(ALOOF_SEC);
    expect(f.h.of(Aloof.Solid)).toMatchObject([{ id: 1 }]);
    f.pass(2);
    expect(f.g.lets(1, f.at())).toBe(false);
  });

  test("not from the other end of the hall, and a cup does not keep for ever", () => {
    const f = setting([]);
    f.cup(1, KETTLE.x + 5);
    f.cup(2);
    f.pass(KEEPS_MS / 1000 + 1);
    f.h.people.push({ id: 1, x: 0, y: 0, skinIdx: 0 }, { id: 2, x: 0, y: 0, skinIdx: 0 });
    f.pass(1);
    expect(f.g.up.size).toBe(0);
  });

  test("thinking of money helps at once", () => {
    const f = setting([[1, 0, 0]]);
    f.ask(0, Aloof.Solid);
    expect(f.h.said).toHaveLength(0);
    f.cup(1);
    f.pass(1);
    f.ask(0, Aloof.Solid);
    expect(f.h.of(Aloof.Solid)).toHaveLength(1);
    expect(f.g.has(1)).toBe(false);
  });

  test("two of them can hold hands, for longer, and come down together", () => {
    const f = setting([[1, 0, 0], [2, 1, 0], [3, 0, 1]]);
    f.cup(1);
    f.pass(5);
    f.cup(2);
    f.pass(0.2);
    // The third has had no tea
    f.ask(0, Aloof.Hand, 3);
    expect(f.h.of(Aloof.Hand)).toHaveLength(0);
    f.ask(0, Aloof.Hand, 2);
    expect(f.h.of(Aloof.Hand)).toMatchObject([{ id: 1, to: 2 }]);
    const [a, b] = [...f.g.up.values()];
    expect(a!.until).toBe(b!.until);
    expect(a!.until - f.at()).toBeGreaterThan((ALOOF_SEC + HAND_SEC - 1) * 1000);
    f.ask(1, Aloof.Solid);
    expect(f.h.of(Aloof.Solid).map((e) => e.id).sort()).toEqual([1, 2]);
  });

  test("going indoors ends it, and so does leaving", () => {
    const f = setting([[1, 0, 0], [2, 9, 0]]);
    f.cup(1);
    f.cup(2);
    f.pass(1);
    f.h.people.shift();
    f.pass(0.2);
    expect([...f.g.up.keys()]).toEqual([2]);
    f.g.left(2, f.at());
    expect(f.g.up.size).toBe(0);
    expect(f.g.greet(f.at())).toEqual([]);
  });

  test("the room lets them through a wall, and nobody else", () => {
    const c = open(9 * 60);
    // A place to stand with a house next to it
    let at = { x: 0, y: 0 };
    for (let x = -40; x < 40; x++) for (let y = -30; y < 20; y++) if (grid.isWalkable(x, y) && !grid.isWalkable(x + 1, y) && !grid.isWater(x + 1, y)) at = { x, y };
    const step = (tea: boolean) => {
      const p = c.join();
      p.put(at.x, at.y);
      if (tea) (c.room as unknown as { games: { aloof: FloatingAway } }).games.aloof.cup({ id: p.s.id, skinIdx: 0, x: KETTLE.x, y: KETTLE.y }, 1_000_000_000);
      c.pass(1);
      const b = new DataView(new ArrayBuffer(POS_BYTES));
      b.setUint8(0, BinOp.Pos);
      b.setInt16(1, (at.x + 1) * COORD_SCALE, true);
      b.setInt16(3, at.y * COORD_SCALE, true);
      const sock = [...(c.room as unknown as { clients: Map<never, { id: number }> }).clients].find(([, s]) => s.id === p.s.id)![0];
      c.room.onMessage(sock, b.buffer as never);
      return p.s.x;
    };
    expect(step(false)).toBe(at.x);
    expect(step(true)).toBe(at.x + 1);
  });

  test("feet have hardly any grip", () => {
    const slide = (light: boolean) => {
      const d = new Drive(), world = { land: () => true, water: () => false, light };
      d.start(0, 0);
      for (let i = 0; i < 60; i++) d.step(1 / 60, Ride.Feet, 1, 0, 1, 0, false, world);
      const from = d.x;
      for (let i = 0; i < 120; i++) d.step(1 / 60, Ride.Feet, 0, 0, 1, 0, false, world);
      return d.x - from;
    };
    expect(slide(true)).toBeGreaterThan(slide(false) + 2);
  });
});
