/**
 * Which houses do not stay where they are, and where they are now (`houses.ts`). The server and every browser keep one of
 * these each, and change their ground by it. How a house gets about is in `legs.ts`.
 */
export interface House {
  /** Its id among the things on the campus. */
  readonly id: string;
  /** What it is called in a terminal. */
  readonly file: string;
  readonly name: string;
  /** The room behind its door. */
  readonly room: string;
  readonly sprite: string;
  readonly x: number;
  readonly y: number;
}

interface Spot {
  readonly x: number;
  readonly y: number;
}

/** Old enough to have a mind of their own. Neither is among those that Keine eats. */
export const HOUSES: readonly House[] = [
  { id: "bldg_kourindou", file: "kourindou", name: "Kourindou", room: "kourindou", sprite: "touhou/kourindou.png", x: -7, y: -20 },
  { id: "bldg_mystia", file: "izakaya", name: "The Night Sparrow", room: "mystia_izakaya", sprite: "touhou/mystia_izakaya.png", x: -7, y: -11 },
];

export const houseOf = (buildingId: string | undefined): number => HOUSES.findIndex((h) => h.id === buildingId);

/** The ground a house at `x`, `y` stands on. */
export function plot(x: number, y: number): Spot[] {
  const out: Spot[] = [];
  for (let dy = 0; dy <= 1; dy++) for (let dx = -2; dx <= 2; dx++) out.push({ x: x + dx, y: y + dy });
  return out;
}

export const onPlot = (at: Spot, x: number, y: number): boolean => Math.abs(Math.round(x) - at.x) <= 2 && Math.round(y) >= at.y && Math.round(y) <= at.y + 1;
/** Where one stands before going in, and after coming out. */
export const doorstep = (at: Spot): Spot => ({ x: at.x, y: at.y - 2 });

export class Whereabouts {
  readonly at: Spot[] = HOUSES.map((h) => ({ x: h.x, y: h.y }));
  /** On its feet, so that there is no door to go in by. */
  readonly up: boolean[] = HOUSES.map(() => false);

  isHome(i: number): boolean {
    return this.at[i]!.x === HOUSES[i]!.x && this.at[i]!.y === HOUSES[i]!.y;
  }

  /** Where the door of a building is now. Null: it is not one of these, and is where it always was. */
  door(buildingId: string | undefined): Spot | null {
    const i = houseOf(buildingId);
    return i < 0 ? null : doorstep(this.at[i]!);
  }

  /** On its feet at the moment. */
  away(buildingId: string | undefined): boolean {
    const i = houseOf(buildingId);
    return i >= 0 && this.up[i]!;
  }
}
