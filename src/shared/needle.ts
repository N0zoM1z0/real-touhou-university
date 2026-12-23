/**
 * Hanging on to eleven (`needle.ts`). Hold the hour hand of the Scarlet Devil clock, and the night stops for the whole
 * campus. More friends hold longer; too many, and it creaks back to ten. Somebody always comes to end the incident.
 */
import { campusMinute, DAY_MINUTES } from "./campus_clock";
import { Carrier, Crowd, NEEDLE_ID, type Rider } from "./carrier";
import { type Body, type CampusField } from "./field";
import { moonNight } from "./eaten";
import { hushed } from "./imperishable";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

/** Under the clock. */
export const TOWER = { x: -10, y: 21 } as const;
export const TOWER_REACH = 2.6;
/** The clock itself: its middle in tiles above that spot. */
export const DIAL_UP = 3.2;
export const HANG_SEC = 80;
export const HANGERS = 8;
/** Up to this many, it is a clock hand. More, and it is a branch. */
export const HOLDS = 3;
const CREAK = 0.55;
const FROM = 21 * 60 + 45;
const UNTIL = 3 * 60;
/** She takes this long to notice, and this long again to get cross. */
export const NOTICED_SEC = 13;
export const CROSS_SEC = 32;
const RESIDENT_SEC = 24;

/** The moon is a real one, and it is late. */
export function clockWaits(clockSec: number): boolean {
  const m = campusMinute(clockSec);
  return !hushed() && moonNight(clockSec) !== "fake" && (m >= FROM || m < UNTIL);
}

/** Where the hour hand would be by itself, on a face with twelve hours. */
export function hourHand(clockSec: number): number {
  return ((campusMinute(clockSec) / DAY_MINUTES) * 24) % 12;
}

export const enum Eleven {
  /** The night has stopped. */
  Stop = 1,
  /** It goes on, after `to` seconds. */
  Go = 2,
}

/** Nobody can hold for ever. How much of one's grip is left after `dt`, with `pull` as told and `n` people holding. */
export function gripAfter(grip: number, dt: number, pull: number, n: number, beat: number): number {
  const jerk = pull ? Math.max(0, Math.sin(beat * 3.7)) ** 4 : 0;
  return grip - (dt * (2.2 + pull * (4 + jerk * 34))) / (1 + 0.3 * (Math.min(n, HOLDS) - 1));
}
export const GRIP_TAP = 5;

export class EndlessNight extends Carrier {
  static readonly ID = NEEDLE_ID;
  private hour = 11;
  private heldAt = 0;
  private now = 0;

  constructor(f: CampusField) {
    super(f, "needle", TOWER, HANGERS, 1, 3200, HANG_SEC * 1000);
  }

  protected reach(): number {
    return TOWER_REACH;
  }

  askAt(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a === Crowd.In && !clockWaits(clockSec)) return;
    this.ask(w, msg, now);
  }

  private get pull(): number {
    const s = this.heldAt ? (this.now - this.heldAt) / 1000 : 0;
    return s < NOTICED_SEC ? 0 : s < CROSS_SEC ? 1 : 2;
  }

  protected gauge(): number {
    return Math.round(this.hour * 20) | (this.pull << 9);
  }

  protected override begin(): void {
    this.hour = 11;
  }

  protected override off(now: number): void {
    this.heldAt = this.now = now;
    this.f.tell(this.said(Eleven.Stop));
  }

  private said(a: Eleven, to = 0): ToyEvent {
    return { k: "eleven", id: 0, skin: 0, x: TOWER.x, y: TOWER.y, a, to };
  }

  override tick(dt: number, now: number): void {
    this.now = now;
    super.tick(dt, now);
  }

  protected drive(dt: number, now: number): void {
    const want = 11 - Math.max(0, this.riders.length - HOLDS) * CREAK;
    this.hour += Math.max(-dt * 0.5, Math.min(dt * 0.5, want - this.hour));
    // Residents have a lecture in the morning
    if (now - this.heldAt > RESIDENT_SEC * 1000) for (const r of this.riders.filter((q) => q.resident)) this.fall(r);
  }

  /** Down past the door, one side or the other. */
  private fall(r: Rider): void {
    this.out(r, { x: TOWER.x + (r.id % 2 ? 2.5 : -2.5), y: TOWER.y - 2 }, Flight.Toss);
  }

  override left(id: number): void {
    const r = this.riders.find((q) => q.id === id);
    if (r) this.fall(r);
  }

  protected timeUp(): void {
    for (const r of [...this.riders]) this.fall(r);
    this.stop(0);
  }

  protected override stop(how: number): void {
    const held = this.heldAt ? Math.round((this.now - this.heldAt) / 1000) : 0;
    super.stop(held || how);
    if (this.heldAt) this.f.tell(this.said(Eleven.Go, held));
    this.heldAt = 0;
  }

  greet(): ToyEvent[] {
    return this.heldAt ? [this.said(Eleven.Stop)] : [];
  }
}
