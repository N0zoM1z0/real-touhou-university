/**
 * The household of Eientei (`household.ts`): nine earth rabbits with a day of their own, a floor to polish, a room full of
 * pillows, bandages, and four seconds that Kaguya would like to see again. One referee for each. None of them moves a
 * player: they say what happened, and every browser sees to its own feet.
 */
import { Cloth } from "./cloth";
import { Hares } from "./hares";
import { Keeps } from "./keeps";
import { GARDEN } from "./lost";
import { CORRIDOR } from "./moon";
import { FUTONS, Pillows } from "./pillows";
import type { ToyAsk, ToyEvent } from "./toys";
import { Wraps } from "./wraps";

export const HOUSE_KINDS: ReadonlySet<string> = new Set(["hare", "cloth", "pillow", "wrap", "oops", "again"]);

export function inHouse(roomId: string): boolean {
  return roomId === GARDEN || roomId === CORRIDOR || roomId === FUTONS;
}

export interface Tenant {
  readonly id: number;
  readonly skinIdx: number;
  readonly roomId: string;
  readonly x: number;
  readonly y: number;
  readonly dir: number;
}

export interface HouseField {
  /** Everybody in there who can be seen. */
  souls(roomId: string): Iterable<Tenant>;
  tell(roomId: string, ev: ToyEvent): void;
  /** Where one of the family is standing in the garden, if they are in. */
  host(charId: "reisen" | "kaguya"): { x: number; y: number } | null;
}

/** What goes wrong in the garden, and who for. Kaguya is watching. */
export const enum Oops {
  /** Off the loose stone and into the pond. */
  Slip = 0,
  /** Down Tewi's hole. */
  Fall = 1,
  /** Unwound. */
  Spin = 2,
  /** Run over by somebody's past. */
  Knock = 3,
  Hop = 4,
}
export const OOPSES = 5;
/** The third stone out. Everybody who lives here knows. */
export const LOOSE = { x: 23, y: 9 } as const;
const OOPS_MS = 500;

export class Household {
  readonly hares: Hares;
  readonly cloth: Cloth;
  readonly pillows: Pillows;
  readonly wraps: Wraps;
  readonly keeps: Keeps;
  private readonly oopsAt = new Map<number, number>();

  constructor(private readonly f: HouseField) {
    this.hares = new Hares(f);
    this.cloth = new Cloth(f);
    this.pillows = new Pillows(f, (id, skin) => this.cloth.punish(id, skin));
    this.wraps = new Wraps(f, (id, now) => this.keeps.mark(id, Oops.Spin, now));
    this.keeps = new Keeps(f);
  }

  ask(s: Tenant, msg: ToyAsk, clockSec: number, now: number): void {
    const a = typeof msg.a === "number" ? msg.a | 0 : -1;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    if (msg.k === "hare") this.hares.ask(s, a, now);
    else if (msg.k === "cloth") this.cloth.ask(s, a, to, clockSec, now);
    else if (msg.k === "pillow") this.pillows.ask(s, a, now);
    else if (msg.k === "wrap") this.wraps.ask(s, a, to, now);
    else if (msg.k === "again") this.keeps.ask(s, clockSec, now);
    else if (msg.k === "oops" && a >= 0 && a < OOPSES && a !== Oops.Spin && s.roomId === GARDEN) {
      if (now - (this.oopsAt.get(s.id) ?? -Infinity) < OOPS_MS) return;
      this.oopsAt.set(s.id, now);
      this.keeps.mark(s.id, a, now);
      this.f.tell(GARDEN, { k: "oops", id: s.id, skin: s.skinIdx, x: Math.round(s.x * 10) / 10, y: Math.round(s.y * 10) / 10, a });
    }
  }

  /** What somebody who has just walked in ought to know. */
  greet(roomId: string, now: number): ToyEvent[] {
    if (roomId === GARDEN) return [...this.hares.greet(), ...this.wraps.greet(), ...this.keeps.greet()];
    return roomId === CORRIDOR ? this.cloth.greet(now) : roomId === FUTONS ? this.pillows.greet(now) : [];
  }

  /** Out of this room, by whatever way, and into `next`. */
  left(id: number, roomId: string, next: string): void {
    if (roomId === GARDEN) {
      this.hares.left(id);
      this.wraps.left(id);
      this.keeps.left(id);
      this.oopsAt.delete(id);
    } else if (roomId === CORRIDOR) this.cloth.left(id);
    else if (roomId === FUTONS) {
      this.pillows.left(id);
      // Whoever goes home instead of standing in the corridor has got away with it
      if (next !== CORRIDOR) this.cloth.left(id);
    }
  }

  tick(dt: number, clockSec: number, now: number): void {
    this.hares.tick(clockSec, now);
    this.cloth.tick(now);
    this.pillows.tick(dt, now);
    this.wraps.tick(now);
    this.keeps.tick(now);
  }
}
