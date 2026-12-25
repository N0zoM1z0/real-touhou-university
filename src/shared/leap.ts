/**
 * Not on Earth at the time (`leap.ts`). Every child knows that whoever jumps at midnight was not on Earth when the year
 * changed. The year takes them at their word: it goes by underneath, and there they are, in the air, and last year.
 * Midnight is by each person's own wall, so all of that happens in their browser. The server only knows who is up there.
 */
import type { Body, CampusField } from "./field";
import { newYearIs } from "./newyear";
import { Season } from "./season";
import { onTheWay } from "./sweep";
import type { ToyAsk, ToyEvent } from "./toys";

export enum Leap {
  /** Asked and told: they are stuck up there. */
  Up = 1,
  /** Asked: `to` by the ankles. Told: `to` is down, and it was `id` who pulled. */
  Pull = 2,
  /** Asked: down by myself. */
  Free = 3,
  /** Asked: it is nearly midnight here. Nobody is to turn the campus over just now, and somebody might come and count along. */
  Call = 4,
}

export const PULL_REACH = 2.4;
/** Held for this long, a jump is as high as it gets. */
export const CROUCH_MS = 900;
export const COUNT_MS = 10_000;
/** The year, coming through the ground from the east. */
export const WAVE_TILES_SEC = 17;
export const WAVE_WIDE = 2.6;
/** Nobody has come? Somebody with a shrine to run will see to it. */
export const REIMU_MS = 34_000;
const LONGEST_MS = 60_000;
/** Asked with this much left: whatever has begun by then is over in time. */
export const CALL_MS = 110_000;
/** They set out when there is this much left. */
const COME_MS = 46_000;
const AFTER_MS = 40_000;
const COMPANY = 6;

/** How long one is off the ground after crouching for `ms`. */
export const airMs = (ms: number): number => 380 + 620 * Math.min(1, Math.max(0, ms) / CROUCH_MS);

/** Feet in pixels above the ground, `t` ms into a jump that lasts `air`. */
export function jumpAt(t: number, air: number): number {
  const u = t / air;
  return u <= 0 || u >= 1 ? 0 : 4 * u * (1 - u) * (air / 1000) * 44;
}

/** Where the wave is for somebody who has it under their own feet at midnight: tiles east of them, `t` ms after it. */
export const waveAt = (t: number): number => (-t / 1000) * WAVE_TILES_SEC;

/** How far it lifts the ground, 0 to 1, `d` tiles from the middle of it. */
export const swell = (d: number): number => (Math.abs(d) >= WAVE_WIDE ? 0 : (1 + Math.cos((d / WAVE_WIDE) * Math.PI)) / 2);

export class Leaps {
  readonly up = new Map<number, { skin: number; x: number; y: number; at: number }>();

  /** Who has come to count along, and until when. */
  private readonly company = new Map<number, number>();
  /** Whose midnight it is, and when. */
  private readonly called = new Map<number, number>();
  private readonly come = new Set<number>();
  private last = 0;

  constructor(private readonly f: CampusField, private readonly season: () => Season) {}

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Leap.Up) {
      if (this.season() !== Season.NewYear || this.up.has(w.id) || this.f.rides(w.id)) return;
      const s = { skin: w.skinIdx, x: Math.round(w.x), y: Math.round(w.y), at: now };
      this.up.set(w.id, s);
      this.f.tell(this.event(w.id, s));
    } else if (msg.a === Leap.Call) {
      const soon = Math.max(0, Math.min(CALL_MS, msg.tx ?? 0));
      // Once each. Nobody has two midnights
      if (this.season() === Season.NewYear && !this.called.has(w.id)) this.called.set(w.id, now + soon);
    } else if (msg.a === Leap.Free) this.down(w.id, w);
    else if (msg.a === Leap.Pull && !this.up.has(w.id)) {
      const s = this.up.get(msg.to ?? 0);
      if (s && Math.hypot(s.x - w.x, s.y - w.y) <= PULL_REACH) this.down(msg.to!, w);
    }
  }

  /** For somebody it is midnight. */
  get busy(): boolean {
    for (const at of this.called.values()) if (this.last < at + AFTER_MS) return true;
    return false;
  }

  private gather(w: Body, at: number, now: number): void {
    const spots = [[-2, 1], [2, 1], [-3, -1], [3, -1], [-1, 3], [1, -3], [-2, -3], [2, 3], [0, 4], [-4, 0], [4, 1]].map(([dx, dy]) => ({ x: Math.round(w.x) + dx!, y: Math.round(w.y) + dy! })).filter((s) => this.f.open(s.x, s.y));
    const free = this.f.free().sort((a, b) => Math.hypot(a.x - w.x, a.y - w.y) - Math.hypot(b.x - w.x, b.y - w.y));
    for (const s of spots) {
      if (this.company.size >= COMPANY) return;
      const by = free.shift(), n = by && Math.hypot(by.x - w.x, by.y - w.y) < 18 ? by : onTheWay(this.f, s, [...this.company.keys()], now);
      if (!n) return;
      if (this.company.has(n.id)) continue;
      this.company.set(n.id, at + AFTER_MS);
      this.f.send(n.id, s.x, s.y, 4.4);
    }
  }

  private event(id: number, s: { skin: number; x: number; y: number }): ToyEvent {
    return { k: "leap", id, skin: s.skin, x: s.x, y: s.y, a: Leap.Up };
  }

  private down(id: number, by: Body): void {
    const s = this.up.get(id);
    if (!s) return;
    this.up.delete(id);
    this.f.tell({ k: "leap", id: by.id, skin: by.skinIdx, x: s.x, y: s.y, a: Leap.Pull, to: id });
  }

  tick(now: number): void {
    this.last = now;
    for (const [id, at] of this.called) {
      const w = this.f.players().find((p) => p.id === id);
      if (w && !this.come.has(id) && now >= at - COME_MS && now < at) {
        this.come.add(id);
        this.gather(w, at, now);
      }
    }
    for (const [id, until] of this.company) if (now > until) {
      this.company.delete(id);
      this.f.dismiss(id);
    }
    for (const [id, s] of this.up) if (now - s.at > LONGEST_MS) this.down(id, { id, skinIdx: s.skin, x: s.x, y: s.y });
  }

  greet(): ToyEvent[] {
    return [...this.up].map(([id, s]) => this.event(id, s));
  }

  left(id: number): void {
    this.called.delete(id);
    this.come.delete(id);
    const s = this.up.get(id);
    if (s) this.down(id, { id, skinIdx: s.skin, x: s.x, y: s.y });
  }

  emptied(): void {
    for (const id of this.company.keys()) this.f.dismiss(id);
    this.company.clear();
    this.called.clear();
    this.come.clear();
    this.up.clear();
  }
}

export const NUMBERS = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN"] as const;
export const oldYear = (now?: number): number => newYearIs(now) - 1;
