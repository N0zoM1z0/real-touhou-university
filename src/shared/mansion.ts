/**
 * The Scarlet Devil Mansion (`mansion.ts`): four rooms so far, and one referee for each thing that goes on in them. As at
 * Eientei, none of them moves a player: they say what happened, and every browser sees to its own feet.
 */
import { Dinner } from "./dinner";
import { Fold } from "./fold";
import type { Tenant } from "./household";
import { Mirror } from "./mirror";
import type { ToyAsk, ToyEvent } from "./toys";

export const HALL = "sdm_hall";
export const GALLERY = "sdm_gallery";
export const DINING = "sdm_dining";
export const KITCHEN = "sdm_kitchen";

export const MANSION_KINDS: ReadonlySet<string> = new Set(["fold", "dinner", "mirror"]);

export const inMansion = (roomId: string): boolean => roomId.startsWith("sdm_");

export interface MansionField {
  /** Everybody in there who can be seen. */
  souls(roomId: string): Iterable<Tenant>;
  tell(roomId: string, ev: ToyEvent): void;
  /** Where one of the family is standing in that room, if they are. */
  host(roomId: string, charId: string): { x: number; y: number } | null;
}

export class Mansion {
  readonly fold: Fold;
  readonly dinner: Dinner;
  readonly mirror: Mirror;

  constructor(f: MansionField) {
    this.fold = new Fold(f);
    this.dinner = new Dinner(f);
    this.mirror = new Mirror(f);
  }

  ask(s: Tenant, msg: ToyAsk, clockSec: number, now: number): void {
    const a = typeof msg.a === "number" ? msg.a | 0 : -1;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    if (msg.k === "fold") this.fold.ask(s, a, to, clockSec, now);
    else if (msg.k === "dinner") this.dinner.ask(s, a, to, clockSec);
    else if (msg.k === "mirror") this.mirror.ask(s, a, to, clockSec);
  }

  /** Through a door, and into `s.roomId`. */
  came(s: Tenant, clockSec: number): void {
    if (s.roomId === GALLERY) this.fold.came(s);
    else if (s.roomId === DINING) this.dinner.came(s, clockSec);
  }

  greet(roomId: string): ToyEvent[] {
    return roomId === GALLERY ? this.fold.greet() : roomId === DINING ? this.dinner.greet() : roomId === HALL ? this.mirror.greet() : [];
  }

  left(id: number, roomId: string, next: string): void {
    if (roomId === GALLERY) this.fold.left(id, next);
    else if (roomId === HALL) this.mirror.left(id);
    this.dinner.left(id, next);
  }

  tick(clockSec: number): void {
    this.dinner.tick(clockSec);
    this.mirror.tick(clockSec);
  }
}
