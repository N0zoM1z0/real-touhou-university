/**
 * The Scarlet Devil Mansion (`mansion.ts`): six rooms so far, and one referee for each thing that goes on in them. As at
 * Eientei, none of them moves a player: they say what happened, and every browser sees to its own feet.
 */
import { Dinner } from "./dinner";
import { Fold } from "./fold";
import type { Tenant } from "./household";
import { Mirror } from "./mirror";
import { Letters, Word } from "./letters";
import { Paper } from "./paper";
import type { ToyAsk, ToyEvent } from "./toys";
import { Returns } from "./trolley";

export const HALL = "sdm_hall";
export const GALLERY = "sdm_gallery";
export const DINING = "sdm_dining";
export const KITCHEN = "sdm_kitchen";
/** Below the reading hall, and a good deal larger. */
export const STACKS = "sdm_stacks";
/** Behind the door that is never opened. */
export const VAULT = "sdm_vault";

export const MANSION_KINDS: ReadonlySet<string> = new Set(["fold", "dinner", "mirror", "word", "page", "shelf"]);

/** The gap under the vault door. */
export const CRACK = "crack";

export const inMansion = (roomId: string): boolean => roomId.startsWith("sdm_");

export interface MansionField {
  /** Everybody in there who can be seen. */
  souls(roomId: string): Iterable<Tenant>;
  tell(roomId: string, ev: ToyEvent): void;
  /** Whether there is floor at that tile. */
  open(roomId: string, x: number, y: number): boolean;
  readonly rooms: readonly string[];
  /** Where one of the family is standing in that room, if they are. */
  host(roomId: string, charId: string): { x: number; y: number } | null;
}

export class Mansion {
  readonly fold: Fold;
  readonly dinner: Dinner;
  readonly mirror: Mirror;
  readonly letters: Letters;
  readonly paper: Paper;
  readonly returns: Returns;

  constructor(f: MansionField) {
    this.fold = new Fold(f);
    this.dinner = new Dinner(f);
    this.mirror = new Mirror(f);
    this.letters = new Letters(f);
    this.paper = new Paper(f);
    this.returns = new Returns(f);
  }

  ask(s: Tenant, msg: ToyAsk, clockSec: number, now: number): void {
    const a = typeof msg.a === "number" ? msg.a | 0 : -1;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    if (msg.k === "fold") this.fold.ask(s, a, to, clockSec, now);
    else if (msg.k === "dinner") this.dinner.ask(s, a, to, clockSec);
    else if (msg.k === "mirror") this.mirror.ask(s, a, to, clockSec);
    else if (msg.k === "word" && a === Word.Dig) this.letters.dig(s, clockSec);
    else if (msg.k === "page") this.paper.ask(s, a, to, clockSec);
    else if (msg.k === "shelf") this.returns.ask(s, a, to, clockSec);
  }

  /** Said aloud, and heard. */
  said(s: Tenant, text: string, clockSec: number): void {
    this.letters.say(s, text, clockSec);
  }

  /** That door is not for people as thick as this. */
  bars(id: number, portalId: string): boolean {
    return portalId === CRACK && !this.paper.is(id);
  }

  /** Through a door, and into `s.roomId`. */
  came(s: Tenant, clockSec: number): void {
    if (s.roomId === GALLERY) this.fold.came(s);
    else if (s.roomId === DINING) this.dinner.came(s, clockSec);
    this.paper.came(s);
  }

  greet(roomId: string): ToyEvent[] {
    const own = roomId === GALLERY ? this.fold.greet() : roomId === DINING ? this.dinner.greet() : roomId === HALL ? this.mirror.greet() : [];
    return [...own, ...this.letters.greet(roomId), ...this.returns.greet(roomId), ...this.paper.greet(roomId)];
  }

  left(id: number, roomId: string, next: string): void {
    if (roomId === GALLERY) this.fold.left(id, next);
    else if (roomId === HALL) this.mirror.left(id);
    this.dinner.left(id, next);
    this.letters.left(id, roomId);
    this.returns.left(id);
    this.paper.left(id, roomId, next);
  }

  tick(clockSec: number): void {
    this.dinner.tick(clockSec);
    this.mirror.tick(clockSec);
    this.letters.tick(clockSec);
    this.paper.tick(clockSec);
    this.returns.tick(clockSec);
  }
}
