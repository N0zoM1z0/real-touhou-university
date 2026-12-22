/**
 * The tiny night parade (`parade.ts`). Every dusk Suika Ibuki leaves the Hakurei Shrine with a lantern, walks the long
 * way round to Mystia's, and whoever is about falls in behind. Where she is depends on the campus clock and nothing
 * else, so the server and every browser agree without a message.
 */
import { CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";
import { Dir } from "./protocol";

export const PARADE_START = 18 * 60 + 40;
/** Tiles per real second: a stroll, so that anybody can catch up. */
export const PARADE_PACE = 1.35;
export const PARADE_ROUTE: ReadonlyArray<{ x: number; y: number }> = [
  { x: -25, y: -12 }, { x: -28, y: -12 }, { x: -28, y: -8 }, { x: 0, y: -8 }, { x: 0, y: -11 }, { x: -2, y: -11 },
];
export const FEAST = { x: -2, y: -11 };
/** Campus minutes of grilled lamprey. */
const FEAST_MINUTES = 80;
/** Tiles between one lantern and the next. */
export const PARADE_GAP = 1.25;
export const PARADE_MAX = 10;

const LEGS = PARADE_ROUTE.slice(1).map((p, i) => Math.abs(p.x - PARADE_ROUTE[i]!.x) + Math.abs(p.y - PARADE_ROUTE[i]!.y));
export const PARADE_LENGTH = LEGS.reduce((a, b) => a + b, 0);
const MINUTES_PER_SEC = DAY_MINUTES / CAMPUS_DAY_SEC;
export const FEAST_START = PARADE_START + (PARADE_LENGTH / PARADE_PACE) * MINUTES_PER_SEC;
export const FEAST_END = FEAST_START + FEAST_MINUTES;

/** Tiles Suika has walked, or -1 when there is no parade. Stops at the end of the route for the feast. */
export function paradeAt(minute: number): number {
  if (minute < PARADE_START || minute >= FEAST_END) return -1;
  return Math.min(PARADE_LENGTH, ((minute - PARADE_START) / MINUTES_PER_SEC) * PARADE_PACE);
}

export function isFeast(minute: number): boolean {
  return minute >= FEAST_START && minute < FEAST_END;
}

/** A point on the route, `d` tiles from the shrine. */
export function paradePoint(d: number): { x: number; y: number; dir: Dir } {
  let left = Math.max(0, Math.min(PARADE_LENGTH, d));
  for (let i = 0; ; i++) {
    const a = PARADE_ROUTE[i]!;
    const b = PARADE_ROUTE[i + 1]!;
    if (left > LEGS[i]! && i < LEGS.length - 1) {
      left -= LEGS[i]!;
      continue;
    }
    const u = left / LEGS[i]!;
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, dir: b.x > a.x ? Dir.Right : b.x < a.x ? Dir.Left : b.y > a.y ? Dir.Up : Dir.Down };
  }
}

/** Is somebody standing at (x, y) in the line behind her, or at the table? They get a lantern. */
export function inParade(x: number, y: number, minute: number): boolean {
  const d = paradeAt(minute);
  if (d < 0) return false;
  if (isFeast(minute)) return Math.hypot(x - FEAST.x, y - FEAST.y) < 5.5;
  for (let back = 0; back <= PARADE_GAP * (PARADE_MAX + 3) && back <= d + 1; back += 1) {
    const p = paradePoint(d - back);
    if (Math.abs(p.x - x) < 1.3 && Math.abs(p.y - y) < 1.3) return true;
  }
  return false;
}
