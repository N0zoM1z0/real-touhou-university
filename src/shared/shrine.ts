/**
 * The hall of the Hakurei Shrine (`shrine.ts`): what one can do in there, one thing at a time. A referee for each, and none
 * of them moves a player: they say what happened, and every browser sees to its own feet.
 */
import type { Tenant } from "./household";
import { Prayer } from "./prayer";
import type { ToyAsk, ToyEvent } from "./toys";

export const HALL = "hakurei_shrine";
export const SHRINE_KINDS: ReadonlySet<string> = new Set(["prayer"]);
export const inShrine = (roomId: string): boolean => roomId === HALL;

export interface HallField {
  /** Everybody in there who can be seen. */
  souls(): Iterable<Tenant>;
  tell(ev: ToyEvent): void;
  /** Where Reimu stands, if she is in. */
  her(): { x: number; y: number } | null;
  open(x: number, y: number): boolean;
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
  private readonly rites: Readonly<Record<string, Rite>>;

  constructor(f: HallField) {
    const quiet = () => Object.values(this.rites).every((r) => !r.busy);
    this.prayer = new Prayer(f, quiet);
    this.rites = { prayer: this.prayer };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    this.rites[msg.k]?.ask(s, msg, now);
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
