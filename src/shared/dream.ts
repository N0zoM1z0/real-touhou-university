/**
 * Sumireko (`dream.ts`). She is here while she is asleep in a classroom outside, four times a campus day, near somebody.
 * She tells a story. Any loud noise close by wakes her, and she is gone in the middle of a word. Whoever is still there
 * when she gets to the end finds out what she can do.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const SUMIREKO_ID = -43;
export enum Dream {
  /** Telling story `to` since `at`. */
  Here = 1,
  /** Awake. `to` is a `Noise`, `tx` whose. */
  Gone = 2,
  End = 3,
  Pinch = 4,
}
export enum Noise {
  Shout = 1,
  Spell = 2,
  Wheels = 3,
  Pinch = 4,
  /** The bell went. It always does, in the end. */
  Bell = 5,
}
export const STORIES = 6;
export const LINES = 5;
export const LINE_SEC = 5.2;
/** She has to nod off first. */
export const HUSH_SEC = 1.6;
export const TALE_SEC = HUSH_SEC + LINES * LINE_SEC;
export const FLOAT_SEC = 8;
/** How far off she can still hear it. */
export const EAR = 9;
export const PINCH_REACH = 2.2;
/** She drops off again once or twice, in the same lesson. */
const TRIES = 3;
const AGAIN_MS = 14_000;

/** When there is something dull on, in minutes: before lunch, after lunch, prep, and at last in bed. */
export const naps = (day: number): number[] => [640, 805, 1015, 1330].map((m, i) => m + Math.floor(hash(day, 51 + i) * 50));

/** Loud enough to be heard in a dream. */
export const loud = (text: string): boolean => /[!！]/.test(text) || /\p{Lu}{4,}/u.test(text);

export class Dreamer {
  private here: { x: number; y: number; at: number; since: number; tale: number; ended: number } | null = null;
  private again: { at: number; tale: number; tries: number } | null = null;
  private done = -1;
  private told = 0;

  constructor(private readonly f: CampusField) {}

  private event(a: Dream, x: number, y: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "dream", id: SUMIREKO_ID, skin: 0, x, y, a, ...more };
  }

  /** Asleep, and here. False if there is nobody to be near. */
  nod(clockSec: number, now: number, tale: number): boolean {
    const who = this.f.players().filter((p) => !this.f.rides(p.id));
    if (this.here || who.length === 0) return false;
    const s = Math.floor(now / 100), p = who[Math.floor(hash(s, 3) * who.length)]!;
    for (let i = 0; i < 40; i++) {
      // To one side, where there is room over her for a long sentence
      const side = hash(s, i + 4) < 0.5 ? -1 : 1, x = Math.round(p.x + side * (2 + hash(s, i + 70) * 2)), y = Math.round(p.y + 0.6 - hash(s, i + 130) * 2.4);
      if (![[0, 0], [1, 0], [-1, 0]].every(([dx, dy]) => this.f.open(x + dx!, y + dy!))) continue;
      this.here = { x, y, at: clockSec, since: now, tale, ended: 0 };
      this.f.tell(this.event(Dream.Here, x, y, { to: tale, at: clockSec }));
      return true;
    }
    return false;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Dream.Pinch && this.here && Math.hypot(w.x - this.here.x, w.y - this.here.y) <= PINCH_REACH) this.wake(Noise.Pinch, w.id, now);
  }

  /** Something loud, there. */
  noise(kind: Noise, x: number, y: number, id: number, now: number): void {
    const h = this.here;
    if (h && !h.ended && now - h.since > HUSH_SEC * 1000 && Math.hypot(x - h.x, y - h.y) <= EAR) this.wake(kind, id, now);
  }

  private wake(kind: Noise, id: number, now: number): void {
    const h = this.here!;
    this.f.tell(this.event(Dream.Gone, h.x, h.y, { to: kind, tx: id }));
    this.here = null;
    const tries = (this.again?.tries ?? 0) + 1;
    this.again = h.ended || tries >= TRIES ? null : { at: now + AGAIN_MS, tale: h.tale, tries };
  }

  tick(clockSec: number, now: number): void {
    const h = this.here;
    if (h) {
      const sec = (now - h.since) / 1000;
      if (!h.ended && sec >= TALE_SEC) {
        h.ended = now;
        this.f.tell(this.event(Dream.End, h.x, h.y, { to: h.tale }));
      } else if (h.ended && now - h.ended > FLOAT_SEC * 1000) this.wake(Noise.Bell, 0, now);
      else for (const p of this.f.near(h.x, h.y, 3)) if (this.f.rides(p.id)) return this.noise(Noise.Wheels, p.x, p.y, p.id, now);
      return;
    }
    if (this.again && now >= this.again.at) {
      const { tale } = this.again;
      if (this.nod(clockSec, now, tale)) this.again.at = Infinity;
      else this.again = null;
      return;
    }
    const day = campusDay(clockSec), minute = campusMinute(clockSec);
    naps(day).forEach((m, i) => {
      if (minute < m || minute > m + 25 || this.done >= day * 4 + i || this.here) return;
      this.again = null;
      if (!this.nod(clockSec, now, this.told % STORIES)) return;
      this.done = day * 4 + i;
      this.told++;
    });
  }

  greet(): ToyEvent[] {
    const h = this.here;
    return h && !h.ended ? [this.event(Dream.Here, h.x, h.y, { to: h.tale, at: h.at })] : [];
  }

  emptied(): void {
    this.here = this.again = null;
  }
}
