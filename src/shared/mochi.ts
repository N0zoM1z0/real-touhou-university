/**
 * Sticky mochi (`mochi.ts`). A lump from a mortar, one end in your hand and the other on whatever it touches: a post, a
 * resident, the back of a bus, or a friend who has taken it of their own accord. It stretches, and it remembers.
 */
import { sampleBusAt, BUS_COUNT } from "./bus_schedule";

export const enum Mochi {
  /** Somebody let go. */
  Off = 0,
  /** Fresh from the mortar. */
  Lump = 1,
  Stuck = 2,
  /** Too far. */
  Snapped = 3,
}

export const MORTARS: ReadonlyArray<{ x: number; y: number }> = [{ x: 34, y: -9 }, { x: 38, y: -9 }, { x: 24, y: -11 }];
export const MORTAR_REACH = 2.6;
/** From a hand to what it is being stuck on. The server allows a little more, for people on the move. */
export const STICK_REACH = 2.4;
/** This long without any pull at all, in tiles. */
export const SLACK = 3;
/** Tiles a second, every second, for each tile past that. Somebody walking off on their own feet gets to about seven. */
export const PULL = 2.75;
const DAMP = 1.6;
export const SNAPS = 11;
/** After this it has gone hard. */
export const FRESH_MS = 90_000;

/** Buses have numbers below everybody's. */
export const busAnchor = (i: number): number => -1 - i;
export const anchorBus = (to: number): number => (to < 0 && to >= -BUS_COUNT ? -1 - to : -1);

export function busPlace(clock: number, i: number): { x: number; y: number } {
  const { x, y } = sampleBusAt(clock, i);
  return { x, y };
}

/** How hard it pulls, in tiles a second every second. `rate`: how fast it is getting longer. It is food, not a spring. */
export function pullAt(dist: number, rate = 0): number {
  return dist <= SLACK ? 0 : Math.max(0, (dist - SLACK) * PULL + rate * DAMP);
}

/** How far somebody goes who lets go of something that does not move: there, and as much again as it was stretched. */
export function flingTiles(dist: number): number {
  return dist <= SLACK + 0.6 ? 0 : Math.round(Math.min(SNAPS, dist) + (Math.min(SNAPS, dist) - SLACK));
}

export function nearMortar(x: number, y: number, reach = MORTAR_REACH): boolean {
  return MORTARS.some((m) => Math.hypot(m.x - x, m.y - y) <= reach);
}
