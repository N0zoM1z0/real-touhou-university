/** Not on Earth at the time: who is up there, and that they come down. */
import { describe, expect, test } from "bun:test";
import { airMs, CROUCH_MS, jumpAt, Leap, Leaps, swell, waveAt } from "../src/shared/leap";
import { Season } from "../src/shared/season";
import { campus } from "./campus";

const up = (season = Season.NewYear) => {
  const c = campus([], [[1, 0, 0], [2, 1, 0], [3, 20, 0]]), leaps = new Leaps(c.field, () => season);
  const say = (id: number, a: Leap, to?: number, now = 0) => leaps.ask(c.field.at(id)!, { k: "leap", x: 0, y: 0, a, to }, now);
  return { c, leaps, say };
};

describe("the jump at midnight", () => {
  test("takes longer the lower one crouches, and is over", () => {
    expect(airMs(CROUCH_MS)).toBe(1000);
    expect(airMs(9 * CROUCH_MS)).toBe(1000);
    expect(airMs(0)).toBeLessThan(400);
    expect(jumpAt(500, 1000)).toBeGreaterThan(40);
    expect([jumpAt(-1, 1000), jumpAt(1000, 1000)]).toEqual([0, 0]);
  });

  test("has the year under one's own feet at midnight exactly, from the east", () => {
    expect(waveAt(0)).toBeCloseTo(0);
    expect(waveAt(-500)).toBeGreaterThan(5);
    expect(waveAt(500)).toBeLessThan(-5);
    expect([swell(0), swell(9)]).toEqual([1, 0]);
  });

  test("leaves people up there until somebody near pulls", () => {
    const { c, leaps, say } = up();
    say(1, Leap.Up);
    say(1, Leap.Up);
    expect(c.said.length).toBe(1);
    expect(leaps.greet()).toMatchObject([{ id: 1, a: Leap.Up }]);
    say(3, Leap.Pull, 1);
    expect(leaps.up.size).toBe(1);
    say(2, Leap.Pull, 1);
    expect(leaps.up.size).toBe(0);
    expect(c.said.at(-1)).toMatchObject({ id: 2, to: 1, a: Leap.Pull });
  });

  test("lets go of everybody: when asked, in time, when they leave, and in an empty campus", () => {
    const { leaps, say } = up();
    say(1, Leap.Up);
    say(1, Leap.Free);
    expect(leaps.up.size).toBe(0);
    say(1, Leap.Up);
    leaps.tick(61_000);
    expect(leaps.up.size).toBe(0);
    say(1, Leap.Up);
    leaps.left(1);
    expect(leaps.up.size).toBe(0);
    say(1, Leap.Up);
    leaps.emptied();
    expect(leaps.greet()).toEqual([]);
  });

  test("does not hold somebody up who is up there too, and is for one night", () => {
    const { leaps, say } = up();
    say(1, Leap.Up);
    say(2, Leap.Up);
    say(2, Leap.Pull, 1);
    expect(leaps.up.size).toBe(2);
    const june = up(Season.None);
    june.say(1, Leap.Up);
    expect(june.leaps.up.size).toBe(0);
  });
});

describe("company at midnight", () => {
  test("comes when it is called, once, and goes home afterwards", () => {
    const c = campus([["reimu", 8, 0], ["cirno", 9, 3], ["youmu", 60, 60]], [[1, 0, 0]]), leaps = new Leaps(c.field, () => Season.NewYear);
    leaps.ask(c.field.at(1)!, { k: "leap", x: 0, y: 0, a: Leap.Call, tx: 100_000 }, 0);
    leaps.tick(10_000);
    expect([leaps.busy, c.errands.size]).toEqual([true, 0]);
    leaps.tick(60_000);
    expect(c.errands.size).toBeGreaterThanOrEqual(2);
    for (const e of c.errands.values()) expect(Math.hypot(e.x, e.y)).toBeLessThan(5);
    leaps.tick(200_000);
    expect([leaps.busy, c.errands.size]).toEqual([false, 0]);
  });
});
