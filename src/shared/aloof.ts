/**
 * Aloof (`aloof.ts`, 夢想天生). The tea in the shrine has been brewed eleven times, there is nothing left in it, and
 * whoever drinks it has nothing to do with anything any more: not with walls, not with buses, and not with the ground.
 * Until they think of money.
 */
import { type Body, type CampusField, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

/** The kettle, in the hall. */
export const KETTLE = { x: 5, y: 4 } as const;
const KETTLE_REACH = 2.4;
export const ALOOF_SEC = 45;
/** It keeps until one has found the door. */
export const KEEPS_MS = 120_000;
/** Two of them have something to do with each other. */
export const HAND_REACH = 1.8;
export const HAND_SEC = 12;
const RETELL_MS = 4000;
/** What was on its way when it wore off. */
const LATE_MS = 1500;

export const enum Aloof {
  /** Asked, in the hall. */
  Cup = 1,
  /** Told: `id` is, for another `to` seconds. */
  Up = 2,
  /** Asked: I have thought of money. Told: `id` is solid again, right where they are. */
  Solid = 3,
  /** Asked: hold on to `to`. Told: `id` and `to` hold on to each other. */
  Hand = 4,
}

interface Drifter {
  readonly id: number;
  readonly skin: number;
  x: number;
  y: number;
  until: number;
  hand: number;
  toldAt: number;
}

export class FloatingAway {
  readonly up = new Map<number, Drifter>();
  private readonly cups = new Map<number, number>();
  private readonly late = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  /** From the hall, with an empty cup. */
  cup(w: Body, now: number): void {
    if (Math.hypot(w.x - KETTLE.x, w.y - KETTLE.y) <= KETTLE_REACH) this.cups.set(w.id, now + KEEPS_MS);
  }

  /** May they be where nobody can be? */
  lets(id: number, now: number): boolean {
    return this.up.has(id) || now < (this.late.get(id) ?? 0);
  }

  has(id: number): boolean {
    return this.up.has(id);
  }

  private tell(d: Drifter, a: Aloof, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "aloof", id: d.id, skin: d.skin, x: tenth(d.x), y: tenth(d.y), a, ...more });
  }

  private told(d: Drifter, now: number): void {
    d.toldAt = now;
    this.tell(d, Aloof.Up, { to: Math.ceil((d.until - now) / 1000) });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const d = this.up.get(w.id);
    if (!d) return;
    if (msg.a === Aloof.Solid) return this.solid(d, now);
    const o = msg.a === Aloof.Hand ? this.up.get((msg.to ?? 0) | 0) : undefined;
    if (!o || o === d || o.hand || d.hand || Math.hypot(o.x - w.x, o.y - w.y) > HAND_REACH) return;
    d.hand = o.id;
    o.hand = d.id;
    // Two people take longer to have nothing to do with anything
    d.until = o.until = Math.max(d.until, o.until) + HAND_SEC * 1000;
    this.tell(d, Aloof.Hand, { to: o.id });
    this.told(d, now);
    this.told(o, now);
  }

  /** Whoever they hold on to comes down with them. */
  private solid(d: Drifter, now: number): void {
    this.up.delete(d.id);
    this.late.set(d.id, now + LATE_MS);
    this.tell(d, Aloof.Solid);
    const o = this.up.get(d.hand);
    if (o) this.solid(o, now);
  }

  tick(now: number): void {
    for (const [id, until] of this.cups) {
      const b = this.f.at(id);
      if (b) {
        this.cups.delete(id);
        const d: Drifter = { id, skin: b.skinIdx, x: b.x, y: b.y, until: now + ALOOF_SEC * 1000, hand: 0, toldAt: now };
        this.up.set(id, d);
        this.told(d, now);
      } else if (now > until) this.cups.delete(id);
    }
    for (const [id, until] of this.late) if (now > until) this.late.delete(id);
    for (const d of [...this.up.values()]) {
      const b = this.f.at(d.id);
      if (b) Object.assign(d, { x: b.x, y: b.y });
      if (!b || now > d.until) this.solid(d, now);
      else if (now - d.toldAt > RETELL_MS) this.told(d, now);
    }
  }

  greet(now: number): ToyEvent[] {
    return [...this.up.values()].map((d) => ({ k: "aloof", id: d.id, skin: d.skin, x: tenth(d.x), y: tenth(d.y), a: Aloof.Up, to: Math.ceil((d.until - now) / 1000) }));
  }

  left(id: number, now: number): void {
    this.cups.delete(id);
    const d = this.up.get(id);
    if (d) this.solid(d, now);
    this.late.delete(id);
  }

  emptied(): void {
    this.cups.clear();
    this.late.clear();
    this.up.clear();
  }
}
