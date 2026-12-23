/**
 * The moon goes clonk (`clonk.ts`). When it is a fake one can hit it, with a catapult and oneself. Each time it keeps a
 * dent in the shape of whoever it was, for the whole campus to see. In the end it comes off, and rolls home.
 */
import { campusDay, campusMinute } from "./campus_clock";
import { type Body, type CampusField, hash } from "./field";
import { fakeMoonOn, NIGHT_UNTIL } from "./imperishable";
import type { ToyAsk, ToyEvent } from "./toys";

const RISES = 19 * 60;
/** From the catapult to the moon, and all the way down again. */
export const CLONK_SEC = 2.7;
export const SHOT_SEC = 5.4;
const REST_MS = 4000;
/** It never comes off before the third, and never survives the ninth. */
export const FEWEST = 3;
export const MOST = 9;
const ODDS = 0.28;

/** How long it takes to come down, and how fast it is after that, in tiles a second. */
export const DROP_SEC = 1.5;
const ROLL = 4.4;
export const MOON_R = 2.1;
/** Down the bridge, along the bus road, and home. */
export const WAY_HOME: ReadonlyArray<{ x: number; y: number }> = [
  { x: 0, y: 11 }, { x: 0, y: -7 }, { x: 22, y: -7 }, { x: 22, y: -14 }, { x: 36, y: -14 }, { x: 36, y: -11 },
];
const LEGS = WAY_HOME.slice(1).map((p, i) => Math.hypot(p.x - WAY_HOME[i]!.x, p.y - WAY_HOME[i]!.y));
export const ROLL_SEC = LEGS.reduce((a, b) => a + b, 0) / ROLL;

export const enum Clonk {
  /** Asked for: up I go. Told: `tx`, `ty` is where the dent will be, in hundredths of the moon, and `at` when. */
  Hit = 1,
  /** It came off at `at`. */
  Off = 2,
  /** One that was there before you came: as `Hit`. */
  Dent = 3,
}

export function moonUp(clockSec: number): boolean {
  if (!fakeMoonOn(clockSec)) return false;
  const m = campusMinute(clockSec);
  return m >= RISES || m < NIGHT_UNTIL;
}

const nightOf = (clockSec: number): number => campusDay(clockSec) - (campusMinute(clockSec) < NIGHT_UNTIL ? 1 : 0);

/** Where it is, `s` seconds after coming off: `z` in tiles above the ground, `turn` in radians. */
export function moonAt(s: number): { x: number; y: number; z: number; turn: number; vx: number; vy: number; home: boolean } {
  const first = WAY_HOME[0]!;
  if (s < DROP_SEC) return { ...first, z: 16 * (1 - (s / DROP_SEC) ** 2), turn: s, vx: 0, vy: 0, home: false };
  let d = Math.min(ROLL_SEC, s - DROP_SEC) * ROLL;
  const rolled = d / MOON_R;
  // It bounces, for something that size, very little
  const b = (s - DROP_SEC) / 0.7;
  const z = b < 1 ? 4 * 0.9 * b * (1 - b) : 0;
  for (const [i, len] of LEGS.entries()) {
    const p = WAY_HOME[i]!, q = WAY_HOME[i + 1]!;
    if (d <= len) {
      const dx = (q.x - p.x) / len, dy = (q.y - p.y) / len;
      const going = s - DROP_SEC < ROLL_SEC;
      return { x: p.x + dx * d, y: p.y + dy * d, z, turn: rolled, vx: going ? dx * ROLL : 0, vy: going ? dy * ROLL : 0, home: !going };
    }
    d -= len;
  }
  return { ...WAY_HOME.at(-1)!, z: 0, turn: rolled, vx: 0, vy: 0, home: true };
}

interface Dent {
  id: number;
  skin: number;
  x: number;
  y: number;
  at: number;
}

export class FalseMoon {
  readonly dents: Dent[] = [];
  offAt = 0;
  private night = -1;
  private readonly rest = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a !== Clonk.Hit || !moonUp(clockSec) || now - (this.rest.get(w.id) ?? -Infinity) < REST_MS) return;
    this.turn(clockSec);
    if (this.offAt) return;
    this.rest.set(w.id, now);
    const n = this.dents.length;
    // As the seeds sit in a sunflower, so that nobody is on top of anybody
    const a = n * 2.4 + this.night, r = 72 * Math.sqrt((n + 0.8) / MOST);
    const d: Dent = { id: w.id, skin: w.skinIdx, x: Math.round(Math.cos(a) * r), y: Math.round(Math.sin(a) * r), at: Math.round((clockSec + CLONK_SEC) * 100) / 100 };
    this.dents.push(d);
    this.f.tell(this.said(d, Clonk.Hit));
    if (n + 1 < FEWEST || (n + 1 < MOST && hash(this.night + 5, n * 31 + w.id) > ODDS)) return;
    this.offAt = d.at + 0.7;
    this.f.tell(this.off());
  }

  private said(d: Dent, a: Clonk): ToyEvent {
    return { k: "clonk", id: d.id, skin: d.skin, x: 0, y: 0, a, tx: d.x, ty: d.y, at: d.at };
  }

  private off(): ToyEvent {
    return { k: "clonk", id: 0, skin: 0, x: 0, y: 0, a: Clonk.Off, at: this.offAt };
  }

  /** A new moon every time. Somebody makes them. */
  private turn(clockSec: number): void {
    const n = nightOf(clockSec);
    if (n === this.night) return;
    this.night = n;
    this.dents.length = 0;
    this.offAt = 0;
  }

  greet(clockSec: number): ToyEvent[] {
    if (!moonUp(clockSec) || nightOf(clockSec) !== this.night) return [];
    return [...this.dents.map((d) => this.said(d, Clonk.Dent)), ...(this.offAt ? [this.off()] : [])];
  }

  left(id: number): void {
    this.rest.delete(id);
  }
}
