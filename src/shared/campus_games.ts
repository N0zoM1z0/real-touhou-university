/** Everything that makes it a university (`campus_games.ts`): one referee each, and one campus for all of them. */
import { Bodies } from "./bodies";
import { BorrowingRace } from "./borrow";
import { Cheers } from "./cheer";
import type { Body, CampusField } from "./field";
import { GroupProject } from "./project";
import { Register } from "./rollcall";
import type { ToyAsk, ToyEvent } from "./toys";

export const GAME_KINDS: ReadonlySet<string> = new Set(["borrow", "roll", "cheer", "project", "swap"]);
/** Heard all over the campus. The rest is only told to whoever can see it. */
export const FAR_KINDS: ReadonlySet<string> = new Set(["borrow", "swap"]);

export class CampusGames {
  readonly bodies: Bodies;
  readonly register: Register;
  readonly cheers: Cheers;
  readonly race: BorrowingRace;
  readonly project: GroupProject;

  constructor(field: CampusField) {
    this.bodies = new Bodies(field);
    this.register = new Register(field);
    this.cheers = new Cheers(field);
    // Whoever is in Yuyuko's body has died, as far as a slip of paper is concerned
    this.race = new BorrowingRace({ ...field, charOf: (id) => field.charOf(id, this.bodies.worn.get(id)?.skin) });
    this.project = new GroupProject(field);
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.k === "borrow") this.race.ask(w, msg, clockSec, now);
    else if (msg.k === "roll") this.register.here(w, clockSec, now);
    else if (msg.k === "cheer") this.cheers.ask(w, msg.a ?? 0, now);
    else if (msg.k === "project") this.project.ask(w, msg, now);
    else if (msg.k === "swap") this.bodies.ask(w, msg, now);
  }

  tick(dt: number, clockSec: number, now: number): void {
    this.bodies.tick(now);
    this.register.tick(clockSec);
    this.cheers.tick(now);
    this.race.tick(now);
    this.project.tick(dt, now);
  }

  greet(now: number): ToyEvent[] {
    return this.bodies.greet(now);
  }

  left(id: number, now: number): void {
    this.bodies.left(id);
    this.cheers.left(id, now);
    this.race.left(id);
    this.project.left(id);
  }
}
