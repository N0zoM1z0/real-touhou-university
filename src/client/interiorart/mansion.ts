/**
 * The Scarlet Devil Mansion: damask, gilt, a chessboard floor, and hardly a window in it. Four rooms out of the same
 * drawer. The gallery is the one that matters: nothing in it is drawn smaller than anything else, whatever it feels like.
 */
import { HATCH_DOWN, HATCH_UP } from "../../shared/dinner";
import type { InteriorDef } from "../../shared/interiors";
import { DINING, GALLERY, HALL, KITCHEN } from "../../shared/mansion";
import { FRAME } from "../../shared/mirror";
import { puff } from "./bamboo";
import { mood } from "./mood";
import { ditherRect, ellipse, hash2, makeCanvas, mulberry32, rect, ring, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const WALL = 128;
const DADO = 94;
export const MANSION_SPRITES: ReadonlySet<string> = new Set(["sdm_armour", "sdm_clock", "sdm_vase"]);

export const INK = "#1c0c14";
const RED = ["#3a0d1a", "#561426", "#6d1b2f", "#862539", "#a8354a"] as const;
export const WOOD = ["#24110f", "#3a1d18", "#532b20", "#70402b", "#94603c"] as const;
export const GOLD = ["#6a4316", "#a06c22", "#d59d3a", "#f5cf6e", "#fff0b8"] as const;
const STONE = ["#4a3a44", "#8c7c80", "#c8b9ae", "#e6dac8", "#f8f0de"] as const;
const STEEL = ["#2a3040", "#4c566a", "#7d8a9e", "#b4c0d0", "#eef4fa"] as const;

// ── Walls and floors ──

export function damask(g: Ctx, x0: number, x1: number): void {
  rect(g, x0, 0, x1 - x0, WALL, RED[1]);
  for (let x = x0; x < x1; x += 24) {
    rect(g, x, 0, 12, DADO, RED[2]);
    for (let y = 4 + ((x / 24) % 2) * 12; y < DADO - 12; y += 24) {
      // A bat, if one looks at it long enough
      rect(g, x + 5, y, 2, 9, RED[3]);
      rect(g, x + 3, y + 2, 6, 3, RED[3]);
      rect(g, x + 1, y + 1, 3, 2, RED[3]);
      rect(g, x + 8, y + 1, 3, 2, RED[3]);
      rect(g, x + 4, y + 8, 4, 1, RED[1]);
    }
  }
  // Cornice
  rect(g, x0, 0, x1 - x0, 12, WOOD[1]);
  rect(g, x0, 9, x1 - x0, 3, GOLD[1]);
  rect(g, x0, 9, x1 - x0, 1, GOLD[3]);
  for (let x = x0 + 4; x < x1; x += 10) rect(g, x, 4, 5, 3, WOOD[3]);
  rect(g, x0, 12, x1 - x0, 3, "rgba(10,2,8,.4)");
  // Panelling
  rect(g, x0, DADO, x1 - x0, WALL - DADO, WOOD[1]);
  rect(g, x0, DADO, x1 - x0, 3, GOLD[1]);
  rect(g, x0, DADO, x1 - x0, 1, GOLD[3]);
  for (let x = x0 + 4; x < x1 - 8; x += 32) {
    rect(g, x, DADO + 7, 24, 18, WOOD[0]);
    rect(g, x + 1, DADO + 8, 23, 17, WOOD[2]);
    rect(g, x + 3, DADO + 10, 19, 13, WOOD[1]);
    rect(g, x + 3, DADO + 22, 19, 1, WOOD[3]);
  }
  rect(g, x0, WALL - 5, x1 - x0, 5, WOOD[0]);
  rect(g, x0, WALL - 5, x1 - x0, 1, WOOD[3]);
}

function chess(g: Ctx, w: number, h: number, a: string, b: string, glint: string): void {
  for (let y = WALL; y < h; y += T) for (let x = 0; x < w; x += T) {
    const dark = ((x + y) / T) % 2 === 0;
    rect(g, x, y, T, T, dark ? a : b);
    rect(g, x, y, T, 1, "rgba(255,255,255,.10)");
    rect(g, x, y, 1, T, "rgba(255,255,255,.07)");
    rect(g, x, y + T - 1, T, 1, "rgba(20,4,12,.22)");
    // Veins, and yesterday's polish
    for (let i = 0; i < 4; i++) {
      const u = hash2(x + i, y, 5) * 26, v = hash2(x, y + i, 6) * 26;
      rect(g, x + 2 + u, y + 2 + v, 3 + (i & 1) * 2, 1, dark ? "rgba(255,190,190,.10)" : "rgba(120,70,80,.16)");
    }
    if (hash2(x, y, 7) > 0.72) rect(g, x + 6, y + 5, 7, 1, glint);
  }
  ditherRect(g, 0, WALL, w, 26, "#1a060e", (_x, y) => 0.6 * (1 - (y - WALL) / 26));
}

export function carpet(g: Ctx, x: number, y: number, w: number, h: number): void {
  rect(g, x - 1, y + 2, w + 2, h, "rgba(20,2,8,.35)");
  rect(g, x, y, w, h, "#8c1a2e");
  rect(g, x + 3, y + 3, w - 6, h - 6, GOLD[2]);
  rect(g, x + 5, y + 5, w - 10, h - 10, "#6d1022");
  rect(g, x + 9, y + 9, w - 18, h - 18, "#a02238");
  for (let py = y + 14; py < y + h - 14; py += 16) for (let px = x + 14; px < x + w - 14; px += 16) {
    const o = ((px - x) >> 4) % 2 === ((py - y) >> 4) % 2;
    rect(g, px, py + 3, 8, 2, o ? "#8c1a2e" : "#b8364a");
    rect(g, px + 3, py, 2, 8, o ? "#8c1a2e" : "#b8364a");
  }
}

export function sides(g: Ctx, w: number, h: number): void {
  for (const x of [0, w - T]) {
    rect(g, x, 0, T, h, WOOD[0]);
    rect(g, x + (x ? 0 : T - 6), WALL - 5, 6, h, WOOD[1]);
    rect(g, x + (x ? 0 : T - 1), WALL - 5, 1, h, WOOD[3]);
  }
  rect(g, 0, h - T, w, T, WOOD[0]);
  rect(g, T, h - T, w - T * 2, 4, WOOD[1]);
  rect(g, T, h - T, w - T * 2, 1, WOOD[3]);
}

// ── What hangs on them ──

/** Double doors. With `cat`, there is a third one at the bottom, for whoever is that size by now. */
export function doors(g: Ctx, cx: number, cat: boolean): void {
  const x = cx - 32, top = 24;
  rect(g, x - 8, top - 8, 80, WALL - top + 8, INK);
  rect(g, x - 6, top - 6, 76, WALL - top + 6, GOLD[1]);
  rect(g, x - 6, top - 6, 76, 2, GOLD[3]);
  rect(g, x - 2, top - 2, 68, WALL - top + 2, WOOD[0]);
  for (const s of [0, 33]) {
    rect(g, x + s, top, 31, WALL - top, WOOD[2]);
    rect(g, x + s, top, 1, WALL - top, WOOD[4]);
    for (const [py, ph] of [[7, 34], [48, 42]] as const) {
      rect(g, x + s + 5, top + py, 21, ph, WOOD[1]);
      rect(g, x + s + 7, top + py + 2, 17, ph - 4, WOOD[3]);
      rect(g, x + s + 7, top + py + 2, 17, 1, WOOD[4]);
    }
  }
  rect(g, x + 26, top + 50, 3, 7, GOLD[3]);
  rect(g, x + 35, top + 50, 3, 7, GOLD[3]);
  ellipse(g, cx, top - 8, 9, 6, GOLD[2]);
  ellipse(g, cx, top - 9, 5, 3, "#c0243a");
  if (!cat) return;
  rect(g, cx - 9, WALL - 29, 18, 29, INK);
  rect(g, cx - 8, WALL - 28, 16, 28, GOLD[2]);
  rect(g, cx - 6, WALL - 26, 12, 26, WOOD[3]);
  rect(g, cx - 4, WALL - 23, 3, 9, WOOD[1]);
  rect(g, cx + 1, WALL - 23, 3, 9, WOOD[1]);
  rect(g, cx + 3, WALL - 12, 1, 2, GOLD[4]);
}

function portrait(g: Ctx, x: number, y: number, w: number, h: number, k: number): void {
  rect(g, x - 1, y + 3, w + 2, h, "rgba(10,2,8,.45)");
  rect(g, x, y, w, h, GOLD[0]);
  rect(g, x + 1, y + 1, w - 2, h - 2, GOLD[2]);
  rect(g, x + 1, y + 1, w - 2, 1, GOLD[4]);
  rect(g, x + 4, y + 4, w - 8, h - 8, "#1c1620");
  const cx = x + w / 2, foot = y + h - 4;
  const [hair, frock] = ([["#8fa8dc", "#e8b0bc"], ["#e6c25a", "#b8283c"], ["#7a4a34", "#2a3a5a"], ["#b9b4c4", "#3a2440"], ["#5a2a3a", "#c8a24a"]] as const)[k % 5]!;
  ditherRect(g, x + 4, y + 4, w - 8, h - 8, "#3c2c3a", (_a, b) => (b - y) / h);
  rect(g, cx - 8, foot - 9, 16, 9, frock);
  rect(g, cx - 5, foot - 11, 10, 3, "#f4ead8");
  ellipse(g, cx, foot - 17, 7, 7, hair);
  rect(g, cx - 4, foot - 18, 8, 7, "#e9c9ae");
  rect(g, cx - 5, foot - 21, 10, 3, hair);
  rect(g, cx - 3, foot - 16, 1, 2, "#a01828");
  rect(g, cx + 2, foot - 16, 1, 2, "#a01828");
  rect(g, cx - 5, y + h - 3, 10, 2, GOLD[4]);
}

export function gothic(g: Ctx, cx: number, w: number, top: number, foot: number): void {
  const half = w / 2;
  const shape = (o: number, c: string) => {
    rect(g, cx - half - o, top + half, w + o * 2, foot - top - half + o, c);
    for (let i = 0; i < half + o; i++) {
      const u = i / (half + o);
      const s = Math.round((half + o) * Math.sqrt(1 - (1 - u) ** 2));
      rect(g, cx - s, top - o + i, s * 2, 1, c);
    }
  };
  shape(5, INK);
  shape(4, GOLD[1]);
  shape(2, WOOD[0]);
  shape(0, "#141a3a");
}

/** A tall window, and whatever is in it at this hour. */
export function pane(c: Ctx, cx: number, w: number, top: number, foot: number, dark: number, red: boolean): void {
  const half = w / 2 - 2;
  const sky = dark > 0.5 ? (red ? "#5a1428" : "#1c2450") : "#a83a48";
  const low = dark > 0.5 ? (red ? "#8c2036" : "#38407a") : "#e8a08a";
  for (let i = 0; i < half; i++) {
    const s = Math.round(half * Math.sqrt(1 - (1 - i / half) ** 2));
    rect(c, cx - s, top + 2 + i, s * 2, 1, sky);
  }
  rect(c, cx - half, top + 2 + half, half * 2, foot - top - half - 4, sky);
  rect(c, cx - half, foot - 22, half * 2, 20, low);
  if (dark > 0.5) ellipse(c, cx + half * 0.3, top + 20, 7, 7, red ? "#ff8a7a" : "#fff2cc");
  rect(c, cx - 1, top + 2, 2, foot - top - 4, WOOD[0]);
  for (let y = top + half; y < foot - 2; y += 15) rect(c, cx - half, y, half * 2, 2, WOOD[0]);
  rect(c, cx - half + 2, top + half + 3, 2, 12, "rgba(255,255,255,.22)");
}

export function sconce(g: Ctx, x: number, y: number): void {
  rect(g, x - 2, y, 4, 12, GOLD[1]);
  rect(g, x - 8, y + 8, 16, 3, GOLD[2]);
  rect(g, x - 8, y + 8, 16, 1, GOLD[4]);
  for (const o of [-7, 4]) rect(g, x + o, y, 3, 8, "#f8f0de");
}

function hatch(g: Ctx, cx: number): void {
  rect(g, cx - 21, 54, 42, 52, INK);
  rect(g, cx - 20, 55, 40, 50, GOLD[1]);
  rect(g, cx - 20, 55, 40, 1, GOLD[4]);
  rect(g, cx - 16, 59, 32, 42, "#0c070c");
  rect(g, cx - 16, 95, 32, 6, STEEL[1]);
  rect(g, cx - 16, 95, 32, 1, STEEL[3]);
  rect(g, cx - 1, 59, 2, 36, STEEL[0]);
  rect(g, cx - 9, 45, 18, 8, GOLD[2]);
  rect(g, cx - 6, 47, 2, 4, "#7a1424");
  rect(g, cx - 1, 47, 2, 4, "#7a1424");
  rect(g, cx + 4, 47, 2, 4, "#7a1424");
}

// ── Furniture ──

export function armour(k: number): HTMLCanvasElement {
  const [c, g] = makeCanvas(34, 74);
  ellipse(g, 17, 69, 15, 5, "#3a1d18");
  rect(g, 2, 64, 30, 5, WOOD[2]);
  rect(g, 2, 64, 30, 1, WOOD[4]);
  // Halberd, and somebody's duster
  rect(g, 29, 4, 2, 60, WOOD[3]);
  rect(g, 26, 8, 8, 9, STEEL[2]);
  rect(g, 32, 6, 2, 13, STEEL[4]);
  rect(g, 29, 0, 2, 8, STEEL[3]);
  if (k === 0) for (let i = 0; i < 5; i++) rect(g, 25 + i * 2, 20 + (i & 1), 2, 7, "#f0c0d0");
  for (const x of [10, 18]) {
    rect(g, x, 44, 7, 20, STEEL[0]);
    rect(g, x + 1, 44, 5, 19, STEEL[2]);
    rect(g, x + 1, 44, 1, 19, STEEL[4]);
    rect(g, x, 52, 7, 2, STEEL[1]);
    rect(g, x - 1, 61, 9, 4, STEEL[1]);
  }
  rect(g, 7, 23, 21, 23, STEEL[0]);
  rect(g, 8, 24, 19, 20, STEEL[2]);
  rect(g, 10, 25, 5, 16, STEEL[3]);
  rect(g, 11, 26, 2, 12, STEEL[4]);
  rect(g, 8, 38, 19, 2, STEEL[1]);
  rect(g, 17, 24, 1, 14, STEEL[1]);
  for (const x of [3, 25]) {
    ellipse(g, x + 3, 26, 5, 5, STEEL[2]);
    rect(g, x + 1, 23, 3, 1, STEEL[4]);
    rect(g, x, 30, 6, 16, STEEL[1]);
    rect(g, x + 1, 30, 3, 15, STEEL[2]);
  }
  ellipse(g, 17, 14, 8, 9, STEEL[0]);
  ellipse(g, 17, 14, 7, 8, STEEL[2]);
  rect(g, 12, 8, 2, 8, STEEL[4]);
  rect(g, 11, 13, 13, 4, "#0c0a10");
  rect(g, 16, 6, 2, 16, STEEL[1]);
  rect(g, 14, 1, 7, 5, k % 2 ? "#3a5ab0" : "#c0243a");
  rect(g, 19, 3, 5, 6, k % 2 ? "#2a4486" : "#8c1a2e");
  return c;
}

function clock(): HTMLCanvasElement {
  const [c, g] = makeCanvas(36, 104);
  rect(g, 2, 8, 32, 96, INK);
  rect(g, 3, 9, 30, 94, WOOD[2]);
  rect(g, 3, 9, 2, 94, WOOD[4]);
  rect(g, 0, 4, 36, 6, WOOD[3]);
  rect(g, 0, 4, 36, 1, GOLD[3]);
  rect(g, 12, 0, 12, 5, WOOD[3]);
  ellipse(g, 18, 25, 12, 12, GOLD[1]);
  ellipse(g, 18, 25, 10, 10, "#fbf4e0");
  for (let i = 0; i < 12; i++) rect(g, 17.5 + Math.sin((i / 12) * Math.PI * 2) * 8, 24.5 - Math.cos((i / 12) * Math.PI * 2) * 8, 1, 1, INK);
  rect(g, 9, 44, 18, 44, GOLD[1]);
  rect(g, 10, 45, 16, 42, "#180c12");
  rect(g, 0, 98, 36, 6, WOOD[1]);
  rect(g, 0, 98, 36, 1, WOOD[4]);
  return c;
}

function vase(): HTMLCanvasElement {
  const [c, g] = makeCanvas(26, 46);
  const r = mulberry32(8);
  rect(g, 3, 36, 20, 10, WOOD[1]);
  rect(g, 3, 36, 20, 2, WOOD[4]);
  ellipse(g, 13, 29, 8, 8, "#2a3c78");
  ellipse(g, 12, 28, 6, 6, "#4a64b0");
  rect(g, 9, 18, 8, 5, "#4a64b0");
  rect(g, 8, 17, 10, 2, "#c8d4f4");
  rect(g, 9, 24, 2, 4, "#c8d4f4");
  for (let i = 0; i < 9; i++) {
    const x = 4 + r() * 15, y = 2 + r() * 12;
    rect(g, x + 1, y + 3, 2, 8, "#2c5a3a");
    rect(g, x, y, 5, 5, "#7a1022");
    rect(g, x + 1, y, 3, 3, "#d8304a");
    rect(g, x + 1, y, 1, 1, "#ff8a9a");
  }
  return c;
}

function banister(): HTMLCanvasElement {
  const h = 4 * T + 34;
  const [c, g] = makeCanvas(22, h);
  for (let y = 8; y < h - 6; y += 11) {
    rect(g, 8, y, 6, 26, WOOD[1]);
    rect(g, 9, y + 2, 2, 20, WOOD[4]);
    rect(g, 7, y + 10, 8, 4, WOOD[3]);
  }
  rect(g, 5, 0, 12, h - 26, WOOD[0]);
  rect(g, 6, 0, 10, h - 28, "#a8553a");
  rect(g, 7, 0, 3, h - 28, "#e0946a");
  rect(g, 3, h - 38, 16, 38, WOOD[0]);
  rect(g, 4, h - 37, 14, 36, WOOD[2]);
  rect(g, 5, h - 37, 2, 36, WOOD[4]);
  ellipse(g, 11, h - 43, 7, 7, GOLD[1]);
  ellipse(g, 10, h - 44, 4, 4, GOLD[3]);
  return c;
}

function stairs(g: Ctx): void {
  const x = 12 * T, w = 6 * T, top = WALL;
  for (let k = 0; k < 8; k++) {
    const y = top + k * 16;
    rect(g, x, y, w, 16, STONE[2]);
    rect(g, x, y, w, 9, STONE[3]);
    rect(g, x, y, w, 1, STONE[4]);
    rect(g, x, y + 10, w, 6, STONE[1]);
    rect(g, x + 34, y, w - 68, 16, "#7d1429");
    rect(g, x + 34, y, w - 68, 9, "#a8243c");
    rect(g, x + 34, y, 3, 16, GOLD[2]);
    rect(g, x + w - 37, y, 3, 16, GOLD[2]);
    rect(g, x + 32, y + 9, w - 64, 1, GOLD[3]);
  }
  // Upstairs, and shut
  rect(g, x - 4, 16, w + 8, WALL - 16, INK);
  rect(g, x, 20, w, WALL - 20, RED[0]);
  for (let i = 0; i < 6; i++) rect(g, x + 8 + i * 31, 20, 14, WALL - 20, i % 2 ? "#4a1022" : "#641830");
  rect(g, x - 4, 16, w + 8, 4, GOLD[2]);
  rect(g, x + w / 2 - 38, 26, 76, 86, GOLD[1]);
  rect(g, x + w / 2 - 37, 27, 74, 1, GOLD[4]);
  likeness(g, x + w / 2);
}

/** Twice life size, by a painter who wished to go home. */
function likeness(g: Ctx, cx: number): void {
  rect(g, cx - 34, 30, 68, 78, "#2a1524");
  ditherRect(g, cx - 34, 30, 68, 78, "#5a1c34", (_x, y) => (y - 30) / 90);
  for (const s of [-1, 1]) for (let i = 0; i < 22; i++) rect(g, cx + s * (10 + i) - 1, 66 - i * 0.7 + Math.abs(Math.sin(i * 0.45)) * 4, 2, 22 - i * 0.6, "#3a1830");
  rect(g, cx - 15, 82, 30, 26, "#f0c0cc");
  rect(g, cx - 19, 96, 38, 12, "#e4a4b4");
  rect(g, cx - 4, 80, 8, 8, "#c0243a");
  ellipse(g, cx, 62, 17, 16, "#9db4e4");
  rect(g, cx - 11, 60, 22, 17, "#fbe0cc");
  rect(g, cx - 13, 53, 26, 8, "#9db4e4");
  rect(g, cx - 8, 65, 4, 6, "#b01426");
  rect(g, cx + 4, 65, 4, 6, "#b01426");
  rect(g, cx - 7, 65, 1, 2, "#ffffff");
  rect(g, cx + 5, 65, 1, 2, "#ffffff");
  rect(g, cx - 3, 74, 6, 1, "#a04a4a");
  rect(g, cx + 2, 75, 1, 2, "#ffffff");
  ellipse(g, cx, 47, 18, 8, "#f4ccd6");
  rect(g, cx - 18, 49, 36, 5, "#fff0f4");
  rect(g, cx - 18, 51, 36, 2, "#c0243a");
}

function table(): HTMLCanvasElement {
  const w = 12 * T + 8;
  const [c, g] = makeCanvas(w, 96);
  rect(g, 10, 70, w - 20, 24, "rgba(20,2,8,.4)");
  for (const x of [14, w / 2 - 6, w - 26]) rect(g, x, 60, 12, 32, WOOD[1]);
  rect(g, 0, 8, w, 60, "#b8a898");
  rect(g, 1, 8, w - 2, 40, "#f8f2e6");
  rect(g, 1, 48, w - 2, 19, "#e2d6c6");
  for (let x = 4; x < w; x += 14) {
    rect(g, x, 50, 5, 15, "#cfc0ae");
    rect(g, x, 65, 9, 4, "#f8f2e6");
  }
  rect(g, 6, 24, w - 12, 11, "#a02238");
  rect(g, 6, 24, w - 12, 1, GOLD[3]);
  rect(g, 6, 34, w - 12, 1, GOLD[3]);
  for (let i = 0; i < 9; i++) {
    const x = 22 + i * 43;
    ellipse(g, x, 43, 8, 3, "#c8d0dc");
    ellipse(g, x, 42, 7, 3, "#ffffff");
    rect(g, x + 12, 36, 4, 5, "#c0243a");
    rect(g, x + 13, 41, 2, 4, "#d8e4f0");
  }
  for (const x of [70, 200, 330]) {
    rect(g, x - 2, 12, 4, 17, GOLD[2]);
    rect(g, x - 12, 14, 24, 2, GOLD[3]);
    for (const o of [-12, -1, 10]) rect(g, x + o, 5, 3, 9, "#fff8e6");
    rect(g, x - 5, 28, 10, 3, GOLD[1]);
  }
  return c;
}

export function throne(): HTMLCanvasElement {
  const [c, g] = makeCanvas(40, 72);
  rect(g, 3, 4, 34, 62, INK);
  rect(g, 4, 5, 32, 60, GOLD[1]);
  rect(g, 7, 9, 26, 40, "#a02238");
  for (let y = 13; y < 46; y += 8) for (let x = 11; x < 32; x += 8) rect(g, x, y, 2, 2, "#6d1022");
  for (const s of [3, 31]) {
    rect(g, s, 0, 6, 10, GOLD[2]);
    rect(g, s + 1, 0, 2, 9, GOLD[4]);
  }
  rect(g, 14, 0, 12, 7, GOLD[2]);
  rect(g, 18, 1, 4, 4, "#e0304a");
  rect(g, 3, 46, 34, 9, "#c23a50");
  rect(g, 5, 60, 5, 12, GOLD[1]);
  rect(g, 30, 60, 5, 12, GOLD[1]);
  return c;
}

function counter(): HTMLCanvasElement {
  const [c, g] = makeCanvas(6 * T, 84);
  rect(g, 0, 18, 192, 64, WOOD[0]);
  rect(g, 0, 18, 192, 38, WOOD[3]);
  for (let x = 0; x < 192; x += 24) rect(g, x, 19, 1, 36, WOOD[2]);
  rect(g, 0, 18, 192, 1, WOOD[4]);
  rect(g, 4, 58, 184, 22, WOOD[1]);
  // Tomorrow's mistakes
  for (let i = 0; i < 9; i++) rect(g, 12 + i * 2, 38 - i * 3, 24 - (i & 1) * 2, 3, i % 2 ? "#dfe8f4" : "#ffffff");
  ellipse(g, 62, 36, 14, 9, "#c07a34");
  ellipse(g, 60, 33, 10, 6, "#e8a850");
  rect(g, 88, 34, 28, 14, "#e8e0d0");
  for (let i = 0; i < 6; i++) rect(g, 91 + i * 4, 37 + (i % 2) * 4, 3, 4, "#c0243a");
  rect(g, 130, 24, 10, 22, "#3a6a3a");
  rect(g, 133, 18, 4, 7, "#3a6a3a");
  rect(g, 131, 32, 8, 8, "#fff0c8");
  ellipse(g, 164, 38, 15, 10, "#8c3a2a");
  ellipse(g, 162, 34, 11, 7, "#c45a3a");
  rect(g, 158, 27, 8, 4, "#4a8a4a");
  return c;
}

function stove(g: Ctx): void {
  const x = 10.4 * T, w = 4.2 * T;
  rect(g, x - 6, 0, w + 12, 40, "#4a3038");
  rect(g, x - 10, 36, w + 20, 8, WOOD[3]);
  for (let i = 0; i < 40; i++) rect(g, x - 4 + hash2(i, 1, 2) * w, 2 + hash2(i, 2, 2) * 30, 9, 4, i % 2 ? "#5c3c44" : "#3c262e");
  rect(g, x, 62, w, 66, INK);
  rect(g, x + 1, 63, w - 2, 64, "#34343e");
  rect(g, x + 1, 63, w - 2, 3, "#6a6a78");
  for (const o of [8, 52, 96]) {
    rect(g, x + o, 78, 30, 34, "#16161c");
    rect(g, x + o + 3, 92, 24, 17, "#ff8a2a");
    rect(g, x + o + 6, 98, 18, 11, "#ffd860");
    rect(g, x + o - 1, 86, 32, 2, "#6a6a78");
  }
}

function pans(g: Ctx, x0: number, n: number): void {
  rect(g, x0 - 6, 26, n * 24 + 8, 3, STEEL[1]);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 24, r = 7 + (i % 3) * 1.5;
    rect(g, x + 5, 29, 2, 14, STEEL[1]);
    ellipse(g, x + 6, 48 + r / 2, r, r, "#6a3414");
    ellipse(g, x + 5, 47 + r / 2, r - 1, r - 1, "#c8743a");
    rect(g, x + 1, 44, 3, 3, "#ffc08a");
  }
}

export function chandelier(): HTMLCanvasElement {
  const [c, g] = makeCanvas(168, 96);
  rect(g, 83, 0, 2, 34, GOLD[1]);
  for (const [y, rx, n] of [[40, 40, 6], [62, 78, 10]] as const) {
    ring(g, 84, y, rx, rx * 0.2, 3, GOLD[2]);
    ring(g, 84, y - 1, rx, rx * 0.2, 1, GOLD[4]);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.3;
      const x = 84 + Math.cos(a) * rx, yy = y + Math.sin(a) * rx * 0.2;
      rect(g, x - 2, yy - 10, 4, 9, "#fff8e6");
      rect(g, x - 3, yy - 1, 6, 2, GOLD[3]);
      for (let k = 0; k < 3; k++) rect(g, x - 1, yy + 4 + k * 5, 2, 3, k % 2 ? "#b8dcf8" : "#ffffff");
    }
  }
  for (let i = 0; i < 9; i++) rect(g, 82 - (4 - Math.abs(i - 4)), 66 + i * 3, 4 + (4 - Math.abs(i - 4)) * 2, 2, i % 2 ? "#cfe8ff" : "#ffffff");
  return c;
}

// ── The rooms ──

interface Lamp {
  x: number;
  y: number;
  r: number;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      const objects: ArtObject[] = [];
      const lamps: Lamp[] = [], panes: number[] = [], flames: Array<[number, number]> = [];
      const put = (img: HTMLCanvasElement, x: number, foot: number, sheer = false) => void objects.push({ img, x: Math.round(x - img.width / 2), y: Math.round(foot - img.height), w: img.width, h: img.height, baseY: foot, sheer });
      const light = (x: number, y: number) => {
        sconce(g, x, y);
        flames.push([x - 6, y - 5], [x + 5, y - 5]);
        lamps.push({ x, y: y + 20, r: 104 });
      };
      const window = (x: number) => {
        gothic(g, x, 40, 22, 88);
        panes.push(x);
      };
      damask(g, 0, w);
      if (def.id === KITCHEN) {
        chess(g, w, h, "#8a5a4a", "#a87860", "rgba(255,240,220,.18)");
        for (let y = 14; y < DADO; y += 8) for (let x = T; x < w - T; x += 14) rect(g, x + ((y >> 3) & 1) * 7, y, 13, 7, hash2(x, y, 3) > 0.5 ? "#cdbfae" : "#d8ccba");
        stove(g);
        pans(g, 5 * T - 20, 3);
        doors(g, 3 * T, false);
        doors(g, 17 * T, true);
        hatch(g, (HATCH_DOWN.x + 0.5) * T);
        put(counter(), 9 * T, (def.height - 4) * T);
        for (const [x, y] of [[12.5, 8.6], [4, 5]] as const) lamps.push({ x: x * T, y: (def.height - y) * T - 60, r: 170 });
      } else {
        const gallery = def.id === GALLERY;
        chess(g, w, h, gallery ? "#4a1a28" : "#6b2233", gallery ? "#7a3a3e" : STONE[3], "rgba(255,255,255,.35)");
        if (def.id === HALL) {
          carpet(g, 12 * T, 8 * T, 6 * T, h - 9 * T + 8);
          stairs(g);
          put(banister(), 11.5 * T, 8 * T + 6);
          put(banister(), 18.5 * T, 8 * T + 6);
          doors(g, 4 * T, false);
          doors(g, 27 * T, false);
          for (const x of [1.9, 6.2, 10.4, 19.6, 25.1, 28.6]) light(x * T, 44);
          portrait(g, 8.6 * T, 30, 34, 44, 3);
          // No glass. One can see the back of it, and a coat hook
          const fx = (FRAME.x + 0.5) * T;
          rect(g, fx - 54, 18, 108, 110, INK);
          rect(g, fx - 52, 20, 104, 106, GOLD[1]);
          rect(g, fx - 52, 20, 104, 2, GOLD[4]);
          rect(g, fx - 49, 23, 98, 100, GOLD[2]);
          for (let i = 0; i < 12; i++) for (const y of [20, 119]) rect(g, fx - 50 + i * 9, y, 4, 6, GOLD[3]);
          rect(g, fx - 44, 28, 88, 96, "#1c1018");
          rect(g, fx - 44, 28, 88, 62, "#3a1622");
          for (let i = 0; i < 4; i++) rect(g, fx - 40 + i * 24, 28, 10, 62, "#4a1c2a");
          rect(g, fx - 44, 90, 88, 34, "#6b4a48");
          rect(g, fx - 44, 90, 88, 2, "#8a6660");
          rect(g, fx - 3, 40, 6, 4, GOLD[1]);
          rect(g, fx - 12, 10, 24, 12, GOLD[2]);
          ellipse(g, fx, 14, 7, 6, "#c0243a");
        } else if (gallery) {
          carpet(g, 1.6 * T, h - 6 * T, w - 3.2 * T, 3 * T);
          doors(g, 3 * T, true);
          doors(g, 41 * T, true);
          doors(g, 22 * T, true);
          for (let i = 0; i < 9; i++) {
            const x = (6.4 + i * 3.9) * T;
            // The library door is half way along
            if (i === 4) continue;
            if (i % 3 === 1) window(x);
            else portrait(g, x - 18, 26, 36, 50, i);
            light(x + 62, 46);
          }
        } else if (def.id === DINING) {
          carpet(g, 5 * T, h - 9.4 * T, 17 * T, 6.2 * T);
          doors(g, 4 * T, false);
          doors(g, 25 * T, false);
          hatch(g, (HATCH_UP.x + 0.5) * T);
          // A fire, though it is no warmer
          rect(g, 11 * T, 44, 5 * T, 84, INK);
          rect(g, 11 * T + 2, 46, 5 * T - 4, 82, STONE[1]);
          rect(g, 11 * T - 8, 40, 5 * T + 16, 9, STONE[2]);
          rect(g, 11 * T - 8, 40, 5 * T + 16, 2, STONE[4]);
          rect(g, 11 * T + 22, 66, 5 * T - 44, 62, "#120a0c");
          portrait(g, 13.5 * T - 40, 14, 36, 26, 1);
          portrait(g, 13.5 * T + 4, 14, 36, 26, 0);
          window(8 * T);
          window(18.4 * T);
          for (const x of [6.2, 10, 16.9, 23]) light(x * T, 46);
          put(table(), 14 * T, (def.height - 6) * T);
          put(throne(), 6.5 * T, (def.height - 7) * T + 4);
          for (const x of [9.2, 14, 18.6]) lamps.push({ x: x * T, y: (def.height - 7) * T - 20, r: 130 });
        }
      }
      sides(g, w, h);
      for (const e of def.exitTiles) {
        rect(g, e.x * T, h - T, T, T, "#12080c");
        rect(g, e.x * T, h - T, T, 20, "#a02238");
        rect(g, e.x * T, h - T + 18, T, 2, GOLD[2]);
      }
      // Down to the sisters
      if (def.id === HALL) for (const [x, c] of [[4, "#a02238"], [24, "#7a1c5a"]] as const) {
        rect(g, x * T - 6, h - T - 8, 2 * T + 12, T + 8, INK);
        rect(g, x * T - 4, h - T - 6, 2 * T + 8, 3, GOLD[2]);
        for (let i = 0; i < 4; i++) {
          rect(g, x * T + i * 2, h - T - 3 + i * 9, 2 * T - i * 4, 9, ["#8c7c80", "#6a5a60", "#483a42", "#2a1e26"][i]!);
          rect(g, x * T + 10 + i * 2, h - T - 3 + i * 9, 2 * T - 20 - i * 4, 8, c);
          rect(g, x * T + i * 2, h - T - 3 + i * 9, 2 * T - i * 4, 1, "rgba(255,240,220,.35)");
        }
      }
      for (const p of def.props ?? []) {
        const k = Number(p.id.split("_")[1] ?? 1) - 1;
        put(p.sprite === "sdm_armour" ? armour(k) : p.sprite === "sdm_clock" ? clock() : vase(), (p.x + 0.5) * T, (def.height - p.y) * T - (p.sprite === "sdm_clock" ? 14 : 4));
      }
      const glow = puff(256, "255,196,120"), cold = puff(256, "255,120,130");
      const crown = def.id === HALL || def.id === DINING ? chandelier() : null;
      const crownX = def.id === HALL ? 15 * T : 14 * T, crownY = def.id === HALL ? 9 * T : 5.4 * T;
      return {
        background,
        objects,
        bgColor: "#12060c",
        drawUnder(c: Ctx, now: number, v: ViewRect): void {
          const dark = mood.minute < 6 * 60 || mood.minute >= 18.5 * 60 ? 1 : 0;
          for (const x of panes) if (x > v.minX - 40 && x < v.maxX + 40) pane(c, x, 40, 22, 88, dark, mood.day % 7 === 5);
          flames.forEach(([x, y], i) => {
            if (x < v.minX - 8 || x > v.maxX + 8) return;
            const f = Math.sin(now * 0.011 + i * 2.1) + Math.sin(now * 0.017 + i);
            rect(c, x - 1, y - f * 0.6, 3, 5 + f * 0.6, "#ff9a3a");
            rect(c, x, y + 1 - f * 0.4, 1, 3, "#fff4c0");
          });
          if (def.id === DINING) {
            const x0 = 11 * T + 28;
            for (let i = 0; i < 12; i++) {
              const f = 22 + Math.sin(now * 0.009 + i * 1.7) * 12 + Math.sin(now * 0.021 + i * 3) * 6;
              rect(c, x0 + i * 9, 126 - f, 8, f, "#e8502a");
              rect(c, x0 + i * 9 + 2, 126 - f * 0.6, 5, f * 0.6, "#ffb84a");
            }
          }
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          c.globalAlpha = 0.3;
          c.fillStyle = "#1c0620";
          c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
          c.globalCompositeOperation = "lighter";
          for (const l of lamps) {
            if (l.x + l.r < v.minX || l.x - l.r > v.maxX || l.y - l.r > v.maxY || l.y + l.r < v.minY) continue;
            c.globalAlpha = 0.2 + Math.sin(now * 0.004 + l.x) * 0.015;
            c.drawImage(glow, l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
          }
          c.globalAlpha = 0.1;
          for (const x of panes) c.drawImage(cold, x - 60, 60, 120, 170);
          if (crown) {
            c.globalAlpha = 0.24;
            c.drawImage(glow, crownX - 230, crownY - 90, 460, 300);
            c.globalCompositeOperation = "source-over";
            c.globalAlpha = Math.abs(mood.px - crownX) < 120 && Math.abs(mood.py - crownY) < 90 ? 0.35 : 0.92;
            c.save();
            c.translate(crownX, crownY - 110);
            c.rotate(Math.sin(now * 0.0009) * 0.02);
            c.drawImage(crown, -84, 0);
            c.restore();
          }
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
        },
      };
    },
  };
}
