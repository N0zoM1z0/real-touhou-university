/**
 * The earth rabbits of Eientei (`hares.ts`). Where each of the nine is at any minute of the day comes from the server
 * clock, so nobody has to be told; who is walking behind whom is the only thing that travels. What the one in front
 * does, the others do a beat later: every browser works that out for itself from where the front one has been.
 */
import { campusMinute, DAY_MINUTES, CAMPUS_DAY_SEC } from "./campus_clock";
import type { HouseField, Tenant } from "./household";
import { GARDEN } from "./lost";
import { Dir } from "./protocol";

export const HARES = 9;
/** Always slightly wrong. */
export const ODD_ONE = 6;

export const enum Hare {
  /** Of the line behind `id`: everybody back to work. */
  Off = 0,
  /** Rabbit `to` falls in behind `id`, in place `tx`. */
  Join = 1,
  Hop = 2,
  /** Nine bows, one after another. */
  Bow = 3,
}

export const enum Chore {
  Moon = 0,
  Rake = 1,
  Wash = 2,
  Nap = 3,
  Pound = 4,
  March = 5,
}

const DAY: ReadonlyArray<readonly [number, Chore]> = [
  [0, Chore.Moon], [6 * 60, Chore.Rake], [11 * 60, Chore.Wash], [13 * 60, Chore.Nap], [14.5 * 60, Chore.Pound],
  [16 * 60, Chore.March], [18 * 60, Chore.Pound], [19 * 60, Chore.Moon],
];
const secs = (minutes: number) => (minutes / DAY_MINUTES) * CAMPUS_DAY_SEC;

export function choreAt(clockSec: number): { chore: Chore; before: Chore; sec: number } {
  const m = campusMinute(clockSec);
  let i = 0;
  while (i + 1 < DAY.length && m >= DAY[i + 1]![0]) i++;
  return { chore: DAY[i]![1], before: DAY[(i + DAY.length - 1) % DAY.length]![1], sec: secs(m - DAY[i]![0]) };
}

export interface Stance {
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  lying: boolean;
}

/** The two ends of the washing line. */
export const LINE = { x0: 10, x1: 15, y: 12 } as const;
export const MORTAR = { x: 8, y: 9 } as const;
const RAKED = [5, 7, 11, 13] as const;
const SWEPT = [10.5, 23, 27.5] as const;

/** Where rabbit `k` is when it is only minding its own business. */
function station(k: number, chore: Chore, sec: number): Stance {
  // Two on the mortar all day, whatever anybody else is doing
  if (k >= 7 && chore !== Chore.Moon && chore !== Chore.Nap) return { x: MORTAR.x + (k === 7 ? -0.95 : 0.95), y: MORTAR.y, dir: k === 7 ? Dir.Right : Dir.Left, moving: false, lying: false };
  if (chore === Chore.Moon) return { x: 20.4 + k * 1.05, y: 17.8, dir: Dir.Down, moving: false, lying: false };
  if (chore === Chore.Nap) return { x: 20.6 + k * 1.05, y: 18.2, dir: Dir.Down, moving: false, lying: true };
  if (k < 4 && chore === Chore.Wash) return { x: LINE.x0 + 0.7 + k * 1.2, y: LINE.y - 0.5, dir: Dir.Up, moving: false, lying: false };
  // To and fro with a rake, or a broom
  const [mid, half, y] = k < 4 ? [10, 3.4, RAKED[k]!] : [SWEPT[k - 4] ?? 23, 1.8, 18.2];
  const period = (half * 4) / 1.1;
  const u = ((sec + k * 3.7) % period) / period;
  const out = u < 0.5;
  return { x: mid - half + half * 2 * (out ? u * 2 : 2 - u * 2), y, dir: out ? Dir.Right : Dir.Left, moving: true, lying: false };
}

// ── Tewi takes the front ──

const PATH = [[18, 16], [10, 16], [10, 12], [13, 6], [18, 4], [14, 9], [14, 13]] as const;
export const HOLE = { x: 14, y: 13 } as const;
const PACE = 2;
/** Between one and the next, in tiles. */
export const GAP = 0.95;
/** One march, one hole, and time for everybody to climb out again. */
export const MARCH_SEC = 40;
const LEGS = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i]![0], p[1] - PATH[i]![1]));
export const MARCH_LEN = LEGS.reduce((a, b) => a + b, 0);
/** Sitting in it. */
export const DOWN_SEC = 3;

export function along(s: number): { x: number; y: number; dir: Dir } {
  let left = Math.max(0, Math.min(MARCH_LEN, s));
  let i = 0;
  while (i < LEGS.length - 1 && left > LEGS[i]!) left -= LEGS[i++]!;
  const a = PATH[i]!, b = PATH[i + 1]!;
  const u = left / LEGS[i]!;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return { x: a[0] + dx * u, y: a[1] + dy * u, dir: Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down };
}

/** How far Tewi has got, in tiles, and which march of the day it is; null while she is not leading one. */
export function marchAt(clockSec: number): { s: number; n: number } | null {
  const { chore, sec } = choreAt(clockSec);
  if (chore !== Chore.March) return null;
  const n = Math.floor(sec / MARCH_SEC);
  return { s: (sec - n * MARCH_SEC) * PACE, n };
}

/** Seconds since whoever walks `behind` tiles after her came to the hole. Below zero: not there yet. */
export function sinceHole(s: number, behind: number): number {
  return (s - behind - MARCH_LEN) / PACE;
}

export function hareAt(k: number, clockSec: number): Stance {
  const m = marchAt(clockSec);
  if (m) {
    const s = m.s - (k + 1) * GAP;
    const fell = sinceHole(m.s, (k + 1) * GAP);
    if (s > 0 && fell < DOWN_SEC) return { ...along(s), moving: fell < 0, lying: false };
    // Before it is their turn, and after they have climbed out
    return s <= 0 ? { x: PATH[0][0] + (k + 1) * GAP * 0.8, y: PATH[0][1], dir: Dir.Left, moving: false, lying: false } : { x: HOLE.x + 1.5 + (k % 3) * 0.9, y: HOLE.y + 1 + Math.floor(k / 3) * 0.8, dir: Dir.Left, moving: false, lying: false };
  }
  const c = choreAt(clockSec);
  return station(k, c.chore, c.sec);
}

// ── Who is behind whom ──

const NOTICE = 2.2;
const WORD_GETS_ROUND = 11;
const JOIN_MS = 1300;
const ASK_MS = 260;
const REST_MS = 20_000;
const CROSS = 1.6;
const CROSS_MS = 4000;

interface Line {
  skin: number;
  order: number[];
  at: number;
  x: number;
  y: number;
}

export class Hares {
  readonly lines = new Map<number, Line>();
  private readonly rest = new Map<number, number>();
  private readonly askedAt = new Map<number, number>();
  private crossedAt = -Infinity;

  constructor(private readonly f: HouseField) {}

  private tell(id: number, skin: number, a: Hare, to = 0, tx = 0): void {
    this.f.tell(GARDEN, { k: "hare", id, skin, x: 0, y: 0, a, to, tx });
  }

  private end(id: number, how: Hare.Off | Hare.Bow, now: number): void {
    const l = this.lines.get(id);
    if (!l) return;
    this.lines.delete(id);
    if (l.order.length === 0) return;
    this.rest.set(id, now + REST_MS);
    this.tell(id, l.skin, how);
  }

  ask(s: Tenant, a: number, now: number): void {
    const l = this.lines.get(s.id);
    if (s.roomId !== GARDEN || !l || l.order.length === 0 || now - (this.askedAt.get(s.id) ?? -Infinity) < ASK_MS) return;
    this.askedAt.set(s.id, now);
    if (a === Hare.Hop) this.tell(s.id, s.skinIdx, Hare.Hop);
    else if (a === Hare.Bow) this.end(s.id, Hare.Bow, now);
  }

  tick(clockSec: number, now: number): void {
    const souls = [...this.f.souls(GARDEN)];
    if (marchAt(clockSec)) {
      for (const id of [...this.lines.keys()]) this.end(id, Hare.Off, now);
      return;
    }
    const taken = new Set<number>();
    for (const l of this.lines.values()) for (const k of l.order) taken.add(k);
    for (const s of souls) {
      let l = this.lines.get(s.id);
      if (!l) this.lines.set(s.id, (l = { skin: s.skinIdx, order: [], at: now, x: s.x, y: s.y }));
      const walked = Math.hypot(s.x - l.x, s.y - l.y);
      if (walked < 0.4 || now - l.at < JOIN_MS || now < (this.rest.get(s.id) ?? 0)) continue;
      l.x = s.x;
      l.y = s.y;
      let best = -1;
      let reach = l.order.length === 0 ? NOTICE : WORD_GETS_ROUND;
      for (let k = 0; k < HARES; k++) {
        if (taken.has(k)) continue;
        const h = hareAt(k, clockSec);
        const d = Math.hypot(h.x - s.x, h.y - s.y);
        if (h.lying || d > reach) continue;
        best = k;
        reach = d;
      }
      if (best < 0) continue;
      taken.add(best);
      l.order.push(best);
      l.at = now;
      this.tell(s.id, s.skinIdx, Hare.Join, best, l.order.length - 1);
    }
    if (now - this.crossedAt >= CROSS_MS) this.cross(souls, now);
  }

  /** Two lines that meet are not always the same two lines afterwards. */
  private cross(souls: Tenant[], now: number): void {
    for (const a of souls) for (const b of souls) {
      if (b.id <= a.id || Math.hypot(a.x - b.x, a.y - b.y) > CROSS) continue;
      const p = this.lines.get(a.id), q = this.lines.get(b.id);
      if (!p?.order.length || !q?.order.length) continue;
      const k = p.order.pop()!, j = q.order.pop()!;
      p.order.push(j);
      q.order.push(k);
      this.crossedAt = now;
      this.tell(a.id, a.skinIdx, Hare.Join, j, p.order.length - 1);
      this.tell(b.id, b.skinIdx, Hare.Join, k, q.order.length - 1);
      return;
    }
  }

  greet(): Array<{ k: "hare"; id: number; skin: number; x: number; y: number; a: number; to: number; tx: number }> {
    return [...this.lines].flatMap(([id, l]) => l.order.map((to, tx) => ({ k: "hare" as const, id, skin: l.skin, x: 0, y: 0, a: Hare.Join, to, tx })));
  }

  left(id: number): void {
    this.end(id, Hare.Off, 0);
    this.lines.delete(id);
    this.rest.delete(id);
    this.askedAt.delete(id);
  }
}
