/**
 * Keine eats the bus (`eaten.ts`). Ask her out for a bite, and point at something. It has never existed, and whoever was
 * on it has not been informed: they go on along the road, sitting on nothing. After a while it disagrees with her.
 */
import { sampleBusAt } from "./bus_schedule";
import { fakeMoonOn } from "./imperishable";
import { campusDay, campusMinute, DAY_MINUTES } from "./campus_clock";
import { type Body, type CampusField, tenth } from "./field";
import { KEINE } from "./rollcall";
import { BENCHES } from "./strays";
import type { ToyAsk, ToyEvent } from "./toys";

/** After lunch, which was not enough. */
const HUNGRY_FROM = 13 * 60 + 20;
const HUNGRY_UNTIL = 22 * 60;
/** On the evening of a full moon she has marking to do, and on the evening of a false one a village to keep. */
export const BUSY_FROM = 18 * 60 + 30;
export const ASK_REACH = 2.6;
/** How close she has to be to whatever it is. */
export const BITE_REACH = 5.5;
/** How close whoever points has to be to her. */
export const POINT_REACH = 8;
export const GONE_SEC = 40;
const OUT_MS = 80_000;
/** The longest anybody takes to walk back. */
const HOME_MS = 45_000;
const REST_MS = 1400;
/** A bus this close, and she cannot help herself. */
const TEMPTED = 4;
const PACE = 6;
export const MOUTHFULS = 4;

export const enum What {
  Bus = 0,
  Bench = 1,
  /** Whatever player or resident `n` is riding. */
  Ride = 2,
}

export const enum Eat {
  /** Asked for: come along, or that one. Told: she is out with `id`. */
  Point = 1,
  /** `to` is a `What`, `tx` which one, `at` when. */
  Bite = 2,
  /** `to` and `tx` as above: here it is again. */
  Back = 3,
  /** She has gone home. */
  Home = 4,
}

/** One night in three the moon is false. The night after that it is real, and full. */
export function moonNight(clockSec: number): "fake" | "full" | "plain" {
  if (fakeMoonOn(clockSec)) return "fake";
  const m = campusMinute(clockSec);
  return (campusDay(clockSec) - (m < DAY_MINUTES / 4 ? 1 : 0)) % 3 === 1 ? "full" : "plain";
}

export function hungry(clockSec: number): boolean {
  const m = campusMinute(clockSec);
  return m >= HUNGRY_FROM && m < (moonNight(clockSec) === "plain" ? HUNGRY_UNTIL : BUSY_FROM);
}

export interface Prey {
  what: What;
  n: number;
  x: number;
  y: number;
}

/** What she would take from where she is: somebody's ride before a bus, and a bench only if there is nothing better. */
export function preyNear(x: number, y: number, clockSec: number, riders: Iterable<Body>, eaten: (what: What, n: number) => boolean): Prey | null {
  let best: Prey | null = null, near = Infinity;
  const look = (what: What, n: number, px: number, py: number, handicap: number) => {
    const d = Math.hypot(px - x, py - y);
    if (d > BITE_REACH || d + handicap >= near || eaten(what, n)) return;
    near = d + handicap;
    best = { what, n, x: px, y: py };
  };
  for (const b of riders) look(What.Ride, b.id, b.x, b.y, 0);
  for (const i of [0, 1]) {
    const p = sampleBusAt(clockSec, i);
    look(What.Bus, i, p.x, p.y, 0);
  }
  BENCHES.forEach((b, i) => look(What.Bench, i, b.x, b.y, 3));
  return best;
}

interface Eaten {
  what: What;
  n: number;
  at: number;
}

export class Appetite {
  readonly eaten: Eaten[] = [];
  private keine = 0;
  private leader = 0;
  private until = 0;
  private bitAt = -Infinity;
  private bites = 0;
  private sentAt = 0;
  private going = false;

  constructor(private readonly f: CampusField) {}

  private readonly has = (what: What, n: number): boolean => this.eaten.some((e) => e.what === what && e.n === n);

  private riders(k: Body): Body[] {
    return this.f.near(k.x, k.y, BITE_REACH).filter((b) => b.id !== k.id && this.f.rides(b.id));
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a !== Eat.Point || !hungry(clockSec)) return;
    const k = this.f.find("keine");
    if (!k) return;
    const d = Math.hypot(k.x - w.x, k.y - w.y);
    if (!this.keine) {
      if (this.going || d > ASK_REACH || !this.f.coax(k.id, Math.round(w.x), Math.round(w.y), PACE)) return;
      this.keine = k.id;
      this.leader = w.id;
      this.until = now + OUT_MS;
      this.bites = 0;
      this.bitAt = now;
      this.f.tell({ k: "eat", id: w.id, skin: w.skinIdx, x: tenth(k.x), y: tenth(k.y), a: Eat.Point, to: k.id });
      return;
    }
    if (d > POINT_REACH || now - this.bitAt < REST_MS) return;
    const p = preyNear(k.x, k.y, clockSec, this.riders(k), this.has);
    if (p) this.bite(k, p, clockSec, now);
  }

  private bite(k: Body, p: Prey, clockSec: number, now: number): void {
    this.bitAt = now;
    this.bites++;
    const at = Math.round(clockSec * 100) / 100;
    this.eaten.push({ what: p.what, n: p.n, at });
    this.f.tell({ k: "eat", id: k.id, skin: k.skinIdx, x: tenth(p.x), y: tenth(p.y), a: Eat.Bite, to: p.what, tx: p.n, at });
  }

  private back(i: number): void {
    const [e] = this.eaten.splice(i, 1);
    this.f.tell({ k: "eat", id: 0, skin: 0, x: KEINE.x, y: KEINE.y, a: Eat.Back, to: e!.what, tx: e!.n });
  }

  tick(clockSec: number, now: number): void {
    for (let i = this.eaten.length - 1; i >= 0; i--) {
      const e = this.eaten[i]!;
      // What nobody sits on any more has nobody to surprise
      if (clockSec - e.at >= GONE_SEC || (e.what === What.Ride && !this.f.rides(e.n))) this.back(i);
    }
    if (this.going) return this.lead(now);
    if (!this.keine) return;
    const k = this.f.at(this.keine), w = this.f.at(this.leader);
    if (!k || !w || now > this.until || this.bites >= MOUTHFULS || !hungry(clockSec) || Math.hypot(k.x - w.x, k.y - w.y) > 22) return this.home(now);
    if (now - this.bitAt > REST_MS * 2) for (const i of [0, 1]) {
      const p = sampleBusAt(clockSec, i);
      if (Math.hypot(p.x - k.x, p.y - k.y) > TEMPTED || this.has(What.Bus, i)) continue;
      this.bite(k, { what: What.Bus, n: i, x: p.x, y: p.y }, clockSec, now);
      break;
    }
    if (now - this.sentAt < 400 || Math.hypot(k.x - w.x, k.y - w.y) < 2.2) return;
    this.sentAt = now;
    this.f.coax(k.id, Math.round(w.x), Math.round(w.y), PACE);
  }

  private home(now: number): void {
    this.f.tell({ k: "eat", id: this.keine, skin: 0, x: KEINE.x, y: KEINE.y, a: Eat.Home });
    this.going = true;
    this.until = now + HOME_MS;
  }

  private lead(now: number): void {
    const k = this.f.at(this.keine);
    if (k && Math.hypot(k.x - KEINE.x, k.y - KEINE.y) > 0.02) {
      // Shut in somewhere, she goes by way of never having left
      if (now > this.until) this.f.place(k.id, KEINE.x, KEINE.y);
      if (now - this.sentAt < 900) return;
      this.sentAt = now;
      this.f.coax(k.id, KEINE.x, KEINE.y, PACE);
      return;
    }
    if (k) this.f.dismiss(k.id);
    this.going = false;
    this.keine = 0;
  }

  /** For whoever turns up while something is missing. */
  greet(): ToyEvent[] {
    return this.eaten.map((e) => ({ k: "eat" as const, id: 0, skin: 0, x: KEINE.x, y: KEINE.y, a: Eat.Bite, to: e.what, tx: e.n, at: e.at }));
  }
}
