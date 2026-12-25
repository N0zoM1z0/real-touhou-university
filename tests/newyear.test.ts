/** The turn of the year: which day it is, and when. */
import { afterEach, describe, expect, test } from "bun:test";
import { feastDay, festive, newYearIs, setMidnight, turnOfYear } from "../src/shared/newyear";
import { Season, setSeasonDate } from "../src/shared/season";

afterEach(() => {
  setSeasonDate(null);
  setMidnight(null);
});

describe("the calendar", () => {
  const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();

  test("counts from New Year's Day, either side of it", () => {
    expect([[2026, 12, 29], [2026, 12, 30], [2026, 12, 31], [2027, 1, 1], [2027, 1, 3], [2027, 1, 4]].map(([y, m, d]) => feastDay(at(y!, m!, d!)))).toEqual([null, -2, -1, 0, 2, null]);
    expect(newYearIs(at(2026, 12, 31))).toBe(2027);
    expect(newYearIs(at(2027, 1, 2))).toBe(2027);
    expect(turnOfYear(at(2026, 12, 31))).toBe(new Date(2027, 0, 1).getTime());
    expect(turnOfYear(at(2027, 1, 3))).toBe(new Date(2027, 0, 1).getTime());
    expect([Season.None, Season.NewYear, Season.YearEnd, Season.Christmas].map(festive)).toEqual([false, true, true, false]);
  });

  test("can be told to hurry", () => {
    setSeasonDate("12-31");
    const now = Date.now();
    expect(setMidnight("20", now)).toBe(true);
    expect(turnOfYear(now)).toBe(now + 20_000);
    expect(feastDay(now)).toBe(-1);
    expect(feastDay(now + 21_000)).toBe(0);
    expect(setMidnight("soon")).toBe(false);
  });

  test("has turned already on a day that is only said to be the second", () => {
    setSeasonDate("1-2");
    expect(turnOfYear(at(2026, 12, 25))).toBe(new Date(2026, 11, 24).getTime());
    expect(newYearIs(at(2026, 12, 25))).toBe(2027);
  });
});
