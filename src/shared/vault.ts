/**
 * Leapfrog (`vault.ts`, 馬跳び), on the grass beside the steps of the Moriya Shrine. Five of Suwako's frogs sit in a row. One runs, and
 * jumps when it is time to; the next is a little sooner than one thinks. Whoever wants to can be one of the frogs. Jump too
 * early or too late, and all those who are left go over like books on a shelf.
 */
import { type Body, type CampusField, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const LANE_Y = 19;
export const FROM = 31, TO = 38;
/** Where the frogs sit. */
export const PADS = [32.4, 33.7, 34.9, 36, 37] as const;
export const VAULT_REACH = 1.6;
/** Tiles a second, and how much more after every clean run. */
export const PACE = 3.1, MORE = 0.45, MOST_PACE = 5;
/** One may jump from this far off until this close, in seconds, and is in the air for as long as it takes to get over. */
export const EARLY = 0.42, DUE = 0.05;
const REST_MS = 1500;
const EAGER_MS = 140;

export const enum Vault {
  /** Asked for, at the start: run. Told: `id` does, at `tx` hundredths of a tile a second. */
  Run = 1,
  /** Asked for: now! Told: over pad `to`. `tx`: 1 if it was beautiful. */
  Leap = 2,
  /** Into pad `to`, and everything behind it goes over. */
  Crash = 3,
  /** All of them. `to`: how many clean runs in a row that makes. */
  Home = 4,
  /** Asked for: to be a frog. Told: `id` is on pad `to`. */
  Sit = 5,
  /** Asked for: to be oneself. Told: pad `to` is only a frog again. */
  Up = 6,
}

export const speedOf = (runs: number): number => Math.min(MOST_PACE, PACE + runs * MORE);

export class Leapfrog {
  /** Who is on each pad. 0: a frog. */
  readonly pads: number[] = PADS.map(() => 0);
  private runner: Body | null = null;
  private since = 0;
  private speed = PACE;
  private next = 0;
  private leapt = false;
  private readyAt = 0;
  /** Asked for the next one before they were down from this one. */
  private eager = 0;
  /** Clean ones in a row, by whoever it was. */
  private readonly runs = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  get busy(): boolean {
    return this.runner !== null;
  }

  private ev(a: Vault, id: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "vault", id, skin: this.f.at(id)?.skinIdx ?? 0, x: tenth(this.runner ? this.x(this.now) : FROM), y: LANE_Y, a, ...more };
  }

  private now = 0;
  private x(now: number): number {
    return FROM + ((now - this.since) / 1000) * this.speed;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    this.now = now;
    const sits = this.pads.indexOf(w.id);
    if (msg.a === Vault.Leap && this.runner?.id === w.id) return this.leap(now);
    if (msg.a === Vault.Up && sits >= 0) return this.up(sits);
    if (this.runner?.id === w.id || sits >= 0 || this.f.rides(w.id)) return;
    if (msg.a === Vault.Run && !this.runner && now >= this.readyAt && Math.hypot(w.x - FROM, w.y - LANE_Y) <= VAULT_REACH) {
      this.runner = w;
      this.since = now;
      this.next = 0;
      this.leapt = false;
      this.speed = speedOf(this.runs.get(w.id) ?? 0);
      this.f.tell(this.ev(Vault.Run, w.id, { tx: Math.round(this.speed * 100) }));
    } else if (msg.a === Vault.Sit && !this.runner && Math.abs(w.y - LANE_Y) <= 1.6) {
      const free = PADS.map((x, i) => ({ i, d: Math.abs(x - w.x) })).filter((p) => !this.pads[p.i] && p.d < 1.2).sort((p, q) => p.d - q.d)[0];
      if (!free) return;
      this.pads[free.i] = w.id;
      this.f.tell(this.ev(Vault.Sit, w.id, { to: free.i }));
    }
  }

  private leap(now: number): void {
    if (this.leapt) this.eager = now;
    if (this.leapt || this.next >= PADS.length) return;
    const sec = (PADS[this.next]! - this.x(now)) / this.speed;
    if (sec > EARLY || sec < DUE) {
      // Up, and down again, on top of them
      if (sec < EARLY + 0.5) this.crash(now);
      return;
    }
    this.leapt = true;
    this.f.tell(this.ev(Vault.Leap, this.runner!.id, { to: this.next, tx: sec < DUE + 0.16 ? 1 : 0 }));
  }

  private crash(now: number): void {
    const id = this.runner!.id;
    this.f.tell(this.ev(Vault.Crash, id, { to: this.next }));
    this.runs.delete(id);
    this.runner = null;
    this.readyAt = now + REST_MS;
    // Those who were knocked over have had enough of it
    for (let i = this.next; i < this.pads.length; i++) this.pads[i] = 0;
  }

  private up(i: number): void {
    const id = this.pads[i]!;
    this.pads[i] = 0;
    this.f.tell(this.ev(Vault.Up, id, { to: i }));
  }

  tick(now: number): void {
    this.now = now;
    this.pads.forEach((id, i) => {
      if (id && !this.f.at(id)) this.up(i);
    });
    if (!this.runner) return;
    if (!this.f.at(this.runner.id)) return void (this.runner = null);
    const x = this.x(now);
    if (this.next < PADS.length) {
      if (this.leapt && x > PADS[this.next]! + 0.1) {
        this.next++;
        this.leapt = false;
        if (now - this.eager < EAGER_MS) this.leap(now);
      } else if (!this.leapt && x > PADS[this.next]! - DUE * this.speed) this.crash(now);
      return;
    }
    if (x < TO - 0.3) return;
    const n = (this.runs.get(this.runner.id) ?? 0) + 1;
    this.runs.set(this.runner.id, n);
    this.f.tell(this.ev(Vault.Home, this.runner.id, { to: n }));
    this.runner = null;
    this.readyAt = now + 500;
  }

  greet(): ToyEvent[] {
    return this.pads.flatMap((id, i) => (id ? [this.ev(Vault.Sit, id, { to: i })] : []));
  }

  left(id: number): void {
    const i = this.pads.indexOf(id);
    if (i >= 0) this.up(i);
    if (this.runner?.id === id) this.runner = null;
    this.runs.delete(id);
  }

  emptied(): void {
    this.pads.fill(0);
    this.runner = null;
    this.runs.clear();
  }
}
