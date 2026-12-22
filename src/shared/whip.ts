/**
 * Bending bamboo (`whip.ts`). Everybody pulls the same stalk down, and it holds only as long as everybody does: whoever
 * lets go first stays, and the rest leave by air. The server passes on who took hold and who let go, and nothing else.
 */
import { STALKS } from "./grove";

export const BEND_REACH = 2.3;
/** Until it is all the way down. */
export const BEND_SEC = 1.8;
/** One person is not heavy enough for longer than this, and nobody has the patience for longer than that. */
export const ALONE_SEC = 7;
export const TOGETHER_SEC = 30;

/** The stalk one could take hold of from here, or -1. */
export function stalkBy(x: number, y: number): number {
  let best = -1;
  let reach = BEND_REACH;
  STALKS.forEach((s, i) => {
    const d = Math.hypot(s.x - x, s.y - y);
    if (d < reach) {
      reach = d;
      best = i;
    }
  });
  return best;
}

/** How far down it is, from 0 to 1. */
export function bendAt(sec: number): number {
  const u = Math.max(0, Math.min(1, sec / BEND_SEC));
  return u * (2 - u);
}

/** How far it throws, in tiles: `weight` is how many people were holding it down. */
export function throwTiles(weight: number, sec: number): number {
  return Math.max(2, Math.round((4 + 3 * Math.min(5, Math.max(1, weight))) * bendAt(sec)));
}

/** Where that comes down: as far along as there is somewhere to stand, or a little to one side of it. */
export function landing(x: number, y: number, dx: number, dy: number, tiles: number, free: (x: number, y: number) => boolean): { x: number; y: number } | null {
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n, uy = dy / n;
  for (let d = tiles; d >= 2; d--) for (const side of [0, 1, -1, 2, -2]) {
    const p = { x: Math.round(x + ux * d - uy * side), y: Math.round(y + uy * d + ux * side) };
    if (free(p.x, p.y)) return p;
  }
  return null;
}
