/**
 * One perfectly normal adult (`coat.ts`): two to four people in one long coat, on their way to buy sake. The one at the
 * bottom walks. The others lean, and are what goes over when the one at the bottom changes their mind.
 */
import { Carrier, COAT_ID, Crowd, type Rider } from "./carrier";
import type { CampusField } from "./field";
import { hash } from "./field";
import { compass } from "./project";
import { Flight } from "./toys";

export const COAT_HOOK = { x: 11, y: -12 } as const;
/** In front of Mystia's counter. */
export const COUNTER = { x: -7, y: -13 } as const;
export const COUNTER_REACH = 2.2;
export const COAT_REACH = 2.2;
export const COAT_SEC = 90;
export const STARE_SEC = 4.5;
const WALK = 3.1;
/** How much of a step goes to their heads. */
const SWING = 0.32;
/** How hard a player can pull the other way, and how hard a resident remembers to. */
const LEAN = 3.4;
const POLITE = 1.8;

export const enum Coat {
  /** Everybody left. */
  Empty = 0,
  /** `tx` high, and into the hedge. */
  Fell = 1,
  Served = 2,
  /** One person in a coat is one person in a coat. */
  Short = 3,
  TooWarm = 4,
}
export const enum Look {
  Begins = 1,
  /** They could not stand still. */
  Breaks = 2,
}
/** What a resident finds up there to be distracted by. */
export const DISTRACTIONS = 6;

export class CoatWalk extends Carrier {
  static readonly ID = COAT_ID;
  /** -1 to 1; further, and it is over. */
  lean = 0;
  private swing = 0;
  private stare = 0;
  private lookAt = 0;
  private pushed = 0;
  private serial = 0;

  constructor(f: CampusField) {
    super(f, "coat", COAT_HOOK, 4, 2, 5200, COAT_SEC * 1000);
  }

  protected reach(): number {
    return COAT_REACH;
  }

  protected gauge(): number {
    return Math.round(this.lean * 100);
  }

  protected override begin(): void {
    this.x = COAT_HOOK.x;
    this.y = COAT_HOOK.y;
    this.lean = this.swing = this.stare = 0;
    this.serial++;
  }

  protected override off(now: number): void {
    this.lookAt = now + 4000;
    if (this.riders.length < 2) this.stop(Coat.Short);
  }

  protected timeUp(): void {
    this.stop(Coat.TooWarm);
  }

  protected drive(dt: number, now: number): void {
    const legs = this.riders[0]!;
    const n = this.riders.length;
    if (n < 2) return this.stop(Coat.Short);
    const go = compass(legs.want);
    const k = 1 - Math.exp(-dt * 5);
    let vx = this.vx + (go.x * WALK - this.vx) * k;
    let vy = this.vy + (go.y * WALK - this.vy) * k;
    if (!this.f.open(Math.round(this.x + vx * dt), Math.round(this.y))) vx = 0;
    if (!this.f.open(Math.round(this.x + vx * dt), Math.round(this.y + vy * dt))) vy = 0;
    this.x += vx * dt;
    this.y += vy * dt;
    // The feet go first and the heads hear about it later
    const heavy = 1.8 + n * 0.4;
    this.swing += heavy * this.lean * dt - SWING * (vx - this.vx + (vy - this.vy) * 0.5);
    this.vx = vx;
    this.vy = vy;
    this.balance(dt, now, heavy);
    this.lean += this.swing * dt;
    if (Math.abs(this.lean) >= 1) return this.fall();
    this.service(dt);
  }

  private balance(dt: number, now: number, heavy: number): void {
    const up = this.riders.slice(1);
    if (now >= this.lookAt) {
      const roll = hash(this.serial * 31 + this.riders.length, Math.floor(now / 100));
      this.lookAt = now + 4200 + roll * 4200;
      const who = up.filter((r) => r.resident)[Math.floor(roll * 7) % Math.max(1, up.filter((r) => r.resident).length)];
      if (who) {
        this.pushed = (roll > 0.5 ? 1 : -1) * 0.36;
        this.f.tell(this.ev(Crowd.Say, who.id, 0, { to: Math.floor(roll * 97) % DISTRACTIONS }));
      }
    }
    this.swing += this.pushed;
    this.pushed = 0;
    for (const r of up) this.swing += (this.hold(r, heavy) * dt) / up.length;
  }

  /** How one of them leans. Residents do their best, which has a limit. */
  private hold(r: Rider, heavy: number): number {
    if (!r.resident) return compass(r.want).x * LEAN - this.swing * 1.2;
    return Math.max(-POLITE, Math.min(POLITE, -(heavy * 1.35 * this.lean + 1.1 * this.swing)));
  }

  private fall(): void {
    const s = Math.sign(this.lean);
    const n = this.riders.length;
    const { x, y } = this;
    [...this.riders].forEach((r, i) => this.out(r, { x: x + s * (0.4 + i * 1.3), y: y + (i % 2) * 0.6 }, Flight.Toss));
    this.stop(Coat.Fell, { tx: n });
  }

  /** Mystia looks up. And up. */
  private service(dt: number): void {
    const there = Math.hypot(this.x - COUNTER.x, this.y - COUNTER.y) <= COUNTER_REACH;
    const still = Math.hypot(this.vx, this.vy) < 0.7;
    if (!there || !still) {
      if (this.stare > 0) this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Look.Breaks }));
      this.stare = 0;
      return;
    }
    if (this.stare === 0) this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Look.Begins }));
    this.stare += dt;
    if (this.stare < STARE_SEC) return;
    const n = this.riders.length;
    const { x, y } = this;
    [...this.riders].forEach((r, i) => this.out(r, { x: x + (i - (n - 1) / 2) * 1.4, y: y - 1 }, Flight.Leap));
    this.stop(Coat.Served, { tx: n });
  }
}
