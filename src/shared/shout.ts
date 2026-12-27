/**
 * From the roof (`shout.ts`, 屋上の主張). Every school has a roof, and one goes up there to say it. "I have something to say!"
 * Those below want to know what. Then one says it, and it comes down on them in letters as large as they are.
 * Koishi, who is up there as well, adds what was meant.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const ROOFTOP = "boundary_roof";
/** Along the south edge, over the front door. */
export const RAIL = { x0: 7, x1: 15, y: 1.6 } as const;
/** Where it comes down: before the steps of the hall. */
export const STEPS = { x: 8, y: 10.4 } as const;
export const EARSHOT = 15;
export const LINES = 14;
/** They get this long to ask, and one gets this long to go through with it. */
const ASKED_MS = 3600;
const NERVE_MS = 14_000;
const MEANT_MS = 4200;
const REST_MS = 6000;

export const enum Shout {
  /** Asked for, from the roof: I have something to say! Told, to everybody: `id` has. */
  Ahem = 1,
  /** Asked for, from below: what is it? Told: `to` of them want to know. */
  What = 2,
  /** Asked for, from the roof: this. Told: line `to`, `tx` times as large as life, counted from `at`. */
  Say = 3,
  /** And that is what they meant. */
  Meant = 4,
  /** They have thought better of it. */
  Never = 5,
}

export class Shouts {
  private who: Tenant | null = null;
  private since = 0;
  private askers = new Set<number>();
  private said = -1;
  private saidAt = 0;
  private readyAt = 0;
  private seed = 0;

  /** The other half of it: the same news, by another name, for those who are up there. */
  readonly roof: Rite = {
    busy: false,
    ask: (s, msg, now) => this.from(s, msg, now),
    tick: () => {},
    greet: () => this.greet().map((ev) => ({ ...ev, k: "ahem" })),
    left: (id, now) => this.left(id, now),
  };

  constructor(private readonly f: CampusField, private readonly up: (ev: ToyEvent) => void) {}

  get busy(): boolean {
    return this.who !== null;
  }

  private tell(a: Shout, more: Partial<ToyEvent> = {}): void {
    const ev: ToyEvent = { k: "shout", id: this.who?.id ?? 0, skin: this.who?.skinIdx ?? 0, x: STEPS.x, y: STEPS.y, a, ...more };
    this.f.tell(ev);
    this.up({ ...ev, k: "ahem" });
  }

  private from(s: Tenant, msg: ToyAsk, now: number): void {
    if (s.y > RAIL.y || s.x < RAIL.x0 || s.x > RAIL.x1) return;
    if (msg.a === Shout.Ahem && !this.who && now >= this.readyAt) {
      this.who = s;
      this.since = now;
      this.said = -1;
      this.askers.clear();
      this.tell(Shout.Ahem);
    } else if (msg.a === Shout.Say && this.who?.id === s.id && this.said < 0 && this.askers.size > 0) {
      this.seed++;
      this.said = Math.floor(hash(this.seed, Math.floor(now)) * LINES);
      this.saidAt = now;
      this.tell(Shout.Say, { to: this.said, tx: Math.min(3, 1 + Math.floor(this.askers.size / 2)) });
    }
  }

  /** Somebody below. */
  ask(w: Body, msg: ToyAsk): void {
    if (msg.a !== Shout.What || !this.who || this.said >= 0 || this.askers.has(w.id) || Math.hypot(w.x - STEPS.x, w.y - STEPS.y) > EARSHOT) return;
    this.askers.add(w.id);
    this.tell(Shout.What, { to: this.askers.size, x: tenth(w.x), y: tenth(w.y) });
  }

  tick(now: number): void {
    if (!this.who) return;
    if (this.said >= 0) {
      if (now - this.saidAt < MEANT_MS) return;
      this.tell(Shout.Meant, { to: this.said });
      this.who = null;
      this.readyAt = now + REST_MS;
      return;
    }
    // Whoever happens to be walking past. There is always somebody
    if (this.askers.size === 0 && now - this.since > ASKED_MS) {
      const near = this.f.near(STEPS.x, STEPS.y, EARSHOT);
      for (const w of near) if (!this.f.players().some((p) => p.id === w.id)) this.askers.add(w.id);
      if (this.askers.size === 0) this.askers.add(-1);
      this.tell(Shout.What, { to: this.askers.size });
    }
    if (now - this.since > NERVE_MS) this.never(now);
  }

  private never(now: number): void {
    this.tell(Shout.Never);
    this.who = null;
    this.readyAt = now + 1500;
  }

  greet(): ToyEvent[] {
    return this.who && this.said < 0 ? [{ k: "shout", id: this.who.id, skin: this.who.skinIdx, x: STEPS.x, y: STEPS.y, a: Shout.Ahem }] : [];
  }

  left(id: number, now: number): void {
    if (this.who?.id === id && this.said < 0) this.never(now);
    this.askers.delete(id);
  }

  emptied(): void {
    this.who = null;
  }
}
