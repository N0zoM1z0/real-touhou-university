/**
 * Dinner is served (`dinner.ts`). The dumbwaiter in the kitchen goes up to the dining room, and whatever comes out of it
 * is put under a dome and set before the mistress of the house. She lifts it. The kitchen has never been told not to.
 */
import type { Tenant } from "./household";
import { DINING, KITCHEN, type MansionField } from "./mansion";
import type { ToyEvent } from "./toys";

export const enum Dish {
  /** Asked for in the kitchen, and told there. */
  In = 0,
  /** Told: `id` is course `to`, and it leaves the hatch at `at`. */
  Serve = 1,
  /** Asked for by whoever is near enough, for guest `to`. Told: `to` lifted it (a player, or -1 for the mistress and -2 for a maid). */
  Lift = 2,
  /** Off the table. */
  Off = 3,
  /** From the inside. */
  Knock = 4,
}

/** In the kitchen, and upstairs. */
export const HATCH_DOWN = { x: 9, y: 9 } as const;
export const HATCH_UP = { x: 21, y: 12 } as const;
/** No further than the room will let anybody through a door from. */
export const HATCH_REACH = 1.4;
export const COURSES = 3;
/** Where course `k` ends up, along the table. Remilia sits to the left of it. */
export const plateX = (k: number): number => 9 + k * 2.6;
export const PLATE_Y = 6;
/** From the hatch to her elbow. */
export const SLIDE_SEC = 2.4;
/** Long enough for everybody to wonder. */
const LIFT_SEC = 5.4;
const LEAVE_SEC = 9;

interface Guest {
  skin: number;
  slot: number;
  /** When it left the hatch. Infinity: still on the way up. */
  at: number;
  lifted: number;
  by: number;
  since: number;
}

export class Dinner {
  private readonly guests = new Map<number, Guest>();

  constructor(private readonly f: MansionField) {}

  has(id: number): boolean {
    return this.guests.has(id);
  }

  private ev(id: number, g: Guest, a: Dish, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "dinner", id, skin: g.skin, x: plateX(g.slot), y: PLATE_Y, a, to: g.slot, ...more };
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    const mine = this.guests.get(s.id);
    if (a === Dish.In) {
      if (s.roomId !== KITCHEN || mine || Math.hypot(s.x - HATCH_DOWN.x, s.y - HATCH_DOWN.y) > HATCH_REACH + 0.5) return;
      const taken = new Set([...this.guests.values()].map((g) => g.slot));
      const slot = Array.from({ length: COURSES }, (_, k) => k).find((k) => !taken.has(k));
      if (slot === undefined) return;
      const g: Guest = { skin: s.skinIdx, slot, at: Infinity, lifted: Infinity, by: 0, since: clockSec };
      this.guests.set(s.id, g);
      this.f.tell(KITCHEN, this.ev(s.id, g, Dish.In));
      return;
    }
    if (s.roomId !== DINING) return;
    if (a === Dish.Lift) {
      const g = this.guests.get(to);
      if (g && to !== s.id && clockSec >= g.at + SLIDE_SEC && Math.hypot(s.x - plateX(g.slot), s.y - PLATE_Y) <= 3.4) this.lift(to, g, s.id, clockSec);
    } else if (!mine || mine.at === Infinity) return;
    else if (a === Dish.Off && mine.lifted !== Infinity) this.off(s.id, mine);
    else if (a === Dish.Knock && mine.lifted === Infinity) this.f.tell(DINING, this.ev(s.id, mine, Dish.Knock));
  }

  private lift(id: number, g: Guest, by: number, clockSec: number): void {
    if (g.lifted !== Infinity) return;
    g.lifted = clockSec;
    g.by = by;
    this.f.tell(DINING, this.ev(id, g, Dish.Lift, { to: by, at: clockSec }));
  }

  private off(id: number, g: Guest): void {
    this.guests.delete(id);
    this.f.tell(DINING, this.ev(id, g, Dish.Off));
  }

  came(s: Tenant, clockSec: number): void {
    const g = this.guests.get(s.id);
    if (!g || g.at !== Infinity) return;
    g.at = clockSec + 0.4;
    this.f.tell(DINING, this.ev(s.id, g, Dish.Serve, { at: g.at }));
  }

  greet(): ToyEvent[] {
    return [...this.guests].flatMap(([id, g]) => (g.at === Infinity ? [] : [this.ev(id, g, Dish.Serve, { at: g.at }), ...(g.lifted === Infinity ? [] : [this.ev(id, g, Dish.Lift, { to: g.by, at: g.lifted })])]));
  }

  left(id: number, next: string): void {
    const g = this.guests.get(id);
    if (g && !(g.at === Infinity && next === DINING)) this.off(id, g);
  }

  tick(clockSec: number): void {
    for (const [id, g] of this.guests) {
      // Thought better of it, between floors
      if (g.at === Infinity && clockSec - g.since > 6) this.guests.delete(id);
      else if (g.lifted === Infinity && clockSec > g.at + LIFT_SEC) this.lift(id, g, this.f.host(DINING, "remilia") ? -1 : -2, clockSec);
      else if (clockSec > g.lifted + LEAVE_SEC) this.off(id, g);
    }
  }
}
