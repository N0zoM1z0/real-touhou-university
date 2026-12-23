/**
 * The instant nobody had (`instant.ts`). Kaguya lends one, once a night. For whoever has it everybody stands still, and
 * can be picked up, put down and left nose to nose. For everybody else it was no time at all: they were walking, and
 * now they are here. So nobody is ever held: only the end of it is told, and each browser moves its own player.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const INSTANT_SEC = 22;
/** This many people can be somewhere else afterwards, */
export const MOVES = 6;
/** and not further away than this. */
export const INSTANT_REACH = 15;
/** How long they need to find out what has happened to them. */
export const PUZZLED_MS = 5200;
const HOME_MS = 45_000;

export const enum Instant {
  /** Asked for: now. Told: somebody is having one (for whoever looks closely, a flicker). */
  Begin = 1,
  /** Asked for: `to` goes to `tx`, `ty`. */
  Move = 2,
  /** Asked for: that is all. Told: it is over for `id`. */
  End = 3,
  /** Told: `id` is at `tx`, `ty` now, and always was. `to` counts them, from 0. */
  Moved = 4,
  /** Told to whoever asked: not again tonight. */
  Spent = 5,
}

const FROM = 18 * 60;
const UNTIL = 5 * 60;

/** The number of the night, or null by day. */
export function nightNumber(clockSec: number): number | null {
  const m = campusMinute(clockSec);
  return m >= FROM ? campusDay(clockSec) : m < UNTIL ? campusDay(clockSec) - 1 : null;
}

interface Having {
  until: number;
  readonly moves: Map<number, { x: number; y: number }>;
}

export class Instants {
  /** Who has had theirs, on the night of `night`. */
  private readonly spent = new Set<number>();
  private night = -1;
  private readonly having = new Map<number, Having>();
  /** Residents who are still working it out. */
  private readonly puzzled = new Map<number, number>();
  /** And those who have a post to go back to, on foot, by `until`. */
  private readonly posts = new Map<number, { x: number; y: number; until: number }>();

  constructor(private readonly f: CampusField) {}

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    const h = this.having.get(w.id);
    if (msg.a === Instant.Begin) {
      const night = nightNumber(clockSec);
      if (h || night === null) return;
      if (night !== this.night) this.spent.clear();
      this.night = night;
      if (this.spent.has(w.id)) return this.f.tell(this.ev(w, Instant.Spent));
      this.spent.add(w.id);
      this.having.set(w.id, { until: now + (INSTANT_SEC + 3) * 1000, moves: new Map() });
      this.f.tell(this.ev(w, Instant.Begin));
    } else if (h && msg.a === Instant.Move) this.move(w, h, msg);
    else if (h && msg.a === Instant.End) this.end(w, h, now);
  }

  private ev(w: Body, a: Instant, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "still", id: w.id, skin: w.skinIdx, x: w.x, y: w.y, a, ...more };
  }

  private move(w: Body, h: Having, msg: ToyAsk): void {
    const { to, tx, ty } = msg;
    if (typeof to !== "number" || typeof tx !== "number" || typeof ty !== "number" || !Number.isInteger(tx) || !Number.isInteger(ty) || to === w.id) return;
    if (!h.moves.has(to) && h.moves.size >= MOVES) return;
    const b = this.f.at(to);
    if (!b || !this.f.open(tx, ty) || Math.hypot(tx - w.x, ty - w.y) > INSTANT_REACH || Math.hypot(b.x - w.x, b.y - w.y) > INSTANT_REACH * 2) return;
    // Last, if they are moved twice: whoever is put on somebody's shoulders comes after the shoulders
    h.moves.delete(to);
    h.moves.set(to, { x: tx, y: ty });
  }

  private end(w: Body, h: Having, now: number): void {
    this.having.delete(w.id);
    let n = 0;
    const players = new Set(this.f.players().map((p) => p.id));
    for (const [id, p] of h.moves) {
      const b = this.f.at(id);
      // In the middle of something, so they were never going to be moved
      if (!b || this.f.rides(id) || this.puzzled.has(id)) continue;
      if (!players.has(id)) {
        const post = this.posts.get(id) ?? (this.f.posted(id) ? { x: b.x, y: b.y } : null);
        if (this.posts.has(id)) this.f.dismiss(id);
        if (!this.f.lift(id, true)) continue;
        this.f.carry(id, p.x, p.y);
        if (post) this.posts.set(id, { x: post.x, y: post.y, until: now + PUZZLED_MS + HOME_MS });
        this.puzzled.set(id, now + PUZZLED_MS);
      }
      this.f.tell(this.ev(b, Instant.Moved, { tx: p.x, ty: p.y, to: n++ }));
    }
    this.f.tell(this.ev(w, Instant.End, { to: n }));
  }

  tick(now: number): void {
    for (const [id, h] of this.having) {
      const w = this.f.at(id);
      if (!w) this.having.delete(id);
      else if (now > h.until) this.end(w, h, now);
    }
    for (const [id, until] of this.puzzled) if (now > until) {
      this.puzzled.delete(id);
      this.f.drop(id);
    }
    for (const [id, p] of this.posts) {
      if (this.puzzled.has(id)) continue;
      const b = this.f.at(id);
      const d = b ? Math.hypot(b.x - p.x, b.y - p.y) : 0;
      if (b && d > 0.02 && now < p.until) this.f.coax(id, p.x, p.y, 3);
      else {
        this.posts.delete(id);
        this.f.dismiss(id);
        if (b && d > 0.02) this.f.place(id, p.x, p.y);
      }
    }
  }

  left(id: number): void {
    this.having.delete(id);
  }
}
