/**
 * The morning after (`dishes.ts`). There was a party in the shrine last night, as every night. The guests are still there,
 * and so are the dishes. The dishes go into the tub, the guests go out of the door, and nobody may wake them, or it all
 * goes on.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

/** From when it is light until she is back with the broom. */
export const MORNING: readonly [number, number] = [330, 560];
/** Where they have been put down, and how many there are to begin with. */
export const PILES = [{ x: 6, y: 4, n: 14 }, { x: 13, y: 7, n: 12 }, { x: 2, y: 6, n: 10 }] as const;
export const TUB = { x: 12, y: 1 } as const;
export const TUB_REACH = 1.6;
export const PILE_REACH = 1.5;
const HANDFUL = 4;
export const MOST_DISHES = 16;
export const GUESTS = 5;
/** Where they fell over. */
const BEDS = [{ x: 5, y: 8 }, { x: 10, y: 5 }, { x: 14, y: 2.6 }, { x: 4, y: 1 }, { x: 9, y: 3 }] as const;
export const BROOM_REACH = 1.7;
export const GUEST_R = 0.45;
const PUSH = 5.6;
/** They have been polished floor for five hundred years, these boards. */
const RUBS = 0.85;
const SHOVE_REST_MS = 420;
const EARSHOT = 5.5;
export const AWAKE_MS = 6500;
/** What gets dirty when somebody wakes up and is thirsty. */
const ROUND = 3;
const POSE_MS = 110;

export const enum Dish {
  /** Asked: a few more. */
  Take = 1,
  /** Told: `id` has `to` of them, and they wobble by `tx`. */
  Pose = 2,
  /** Told: `to` of `id`'s are in the tub. */
  Tub = 3,
  /** Told: `to` of `id`'s are in pieces. */
  Crash = 4,
  /** Asked and told: guest `to` gets the broom. */
  Shove = 5,
  /** Told: guest `to` is at x, y, going `tx`, `ty`. `at` 1: awake, 2: outside. */
  Guest = 6,
  /** Told: how many are left in each pile (`to`, five bits each), in the tub (`tx`), and in pieces (`ty`). */
  Count = 7,
  /** Told: `to` 1: all done, 2: too late, she is back. */
  Over = 8,
  /** Asked: put them down again, where they were. */
  Down = 9,
}

export const enum Is {
  Asleep = 0,
  Awake = 1,
  Out = 2,
}

export interface Guest {
  x: number;
  y: number;
  vx: number;
  vy: number;
  is: Is;
  awakeUntil: number;
}

interface Stack {
  readonly skin: number;
  n: number;
  wobble: number;
  /** Where they were, and which way they went. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  from: number;
  toldAt: number;
  tripped: number;
}

/** Which way out it is, seen from the hall. */
const atDoor = (x: number, y: number): boolean => y < 0.75 && x > 6.4 && x < 10.6;

export class Dishes implements Rite {
  /** For everybody else in the hall: nothing is ever in the way of a party. */
  readonly busy = false;
  readonly piles: number[] = PILES.map((p) => p.n);
  readonly guests: Guest[] = [];
  readonly hands = new Map<number, Stack>();
  tub = 0;
  broken = 0;
  on = false;
  private day = -1;
  private toldAt = 0;
  private readonly shoveAt = new Map<number, number>();

  constructor(private readonly f: RoomField) {}

  private ev(a: Dish, id = 0, skin = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "dishes", id, skin, x: 0, y: 0, a, ...more };
  }

  private count(): ToyEvent {
    return this.ev(Dish.Count, 0, 0, { to: this.piles.reduce((n, p, i) => n | (Math.min(31, p) << (i * 5)), 0), tx: this.tub, ty: this.broken });
  }

  private guest(i: number): ToyEvent {
    const g = this.guests[i]!;
    return this.ev(Dish.Guest, 0, 0, { to: i, x: tenth(g.x * 10) / 10, y: tenth(g.y * 10) / 10, tx: tenth(g.vx), ty: tenth(g.vy), at: g.is });
  }

  private hand(id: number, h: Stack): ToyEvent {
    return this.ev(Dish.Pose, id, h.skin, { x: tenth(h.x), y: tenth(h.y), to: h.n, tx: Math.round(h.wobble * 100) / 100 });
  }

  // ── Dishes ──

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (!this.on) return;
    if (msg.a === Dish.Take) this.take(s, now);
    else if (msg.a === Dish.Shove) this.shove(s, (msg.to ?? 0) | 0, now);
    else if (msg.a === Dish.Down) this.puts(s.id);
  }

  private take(s: Tenant, now: number): void {
    const i = PILES.findIndex((p, k) => this.piles[k]! > 0 && Math.hypot(p.x - s.x, p.y - s.y) <= PILE_REACH + 0.3);
    if (i < 0) return;
    const h = this.hands.get(s.id) ?? { skin: s.skinIdx, n: 0, wobble: 0, x: s.x, y: s.y, vx: 0, vy: 0, from: i, toldAt: 0, tripped: 0 };
    const n = Math.min(HANDFUL, MOST_DISHES - h.n, this.piles[i]!);
    if (n <= 0) return;
    h.n += n;
    h.from = i;
    h.wobble = Math.min(0.8, h.wobble + 0.1);
    h.toldAt = now;
    this.piles[i]! -= n;
    this.hands.set(s.id, h);
    this.f.tell(this.hand(s.id, h));
    this.f.tell(this.count());
  }

  private puts(id: number): void {
    const h = this.hands.get(id);
    if (!h) return;
    this.hands.delete(id);
    this.piles[h.from]! += h.n;
    h.n = 0;
    this.f.tell(this.hand(id, h));
    this.f.tell(this.count());
  }

  private carry(dt: number, now: number): void {
    if (!this.hands.size) return;
    for (const s of this.f.souls()) {
      const h = this.hands.get(s.id);
      if (!h) continue;
      const vx = (s.x - h.x) / dt, vy = (s.y - h.y) / dt, k = Math.min(1, dt * 8), tall = h.n / MOST_DISHES;
      // Whoever has come through the wall has not walked
      const v = Math.min(9, Math.hypot(vx, vy));
      const turn = Math.min(8, Math.hypot(vx - h.vx, vy - h.vy));
      h.x = s.x;
      h.y = s.y;
      h.vx += (vx - h.vx) * k;
      h.vy += (vy - h.vy) * k;
      h.wobble += (v / 4.2) ** 2 * tall ** 1.5 * 0.62 * dt + (v > 0.5 ? turn * tall * 0.05 * dt : 0);
      h.wobble *= Math.exp(-(v < 0.5 ? 1.1 : 0.16) * dt);
      const g = this.guests.find((q) => q.is !== Is.Out && Math.hypot(q.x - s.x, q.y - s.y) < GUEST_R + 0.2);
      if (g && v > 0.5 && now > h.tripped) {
        h.tripped = now + 900;
        h.wobble += 0.22 + tall * 0.35;
      }
      if (h.wobble >= 1) {
        this.crash(s, h, now);
        continue;
      }
      if (Math.hypot(s.x - TUB.x, s.y - TUB.y) < TUB_REACH) {
        this.hands.delete(s.id);
        this.tub += h.n;
        this.f.tell(this.ev(Dish.Tub, s.id, s.skinIdx, { x: TUB.x, y: TUB.y, to: h.n }));
        this.f.tell(this.count());
        continue;
      }
      if (now - h.toldAt < 160) continue;
      h.toldAt = now;
      this.f.tell(this.hand(s.id, h));
    }
  }

  private crash(s: Tenant, h: Stack, now: number): void {
    this.hands.delete(s.id);
    this.broken += h.n;
    this.f.tell(this.ev(Dish.Crash, s.id, s.skinIdx, { x: tenth(s.x), y: tenth(s.y), to: h.n }));
    this.guests.forEach((g, i) => {
      if (g.is === Is.Asleep && Math.hypot(g.x - s.x, g.y - s.y) < EARSHOT) this.wake(i, now);
    });
    this.f.tell(this.count());
  }

  /** Is it still going on? Then they will have another one. */
  private wake(i: number, now: number): void {
    const g = this.guests[i]!;
    g.is = Is.Awake;
    g.vx = g.vy = 0;
    g.awakeUntil = now + AWAKE_MS;
    let near = 0;
    PILES.forEach((p, k) => {
      if (Math.hypot(p.x - g.x, p.y - g.y) < Math.hypot(PILES[near]!.x - g.x, PILES[near]!.y - g.y)) near = k;
    });
    this.piles[near] = Math.min(31, this.piles[near]! + ROUND);
    this.f.tell(this.guest(i));
  }

  // ── Guests ──

  private shove(s: Tenant, i: number, now: number): void {
    const g = this.guests[i];
    if (!g || g.is !== Is.Asleep || this.hands.has(s.id) || now - (this.shoveAt.get(s.id) ?? -Infinity) < SHOVE_REST_MS) return;
    const dx = g.x - s.x, dy = g.y - s.y, d = Math.hypot(dx, dy);
    if (d > BROOM_REACH + 0.4) return;
    this.shoveAt.set(s.id, now);
    g.vx = (d > 0.05 ? dx / d : 0) * PUSH;
    g.vy = (d > 0.05 ? dy / d : -1) * PUSH;
    this.f.tell(this.ev(Dish.Shove, s.id, s.skinIdx, { x: tenth(s.x), y: tenth(s.y), to: i }));
    this.f.tell(this.guest(i));
  }

  private fits(x: number, y: number): boolean {
    return atDoor(x, y) || this.f.open(Math.round(x), Math.round(y));
  }

  private slide(dt: number, now: number): void {
    let moved = false;
    for (let i = 0; i < this.guests.length; i++) {
      const g = this.guests[i]!;
      if (g.is === Is.Awake && now > g.awakeUntil) {
        g.is = Is.Asleep;
        this.f.tell(this.guest(i));
      }
      if (g.is === Is.Out || (g.vx === 0 && g.vy === 0)) continue;
      moved = true;
      for (let n = 0; n < 3; n++) {
        const nx = g.x + (g.vx * dt) / 3, ny = g.y + (g.vy * dt) / 3;
        const r = GUEST_R - 0.1;
        if (this.fits(nx + Math.sign(g.vx) * r, g.y)) g.x = nx;
        else g.vx *= -0.7;
        if (this.fits(g.x, ny + Math.sign(g.vy) * r)) g.y = ny;
        else g.vy *= -0.7;
        this.knock(i);
        if (atDoor(g.x, g.y)) {
          g.is = Is.Out;
          break;
        }
      }
      const k = Math.exp(-RUBS * dt);
      g.vx *= k;
      g.vy *= k;
      if (g.is === Is.Out || Math.hypot(g.vx, g.vy) < 0.25) {
        g.vx = g.vy = 0;
        this.f.tell(this.guest(i));
      }
    }
    if (!moved || now - this.toldAt < POSE_MS) return;
    this.toldAt = now;
    this.guests.forEach((g, i) => {
      if (g.vx || g.vy) this.f.tell(this.guest(i));
    });
  }

  /** As stones do, on ice. Neither of them notices. */
  private knock(i: number): void {
    const g = this.guests[i]!;
    for (const o of this.guests) {
      if (o === g || o.is === Is.Out) continue;
      const dx = o.x - g.x, dy = o.y - g.y, d = Math.hypot(dx, dy) || 0.01;
      const along = (g.vx * dx + g.vy * dy) / d;
      if (d > GUEST_R * 2 || along <= 0) continue;
      g.vx -= (dx / d) * along * 0.92;
      g.vy -= (dy / d) * along * 0.92;
      o.vx += (dx / d) * along * 0.92;
      o.vy += (dy / d) * along * 0.92;
    }
  }

  // ── The morning ──

  tick(dt: number, now: number): void {
    const clock = this.f.clock(), day = campusDay(clock), minute = campusMinute(clock), light = minute >= MORNING[0] && minute < MORNING[1];
    if (light && day !== this.day) this.lays(day);
    if (!this.on) return;
    if (!light) return this.over(2);
    const step = Math.min(0.12, Math.max(0.001, dt));
    this.carry(step, now);
    this.slide(step, now);
    if (this.piles.every((n) => n === 0) && this.hands.size === 0 && this.guests.every((g) => g.is === Is.Out)) this.over(1);
  }

  private lays(day: number): void {
    this.day = day;
    this.on = true;
    this.tub = this.broken = 0;
    PILES.forEach((p, i) => (this.piles[i] = p.n));
    this.hands.clear();
    this.guests.length = 0;
    for (const b of BEDS) this.guests.push({ x: b.x, y: b.y, vx: 0, vy: 0, is: Is.Asleep, awakeUntil: 0 });
    for (const ev of this.greet()) this.f.tell(ev);
  }

  private over(how: number): void {
    this.on = false;
    this.hands.clear();
    this.f.tell(this.count());
    this.f.tell(this.ev(Dish.Over, 0, 0, { to: how, tx: this.guests.filter((g) => g.is === Is.Out).length }));
  }

  greet(): ToyEvent[] {
    if (!this.on) return [];
    return [this.count(), ...this.guests.map((_, i) => this.guest(i)), ...[...this.hands].map(([id, h]) => this.hand(id, h))];
  }

  left(id: number): void {
    this.puts(id);
    this.shoveAt.delete(id);
  }
}

/** Who came last night: so many out of `n`, by the day. */
export function invited(day: number, n: number): number[] {
  const all = Array.from({ length: n }, (_, i) => i).sort((p, q) => hash(day, p * 7 + 1) - hash(day, q * 7 + 1));
  return all.slice(0, GUESTS);
}
