/**
 * The waltz that gets faster (`waltz.ts`). When the ballroom clock strikes twelve the whole house joins hands. Who is in
 * the ring, when it began and who let go is all that is sent; where anybody is in it follows from the clock.
 */
import { campusMinute } from "./campus_clock";
import type { Tenant } from "./household";
import { BALLROOM, type MansionField, OVER } from "./mansion";
import type { ToyEvent } from "./toys";

export const enum Waltz {
  /** Asked for at the clock. Told to the whole house: it strikes at `at`. */
  Strike = 0,
  Join = 1,
  /** `id` has let go while that was still wise. */
  Leave = 2,
  /** `id` has let go, or nobody has (0), and at `at` everybody leaves. */
  Break = 3,
  Fresh = 4,
}

export const RING = { x: 17, y: 6 } as const;
/** From the front wall to the back one, in tiles. */
export const DEEP = 18;
/** The big window over the lake, along the back wall. */
export const WINDOW = { x: 17, half: 4, y: 13 } as const;
export const CLOCK = { x: 26, y: 13 } as const;
export const CLOCK_REACH = 2.4;
export const JOIN_REACH = 8.5;
/** From the first stroke to the first step. */
export const GATHER_SEC = 8;
/** From then on, one person letting go is everybody letting go. */
export const HOT_SEC = 14;
export const MAX_SEC = 27;
/** Between one and the next of them going through the glass. */
export const GAP_SEC = 0.11;
export const DASH_SEC = 0.55;
export const OUT_SEC = 3.4;
/** Until somebody has seen to the window. */
export const BROKEN_SEC = 150;
export const HOUSE = 9;
const REST_SEC = 12;
export const FLIGHT_SEC = 16;

const GROW = 0.095;
const SLOW = 0.6;
/** How far the ring has turned, and how fast it is turning, that long after the first step. */
export const turned = (t: number): number => (t <= 0 ? 0 : (SLOW / GROW) * (Math.exp(GROW * t) - 1));
export const whirl = (t: number): number => (t <= 0 ? 0 : SLOW * Math.exp(GROW * t));
const BEAT = 1.35;
/** When beat `n` falls, and which beat it is. Three to the bar, however little of the bar is left. */
export const beatAt = (n: number): number => Math.log(1 + (n * GROW) / BEAT) / GROW;
export const beatOf = (t: number): number => (t <= 0 ? 0 : (BEAT / GROW) * (Math.exp(GROW * t) - 1));

/** One of the ring: a player, or, below nought, one of the house. */
export const housemate = (k: number): number => -1 - k;

/** Who holds whose hand, with the guests spread out among the house. */
export function order(guests: readonly number[]): number[] {
  const all: Array<[number, number]> = [];
  for (let k = 0; k < HOUSE; k++) all.push([(k + 0.5) / HOUSE, housemate(k)]);
  guests.forEach((id, i) => all.push([(i + 0.25) / guests.length, id]));
  return all.sort((p, q) => p[0] - q[0] || p[1] - q[1]).map((e) => e[1]);
}

/** How wide the ring is, for that many. */
export const girth = (n: number): number => 3.4 + Math.max(0, Math.min(14, n - HOUSE)) * 0.12;

export function ringAt(part: number, turn: number, n: number): { x: number; y: number } {
  const a = part * Math.PI * 2 + turn, r = girth(n);
  return { x: RING.x + Math.cos(a) * r, y: RING.y + Math.sin(a) * r * 0.62 };
}

export class Ball {
  private at = -Infinity;
  private brokeAt = Infinity;
  private by = 0;
  private guests: Array<{ id: number; skin: number }> = [];
  private readonly flying = new Set<number>();
  private on = false;
  private minute = -1;
  private clock = 0;

  constructor(private readonly f: MansionField, private readonly free: (id: number) => boolean) {}

  /** Striking, dancing, or on the way out. */
  get running(): boolean {
    return this.on;
  }

  private ev(id: number, skin: number, a: Waltz, at?: number): ToyEvent {
    return { k: "waltz", id, skin, x: 0, y: 0, a, ...(at === undefined ? {} : { at }) };
  }

  has(id: number): boolean {
    return this.on && this.guests.some((g) => g.id === id);
  }

  ask(s: Tenant, a: number, clockSec: number): void {
    if (s.roomId !== BALLROOM) return;
    if (a === Waltz.Strike) {
      if (Math.hypot(s.x - CLOCK.x, s.y - CLOCK.y) <= CLOCK_REACH + 0.6) this.strike(s.id, s.skinIdx, clockSec);
    } else if (a === Waltz.Join) this.join(s, clockSec);
    else if (a === Waltz.Leave) this.letGo(s, clockSec);
  }

  private strike(id: number, skin: number, clockSec: number): void {
    if (this.on || clockSec < this.brokeAt + OUT_SEC + REST_SEC && this.brokeAt < Infinity) return;
    this.on = true;
    this.at = clockSec + 0.2;
    this.brokeAt = Infinity;
    this.guests = [];
    this.flying.clear();
    for (const room of this.f.rooms) this.f.tell(room, this.ev(id, skin, Waltz.Strike, this.at));
  }

  private join(s: Tenant, clockSec: number): void {
    if (!this.on || this.brokeAt < Infinity || clockSec < this.at || this.has(s.id) || !this.free(s.id) || Math.hypot(s.x - RING.x, s.y - RING.y) > JOIN_REACH + 0.6 || this.guests.length >= 24) return;
    this.guests.push({ id: s.id, skin: s.skinIdx });
    this.f.tell(BALLROOM, this.ev(s.id, s.skinIdx, Waltz.Join, clockSec));
  }

  private letGo(s: Tenant, clockSec: number): void {
    if (!this.has(s.id) || this.brokeAt < Infinity) return;
    if (clockSec < this.at + GATHER_SEC + HOT_SEC) return this.drop(s.id);
    this.snap(s.id, s.skinIdx, clockSec);
  }

  private drop(id: number): void {
    const k = this.guests.findIndex((g) => g.id === id);
    if (k < 0) return;
    const [g] = this.guests.splice(k, 1);
    this.f.tell(BALLROOM, this.ev(id, g!.skin, Waltz.Leave));
  }

  private snap(id: number, skin: number, clockSec: number): void {
    this.brokeAt = clockSec + 0.3;
    this.by = id;
    for (const g of this.guests) this.flying.add(g.id);
    this.f.tell(BALLROOM, this.ev(id, skin, Waltz.Break, this.brokeAt));
  }

  /** The window is no way out unless it is broken, or one is on the way to break it. */
  bars(id: number): boolean {
    return !this.flying.has(id) && !(this.clock >= this.brokeAt + OUT_SEC && this.clock < this.brokeAt + BROKEN_SEC);
  }

  /** Nobody who is being thrown out of a window has to walk up to it. */
  thrown(id: number): boolean {
    return this.flying.has(id);
  }

  greet(): ToyEvent[] {
    const out = [this.ev(0, 0, Waltz.Fresh)];
    if (!this.on && this.clock >= this.brokeAt + BROKEN_SEC || this.at === -Infinity) return out;
    out.push(this.ev(0, 0, Waltz.Strike, this.at));
    for (const g of this.guests) out.push(this.ev(g.id, g.skin, Waltz.Join, this.at));
    if (this.brokeAt < Infinity) out.push(this.ev(this.by, 0, Waltz.Break, this.brokeAt));
    return out;
  }

  left(id: number, next: string): void {
    if (this.brokeAt === Infinity) this.drop(id);
    if (next !== OVER) this.flying.delete(id);
  }

  tick(clockSec: number): void {
    this.clock = clockSec;
    const m = campusMinute(clockSec);
    if (this.minute > 1380 && m < 60) this.strike(0, 0, clockSec);
    this.minute = m;
    if (!this.on) return;
    if (this.brokeAt === Infinity) {
      if (clockSec >= this.at + GATHER_SEC + MAX_SEC) this.snap(0, 0, clockSec);
    } else if (clockSec >= this.brokeAt + OUT_SEC + 1) this.on = false;
  }
}
