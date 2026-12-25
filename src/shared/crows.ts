/**
 * Carriage by crow (`crows.ts`). Aya's crows deliver one anywhere on the campus, in five slices, a crow to each. They
 * promise that all of it will get there. They promise nothing about the order.
 */
import { type Body, type CampusField, hash } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const PERCH = { x: 35, y: 22 } as const;
export const PERCH_REACH = 1.8;

export const STOPS = [
  { name: "The shrine", x: -25, y: -14 },
  { name: "The library", x: -18, y: 17 },
  { name: "The kappa's workshop", x: 23, y: 12 },
  { name: "The village", x: 0, y: -16 },
] as const;

export enum Crow {
  /** Asked for: to stop `to`. Told: `id` leaves x, y for tx, ty at `at`, and is put together there as `to` says. */
  Go = 1,
  /** Asked for: two slices of `to` the other way round, please. Told: `id` is like `to` now. */
  Sort = 2,
}

export const SLICES = 5;
/** Slice after slice goes up, and nothing happens for a while, and then slice after slice comes down. */
export const LIFT_SEC = 0.32;
export const DOWN_SEC = 3.4;
export const GAP_SEC = 0.62;
/** One of the five has stopped to look at something shiny. */
export const LATE_SEC = 3.1;
export const WHOLE_SEC = DOWN_SEC + GAP_SEC * (SLICES - 1) + LATE_SEC + 0.7;
/** Somebody will have said something by then. */
export const JUMBLED_SEC = 75;
const SORT_MS = 160;
const REACH = 2.6;
/** The right way up: feet at the bottom. */
const RIGHT: readonly number[] = [4, 3, 2, 1, 0];

/** From the bottom up. Slice 0 is the hat. */
export const pack = (order: readonly number[]): number => order.reduce((n, s) => n * SLICES + s, 0);
export function unpack(code: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < SLICES; i++) {
    out.unshift(code % SLICES);
    code = Math.floor(code / SLICES);
  }
  return out;
}
export const SORTED = pack(RIGHT);

const upsets = (o: readonly number[]): number => o.reduce((n, s, i) => n + o.slice(i + 1).filter((t) => t > s).length, 0);

/** Two neighbours change places: the lowest two that are the wrong way round. */
export function swap(order: readonly number[]): number[] {
  const out = [...order], i = out.findIndex((s, j) => j + 1 < out.length && s < out[j + 1]!);
  if (i >= 0) [out[i], out[i + 1]] = [out[i + 1]!, out[i]!];
  return out;
}

export function jumble(seed: number): number[] {
  for (let k = 0; ; k++) {
    const o = [...RIGHT];
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(hash(seed + k, i) * (i + 1));
      [o[i], o[j]] = [o[j]!, o[i]!];
    }
    if (upsets(o) >= 5) return o;
  }
}

export class Crows {
  private readonly sent = new Map<number, { order: number[]; whole: number; until: number; skin: number; sorted: number }>();

  constructor(private readonly f: CampusField) {}

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Crow.Go) {
      const stop = STOPS[Number(msg.to)];
      if (!stop || this.sent.has(w.id) || this.f.rides(w.id)) return;
      const order = jumble(Math.floor(now));
      this.sent.set(w.id, { order, whole: now + WHOLE_SEC * 1000, until: now + (WHOLE_SEC + JUMBLED_SEC) * 1000, skin: w.skinIdx, sorted: 0 });
      this.f.tell({ k: "crow", id: w.id, skin: w.skinIdx, x: Math.round(w.x), y: Math.round(w.y), a: Crow.Go, tx: stop.x, ty: stop.y, to: pack(order), at: clockSec });
    } else if (msg.a === Crow.Sort) {
      const id = Number(msg.to), s = this.sent.get(id), b = this.f.at(id);
      if (!s || !b || now < s.whole || now - s.sorted < SORT_MS || Math.hypot(b.x - w.x, b.y - w.y) > REACH) return;
      s.sorted = now;
      s.order = swap(s.order);
      this.told(id);
    }
  }

  private told(id: number): void {
    const s = this.sent.get(id)!, b = this.f.at(id), code = pack(s.order);
    this.f.tell({ k: "crow", id, skin: s.skin, x: b?.x ?? 0, y: b?.y ?? 0, a: Crow.Sort, to: code });
    if (code === SORTED) this.sent.delete(id);
  }

  tick(now: number): void {
    for (const [id, s] of this.sent) if (now > s.until) {
      s.order = [...RIGHT];
      this.told(id);
    }
  }

  greet(): ToyEvent[] {
    return [...this.sent].map(([id, s]) => ({ k: "crow", id, skin: s.skin, x: 0, y: 0, a: Crow.Sort, to: pack(s.order) }));
  }

  emptied(): void {
    this.sent.clear();
  }

  left(id: number): void {
    this.sent.delete(id);
  }
}
