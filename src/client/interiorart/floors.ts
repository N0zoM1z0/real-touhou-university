/** Floors shared by the campus interiors: boards that run past one tile, and tatami laid the way people lay it. */
import { hline, rect, vline, type Ctx } from "./pixel";

const T = 32;

function hash(x: number, y: number, s: number): number {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export interface PlankPalette {
  readonly tones: ReadonlyArray<string>;
  readonly seam: string;
  readonly grain: string;
}

/** One tile of long boards. Each course is cut at its own joints, four tiles apart, so no two tiles repeat. */
export function paintPlanks(g: Ctx, px: number, py: number, gx: number, gy: number, pal: PlankPalette): void {
  const LONG = T * 4;
  const x0 = gx * T;
  for (let k = 0; k < 4; k++) {
    const course = gy * 4 + (3 - k);
    const y = py + k * 8;
    const shift = Math.floor(hash(course, 0, 19) * LONG);
    for (let start = Math.floor((x0 - shift) / LONG) * LONG + shift; start < x0 + T; start += LONG) {
      const a = Math.max(start, x0), b = Math.min(start + LONG, x0 + T);
      if (b <= a) continue;
      const board = Math.round((start - shift) / LONG);
      rect(g, px + a - x0, y, b - a, 7, pal.tones[Math.floor(hash(board, course, 7) * pal.tones.length)]!);
      // Grain follows the board from tile to tile
      const gy0 = 2 + Math.floor(hash(board, course, 13) * 4);
      const from = start + 12 + Math.floor(hash(board, course, 23) * 30), to = from + 34 + Math.floor(hash(board, course, 29) * 30);
      const ga = Math.max(from, a), gb = Math.min(to, b);
      if (gb > ga) hline(g, px + ga - x0, y + gy0, gb - ga, pal.grain);
      if (start >= x0) vline(g, px + start - x0, y, 7, pal.seam);
    }
    hline(g, px, y + 7, T, pal.seam);
  }
}

export interface TatamiPalette {
  readonly rush: string;
  readonly weave: string;
  readonly cloth: string;
  readonly thread?: string;
}

/** One tile of a 1x2 mat, in the staggered layout where four corners never meet. Cloth edges run along the long sides only. */
export function paintTatamiMat(g: Ctx, px: number, py: number, gx: number, gy: number, pal: TatamiPalette): void {
  const k = (((gx - gy) % 4) + 4) % 4; // 0,1: left and right of a lying mat. 2,3: top and bottom of a standing one
  const lying = k < 2;
  rect(g, px, py, T, T, pal.rush);
  for (let i = 3; i < T - 2; i += 3) {
    if (lying) hline(g, px, py + i, T, pal.weave);
    else vline(g, px + i, py, T, pal.weave);
  }
  if (lying) {
    rect(g, px, py, T, 3, pal.cloth);
    rect(g, px, py + T - 3, T, 3, pal.cloth);
    vline(g, k === 0 ? px : px + T - 1, py, T, pal.cloth);
    if (pal.thread) for (let x = 2; x < T; x += 6) { rect(g, px + x, py + 1, 2, 1, pal.thread); rect(g, px + x, py + T - 2, 2, 1, pal.thread); }
  } else {
    rect(g, px, py, 3, T, pal.cloth);
    rect(g, px + T - 3, py, 3, T, pal.cloth);
    hline(g, px, k === 2 ? py : py + T - 1, T, pal.cloth);
    if (pal.thread) for (let y = 2; y < T; y += 6) { rect(g, px + 1, py + y, 1, 2, pal.thread); rect(g, px + T - 2, py + y, 1, 2, pal.thread); }
  }
}
