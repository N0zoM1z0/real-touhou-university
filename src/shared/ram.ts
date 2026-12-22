/**
 * Running into each other (`ram.ts`): what a bump is on the wire, how it is shared out between two rides, and what it
 * does to somebody on foot. Each browser works out its own half: whoever rides into somebody loses speed there and
 * then, and the push travels to the other one, who moves themselves.
 */
import { Ride } from "./rides";
import { Flight } from "./toys";

/** How far apart the server lets them be: a fast ride and a slow connection cover some ground. */
export const RAM_REACH = 4.5;
/** Between two bumps of the same pair. */
export const RAM_REST_MS = 800;
/** Two bodies touch at this distance. */
export const TOUCH = 0.78;
/** Slower than this is a nudge, and nobody minds. */
export const RAM_MIN = 2.6;

const WAYS = 16;
/** Speed is sent in steps of this, up to 15 of them. */
const STEP = 1.25;

/** Which way (16 ways) and how fast. */
export function packRam(vx: number, vy: number): number {
  const way = Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * WAYS) & (WAYS - 1);
  return way | (Math.max(1, Math.min(15, Math.round(Math.hypot(vx, vy) / STEP))) << 4);
}

export function ramOf(a: number): { dx: number; dy: number; speed: number } {
  const t = ((a & 15) / WAYS) * Math.PI * 2;
  return { dx: Math.cos(t), dy: Math.sin(t), speed: ((a >> 4) & 15) * STEP };
}

export interface RamSpec {
  mass: number;
  /** What happens to somebody on foot, and over how many tiles at full speed. */
  style: Flight;
  tiles: number;
}

const ON_FOOT: RamSpec = { mass: 1, style: Flight.Toss, tiles: 2 };
const SPECS: Partial<Record<number, RamSpec>> = {
  [Ride.Broom]: { mass: 1.2, style: Flight.Toss, tiles: 3 },
  // Round and round
  [Ride.Scooter]: { mass: 1.6, style: Flight.Slip, tiles: 3 },
  [Ride.Orb]: { mass: 1.5, style: Flight.Leap, tiles: 4 },
  // Straight up, a good look at them, and down again
  [Ride.Ufo]: { mass: 1.1, style: Flight.Rise, tiles: 0 },
  [Ride.Genjii]: { mass: 40, style: Flight.Leap, tiles: 1 },
  [Ride.Barrow]: { mass: 1.8, style: Flight.Toss, tiles: 2 },
  [Ride.Bowl]: { mass: 0.4, style: Flight.Leap, tiles: 1 },
  // One finger
  [Ride.Unzan]: { mass: 4, style: Flight.Kick, tiles: 6 },
  [Ride.Motorcycle]: { mass: 2.4, style: Flight.Toss, tiles: 5 },
  [Ride.Boat]: { mass: 2.5, style: Flight.Toss, tiles: 2 },
};

export function ramSpec(ride: number): RamSpec {
  return SPECS[ride] ?? ON_FOOT;
}

/** How lively two rides are when they meet: 1 gives back everything. */
const SPRING = 0.75;

/**
 * Closing at `speed`, how much each side's speed changes along the line between them. Momentum is kept, so if both
 * notice the meeting and each reports its own speed, the two halves simply add up.
 */
export function shareRam(speed: number, by: number, to: number): { back: number; push: number } {
  const a = ramSpec(by).mass;
  const b = ramSpec(to).mass;
  const j = ((1 + SPRING) * speed) / (a + b);
  return { back: j * b, push: j * a };
}

/** Where somebody on foot comes down: as far as they could have walked in a straight line, and no further. */
export function tumble(x: number, y: number, dx: number, dy: number, tiles: number, free: (x: number, y: number) => boolean): { x: number; y: number } | null {
  let best: { x: number; y: number } | null = null;
  const ox = Math.round(x);
  const oy = Math.round(y);
  for (let d = 0.5; d <= tiles + 0.01; d += 0.5) {
    const tx = Math.round(x + dx * d);
    const ty = Math.round(y + dy * d);
    if (tx === ox && ty === oy) continue;
    if (!free(tx, ty)) break;
    best = { x: tx, y: ty };
  }
  return best;
}
