/**
 * Not dry yet (`ink.ts`). Whoever comes out of Suzunaan in one colour leaves a print of their face on whatever they walk
 * into: walls, mostly, and people.
 */
import { type Body, type CampusField, tenth } from "./field";
import { Ink, INKS, WET_SEC } from "./print";
import type { ToyAsk, ToyEvent } from "./toys";

export const STAMPS = 40;
export const STAMP_REST_MS = 700;
/** A wall is patient. People wash. */
const FADES_MS = 240_000;
export const FACED_SEC = 60;
const TOUCH = 1.5;

export const enum Wet {
  /** Told: `id` is colour `to` for another `at` seconds (0: dry). */
  Is = 1,
  /** Asked: into a wall, here. Told: there is a face at x, y in colour `to`, and it is that of look `skin`. */
  Wall = 2,
  /** Asked: into `to`. Told: `to` has the face of `id` on them, in colour `tx`, for `at` seconds. */
  Face = 3,
}

interface Dripping {
  readonly skin: number;
  readonly ink: Ink;
  readonly until: number;
  told: boolean;
  stampAt: number;
}

export class WetInk {
  readonly wet = new Map<number, Dripping>();
  readonly walls: Array<{ x: number; y: number; ink: Ink; skin: number; at: number }> = [];
  private readonly faced = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  /** In the shop. */
  dip(w: Body, ink: Ink, now: number): void {
    if (ink >= 0 && ink < INKS) this.wet.set(w.id, { skin: w.skinIdx, ink, until: now + WET_SEC * 1000, told: false, stampAt: 0 });
  }

  private is(id: number, d: Dripping, at: { x: number; y: number }, now: number): ToyEvent {
    return { k: "ink", id, skin: d.skin, x: tenth(at.x), y: tenth(at.y), a: Wet.Is, to: d.ink, at: Math.max(0, Math.ceil((d.until - now) / 1000)) };
  }

  private wall(s: WetInk["walls"][number]): ToyEvent {
    return { k: "ink", id: 0, skin: s.skin, x: s.x, y: s.y, a: Wet.Wall, to: s.ink };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const d = this.wet.get(w.id);
    if (!d || now - d.stampAt < STAMP_REST_MS) return;
    if (msg.a === Wet.Wall) {
      if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y) || Math.hypot(msg.x - w.x, msg.y - w.y) > TOUCH || this.f.open(Math.round(msg.x), Math.round(msg.y))) return;
      d.stampAt = now;
      const s = { x: tenth(msg.x), y: tenth(msg.y), ink: d.ink, skin: d.skin, at: now };
      this.walls.push(s);
      if (this.walls.length > STAMPS) this.walls.shift();
      this.f.tell(this.wall(s));
    } else if (msg.a === Wet.Face) {
      const to = (msg.to ?? 0) | 0, b = to === w.id ? null : this.f.at(to);
      if (!b || Math.hypot(b.x - w.x, b.y - w.y) > TOUCH || now < (this.faced.get(to) ?? 0)) return;
      d.stampAt = now;
      // Until then, one is enough
      this.faced.set(to, now + 8000);
      this.f.tell({ k: "ink", id: w.id, skin: d.skin, x: tenth(b.x), y: tenth(b.y), a: Wet.Face, to, tx: d.ink, at: FACED_SEC });
    }
  }

  tick(now: number): void {
    for (const [id, d] of this.wet) {
      if (now > d.until) this.wet.delete(id);
      else if (!d.told) {
        const b = this.f.at(id);
        if (!b) continue;
        d.told = true;
        this.f.tell(this.is(id, d, b, now));
      }
    }
    for (const [id, until] of this.faced) if (now > until) this.faced.delete(id);
    while (this.walls[0] && now - this.walls[0].at > FADES_MS) this.walls.shift();
  }

  greet(now: number): ToyEvent[] {
    return [...this.walls.map((s) => this.wall(s)), ...[...this.wet].flatMap(([id, d]) => {
      const b = this.f.at(id);
      return b ? [this.is(id, d, b, now)] : [];
    })];
  }

  left(id: number): void {
    this.wet.delete(id);
  }

  emptied(): void {
    this.wet.clear();
    this.faced.clear();
    this.walls.length = 0;
  }
}
