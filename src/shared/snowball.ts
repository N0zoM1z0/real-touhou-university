/**
 * Snowball with legs (`snowball.ts`). Cirno keeps a heap of snow by the lake, whatever the season. Get in, and roll: it
 * gets bigger, and so does the number of feet sticking out.
 */
import { BALL_ID, Carrier, type Rider } from "./carrier";
import type { CampusField } from "./field";
import { hash } from "./field";
import { Flight } from "./toys";

export const HEAP = { x: -20, y: -7 } as const;
export const HEAP_REACH = 2.2;
export const BALL_SEC = 60;
export const BALL_ROOM = 9;
export const R_MIN = 0.55;
export const R_MAX = 1.8;
const PER_TILE = 0.014;
const PER_HEAD = 0.07;

export const enum Ball {
  Empty = 0,
  /** `tx` people in all directions, after `ty` tiles. */
  Burst = 1,
  Melted = 2,
}

/** A big one is slow to turn and very hard to argue with. */
export const topSpeed = (r: number): number => 3.6 + (r - R_MIN) * 3;

export class Snowball extends Carrier {
  static readonly ID = BALL_ID;
  r = R_MIN;
  rolled = 0;
  private bangAt = 0;

  constructor(f: CampusField) {
    super(f, "ball", HEAP, BALL_ROOM, 1, 2600, BALL_SEC * 1000);
  }

  protected reach(): number {
    return this.r + 1.7;
  }

  protected gauge(): number {
    return Math.round(this.r * 100);
  }

  protected override begin(): void {
    this.x = HEAP.x;
    this.y = HEAP.y;
    this.r = R_MIN;
    this.rolled = 0;
  }

  protected override act(): void {
    this.burst();
  }

  protected timeUp(): void {
    this.stop(Ball.Melted, { tx: this.riders.length, ty: Math.round(this.rolled) });
  }

  protected drive(dt: number, now: number): void {
    const w = this.wish();
    // Feet on top run one way, feet underneath the other
    const kick = Math.max(0, this.riders.length - 1) * 0.03;
    const a = hash(5, Math.floor(now / 900)) * Math.PI * 2;
    const top = topSpeed(this.r);
    const k = 1 - Math.exp((-dt * 1.9) / this.r);
    this.vx += ((w.x + Math.cos(a) * kick) * top - this.vx) * k;
    this.vy += ((w.y + Math.sin(a) * kick) * top - this.vy) * k;
    const half = Math.min(1.3, this.r * 0.72);
    const fits = (x: number, y: number) => ([[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]] as const).every(([p, q]) => this.f.open(Math.round(x + p * half), Math.round(y + q * half * 0.6)));
    const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt;
    // It grew into the scenery: let it out again
    const stuck = !fits(this.x, this.y);
    const free = (x: number, y: number) => (stuck ? this.f.open(Math.round(x), Math.round(y)) : fits(x, y));
    const hitX = !free(nx, this.y), hitY = !free(this.x, ny);
    const hard = stuck ? 0 : Math.max(hitX ? Math.abs(this.vx) : 0, hitY ? Math.abs(this.vy) : 0);
    const { x: ox, y: oy } = this;
    if (hitX) this.vx *= -0.5;
    else this.x = nx;
    if (hitY || !free(this.x, ny)) this.vy *= -0.5;
    else this.y = ny;
    const step = Math.hypot(this.x - ox, this.y - oy);
    this.rolled += step;
    this.r = Math.min(R_MAX, this.r + step * PER_TILE);
    if (hard > 5 && this.r > 0.95) return this.burst();
    if (hard > 2.2 && now - this.bangAt > 700) {
      this.bangAt = now;
      this.r = Math.max(R_MIN, this.r - 0.1);
      const loose = this.riders.filter((r) => r.resident).pop();
      if (loose) this.out(loose, { x: this.x - Math.sign(this.vx) * 3, y: this.y - 1 }, Flight.Toss);
    }
    this.gather();
  }

  /** Whoever did not get out of the way in time. Players have to want to. */
  private gather(): void {
    if (this.riders.length >= BALL_ROOM || Math.hypot(this.vx, this.vy) < 1.2) return;
    for (const b of this.f.free()) {
      if (Math.hypot(b.x - this.x, b.y - this.y) > this.r + 0.6 || !this.f.lift(b.id)) continue;
      this.r = Math.min(R_MAX, this.r + PER_HEAD);
      this.sit(b, true);
      return;
    }
  }

  private burst(): void {
    const n = this.riders.length;
    const { x, y } = this;
    [...this.riders].forEach((r: Rider, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      this.out(r, { x: x + Math.cos(a) * (2 + this.r), y: y + Math.sin(a) * (1.4 + this.r) }, Flight.Toss);
    });
    this.stop(Ball.Burst, { tx: n, ty: Math.round(this.rolled) });
  }
}
