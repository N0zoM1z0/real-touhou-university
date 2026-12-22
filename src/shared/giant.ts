/**
 * Hisoutensoku goes for a walk (`giant.ts`). Pumped up at its plinth, it jumps down, walks the mountain road, wades
 * into Misty Lake, springs a leak and flies home the way a balloon does. Everything after the last stroke of the pump
 * is a function of the time since then, so only that moment has to be told to anybody.
 */

export const GIANT_AT = { x: 39, y: 22 };
/** Whom passengers say they hold on to. */
export const GIANT_ID = -2;
/** How far off the lever can be reached, and how many strokes it takes. */
export const PUMP_REACH = 5;
export const PUMPS = 10;
/** Without another stroke for this long, the air goes out again. */
export const PUMP_LEAK_MS = 9000;
/** From flat to ready for the pump. */
export const REFILL = 150;

export const enum Giant {
  Stir,
  Leap,
  Stand,
  Walk,
  Salute,
  Wade,
  Lake,
  Leak,
  Loose,
  Flat,
}

export interface GiantPose {
  phase: Giant;
  x: number;
  y: number;
  /** Its feet, in pixels above the ground. */
  z: number;
  /** Seconds into the phase, and how much of the phase is over. */
  into: number;
  u: number;
  /** Tiles walked, for its feet. */
  walked: number;
  /** Which way it looks: at us, or to the left. */
  side: boolean;
  /** How much air is in it. */
  air: number;
  rot: number;
}

/** The top of the plinth. */
export const PLINTH_Z = 32;
/** One footstep. */
export const STRIDE = 1.25;
const ROAD_Y = 13.4;
const LAKE = { x: -3.6, y: 3 };
/** Up to its waist. */
const WET = 30;

type Leg = readonly [phase: Giant, sec: number, x: number, y: number];
const SPEED = 2;
const LEGS: readonly Leg[] = [
  [Giant.Stir, 3.4, GIANT_AT.x, GIANT_AT.y],
  [Giant.Leap, 1.9, 35, ROAD_Y],
  [Giant.Stand, 3.6, 35, ROAD_Y],
  [Giant.Walk, 21.25 / SPEED, 13.75, ROAD_Y],
  [Giant.Salute, 4.6, 13.75, ROAD_Y],
  [Giant.Walk, 16.25 / SPEED, -2.5, ROAD_Y],
  [Giant.Wade, 10.5 / 1.7, LAKE.x, LAKE.y],
  [Giant.Lake, 6.4, LAKE.x, LAKE.y],
  [Giant.Leak, 2.4, LAKE.x, LAKE.y],
  [Giant.Loose, 8.5, GIANT_AT.x, GIANT_AT.y],
  [Giant.Flat, REFILL, GIANT_AT.x, GIANT_AT.y],
];
/** When each leg begins. */
const BEGINS = LEGS.reduce<number[]>((a, l) => [...a, a.at(-1)! + l[1]], [0]);
export const GIANT_ROUND = BEGINS.at(-1)!;

export function giantBegins(phase: Giant): number {
  return BEGINS[LEGS.findIndex((l) => l[0] === phase)]!;
}

/** Seconds since it woke. Null before that, and once it is full of air again. */
export function giantAt(t: number): GiantPose | null {
  if (!(t >= 0) || t >= GIANT_ROUND) return null;
  let i = 0;
  while (t >= BEGINS[i + 1]!) i++;
  const [phase, sec, x1, y1] = LEGS[i]!;
  const [, , x0, y0] = LEGS[Math.max(0, i - 1)]!;
  const into = t - BEGINS[i]!;
  const u = into / sec;
  const pose: GiantPose = { phase, x: x0 + (x1 - x0) * u, y: y0 + (y1 - y0) * u, z: 0, into, u, walked: 0, side: phase === Giant.Walk, air: 1, rot: 0 };
  switch (phase) {
    case Giant.Stir:
      pose.z = PLINTH_Z;
      break;
    case Giant.Leap: {
      // Knees first
      const v = Math.max(0, (u - 0.18) / 0.82);
      pose.x = x0 + (x1 - x0) * v;
      pose.y = y0 + (y1 - y0) * v;
      pose.z = PLINTH_Z * (1 - v) + 4 * 190 * v * (1 - v);
      break;
    }
    case Giant.Walk:
    case Giant.Wade:
      pose.walked = Math.hypot(pose.x - x0, pose.y - y0);
      // Down the bank and in
      if (phase === Giant.Wade) pose.z = -WET * Math.max(0, Math.min(1, (pose.walked - 4) / 3));
      break;
    case Giant.Lake:
    case Giant.Leak:
      pose.z = -WET;
      break;
    case Giant.Loose: {
      // Round and round, and home at the end of it
      const e = u * u * (3 - 2 * u);
      const swing = Math.sin(Math.PI * u);
      const a = u * Math.PI * 2 * 3.5;
      pose.x = x0 + (x1 - x0) * e + Math.sin(a) * 7 * swing;
      pose.y = y0 + (y1 - y0) * e + Math.sin(a * 0.73 + 0.6) * 5 * swing;
      pose.z = -WET * Math.max(0, 1 - u * 14) + PLINTH_Z * e + 118 * swing;
      pose.air = 1 - 0.62 * Math.min(1, u * 1.1);
      pose.rot = u > 0.94 ? 0 : a * 1.35;
      break;
    }
    case Giant.Flat:
      pose.z = PLINTH_Z;
      pose.air = 0.2 + 0.8 * Math.min(1, u);
      break;
  }
  return pose;
}

/** Still something to stand on? */
export function carries(p: GiantPose | null): p is GiantPose {
  return p !== null && p.phase < Giant.Leak;
}

/** Close enough to be on it, give or take `slack` tiles of delay. */
export function onGiant(t: number, x: number, y: number, slack: number): boolean {
  const p = giantAt(t);
  if (!p || p.phase > Giant.Leak) return false;
  // Up on the plinth it is climbed from the steps
  return Math.hypot(p.x - x, p.y - y) < 1.7 + slack + (p.phase === Giant.Stir ? 2.2 : 0);
}

/** What the server remembers about it. */
export class GiantPump {
  pumps = 0;
  /** Server clock, in seconds, or -1 if it has never been out. */
  wokeAt = -1;
  /** How many times it has been out. One sticking plaster each. */
  trips = 0;
  private lastAt = -Infinity;

  /** How long it has been up, or -1 if it has never been. */
  since(clockSec: number): number {
    return this.trips === 0 ? -1 : clockSec - this.wokeAt;
  }

  asleep(clockSec: number): boolean {
    return this.trips === 0 || clockSec - this.wokeAt >= GIANT_ROUND;
  }

  /** One stroke. False if there is nothing to pump. */
  stroke(clockSec: number): boolean {
    if (!this.asleep(clockSec)) return false;
    const now = clockSec * 1000;
    this.pumps = now - this.lastAt > PUMP_LEAK_MS ? 1 : this.pumps + 1;
    this.lastAt = now;
    if (this.pumps >= PUMPS) {
      this.pumps = 0;
      this.trips++;
      this.wokeAt = clockSec;
    }
    return true;
  }
}
