/** A hall with only one thing to do in it (`onerite.ts`): the press, the mezzanine, the roof, the lecture, and so on. */
import { OldHall, type Rite } from "./oldhall";
import type { ToyKind } from "./toys";

export class OneRite extends OldHall {
  protected readonly rites;

  constructor(room: string, kind: ToyKind, rite: Rite) {
    super(room, new Set([kind]));
    this.rites = { [kind]: rite };
  }
}
