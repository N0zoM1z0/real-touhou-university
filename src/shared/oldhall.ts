/**
 * One of the old halls with something to do in it (`oldhall.ts`): the shrine, Suzunaan, the Hieda house. One thing goes on
 * at a time, and there is a referee for each. None of them moves a player: they say what happened, and every browser sees
 * to its own feet.
 */
import type { Tenant } from "./household";
import type { ToyAsk, ToyEvent } from "./toys";

export interface RoomField {
  /** Everybody in there who can be seen. */
  souls(): Iterable<Tenant>;
  tell(ev: ToyEvent): void;
  /** Where that resident stands, if they are in. */
  at(charId: string): { x: number; y: number } | null;
  open(x: number, y: number): boolean;
  /** Seconds on the server clock. */
  clock(): number;
}

/** What each of them has to be able to do. */
export interface Rite {
  readonly busy: boolean;
  ask(s: Tenant, msg: ToyAsk, now: number): void;
  tick(dt: number, now: number): void;
  greet(now: number): ToyEvent[];
  left(id: number, now: number): void;
}

export abstract class OldHall {
  protected abstract readonly rites: Readonly<Record<string, Rite>>;

  constructor(readonly room: string, readonly kinds: ReadonlySet<string>) {}

  protected readonly quiet = (): boolean => Object.values(this.rites).every((r) => !r.busy);

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    this.rites[msg.k]?.ask(s, msg, now);
  }

  /** Somebody has said something. */
  said(_s: Tenant, _text: string, _now: number): void {}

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
