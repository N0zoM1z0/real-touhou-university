/** What a campus game needs to know about the campus (`field.ts`). `TownRoomEngine` answers all of it once, for all of them. */
import type { Dir } from "./protocol";
import type { ToyEvent } from "./toys";

export interface Body {
  readonly id: number;
  readonly skinIdx: number;
  readonly x: number;
  readonly y: number;
  readonly dir?: Dir;
  /** Who somebody in a disguise really looks like. */
  readonly under?: number;
}

export interface Resident extends Body {
  readonly charId: string;
}

export interface CampusField {
  /** Everybody out of doors who is really here. */
  players(): Body[];
  /** Residents out of doors who could be asked for something. */
  free(): Resident[];
  /** Everybody within `r`, on their feet or in somebody's barrow. */
  near(x: number, y: number, r: number): Body[];
  /** A resident who is out and about, or at their post. */
  find(charId: string): Resident | null;
  /** As `find`, and has them out of the house if need be. Null if there is somebody in there with them. */
  fetch(charId: string): Resident | null;
  /** Whoever that is, if they are out of doors. */
  at(id: number): Body | null;
  /** Whose looks somebody has (or whoever has look `skin`), as a character id. */
  charOf(id: number, skin?: number): string;
  send(id: number, x: number, y: number, pace: number): void;
  dismiss(id: number): void;
  /** As `send`, and also for those who have a post to keep. Whoever asks sees them home. False if they are busy. */
  coax(id: number, x: number, y: number, pace: number): boolean;
  /** Sitting on something that moves, and not only being carried along by it. */
  rides(id: number): boolean;
  /** A resident who always stands in one place. */
  posted(id: number): boolean;
  open(x: number, y: number): boolean;
  wet(x: number, y: number): boolean;
  /** There is something standing on this ground now, or (false) nothing any more. */
  cover(tiles: ReadonlyArray<{ readonly x: number; readonly y: number }>, on: boolean): void;
  /** Where somebody has to be able to stand: posts, stops and wherever people are always going. */
  posts(): ReadonlyArray<{ readonly x: number; readonly y: number }>;
  /** Somewhere else, all at once. Residents only: a browser moves its own player. */
  place(id: number, x: number, y: number): void;
  /** Off their feet, and moved by `carry` until they are put down. */
  lift(id: number, posted?: boolean): boolean;
  carry(id: number, x: number, y: number): void;
  drop(id: number): void;
  /** The other way round. Residents only. */
  face(id: number, dir: Dir): void;
  /** To everybody who can see it. */
  tell(ev: ToyEvent): void;
  /** To one player, wherever they are. */
  whisper(id: number, ev: ToyEvent): void;
}

export const tenth = (n: number): number => Math.round(n * 10) / 10;

export function hash(a: number, b: number): number {
  let h = Math.imul(a + 1013, 374761393) ^ Math.imul(b + 7919, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
