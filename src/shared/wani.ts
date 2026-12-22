/**
 * Crocodiles, in a row (`wani.ts`). Tewi told them once that she was counting them, and walked across. They still line
 * up every day in case somebody finishes the count. The tiles they float on are ground for as long as they are out; who
 * is under water when follows from the clock.
 */
import { campusMinute } from "./campus_clock";

export const OUT_FROM = 6 * 60;
export const OUT_UNTIL = 19 * 60;
/** From the angling pier westwards, to the path that leads down to Cirno's islet. */
export const ROW_Y = 11;
export const FIRST_X = -9;
export const CROCS = 8;
/** Under water for this long, once somebody has told them the truth. */
export const SULK_SEC = 7;
export const DIVE_SEC = 1.5;
/** Bubbles first. */
export const WARN_SEC = 1;

function noise(n: number): number {
  const s = Math.sin(n * 37.7 + 2.9) * 43758.5453;
  return s - Math.floor(s);
}

export function crocX(i: number): number {
  return FIRST_X - i;
}

/** Whose back this is, or -1. */
export function crocOn(x: number, y: number): number {
  const i = FIRST_X - Math.round(x);
  return Math.round(y) === ROW_Y && i >= 0 && i < CROCS ? i : -1;
}

/** `grace` is in seconds, for those who are a little late. */
export function crocsOut(clockSec: number, grace = 0): boolean {
  const m = campusMinute(clockSec);
  return m >= OUT_FROM && m < OUT_UNTIL + grace * 1.5;
}

/** From 0 (under) to 1 (up), and whether it is about to go. The two at the ends are asleep. */
export function crocAt(i: number, clockSec: number): { up: number; warn: boolean } {
  if (i <= 0 || i >= CROCS - 1) return { up: 1, warn: false };
  const period = 6 + noise(i) * 3;
  const t = (clockSec + noise(i + 20) * period) % period;
  if (t < DIVE_SEC) {
    const edge = Math.min(t, DIVE_SEC - t) / 0.2;
    return { up: Math.max(0, 1 - edge), warn: false };
  }
  return { up: 1, warn: period - t < WARN_SEC };
}

/** Enough of it to stand on. */
export const AFLOAT = 0.35;

/** Whoever says it has to be out there, or only just off. */
export function mayTell(x: number, y: number): boolean {
  return Math.abs(y - ROW_Y) < 1.6 && x <= FIRST_X + 1.6 && x >= crocX(CROCS - 1) - 1.6;
}
