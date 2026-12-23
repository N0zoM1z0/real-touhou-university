/**
 * The floor of Eientei's corridor (`cloth.ts`). Boards that somebody has been over with a cloth have no grip, and the
 * corridor comes round again every `PERIOD` tiles, so whoever polishes it meets their own work. Also where people stand
 * with a bucket on their head after lights out.
 */
import type { HouseField, Tenant } from "./household";
import { CORRIDOR, DOOR, PERIOD } from "./moon";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const ROW0 = 4;
export const ROWS = 3;
export const BOARDS = PERIOD * ROWS;
/** Until feet have dulled it again. */
export const SHINE_MS = 110_000;
const AGAIN_MS = 25_000;
/** Vases stand at every fourth post. Two of them, then, over and over. */
export const VASES = [2 * DOOR, 6 * DOOR] as const;
export const VASE_Y = 6;
export const MEND_MS = 80_000;
/** `to` of a crash that was not a vase. */
export const CAKE = 9;

export const enum Mop {
  Off = 0,
  On = 1,
  /** Into vase `to`, or into `CAKE`. */
  Crash = 2,
  /** `id` now sits on the back of `to`. */
  Aboard = 3,
  /** Board `to` has been done. */
  Shine = 4,
  /** For late arrivals: row `to`, one bit a board. */
  Row = 5,
  /** Standing in the corridor with a bucket, and putting it down. */
  Bucket = 6,
  Down = 7,
}

/** Which board that is, wherever in the corridor one thinks one is. -1: none. */
export function boardAt(x: number, y: number): number {
  const row = Math.round(y) - ROW0;
  if (row < 0 || row >= ROWS || x < 1.5) return -1;
  return row * PERIOD + (((Math.round(x) % PERIOD) + PERIOD) % PERIOD);
}

/** The same place, as near to `near` as it comes. */
export function nearest(x: number, near: number): number {
  return x + Math.round((near - x) / PERIOD) * PERIOD;
}

// ── Three rabbits and a very long rice cake ──

const CAKE_EVERY = 26;
const CAKE_WALK = 13;
const CAKE_PACE = 1.35;

/** Middle of the cake, in the first `PERIOD` tiles; `n` says which cake it is. */
export function cakeAt(clockSec: number): { x: number; y: number; dir: Dir; n: number; u: number } | null {
  const n = Math.floor(clockSec / CAKE_EVERY);
  const sec = clockSec - n * CAKE_EVERY;
  if (sec >= CAKE_WALK) return null;
  const east = n % 2 === 0;
  const from = ((n * 3) % 8) * DOOR + DOOR / 2;
  const u = sec / CAKE_WALK;
  // Out of one door, along the boards, and in at another
  const in_ = Math.min(1, sec / 1.2, (CAKE_WALK - sec) / 1.2);
  return { x: from + (east ? 1 : -1) * sec * CAKE_PACE, y: 6.6 - in_ * 1.6, dir: east ? Dir.Right : Dir.Left, n, u };
}

const ASK_MS = 160;

export class Cloth {
  private readonly shone = new Map<number, number>();
  private readonly mops = new Map<number, { skin: number; board: number }>();
  private readonly broken = new Map<number, number>();
  private readonly buckets = new Map<number, number>();
  private readonly askedAt = new Map<number, number>();
  private cake = -1;

  constructor(private readonly f: HouseField) {}

  private tell(id: number, skin: number, x: number, a: Mop, to = 0): void {
    this.f.tell(CORRIDOR, { k: "cloth", id, skin, x: Math.round(x * 10) / 10, y: ROW0, a, to });
  }

  /** By Eirin. They will be along in a moment. */
  punish(id: number, skin: number): void {
    this.buckets.set(id, skin);
    this.tell(id, skin, 0, Mop.Bucket);
  }

  ask(s: Tenant, a: number, to: number, clockSec: number, now: number): void {
    if (s.roomId !== CORRIDOR || (a !== Mop.Off && now - (this.askedAt.get(s.id) ?? -Infinity) < ASK_MS)) return;
    this.askedAt.set(s.id, now);
    const mop = this.mops.get(s.id);
    if (a === Mop.On && !mop && !this.buckets.has(s.id)) {
      this.mops.set(s.id, { skin: s.skinIdx, board: -1 });
      this.tell(s.id, s.skinIdx, s.x, Mop.On);
    } else if (a === Mop.Off && mop) {
      this.mops.delete(s.id);
      this.tell(s.id, s.skinIdx, s.x, Mop.Off);
    } else if (a === Mop.Down && this.buckets.delete(s.id)) this.tell(s.id, s.skinIdx, s.x, Mop.Down);
    else if (a === Mop.Crash && mop) {
      if (to === CAKE) {
        const c = cakeAt(clockSec);
        if (!c || c.n === this.cake || Math.abs(nearest(c.x, s.x) - s.x) > 4) return;
        this.cake = c.n;
      } else {
        const x = VASES[to];
        if (x === undefined || now < (this.broken.get(to) ?? 0) || Math.abs(nearest(x, s.x) - s.x) > 3) return;
        this.broken.set(to, now + MEND_MS);
      }
      this.mops.delete(s.id);
      this.tell(s.id, s.skinIdx, s.x, Mop.Crash, to);
    } else if (a === Mop.Aboard && !mop && this.mops.has(to)) {
      for (const o of this.f.souls(CORRIDOR)) if (o.id === to && Math.hypot(o.x - s.x, o.y - s.y) <= 3) this.tell(s.id, s.skinIdx, s.x, Mop.Aboard, to);
    }
  }

  tick(now: number): void {
    if (this.mops.size === 0) return;
    for (const s of this.f.souls(CORRIDOR)) {
      const m = this.mops.get(s.id);
      const b = m ? boardAt(s.x, s.y) : -1;
      if (!m || b < 0 || b === m.board) continue;
      // At full speed there may be a board or two in between
      const row = Math.floor(b / PERIOD), x = b % PERIOD;
      const from = m.board >= 0 && Math.floor(m.board / PERIOD) === row ? m.board % PERIOD : x;
      const far = nearest(from, x) - x;
      m.board = b;
      for (let i = Math.abs(far) <= 3 ? Math.abs(far) : 0; i >= 0; i--) {
        const cell = row * PERIOD + (((x + Math.sign(far) * i) % PERIOD) + PERIOD) % PERIOD;
        if (now < (this.shone.get(cell) ?? -Infinity) + AGAIN_MS) continue;
        this.shone.set(cell, now);
        this.tell(s.id, s.skinIdx, s.x, Mop.Shine, cell);
      }
    }
  }

  greet(now: number): ToyEvent[] {
    const out: ToyEvent[] = [];
    const ev = (id: number, skin: number, a: Mop, to: number, more: Partial<ToyEvent> = {}) => out.push({ k: "cloth", id, skin, x: 0, y: ROW0, a, to, ...more });
    for (let row = 0; row < ROWS; row++) {
      let bits = 0;
      for (let x = 0; x < PERIOD; x++) if (now < (this.shone.get(row * PERIOD + x) ?? -Infinity) + SHINE_MS) bits |= 1 << x;
      if (bits) ev(0, 0, Mop.Row, row, { tx: bits >>> 0 });
    }
    for (const [to, until] of this.broken) if (now < until) ev(0, 0, Mop.Crash, to);
    for (const [id, m] of this.mops) ev(id, m.skin, Mop.On, 0);
    for (const [id, skin] of this.buckets) ev(id, skin, Mop.Bucket, 0);
    return out;
  }

  left(id: number): void {
    const m = this.mops.get(id);
    if (m) this.tell(id, m.skin, 0, Mop.Off);
    if (this.buckets.has(id)) this.tell(id, this.buckets.get(id)!, 0, Mop.Down);
    this.mops.delete(id);
    this.buckets.delete(id);
    this.askedAt.delete(id);
  }
}
