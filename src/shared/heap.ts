/**
 * Everything is where it belongs (`heap.ts`). Marisa's heap, in the seven-day lab. It leans one way and then the other, and
 * more with everything that is pulled out of it. Pull while it stands straight, and one has something. Pull while it leans,
 * and everybody has everything.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const LAB = "seven_day_lab";
export const HEAP_AT = { x: 9, y: 4 } as const;
export const HEAP_REACH = 1.7;
/** So many things in it. */
export const THINGS = 14;
/** How far it leans at most when it is whole, and more for each thing gone. In radians, more or less. */
const LEAN = 0.05, WORSE = 0.017;
/** Straighter than this. */
export const STRAIGHT = 0.045;
/** What it falls on. */
const UNDER = 3.4;
export const DIGS = 9;
const PULL_MS = 420;
const TIDY_MS = 14_000;

export const enum Heap {
  /** Asked for: a pull. Told: `id` has thing `to`, and there are `tx` left. */
  Pull = 1,
  /** Down it comes, because of `id`. `list`: whoever is under it. */
  Fall = 2,
  /** Asked for: a dig, at whoever is under there (`to`; 0: oneself). Told: `to` has been dug `tx` times. */
  Dig = 3,
  /** There. Just as it was. */
  Tidy = 4,
  /** How it stands: `list` of what is left, and `tx`: 1 if it is lying down. */
  Is = 5,
}

/** How far it leans, `sec` on the server clock, with `gone` things missing. It is not quite regular. */
export function lean(sec: number, gone: number): number {
  const most = LEAN + gone * WORSE, w = 1.5 + gone * 0.09;
  return most * (Math.sin(sec * w) * 0.75 + Math.sin(sec * w * 0.618 + 1.3) * 0.25);
}

export class Tidiness implements Rite {
  readonly pile: number[] = [];
  readonly under = new Map<number, number>();
  private fellAt = 0;
  private readonly pulledAt = new Map<number, number>();
  private n = 0;

  constructor(private readonly f: RoomField) {
    this.stack();
  }

  get busy(): boolean {
    return this.fellAt > 0;
  }

  private stack(): void {
    this.pile.length = 0;
    this.n++;
    this.pile.push(...Array.from({ length: THINGS }, (_, i) => i).sort((p, q) => hash(this.n, p) - hash(this.n, q)));
  }

  private ev(a: Heap, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "heap", id, skin: 0, x: HEAP_AT.x, y: HEAP_AT.y, a, ...more };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Heap.Dig) return this.dig(s, (msg.to ?? 0) | 0, now);
    if (msg.a !== Heap.Pull || this.fellAt || this.under.has(s.id) || Math.hypot(s.x - HEAP_AT.x, s.y - HEAP_AT.y) > HEAP_REACH || now - (this.pulledAt.get(s.id) ?? 0) < PULL_MS) return;
    this.pulledAt.set(s.id, now);
    const a = Math.abs(lean(this.f.clock(), THINGS - this.pile.length));
    // The last two are holding each other up
    if (a > STRAIGHT || this.pile.length <= 2) return this.fall(s, now);
    const thing = this.pile.splice(Math.floor(hash(this.n * 31 + this.pile.length, Math.floor(now)) * (this.pile.length - 1)), 1)[0]!;
    this.f.tell(this.ev(Heap.Pull, s.id, { to: thing, tx: this.pile.length }));
  }

  private fall(s: Tenant, now: number): void {
    this.fellAt = now;
    this.under.clear();
    for (const o of this.f.souls()) if (Math.hypot(o.x - HEAP_AT.x, o.y - HEAP_AT.y) <= UNDER) this.under.set(o.id, 0);
    this.f.tell(this.ev(Heap.Fall, s.id, { list: [...this.under.keys()] }));
  }

  private dig(s: Tenant, to: number, now: number): void {
    const id = to || s.id, n = this.under.get(id);
    if (n === undefined || now - (this.pulledAt.get(s.id) ?? 0) < 120 || (id !== s.id && this.under.has(s.id))) return;
    this.pulledAt.set(s.id, now);
    // From outside it goes twice as fast
    const m = n + (id === s.id ? 1 : 2);
    if (m >= DIGS) this.under.delete(id);
    else this.under.set(id, m);
    this.f.tell(this.ev(Heap.Dig, s.id, { to: id, tx: Math.min(DIGS, m) }));
  }

  tick(_dt: number, now: number): void {
    if (!this.fellAt || now - this.fellAt < TIDY_MS) return;
    this.fellAt = 0;
    this.under.clear();
    this.stack();
    this.f.tell(this.ev(Heap.Tidy, 0));
    this.f.tell(this.is());
  }

  private is(): ToyEvent {
    return this.ev(Heap.Is, 0, { list: [...this.pile], tx: this.fellAt ? 1 : 0 });
  }

  greet(): ToyEvent[] {
    return [this.is()];
  }

  left(id: number): void {
    this.under.delete(id);
    this.pulledAt.delete(id);
  }
}
