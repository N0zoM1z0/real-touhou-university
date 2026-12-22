/**
 * The Bamboo Forest of the Lost, from the inside (`lost.ts`). Four clearings in a row, each a room of its own with a way
 * out on every side. One side leads on, the side you came by leads back, and any other brings you in again opposite to
 * where you left. Which is which depends on the day, and is worked out here for the server and for every browser.
 */
export type Side = "n" | "e" | "s" | "w";

export const CLEARINGS = ["lost_1", "lost_2", "lost_3", "lost_4"] as const;
export const GARDEN = "eientei_garden";
export const LOST_W = 34;
export const LOST_H = 24;

/** Middle of the three tiles through which one leaves. */
export const GATES: Readonly<Record<Side, { x: number; y: number }>> = {
  n: { x: 17, y: LOST_H - 1 },
  e: { x: LOST_W - 1, y: 12 },
  s: { x: 17, y: 0 },
  w: { x: 0, y: 12 },
};
export const GARDEN_GATE = { x: 18, y: 0 } as const;

const STEP: Readonly<Record<Side, readonly [number, number]>> = { n: [0, 1], e: [1, 0], s: [0, -1], w: [-1, 0] };
const OTHER: Readonly<Record<Side, Side>> = { n: "s", s: "n", e: "w", w: "e" };
const SIDES: readonly Side[] = ["w", "n", "e", "s"];

export function opposite(side: Side): Side {
  return OTHER[side];
}

export function clearingOf(room: string): number {
  return (CLEARINGS as readonly string[]).indexOf(room);
}

function roll(day: number, k: number, salt: number): number {
  let h = Math.imul(day + 17, 0x9e3779b1) ^ Math.imul(k + 3, 0x85ebca6b) ^ Math.imul(salt + 1, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return (h ^ (h >>> 15)) >>> 0;
}

/** Which side leads on, on this day. */
export function wayOn(day: number, k: number): Side {
  let back: Side = "s";
  let way: Side = "n";
  for (let i = 0; i <= k; i++) {
    const open = SIDES.filter((s) => s !== back);
    way = open[roll(day, i, 0) % open.length]!;
    back = OTHER[way];
  }
  return way;
}

/** The side one came in by. */
export function wayBack(day: number, k: number): Side {
  return k === 0 ? "s" : OTHER[wayOn(day, k - 1)];
}

/** What gives the way on away. */
export const enum Clue {
  /** They are all going somewhere. */
  Fireflies = 0,
  /** Somebody is grilling. */
  Smoke = 1,
  Rabbit = 2,
  /** One of the four is lit. */
  Lantern = 3,
}

export function clueOn(day: number, k: number): Clue {
  return ((roll(day, 0, 7) + k) % 4) as Clue;
}

export interface Step {
  room: string;
  x: number;
  y: number;
  side: Side;
  /** On, back, or round and round. */
  to: "on" | "back" | "round";
}

/** Two tiles in from a gate, on the way in. */
function inside(side: Side): { x: number; y: number } {
  const [dx, dy] = STEP[side];
  return { x: GATES[side].x - dx * 2, y: GATES[side].y - dy * 2 };
}

/** Where one comes out. Null: nothing to do with this forest, or out of it altogether. */
export function stray(room: string, side: string, day: number): Step | null {
  if (room === GARDEN) {
    if (side !== "s") return null;
    const by = wayOn(day, CLEARINGS.length - 1);
    return { room: CLEARINGS[3], ...inside(by), side: by, to: "back" };
  }
  const k = clearingOf(room);
  if (k < 0 || !Object.hasOwn(GATES, side)) return null;
  const s = side as Side;
  if (s === wayBack(day, k)) {
    if (k === 0) return null;
    const by = wayOn(day, k - 1);
    return { room: CLEARINGS[k - 1]!, ...inside(by), side: by, to: "back" };
  }
  if (s === wayOn(day, k)) {
    if (k === CLEARINGS.length - 1) return { room: GARDEN, x: GARDEN_GATE.x, y: GARDEN_GATE.y + 2, side: "s", to: "on" };
    return { room: CLEARINGS[k + 1]!, ...inside(OTHER[s]), side: OTHER[s], to: "on" };
  }
  return { room, ...inside(OTHER[s]), side: OTHER[s], to: "round" };
}
