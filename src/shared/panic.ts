/**
 * Yukari has overslept (`panic.ts`). Once a campus day, in the morning, the whole campus stops in the middle of a step,
 * and has to be started again by hand: first the ground, then gravity, then the sun, and then Reimu, who does not start
 * without tea. Each needs the one before it. Whatever nobody sees to, Ran does in the end, sighing.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const YUKARI_ID = -45;

export enum Panic {
  /** Asked for by whoever has a way of asking. Told: everything stopped at `at`, round x, y. */
  Stop = 1,
  /** Part `to` is at x, y. */
  Here = 2,
  /** Asked for: a hand with part `to`. Told: `tx` of it is done. */
  Work = 3,
  /** Part `to` runs. `id` did it, or nobody. */
  Up = 4,
  /** `id` has tried part `to` too soon. */
  Early = 5,
  /** `id` has a cup of tea, until it is cold (`to` milliseconds). */
  Cup = 6,
  /** She is up. All of it goes on. `to`: how many of the four somebody started by hand. */
  Over = 7,
}

export enum Part {
  Ground = 0,
  Gravity = 1,
  Sun = 2,
  Reimu = 3,
  /** Not a part of Gensokyo as such, but see Reimu. */
  Kettle = 4,
}

export const NAMES = ["ground", "gravity", "sun", "reimu"] as const;
export const NEEDED = [9, 8, 5, 1] as const;
export const REACH = 1.9;
/** The message has to be read first. */
export const READ_SEC = 5;
/** So long does she watch before she does it herself. */
export const PATIENCE_SEC = 50;
export const CUP_MS = 24_000;
/** The cord goes back in by itself, and not at once. Too late, and the thing has gone cold. */
export const CORD_MS: readonly [number, number] = [620, 1700];
const HAND_MS = 200;
const EARLY_MS = 4200;
const LATE_MIN = 80;
const CLEAR = 3.6;

/** The minute at which somebody ought to have woken her. */
export const stopsAt = (day: number): number => 452 + Math.floor(hash(day, 91) * 50);

interface Spot {
  x: number;
  y: number;
}

export class Oversleeping {
  private since = 0;
  private at = 0;
  private parts: Spot[] = [];
  /** So many run. */
  running = 0;
  private done = 0;
  private by = 0;
  private touched = 0;
  private cordAt = -Infinity;
  private day = -1;
  private retryAt = 0;
  private readonly held = new Set<number>();
  private readonly cups = new Map<number, number>();
  private readonly early = new Map<number, number>();
  private readonly hands = new Map<number, number>();

  /** `quiet`: nothing else is wrong with the ground just now. `sleeps`: it is a morning on which she might. */
  constructor(private readonly f: CampusField, private readonly quiet: () => boolean, private readonly sleeps: () => boolean = () => true) {}

  get busy(): boolean {
    return this.parts.length > 0;
  }

  private tell(a: Panic, id: number, skin: number, at: Spot, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "panic", id, skin, x: tenth(at.x), y: tenth(at.y), a, ...more });
  }

  /** Room for five things round `p`, none in the way of another. */
  private lay(p: Spot, seed: number): Spot[] {
    const out: Spot[] = [];
    for (let i = 0; i < 260 && out.length < 5; i++) {
      const a = hash(seed, i) * Math.PI * 2, r = 3.5 + hash(seed, i + 300) * (6 + i / 40);
      const x = Math.round(p.x + Math.cos(a) * r), y = Math.round(p.y + Math.sin(a) * r);
      if (out.some((o) => Math.hypot(o.x - x, o.y - y) < CLEAR)) continue;
      // And no roof in front of it
      if ([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0, -2], [0, -3], [0, -4]].every(([dx, dy]) => this.f.open(x + dx!, y + dy!))) out.push({ x, y });
    }
    return out;
  }

  stop(clockSec: number, now: number, by: Body | null = null): boolean {
    const who = this.f.players();
    if (this.busy || who.length === 0 || now < this.retryAt || !this.quiet()) return false;
    const seed = Math.floor(now / 100), p = by ?? who[Math.floor(hash(seed, 1) * who.length)]!;
    const parts = this.lay(p, seed);
    if (parts.length < 5) {
      this.retryAt = now + 1500;
      return false;
    }
    this.parts = parts;
    this.at = clockSec;
    this.since = this.touched = now;
    this.running = this.done = this.by = 0;
    this.day = campusDay(clockSec);
    this.tell(Panic.Stop, YUKARI_ID, 0, p, { at: clockSec });
    parts.forEach((s, i) => this.tell(Panic.Here, YUKARI_ID, 0, s, { to: i }));
    for (const r of this.f.free()) if (this.f.lift(r.id)) this.held.add(r.id);
    const reimu = this.f.find("reimu");
    if (reimu && (this.held.has(reimu.id) || this.f.lift(reimu.id, true))) {
      this.held.add(reimu.id);
      this.f.carry(reimu.id, parts[Part.Reimu]!.x, parts[Part.Reimu]!.y);
    }
    return true;
  }

  private start(id: number, skin: number, now: number): void {
    const part = this.running++;
    this.done = 0;
    this.touched = now;
    this.cordAt = -Infinity;
    if (id) this.by++;
    this.tell(Panic.Up, id, skin, this.parts[part]!, { to: part });
    if (this.running < NEEDED.length) return;
    this.tell(Panic.Over, id, skin, this.parts[Part.Reimu]!, { to: this.by });
    this.clear();
  }

  private clear(): void {
    this.parts = [];
    this.running = this.done = 0;
    for (const id of this.held) if (this.f.at(id)) this.f.drop(id);
    this.held.clear();
    for (const m of [this.cups, this.early, this.hands]) m.clear();
  }

  private soon(w: Body, part: Part, now: number): void {
    if (now - (this.early.get(part) ?? -Infinity) < EARLY_MS) return;
    this.early.set(part, now);
    this.tell(Panic.Early, w.id, w.skinIdx, this.parts[part]!, { to: part });
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Panic.Stop) {
      if (this.day !== campusDay(clockSec) && this.f.players().some((p) => p.id === w.id)) this.stop(clockSec, now, w);
      return;
    }
    const part = Number(msg.to), at = this.parts[part];
    if (msg.a !== Panic.Work || !at || now - this.since < READ_SEC * 1000 || Math.hypot(w.x - at.x, w.y - at.y) > REACH + 0.6) return;
    if (now - (this.hands.get(w.id) ?? -Infinity) < HAND_MS) return;
    this.hands.set(w.id, now);
    if (part === Part.Kettle) {
      // There is nothing to boil it with
      if (this.running <= Part.Sun) return this.soon(w, part, now);
      this.cups.set(w.id, now + CUP_MS);
      this.touched = now;
      return this.tell(Panic.Cup, w.id, w.skinIdx, w, { to: CUP_MS });
    }
    if (part < this.running) return;
    if (part > this.running || (part === Part.Reimu && !(now < (this.cups.get(w.id) ?? 0)))) return this.soon(w, part, now);
    if (part === Part.Sun) {
      const gap = now - this.cordAt;
      this.cordAt = now;
      // Flooded, or cold again
      if (gap < CORD_MS[0]) this.done = Math.max(0, this.done - 1);
      else this.done = gap > CORD_MS[1] ? 1 : this.done + 1;
    } else this.done++;
    this.touched = now;
    this.tell(Panic.Work, w.id, w.skinIdx, at, { to: part, tx: this.done });
    if (this.done >= NEEDED[part]!) this.start(w.id, w.skinIdx, now);
  }

  tick(clockSec: number, now: number): void {
    if (this.busy) {
      if (now - this.touched > (PATIENCE_SEC + (this.running ? 0 : READ_SEC)) * 1000) this.start(0, 0, now);
      return;
    }
    const day = campusDay(clockSec), late = campusMinute(clockSec) - stopsAt(day);
    // Not on the first morning, before anybody knows what it looks like when it runs
    if (day > 0 && this.day !== day && this.sleeps() && late >= 0 && late < LATE_MIN) this.stop(clockSec, now);
  }

  greet(): ToyEvent[] {
    if (!this.busy) return [];
    const ev = (a: Panic, at: Spot, more: Partial<ToyEvent>): ToyEvent => ({ k: "panic", id: YUKARI_ID, skin: 0, x: at.x, y: at.y, a, ...more });
    return [
      ev(Panic.Stop, this.parts[0]!, { at: this.at }),
      ...this.parts.map((s, i) => ev(Panic.Here, s, { to: i })),
      ...this.parts.slice(0, this.running).map((s, i) => ev(Panic.Up, s, { to: i })),
      ...(this.done ? [ev(Panic.Work, this.parts[this.running]!, { to: this.running, tx: this.done })] : []),
    ];
  }

  emptied(): void {
    if (this.busy) this.clear();
  }

  left(id: number): void {
    this.cups.delete(id);
    this.hands.delete(id);
  }
}
