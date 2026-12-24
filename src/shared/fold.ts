/**
 * The folded gallery (`fold.ts`). Sakuya needed the room. It is as long as it looks, but whoever walks it gets smaller on
 * the way, and is the size of a teaspoon by the other end. It works from both ends, so two people who meet are only the
 * same size in the very middle. Which door somebody came in by is all that is ever told: the rest is where they stand.
 */
import { maidAt, maidsIn } from "./maids";
import type { Tenant } from "./household";
import { GALLERY, HALL, inMansion, KITCHEN, type MansionField } from "./mansion";

export const enum Folded {
  /** `id` came in by the door `to` (0 west, 1 east). */
  Side = 0,
  /** Asked for, and told: `id` and `to` have shaken hands. Below zero is a maid. */
  Shake = 1,
  /** In the next room, told: `id` has come out of the gallery at `to` hundredths of their size. */
  Out = 2,
}

/** What is left of somebody at the far end. */
export const LEAST = 0.26;
const X0 = 4;
const X1 = 39;
export const SHAKE_REACH = 1.9;
const SHAKE_MS = 1800;

/** How big somebody is at `x`, who came in by door `side`. */
export function foldSize(x: number, side: number): number {
  const u = Math.max(0, Math.min(1, (x - X0) / (X1 - X0)));
  return LEAST ** (side === 0 ? u : 1 - u);
}

/** And how big, on coming out into `next`. The library door is half way along. */
export const outSize = (side: number, next: string): number => foldSize(next === HALL ? X0 : next === KITCHEN ? X1 : (X0 + X1) / 2, side);

export class Fold {
  private readonly sides = new Map<number, number>();
  private readonly shookAt = new Map<number, number>();

  constructor(private readonly f: MansionField) {}

  came(s: Tenant): void {
    const to = s.x < (X0 + X1) / 2 ? 0 : 1;
    this.sides.set(s.id, to);
    this.f.tell(GALLERY, { k: "fold", id: s.id, skin: s.skinIdx, x: s.x, y: s.y, a: Folded.Side, to });
  }

  greet() {
    return [...this.sides].map(([id, to]) => ({ k: "fold" as const, id, skin: 0, x: 0, y: 0, a: Folded.Side, to }));
  }

  ask(s: Tenant, a: number, to: number, clockSec: number, now: number): void {
    if (a !== Folded.Shake || s.roomId !== GALLERY || to === s.id || now - (this.shookAt.get(s.id) ?? -Infinity) < SHAKE_MS) return;
    const other = to < 0 ? (maidsIn(GALLERY).includes(-to - 1) ? maidAt(-to - 1, clockSec) : null) : [...this.f.souls(GALLERY)].find((o) => o.id === to);
    if (!other || Math.hypot(other.x - s.x, other.y - s.y) > SHAKE_REACH + 0.6) return;
    this.shookAt.set(s.id, now);
    this.f.tell(GALLERY, { k: "fold", id: s.id, skin: s.skinIdx, x: s.x, y: s.y, a: Folded.Shake, to });
  }

  left(id: number, next: string): void {
    const side = this.sides.get(id);
    this.sides.delete(id);
    this.shookAt.delete(id);
    const size = side === undefined || !inMansion(next) ? 1 : outSize(side, next);
    if (size < 1) this.f.tell(next, { k: "fold", id, skin: 0, x: 0, y: 0, a: Folded.Out, to: Math.round(size * 100) });
  }
}
