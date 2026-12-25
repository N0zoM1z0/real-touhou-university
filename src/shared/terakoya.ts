/** The Hieda hall (`terakoya.ts`): what one can do in there once lessons are over, one thing at a time. */
import type { Tenant } from "./household";
import { Cards } from "./karuta";
import { Mystery } from "./novel";
import { OldHall, type RoomField } from "./oldhall";

export const CLASSROOM = "hieda_history_hall";
export const CLASSROOM_KINDS: ReadonlySet<string> = new Set(["karuta", "novel"]);
export const inClassroom = (roomId: string): boolean => roomId === CLASSROOM;
/** The rack with the long scroll in it (`scroll.ts`), which is not for indoors. */
export const LONG_ONE = { x: 2, y: 2 } as const;
export const LONG_REACH = 1.6;

export interface ClassField extends RoomField {
  /** A card has gone out through the door. */
  fling(by: Tenant, dx: number, dy: number): void;
}

export class Terakoya extends OldHall {
  readonly cards: Cards;
  readonly novel: Mystery;
  protected readonly rites;

  constructor(f: ClassField) {
    super(CLASSROOM, CLASSROOM_KINDS);
    this.cards = new Cards(f, this.quiet, (by, dx, dy) => by && f.fling(by, dx, dy));
    this.novel = new Mystery(f, this.quiet);
    this.rites = { karuta: this.cards, novel: this.novel };
  }
}
