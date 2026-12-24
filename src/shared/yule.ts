/**
 * Christmas (`yule.ts`), 24 to 26 December wherever one is. There is a snow globe on the grass by the lake with the
 * campus in it, and whoever shakes it shakes the campus. And at nine in the evening Marisa gives back what she has
 * borrowed, all of it, to the wrong doors.
 */
import { campusDay, CAMPUS_DAY_SEC, campusMinute, DAY_MINUTES } from "./campus_clock";
import type { Body, CampusField } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const GLOBE = { x: -5, y: -5 } as const;
export const GLOBE_REACH = 2.2;
/** The snow has to settle first. */
export const SETTLE_MS = 24_000;
/** Nobody has touched it for this long, so somebody outside does. */
const LONELY_MS = 420_000;
/** And this soon after the first student is up. */
const FIRST_MS = 50_000;

export const SLEIGH_FROM = 21 * 60;
/** What nobody has opened by then goes back on the sleigh. */
export const SLEIGH_UNTIL = 6 * 60 + 30;
/** Genjii is over a hundred, and doing his best. */
const PACE = 2.9;
export const FALL_SEC = 1.3;
export const PARCEL_REACH = 1.7;

/** Where each of them is left, west to east, and where it belongs. */
export const PARCELS: ReadonlyArray<{ x: number; y: number; hx: number; hy: number }> = [
  { x: -26, y: -12, hx: -34, hy: -3 },
  { x: -17, y: 18, hx: 23, hy: 14 },
  { x: -8, y: -13, hx: -18, hy: 19 },
  { x: 21, y: 13, hx: 36, hy: -9 },
  { x: 34, y: -10, hx: -25, hy: -11 },
  { x: 39, y: 14, hx: -7, hy: -21 },
];
const ROUTE = [{ x: -48, y: -14 }, ...PARCELS, { x: 56, y: 10 }];
const MILES = ROUTE.reduce<number[]>((sum, p, i) => [...sum, i === 0 ? 0 : sum[i - 1]! + Math.hypot(p.x - ROUTE[i - 1]!.x, p.y - ROUTE[i - 1]!.y)], []);
/** Seconds after nine at which parcel `i` goes over the side. */
export const dropSec = (i: number): number => MILES[i + 1]! / PACE;

export const enum Yule {
  /** Asked for, and told: `id` has shaken it (0: somebody outside). `at` is when the hands arrive, `to` which way it goes first. */
  Shake = 1,
  /** Parcel `to`. Told: opened by `id`, and `tx` has a bit for each one opened tonight. */
  Open = 2,
  /** Only `tx`, for whoever comes along later. */
  Opened = 3,
}

/** Which night of giving back it is, and seconds since nine. */
export function givingBack(clockSec: number): { night: number; sec: number } | null {
  const m = campusMinute(clockSec);
  const late = m < SLEIGH_UNTIL;
  if (!late && m < SLEIGH_FROM) return null;
  const night = campusDay(clockSec) - (late ? 1 : 0);
  return night < 0 ? null : { night, sec: ((m - SLEIGH_FROM + (late ? DAY_MINUTES : 0)) / DAY_MINUTES) * CAMPUS_DAY_SEC };
}

/** Where the sleigh is, over the ground, or null if it has been or is not coming. */
export function sleighAt(sec: number): { x: number; y: number } | null {
  const d = sec * PACE;
  const i = MILES.findIndex((m) => m > d);
  if (d < 0 || i < 1) return null;
  const a = ROUTE[i - 1]!, b = ROUTE[i]!, u = (d - MILES[i - 1]!) / (MILES[i]! - MILES[i - 1]!);
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}

export class Yuletide {
  private night = -1;
  private mask = 0;
  private settled = -Infinity;
  private next = Infinity;

  constructor(private readonly f: CampusField, private readonly on: () => boolean) {}

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (!this.on()) return;
    if (msg.a === Yule.Shake) {
      if (now >= this.settled && Math.hypot(w.x - GLOBE.x, w.y - GLOBE.y) <= GLOBE_REACH + 1) this.shake(w.id, w.skinIdx, clockSec, now);
      return;
    }
    const i = msg.to ?? -1;
    const p = PARCELS[i], g = givingBack(clockSec);
    if (msg.a !== Yule.Open || !p || !g || g.sec < dropSec(i) + FALL_SEC || Math.hypot(w.x - p.x, w.y - p.y) > PARCEL_REACH + 1) return;
    if (this.night !== g.night) {
      this.night = g.night;
      this.mask = 0;
    }
    if (this.mask & (1 << i)) return;
    this.mask |= 1 << i;
    this.f.tell({ k: "yule", id: w.id, skin: w.skinIdx, x: p.x, y: p.y, a: Yule.Open, to: i, tx: this.mask, at: clockSec });
  }

  private shake(id: number, skin: number, clockSec: number, now: number): void {
    this.settled = now + SETTLE_MS;
    this.next = now + LONELY_MS;
    this.f.tell({ k: "yule", id, skin, x: GLOBE.x, y: GLOBE.y, a: Yule.Shake, to: Math.floor(clockSec) & 1, at: clockSec + 0.3 });
  }

  tick(clockSec: number, now: number): void {
    if (!this.on() || this.f.players().length === 0) {
      this.next = Infinity;
      return;
    }
    if (this.next === Infinity) this.next = now + FIRST_MS;
    if (now >= this.next) this.shake(0, -1, clockSec, now);
  }

  greet(clockSec: number): ToyEvent[] {
    const g = this.on() ? givingBack(clockSec) : null;
    return g && g.night === this.night && this.mask ? [{ k: "yule", id: 0, skin: -1, ...GLOBE, a: Yule.Opened, tx: this.mask, at: clockSec }] : [];
  }
}
