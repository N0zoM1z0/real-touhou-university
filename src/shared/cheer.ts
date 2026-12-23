/**
 * Three cheers, doage (`cheer.ts`). Whoever has something to celebrate stands still, and everybody within reach comes
 * running and throws them into the air. The more hands, the higher.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import { TOSSES, TOSS_SEC } from "./nether";
import type { ToyEvent } from "./toys";

export const HANDS_REACH = 2.6;
export const GATHER_MS = 8000;
const HURRY_MS = 2600;
const HELPERS = 5;
const EARSHOT = 26;
const REST_MS = 20_000;

export const enum Cheer {
  /** Asked for, and told: come here, everybody. */
  Gather = 1,
  /** Up. `to` pairs of hands. */
  Toss = 2,
  /** Asked for: that will do. Told: it is over. */
  Down = 3,
}

interface Hero {
  since: number;
  tossAt: number;
  helpers: number[];
}

export class Cheers {
  private readonly heroes = new Map<number, Hero>();
  private readonly restUntil = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  private ev(a: Cheer, w: Body, to = 0): ToyEvent {
    return { k: "cheer", id: w.id, skin: w.skinIdx, x: tenth(w.x), y: tenth(w.y), a, to };
  }

  ask(w: Body, a: number, now: number): void {
    if (a === Cheer.Down) return this.end(w.id, now);
    if (a !== Cheer.Gather || this.heroes.has(w.id) || this.heroes.size >= 4 || now < (this.restUntil.get(w.id) ?? 0)) return;
    const near = this.f.free().map((r) => ({ id: r.id, d: Math.hypot(r.x - w.x, r.y - w.y) })).filter((r) => r.d < EARSHOT).sort((p, q) => p.d - q.d);
    const helpers = near.slice(0, HELPERS).map((r) => r.id);
    helpers.forEach((id, i) => {
      const t = (i / Math.max(1, helpers.length)) * Math.PI * 2 + 0.6;
      this.f.send(id, Math.round(w.x + Math.cos(t) * 1.4), Math.round(w.y + Math.sin(t) * 1.4), 5.5);
    });
    this.heroes.set(w.id, { since: now, tossAt: 0, helpers });
    this.f.tell(this.ev(Cheer.Gather, w, helpers.length));
  }

  /** Pairs of them. */
  private hands(w: Body, h: Hero): number {
    const close = (b: Body | null) => b !== null && b.id !== w.id && Math.hypot(b.x - w.x, b.y - w.y) <= HANDS_REACH;
    return this.f.players().filter(close).length + h.helpers.filter((id) => close(this.f.at(id))).length;
  }

  tick(now: number): void {
    for (const [id, h] of this.heroes) {
      const w = this.f.at(id);
      if (!w) {
        this.end(id, now);
        continue;
      }
      if (h.tossAt) {
        if (now - h.tossAt >= TOSSES * TOSS_SEC * 1000) this.end(id, now);
        continue;
      }
      const n = this.hands(w, h);
      const waited = now - h.since;
      if (waited < GATHER_MS && (waited < HURRY_MS || n < Math.max(3, h.helpers.length))) continue;
      h.tossAt = now;
      this.f.tell(this.ev(Cheer.Toss, w, n));
    }
  }

  private end(id: number, now: number): void {
    const h = this.heroes.get(id);
    if (!h) return;
    this.heroes.delete(id);
    if (this.restUntil.size > 256) this.restUntil.clear();
    this.restUntil.set(id, now + REST_MS);
    for (const n of h.helpers) this.f.dismiss(n);
    const w = this.f.at(id);
    if (w) this.f.tell(this.ev(Cheer.Down, w));
  }

  left(id: number, now: number): void {
    this.end(id, now);
  }
}
