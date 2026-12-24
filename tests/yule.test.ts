/** Christmas: when it is, who may shake what, and whether a turtle can do it in one night. */
import { describe, expect, test } from "bun:test";
import { START_MINUTE } from "../src/shared/campus_clock";
import { Season, seasonAt } from "../src/shared/season";
import { dropSec, FALL_SEC, givingBack, GLOBE, PARCELS, SETTLE_MS, sleighAt, Yule, Yuletide } from "../src/shared/yule";
import { campus, clockAt, grid, open } from "./campus";

test("is the same three days for everybody, and no other", () => {
  const at = (iso: string) => seasonAt(Date.parse(iso)) === Season.Christmas;
  expect(["2026-12-23T23:59:59Z", "2026-12-24T00:00:00Z", "2026-12-25T12:00:00Z", "2026-12-26T23:59:59Z", "2026-12-27T00:00:00Z", "2026-06-25T12:00:00Z"].map(at)).toEqual([false, true, true, true, false, false]);
  // The whole of the 25th, from Kiritimati to Baker Island
  expect(at("2026-12-25T00:00:00+14:00") && at("2026-12-25T23:59:59-12:00")).toBe(true);
});

describe("The globe", () => {
  const set = (on = true) => {
    const h = campus([], [[1, GLOBE.x + 1, GLOBE.y], [2, 20, 20]]);
    return { h, y: new Yuletide(h.field, () => on) };
  };
  const ask = { k: "yule", x: 0, y: 0, a: Yule.Shake } as const;

  test("has to be within reach, and has to settle", () => {
    const { h, y } = set();
    y.ask(h.people[1]!, ask, 10, 0);
    expect(h.said).toEqual([]);
    y.ask(h.people[0]!, ask, 10, 0);
    y.ask(h.people[0]!, ask, 11, SETTLE_MS - 1);
    expect(h.of(Yule.Shake)).toHaveLength(1);
    y.ask(h.people[0]!, ask, 40, SETTLE_MS);
    expect(h.of(Yule.Shake).map((e) => e.id)).toEqual([1, 1]);
  });

  test("is not there in June", () => {
    const { h, y } = set(false);
    y.ask(h.people[0]!, ask, 10, 0);
    for (let t = 0; t < 2_000_000; t += 10_000) y.tick(t / 1000, t);
    expect(h.said).toEqual([]);
  });

  test("is picked up by somebody outside if nobody inside does, and not for an empty campus", () => {
    const { h, y } = set();
    const run = (from: number, to: number) => { for (let t = from; t < to; t += 1000) y.tick(t / 1000, t); };
    run(0, 60_000);
    expect(h.of(Yule.Shake).map((e) => e.id)).toEqual([0]);
    run(60_000, 400_000);
    expect(h.of(Yule.Shake)).toHaveLength(1);
    run(400_000, 500_000);
    expect(h.of(Yule.Shake)).toHaveLength(2);
    h.people.length = 0;
    run(500_000, 2_000_000);
    expect(h.of(Yule.Shake)).toHaveLength(2);
  });

  test("stands on open ground", () => {
    expect(grid.isWalkable(GLOBE.x, GLOBE.y)).toBe(true);
  });
});

describe("One night only", () => {
  test("the sleigh passes over every door in order, and is gone long before morning", () => {
    PARCELS.forEach((p, i) => {
      const at = sleighAt(dropSec(i) + 0.001)!;
      expect(Math.hypot(at.x - p.x, at.y - p.y)).toBeLessThan(0.1);
      expect(i === 0 || dropSec(i) > dropSec(i - 1)).toBe(true);
      expect(grid.isWalkable(p.x, p.y)).toBe(true);
      expect(grid.isWalkable(Math.round(p.hx), Math.round(p.hy))).toBe(true);
    });
    expect(sleighAt(90)).toBeNull();
    expect(givingBack(clockAt(0, 20 * 60 + 59))).toBeNull();
    expect(givingBack(clockAt(1, 6 * 60))!.night).toBe(0);
    expect(givingBack(clockAt(0, START_MINUTE))).toBeNull();
  });

  test("a parcel is opened once, by somebody who is there, after it has landed", () => {
    const h = campus([], [[1, PARCELS[0]!.x, PARCELS[0]!.y], [2, 0, 0]]);
    const y = new Yuletide(h.field, () => true);
    const nine = clockAt(0, 21 * 60), ask = { k: "yule", x: 0, y: 0, a: Yule.Open, to: 0 } as const;
    const landed = nine + dropSec(0) + FALL_SEC + 0.1;
    y.ask(h.people[0]!, ask, nine, 0);
    y.ask(h.people[1]!, ask, landed, 0);
    for (const to of [-1, 6, 0.5, 99]) y.ask(h.people[0]!, { ...ask, to }, landed, 0);
    expect(h.said).toEqual([]);
    y.ask(h.people[0]!, ask, landed, 0);
    y.ask(h.people[0]!, ask, landed + 1, 0);
    expect(h.of(Yule.Open).map((e) => [e.id, e.to, e.tx])).toEqual([[1, 0, 1]]);
    expect(y.greet(landed + 2).map((e) => e.tx)).toEqual([1]);
    // Tomorrow there is another
    expect(y.greet(clockAt(1, 22 * 60))).toEqual([]);
    y.ask(h.people[0]!, ask, landed + 960, 0);
    expect(h.of(Yule.Open)).toHaveLength(2);
  });
});

test("on the real campus everybody hears of it, wherever they are", () => {
  const { room, join, pass } = open(12 * 60);
  room.season = () => Season.Christmas;
  const a = join(), b = join();
  pass(0.2);
  a.put(GLOBE.x, GLOBE.y);
  b.put(35, -10);
  a.say({ k: "yule", a: Yule.Shake });
  pass(0.2);
  expect(b.heard.filter((e) => e.k === "yule").map((e) => [e.id, e.a])).toEqual([[a.s.id, Yule.Shake]]);
});
