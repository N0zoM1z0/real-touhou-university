/**
 * The village that was never there (`village.ts`). On the night of the false moon Keine eats the Human Village, so that
 * nobody can do anything to it. There is grass. Every wall is where it was. One finds them with one's nose.
 */
import { campusMinute } from "./campus_clock";
import { type Body, type CampusField } from "./field";
import { fakeMoonOn, NIGHT_UNTIL } from "./imperishable";
import type { ToyAsk } from "./toys";

const GONE_FROM = 20 * 60;
/** Where there is only grass, in tiles. Mystia's stall and Kourindou stand outside it. She was not asked to eat those. */
export const VILLAGE = { x0: -4, y0: -25, x1: 13, y1: -9 } as const;
/** Houses with somebody in them, in the order of `to`. */
export const HOUSES = ["bldg_hieda", "bldg_16", "bldg_festival_yagura"] as const;
/** Where each stands, by its door. */
export const HOUSE_AT: ReadonlyArray<{ x: number; y: number }> = [{ x: 8, y: -11 }, { x: 8, y: -20 }, { x: 0, y: -24 }];
export const KNOCK_REACH = 4.2;
const KNOCK_MS = 900;
/** They stop answering, and start again. */
export const ANSWERS = 5;

export function villageGone(clockSec: number): boolean {
  if (!fakeMoonOn(clockSec)) return false;
  const m = campusMinute(clockSec);
  return m >= GONE_FROM || m < NIGHT_UNTIL;
}

export const inVillage = (x: number, y: number): boolean => x >= VILLAGE.x0 && x <= VILLAGE.x1 && y >= VILLAGE.y0 && y <= VILLAGE.y1;

/** Nobody is at home, and says so. */
export class Doors {
  private readonly count: number[] = HOUSES.map(() => 0);
  private readonly at: number[] = HOUSES.map(() => -Infinity);

  constructor(private readonly f: CampusField) {}

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    const i = msg.to ?? -1, h = HOUSE_AT[i];
    if (!h || !villageGone(clockSec) || Math.hypot(h.x - w.x, h.y - w.y) > KNOCK_REACH || now - this.at[i]! < KNOCK_MS) return;
    // Left alone for a while, they forget how many times it was
    if (now - this.at[i]! > 60_000) this.count[i] = 0;
    this.at[i] = now;
    this.f.tell({ k: "knock", id: w.id, skin: w.skinIdx, x: h.x, y: h.y, to: i, a: this.count[i]!++ % ANSWERS });
  }
}
