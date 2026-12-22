/**
 * What goes on in the bamboo at night (`grove.ts`): a duel nobody has ever won, a stalk with a light in it, and shoots
 * that are in a hurry. All of it is worked out from the server clock, so that everybody looks at the same thing.
 */
import { campusDay, campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";

export function inGrove(x: number, y: number): boolean {
  return x >= 14 && x <= 39 && y >= -26 && y <= -13;
}

function noise(n: number): number {
  const s = Math.sin(n * 91.7 + 3.1) * 43758.5453;
  return s - Math.floor(s);
}

// ── Kaguya against Mokou ──

/** Ten in the evening, every evening. */
export const DUEL_START = 22 * 60;
const DUEL_MINUTES = 60;
export const DUEL_SEC = (DUEL_MINUTES / DAY_MINUTES) * CAMPUS_DAY_SEC;
/** Above the False Clearing. */
export const DUEL_AT = { x: 28.5, y: -22.5 } as const;
/** They hang about there from now on, and down here from then on. */
export const UP_SEC = 2.4;
export const CLASH_SEC = 31;
export const DOWN_SEC = 34;
export const RISE_SEC = 37.4;
export const VOLLEY_SEC = 1.9;

export const enum Fighter {
  Mokou = 0,
  Kaguya = 1,
}

/** Seconds into tonight's duel, and the number of the night. */
export function duelAt(clockSec: number): { sec: number; day: number } | null {
  const m = campusMinute(clockSec) - DUEL_START;
  return m >= 0 && m < DUEL_MINUTES ? { sec: (m / DUEL_MINUTES) * DUEL_SEC, day: campusDay(clockSec) } : null;
}

/** They count from the year of the elixir. Neither has ever admitted to losing count. */
export function drawsSoFar(day: number): number {
  return 474_811 + day;
}

export interface Pose {
  x: number;
  y: number;
  /** Feet, in pixels up. */
  z: number;
  /** Radians. A quarter turn is flat on one's back. */
  rot: number;
}

export function fighterAt(who: Fighter, sec: number, day: number): Pose {
  const s = who === Fighter.Mokou ? -1 : 1;
  const sky = (t: number): Pose => ({
    x: DUEL_AT.x + s * (3.5 + 0.9 * Math.sin(t * 0.9 + who)) + 0.8 * Math.sin(t * 0.37 + day),
    y: DUEL_AT.y + 0.7 * Math.sin(t * 1.3 + who * 2),
    z: 88 + 24 * Math.sin(t * 0.8 + who * 2.1 + day),
    rot: 0.14 * Math.sin(t * 1.7 + who),
  });
  const ground = { x: DUEL_AT.x + s * 1.5, y: DUEL_AT.y - 0.4 };
  const mix = (a: number, b: number, u: number) => a + (b - a) * u;
  if (sec < UP_SEC) {
    const u = Math.max(0, sec / UP_SEC);
    const p = sky(UP_SEC);
    const k = u * u * (3 - 2 * u);
    return { x: mix(DUEL_AT.x + s * 4, p.x, k), y: p.y, z: p.z * k, rot: 0 };
  }
  if (sec < CLASH_SEC) return sky(sec);
  const clash = CLASH_SEC + 1.4;
  if (sec < clash) {
    const u = (sec - CLASH_SEC) / 1.4;
    const p = sky(CLASH_SEC);
    const k = u * u * u;
    return { x: mix(p.x, DUEL_AT.x + s * 0.5, k), y: mix(p.y, ground.y, k), z: mix(p.z, 104, u), rot: -s * 0.7 * u };
  }
  if (sec < DOWN_SEC) {
    const u = (sec - clash) / (DOWN_SEC - clash);
    return { x: mix(DUEL_AT.x + s * 0.5, ground.x, u), y: ground.y, z: 104 * (1 - u * u), rot: s * (Math.PI / 2) * (1 + 4 * (1 - u)) };
  }
  if (sec < RISE_SEC) return { ...ground, z: 0, rot: s * (Math.PI / 2) };
  const u = Math.min(1, (sec - RISE_SEC) / 0.7);
  return { ...ground, z: 6 * Math.sin(u * Math.PI), rot: s * (Math.PI / 2) * (1 - u) };
}

/** Something comes down in the clearing, and says so first with a ring on the ground. */
export interface Strike {
  at: number;
  x: number;
  y: number;
  by: Fighter;
}
export const STRIKE_WARN = 1.6;
export const STRIKE_REACH = 2.3;
const SPOTS = [[26, -23], [31, -23], [28, -24], [30, -22], [32, -24], [25, -21], [33, -21], [28, -22]] as const;

const strikesOf = new Map<number, Strike[]>();
export function strikes(day: number): readonly Strike[] {
  let list = strikesOf.get(day);
  if (!list) {
    list = [];
    let spot = Math.floor(noise(day) * SPOTS.length);
    for (let i = 0; i < 6; i++) {
      spot = (spot + 1 + Math.floor(noise(day * 7 + i) * 6)) % SPOTS.length;
      list.push({ at: 5.5 + i * 4.3, x: SPOTS[spot]![0], y: SPOTS[spot]![1], by: (i % 2) as Fighter });
    }
    if (strikesOf.size > 8) strikesOf.clear();
    strikesOf.set(day, list);
  }
  return list;
}

/** What one throws at people who cannot die. Which of them it hits, and after how long. */
export const LOB_SEC = 0.9;
export function lobTarget(seed: number): Fighter {
  return (seed & 1) as Fighter;
}

// ── The shining bamboo ──

/** Bamboo that stands by a path. One of them has somebody in it tonight. */
export const STALKS: ReadonlyArray<{ x: number; y: number }> = [
  { x: 22, y: -21 }, { x: 22, y: -25 }, { x: 33, y: -23 }, { x: 20, y: -19 }, { x: 17, y: -21 }, { x: 26, y: -18 }, { x: 32, y: -18 }, { x: 17, y: -23 },
];
export const SHINE_FROM = 19 * 60;
export const SHINE_UNTIL = 5 * 60;

/** The night belongs to the day it started on. */
export function nightOf(clockSec: number): number | null {
  const m = campusMinute(clockSec);
  if (m >= SHINE_FROM) return campusDay(clockSec);
  return m < SHINE_UNTIL ? campusDay(clockSec) - 1 : null;
}

export function shiningStalk(night: number): { x: number; y: number } {
  return STALKS[Math.floor(noise(night * 3 + 17) * STALKS.length)]!;
}

/** `a` of a "husk": out of it, into it, or off home with whoever lives there on one's head. */
export const enum Husk {
  Out = 0,
  In = 1,
  Lodger = 2,
}

// ── Shoots ──

export const STILL_SEC = 5;
export const RUMBLE_SEC = 1.5;
export const GROW_SEC = 2.6;
export const PERCH_SEC = 16;
export const SLIDE_SEC = 1.3;
/** Well above the leaves, in pixels. */
export const SHOOT_Z = 330;

/** Height after `sec`, given when the rider let go (or never did). */
export function shootZ(sec: number, letGo: number | null): number {
  const end = Math.min(letGo ?? Infinity, GROW_SEC + PERCH_SEC);
  const up = (t: number) => {
    const u = Math.max(0, Math.min(1, t / GROW_SEC));
    return SHOOT_Z * (1 - (1 - u) ** 3);
  };
  if (sec <= end) return up(sec);
  const u = (sec - end + 1e-9) / SLIDE_SEC;
  return u >= 1 ? 0 : up(end) * (1 - u * u);
}
