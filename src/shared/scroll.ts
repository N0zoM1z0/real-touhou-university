/**
 * The scroll that would not stop (`scroll.ts`, 絵巻). It is taken out of the rack, or out for its yearly airing, slips, and
 * unrolls itself out of the Hieda house, down the street and over the bridge. Then it is rolled up again from the far end,
 * with everybody who is still standing on it. At the house they are shaken out.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { Carrier, Crowd, type Rider, SCROLL_ID } from "./carrier";
import type { Body, CampusField } from "./field";
import { Flight, type ToyAsk } from "./toys";

/** From the door, along the street, and north until there is no more paper. */
export const WAY = [{ x: 8, y: -13 }, { x: 0, y: -13 }, { x: 0, y: 16 }] as const;
/** In front of the house, where people are shaken out. */
const STEP = { x: 6, y: -14 } as const;
const LEGS = WAY.slice(1).map((p, i) => Math.hypot(p.x - WAY[i]!.x, p.y - WAY[i]!.y));
export const LONG = LEGS.reduce((n, l) => n + l, 0);
/** To either side of the middle. */
export const HALF = 1.15;
const FROM_SPEED = 3.4, TO_SPEED = 8.2;
export const LOOK_MS = 16_000;
/** An empty roll, and what everybody in it takes off that. */
const WIND = 4.5, HEAVY = 0.22, SLOWEST = 2.7;
export const MOST_ROLLED = 14;
const BITE = 0.8;
const BUMP_REST_MS = 1500;
const REST_MS = 90_000;
/** Books are aired in the afternoon. */
const AIRING = 13 * 60 + 40;

export const enum Phase {
  Out = 0,
  Look = 1,
  Back = 2,
}

export const enum Did {
  /** `id` was in front of it, and goes that way (`tx`, `ty`). */
  Bump = 1,
  /** It has started. */
  Loose = 2,
  /** `id` is the one who begins to wind. */
  Wind = 3,
}

/** The spot `s` tiles along the way, and which way it goes there. */
export function along(s: number): { x: number; y: number; dx: number; dy: number } {
  let left = Math.max(0, Math.min(LONG, s));
  for (let i = 0; i < LEGS.length; i++) {
    const a = WAY[i]!, b = WAY[i + 1]!, l = LEGS[i]!;
    if (left <= l || i === LEGS.length - 1) return { x: a.x + ((b.x - a.x) * left) / l, y: a.y + ((b.y - a.y) * left) / l, dx: (b.x - a.x) / l, dy: (b.y - a.y) / l };
    left -= l;
  }
  return { ...WAY[0], dx: 0, dy: -1 };
}

/** How far along somebody is who stands there, or -1 if they are not on the paper. */
export function onPaper(x: number, y: number, upTo: number): number {
  let from = 0;
  for (let i = 0; i < LEGS.length; i++) {
    const a = WAY[i]!, l = LEGS[i]!, ux = (WAY[i + 1]!.x - a.x) / l, uy = (WAY[i + 1]!.y - a.y) / l;
    const s = (x - a.x) * ux + (y - a.y) * uy, off = Math.abs((x - a.x) * uy - (y - a.y) * ux);
    if (off <= HALF && s >= 0 && s <= l && from + s <= upTo) return from + s;
    from += l;
  }
  return -1;
}

/** What goes with every pose: how much of it lies there, in twentieths of a tile, and what it is doing. */
export const gaugeOf = (s: number, phase: Phase): number => phase * 10_000 + Math.round(s * 20);
export const readGauge = (n: number): { s: number; phase: Phase } => ({ s: (n % 10_000) / 20, phase: Math.floor(n / 10_000) as Phase });

export class LongScroll extends Carrier {
  static readonly ID = SCROLL_ID;
  s = 0;
  phase = Phase.Out;
  private phaseAt = 0;
  private restUntil = 0;
  private airedOn = -1;
  private readonly bumpAt = new Map<number, number>();

  constructor(f: CampusField, private readonly quiet: () => boolean) {
    super(f, "scroll", WAY[0], MOST_ROLLED, 0, 0, 600_000);
  }

  get busy(): boolean {
    return this.running;
  }

  /** Somebody has taken it out of the rack. */
  loose(now: number): boolean {
    if (this.running || now < this.restUntil || !this.quiet()) return false;
    this.s = 0;
    this.phase = Phase.Out;
    this.phaseAt = now;
    this.settle();
    this.start(now);
    this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Did.Loose }));
    return true;
  }

  /** Once a day, if anybody is about to see it. */
  hour(clockSec: number, now: number): void {
    const day = campusDay(clockSec), m = campusMinute(clockSec);
    if (day === this.airedOn || m < AIRING || m > AIRING + 90) return;
    if (!this.f.players().some((p) => Math.hypot(p.x - WAY[0].x, p.y - WAY[0].y) < 24)) return;
    if (this.loose(now)) this.airedOn = day;
  }

  /** Nobody gets in by asking: it gets them. But anybody may begin to wind. */
  override ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Crowd.Act && !this.riders.some((r) => r.id === w.id)) {
      if (this.running && this.phase === Phase.Look && now - this.phaseAt > 2500 && Math.hypot(w.x - this.x, w.y - this.y) <= this.reach()) this.wind(w, now);
      return;
    }
    if (msg.a !== Crowd.In) super.ask(w, msg, now);
  }

  protected reach(): number {
    return 2.4;
  }

  protected gauge(): number {
    return gaugeOf(this.s, this.phase);
  }

  protected timeUp(): void {
    this.shake();
  }

  /** It is just as long with nobody on it. */
  protected override deserted(): void {}

  private settle(): void {
    const p = along(this.s);
    this.x = p.x;
    this.y = p.y;
  }

  private wind(w: Body | null, now: number): void {
    this.phase = Phase.Back;
    this.phaseAt = now;
    this.f.tell(this.ev(Crowd.Act, w?.id ?? 0, w?.skinIdx ?? 0, { to: Did.Wind }));
  }

  protected drive(dt: number, now: number): void {
    const p = along(this.s);
    if (this.phase === Phase.Out) {
      const v = FROM_SPEED + (TO_SPEED - FROM_SPEED) * Math.min(1, this.s / 14);
      this.s = Math.min(LONG, this.s + v * dt);
      [this.vx, this.vy] = [p.dx * v, p.dy * v];
      this.settle();
      this.bump(p.dx, p.dy, now);
      if (this.s < LONG) return;
      this.phase = Phase.Look;
      this.phaseAt = now;
      this.vx = this.vy = 0;
    } else if (this.phase === Phase.Look) {
      if (now - this.phaseAt > LOOK_MS) this.wind(null, now);
    } else {
      const v = Math.max(SLOWEST, WIND - this.riders.length * HEAVY);
      this.s = Math.max(0, this.s - v * dt);
      [this.vx, this.vy] = [-p.dx * v, -p.dy * v];
      this.settle();
      this.swallow();
      if (this.s <= 0) this.shake();
    }
  }

  private bump(dx: number, dy: number, now: number): void {
    for (const b of this.f.near(this.x + dx * 0.7, this.y + dy * 0.7, 1.4)) {
      if (now - (this.bumpAt.get(b.id) ?? -Infinity) < BUMP_REST_MS || this.f.rides(b.id)) continue;
      this.bumpAt.set(b.id, now);
      // To whichever side they are nearer
      const side = Math.sign((b.x - this.x) * -dy + (b.y - this.y) * dx) || 1;
      this.f.tell(this.ev(Crowd.Act, b.id, b.skinIdx, { to: Did.Bump, tx: -dy * side, ty: dx * side }));
    }
  }

  private swallow(): void {
    for (const b of this.f.near(this.x, this.y, 1.6)) {
      if (this.riders.length >= MOST_ROLLED || this.riders.some((r) => r.id === b.id) || this.f.rides(b.id)) continue;
      const at = onPaper(b.x, b.y, this.s + BITE + 0.4);
      if (at < 0 || at < this.s - BITE) continue;
      const here = this.f.players().some((p) => p.id === b.id);
      if (here) this.sit(b, false);
      else if (this.f.lift(b.id)) this.sit(b, true);
    }
  }

  /** Everybody out, one after the other, in front of the house. */
  private shake(): void {
    const n = this.riders.length;
    [...this.riders].forEach((r: Rider, i) => {
      const a = Math.PI * (1.12 + (0.76 * (i + 0.5)) / Math.max(1, n));
      this.out(r, { x: STEP.x + Math.cos(a) * (2.6 + (i % 3)), y: STEP.y + Math.sin(a) * (1.6 + (i % 3)) }, Flight.Toss);
    });
    this.stop(1, { tx: n });
  }

  protected override stop(how: number, more = {}): void {
    super.stop(how, more);
    this.s = 0;
    this.settle();
    this.bumpAt.clear();
  }

  override tick(dt: number, now: number): void {
    const was = this.running;
    super.tick(dt, now);
    if (was && !this.running) this.restUntil = now + REST_MS;
  }
}
