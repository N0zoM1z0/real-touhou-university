/**
 * And then there were none (`nobody.ts`). Flandre blows out the candles, and each time they come back on there is one
 * fewer at the party. The missing have not gone far: they are in the pictures.
 */
import { hash } from "./field";
import type { Tenant } from "./household";
import { CELLAR, type MansionField } from "./mansion";
import { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export const enum None {
  /** Asked for beside the cake. Told: it begins, and the candles go out for the first time at `at`. */
  Start = 0,
  /** They go out at `at`. When they are back, `id` (or, if that is 0, guest `tx`) is in frame `to`. */
  Dark = 1,
  /** `id` or guest `tx` is in frame `to`: for people who have only just come in. */
  Hung = 2,
  /** `id` has climbed out of frame `to`. */
  Out = 3,
  /** `id` reaches out of frame `to`, and pulls in `ty`, or, if that is 0, guest `tx`. */
  Reach = 4,
  /** They come on again at `at`, and everybody is there. `id` was the last, or guest `tx`. */
  End = 5,
  /** Painted into the big picture, at place `to`: `id`, or guest `tx`. */
  Group = 6,
  Fresh = 7,
}

/** Whoever has put the cake there has asked four of the maids. */
export const GUESTS = 4;
/** In tiles, along the back wall. */
export const FRAMES = [6.5, 8.5, 10.5, 17.5, 19.5, 21.5] as const;
export const BIG_FRAME = 14;
/** Where one stands to look at them. */
export const FRAME_Y = 11;
export const CAKE = { x: 14, y: 6 } as const;
export const CAKE_REACH = 2.9;
export const ARM = 2.9;
export const DARK_SEC = 1.25;
const FIRST_SEC = 4;
export const EVERY_SEC = 6.5;
const REST_SEC = 6;
export const GROUP = 9;

/** Round the cake they go, hand in hand with nobody. */
export function guestAt(k: number, clockSec: number): { x: number; y: number; dir: Dir } {
  const a = clockSec * 0.32 + (k / GUESTS) * Math.PI * 2;
  const dx = -Math.sin(a) * 8, dy = Math.cos(a) * 4.2;
  return { x: CAKE.x + Math.cos(a) * 8, y: CAKE.y + Math.sin(a) * 4.2, dir: Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down };
}

/** Somebody: a player, or one of the guests. */
interface Who {
  id: number;
  skin: number;
  guest: number;
}
const same = (a: Who, b: Who): boolean => a.id === b.id && a.guest === b.guest;

export class Nobody {
  private left_: Who[] = [];
  private readonly framed = new Map<number, Who>();
  private all: Who[] = [];
  private group: Who[] = [];
  private nextAt = Infinity;
  private restTill = 0;
  private seed = 1;
  private readonly reachAt = new Map<number, number>();

  constructor(private readonly f: MansionField, private readonly free: (id: number) => boolean) {}

  private ev(w: Who, a: None, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "none", id: w.id, skin: w.skin, x: 0, y: 0, a, tx: w.guest, ...more };
  }

  has(id: number): boolean {
    return this.frameOf(id) >= 0;
  }

  private frameOf(id: number): number {
    for (const [k, w] of this.framed) if (w.id === id && id !== 0) return k;
    return -1;
  }

  ask(s: Tenant, a: number, clockSec: number): void {
    if (s.roomId !== CELLAR) return;
    if (a === None.Start) this.start(s, clockSec);
    else if (a === None.Out) this.out(s.id);
    else if (a === None.Reach) this.reach(s, clockSec);
  }

  private start(s: Tenant, clockSec: number): void {
    if (this.nextAt < Infinity || clockSec < this.restTill || Math.hypot(s.x - CAKE.x, s.y - CAKE.y) > CAKE_REACH + 0.6) return;
    this.seed = (this.seed * 7 + Math.floor(clockSec * 13)) % 9973;
    this.left_ = [...this.f.souls(CELLAR)].filter((o) => this.free(o.id)).map((o) => ({ id: o.id, skin: o.skinIdx, guest: -1 }));
    for (let k = 0; k < GUESTS; k++) this.left_.push({ id: 0, skin: 0, guest: k });
    this.all = [...this.left_];
    this.framed.clear();
    this.nextAt = clockSec + FIRST_SEC;
    this.f.tell(CELLAR, { k: "none", id: s.id, skin: s.skinIdx, x: 0, y: 0, a: None.Start, at: this.nextAt });
  }

  private out(id: number): void {
    const k = this.frameOf(id);
    if (k < 0) return;
    const w = this.framed.get(k)!;
    this.framed.delete(k);
    this.f.tell(CELLAR, this.ev(w, None.Out, { to: k }));
  }

  /** Whoever is nearest takes one's place. */
  private reach(s: Tenant, clockSec: number): void {
    const k = this.frameOf(s.id);
    if (k < 0 || clockSec < (this.reachAt.get(s.id) ?? 0)) return;
    const x = FRAMES[k]!;
    let best: Who | null = null, d = ARM + 0.4;
    const near = (w: Who, px: number, py: number) => {
      const far = Math.hypot(px - x, py - FRAME_Y);
      if (far >= d) return;
      best = w;
      d = far;
    };
    for (const o of this.f.souls(CELLAR)) if (o.id !== s.id && this.frameOf(o.id) < 0 && this.free(o.id)) near({ id: o.id, skin: o.skinIdx, guest: -1 }, o.x, o.y);
    for (const w of this.left_) if (w.guest >= 0) {
      const g = guestAt(w.guest, clockSec);
      near(w, g.x, g.y);
    }
    if (!best) return;
    const w: Who = best, me = this.framed.get(k)!;
    this.reachAt.set(w.id, clockSec + 1.2);
    this.framed.set(k, w);
    this.left_ = this.left_.filter((o) => !same(o, w));
    this.left_.push(me);
    this.f.tell(CELLAR, { k: "none", id: s.id, skin: s.skinIdx, x: 0, y: 0, a: None.Reach, to: k, tx: w.guest, ty: w.id });
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = [{ k: "none", id: 0, skin: 0, x: 0, y: 0, a: None.Fresh }];
    if (this.nextAt < Infinity) out.push({ k: "none", id: 0, skin: 0, x: 0, y: 0, a: None.Start, at: this.nextAt });
    for (const [k, w] of this.framed) out.push(this.ev(w, None.Hung, { to: k }));
    this.group.forEach((w, i) => out.push(this.ev(w, None.Group, { to: i })));
    return out;
  }

  left(id: number): void {
    this.out(id);
    this.left_ = this.left_.filter((w) => w.id !== id || w.guest >= 0);
    this.reachAt.delete(id);
  }

  tick(clockSec: number): void {
    if (clockSec < this.nextAt) return;
    const at = clockSec + 0.3;
    // Nobody to frighten
    const watched = [...this.f.souls(CELLAR)].length > 0;
    const k = FRAMES.findIndex((_x, i) => !this.framed.has(i));
    if (!watched || this.left_.length <= 1 || k < 0) {
      this.end(at);
      this.nextAt = Infinity;
      this.restTill = clockSec + REST_SEC;
      return;
    }
    this.seed++;
    const w = this.left_.splice(Math.floor(hash(this.seed, 31) * this.left_.length), 1)[0]!;
    this.nextAt = clockSec + EVERY_SEC;
    this.framed.set(k, w);
    this.f.tell(CELLAR, this.ev(w, None.Dark, { to: k, at }));
  }

  private end(at: number): void {
    const last = this.left_[0] ?? { id: 0, skin: 0, guest: -1 };
    this.framed.clear();
    this.left_ = [];
    this.group = this.all.slice(0, GROUP);
    this.f.tell(CELLAR, this.ev(last, None.End, { at }));
    this.group.forEach((w, i) => this.f.tell(CELLAR, this.ev(w, None.Group, { to: i })));
  }
}
