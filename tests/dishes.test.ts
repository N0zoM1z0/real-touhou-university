import { describe, expect, test } from "bun:test";
import { AWAKE_MS, Dish, GUESTS, invited, Is, MORNING, MOST_DISHES, PILES, TUB } from "../src/shared/dishes";
import { clockAt } from "./campus";
import { hall, standing } from "./hall";

const morning = (people: Array<[number, number, number]>) => {
  const h = hall(people);
  h.clock.at = clockAt(1, MORNING[0] + 5);
  h.pass(0.1);
  return h;
};
/** On foot, at a walk, and for as long as it takes. */
const walk = (h: ReturnType<typeof hall>, id: number, x: number, y: number, rest = 0) => {
  const s = h.souls.find((q) => q.id === id)!;
  for (let i = 0; i < 400 && Math.hypot(s.x - x, s.y - y) > 0.3; i++) {
    const w = h.s.dishes.hands.get(id)?.wobble ?? 0;
    if (rest && w > rest) h.pass(1.2);
    h.pass(0.06, () => {
      const d = Math.hypot(x - s.x, y - s.y), go = Math.min(d, 4.2 * 0.066);
      Object.assign(s, { x: s.x + ((x - s.x) / d) * go, y: s.y + ((y - s.y) / d) * go });
    });
  }
};
const [FIRST] = PILES;

describe("The morning after", () => {
  test("only in the morning, and the same guests for everybody", () => {
    const h = hall([[1, 8, 2]]);
    h.pass(1);
    expect(h.s.dishes.on).toBe(false);
    h.clock.at = clockAt(1, MORNING[0] + 5);
    h.pass(0.1);
    expect(h.s.dishes.on).toBe(true);
    expect(h.of("dishes", Dish.Guest)).toHaveLength(GUESTS);
    expect(invited(4, 10)).toEqual(invited(4, 10));
    expect(new Set(invited(4, 10)).size).toBe(GUESTS);
    h.clock.at = clockAt(1, MORNING[1] + 1);
    h.pass(0.1);
    expect(h.of("dishes", Dish.Over)).toMatchObject([{ to: 2 }]);
    expect(h.s.greet(h.now()).some((e) => e.k === "dishes")).toBe(false);
  });

  test("piles, guests and the tub are where one can get at them", () => {
    const h = morning([]);
    for (const p of [...PILES, ...h.s.dishes.guests, TUB]) expect(standing(Math.round(p.x), Math.round(p.y))).toBe(true);
  });

  test("a few at a time get there; a tower does not", () => {
    const h = morning([[1, FIRST.x, FIRST.y - 1]]);
    h.ask(1, { k: "dishes", a: Dish.Take });
    walk(h, 1, TUB.x - 1, TUB.y);
    expect(h.of("dishes", Dish.Tub)).toMatchObject([{ id: 1, to: 4 }]);
    const far = morning([[1, PILES[2].x, PILES[2].y - 1]]);
    for (let i = 0; i < 6; i++) far.ask(1, { k: "dishes", a: Dish.Take });
    expect(far.s.dishes.hands.get(1)!.n).toBeLessThanOrEqual(MOST_DISHES);
    walk(far, 1, 15, 3);
    expect(far.of("dishes", Dish.Crash)).toHaveLength(1);
  });

  test("standing still helps", () => {
    const h = morning([[1, PILES[2].x, PILES[2].y - 1]]);
    for (const g of h.s.dishes.guests) g.is = Is.Out;
    for (let i = 0; i < 6; i++) h.ask(1, { k: "dishes", a: Dish.Take });
    walk(h, 1, 3, 3, 0.4);
    walk(h, 1, TUB.x - 1, TUB.y, 0.4);
    expect(h.of("dishes", Dish.Tub)).toMatchObject([{ to: 10 }]);
  });

  test("a crash wakes whoever is near, and they have another one", () => {
    const h = morning([[1, FIRST.x, FIRST.y - 1]]);
    h.ask(1, { k: "dishes", a: Dish.Take });
    const before = h.s.dishes.piles.reduce((a, b) => a + b, 0);
    h.s.dishes.hands.get(1)!.wobble = 1.2;
    h.pass(0.1);
    expect(h.s.dishes.broken).toBe(4);
    const awake = h.s.dishes.guests.filter((g) => g.is === Is.Awake).length;
    expect(awake).toBeGreaterThan(0);
    expect(h.s.dishes.piles.reduce((a, b) => a + b, 0)).toBe(before + awake * 3);
    h.pass(AWAKE_MS / 1000 + 0.2);
    expect(h.s.dishes.guests.every((g) => g.is === Is.Asleep)).toBe(true);
  });

  test("guests slide, knock each other on, and go out by the door", () => {
    const h = morning([[1, 9, 4]]);
    const [a, b] = h.s.dishes.guests;
    for (const g of h.s.dishes.guests) g.is = Is.Out;
    Object.assign(a!, { x: 9, y: 3, is: Is.Asleep });
    h.ask(1, { k: "dishes", a: Dish.Shove, to: 0 });
    h.pass(2);
    expect(a!.is).toBe(Is.Out);
    Object.assign(a!, { x: 8, y: 4, is: Is.Asleep, vx: 0, vy: 0 });
    Object.assign(b!, { x: 9.5, y: 4, is: Is.Asleep, vx: 0, vy: 0 });
    Object.assign(h.souls[0]!, { x: 7, y: 4 });
    h.ask(1, { k: "dishes", a: Dish.Shove, to: 0 });
    h.pass(1);
    expect(b!.x).toBeGreaterThan(10);
    h.pass(4);
    expect(standing(Math.round(b!.x), Math.round(b!.y))).toBe(true);
  });

  test("not with one's hands full, and whoever leaves puts them back", () => {
    const h = morning([[1, FIRST.x, FIRST.y - 1]]);
    h.ask(1, { k: "dishes", a: Dish.Take });
    Object.assign(h.s.dishes.guests[0]!, { x: FIRST.x + 1, y: FIRST.y - 1 });
    h.ask(1, { k: "dishes", a: Dish.Shove, to: 0 });
    expect(h.of("dishes", Dish.Shove)).toHaveLength(0);
    h.s.left(1, h.now());
    expect(h.s.dishes.piles).toEqual(PILES.map((p) => p.n));
  });

  test("when all of it is done, it is done until tomorrow", () => {
    const h = morning([[1, 11, 1]]);
    h.s.dishes.piles.fill(0);
    for (const g of h.s.dishes.guests) g.is = Is.Out;
    h.pass(0.2);
    expect(h.of("dishes", Dish.Over)).toMatchObject([{ to: 1, tx: GUESTS }]);
    h.pass(2);
    expect(h.s.dishes.on).toBe(false);
    h.clock.at = clockAt(2, MORNING[0] + 5);
    h.pass(0.1);
    expect(h.s.dishes.on).toBe(true);
  });
});
