/** The hall of the Hakurei Shrine (`shrine.ts`): what one can do in there, one thing at a time. */
import type { Tenant } from "./household";
import { Dishes } from "./dishes";
import { loud } from "./dream";
import { Descent } from "./kami";
import { OldHall, type RoomField } from "./oldhall";
import { Prayer } from "./prayer";
import { Rafters } from "./roof";

export const HALL = "hakurei_shrine";
export const SHRINE_KINDS: ReadonlySet<string> = new Set(["prayer", "roof", "kami", "dishes"]);
export const inShrine = (roomId: string): boolean => roomId === HALL;

export interface HallField extends RoomField {
  /** One can see from outside that the roof has been mended `n` times. */
  patched(n: number): void;
}

export class Shrine extends OldHall {
  readonly prayer: Prayer;
  readonly roof: Rafters;
  readonly kami: Descent;
  readonly dishes: Dishes;
  protected readonly rites;

  constructor(f: HallField) {
    super(HALL, SHRINE_KINDS);
    this.prayer = new Prayer(f, this.quiet);
    this.roof = new Rafters(f, this.quiet);
    this.kami = new Descent(f, this.quiet);
    this.dishes = new Dishes(f);
    this.rites = { prayer: this.prayer, roof: this.roof, kami: this.kami, dishes: this.dishes };
  }

  override said(s: Tenant, text: string, now: number): void {
    this.roof.said(s, loud(text), now);
  }
}
