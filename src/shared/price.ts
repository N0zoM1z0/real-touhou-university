/**
 * For sale (`price.ts`). Rinnosuke can tell the name and the use of anything, as long as it stands still. Whoever stands on
 * the stand in the middle of Kourindou is looked at, gets a label, and is sold to whoever says the most. If nobody else is
 * there, there is always Marisa, who will pay later.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

export const KOURINDOU = "kourindou";
export const STAND_AT = { x: 8.5, y: 5 } as const;
export const STAND_NEAR = 1.3;
const LOOK_MS = 4200;
/** Going, going. */
export const CALL_MS = 2600;
export const OWNED_MS = 38_000;
export const MARISA_MS = 13_000;
const BID_MS = 260;
/** Those who bid from behind the shelves, so that it looks like an auction. */
export const VOICES = 5;
const MARISA = -1;

export const enum Price {
  /** Asked for: up on the stand. Told: `id` is on it. */
  Up = 1,
  /** He has made up his mind: that will be `to`, to begin with. `tx`: 1 if it is slightly damaged. */
  Label = 2,
  /** Asked for: more! Told: `id` bids `to` (below 0: a voice from behind the shelves). */
  Bid = 3,
  /** Going (`to` 1), going (2). */
  Going = 4,
  /** Sold: `id` has bought `to` (-1: Marisa has), for `tx`. */
  Sold = 5,
  /** Asked for: enough. Told: `id` is nobody's any more. `to`: 1 if they were brought back. */
  Free = 6,
}

/** Where Marisa goes with it, `t` from 0 to 1. She does not get far. */
export function loot(t: number): { x: number; y: number } {
  const way = [[8.5, 5], [6, 3], [9, 2], [12, 3], [12, 7], [7, 7], [5, 5], [9, 2], [9, 1.4], [8.5, 3], [8.5, 5]] as const, u = Math.min(0.9999, Math.max(0, t)) * (way.length - 1), i = Math.floor(u), k = u - i, a = way[i]!, b = way[i + 1]!;
  return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k };
}

export class Auction implements Rite {
  lot = 0;
  price = 0;
  best = 0;
  /** Who belongs to whom, and until when. */
  readonly owned = new Map<number, { by: number; until: number }>();
  private at = 0;
  private calls = 0;
  private voices = 0;
  private seed = 0;
  private bidAt = 0;

  constructor(private readonly f: RoomField) {}

  get busy(): boolean {
    return this.lot > 0;
  }

  private ev(a: Price, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "price", id, skin: 0, x: STAND_AT.x, y: STAND_AT.y, a, ...more };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Price.Free) return void (this.lot === s.id ? this.off(now) : this.free(s.id, 0));
    if (this.owned.has(s.id)) return;
    if (msg.a === Price.Up && !this.lot && Math.hypot(s.x - STAND_AT.x, s.y - STAND_AT.y) <= STAND_NEAR) {
      this.lot = s.id;
      this.price = this.best = this.calls = this.voices = 0;
      this.at = now;
      this.seed++;
      this.f.tell(this.ev(Price.Up, s.id));
    } else if (msg.a === Price.Bid && this.lot && this.price && s.id !== this.lot && s.id !== this.best && now - this.bidAt >= BID_MS) this.bid(s.id, 100, now);
  }

  private bid(id: number, more: number, now: number): void {
    this.price += more;
    this.best = id;
    this.bidAt = this.at = now;
    this.calls = 0;
    this.f.tell(this.ev(Price.Bid, id, { to: this.price }));
  }

  private off(now: number): void {
    const id = this.lot;
    this.lot = 0;
    this.at = now;
    this.f.tell(this.ev(Price.Free, id, { to: 0 }));
  }

  private free(id: number, how: number): void {
    if (this.owned.delete(id)) this.f.tell(this.ev(Price.Free, id, { to: how }));
  }

  tick(_dt: number, now: number): void {
    for (const [id, o] of this.owned) if (now > o.until) this.free(id, 1);
    if (!this.lot) return;
    if (!this.price) {
      if (now - this.at < LOOK_MS) return;
      this.price = 100 * (1 + Math.floor(hash(this.lot, this.seed) * 9));
      this.at = now;
      return this.f.tell(this.ev(Price.Label, this.lot, { to: this.price, tx: hash(this.seed, this.lot) < 0.4 ? 1 : 0 }));
    }
    // Somebody behind the shelves, until there are people who mean it
    const crowd = [...this.f.souls()].filter((s) => s.id !== this.lot).length;
    if (this.voices < (crowd ? 2 : 4) && now - this.at > 900 + hash(this.seed, this.voices) * 1100 && this.best <= 0) {
      this.voices++;
      return this.bid(-2 - Math.floor(hash(this.seed, this.voices + 20) * VOICES), 10 + Math.floor(hash(this.voices, this.seed) * 9) * 10, now);
    }
    if (now - this.at < CALL_MS) return;
    this.at = now;
    if (++this.calls < 3) return this.f.tell(this.ev(Price.Going, this.lot, { to: this.calls }));
    const id = this.lot, by = this.best > 0 ? this.best : MARISA;
    this.lot = 0;
    this.owned.set(id, { by, until: now + (by === MARISA ? MARISA_MS : OWNED_MS) });
    this.f.tell(this.ev(Price.Sold, by, { to: id, tx: this.price }));
  }

  greet(): ToyEvent[] {
    return [...(this.lot ? [this.ev(Price.Up, this.lot), ...(this.price ? [this.ev(Price.Label, this.lot, { to: this.price })] : [])] : []), ...[...this.owned].filter(([, o]) => o.by !== MARISA).map(([id, o]) => this.ev(Price.Sold, o.by, { to: id }))];
  }

  left(id: number, now: number): void {
    if (this.lot === id) this.off(now);
    this.free(id, 0);
    for (const [own, o] of this.owned) if (o.by === id) this.free(own, 0);
    if (this.best === id) this.best = 0;
  }
}
