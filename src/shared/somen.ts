/**
 * Nagashi somen (`somen.ts`): noodles down a split bamboo, every day at noon. Whoever stands upstream eats first, and
 * Yuyuko got there early. What comes down and when follows from the clock; who caught it is up to the server.
 */
import { campusDay, campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";

export const LUNCH_FROM = 11 * 60 + 30;
export const LUNCH_UNTIL = 13 * 60 + 30;
export const LUNCH_SEC = ((LUNCH_UNTIL - LUNCH_FROM) / DAY_MINUTES) * CAMPUS_DAY_SEC;
/** It runs from east to west, between the people on either side. */
export const FLUME = { x0: 42, x1: 34, y: -23.5 } as const;
export const YUYUKO_X = 40;
/** Tiles a second. */
export const FLOW = 1.7;
export const GAP_SEC = 2.4;
export const BUNDLES = Math.floor((LUNCH_SEC - (FLUME.x0 - FLUME.x1) / FLOW) / GAP_SEC);
export const CHOPSTICKS = 0.95;
export const BESIDE = 1.7;

export const enum Noodle {
  Plain = 0,
  /** One pink strand. Said to be lucky. */
  Pink = 1,
  Chilli = 2,
  /** Cirno helped. */
  Ice = 3,
}

function noise(n: number): number {
  const s = Math.sin(n * 53.9 + 8.3) * 43758.5453;
  return s - Math.floor(s);
}

export function lunchAt(clockSec: number): { sec: number; day: number } | null {
  const m = campusMinute(clockSec);
  return m >= LUNCH_FROM && m < LUNCH_UNTIL ? { sec: ((m - LUNCH_FROM) / DAY_MINUTES) * CAMPUS_DAY_SEC, day: campusDay(clockSec) } : null;
}

export function noodleKind(day: number, n: number): Noodle {
  const q = noise(day * 61 + n);
  return q < 0.12 ? Noodle.Pink : q < 0.24 ? Noodle.Chilli : q < 0.36 ? Noodle.Ice : Noodle.Plain;
}

/** She has the plain ones, when she is paying attention. She is always paying attention. */
export function yuyukoTakes(day: number, n: number): boolean {
  return noodleKind(day, n) === Noodle.Plain && noise(day * 17 + n * 3 + 0.5) < 0.5;
}

/** Where a bundle has got to, or null when it is not in the flume. */
export function noodleX(n: number, sec: number): number | null {
  if (n < 0 || n >= BUNDLES) return null;
  const x = FLUME.x0 - (sec - n * GAP_SEC) * FLOW;
  return x <= FLUME.x0 && x >= FLUME.x1 ? x : null;
}

export function beside(x: number, y: number): boolean {
  return Math.abs(y - FLUME.y) <= BESIDE && x >= FLUME.x1 - 1 && x <= FLUME.x0 + 1;
}

export class Lunch {
  private day = -1;
  private readonly gone = new Set<number>();

  /** The number of the bundle, or -1 for a mouthful of water. */
  claim(clockSec: number, x: number, y: number): number {
    const at = lunchAt(clockSec);
    if (!at || !beside(x, y)) return -1;
    if (at.day !== this.day) {
      this.day = at.day;
      this.gone.clear();
    }
    let best = -1;
    let reach = CHOPSTICKS;
    const newest = Math.floor(at.sec / GAP_SEC);
    for (let n = Math.max(0, newest - 4); n <= newest; n++) {
      const nx = noodleX(n, at.sec);
      if (nx === null || this.gone.has(n) || Math.abs(nx - x) >= reach || (nx < YUYUKO_X && yuyukoTakes(at.day, n))) continue;
      reach = Math.abs(nx - x);
      best = n;
    }
    if (best >= 0) this.gone.add(best);
    return best;
  }
}
