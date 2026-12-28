/** Where the box has been put and how big it has been made: sums only, so that they can be tested. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface View {
  w: number;
  h: number;
}
export const LEAST: View = { w: 300, h: 180 };
/** The sides and corners there are to pull at, by the compass. */
export const EDGES = ["n", "s", "e", "w", "ne", "nw", "se", "sw"] as const;

const within = (v: number, low: number, high: number): number => Math.min(Math.max(v, low), high);

/** No smaller than can be read, and all of it where it can be got at. */
export function fit(b: Box, view: View): Box {
  const w = within(b.w, LEAST.w, view.w), h = within(b.h, LEAST.h, view.h);
  return { x: within(b.x, 0, view.w - w), y: within(b.y, 0, view.h - h), w, h };
}

/** Pulled from where it was by so much: "move" takes all of it, a compass point only those sides. */
export function pull(b: Box, how: string, dx: number, dy: number, view: View): Box {
  if (how === "move") return fit({ ...b, x: b.x + dx, y: b.y + dy }, view);
  let { x, y, w, h } = b;
  // The side across from the one that is held stays where it is
  if (how.includes("e")) w = within(w + dx, LEAST.w, view.w - x);
  if (how.includes("s")) h = within(h + dy, LEAST.h, view.h - y);
  if (how.includes("w")) {
    const left = within(x + dx, 0, x + w - LEAST.w);
    w += x - left;
    x = left;
  }
  if (how.includes("n")) {
    const top = within(y + dy, 0, y + h - LEAST.h);
    h += y - top;
    y = top;
  }
  return fit({ x, y, w, h }, view);
}
