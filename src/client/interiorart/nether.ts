/**
 * The Netherworld: a flight of stairs that repeats every `STAIR_PERIOD` tiles, so that being put back does not show, and
 * the garden of Hakugyokurou, where the cherries are in blossom and one of them never quite is.
 */
import { FOOT, HEAD, SHEET, STAIRS, STAIR_PERIOD } from "../../shared/nether";
import type { InteriorDef } from "../../shared/interiors";
import { field, grain, puff } from "./bamboo";
import { mood } from "./mood";
import { bayer, Dots, ellipse, hash2, makeCanvas, mulberry32, px, rect, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const VOID = "#1d1a35";
export const NETHER_SPRITES: ReadonlySet<string> = new Set(["nether_sign", "nether_lantern", "nether_trays", "nether_stone", "hedge_ball", "hedge_rabbit", "hedge_crane", "hedge_mushroom", "hedge_ghost"]);

const HAZE = ["#1d1a35", "#231f40", "#2b264c", "#353058"];
const STONE = ["#4a4a68", "#62637f", "#7d7f98", "#9a9db2", "#bcc0ce"];
const MOSS = ["#22384a", "#2a4a54", "#35605e", "#467868", "#5e9074"];
const GRAVEL = ["#8f94ac", "#a6abc0", "#bec3d2", "#d6dae4"];
const PINK = ["#a8658e", "#cf8cb0", "#eab4cc", "#f8d6e2", "#fff0f5"];
const LEAF = ["#173a34", "#22564a", "#33755a", "#4f9668", "#7cb981"];

/** Cloud with nothing under it. `wrap` tiles down, it is the same again. */
function haze(g: Ctx, w: number, h: number, wrap: number): void {
  const broad = grain(3), fine = grain(4);
  const dots = new Dots(w, h, 4);
  for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) {
    const a = (y / T / wrap) * Math.PI * 2;
    const n = broad(x / 90 + Math.cos(a) * 2 + 9, Math.sin(a) * 2 + 9 + x / 200) * 0.7 + fine(x / 34 + Math.cos(a) * 5 + 20, Math.sin(a) * 5 + 20) * 0.3;
    dots.put(x, y, HAZE[Math.max(0, Math.min(3, Math.floor(n * 4.4 - 0.4 + bayer(x >> 2, y >> 2) * 0.7)))]!);
  }
  dots.lay(g);
}

function blossom(seed: number, w: number, h: number, lumps: number, bare = 0): HTMLCanvasElement {
  const [c, g] = makeCanvas(w, h);
  const r = mulberry32(seed);
  const cx = w / 2, foot = h - 4;
  // Trunk, leaning as it likes
  const lean = (r() - 0.5) * w * 0.16;
  const thick = w * 0.075;
  for (let y = 0; y < h * 0.62; y++) {
    const u = y / (h * 0.62);
    const half = thick * (1.25 - u * 0.75) + (y < 7 ? (7 - y) * 0.9 : 0);
    const x = cx + Math.sin(u * 2.6) * lean;
    rect(g, x - half, foot - y, half * 2, 1, "#3a2838");
    rect(g, x - half + 1, foot - y, half * 0.8, 1, "#5a4152");
    if (y % 5 === seed % 5) rect(g, x - half * 0.2, foot - y, half * 0.8, 1, "#2a1c2a");
  }
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI * (0.14 + 0.12 * i);
    for (let k = 0; k < w * 0.4; k++) rect(g, cx + lean * 0.4 + Math.cos(a) * k, foot - h * 0.5 + Math.sin(a) * k * 0.72, Math.max(2, thick * 0.6 - k * 0.05), 2, "#3a2838");
  }
  const at: Array<[number, number, number]> = [];
  for (let i = 0; i < lumps; i++) {
    const a = r() * Math.PI * 2, q = Math.sqrt(r());
    at.push([cx + Math.cos(a) * q * w * 0.38, h * 0.33 + Math.sin(a) * q * h * 0.23, w * (0.085 + r() * 0.055)]);
  }
  at.sort((p, q) => p[1] - q[1]);
  for (const [tone, dx, dy, k] of [[0, 1, 4, 1.05], [1, 0, 1, 1], [2, -1, -1, 0.82], [3, -2, -3, 0.56], [4, -3, -5, 0.24]] as const) {
    for (const [i, [x, y, s]] of at.entries()) if (i % 9 >= bare) ellipse(g, x + dx, y + dy, s * k, s * k * 0.78, PINK[tone]!);
  }
  for (let i = 0; i < lumps * 9; i++) {
    const [x, y, s] = at[Math.floor(r() * at.length)]!;
    const a = r() * 7, q = r();
    rect(g, x + Math.cos(a) * s * q, y + Math.sin(a) * s * q * 0.8, 2, 2, PINK[1 + Math.floor(r() * 4)]!);
  }
  return c;
}

function pale(g: Ctx, x: number, y: number): void {
  rect(g, x - 8, y - 5, 16, 5, STONE[1]!);
  rect(g, x - 8, y - 5, 16, 1, STONE[3]!);
  rect(g, x - 3, y - 24, 6, 19, STONE[1]!);
  rect(g, x - 3, y - 24, 2, 19, STONE[3]!);
  rect(g, x - 8, y - 27, 16, 3, STONE[2]!);
  rect(g, x - 6, y - 38, 12, 11, STONE[1]!);
  rect(g, x - 4, y - 37, 8, 9, "#9fd8f4");
  rect(g, x - 2, y - 35, 4, 5, "#f0fbff");
  for (let i = 0; i < 7; i++) rect(g, x - 12 + i * 2, y - 39 - i, 24 - i * 4, 1, STONE[i < 2 ? 1 : 3]!);
  rect(g, x - 1, y - 49, 2, 4, STONE[4]!);
}

/** Clipped green: `at` is inside of it. */
function clipped(w: number, h: number, inside: (x: number, y: number) => boolean, seed: number): HTMLCanvasElement {
  const [c, g] = makeCanvas(w, h);
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    if (!inside(x, y)) continue;
    const top = !inside(x, y - 4) || !inside(x - 4, y), low = !inside(x, y + 6) || !inside(x + 6, y);
    const rim = !inside(x - 2, y) || !inside(x + 2, y) || !inside(x, y - 2) || !inside(x, y + 2);
    const v = 2 + (top ? 1.2 : 0) - (low ? 1.2 : 0) + (hash2(x, y, seed) - 0.5) * 1.5;
    rect(g, x, y, 2, 2, rim && !top ? LEAF[0]! : LEAF[Math.max(0, Math.min(4, Math.round(v)))]!);
  }
  return c;
}

const oval = (cx: number, cy: number, rx: number, ry: number) => (x: number, y: number): boolean => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const slab = (x0: number, y0: number, x1: number, y1: number) => (x: number, y: number): boolean => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const any = (...f: Array<(x: number, y: number) => boolean>) => (x: number, y: number): boolean => f.some((q) => q(x, y));

/** What Youmu makes of things that hold still. Also worn by whoever holds still on purpose. */
export function topiary(kind: string): HTMLCanvasElement {
  const base = slab(16, 58, 48, 72);
  if (kind === "rabbit") return clipped(64, 76, any(base, oval(32, 46, 17, 15), oval(32, 28, 12, 11), oval(25, 11, 4, 13), oval(40, 11, 4, 13), oval(49, 52, 6, 6)), 2);
  if (kind === "crane") return clipped(64, 76, any(base, slab(30, 44, 34, 60), oval(30, 38, 17, 10), oval(44, 24, 4, 15), oval(46, 11, 6, 5), slab(50, 10, 62, 13), oval(12, 32, 7, 4)), 3);
  if (kind === "mushroom") return clipped(64, 76, any(base, slab(25, 36, 39, 62), (x, y) => oval(32, 32, 25, 21)(x, y) && y < 38), 4);
  if (kind === "ghost") return clipped(64, 76, any(base, oval(32, 34, 17, 17), oval(20, 54, 9, 6), oval(12, 60, 5, 4)), 5);
  return clipped(64, 76, any(base, oval(32, 42, 22, 21)), 1);
}

function stairs(g: Ctx, def: InteriorDef): void {
  const w = def.width * T, h = def.height * T;
  haze(g, w, h, STAIR_PERIOD);
  const y0 = (def.height - HEAD - 1) * T, y1 = (def.height - FOOT) * T;
  const x0 = 9 * T, x1 = 17 * T;
  // Balustrade, then the steps between
  rect(g, x0 - 14, y0, 14, y1 - y0, STONE[0]!);
  rect(g, x1, y0, 14, y1 - y0, STONE[0]!);
  rect(g, x0 - 12, y0, 4, y1 - y0, STONE[2]!);
  rect(g, x1 + 3, y0, 4, y1 - y0, STONE[2]!);
  for (let y = y0; y < y1; y += 8) {
    const row = ((y - y0) / 8) % (STAIR_PERIOD * 4);
    rect(g, x0, y, x1 - x0, 8, STONE[2]!);
    rect(g, x0, y, x1 - x0, 2, STONE[4]!);
    rect(g, x0, y + 6, x1 - x0, 2, STONE[0]!);
    for (let k = 0; k < 9; k++) {
      const x = x0 + ((k * 31 + row * 13) % (x1 - x0 - 10));
      rect(g, x, y + 3, 4 + ((k + row) % 5), 1, (k + row) % 3 ? STONE[1]! : STONE[3]!);
    }
    if (row % 7 === 3) rect(g, x0 + ((row * 37) % 220), y + 2, 3, 2, PINK[2]!);
    if (row % 5 === 1) rect(g, x0 + ((row * 53) % 230), y + 4, 2, 2, PINK[3]!);
  }
  for (const [lo, hi, a, b] of [[0, 6, 5, 20], [93, 98, 6, 19]] as const) {
    const top = (def.height - hi - 1) * T, foot = (def.height - lo) * T;
    for (let y = top; y < foot; y += 16) for (let x = a * T; x < (b + 1) * T; x += 32) {
      const o = ((y / 16) & 1) * 16;
      const s = STONE[1 + Math.floor(hash2(x, y, 6) * 2.4)]!;
      const end = Math.min((b + 1) * T, x + o + 32);
      rect(g, x + o, y, end - x - o, 16, STONE[0]!);
      rect(g, x + o + 1, y + 1, end - x - o - 2, 14, s);
      rect(g, x + o + 1, y + 1, end - x - o - 2, 1, STONE[3]!);
    }
    rect(g, a * T, foot - 3, (b - a + 1) * T, 3, STONE[0]!);
  }
}

function gate(): HTMLCanvasElement {
  const [c, g] = makeCanvas(288, 190);
  for (const x of [34, 232]) {
    rect(g, x, 60, 22, 126, "#3b2630");
    rect(g, x + 2, 60, 6, 126, "#6a4752");
    rect(g, x - 4, 178, 30, 10, STONE[1]!);
    rect(g, x - 4, 178, 30, 2, STONE[3]!);
  }
  rect(g, 20, 78, 248, 12, "#4e323c");
  rect(g, 20, 78, 248, 3, "#7c5662");
  for (let y = 0; y < 52; y++) {
    const half = 60 + y * 1.55 + (y > 44 ? (y - 44) * 2 : 0);
    rect(g, 144 - half, 14 + y, half * 2, 1, y % 6 === 0 ? "#2a3048" : "#454e70");
    rect(g, 144 - half, 14 + y, 8, 1, "#7f8ab0");
  }
  rect(g, 84, 8, 120, 8, "#5e6890");
  rect(g, 84, 8, 120, 2, "#96a2c8");
  rect(g, 112, 92, 64, 24, "#20162a");
  rect(g, 114, 94, 60, 20, "#e8e2cc");
  // 白玉楼, from a distance
  for (const [x, rows] of [[120, "01110 01010 11111 10001 11111 10001 11111"], [138, "11111 00100 00100 11111 00100 00101 11111"], [156, "01001 11111 01010 11101 01110 11111 01010"]] as const) {
    rows.split(" ").forEach((row, y) => [...row].forEach((b, i) => b === "1" && rect(g, x + i * 2, 97 + y * 2, 2, 2, "#2a1c2a")));
  }
  return c;
}

function yard(g: Ctx, def: InteriorDef): void {
  const w = def.width * T, h = def.height * T;
  haze(g, w, h, def.height);
  const floor = field(def, (c) => c !== " ");
  const south = def.height;
  const broad = grain(18), fine = grain(19);
  const dots = new Dots(w, h);
  for (let y = 9 * T; y < h; y += 2) for (let x = 0; x < w; x += 2) {
    const tx = x / T, ty = y / T;
    const n = broad(tx * 1.7, ty * 1.7) * 0.6 + fine(tx * 5, ty * 5) * 0.4;
    const f = floor(tx, ty) + (n - 0.5) * 0.45;
    if (f < 0.42) continue;
    let ramp = MOSS, v = 1 + n * 3;
    const tree = Math.hypot(tx - 11, (ty - (south - 14)) * 1.15);
    const path = Math.abs(tx - 23.5);
    if (path < 1.5) {
      ramp = STONE;
      const row = Math.floor(ty * 2), col = Math.floor(tx * 1.4 + (row & 1) * 0.5);
      const edge = ty * 2 - row < 0.12 || (tx * 1.4 + (row & 1) * 0.5) - col < 0.08;
      v = edge ? 0.6 : 2 + hash2(col, row, 3) * 1.4;
    } else if (tree > 8.6 + n && f > 0.72 && path > 2) {
      ramp = GRAVEL;
      v = (((Math.floor(ty * 16 + Math.sin(tx * 0.7) * 5) % 5) + 5) % 5 === 0 ? 0.3 : 2) + n * 1.2;
    } else if (tree < 8 && hash2(x, y, 9) < 0.34 * (1 - tree / 9)) {
      ramp = PINK;
      v = 1 + hash2(y, x, 4) * 3.6;
    }
    dots.put(x, y, ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor(v + bayer(x >> 1, y >> 1) * 0.45 - 0.2)))]!);
  }
  dots.lay(g);
  // The sheet, held down at the corners by four stones
  const sx = (SHEET.x + 0.5) * T, sy = (south - SHEET.y - 0.5) * T;
  rect(g, sx - 82, sy - 60, 164, 122, "#5a1a2c");
  rect(g, sx - 80, sy - 62, 160, 120, "#b8374c");
  for (let k = 0; k < 10; k++) rect(g, sx - 80, sy - 62 + k * 12, 160, 1, "#c94c5e");
  rect(g, sx - 74, sy - 56, 148, 2, "#e8c274");
  rect(g, sx - 74, sy + 50, 148, 2, "#e8c274");
  rect(g, sx - 74, sy - 56, 2, 108, "#e8c274");
  rect(g, sx + 72, sy - 56, 2, 108, "#e8c274");
  for (const [dx, dy] of [[-78, -58], [78, -58], [-78, 54], [78, 54]] as const) {
    ellipse(g, sx + dx, sy + dy, 7, 5, STONE[1]!);
    ellipse(g, sx + dx - 1, sy + dy - 1, 5, 3, STONE[3]!);
  }
  house(g, south);
}

/** Row `y` tiles from the south, as pixels from the top. */
function house(g: Ctx, south: number): void {
  const x0 = 8 * T, x1 = 39 * T, floorTop = (south - 27) * T, floorEnd = (south - 24) * T;
  const wall = floorTop - 104;
  rect(g, x0 - 4, wall, x1 - x0 + 8, 104, "#2e2230");
  for (let x = x0; x < x1 - 8; x += 62) {
    rect(g, x + 3, wall + 24, 56, 74, "#ece4d2");
    for (let k = 1; k < 5; k++) rect(g, x + 3 + k * 11, wall + 24, 1, 74, "#8d7a72");
    for (let k = 1; k < 5; k++) rect(g, x + 3, wall + 24 + k * 15, 56, 1, "#8d7a72");
    rect(g, x + 30, wall + 24, 2, 74, "#4a3440");
    rect(g, x + 3, wall + 6, 56, 14, "#c9bfc0");
  }
  // Somebody is in there, folding a fan
  ellipse(g, x0 + 420, wall + 70, 9, 9, "#c7bdb0");
  rect(g, x0 + 411, wall + 76, 18, 22, "#c7bdb0");
  for (let x = x0 - 4; x <= x1 + 4; x += 62) {
    rect(g, x - 1, wall, 7, 104, "#4e3642");
    rect(g, x - 1, wall, 2, 104, "#7a5866");
  }
  // The kitchen, behind a curtain
  const kx = 12.5 * T;
  rect(g, kx - 40, wall + 20, 80, 84, "#17101c");
  for (let k = 0; k < 4; k++) {
    rect(g, kx - 38 + k * 19, wall + 20, 18, 34, "#6a4a86");
    rect(g, kx - 38 + k * 19, wall + 20, 18, 2, "#8f6cae");
    ellipse(g, kx - 29 + k * 19, wall + 36, 4, 4, "#e6d8f0");
  }
  // Boards
  for (let y = floorTop; y < floorEnd; y += 8) {
    const row = y / 8;
    rect(g, x0, y, x1 - x0, 8, ["#8a6250", "#93694f", "#85604f"][row % 3]!);
    rect(g, x0, y, x1 - x0, 1, "#ab8168");
    rect(g, x0, y + 7, x1 - x0, 1, "#5d4038");
    for (let x = x0 + ((row * 97) % 140); x < x1; x += 140) rect(g, x, y, 1, 8, "#5d4038");
  }
  rect(g, x0, floorEnd, x1 - x0, 10, "#4a3230");
  rect(g, x0, floorEnd, x1 - x0, 2, "#b88c70");
  // A long low table
  const ty = (south - 26) * T;
  rect(g, 14 * T - 6, ty + 4, 17 * T + 12, 26, "#24141a");
  rect(g, 14 * T - 6, ty - 2, 17 * T + 12, 24, "#7c2434");
  rect(g, 14 * T - 6, ty - 2, 17 * T + 12, 3, "#b04a54");
  rect(g, 14 * T - 2, ty + 3, 17 * T + 4, 1, "#d8a860");
  rect(g, 14 * T - 2, ty + 17, 17 * T + 4, 1, "#d8a860");
  // Cushions
  rect(g, 32 * T + 2, ty + 10, 28, 18, "#3f5c9a");
  rect(g, 32 * T + 2, ty + 10, 28, 3, "#7f9cd6");
  // Roof
  for (let y = 0; y < wall + 8; y++) {
    const u = y / (wall + 8);
    const half = (x1 - x0) / 2 - 26 + u * 58 + (u > 0.88 ? (u - 0.88) * 90 : 0);
    const mid = (x0 + x1) / 2;
    rect(g, mid - half, y, half * 2, 1, y % 9 < 2 ? "#262c46" : y % 9 < 4 ? "#56608a" : "#414a70");
  }
  for (let x = x0 - 40; x < x1 + 40; x += 14) rect(g, x, wall + 1, 9, 7, "#6d78a4");
  rect(g, x0 + 14, 0, x1 - x0 - 28, 9, "#7a86b4");
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      rect(g, 0, 0, w, h, VOID);
      const steps = def.id === STAIRS;
      const objects: ArtObject[] = [];
      const put = (img: HTMLCanvasElement, x: number, foot: number, sheer = false): void => void objects.push({ img, x: Math.round(x - img.width / 2), y: Math.round(foot - img.height), w: img.width, h: img.height, baseY: foot, sheer });
      const trees = [0, 1, 2].map((i) => blossom(31 + i, 150 + i * 14, 176 + i * 8, 34));
      if (steps) {
        stairs(g, def);
        const [post, pg] = makeCanvas(32, 56);
        pale(pg, 16, 55);
        // Everything beside the stairs comes round every eight tiles, and eight goes into the period
        for (let y = FOOT + 3; y < HEAD; y += 8) {
          const foot = (def.height - y) * T;
          put(post, 8 * T - 2, foot);
          put(post, 18 * T + 2, foot);
          const k = ((y - FOOT - 3) / 8) % 4;
          put(trees[k % 3]!, 4.6 * T - (k % 2) * 16, foot + 96, true);
          put(trees[(k + 1) % 3]!, 21.4 * T + (k % 2) * 16, foot + 34, true);
        }
        put(gate(), 13 * T, (def.height - 97) * T, true);
      } else {
        yard(g, def);
        for (const [x, y, i] of [[3, 21, 0], [2.4, 8, 1], [7, 3.2, 2], [17.5, 3.4, 1], [30, 2.4, 0], [42.6, 5, 2], [43.6, 11.4, 1], [42.8, 21, 0]] as const) put(trees[i]!, (x + 0.5) * T, (def.height - y) * T, true);
        // It is very big, and there is room on it for one more flower
        put(blossom(77, 380, 372, 120, 1), 10 * T, (def.height - 16) * T, true);
      }
      for (const p of def.props ?? []) {
        const foot = (def.height - p.y) * T - 3;
        if (p.sprite.startsWith("hedge_")) {
          put(topiary(p.sprite.slice(6)), (p.x + 0.5) * T, foot, true);
          continue;
        }
        const [img, c] = makeCanvas(64, 64);
        if (p.sprite === "nether_lantern") pale(c, 32, 62);
        else if (p.sprite === "nether_stone") {
          rect(c, 18, 30, 28, 32, STONE[1]!);
          rect(c, 20, 28, 24, 32, STONE[2]!);
          rect(c, 20, 28, 24, 2, STONE[4]!);
          for (let i = 0; i < 3; i++) for (let k = 0; k < 6; k++) rect(c, 24 + i * 6, 34 + k * 4, 3, 2 + (k & 1), STONE[0]!);
        } else if (p.sprite === "nether_trays") {
          for (let i = 0; i < 6; i++) {
            const o = (i * 5) % 4;
            ellipse(c, 32 + o, 58 - i * 5, 20, 7, "#2a0f18");
            ellipse(c, 32 + o, 56 - i * 5, 20, 7, i % 2 ? "#a32c3e" : "#33222e");
            ellipse(c, 31 + o, 55 - i * 5, 15, 4, i % 2 ? "#c84a58" : "#54404e");
          }
        } else {
          rect(c, 30, 26, 4, 36, "#5a4152");
          rect(c, 12, 18, 40, 18, "#6e5262");
          rect(c, 13, 19, 38, 3, "#94748a");
          for (let i = 0; i < 4; i++) rect(c, 17 + i * 8, 25 + (i % 2) * 2, 5, 6, "#e8dfe4");
          for (let i = 0; i < 6; i++) rect(c, 28 + Math.abs(i - 3) - 1, 10 + i, 7 - Math.abs(i - 3) * 2 + 2, 1, "#f8d6e2");
        }
        put(img, (p.x + 0.5) * T, foot);
      }
      const veil = puff(160, "214,204,244");
      const glow = puff(96, "160,214,255");
      const wisp = puff(40, "226,240,255");
      return {
        background,
        objects,
        bgColor: VOID,
        drawUnder(c: Ctx, now: number, v: ViewRect): void {
          // Ghosts, a long way down
          const t = now * 0.001;
          for (let i = 0; i < 14; i++) {
            const x = ((i * 173 + t * (5 + (i % 4) * 3)) % (w + 120)) - 60;
            const y = ((i * 311) % h) + Math.sin(t * 0.7 + i) * 14;
            if (y < v.minY - 40 || y > v.maxY + 40) continue;
            c.globalAlpha = 0.16 + 0.1 * Math.sin(t + i * 2);
            c.drawImage(wisp, x, y, 26, 22);
          }
          c.globalAlpha = 1;
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          const t = now * 0.001;
          c.globalCompositeOperation = "lighter";
          for (const o of objects) {
            if (o.img.width > 64 || o.img.height > 64 || o.h < 50 || o.y > v.maxY || o.y + o.h < v.minY) continue;
            if (o.w === 32) {
              c.globalAlpha = 0.34 + 0.06 * Math.sin(t * 3 + o.y);
              c.drawImage(glow, o.x + 16 - 48, o.y - 26, 96, 96);
            }
          }
          c.globalCompositeOperation = "source-over";
          // Petals. Carried along when the stairs are taken away, so that nobody sees them jump
          const lift = steps ? mood.climbed : 0;
          for (let i = 0; i < 46; i++) {
            const sp = 16 + (i % 5) * 7;
            const span = v.maxY - v.minY + 60, wide = v.maxX - v.minX + 60;
            const y = v.minY - 30 + ((((i * 97 + t * sp - lift - v.minY) % span) + span) % span);
            const x = v.minX - 30 + ((((i * 211 + t * (9 + (i % 3) * 6) + Math.sin(t * 1.3 + i) * 16 - v.minX) % wide) + wide) % wide);
            const turn = Math.sin(t * 3 + i * 1.9);
            px(c, x, y, PINK[3]!);
            c.fillStyle = PINK[2 + (i % 3)]!;
            c.fillRect(Math.round(x), Math.round(y), turn > 0 ? 3 : 2, turn > 0 ? 2 : 3);
          }
          if (!steps) return;
          // Up there and down there are never quite to be seen
          for (const [at, dir] of [[mood.py - 11 * T, -1], [mood.py + 11 * T, 1]] as const) {
            for (let k = 0; k < 5; k++) {
              c.globalAlpha = Math.min(1, 0.25 + k * 0.2);
              const y = at + dir * k * 56;
              if (y < v.minY - 120 || y > v.maxY + 120) continue;
              for (let x = -60; x < w; x += 130) c.drawImage(veil, x + Math.sin(t * 0.3 + k + x) * 18, y - 90, 260, 180);
            }
            const from = at + dir * 5 * 56;
            c.globalAlpha = 1;
            c.fillStyle = "#cfc6ea";
            if (dir < 0 && from > v.minY) c.fillRect(v.minX, v.minY, v.maxX - v.minX, from - v.minY);
            if (dir > 0 && from < v.maxY) c.fillRect(v.minX, from, v.maxX - v.minX, v.maxY - from);
          }
          c.globalAlpha = 1;
        },
      };
    },
  };
}
