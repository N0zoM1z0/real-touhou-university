/**
 * Myouren's bell (`bell.ts`). Whoever rings it, everybody hears. Over the New Year it is rung a hundred and eight times
 * in a night, once for every worry a person can have: residents see to one every three seconds, which would take them
 * until morning, and anybody who lends a hand brings the morning nearer.
 */
import { campusDay, campusMinute, CAMPUS_DAY_SEC, DAY_MINUTES } from "./campus_clock";

export const BELL = { x: 10, y: 22 } as const;
/** Where one stands to ring it. */
export const ROPE_END = { x: 10, y: 21 } as const;
export const BELL_REACH = 3.2;
/** It has to stop swinging. */
const REST_MS = 700;
/** And so does whoever is on the rope. */
export const ARMS_MS = 2200;
/** She only wakes up if she had time to fall asleep. */
const WAKE_REST_MS = 25_000;
/** How long Meiling keeps her eyes open afterwards, in seconds. */
export const JOLT_SEC = 1.9;

export const STROKES = 108;
/** The most that the counter can hold: it is a kappa one, eight bits, and one of them is for the sign. */
const MOST = 127;
export const VIGIL_FROM = 21 * 60;
/** Nobody has helped at all, and it is dawn anyway. */
export const VIGIL_UNTIL = 5 * 60 + 20;
export const EVERY_SEC = 3;

export const enum Peal {
  /** Loud enough to wake a gatekeeper. */
  Wakes = 1,
  /** One of tonight's hundred and eight. */
  Counts = 2,
  Last = 4,
  /** Nobody rang; this is only how far they have got. */
  Quiet = 8,
  /** One more than there are worries. */
  Over = 16,
  /** That did not fit. */
  Under = 32,
}

/** The number of the night, and seconds since nine, or null by day. */
export function vigilAt(clockSec: number): { night: number; sec: number } | null {
  const m = campusMinute(clockSec);
  const late = m < VIGIL_UNTIL;
  if (!late && m < VIGIL_FROM) return null;
  const night = campusDay(clockSec) - (late ? 1 : 0);
  return night < 0 ? null : { night, sec: ((m - VIGIL_FROM + (late ? DAY_MINUTES : 0)) / DAY_MINUTES) * CAMPUS_DAY_SEC };
}

export class Vigil {
  night = -1;
  count = 0;
  /** All of them have been seen to. */
  done = false;
  /** Strokes the residents have seen to tonight. */
  private theirs = 0;
  private lastMs = -Infinity;
  private wokenMs = -Infinity;
  private readonly arms = new Map<number, number>();

  /** The residents' turn? The flags of the stroke, or null. */
  tick(clockSec: number, nowMs: number): number | null {
    const v = vigilAt(clockSec);
    if (!v) return null;
    const due = Math.floor(v.sec / EVERY_SEC) + 1;
    if (v.night !== this.night) {
      this.night = v.night;
      // They did not wait for the server to start
      this.theirs = due - 1;
      this.count = Math.min(STROKES - 1, this.theirs);
      this.done = false;
    }
    if (this.done || due <= this.theirs || nowMs - this.lastMs < REST_MS) return null;
    this.count = Math.min(STROKES, this.count + due - this.theirs);
    this.theirs = due;
    return this.sound(nowMs, true);
  }

  /** Somebody pulls. The flags, or null if it is still humming. `clockSec` is null when nobody is counting. */
  ring(id: number, nowMs: number, clockSec: number | null): number | null {
    if (nowMs - this.lastMs < REST_MS || nowMs - (this.arms.get(id) ?? -Infinity) < ARMS_MS) return null;
    if (this.arms.size > 256) this.arms.clear();
    this.arms.set(id, nowMs);
    const v = clockSec === null ? null : vigilAt(clockSec);
    const tonight = v !== null && v.night === this.night;
    if (tonight && this.done) {
      const full = this.count === MOST;
      this.count = full ? -MOST - 1 : this.count + 1;
      return this.sound(nowMs, false) | Peal.Over | (full ? Peal.Under : 0);
    }
    if (tonight) this.count++;
    return this.sound(nowMs, tonight);
  }

  private sound(nowMs: number, counts: boolean): number {
    this.lastMs = nowMs;
    if (counts) this.done = this.count >= STROKES;
    const wakes = nowMs - this.wokenMs >= WAKE_REST_MS;
    if (wakes) this.wokenMs = nowMs;
    return (wakes ? Peal.Wakes : 0) | (counts ? Peal.Counts | (this.done ? Peal.Last : 0) : 0);
  }
}
