/**
 * The narrator (`tale.ts`, 地の文). There is a novel at Suzunaan in which everything has been written down already. While it
 * is open, whatever somebody does is told over their head as they do it, and whatever it says next happens. A friend can
 * read it to them, and choose. Otherwise Kosuzu does. Sentences are numbers into a list (`client/tale_lines.ts`), so
 * nobody can put words into anybody's mouth.
 */
import { type Body, type CampusField, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

/** In the shop, on the little table. */
export const NOVELS = { x: 6, y: 6 } as const;
export const NOVELS_REACH = 1.7;
export const TALE_SEC = 80;
/** As long as one may keep it without opening it. It is due back. */
export const LOAN_MS = 600_000;
export const READ_REACH = 4;
/** The reader has to be able to see what they are talking about. */
const IN_SIGHT = 16;
/** So many sentences there are, and so many of them that come true. */
export const SENTENCES = 72;
const SAY_MS = 900;
const TWIST_MS = 3200;

export const enum Twist {
  Basin = 0,
  Wind = 1,
  Rain = 2,
  Backwards = 3,
  Love = 4,
  Later = 5,
  Slowly = 6,
  Haste = 7,
  Audience = 8,
  Slip = 9,
  Dream = 10,
  Followed = 11,
  Duck = 12,
  Sunlight = 13,
}
export const TWISTS = 14;

export const enum Tale {
  /** Asked, in the shop. Told to one: it is yours, for now. */
  Borrow = 1,
  /** Asked: read about `to`. Told: `id` is who it is about, `to` is who reads (0: Kosuzu), for `at` more seconds. */
  Open = 2,
  /** Asked and told: sentence `to` about `id`. `tx`: the look of somebody else who is in it. */
  Say = 3,
  /** Asked, by whoever reads, and told: it happens to `id`, and is number `to`. `tx`, `ty`: which way. */
  Twist = 4,
  /** Asked: that is enough. Told: `id` is on their own again. `to` 1: it was read to the end. */
  Shut = 5,
}

interface Story {
  readonly id: number;
  readonly skin: number;
  /** 0: Kosuzu. */
  readonly reader: number;
  readonly from: { x: number; y: number };
  until: number;
  saidAt: number;
  twistAt: number;
}

export class Library {
  readonly out = new Map<number, number>();
  readonly tales = new Map<number, Story>();

  constructor(private readonly f: CampusField) {}

  /** In the shop. */
  borrow(w: Body, now: number): void {
    if (Math.hypot(w.x - NOVELS.x, w.y - NOVELS.y) > NOVELS_REACH + 0.4 || this.out.has(w.id)) return;
    this.out.set(w.id, now + LOAN_MS);
    this.f.whisper(w.id, { k: "tale", id: w.id, skin: w.skinIdx, x: tenth(w.x), y: tenth(w.y), a: Tale.Borrow });
  }

  private ev(t: Story, a: Tale, more: Partial<ToyEvent> = {}): ToyEvent {
    const b = this.f.at(t.id) ?? t.from;
    return { k: "tale", id: t.id, skin: t.skin, x: tenth(b.x), y: tenth(b.y), a, ...more };
  }

  private readBy(id: number): Story | undefined {
    for (const t of this.tales.values()) if ((t.reader || t.id) === id) return t;
    return undefined;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const to = (msg.to ?? 0) | 0;
    if (msg.a === Tale.Open) return this.open(w, to || w.id, now);
    if (msg.a === Tale.Shut) {
      const t = this.tales.get(w.id) ?? this.readBy(w.id);
      if (t) this.shut(t, 0);
      return;
    }
    // What somebody does is told by their own browser. What happens to them is up to whoever reads
    const t = msg.a === Tale.Say ? this.tales.get(w.id) ?? this.readBy(w.id) : this.readBy(w.id);
    if (!t) return;
    const way = (n: number | undefined): number => (Number.isFinite(n) ? Math.max(-1, Math.min(1, n!)) : 0);
    if (msg.a === Tale.Say && to >= 0 && to < SENTENCES && now - t.saidAt >= SAY_MS) {
      t.saidAt = now;
      const who = Number.isFinite(msg.tx) ? Math.max(0, Math.min(255, Math.floor(msg.tx!))) : undefined;
      this.f.tell(this.ev(t, Tale.Say, { to, ...(who === undefined ? {} : { tx: who }) }));
    } else if (msg.a === Tale.Twist && to >= 0 && to < TWISTS && now - t.twistAt >= TWIST_MS) {
      t.twistAt = now;
      this.f.tell(this.ev(t, Tale.Twist, { to, tx: tenth(way(msg.tx)), ty: tenth(way(msg.ty)) }));
    }
  }

  private open(w: Body, about: number, now: number): void {
    if (!this.out.has(w.id) || this.tales.has(about) || this.readBy(w.id)) return;
    const b = this.f.at(about);
    if (!b || this.f.rides(about) || Math.hypot(b.x - w.x, b.y - w.y) > READ_REACH + 0.5) return;
    if (about !== w.id && !this.f.players().some((p) => p.id === about)) return;
    this.out.delete(w.id);
    const t: Story = { id: about, skin: b.skinIdx, reader: about === w.id ? 0 : w.id, from: { x: b.x, y: b.y }, until: now + TALE_SEC * 1000, saidAt: 0, twistAt: 0 };
    this.tales.set(about, t);
    this.f.tell(this.opened(t, now));
  }

  private opened(t: Story, now: number): ToyEvent {
    return this.ev(t, Tale.Open, { to: t.reader, at: Math.max(1, Math.ceil((t.until - now) / 1000)) });
  }

  private shut(t: Story, how: number): void {
    this.tales.delete(t.id);
    this.f.tell(this.ev(t, Tale.Shut, { to: how }));
  }

  tick(now: number): void {
    for (const [id, until] of this.out) if (now > until) this.out.delete(id);
    for (const t of [...this.tales.values()]) {
      const b = this.f.at(t.id), r = t.reader ? this.f.at(t.reader) : b;
      if (now > t.until) this.shut(t, 1);
      else if (!b || !r || Math.hypot(b.x - r.x, b.y - r.y) > IN_SIGHT * 2) this.shut(t, 0);
    }
  }

  greet(now: number): ToyEvent[] {
    return [...this.tales.values()].map((t) => this.opened(t, now));
  }

  left(id: number): void {
    this.out.delete(id);
    const t = this.tales.get(id) ?? this.readBy(id);
    if (t) this.shut(t, 0);
  }

  emptied(): void {
    this.out.clear();
    this.tales.clear();
  }
}
