/**
 * Fate (`fate.ts`). Remilia says that in ten seconds you will fall over, and in ten seconds you do. The server only
 * chooses how, by what you are doing about it at the time.
 */
import type { Tenant } from "./household";
import { inMansion, type MansionField, SALON } from "./mansion";
import type { ToyEvent } from "./toys";

export const enum Doom {
  /** Asked for by the tea table. Told: `id` will fall over at `at`. */
  Told = 0,
  /** `id` falls over, for the reason `to` (`How`), at `at`. */
  Fell = 1,
  /** Into suit of armour `to`, and out of it. */
  In = 2,
  Out = 3,
  /** Suit `to` has somewhere to be, with `id` in it. It arrives at `at`. */
  March = 4,
  /** `id` knocks on suit `to`. */
  Knock = 5,
  /** Another room: nobody is in anything, as far as you know. */
  Fresh = 6,
}

export const enum How {
  /** They stood still. */
  Chandelier = 0,
  /** They ran, and it missed. */
  Rug = 1,
  Armour = 2,
  /** They were flat to begin with. */
  Flat = 3,
  /** One ninth of them does. */
  Bat = 4,
  /** They stood next to somebody whose fate it was. */
  Too = 5,
}

export const FORETOLD_SEC = 10;
/** Beside her chair, where the tea is. */
export const TEA = { x: 15, y: 11 } as const;
export const TEA_REACH = 2.4;
export const SUITS = [{ x: 7, y: 12 }, { x: 9, y: 12 }, { x: 18, y: 12 }, { x: 20, y: 12 }] as const;
export const SUIT_REACH = 1.6;
export const MARCH_SEC = 3.6;
/** As far as it gets. */
export const MARCH_TILES = 7;
/** It misses first. One has to be allowed to hope. */
export const HOPE_SEC = 0.75;
const MOVING_SEC = 0.35;
const WIDE = 1.4;
/** Long enough to have come through the door. */
const DOORMAT_SEC = 2.4;

interface Doomed {
  skin: number;
  at: number;
  x: number;
  y: number;
  movedAt: number;
  marched: boolean;
}

export class Fate {
  private readonly told = new Map<number, Doomed>();
  private readonly suits = new Map<number, { suit: number; skin: number }>();
  private readonly knockAt = new Map<number, number>();

  constructor(private readonly f: MansionField, private readonly state: { flat(id: number): boolean; bats(id: number): boolean; busy(id: number): boolean }) {}

  private ev(id: number, skin: number, a: Doom, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "doom", id, skin, x: 0, y: 0, a, ...more };
  }

  has(id: number): boolean {
    return this.suits.has(id);
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    if (s.roomId !== SALON) return;
    const mine = this.suits.get(s.id);
    if (a === Doom.Told) {
      if (this.told.has(s.id) || Math.hypot(s.x - TEA.x, s.y - TEA.y) > TEA_REACH + 0.6) return;
      const at = clockSec + FORETOLD_SEC;
      this.told.set(s.id, { skin: s.skinIdx, at, x: s.x, y: s.y, movedAt: -Infinity, marched: false });
      this.f.tell(SALON, this.ev(s.id, s.skinIdx, Doom.Told, { at }));
    } else if (a === Doom.In) {
      const p = SUITS[to];
      if (!p || mine || [...this.suits.values()].some((v) => v.suit === to) || Math.hypot(s.x - p.x, s.y - p.y) > SUIT_REACH + 0.6) return;
      this.suits.set(s.id, { suit: to, skin: s.skinIdx });
      this.f.tell(SALON, this.ev(s.id, s.skinIdx, Doom.In, { to }));
    } else if (a === Doom.Out) this.out(s.id);
    else if (a === Doom.Knock) {
      const p = SUITS[to];
      if (!p || mine || clockSec < (this.knockAt.get(s.id) ?? 0) || Math.hypot(s.x - p.x, s.y - p.y) > SUIT_REACH + 0.6) return;
      this.knockAt.set(s.id, clockSec + 0.4);
      this.f.tell(SALON, this.ev(s.id, s.skinIdx, Doom.Knock, { to }));
    }
  }

  private out(id: number): void {
    const v = this.suits.get(id);
    if (!v) return;
    this.suits.delete(id);
    this.f.tell(SALON, this.ev(id, v.skin, Doom.Out, { to: v.suit }));
  }

  /** It has waited. */
  came(s: Tenant, clockSec: number): void {
    const t = this.told.get(s.id);
    if (!t) return;
    t.at = Math.max(t.at, clockSec + DOORMAT_SEC);
    this.f.tell(s.roomId, this.ev(s.id, t.skin, Doom.Told, { at: t.at }));
  }

  greet(room: string): ToyEvent[] {
    const here = [...this.f.souls(room)].flatMap((s) => {
      const t = this.told.get(s.id);
      return t ? [this.ev(s.id, t.skin, Doom.Told, { at: t.at })] : [];
    });
    if (room !== SALON) return here;
    return [this.ev(0, 0, Doom.Fresh), ...[...this.suits].map(([id, v]) => this.ev(id, v.skin, Doom.In, { to: v.suit })), ...here];
  }

  left(id: number): void {
    this.out(id);
    this.knockAt.delete(id);
  }

  /** Not here any more, and not coming back under that number. */
  gone(id: number): void {
    this.told.delete(id);
  }

  tick(clockSec: number): void {
    if (this.told.size === 0) return;
    const in_ = new Map<number, Tenant>();
    for (const room of this.f.rooms) for (const s of this.f.souls(room)) in_.set(s.id, s);
    for (const [id, t] of this.told) {
      const s = in_.get(id);
      // Out of the house. It can wait
      if (!s || !inMansion(s.roomId)) continue;
      if (Math.hypot(s.x - t.x, s.y - t.y) > 0.01) Object.assign(t, { x: s.x, y: s.y, movedAt: clockSec });
      const suit = this.suits.get(id);
      if (suit && !t.marched && clockSec >= t.at - MARCH_SEC) {
        t.marched = true;
        // Got in at the last moment: then it is a little later than she said
        t.at = Math.max(t.at, clockSec + MARCH_SEC);
        this.f.tell(SALON, this.ev(id, t.skin, Doom.March, { to: suit.suit, at: t.at }));
      }
      if (clockSec < t.at) continue;
      if (this.state.busy(id)) {
        t.at = clockSec + 1;
        this.f.tell(s.roomId, this.ev(id, t.skin, Doom.Told, { at: t.at }));
        continue;
      }
      this.told.delete(id);
      const how = suit ? How.Armour : this.state.bats(id) ? How.Bat : this.state.flat(id) ? How.Flat : clockSec - t.movedAt < MOVING_SEC ? How.Rug : How.Chandelier;
      this.f.tell(s.roomId, this.ev(id, t.skin, Doom.Fell, { to: how, x: s.x, y: s.y, at: how === How.Rug ? clockSec + HOPE_SEC : clockSec }));
      if (suit) this.out(id);
      if (how !== How.Chandelier) continue;
      for (const o of this.f.souls(s.roomId)) {
        if (o.id === id || this.state.busy(o.id) || this.state.flat(o.id) || this.state.bats(o.id) || this.suits.has(o.id) || Math.hypot(o.x - s.x, o.y - s.y) > WIDE) continue;
        this.f.tell(s.roomId, this.ev(o.id, o.skinIdx, Doom.Fell, { to: How.Too, x: o.x, y: o.y, at: clockSec }));
      }
    }
  }
}
