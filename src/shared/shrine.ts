/**
 * The hall of the Hakurei Shrine (`shrine.ts`): what one can do in there, one thing at a time. A referee for each, and none
 * of them moves a player: they say what happened, and every browser sees to its own feet.
 */
import type { Tenant } from "./household";
import { Dishes } from "./dishes";
import { loud } from "./dream";
import { Descent } from "./kami";
import { Prayer } from "./prayer";
import { Rafters } from "./roof";
import type { ToyAsk, ToyEvent } from "./toys";

export const HALL = "hakurei_shrine";
export const SHRINE_KINDS: ReadonlySet<string> = new Set(["prayer", "roof", "kami", "dishes"]);
export const inShrine = (roomId: string): boolean => roomId === HALL;

export interface HallField {
  /** Everybody in there who can be seen. */
  souls(): Iterable<Tenant>;
  tell(ev: ToyEvent): void;
  /** Where Reimu stands, if she is in. */
  her(): { x: number; y: number } | null;
  open(x: number, y: number): boolean;
  /** Seconds on the server clock. */
  clock(): number;
  /** One can see from outside that the roof has been mended `n` times. */
  patched(n: number): void;
}

/** What each of them has to be able to do. */
export interface Rite {
  readonly busy: boolean;
  ask(s: Tenant, msg: ToyAsk, now: number): void;
  tick(dt: number, now: number): void;
  greet(now: number): ToyEvent[];
  left(id: number, now: number): void;
}

export class Shrine {
  readonly prayer: Prayer;
  readonly roof: Rafters;
  readonly kami: Descent;
  readonly dishes: Dishes;
  private readonly rites: Readonly<Record<string, Rite>>;

  constructor(f: HallField) {
    const quiet = () => Object.values(this.rites).every((r) => !r.busy);
    this.prayer = new Prayer(f, quiet);
    this.roof = new Rafters(f, quiet);
    this.kami = new Descent(f, quiet);
    this.dishes = new Dishes(f);
    this.rites = { prayer: this.prayer, roof: this.roof, kami: this.kami, dishes: this.dishes };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    this.rites[msg.k]?.ask(s, msg, now);
  }

  /** Somebody has said something. */
  said(s: Tenant, text: string, now: number): void {
    this.roof.said(s, loud(text), now);
  }

  tick(dt: number, now: number): void {
    for (const r of Object.values(this.rites)) r.tick(dt, now);
  }

  greet(now: number): ToyEvent[] {
    return Object.values(this.rites).flatMap((r) => r.greet(now));
  }

  left(id: number, now: number): void {
    for (const r of Object.values(this.rites)) r.left(id, now);
  }
}
