/**
 * Pressed (`paper.ts`). There is a grimoire open on the floor of the stacks, and it does not like to be read. Whoever is
 * in it when it closes comes out flat: thin enough for the gap under a door, light enough for a draught, and quite easy
 * to fold.
 */
import type { Tenant } from "./household";
import { inMansion, type MansionField, STACKS } from "./mansion";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const enum Leaf {
  /** Asked for on the page. Told: `id` is paper since `at`. */
  In = 0,
  /** Shaken out again. */
  Off = 1,
  /** Asked for by whoever folds, for `to`. Told: `to` flies from `x`, `y` to `tx`, `ty`, leaving at `at`. */
  Fold = 2,
}

export const GRIMOIRE = { x: 23, y: 6 } as const;
export const PAGE_REACH = 2.3;
export const FOLD_REACH = 2.4;
/** Slam. */
export const PRESS_SEC = 0.9;
const LASTS_SEC = 150;
export const FOLD_SEC = 0.8;
export const PLANE_SPEED = 8;
const FAR = 18;

// ── The draught ──

const EVERY_SEC = 16;
const BLOWS_SEC = 4;
export const DRAUGHT = { y0: 8.4, y1: 11.6 } as const;

/** Which way it blows just now, and how hard. It gets in under one door and out by the other. */
export function draughtAt(clockSec: number): number {
  const n = Math.floor(clockSec / EVERY_SEC), s = clockSec - n * EVERY_SEC;
  return s > BLOWS_SEC ? 0 : Math.sin((s / BLOWS_SEC) * Math.PI) * (n % 2 ? -1 : 1);
}

export class Paper {
  private readonly since = new Map<number, number>();
  private readonly flyingTill = new Map<number, number>();

  constructor(private readonly f: MansionField) {}

  is(id: number): boolean {
    return this.since.has(id);
  }

  private told(id: number, skin: number, at: number): ToyEvent {
    return { k: "page", id, skin, x: 0, y: 0, a: Leaf.In, at };
  }

  ask(s: Tenant, a: number, to: number, clockSec: number): void {
    if (a === Leaf.In) {
      if (s.roomId !== STACKS || this.is(s.id) || Math.hypot(s.x - GRIMOIRE.x, s.y - GRIMOIRE.y) > PAGE_REACH + 0.5) return;
      this.since.set(s.id, clockSec);
      this.f.tell(s.roomId, this.told(s.id, s.skinIdx, clockSec));
    } else if (a === Leaf.Off) this.off(s.id, s.roomId);
    else if (a === Leaf.Fold) this.fold(s, to || s.id, clockSec);
  }

  private fold(s: Tenant, to: number, clockSec: number): void {
    const t = to === s.id ? s : [...this.f.souls(s.roomId)].find((o) => o.id === to);
    if (!t || !this.is(to) || clockSec < (this.flyingTill.get(to) ?? 0) || Math.hypot(t.x - s.x, t.y - s.y) > FOLD_REACH + 0.6) return;
    const dx = s.dir === Dir.Left ? -1 : s.dir === Dir.Right ? 1 : 0, dy = s.dir === Dir.Down ? -1 : s.dir === Dir.Up ? 1 : 0;
    let far = 0;
    while (far < FAR && this.f.open(s.roomId, Math.round(t.x + dx * (far + 1)), Math.round(t.y + dy * (far + 1)))) far++;
    if (far < 2) return;
    this.flyingTill.set(to, clockSec + FOLD_SEC + far / PLANE_SPEED + 0.6);
    this.f.tell(s.roomId, { k: "page", id: s.id, skin: s.skinIdx, x: Math.round(t.x), y: Math.round(t.y), a: Leaf.Fold, to, tx: Math.round(t.x) + dx * far, ty: Math.round(t.y) + dy * far, at: clockSec + FOLD_SEC });
  }

  private off(id: number, room: string): void {
    if (!this.since.delete(id)) return;
    this.flyingTill.delete(id);
    this.f.tell(room, { k: "page", id, skin: 0, x: 0, y: 0, a: Leaf.Off });
  }

  came(s: Tenant): void {
    const at = this.since.get(s.id);
    if (at !== undefined) this.f.tell(s.roomId, this.told(s.id, s.skinIdx, at));
  }

  greet(room: string): ToyEvent[] {
    return [...this.f.souls(room)].flatMap((s) => (this.is(s.id) ? [this.told(s.id, s.skinIdx, this.since.get(s.id)!)] : []));
  }

  left(id: number, room: string, next: string): void {
    if (inMansion(next)) this.flyingTill.delete(id);
    else this.off(id, room);
  }

  tick(clockSec: number): void {
    for (const [id, at] of this.since) if (clockSec - at > LASTS_SEC) {
      this.since.delete(id);
      for (const room of this.f.rooms) this.f.tell(room, { k: "page", id, skin: 0, x: 0, y: 0, a: Leaf.Off });
    }
  }
}
