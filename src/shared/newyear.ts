/**
 * The turn of the year (`newyear.ts`): what happens when. A night on the campus takes a few minutes and comes round again
 * and again, for whoever turns up; the real midnight, by the clock on one's own wall, comes once.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { calendar, Season } from "./season";

/** The pot is on, and by midnight it has to be empty. Minutes of the campus day. */
export const NOODLE_FROM = 19 * 60 + 30;
export const MIDNIGHT = 24 * 60;
/** Who the year belongs to is settled at midnight. After this nobody starts on it any more. */
export const TUG_FROM = 0;
export const TUG_UNTIL = 40;
/** Nobody has pushed at all, and it is morning anyway. */
export const SUN_BY = 7 * 60;
/** The ship puts out this many seconds after the sun has, and is not seen after this minute. */
export const SHIP_AFTER_SEC = 24;
export const SHIP_BY = 9 * 60 + 20;

/** From the 30th: the kotatsu is out, and there is something to resolve. */
export const festive = (s: Season): boolean => s === Season.NewYear || s === Season.YearEnd;

let forced: number | null = null;

/** Solo mode only (`?date=12-31&midnight=20`): the year turns in so many seconds. */
export function setMidnight(sec: string | null, now = Date.now()): boolean {
  forced = /^\d{1,4}$/.test(sec ?? "") ? now + Number(sec) * 1000 : null;
  return forced !== null;
}

/** When the year turns on this wall: the last time it did or the next time it will, whichever is closer. */
export function turnOfYear(now = Date.now()): number {
  if (forced !== null) return forced;
  const d = new Date(now), day = feastDay(now);
  // By the calendar, which in solo mode may say what it likes
  if (day !== null && day >= 0) return new Date(d.getFullYear(), d.getMonth(), d.getDate() - day).getTime();
  return new Date(d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0), 0, 1).getTime();
}

/** The year that comes in, whichever side of it we are on. The one that goes is one less. */
export function newYearIs(now = Date.now()): number {
  const d = new Date(now);
  return d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0);
}

/** Days since New Year's Day: -2 is the 30th, -1 the 31st, 0 the first, 2 the third. Null when it is none of these. */
export function feastDay(now = Date.now()): number | null {
  const { month, day } = calendar(now);
  if (month === 12 && day >= 30) return forced !== null && now >= forced ? 0 : day - 32;
  return month === 1 && day <= 3 ? day - 1 : null;
}

/** Which night this belongs to: they go from noon to noon. */
export const nightOf = (clockSec: number): number => campusDay(clockSec) + (campusMinute(clockSec) >= 12 * 60 ? 1 : 0);

/** How far a night has got, for those whose turn depends on somebody else's. All in seconds of the server clock. */
export class Eve {
  /** The hundred and eighth stroke. */
  struck: number | null = null;
  /** The sun is up, whoever saw to it. */
  risen: number | null = null;
  private night: number | null = null;

  /** Nobody has to have been there at noon. */
  tick(clockSec: number): void {
    const night = nightOf(clockSec);
    if (this.night !== null && night !== this.night) this.struck = this.risen = null;
    this.night = night;
  }
}
