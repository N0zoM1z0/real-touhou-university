/**
 * Setsubun (`setsubun.ts`), 2 to 4 February: beans are thrown at the oni, and the oni leaves. The oni is Suika. She
 * likes beans. The more she eats the more of her there is, until she falls asleep where she stands, and then there are
 * eight of her, quite small, each with some luck in her hands.
 */
import { campusMinute } from "./campus_clock";
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const ONI_ID = -24;
export const BEAN_STAND = { x: -31, y: -8 } as const;
export const STAND_REACH = 2;
export const ONI_HOME = { x: -29, y: -11 } as const;
/** She has a parade to lead in the evening. */
export const BEANS_FROM = 8 * 60;
export const BEANS_UNTIL = 18 * 60;
/** Handfuls in a box. */
export const BOX = 20;
export const THROW_RANGE = 8;
export const THROW_MS = 420;
/** Handfuls until she has had enough. */
export const FULL = 36;
export const FLIGHT_MS = 520;
/** Somebody has to be throwing, or she goes home. */
const PATIENCE_MS = 22_000;
const POSE_MS = 150;
const IDLE_POSE_MS = 1500;
const HELP_MS = 1900;
export const SLEEP_SEC = 5;
export const IMPS = 8;
export const IMP_SEC = 24;
export const IMP_REACH = 1.2;

export const enum Bean {
  /** Asked for: a box of beans. Told: `id` has `to` handfuls left. */
  Box = 1,
  /** Asked for: a handful, that way (`to`). Told: from `x`, `y` to `tx`, `ty`, where they hit `to`, or nobody. */
  Throw = 2,
  /** She is at `x`, `y`, and has had `to` handfuls. */
  Oni = 3,
  /** That was the last one. `to` is a seed for where they all go, `at` when it was, on the server clock, and `tx` has a bit for each one caught. Repeated, for whoever comes along later. */
  Full = 4,
  /** `id` has caught number `to` of the small ones. Told: `tx` caught so far. */
  Catch = 5,
  /** Back to one of her, or gone home. */
  Over = 6,
}

export const beansOn = (clockSec: number): boolean => {
  const m = campusMinute(clockSec);
  return m >= BEANS_FROM && m < BEANS_UNTIL;
};

/** How many times her usual size. */
export const bulk = (eaten: number): number => 1 + 2.1 * Math.min(1, eaten / FULL);

/** Where small Suika number `i` is, `sec` after they got up. She runs in rings, and not very straight. */
export function impAt(cx: number, cy: number, seed: number, i: number, sec: number): { x: number; y: number } {
  const h = hash(seed, i), g = hash(i + 31, seed);
  const out = Math.min(1, sec / 1.4);
  const a = (i / IMPS) * Math.PI * 2 + (i % 2 ? 1 : -1) * sec * (0.55 + h * 0.4);
  const r = (2 + g * 3 + Math.sin(sec * (0.8 + h) + i) * 0.8) * out;
  return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.72 };
}

export class Setsubun {
  x: number = ONI_HOME.x;
  y: number = ONI_HOME.y;
  eaten = 0;
  readonly boxes = new Map<number, number>();
  private open = false;
  private readonly threwAt = new Map<number, number>();
  /** Whoever has the beans, as far as she is concerned. */
  private after = 0;
  private fedAt = -Infinity;
  private posedAt = -Infinity;
  private helpAt = 0;
  /** Asleep, and then in pieces: since when, and which pieces are gone. */
  private asleep: { at: number; seed: number; clock: number; caught: Set<number> } | null = null;

  constructor(private readonly f: CampusField, private readonly on: () => boolean) {}

  private ev(a: Bean, id: number, skin: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "bean", id, skin, x: tenth(this.x), y: tenth(this.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (!this.open) return;
    const to = (msg.to ?? 0) | 0;
    if (msg.a === Bean.Box) {
      if (Math.hypot(w.x - BEAN_STAND.x, w.y - BEAN_STAND.y) > STAND_REACH || (this.boxes.get(w.id) ?? 0) >= BOX) return;
      this.boxes.set(w.id, BOX);
      this.f.tell(this.ev(Bean.Box, w.id, w.skinIdx, { x: tenth(w.x), y: tenth(w.y), to: BOX }));
    } else if (msg.a === Bean.Throw) {
      const left = this.boxes.get(w.id) ?? 0;
      if (left <= 0 || now - (this.threwAt.get(w.id) ?? -Infinity) < THROW_MS) return;
      this.threwAt.set(w.id, now);
      if (left > 1) this.boxes.set(w.id, left - 1);
      else this.boxes.delete(w.id);
      const c = compass(to);
      this.toss(w, c.x || c.y ? c : { x: 0, y: -1 }, now);
      this.fedAt = now;
      this.after = w.id;
    } else if (msg.a === Bean.Catch) this.catch(w, to, clockSec);
  }

  /** The nearest thing in the way, oni or otherwise. */
  private toss(w: Body, d: { x: number; y: number }, now: number): void {
    let to = 0, far = THROW_RANGE, tx = w.x + d.x * 5, ty = w.y + d.y * 5;
    const aim = (id: number, x: number, y: number, wide: number, spread: number): void => {
      const dx = x - w.x, dy = y - w.y, along = dx * d.x + dy * d.y;
      if (along < 0.3 || along > far || Math.abs(dx * d.y - dy * d.x) > wide + along * spread) return;
      [to, far, tx, ty] = [id, along, x, y];
    };
    if (!this.asleep) aim(ONI_ID, this.x, this.y, 0.5 * bulk(this.eaten), 0.42);
    // She leans in. Beans meant for somebody else are still beans
    if (!to) for (const b of this.f.near(w.x, w.y, THROW_RANGE)) if (b.id !== w.id) aim(b.id, b.x, b.y, 0.4, 0.2);
    this.f.tell(this.ev(Bean.Throw, w.id, w.skinIdx, { x: tenth(w.x), y: tenth(w.y), tx: tenth(tx), ty: tenth(ty), to }));
    if (to !== ONI_ID) return;
    this.eaten++;
    this.posedAt = -Infinity;
    if (this.eaten >= FULL) this.asleep = { at: now, seed: 1 + Math.floor(hash(Math.floor(now), this.eaten) * 250), clock: 0, caught: new Set() };
  }

  private catch(w: Body, i: number, clockSec: number): void {
    const s = this.asleep;
    if (!s || !s.clock || i < 0 || i >= IMPS || s.caught.has(i)) return;
    const sec = clockSec - s.clock - SLEEP_SEC;
    // Theirs is a moment behind ours, so she may have been anywhere since
    if (sec < 0 || ![0, 0.25, 0.5].some((late) => {
      const p = impAt(this.x, this.y, s.seed, i, sec - late);
      return Math.hypot(p.x - w.x, p.y - w.y) <= IMP_REACH + 1;
    })) return;
    s.caught.add(i);
    this.f.tell(this.ev(Bean.Catch, w.id, w.skinIdx, { to: i, tx: s.caught.size }));
  }

  private over(): void {
    this.asleep = null;
    this.eaten = 0;
    this.after = 0;
    this.f.tell(this.ev(Bean.Over, ONI_ID, 0));
    this.x = ONI_HOME.x;
    this.y = ONI_HOME.y;
    this.posedAt = -Infinity;
  }

  tick(dt: number, clockSec: number, now: number): void {
    const open = this.on() && beansOn(clockSec);
    if (open !== this.open) {
      this.open = open;
      this.boxes.clear();
      this.threwAt.clear();
      this.over();
    }
    if (!open) return;
    const s = this.asleep;
    if (s) {
      if (!s.clock) {
        s.clock = clockSec;
        this.posedAt = -Infinity;
      } else if (clockSec - s.clock > SLEEP_SEC + IMP_SEC || s.caught.size >= IMPS) return this.over();
      if (now - this.posedAt < IDLE_POSE_MS) return;
      this.posedAt = now;
      this.f.tell(this.full());
      return;
    }
    const busy = now - this.fedAt < PATIENCE_MS;
    const at = busy ? this.f.at(this.after) : null;
    if (!busy && this.eaten > 0 && this.home) this.eaten = Math.max(0, this.eaten - dt * 2);
    const goal = at ?? ONI_HOME;
    const dx = goal.x - this.x, dy = goal.y - this.y, d = Math.hypot(dx, dy);
    // Close enough to catch them in her mouth
    const stop = at ? 2 + bulk(this.eaten) * 0.6 : 0.2;
    const going = d > stop && (!at || d < 40);
    if (going) this.step((dx / d) * 2.1 * dt, (dy / d) * 2.1 * dt, Boolean(at));
    if (busy && now >= this.helpAt) {
      this.helpAt = now + HELP_MS;
      this.help(now);
    }
    if (now - this.posedAt < (going ? POSE_MS : IDLE_POSE_MS)) return;
    this.posedAt = now;
    this.f.tell(this.pose());
  }

  private get home(): boolean {
    return Math.hypot(this.x - ONI_HOME.x, this.y - ONI_HOME.y) < 0.6;
  }

  private step(vx: number, vy: number, hunting: boolean): void {
    const ok = (x: number, y: number) => this.f.open(Math.round(x), Math.round(y));
    if (ok(this.x + vx, this.y + vy)) {
      this.x += vx;
      this.y += vy;
    } else if (vx && ok(this.x + Math.sign(vx) * Math.hypot(vx, vy), this.y)) this.x += Math.sign(vx) * Math.hypot(vx, vy);
    else if (vy && ok(this.x, this.y + Math.sign(vy) * Math.hypot(vx, vy))) this.y += Math.sign(vy) * Math.hypot(vx, vy);
    // Mist goes round things
    else if (!hunting) [this.x, this.y] = [ONI_HOME.x, ONI_HOME.y];
  }

  /** Residents standing about have beans of their own. */
  private help(now: number): void {
    const near = this.f.free().filter((r) => Math.hypot(r.x - this.x, r.y - this.y) < 6.5);
    const r = near[Math.floor(hash(Math.floor(now), near.length) * near.length)];
    if (!r) return;
    const dx = this.x - r.x, dy = this.y - r.y, d = Math.hypot(dx, dy) || 1;
    this.toss(r, { x: dx / d, y: dy / d }, now);
  }

  private pose(): ToyEvent {
    return this.ev(Bean.Oni, ONI_ID, 0, { to: Math.ceil(this.eaten) });
  }

  private full(): ToyEvent {
    return this.ev(Bean.Full, ONI_ID, 0, { to: this.asleep!.seed, at: this.asleep!.clock, tx: [...this.asleep!.caught].reduce((n, i) => n | (1 << i), 0) });
  }

  greet(): ToyEvent[] {
    if (!this.open) return [];
    return [this.pose(), ...(this.asleep?.clock ? [this.full()] : [])];
  }

  left(id: number): void {
    this.boxes.delete(id);
    this.threwAt.delete(id);
  }
}
