/** What the terminal knows about the campus outside, and what it can do to it. `window.ts` fills this in. */
import type { Answer } from "../../shared/hands";
import type { Unit } from "../outings";

export interface Somebody {
  pid: number;
  char: string;
  name: string;
  x: number;
  y: number;
  doing: string;
  /** Out there with us, at `x`, `y`. Otherwise only known to exist. */
  here: boolean;
  /** What is the matter with them. */
  ails: readonly string[];
}

export interface Place {
  file: string;
  name: string;
  x: number;
  y: number;
}

export interface Campus {
  name(): string;
  room(): string;
  at(): { x: number; y: number };
  people(): Somebody[];
  students(): string[];
  day(): number;
  minute(): number;
  moon(): "fake" | "full" | "plain";
  /** The day is white. */
  white(): boolean;
  /** It is that time of the year. */
  yule(): boolean;
  /** How many ms until the year turns, or since it has, and which year comes in. Null when nobody is counting. */
  turn(): { left: number; year: number } | null;
  /** It comes down for a while, on this screen. */
  snow(): void;
  places(): Place[];
  houses(): Array<{ file: string; name: string; x: number; y: number; home: boolean; up: boolean }>;
  wake(i: number): void;
  sit(i: number): void;
  report(): void;
  /** Whatever is going on out there. */
  units(): Unit[];
  /** What is the matter with us. */
  ails(): readonly string[];
  /** All of it stops. Once a day, if at all. */
  crash(): void;
  /** Through a gap, to the nearest free tile. False if this is no moment for it. */
  gap(x: number, y: number): boolean;
  /** Rinnosuke's television: on, or if it was, off. */
  television(): void;
  fireworks(n: number): void;
  shake(): void;
  stopTime(): void;
  /** Off the ground for a while. False if there is no ground to be off. */
  weightless(): boolean;
  /** Nothing out there exists, on this screen, until somebody eats something else. */
  unmake(on: boolean): void;
  sky(minute: number | null): void;
  note(text: string): void;
  /** Resident, friend or oneself, by whatever they are called. */
  who(name: string): Person | null;
  /** What the server made of it. */
  haul(p: Person, x: number, y: number): Promise<Answer>;
  pipe(from: Person, to: Person): Promise<Answer>;
  signal(p: Person, n: number): Promise<Answer>;
  fork(): Promise<Answer>;
  train(): Promise<Answer>;
  /** Let the crack in the ground close, if there is one. */
  mend(): void;
  /** Said by them, and heard by us alone. */
  mutter(p: Person, text: string): void;
  /** In the chat, for everybody. */
  hail(text: string): void;
  /** Others with a terminal open just now. */
  typing(): string[];
  /** Somebody else has a hand on the keyboard as well. */
  haunt(): void;
}

export interface Person {
  /** For the server (`shared/hands.ts`). */
  to: number;
  char: string;
  name: string;
  /** Not a resident. */
  real: boolean;
}
