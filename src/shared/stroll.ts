/**
 * Yuuka goes for a walk (`stroll.ts`). There is a flower bed in the Garden of the Sun, and whoever steps on it has a petal
 * on their shoe. She comes to see whose shoe it is: in a straight line, through whatever there is, and never faster than
 * this. The petal can be given away. When she gets there, whoever has it is planted, unless they stood still and looked at
 * her, which nobody does.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import type { OnLoan } from "./onloan";
import { Dir } from "./protocol";
import type { ToyAsk, ToyEvent } from "./toys";

/** What may not be stepped on, five by two. */
export const BED: ReadonlyArray<{ readonly x: number; readonly y: number }> = Array.from({ length: 10 }, (_, i) => ({ x: 28 + (i % 5), y: -3 - Math.floor(i / 5) }));
export const SIGN = { x: 27, y: -3 } as const;
/** Tiles a second. People walk at more than four. */
export const PACE = 1.6;
export const PASS_REACH = 1.7;
export const WATER_REACH = 2;
/** So much water, and one is up. */
export const NEEDS = 4;
const HERE = 0.95;
/** One has to have stood still for this long before she arrives. */
const STILL_MS = 1100;
/** A petal that has just been given cannot be given straight back. */
const BACK_MS = 4000;
const CAN_MS = 4600;
const REGROW_MS = 45_000;
/** She waits at a door for this long, and goes after one person for this long. */
const DOOR_MS = 25_000;
const LONG_MS = 170_000;
const LOOK_MS = 3600;
const TOLD_MS = 300;
const MOST = 8;

export const enum Stroll {
  /** `id` has stepped on flower `to`. The bed looks like `tx` now, a bit for each. */
  Trod = 1,
  /** She is at x, y, going `tx`, `ty`, on her way to `to`. `at` is how long she has been standing at a door, or 0. */
  Walk = 2,
  /** Asked for: give the petal to `to`. Told: `id` has given it to `to`. */
  Pass = 3,
  /** `to` is in the ground at x, y, up to the neck, and has had `tx` cans of water. */
  Plant = 4,
  /** Asked for: water `to`. Told: `id` did (or she did, if it is her). */
  Water = 5,
  /** `to` is out again. Asked for: let me out. */
  Up = 6,
  /** `to` did not run. */
  Spared = 7,
  /** She goes home. */
  Home = 8,
  /** The bed looks like `tx` again. */
  Bed = 9,
}

interface Guilty {
  readonly id: number;
  flowers: number;
  from: number;
  since: number;
}

interface Planted {
  readonly skin: number;
  readonly x: number;
  readonly y: number;
  readonly resident: boolean;
  water: number;
  canAt: number;
}

const LOOKS: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };

export class Yuuka {
  x = 0;
  y = 0;
  /** In the order she will see to them. */
  readonly guilty: Guilty[] = [];
  readonly planted = new Map<number, Planted>();
  /** Which flowers are down, and since when. */
  private readonly down = new Map<number, number>();
  private readonly still = new Map<number, { x: number; y: number; at: number }>();
  private readonly poured = new Map<number, number>();
  private out = false;
  private aim: { x: number; y: number } | null = null;
  private startedAt = 0;
  private doorAt = 0;
  private pauseUntil = 0;
  private toldAt = 0;

  constructor(
    private readonly f: CampusField,
    private readonly her: OnLoan,
    /** Somebody else's flowers, wherever they have come up: is there one here? It is not there afterwards. */
    private readonly crush: (x: number, y: number) => boolean = () => false,
  ) {}

  private get mask(): number {
    let m = 0;
    for (const i of this.down.keys()) m |= 1 << i;
    return m;
  }

  private ev(a: Stroll, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "stroll", id, skin: this.f.at(id)?.skinIdx ?? 0, x: tenth(this.x), y: tenth(this.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Stroll.Pass) this.pass(w, (msg.to ?? 0) | 0, now);
    else if (msg.a === Stroll.Water) this.water(w, (msg.to ?? 0) | 0, now);
    else if (msg.a === Stroll.Up && this.planted.has(w.id)) this.up(w.id);
  }

  private pass(w: Body, to: number, now: number): void {
    const g = this.guilty.find((q) => q.id === w.id), b = this.f.at(to);
    if (!g || !b || to === w.id || to === this.her.id || this.planted.has(to) || this.guilty.some((q) => q.id === to)) return;
    if (Math.hypot(b.x - w.x, b.y - w.y) > PASS_REACH || (g.from === to && now - g.since < BACK_MS)) return;
    const i = this.guilty.indexOf(g);
    this.guilty[i] = { id: to, flowers: g.flowers, from: w.id, since: now };
    if (i === 0) this.doorAt = 0;
    this.f.tell(this.ev(Stroll.Pass, w.id, { x: tenth(w.x), y: tenth(w.y), to }));
    // They know what it is, too
    if (this.resident(to) && !this.f.posted(to)) {
      const a = Math.atan2(b.y - this.y, b.x - this.x), far = this.floor(b.x + Math.cos(a) * 12, b.y + Math.sin(a) * 12);
      if (far) this.f.send(to, far.x, far.y, 3.4);
    }
  }

  private floor(x: number, y: number): { x: number; y: number } | null {
    for (let r = 0; r < 7; r++) for (let i = 0; i < 8; i++) {
      const p = { x: Math.round(x + Math.cos(i * 0.785) * r), y: Math.round(y + Math.sin(i * 0.785) * r) };
      if (this.f.open(p.x, p.y)) return p;
    }
    return null;
  }

  private resident(id: number): boolean {
    return !this.f.players().some((p) => p.id === id);
  }

  private water(w: Body, to: number, now: number): void {
    const p = this.planted.get(to);
    if (!p || to === w.id || this.planted.has(w.id) || Math.hypot(p.x - w.x, p.y - w.y) > WATER_REACH || now - (this.poured.get(w.id) ?? -Infinity) < 650) return;
    this.poured.set(w.id, now);
    this.pour(w.id, to, p, now);
  }

  private pour(by: number, to: number, p: Planted, now: number): void {
    p.water++;
    p.canAt = now + CAN_MS;
    this.f.tell(this.ev(Stroll.Water, by, { x: p.x, y: p.y, to, tx: p.water }));
    if (p.water >= NEEDS) this.up(to);
  }

  private up(id: number): void {
    const p = this.planted.get(id);
    if (!p) return;
    this.planted.delete(id);
    this.f.tell(this.ev(Stroll.Up, this.her.id, { x: p.x, y: p.y, to: id }));
    if (p.resident) {
      this.f.drop(id);
      this.f.dismiss(id);
    }
  }

  // ── Shoes ──

  private shoes(now: number): void {
    for (const p of this.f.players()) {
      const x = Math.round(p.x), y = Math.round(p.y), was = this.still.get(p.id);
      if (!was || Math.hypot(was.x - p.x, was.y - p.y) > 0.05) this.still.set(p.id, { x: p.x, y: p.y, at: now });
      if (this.f.rides(p.id) || this.planted.has(p.id)) continue;
      const i = BED.findIndex((b) => b.x === x && b.y === y);
      if (i >= 0 && !this.down.has(i)) {
        this.down.set(i, now);
        this.trod(p, i, now);
      } else if (i < 0 && this.crush(x, y)) this.trod(p, -1, now);
    }
    let grown = false;
    for (const [i, at] of this.down) {
      const b = BED[i]!;
      if (now - at < REGROW_MS || this.f.near(b.x, b.y, 0.8).length) continue;
      this.down.delete(i);
      grown = true;
    }
    if (grown) this.f.tell(this.ev(Stroll.Bed, 0, { tx: this.mask }));
  }

  private trod(p: Body, i: number, now: number): void {
    const g = this.guilty.find((q) => q.id === p.id);
    if (g) g.flowers++;
    else if (this.guilty.length < MOST) this.guilty.push({ id: p.id, flowers: 1, from: 0, since: now });
    this.f.tell(this.ev(Stroll.Trod, p.id, { x: Math.round(p.x), y: Math.round(p.y), to: i, tx: this.mask }));
  }

  // ── The walk ──

  tick(dt: number, now: number): void {
    this.shoes(now);
    for (const [id, p] of [...this.planted]) {
      if (!this.f.at(id)) this.planted.delete(id);
      // If nobody else does it
      else if (now >= p.canAt) this.pour(this.her.id, id, p, now);
    }
    if (!this.out) {
      if (this.guilty.length === 0) return;
      const b = this.her.take();
      if (!b) return;
      this.out = true;
      this.x = b.x;
      this.y = b.y;
      this.next(now);
      this.pauseUntil = now + 1500;
    }
    const g = this.guilty[0], b = g && this.f.at(g.id);
    if (b) this.aim = { x: b.x, y: b.y };
    if (now < this.pauseUntil) return this.report(now, 0, 0);
    if (!g) return this.home(now);
    if (!this.aim) return this.lose(now);
    if (now - this.startedAt > LONG_MS) return this.lose(now);
    const { x, y } = this.aim, d = Math.hypot(x - this.x, y - this.y);
    if (d > HERE) {
      const step = Math.min(PACE * Math.min(0.1, dt), d - HERE + 0.01);
      this.x += ((x - this.x) / d) * step;
      this.y += ((y - this.y) / d) * step;
      this.her.move(this.x, this.y);
      this.doorAt = 0;
      return this.report(now, ((x - this.x) / d) * PACE, ((y - this.y) / d) * PACE);
    }
    if (b) return this.arrive(g, b, now);
    // Indoors. She has time
    this.doorAt ||= now;
    if (now - this.doorAt > DOOR_MS) return this.lose(now);
    this.report(now, 0, 0);
  }

  private next(now: number): void {
    this.startedAt = now;
    this.doorAt = 0;
    this.aim = null;
  }

  private lose(now: number): void {
    this.guilty.shift();
    this.next(now);
  }

  private arrive(g: Guilty, b: Body, now: number): void {
    // Somebody who is in the air, or on a bus, is not anywhere yet
    if (this.f.rides(b.id)) return this.report(now, 0, 0);
    this.guilty.shift();
    this.next(now);
    const [lx, ly] = LOOKS[b.dir ?? Dir.Down], dx = this.x - b.x, dy = this.y - b.y;
    const s = this.still.get(b.id), real = !this.resident(b.id);
    if (real && s && now - s.at > STILL_MS && lx * dx + ly * dy > 0.55) {
      this.pauseUntil = now + LOOK_MS;
      this.report(now, 0, 0, true);
      return this.f.tell(this.ev(Stroll.Spared, this.her.id, { to: b.id }));
    }
    if (!real && (this.f.posted(b.id) || !this.f.lift(b.id))) return;
    this.pauseUntil = now + 2600;
    this.planted.set(b.id, { skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), resident: !real, water: 0, canAt: now + CAN_MS + Math.min(3, g.flowers) * 700 });
    this.report(now, 0, 0, true);
    this.f.tell(this.ev(Stroll.Plant, this.her.id, { x: tenth(b.x), y: tenth(b.y), to: b.id, tx: 0 }));
  }

  private home(now: number): void {
    // Not before the last one is up
    if (this.planted.size) return this.report(now, 0, 0);
    this.out = false;
    this.f.tell(this.ev(Stroll.Home, this.her.id));
    this.her.give(now);
  }

  private report(now: number, tx: number, ty: number, at = false): void {
    if (!at && now - this.toldAt < TOLD_MS) return;
    this.toldAt = now;
    this.f.tell(this.ev(Stroll.Walk, this.her.id, { tx: tenth(tx), ty: tenth(ty), to: this.guilty[0]?.id ?? 0, at: this.doorAt ? Math.ceil((now - this.doorAt) / 1000) : 0 }));
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = [];
    if (this.down.size) out.push(this.ev(Stroll.Bed, 0, { tx: this.mask }));
    for (const [id, p] of this.planted) out.push({ k: "stroll", id: this.her.id, skin: p.skin, x: p.x, y: p.y, a: Stroll.Plant, to: id, tx: p.water });
    return out;
  }

  left(id: number): void {
    const i = this.guilty.findIndex((g) => g.id === id);
    // She does not know that yet, if it is only a door
    if (i > 0) this.guilty.splice(i, 1);
    this.still.delete(id);
    this.poured.delete(id);
    this.planted.delete(id);
  }

  emptied(): void {
    for (const id of [...this.planted.keys()]) this.up(id);
    this.guilty.length = 0;
    this.down.clear();
    this.still.clear();
    this.poured.clear();
    if (this.out) this.f.tell(this.ev(Stroll.Home, this.her.id));
    this.out = false;
    this.her.end();
  }
}

/** How much a flower in the bed is leaning by itself, from -1 to 1. */
export const sway = (i: number, now: number): number => Math.sin(now * 0.0011 + hash(i, 3) * 6.3) * 0.6 + Math.sin(now * 0.0023 + i) * 0.4;
