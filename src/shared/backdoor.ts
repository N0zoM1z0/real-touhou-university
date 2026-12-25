/**
 * A door in somebody's back (`backdoor.ts`), and Okina has put it there. Everybody can see it but whoever has it, and
 * people come out of it. One may go in as well, and be carried about, and come out wherever they have got to by then.
 * It cannot be taken off while somebody is inside. When it can, it has to go on somebody else.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export enum Back {
  /** Told: it is on the back of `id` now. `to` put it there, or 0 for Okina. */
  On = 1,
  /** Asked for and told: `id` goes in by the back of `to`. */
  In = 2,
  /** Asked for: let me out. Told: `id` comes out of `to`, at x, y. */
  Out = 3,
  /** Told: `id` has pulled at it, and somebody inside said "occupied". */
  Busy = 4,
  /** Asked for and told: `id` has it in their hands, and `to` has their back to themselves. */
  Off = 5,
  /** Asked for: on to `to` with it. */
  Put = 6,
  /** There is no door any more. `to` had it. */
  Gone = 7,
}

export const DOOR_REACH = 1.8;
export const DOOR_SEC = 100;
/** Nobody stays in there for longer than this. */
export const INSIDE_SEC = 20;
export const HANDS_SEC = 30;
export const ROOMS = 4;
const GUESTS = 7;
const FAR = 24;
const LATE_MIN = 45;
const PULL_MS = 500;

/** Three times a day she feels like it. */
export const itches = (day: number): number[] => [585, 845, 1050].map((m, i) => m + Math.floor(hash(day, 121 + i) * 70));

interface Spot {
  x: number;
  y: number;
}

export class Backdoor {
  private on: { id: number; skin: number; real: boolean; x: number; y: number } | null = null;
  private hands: { id: number; until: number } | null = null;
  private until = 0;
  private next = 0;
  private guests = 0;
  private turn = 0;
  readonly inside = new Map<number, { until: number; real: boolean; skin: number }>();
  private readonly pulled = new Map<number, number>();
  private done = "";

  constructor(private readonly f: CampusField) {}

  /** Who has it in their back. */
  get wearer(): number {
    return this.on?.id ?? 0;
  }

  private tell(a: Back, id: number, skin: number, at: Spot, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "back", id, skin, x: tenth(at.x), y: tenth(at.y), a, ...more });
  }

  private put(w: Body, by: number, now: number): void {
    this.on = { id: w.id, skin: w.skinIdx, real: this.f.players().some((p) => p.id === w.id), x: w.x, y: w.y };
    this.hands = null;
    this.until = now + DOOR_SEC * 1000;
    this.next = now + 5000;
    this.guests = 0;
    this.tell(Back.On, w.id, w.skinIdx, w, { to: by });
  }

  /** On somebody who is walking about, or on somebody whom they can see. */
  itch(now: number): boolean {
    if (this.on || this.hands) return false;
    const seed = Math.floor(now / 100), who = this.f.players().filter((p) => !this.f.rides(p.id));
    if (who.length === 0) return false;
    const p = who[Math.floor(hash(seed, 1) * who.length)]!;
    const by = this.f.free().filter((r) => !this.f.posted(r.id) && Math.hypot(r.x - p.x, r.y - p.y) < 12);
    this.put(hash(seed, 2) < 0.45 && by.length > 0 ? by[Math.floor(hash(seed, 3) * by.length)]! : p, 0, now);
    return true;
  }

  /** Beside them, on whichever side there is room. */
  private beside(seed: number): Spot {
    const { x, y } = this.on!, from = Math.floor(hash(seed, 5) * 4);
    for (let i = 0; i < 8; i++) {
      const [dx, dy] = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]][i < 4 ? (i + from) % 4 : i]!;
      const p = { x: Math.round(x) + dx!, y: Math.round(y) + dy! };
      if (this.f.open(p.x, p.y)) return p;
    }
    return { x: Math.round(x), y: Math.round(y) };
  }

  private out(id: number, now: number): void {
    const g = this.inside.get(id);
    if (!g || !this.on) return;
    this.inside.delete(id);
    const at = this.beside(Math.floor(now) + id);
    if (!g.real && this.f.at(id)) {
      this.f.carry(id, at.x, at.y);
      this.f.drop(id);
    }
    this.tell(Back.Out, id, g.skin, at, { to: this.on.id });
  }

  private close(now: number): void {
    for (const id of [...this.inside.keys()]) this.out(id, now);
    const had = this.on?.id ?? this.hands?.id ?? 0;
    this.tell(Back.Gone, had, 0, this.on ?? { x: 0, y: 0 }, { to: had });
    this.on = this.hands = null;
  }

  /** Somebody who was somewhere else altogether, or somebody who was just passing. */
  private guest(now: number): void {
    const on = this.on!, seed = Math.floor(now / 50) + this.turn++, others = this.f.free().filter((r) => r.id !== on.id && !this.f.posted(r.id));
    if (hash(seed, 7) < 0.4 && this.inside.size < ROOMS) {
      const r = others.find((q) => Math.hypot(q.x - on.x, q.y - on.y) < 5);
      if (r && this.f.lift(r.id)) {
        this.inside.set(r.id, { until: now + (6 + hash(seed, 8) * 7) * 1000, real: false, skin: r.skinIdx });
        this.guests++;
        return this.tell(Back.In, r.id, r.skinIdx, r, { to: on.id });
      }
    }
    const players = this.f.players(), far = others.filter((r) => players.every((p) => Math.hypot(p.x - r.x, p.y - r.y) > FAR));
    const r = far[Math.floor(hash(seed, 9) * far.length)];
    if (!r) return;
    const at = this.beside(seed);
    this.f.place(r.id, at.x, at.y);
    this.guests++;
    this.tell(Back.Out, r.id, r.skinIdx, at, { to: on.id });
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const { on, hands } = this, to = Number(msg.to);
    if (msg.a === Back.Out) return this.out(w.id, now);
    if (this.inside.has(w.id)) return;
    if (msg.a === Back.In) {
      if (!on || w.id === on.id || this.inside.size >= ROOMS || this.f.rides(w.id) || Math.hypot(w.x - on.x, w.y - on.y) > DOOR_REACH + 0.6) return;
      this.inside.set(w.id, { until: now + INSIDE_SEC * 1000, real: true, skin: w.skinIdx });
      this.tell(Back.In, w.id, w.skinIdx, w, { to: on.id });
    } else if (msg.a === Back.Off) {
      // Not wanted after all
      if (hands?.id === w.id) return this.close(now);
      if (!on || w.id === on.id || Math.hypot(w.x - on.x, w.y - on.y) > DOOR_REACH + 0.6 || now - (this.pulled.get(w.id) ?? -Infinity) < PULL_MS) return;
      this.pulled.set(w.id, now);
      if (this.inside.size > 0) return this.tell(Back.Busy, w.id, w.skinIdx, on, { to: on.id });
      this.tell(Back.Off, w.id, w.skinIdx, w, { to: on.id });
      this.on = null;
      this.hands = { id: w.id, until: now + HANDS_SEC * 1000 };
    } else if (msg.a === Back.Put && hands?.id === w.id && to !== w.id) {
      const b = [...this.f.free(), ...this.f.players()].find((q) => q.id === to);
      if (b && Math.hypot(b.x - w.x, b.y - w.y) <= DOOR_REACH + 0.6 && !this.f.rides(to)) this.put(b, w.id, now);
    }
  }

  tick(clockSec: number, now: number): void {
    const { on } = this;
    if (this.hands && (now > this.hands.until || !this.f.at(this.hands.id))) return this.close(now);
    if (!on) {
      const day = campusDay(clockSec), m = campusMinute(clockSec), i = itches(day).findIndex((t) => m >= t && m < t + LATE_MIN), key = `${day}:${i}`;
      if (i >= 0 && !this.hands && this.done !== key && this.itch(now)) this.done = key;
      return;
    }
    const b = this.f.at(on.id);
    if (!b) return this.close(now);
    on.x = b.x;
    on.y = b.y;
    for (const [id, g] of [...this.inside]) if (now > g.until) this.out(id, now);
    if (now > this.until) {
      if (this.inside.size === 0) this.close(now);
    } else if (now > this.next && this.guests < GUESTS) {
      this.next = now + 8000 + hash(Math.floor(now), 11) * 6000;
      this.guest(now);
    }
  }

  greet(): ToyEvent[] {
    const { on, hands } = this;
    if (hands) return [{ k: "back", id: hands.id, skin: 0, x: 0, y: 0, a: Back.Off, to: 0 }];
    if (!on) return [];
    return [
      { k: "back", id: on.id, skin: on.skin, x: tenth(on.x), y: tenth(on.y), a: Back.On, to: 0 },
      ...[...this.inside].map(([id, g]): ToyEvent => ({ k: "back", id, skin: g.skin, x: tenth(on.x), y: tenth(on.y), a: Back.In, to: on.id })),
    ];
  }

  emptied(): void {
    for (const [id, g] of this.inside) if (!g.real && this.f.at(id)) this.f.drop(id);
    this.inside.clear();
    this.pulled.clear();
    this.on = this.hands = null;
  }

  left(id: number, now: number): void {
    this.pulled.delete(id);
    if (this.inside.has(id)) this.out(id, now);
    if (this.on?.id === id || this.hands?.id === id) this.close(now);
  }
}
