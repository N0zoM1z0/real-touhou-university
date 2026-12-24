/**
 * The returns trolley (`trolley.ts`). Koakuma takes it round the stacks all day and puts everything on it back where it
 * belongs. Anybody who stands still for long enough has been left lying about, and is given a label and a shelf.
 */
import type { Tenant } from "./household";
import { type MansionField, STACKS } from "./mansion";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const enum Return {
  /** Asked for beside it, or not asked for at all. Told: `id` is on the trolley, in place `to`. */
  On = 0,
  /** `id` has been put on shelf `to`, in place `tx`. */
  Shelved = 1,
  /** Asked for by whoever is on it, or for `to` by somebody who would like to borrow them. Told: `id` is off, thanks to `to`. */
  Off = 2,
}

/** Clockwise, along the wall first. */
const ROUTE = [{ x: 2, y: 18 }, { x: 33, y: 18 }, { x: 33, y: 2 }, { x: 2, y: 2 }] as const;
/** In front of the wall of books: where she stops to put things away. */
export const STOPS = [13.5, 20.5, 27.5] as const;
export const SHELF_Y = 18;
export const PLACES = 4;
export const SEATS = 3;
const STOP_SEC = 4.5;
const PACE = 1.9;
export const TROLLEY_REACH = 1.7;
/** Left lying about. */
const STILL_SEC = 2.2;
const LOAN_SEC = 45;
const REST_SEC = 12;

const sides = ROUTE.map((p, i) => {
  const q = ROUTE[(i + 1) % ROUTE.length]!;
  return { p, dx: Math.sign(q.x - p.x), dy: Math.sign(q.y - p.y), len: Math.abs(q.x - p.x) + Math.abs(q.y - p.y) };
});
const LAP = sides.reduce((a, s) => a + s.len, 0) / PACE + STOPS.length * STOP_SEC;

export interface Trolley {
  x: number;
  y: number;
  dx: number;
  dy: number;
  dir: Dir;
  /** Which stop she is at, or -1. */
  stop: number;
  /** For how long. */
  since: number;
}

/** Where it is. She is always half a step behind it. */
export function trolleyAt(clockSec: number): Trolley {
  let t = clockSec % LAP;
  for (const [i, s] of sides.entries()) {
    let from = 0;
    if (i === 0) for (const [k, x] of STOPS.entries()) {
      const go = (x - s.p.x - from) / PACE;
      if (t < go) break;
      t -= go;
      from = x - s.p.x;
      if (t < STOP_SEC) return { x, y: s.p.y, dx: 1, dy: 0, dir: Dir.Right, stop: k, since: t };
      t -= STOP_SEC;
    }
    const left = (s.len - from) / PACE;
    if (t < left) {
      const d = from + t * PACE;
      return { x: s.p.x + s.dx * d, y: s.p.y + s.dy * d, dx: s.dx, dy: s.dy, dir: s.dx > 0 ? Dir.Right : s.dx < 0 ? Dir.Left : s.dy > 0 ? Dir.Up : Dir.Down, stop: -1, since: 0 };
    }
    t -= left;
  }
  return { ...ROUTE[0], dx: 1, dy: 0, dir: Dir.Right, stop: -1, since: 0 };
}

export const shelfX = (stop: number, place: number): number => STOPS[stop]! - 1.5 + place;

interface Volume {
  skin: number;
  seat: number;
  stop: number;
  place: number;
  since: number;
}

export class Returns {
  private readonly out = new Map<number, Volume>();
  private readonly still = new Map<number, { x: number; y: number; since: number }>();
  private readonly restAt = new Map<number, number>();

  constructor(private readonly f: MansionField) {}

  has(id: number): boolean {
    return this.out.has(id);
  }

  private ev(id: number, v: Volume, a: Return, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "shelf", id, skin: v.skin, x: 0, y: 0, a, ...more };
  }

  private state(id: number, v: Volume): ToyEvent {
    return v.stop < 0 ? this.ev(id, v, Return.On, { to: v.seat }) : this.ev(id, v, Return.Shelved, { to: v.stop, tx: v.place });
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    if (s.roomId !== STACKS) return;
    if (a === Return.On) {
      const t = trolleyAt(clockSec);
      if (Math.hypot(s.x - t.x, s.y - t.y) <= TROLLEY_REACH + 0.6) this.take(s, clockSec);
    } else if (a === Return.Off) {
      const id = to || s.id, v = this.out.get(id);
      if (!v || (id !== s.id && (v.stop < 0 || Math.hypot(s.x - shelfX(v.stop, v.place), s.y - SHELF_Y) > 2.4))) return;
      this.back(id, v, s.id, clockSec);
    }
  }

  private take(s: Tenant, clockSec: number): void {
    if (this.out.has(s.id)) return;
    const seats = new Set([...this.out.values()].filter((v) => v.stop < 0).map((v) => v.seat));
    const seat = Array.from({ length: SEATS }, (_, k) => k).find((k) => !seats.has(k));
    if (seat === undefined) return;
    const v: Volume = { skin: s.skinIdx, seat, stop: -1, place: 0, since: clockSec };
    this.out.set(s.id, v);
    this.f.tell(STACKS, this.state(s.id, v));
  }

  private back(id: number, v: Volume, by: number, clockSec: number): void {
    this.out.delete(id);
    this.still.delete(id);
    this.restAt.set(id, clockSec + REST_SEC);
    this.f.tell(STACKS, this.ev(id, v, Return.Off, { to: by, tx: v.stop }));
  }

  greet(room: string): ToyEvent[] {
    return room === STACKS ? [...this.out].map(([id, v]) => this.state(id, v)) : [];
  }

  left(id: number): void {
    const v = this.out.get(id);
    if (v) this.back(id, v, 0, 0);
    this.still.delete(id);
    this.restAt.delete(id);
  }

  tick(clockSec: number): void {
    const t = trolleyAt(clockSec);
    for (const [id, v] of this.out) {
      if (v.stop >= 0) {
        if (clockSec - v.since > LOAN_SEC) this.back(id, v, 0, clockSec);
        continue;
      }
      // One at a time, with a little pat
      if (t.stop < 0 || clockSec - v.since < 2 || t.since < 1 + v.seat * 0.8) continue;
      const full = new Set([...this.out.values()].filter((o) => o.stop === t.stop).map((o) => o.place));
      const place = [1, 2, 0, 3].find((k) => !full.has(k));
      if (place === undefined) continue;
      Object.assign(v, { stop: t.stop, place, since: clockSec });
      this.f.tell(STACKS, this.state(id, v));
    }
    for (const s of this.f.souls(STACKS)) {
      const w = this.still.get(s.id);
      if (!w || w.x !== s.x || w.y !== s.y) {
        this.still.set(s.id, { x: s.x, y: s.y, since: clockSec });
        continue;
      }
      if (clockSec - w.since > STILL_SEC && clockSec > (this.restAt.get(s.id) ?? 0) && Math.hypot(s.x - t.x - t.dx * 0.8, s.y - t.y - t.dy * 0.8) < 0.9) this.take(s, clockSec);
    }
  }
}
