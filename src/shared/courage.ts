/**
 * A test of courage (`courage.ts`): round the bamboo at night with one candle, past whatever is in there. Mostly friends.
 * On the wire it is how much nerve somebody has left; who was frightened by what is between them and the bamboo.
 */
import { campusMinute } from "./campus_clock";
import { DUEL_START } from "./grove";
import { Dir } from "./protocol";

export const NERVE = 3;
/** `a` of a "nerve": 0 has gone home, 1 to 3 is what is left, and these. */
export const RUSTLE = 4;
export const DONE = 5;
export const LOOK_SEC = 1.9;
/** How far a branch can be heard. */
export const RUSTLE_REACH = 9;
export const CANDLE_REACH = 1.6;

/** One candle after another, from the False Clearing round to the clinic. */
export const CANDLES: ReadonlyArray<{ x: number; y: number }> = [
  { x: 24, y: -22 }, { x: 20, y: -22 }, { x: 16, y: -24 }, { x: 15, y: -20 }, { x: 19, y: -18 }, { x: 25, y: -20 }, { x: 32, y: -20 }, { x: 36, y: -22 },
];

/** After dark, but not while two people are trying to kill each other overhead. */
export function darkEnough(clockSec: number): boolean {
  const m = campusMinute(clockSec);
  return (m >= 19.5 * 60 && m < DUEL_START - 10) || m >= DUEL_START + 60 || m < 4 * 60 + 50;
}

/** The way round leaves the bamboo a little, here and there. */
export function onTheWay(x: number, y: number): boolean {
  return x >= 9 && x <= 44 && y >= -28 && y <= -11;
}

/** Which way to look for something over there. */
export function towards(dx: number, dy: number): Dir {
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
}

export const STEP: Readonly<Record<Dir, readonly [number, number]>> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
export const COMPASS: Readonly<Record<Dir, string>> = { [Dir.Down]: "south", [Dir.Up]: "north", [Dir.Left]: "west", [Dir.Right]: "east" };

/** Never from where one is looking already. */
export function behind(facing: Dir, seed: number): Dir {
  const others = [Dir.Down, Dir.Left, Dir.Right, Dir.Up].filter((d) => d !== facing);
  return others[Math.abs(Math.floor(seed)) % others.length]!;
}
