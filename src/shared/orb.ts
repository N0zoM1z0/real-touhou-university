/**
 * Rumia, or at any rate the dark she goes about in (`orb.ts`). It drifts across the ballroom and off the walls, and
 * every browser knows where it is from the clock. Inside it there is nothing to be seen but eyes, and one pair too many.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import { BALLROOM, type MansionField } from "./mansion";

export const enum Orb {
  /** Asked for. */
  Count = 0,
  /** Told: at `at`, `id` says number `to`. If that is 0 it is Rumia (`tx` 0), or the other one (`tx` 1). */
  Number = 1,
  /** `id` has hold of a hand: thing `to`, or, if there is a `ty`, somebody's. */
  Hold = 2,
}

export const ORB_R = 2.6;
/** Where the middle of it can get to, and how many seconds it takes from one side to the other. */
export const DRIFT = { x0: 5, x1: 29, y0: 3.6, y1: 10.4, across: 22, up: 14 } as const;
/** Both at once: exactly into a corner. */
export const CORNER_SEC = 154;
export const ONE_SEC = 0.75;
const COUNT_REST = 9;
export const HANDS = 6;
const HOLD_REACH = 2.4;
const HOLD_SEC = 6;

const fold = (t: number): number => {
  const u = ((t % 2) + 2) % 2;
  return u < 1 ? u : 2 - u;
};

export function orbAt(clockSec: number): { x: number; y: number } {
  return { x: DRIFT.x0 + (DRIFT.x1 - DRIFT.x0) * fold(clockSec / DRIFT.across), y: DRIFT.y0 + (DRIFT.y1 - DRIFT.y0) * fold(clockSec / DRIFT.up) };
}

export const inOrb = (x: number, y: number, clockSec: number): boolean => {
  const o = orbAt(clockSec);
  return Math.hypot(x - o.x, y - o.y) < ORB_R - 0.2;
};

export class Dark {
  private restTill = 0;
  private readonly asked = new Map<number, number>();

  constructor(private readonly f: MansionField, private readonly out: () => boolean) {}

  ask(s: Tenant, a: number, clockSec: number): void {
    if (s.roomId !== BALLROOM || this.out() || !inOrb(s.x, s.y, clockSec)) return;
    if (a === Orb.Count) this.count(clockSec);
    else if (a === Orb.Hold) this.hold(s, clockSec);
  }

  private count(clockSec: number): void {
    if (clockSec < this.restTill) return;
    const here = [...this.f.souls(BALLROOM)].filter((o) => inOrb(o.x, o.y, clockSec)).sort((p, q) => p.id - q.id).slice(0, 12);
    this.restTill = clockSec + COUNT_REST + here.length * ONE_SEC;
    const say = (id: number, skin: number, to: number, tx: number): void => this.f.tell(BALLROOM, { k: "orb", id, skin, x: 0, y: 0, a: Orb.Number, to, tx, at: clockSec + 0.4 + to * ONE_SEC });
    here.forEach((o, i) => say(o.id, o.skinIdx, i + 1, 0));
    say(0, 0, here.length + 1, 0);
    say(0, 0, here.length + 2, 1);
  }

  /** Whoever else is feeling about in there, or, failing them, something. */
  private hold(s: Tenant, clockSec: number): void {
    if (clockSec < (this.asked.get(s.id) ?? -Infinity) + 1.5) return;
    this.asked.set(s.id, clockSec);
    for (const o of this.f.souls(BALLROOM)) {
      if (o.id === s.id || clockSec - (this.asked.get(o.id) ?? -Infinity) > HOLD_SEC || !inOrb(o.x, o.y, clockSec) || Math.hypot(o.x - s.x, o.y - s.y) > HOLD_REACH) continue;
      this.tellHold(s, 0, o.id);
      return this.tellHold(o, 0, s.id);
    }
    this.tellHold(s, Math.floor(hash(Math.floor(clockSec), s.id) * HANDS), 0);
  }

  private tellHold(s: Tenant, to: number, ty: number): void {
    this.f.tell(BALLROOM, { k: "orb", id: s.id, skin: s.skinIdx, x: 0, y: 0, a: Orb.Hold, to, ty });
  }

  left(id: number): void {
    this.asked.delete(id);
  }
}
