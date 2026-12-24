/**
 * The Scarlet Devil Mansion (`mansion.ts`): ten rooms, and one referee for each thing that goes on in them. As at
 * Eientei, none of them moves a player: they say what happened, and every browser sees to its own feet.
 */
import { Bats } from "./bats";
import { Dinner } from "./dinner";
import { Doom, Fate } from "./fate";
import { Fold } from "./fold";
import type { Tenant } from "./household";
import { Mirror } from "./mirror";
import { Letters, Word } from "./letters";
import { Nobody } from "./nobody";
import { Dark } from "./orb";
import { Paper } from "./paper";
import type { ToyAsk, ToyEvent } from "./toys";
import { Returns } from "./trolley";
import { Ball } from "./waltz";

export const HALL = "sdm_hall";
export const GALLERY = "sdm_gallery";
export const DINING = "sdm_dining";
export const KITCHEN = "sdm_kitchen";
/** Below the reading hall, and a good deal larger. */
export const STACKS = "sdm_stacks";
/** Behind the door that is never opened. */
export const VAULT = "sdm_vault";

export const MANSION_KINDS: ReadonlySet<string> = new Set(["fold", "dinner", "mirror", "word", "page", "shelf", "doom", "none", "bats", "orb", "waltz"]);

/** Remilia's, down the left-hand stairs. */
export const SALON = "sdm_salon";
/** Flandre's, down the right-hand ones. It locks from both sides. */
export const CELLAR = "sdm_cellar";

/** At the top of the stairs. */
export const BALLROOM = "sdm_ballroom";
/** Not a room at all: outside its window, some way up. */
export const OVER = "sdm_over";
export const PANE = "window";
export const SHORE = "shore";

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
  readonly fate: Fate;
  readonly nobody: Nobody;
  readonly bats: Bats;
  readonly ball: Ball;
  readonly dark: Dark;
  private clock = 0;

  constructor(f: MansionField) {
    this.fold = new Fold(f);
    this.dinner = new Dinner(f);
    this.mirror = new Mirror(f);
    this.letters = new Letters(f);
    this.paper = new Paper(f);
    this.returns = new Returns(f);
    this.bats = new Bats(f, (id) => !this.busy(id) && !this.paper.is(id) && !this.fate.has(id));
    this.nobody = new Nobody(f, (id) => !this.bats.is(id));
    this.ball = new Ball(f, (id) => !this.bats.is(id) && !this.paper.is(id));
    this.dark = new Dark(f, () => this.ball.running);
    this.fate = new Fate(f, { flat: (id) => this.paper.is(id), bats: (id) => this.bats.is(id), busy: (id) => this.busy(id) });
  }

  /** In something, on something, or framed. */
  private busy(id: number): boolean {
    return this.mirror.has(id) || this.dinner.has(id) || this.returns.has(id) || this.nobody.has(id) || this.ball.has(id);
  }

  ask(s: Tenant, msg: ToyAsk, clockSec: number, now: number): void {
    const a = typeof msg.a === "number" ? msg.a | 0 : -1;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    if (msg.k === "bats") return this.bats.ask(s, a, to, clockSec);
    // Bats have no hands
    if (this.bats.is(s.id) && !(msg.k === "doom" && a === Doom.Told)) return;
    if (msg.k === "fold") this.fold.ask(s, a, to, clockSec, now);
    else if (msg.k === "dinner") this.dinner.ask(s, a, to, clockSec);
    else if (msg.k === "mirror") this.mirror.ask(s, a, to, clockSec);
    else if (msg.k === "word" && a === Word.Dig) this.letters.dig(s, clockSec);
    else if (msg.k === "page") this.paper.ask(s, a, to, clockSec);
    else if (msg.k === "shelf") this.returns.ask(s, a, to, clockSec);
    else if (msg.k === "doom") this.fate.ask(s, a, to, clockSec);
    else if (msg.k === "none") this.nobody.ask(s, a, clockSec);
    else if (msg.k === "orb") this.dark.ask(s, a, clockSec);
    else if (msg.k === "waltz") this.ball.ask(s, a, clockSec);
  }

  /** Said aloud, and heard. */
  said(s: Tenant, text: string, clockSec: number): void {
    this.letters.say(s, text, clockSec);
  }

  /** That door is not for people as thick as this. */
  bars(id: number, portalId: string): boolean {
    return portalId === CRACK ? !this.paper.is(id) : portalId === PANE && this.ball.bars(id);
  }

  /** And these one need not be standing at. */
  anywhere(id: number, portalId: string): boolean {
    return portalId === SHORE || (portalId === PANE && this.ball.thrown(id));
  }

  /** Through a door, and into `s.roomId`. */
  came(s: Tenant, clockSec: number): void {
    if (s.roomId === GALLERY) this.fold.came(s);
    else if (s.roomId === DINING) this.dinner.came(s, clockSec);
    this.paper.came(s);
    this.fate.came(s, clockSec);
    this.bats.came(s);
  }

  greet(roomId: string): ToyEvent[] {
    const own = roomId === GALLERY ? this.fold.greet() : roomId === DINING ? this.dinner.greet() : roomId === HALL ? this.mirror.greet() : roomId === CELLAR ? this.nobody.greet() : roomId === BALLROOM ? this.ball.greet() : [];
    return [...own, ...this.letters.greet(roomId), ...this.returns.greet(roomId), ...this.paper.greet(roomId), ...this.fate.greet(roomId), ...this.bats.greet(roomId)];
  }

  left(id: number, roomId: string, next: string): void {
    if (roomId === GALLERY) this.fold.left(id, next);
    else if (roomId === HALL) this.mirror.left(id);
    this.dinner.left(id, next);
    this.letters.left(id, roomId);
    this.returns.left(id);
    this.paper.left(id, roomId, next);
    this.fate.left(id);
    this.bats.left(id, roomId, next, this.clock);
    if (roomId === CELLAR) this.nobody.left(id);
    this.ball.left(id, next);
    this.dark.left(id);
  }

  /** Hung up, for good. */
  gone(id: number): void {
    this.fate.gone(id);
  }

  tick(clockSec: number): void {
    this.clock = clockSec;
    this.dinner.tick(clockSec);
    this.mirror.tick(clockSec);
    this.letters.tick(clockSec);
    this.paper.tick(clockSec);
    this.returns.tick(clockSec);
    this.fate.tick(clockSec);
    this.nobody.tick(clockSec);
    this.bats.tick(clockSec);
    this.ball.tick(clockSec);
  }
}
