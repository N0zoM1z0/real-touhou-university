/**
 * The drum that would not stop (`bon.ts`, 盆踊り). A tower with a drum on it, and a ring of people round it. Every beat takes
 * the ring one step on, whoever is in it. The drummer sets the pace, up to a point. When the drummer has had enough, the
 * drum has not: it goes on by itself, a little quicker every time, and only somebody with no feeling for it at all can
 * make it lose its place.
 */
import type { Body, CampusField } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";
import { landing } from "./whip";

/** The middle of the tower, and where one can reach the skin of the drum. */
export const TOWER = { x: 0, y: -23.4 } as const;
export const DRUM = { x: 0, y: -25 } as const;
export const DRUM_REACH = 1.5;
export const RING_W = 3.9, RING_H = 2.5;
export const RING_REACH = 6;
export const PLACES = 20;
/** Slower than this is not a rhythm, faster is not a dance. In ms from one beat to the next. */
export const SLOW = 1500, FAST = 235;
/** After so many beats it has the hang of it. */
const LEARNT = 10;
const TIRED_MS = 1900;
const KEEN = 0.985;
/** So many wrong ones. */
export const LOST = 4;
const HOT = 12;
const FLING = 8;
const GUESTS = 7;
const REST_MS = 5000;

export const enum Bon {
  /** Asked for, at the drum: DON. Told: beat number `to`, by `id` (0: nobody). `at`: ms until the next one, if it keeps this up. */
  Beat = 1,
  /** Asked for: into the ring. Told: `id` has place `to`. */
  Join = 2,
  /** Asked for: out of it. Told: `id` is. */
  Part = 3,
  /** It goes on by itself. */
  Alive = 4,
  /** Somebody has hit it in the wrong place. That makes `to`. */
  Off = 5,
  /** It is over. `to`: 1 it has lost its place, 2 they are all in the air. `list`: who comes down where: id, x, y (64 added). */
  End = 6,
}

/** Where place `i` is, after so many beats. */
export function place(i: number, beats: number): { x: number; y: number } {
  const a = ((i + beats) / PLACES) * Math.PI * 2 - Math.PI / 2;
  return { x: TOWER.x + Math.cos(a) * RING_W, y: TOWER.y + Math.sin(a) * RING_H };
}

export class Yagura {
  readonly ring = new Map<number, number>();
  beats = 0;
  private lastAt = 0;
  /** What it has got used to. */
  gap = 0;
  alive = false;
  private wrong = 0;
  private hot = 0;
  private readyAt = 0;
  private drummer = 0;
  private pressed = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  get busy(): boolean {
    return this.beats > 0;
  }

  private ev(a: Bon, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "bon", id, skin: this.f.at(id)?.skinIdx ?? 0, x: DRUM.x, y: DRUM.y, a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Bon.Part) return this.part(w.id);
    if (msg.a === Bon.Join) {
      if (this.busy && !this.ring.has(w.id) && !this.f.rides(w.id) && Math.hypot(w.x - TOWER.x, w.y - TOWER.y) <= RING_REACH) this.join(w);
      return;
    }
    if (msg.a !== Bon.Beat || now < this.readyAt || this.ring.has(w.id) || Math.hypot(w.x - DRUM.x, w.y - DRUM.y) > DRUM_REACH || now - (this.pressed.get(w.id) ?? 0) < 90) return;
    this.pressed.set(w.id, now);
    if (this.alive) return this.against(w, now);
    const gap = now - this.lastAt;
    if (this.beats && gap < SLOW) this.gap = this.gap ? this.gap * 0.7 + gap * 0.3 : gap;
    this.drummer = w.id;
    this.beat(w.id, now);
    if (this.beats === 4) this.invite();
  }

  /** Those who were walking by. */
  private invite(): void {
    for (const r of this.f.free().filter((r) => !this.f.posted(r.id) && Math.hypot(r.x - TOWER.x, r.y - TOWER.y) < 14).slice(0, GUESTS)) if (this.f.lift(r.id)) this.join(r);
  }

  private join(b: Body): void {
    const free = Array.from({ length: PLACES }, (_, i) => i).filter((i) => ![...this.ring.values()].includes(i));
    const best = free.sort((p, q) => Math.hypot(place(p, this.beats).x - b.x, place(p, this.beats).y - b.y) - Math.hypot(place(q, this.beats).x - b.x, place(q, this.beats).y - b.y))[0];
    if (best === undefined) return;
    this.ring.set(b.id, best);
    this.f.tell(this.ev(Bon.Join, b.id, { to: best }));
  }

  private beat(id: number, now: number): void {
    this.beats++;
    this.lastAt = now;
    this.f.tell(this.ev(Bon.Beat, id, { to: this.beats, at: Math.round(this.gap || 600) }));
    this.hot = this.gap && this.gap < FAST ? this.hot + 1 : 0;
    if (this.hot >= HOT) this.end(2, now);
  }

  /** Hit it where it does not expect it. Where it does, it is delighted. */
  private against(w: Body, now: number): void {
    const u = (now - this.lastAt) / this.gap;
    if (u > 0.27 && u < 0.73) {
      this.wrong++;
      this.gap *= 1.12;
      this.f.tell(this.ev(Bon.Off, w.id, { to: this.wrong }));
      if (this.wrong >= LOST) this.end(1, now);
    } else {
      this.wrong = Math.max(0, this.wrong - 1);
      this.gap *= 0.95;
      this.f.tell(this.ev(Bon.Off, w.id, { to: this.wrong, tx: 1 }));
    }
  }

  private part(id: number): void {
    if (!this.ring.delete(id)) return;
    this.f.tell(this.ev(Bon.Part, id));
  }

  private end(how: number, now: number): void {
    const list: number[] = [], real = new Set(this.f.players().map((p) => p.id));
    for (const [id, i] of this.ring) {
      const p = place(i, this.beats), d = Math.hypot(p.x - TOWER.x, p.y - TOWER.y) || 1, to = how === 2 ? landing(p.x, p.y, (p.x - TOWER.x) / d, (p.y - TOWER.y) / d, FLING, (x, y) => this.f.open(x, y)) : null;
      const at = to ?? this.ground(p);
      list.push(id, at.x + 64, at.y + 64);
      if (real.has(id)) continue;
      this.f.carry(id, at.x, at.y);
      this.f.drop(id);
    }
    this.f.tell(this.ev(Bon.End, 0, { to: how, list }));
    this.ring.clear();
    this.beats = this.gap = this.wrong = this.hot = 0;
    this.alive = false;
    this.readyAt = now + REST_MS;
  }

  /** Somewhere to stand, near there. */
  private ground(p: { x: number; y: number }): { x: number; y: number } {
    for (let r = 0; r < 5; r++) for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
      const x = Math.round(p.x) + dx, y = Math.round(p.y) + dy;
      if (this.f.open(x, y)) return { x, y };
    }
    return { x: 0, y: -20 };
  }

  tick(now: number): void {
    if (!this.busy) return;
    if (this.alive) {
      while (this.alive && now - this.lastAt >= this.gap) {
        this.gap *= KEEN;
        this.beat(0, Math.max(this.lastAt + this.gap, now - this.gap));
      }
      return;
    }
    if (now - this.lastAt < TIRED_MS) return;
    // Nobody has told it to stop
    if (this.beats >= LEARNT && this.gap) {
      this.alive = true;
      this.lastAt = now;
      this.f.tell(this.ev(Bon.Alive, this.drummer));
    } else this.end(0, now);
  }

  greet(): ToyEvent[] {
    if (!this.busy) return [];
    return [this.ev(Bon.Beat, 0, { to: this.beats, at: Math.round(this.gap || 600) }), ...(this.alive ? [this.ev(Bon.Alive, 0)] : []), ...[...this.ring].map(([id, i]) => this.ev(Bon.Join, id, { to: i }))];
  }

  left(id: number): void {
    this.part(id);
    this.pressed.delete(id);
  }

  emptied(): void {
    for (const id of this.ring.keys()) this.f.drop(id);
    this.ring.clear();
    this.beats = this.gap = 0;
    this.alive = false;
  }
}
