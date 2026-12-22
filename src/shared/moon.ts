/** Two rooms that do not add up: a corridor with no far end, and the other side of a pond (`moon.ts`). */
import { CAMPUS_DAY_SEC, campusMinute, nightAmount } from "./campus_clock";

export const MOON = "lunar_sea";
export const CORRIDOR = "eientei_corridor";

// ── The corridor of Eientei ──

/** Past this, one is quietly put back by a whole number of doors. Everything repeats every `PERIOD`. */
export const LOOP_X = 72;
export const PERIOD = 32;
/** One sliding door every so many tiles. */
export const DOOR = 4;
/** Turn round and go this far, and there is the way out. */
export const TURN_BACK = 3.5;

export function mayLoop(roomId: string, x: number): boolean {
  return roomId === CORRIDOR && x >= LOOP_X - 1.5;
}

// ── The moon ──

/** Up and down again, up there. */
export const LEAP_SEC = 2.7;
export const LEAP_PX = 96;
/** `a` of a "hop" that is one of those. */
export const LEAP = 2;
export const LAND_REACH = 1.8;

export function leapZ(sec: number): number {
  const u = sec / LEAP_SEC;
  return u <= 0 || u >= 1 ? 0 : 4 * LEAP_PX * u * (1 - u);
}

/** The moon is only in the pond when it is in the sky. */
export function moonIsIn(clockSec: number): boolean {
  return nightAmount(campusMinute(clockSec % (CAMPUS_DAY_SEC * 4096))) > 0.5;
}
