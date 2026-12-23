/**
 * The great toad (`toad.ts`). Suwako's, by the stream. It swallows up to four, hops off looking pleased, and the more
 * there is inside, the further it comes out again.
 */
import { Carrier, Crowd, TOAD_ID, type Rider } from "./carrier";
import type { CampusField } from "./field";
import { hash } from "./field";
import { Flight, type ToyEvent } from "./toys";

export const TOAD_HOME = { x: 18, y: 5 } as const;
export const TOAD_REACH = 2.4;
export const TOAD_ROOM = 4;
export const TOAD_SEC = 40;
export const HOP_SEC = 0.52;
const HOP_EVERY = 0.95;
const HOP = 2.7;
/** On the way home it is in a hurry, and nothing is in the way. */
const HOME_HOP = 4;
const HICCUP_MS = 900;
const REST_MS = 2600;

export const enum Toad {
  Empty = 0,
  /** Out they came: `tx` of them. */
  Spat = 1,
}
export const enum Gulp {
  /** From x, y to `tx`, `ty`. */
  Hop = 1,
  /** Somebody inside is tickling. */
  Hiccup = 2,
}

/** How far the first one goes, with this many inside. */
export const spitRange = (n: number): number => 4 + n * 3.5;

export class GreatToad extends Carrier {
  static readonly ID = TOAD_ID;
  private from: { x: number; y: number } = TOAD_HOME;
  private to: { x: number; y: number } = TOAD_HOME;
  private hopAt = -Infinity;
  private heading = Math.PI;
  private spitAt = 0;
  private restUntil = 0;

  constructor(f: CampusField) {
    super(f, "toad", TOAD_HOME, TOAD_ROOM, 2, 4600, TOAD_SEC * 1000);
  }

  protected reach(): number {
    return TOAD_REACH;
  }

  protected gauge(): number {
    return this.riders.length;
  }

  protected override begin(): void {
    // Whatever it was in the middle of
    this.from = this.to = { x: this.x, y: this.y };
    this.spitAt = 0;
  }

  protected override act(_r: Rider, now: number): void {
    if (this.spitAt) return;
    this.spitAt = now + HICCUP_MS;
    this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Gulp.Hiccup }));
  }

  protected timeUp(now: number): void {
    this.spit(now);
  }

  private hop(x: number, y: number, now: number): void {
    this.from = { x: this.x, y: this.y };
    this.to = { x, y };
    this.hopAt = now;
    this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Gulp.Hop, tx: x, ty: y }));
  }

  private move(now: number): void {
    const u = Math.max(0, Math.min(1, (now - this.hopAt) / 1000 / HOP_SEC));
    this.x = this.from.x + (this.to.x - this.from.x) * u;
    this.y = this.from.y + (this.to.y - this.from.y) * u;
  }

  /** A toad does not mind getting wet. */
  private lands(x: number, y: number): boolean {
    return this.f.open(x, y) || this.f.wet(x, y);
  }

  private aim(now: number): void {
    const w = this.wish();
    if (Math.hypot(w.x, w.y) > 0.2) this.heading = Math.atan2(w.y, w.x);
    // Nobody has an opinion, so it has one of its own
    else this.heading += (hash(3, Math.floor(now / 100)) - 0.5) * 1.6;
  }

  protected drive(_dt: number, now: number): void {
    this.move(now);
    if (this.spitAt && now >= this.spitAt) return this.spit(now);
    if (this.spitAt || now - this.hopAt < HOP_EVERY * 1000) return;
    this.aim(now);
    for (const turn of [0, 0.7, -0.7, 1.5, -1.5, 3.1]) {
      const a = this.heading + turn;
      const x = Math.round(this.x + Math.cos(a) * HOP), y = Math.round(this.y + Math.sin(a) * HOP);
      if (!this.lands(x, y)) continue;
      this.heading = a;
      return this.hop(x, y, now);
    }
    this.hop(this.x, this.y, now);
  }

  private spit(now: number): void {
    const w = this.wish();
    if (Math.hypot(w.x, w.y) > 0.2) this.heading = Math.atan2(w.y, w.x);
    const n = this.riders.length;
    const { x, y } = this;
    [...this.riders].forEach((r, i) => {
      const a = this.heading + (i - (n - 1) / 2) * 0.16;
      const d = spitRange(n) - i * 1.2;
      // Shorter, if there is nothing over there to land on
      let to = { x, y };
      for (let s = d; s > 0; s -= 1.5) {
        to = { x: x + Math.cos(a) * s, y: y + Math.sin(a) * s };
        if (this.spot(to.x, to.y)) break;
      }
      this.out(r, to, Flight.Kick);
    });
    this.restUntil = now + REST_MS;
    this.stop(Toad.Spat, { tx: n });
  }

  protected override idle(now: number): void {
    this.move(now);
    const d = Math.hypot(TOAD_HOME.x - this.x, TOAD_HOME.y - this.y);
    if (d < 0.05 || now < this.restUntil || now - this.hopAt < HOP_EVERY * 1000) return;
    const s = Math.min(1, HOME_HOP / d);
    this.hop(this.x + (TOAD_HOME.x - this.x) * s, this.y + (TOAD_HOME.y - this.y) * s, now);
  }

  greet(): ToyEvent[] {
    return this.x === TOAD_HOME.x && this.y === TOAD_HOME.y ? [] : [this.ev(Crowd.Act, 0, 0, { to: Gulp.Hop, tx: this.to.x, ty: this.to.y })];
  }
}
