/** What the terminal knows about the campus outside, and what it can do to it. `window.ts` fills this in. */
export interface Somebody {
  pid: number;
  char: string;
  name: string;
  x: number;
  y: number;
  doing: string;
  /** Out there with us, at `x`, `y`. Otherwise only known to exist. */
  here: boolean;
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
  places(): Place[];
  houses(): Array<{ file: string; name: string; x: number; y: number; home: boolean; up: boolean }>;
  wake(i: number): void;
  sit(i: number): void;
  report(): void;
  /** Through a gap, to the nearest free tile. False if this is no moment for it. */
  gap(x: number, y: number): boolean;
  fireworks(n: number): void;
  shake(): void;
  stopTime(): void;
  /** Off the ground for a while. False if there is no ground to be off. */
  weightless(): boolean;
  /** Nothing out there exists, on this screen, until somebody eats something else. */
  unmake(on: boolean): void;
  sky(minute: number | null): void;
  note(text: string): void;
}
