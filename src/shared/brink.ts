/**
 * The moment before (`brink.ts`). Something is about to land on you. In the very last instant, press the key, and it
 * happens to everybody around you instead. Too early, and you are hit in a magnificent pose.
 */
import { type Body, type CampusField, tenth } from "./field";
import type { ToyAsk } from "./toys";

/** The last instant, in milliseconds. */
export const BRINK_MS = 340;
/** How long before it one can tell that something is coming. */
export const DREAD_MS = 1300;
/** How long the border holds: somebody else's bicycle is not exactly where it seems. */
export const HELD_MS = 650;
export const POSE_MS = 1100;
/** Everybody within this many tiles gets it instead. */
export const SHARED = 4.5;
const REST_MS = 1000;

export const enum Threat {
  Basin = 0,
  Finger = 1,
  Ride = 2,
}

export const enum Brink {
  /** `to` is a `Threat`: it did not happen to `id`. */
  Held = 1,
  /** Much too early. */
  Pose = 2,
}

/** When something at `dx`, `dy` moving at `vx`, `vy` tiles a second touches us, in ms, or null if it goes by. */
export function arrival(dx: number, dy: number, vx: number, vy: number): number | null {
  const v = Math.hypot(vx, vy);
  if (v < 2.6) return null;
  const along = -(dx * vx + dy * vy) / v;
  const miss = Math.abs(dx * vy - dy * vx) / v;
  if (along <= 0 || miss > 0.7) return null;
  return (Math.max(0, along - Math.sqrt(0.78 ** 2 - miss ** 2)) / v) * 1000;
}

/** Whoever sees it draws it, and whoever stands near moves themselves. */
export class Borders {
  private readonly at = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  ask(w: Body, msg: ToyAsk, now: number): void {
    const what = msg.to ?? 0;
    if ((msg.a !== Brink.Held && msg.a !== Brink.Pose) || !(what >= Threat.Basin && what <= Threat.Ride) || now - (this.at.get(w.id) ?? -Infinity) < REST_MS) return;
    this.at.set(w.id, now);
    this.f.tell({ k: "brink", id: w.id, skin: w.skinIdx, x: tenth(w.x), y: tenth(w.y), a: msg.a, to: Math.floor(what) });
  }

  left(id: number): void {
    this.at.delete(id);
  }
}
