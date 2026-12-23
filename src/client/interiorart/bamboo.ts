/**
 * The clearings of the Bamboo Forest of the Lost (`shared/lost.ts`). All four are painted by the same rules from their
 * layouts, which is the point of them. What is different, and what gives the way on away, comes out of `mood`.
 */
import type { InteriorDef } from "../../shared/interiors";
import { Clue, GATES, type Side } from "../../shared/lost";
import { nightAmount } from "../../shared/campus_clock";
import { appUrl } from "../base";
import { getRabbitSheet } from "../critters";
import { clump, trunk } from "./bamboo_art";
import { mood } from "./mood";
import { bayer, Dots, ellipse, hash2, makeCanvas, mulberry32, px, rect, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

export const BAMBOO_SPRITES: ReadonlySet<string> = new Set(["lost_lantern", "lost_jizo", "lost_grill", "lost_well"]);

/** Soft noise. One for each row-by-row pass, because it remembers where it was: the next dot is mostly in the same cell. */
export function grain(seed: number): (x: number, y: number) => number {
  let row = NaN, bend = 0, cx = NaN, cy = NaN, nw = 0, ne = 0, sw = 0, se = 0;
  return (px0, py0) => {
    if (py0 !== row) {
      row = py0;
      bend = Math.sin(py0 * 0.9) * 0.35;
    }
    // Turned, and bent a little: a lattice that lines up with the tiles shows
    const x = px0 * 0.83 - py0 * 0.56 + bend, y = px0 * 0.56 + py0 * 0.83 + Math.sin(px0 * 0.8) * 0.35;
    const xi = Math.floor(x), yi = Math.floor(y);
    if (xi !== cx || yi !== cy) {
      cx = xi;
      cy = yi;
      nw = hash2(xi, yi, seed);
      ne = hash2(xi + 1, yi, seed);
      sw = hash2(xi, yi + 1, seed);
      se = hash2(xi + 1, yi + 1, seed);
    }
    const u = x - xi, v = y - yi;
    const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
    const top = nw * (1 - a) + ne * a;
    return top * (1 - b) + (sw * (1 - a) + se * a) * b;
  };
}

const MOSS = ["#17352f", "#1f473b", "#2a5946", "#386c50", "#4c8058"];
const LITTER = ["#4d5a40", "#66704a", "#7f8556", "#999a66", "#b0ac78"];
const UNDER = ["#0e2526", "#122e2c", "#173833", "#1d433b"];

/** Soft-edged floor out of a tile map: `inside(x, y)` in tiles, 0 to 1, blurred over half a tile and ragged by noise. */
export function field(def: InteriorDef, test: (ch: string) => boolean): (x: number, y: number) => number {
  // One tile more all round, the same as the tile beside it
  const wide = def.width + 2;
  const tiles = Uint8Array.from({ length: wide * (def.height + 2) }, (_, i) => {
    const x = (i % wide) - 1, y = Math.floor(i / wide) - 1;
    return test(def.layout[Math.min(def.height - 1, Math.max(0, y))]?.[Math.min(def.width - 1, Math.max(0, x))] ?? " ") ? 1 : 0;
  });
  return (x, y) => {
    const xi = Math.floor(x - 0.5), yi = Math.floor(y - 0.5);
    const u = x - 0.5 - xi, v = y - 0.5 - yi;
    const i = (yi + 1) * wide + xi + 1;
    return (tiles[i]! * (1 - u) + tiles[i + 1]! * u) * (1 - v) + (tiles[i + wide]! * (1 - u) + tiles[i + wide + 1]! * u) * v;
  };
}

export function paintForestFloor(g: Ctx, def: InteriorDef, seed: number): void {
  const w = def.width * T, h = def.height * T;
  const floor = field(def, (c) => c !== " ");
  const path = field(def, (c) => c === "p" || c === "D");
  const broad = grain(seed), fine = grain(seed + 1), edge = grain(seed + 2);
  const dots = new Dots(w, h);
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const tx = x / T, ty = y / T;
      const n = broad(tx * 1.7, ty * 1.7) * 0.6 + fine(tx * 5, ty * 5) * 0.4;
      const d = bayer(x >> 1, y >> 1);
      let ramp = UNDER;
      let v = n * 3.2;
      const f = floor(tx, ty) + (n - 0.5) * 0.7;
      if (f > 0.42) {
        ramp = MOSS;
        v = 0.4 + n * 3.4 + Math.min(1, (f - 0.42) * 2) * 0.9;
        const p = path(tx, ty) + (edge(tx * 3.1, ty * 3.1) - 0.5) * 0.9;
        if (p > 0.68 + d * 0.06) {
          ramp = LITTER;
          v = 0.7 + n * 3.6;
        }
      } else if (f > 0.3) v += 0.8;
      dots.put(x, y, ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor(v + d * 0.45 - 0.22)))]!);
    }
  }
  dots.lay(g);
  // Fallen leaves, thickest where people walk; ferns, thickest where they do not
  const r = mulberry32(seed + 9);
  for (let i = 0; i < 1500; i++) {
    const x = r() * w, y = r() * h;
    const p = path(x / T, y / T);
    const f = floor(x / T, y / T);
    if (f < 0.5) continue;
    if (p > 0.3 ? r() < 0.75 : r() < 0.22) {
      g.fillStyle = ["#c2b984", "#a39c62", "#8a8f56", "#d6cc9a", "#6e7a4a"][Math.floor(r() * 5)]!;
      const way = r() < 0.5 ? 1 : -1;
      const n = 3 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) g.fillRect(Math.round(x + k * way), Math.round(y + k * 0.4), k === n - 1 ? 1 : 2, 1);
    } else if (p < 0.12 && r() < 0.3) {
      for (let k = -2; k <= 2; k++) {
        g.fillStyle = k % 2 ? "#5b9560" : "#3f7a54";
        for (let q = 0; q < 6; q++) g.fillRect(Math.round(x + k * q * 0.8), Math.round(y - q + (k * k * q * q) / 60), 1, 2);
      }
    }
  }
}

/** How far a tile is from the nearest one of some kind, up to `most`. */
function distances(def: InteriorDef, most: number): (x: number, y: number) => number {
  const { width: w, height: h } = def;
  const d = new Float32Array(w * h).fill(99);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (def.layout[y]![x] === " ") continue;
    for (let j = -most; j <= most; j++) for (let i = -most; i <= most; i++) {
      const q = (y + j) * w + x + i;
      if (x + i >= 0 && x + i < w && y + j >= 0 && y + j < h) d[q] = Math.min(d[q]!, Math.hypot(i, j));
    }
  }
  return (x, y) => d[y * w + x] ?? 99;
}

/** Stalks wherever nobody can walk, crowded at the edge of the light and paler behind it. */
export function plant(def: InteriorDef, seed: number, keep: (x: number, y: number) => boolean = () => true): ArtObject[] {
  const r = mulberry32(seed);
  const kinds = [0, 1, 2].map((depth) => [0, 1, 2, 3].map((i) => clump(seed + depth * 10 + i, depth === 0 ? 62 : 74, [150, 172, 186][depth]! + i * 9, [4, 6, 7][depth]!, depth)));
  const away = distances(def, 7);
  const out: ArtObject[] = [];
  for (let y = 0; y < def.height; y++) {
    for (let x = 0; x < def.width; x++) {
      const d = away(x, y);
      if (d < 0.9 || !keep(x, def.height - 1 - y)) continue;
      const depth = d < 2.2 ? 0 : d < 4.2 ? 1 : 2;
      if (r() > [0.44, 0.4, 0.34][depth]!) continue;
      const img = kinds[depth]![Math.floor(r() * 4)]!;
      const cx = (x + 0.5 + (r() - 0.5) * 0.7) * T;
      const baseY = Math.round((y + 0.75 + (r() - 0.5) * 0.4) * T);
      out.push({ img, x: Math.round(cx - img.width / 2), y: baseY - img.height, w: img.width, h: img.height, baseY, sheer: true });
    }
  }
  return out;
}

// ── What stands in the middle ──

export function lantern(g: Ctx, x: number, y: number, lit: 0 | 1 | 2): void {
  const s = ["#2f3a3a", "#56645f", "#7f8d82", "#a9b5a4"];
  rect(g, x - 8, y - 4, 16, 4, s[1]!);
  rect(g, x - 8, y - 5, 16, 1, s[2]!);
  rect(g, x - 3, y - 20, 6, 15, s[1]!);
  rect(g, x - 3, y - 20, 2, 15, s[2]!);
  rect(g, x - 7, y - 23, 14, 3, s[2]!);
  rect(g, x - 6, y - 33, 12, 10, s[1]!);
  rect(g, x - 4, y - 32, 8, 8, lit === 1 ? "#ffd37a" : lit === 2 ? "#7fd0ff" : "#16201f");
  if (lit) rect(g, x - 2, y - 30, 4, 5, lit === 1 ? "#fff3c4" : "#e6f8ff");
  rect(g, x - 1, y - 33, 2, 10, s[0]!);
  for (let i = 0; i < 6; i++) rect(g, x - 11 + i * 2, y - 34 - i, 22 - i * 4, 1, s[i < 2 ? 1 : 2]!);
  rect(g, x - 1, y - 43, 2, 4, s[3]!);
  // Moss, on the side where nobody looks
  for (let i = 0; i < 14; i++) px(g, x - 8 + ((i * 7) % 15), y - 5 - ((i * 11) % 28), i % 2 ? "#5c8a4c" : "#48743f");
}

function jizo(g: Ctx, x: number, y: number, facing: number): void {
  const s = ["#38423f", "#66736b", "#8e9b8d", "#b6c0ae"];
  rect(g, x - 9, y - 5, 18, 5, s[1]!);
  rect(g, x - 9, y - 6, 18, 1, s[2]!);
  ellipse(g, x, y - 13, 8, 9, s[1]!);
  ellipse(g, x - 1, y - 14, 6, 7, s[2]!);
  ellipse(g, x, y - 27, 7, 7, s[1]!);
  ellipse(g, x - 1, y - 28, 6, 6, s[2]!);
  if (facing !== 2) {
    rect(g, x - 6, y - 21, 12, 5, "#c23a44");
    rect(g, x - 4, y - 16, 8, 2, "#9c2836");
    const o = facing === 0 ? 0 : facing;
    rect(g, x - 4 + o * 2, y - 28, 2, 1, s[0]!);
    rect(g, x + 2 + o * 2, y - 28, 2, 1, s[0]!);
    rect(g, x - 1 + o * 2, y - 25, 2, 1, s[0]!);
  } else rect(g, x - 5, y - 21, 10, 2, "#9c2836");
  for (let i = 0; i < 9; i++) px(g, x - 7 + ((i * 5) % 14), y - 7 - ((i * 13) % 22), "#5c8a4c");
}

function grill(g: Ctx, x: number, y: number, more: number): void {
  rect(g, x - 15, y - 3, 3, 3, "#3a2a20");
  rect(g, x + 12, y - 3, 3, 3, "#3a2a20");
  rect(g, x - 16, y - 15, 32, 12, "#5a4030");
  rect(g, x - 16, y - 15, 32, 2, "#7c5a40");
  rect(g, x - 13, y - 11, 26, 5, "#2a1c18");
  for (let i = 0; i < 8; i++) rect(g, x - 12 + i * 3, y - 10 + (i % 2), 2, 2, i % 3 ? "#e8662c" : "#ffc25a");
  for (let i = 0; i < 4 + more; i++) {
    const sx = x - 13 + i * (26 / (4 + more));
    rect(g, sx, y - 21, 1, 9, "#d8b87a");
    rect(g, sx - 1, y - 20, 3, 2, "#b8703a");
    rect(g, sx - 1, y - 17, 3, 2, "#cf8a48");
  }
  // A paper lantern on a stick
  rect(g, x + 18, y - 34, 2, 34, "#4a3626");
  ellipse(g, x + 19, y - 36, 6, 8, "#c9402f");
  ellipse(g, x + 18, y - 37, 4, 6, "#ec6a48");
  rect(g, x + 15, y - 45, 8, 2, "#2a1c18");
  rect(g, x + 15, y - 29, 8, 2, "#2a1c18");
}

function well(g: Ctx, x: number, y: number, rounds: number): void {
  const s = ["#2c3636", "#55625d", "#7d8a80", "#a3ae9f"];
  ellipse(g, x, y - 5, 16, 7, s[1]!);
  rect(g, x - 16, y - 14, 32, 9, s[1]!);
  for (let i = 0; i < 6; i++) rect(g, x - 15 + i * 5 + (i % 2), y - 13 + (i % 2) * 4, 4, 3, s[2]!);
  ellipse(g, x, y - 14, 16, 6, s[3]!);
  ellipse(g, x, y - 14, 13, 4, "#0a1416");
  rect(g, x - 15, y - 44, 3, 30, "#5a4030");
  rect(g, x + 12, y - 44, 3, 30, "#5a4030");
  rect(g, x - 18, y - 47, 36, 4, "#6e5038");
  const deep = rounds % 2 ? 24 : 12;
  rect(g, x, y - 43, 1, deep, "#d8c08a");
  if (rounds % 2 === 0) {
    rect(g, x - 4, y - 32, 8, 7, "#7c5a40");
    rect(g, x - 4, y - 32, 8, 1, "#a67c58");
  }
  // From the second time on, somebody else is looking in, from the other side
  if (rounds >= 2) {
    rect(g, x - 5, y - 16, 2, 2, "#f2e27a");
    rect(g, x + 2, y - 16, 2, 2, "#f2e27a");
  }
}

function furnish(g: Ctx, sprite: string, rounds: number): void {
  g.clearRect(0, 0, 64, 64);
  if (sprite === "lost_lantern") lantern(g, 32, 62, rounds === 0 ? 1 : rounds % 2 ? 0 : 2);
  else if (sprite === "lost_jizo") jizo(g, 32, 62, rounds === 0 ? 2 : rounds === 1 ? 1 : 0);
  else if (sprite === "lost_grill") grill(g, 32, 62, Math.min(5, rounds));
  else well(g, 32, 62, rounds);
}

// ── Air ──

export function puff(size: number, rgb: string): HTMLCanvasElement {
  const [c, g] = makeCanvas(size, size);
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.5, `rgba(${rgb},.45)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

/** Slanted bars of light with soft ends, once by day and once by moon. */
function shafts(rgb: string): HTMLCanvasElement {
  const [c, g] = makeCanvas(360, 420);
  const r = mulberry32(4);
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 62 + r() * 26, w = 14 + r() * 34;
    const a = 0.09 + r() * 0.08;
    // Nested, so that the edges are soft
    for (let k = 0; k < 6; k++) {
      const half = (w / 2) * (1 - k / 7);
      const grad = g.createLinearGradient(0, 0, 0, 420);
      grad.addColorStop(0, `rgba(${rgb},0)`);
      grad.addColorStop(0.3, `rgba(${rgb},${a / 6})`);
      grad.addColorStop(0.7, `rgba(${rgb},${a / 8})`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(x - half, 0);
      g.lineTo(x + half, 0);
      g.lineTo(x + half * 1.3 - 70, 420);
      g.lineTo(x - half * 1.3 - 70, 420);
      g.fill();
    }
  }
  return c;
}

export class Air {
  private readonly mist = puff(256, "196,222,214");
  private readonly day = shafts("240,250,190");
  private readonly moon = shafts("176,206,255");
  private readonly near = [0, 1, 2].map((i) => trunk(31 + i, 20 + i * 5, 720));
  private readonly dots: Array<{ x: number; y: number; p: number }>;

  constructor(readonly w: number, readonly h: number, seed: number) {
    const r = mulberry32(seed);
    this.dots = Array.from({ length: 22 }, () => ({ x: r() * w, y: r() * h, p: r() * 6.28 }));
  }

  draw(g: Ctx, now: number, v: ViewRect, thick = 1): void {
    const t = now * 0.001;
    const night = nightAmount(mood.minute);
    const cx = (v.minX + v.maxX) / 2, cy = (v.minY + v.maxY) / 2;
    // The hour, without which it would always be the same green afternoon
    if (night > 0.02) {
      g.globalAlpha = night * 0.5;
      g.fillStyle = "#0b1a3c";
      g.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
    }
    g.globalCompositeOperation = "lighter";
    const bars = night > 0.5 ? this.moon : this.day;
    for (let i = -1; i < 3; i++) {
      const x = Math.floor(cx / 420 + i - 0.5) * 420 + 60;
      g.globalAlpha = (0.72 + 0.28 * Math.sin(t * 0.3 + x)) * (night > 0.5 ? night : 1 - night);
      if (x + 360 > v.minX && x < v.maxX) g.drawImage(bars, x, cy - 230);
    }
    g.globalCompositeOperation = "source-over";
    // Mist: little of it where one stands, all of it at the edges
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4 + 0.6;
      const mx = this.w / 2 + Math.cos(a) * this.w * 0.47 + Math.sin(t * 0.09 + i) * 60;
      const my = this.h / 2 + Math.sin(a) * this.h * 0.47 + Math.cos(t * 0.07 + i * 2) * 24;
      const size = 380 + (i % 4) * 90;
      if (mx + size / 2 < v.minX || mx - size / 2 > v.maxX || my + size / 3 < v.minY || my - size / 3 > v.maxY) continue;
      g.globalAlpha = (0.34 - night * 0.14) * thick;
      g.drawImage(this.mist, mx - size / 2, my - size / 3, size, size * 0.66);
    }
    // Leaves on their way down
    for (let i = 0; i < 14; i++) {
      const u = (t * 0.055 + i * 0.137) % 1;
      const lx = v.minX + (((i * 197 - cx * 0.2) % 700) + 700) % 700 + Math.sin(t * 1.3 + i * 2) * 14;
      const ly = v.minY + u * (v.maxY - v.minY);
      g.globalAlpha = 0.9 * Math.sin(u * Math.PI);
      g.fillStyle = i % 3 ? "#a9b866" : "#d3c98a";
      const turn = Math.sin(t * 2.2 + i) > 0;
      g.fillRect(Math.round(lx), Math.round(ly), turn ? 5 : 2, turn ? 1 : 3);
    }
    if (night > 0.2) for (const f of this.dots) {
      const x = f.x + Math.sin(t * 0.5 + f.p) * 26, y = f.y + Math.cos(t * 0.4 + f.p * 2) * 16;
      g.globalAlpha = night * Math.max(0, Math.sin(t * 1.6 + f.p));
      g.fillStyle = "#dcf8a0";
      g.fillRect(Math.round(x), Math.round(y), 2, 2);
    }
    // Stalks between us and all this. They go by faster than the rest, and step aside for whoever is in the middle
    for (let i = -2; i <= 2; i++) {
      const cell = Math.round(cx / 330) + i;
      const wx = cell * 330 + (hash2(cell, 3, 5) - 0.5) * 150;
      const x = cx + (wx - cx) * 1.7;
      const off = Math.abs(x - cx);
      const img = this.near[((cell % 3) + 3) % 3]!;
      if (x < v.minX - 40 || x > v.maxX + 40) continue;
      g.globalAlpha = 0.94 * Math.max(0, Math.min(1, (off - 165) / 45));
      if (g.globalAlpha > 0.02) g.drawImage(img, Math.round(x - img.width / 2), Math.round(cy - 360 + Math.sin(t * 0.4 + cell) * 2));
    }
    g.globalAlpha = 1;
  }
}

const TEWI = { x: 14, y: 10 };

export function createArtPack(): ArtPack {
  let tewi: HTMLImageElement | null = null;
  return {
    bake(def: InteriorDef): BakedZone {
      const seed = 100 + def.id.charCodeAt(def.id.length - 1) * 7;
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      paintForestFloor(g, def, seed);
      const objects = plant(def, seed + 3);
      const prop = def.props![0]!;
      const [pic, pg] = makeCanvas(64, 64);
      let shown = -1;
      const thing: ArtObject = { img: pic, x: prop.x * T + 16 - 32, y: (def.height - prop.y) * T - 66, w: 64, h: 64, baseY: (def.height - prop.y) * T - 4 };
      objects.push(thing);
      const extra: ArtObject[] = [];
      // Some day the jizo will outnumber us
      if (prop.sprite === "lost_jizo") for (let i = 0; i < 4; i++) {
        const [c, cg] = makeCanvas(64, 64);
        jizo(cg, 32, 62, i % 2 ? 0 : 1);
        extra.push({ img: c, x: thing.x + [34, -30, 62, 18][i]!, y: thing.y + [10, 8, -10, -22][i]!, w: 64, h: 64, baseY: thing.baseY + [10, 8, -10, -22][i]! });
      }
      const still = objects.slice();
      const air = new Air(w, h, seed);
      const lamps = { n: 0, e: 0, s: 0, w: 0 } as Record<Side, number>;
      const [dark, dg] = makeCanvas(32, 48);
      const [lit, lg] = makeCanvas(32, 48);
      lantern(dg, 16, 47, 0);
      lantern(lg, 16, 47, 1);
      const glow = puff(128, "255,206,120");
      let bunny = { u: 0, gone: 0 };

      const post = (s: Side): { x: number; y: number } => {
        const gate = GATES[s];
        const x = (gate.x + 0.5) * T, y = (def.height - gate.y - 0.5) * T;
        return s === "n" ? { x: x + 70, y: y + 130 } : s === "s" ? { x: x + 70, y: y - 74 } : s === "e" ? { x: x - 118, y: y - 56 } : { x: x + 118, y: y - 56 };
      };
      const gateAt = (s: Side) => ({ x: (GATES[s].x + 0.5) * T, y: (def.height - GATES[s].y - 0.5) * T });

      return {
        background,
        objects,
        bgColor: "#10292a",
        drawUnder(c: Ctx, now: number): void {
          if (shown !== mood.rounds) {
            shown = mood.rounds;
            furnish(pg, prop.sprite, shown);
            objects.length = 0;
            objects.push(...still, ...extra.slice(0, Math.max(0, shown - 1)));
          }
          const t = now * 0.001;
          // Mist standing in all four ways out
          for (const s of ["n", "e", "s", "w"] as const) {
            const p = gateAt(s);
            c.globalAlpha = 0.5;
            c.drawImage(mistPuff(), p.x - 130, p.y - 90, 260, 180);
          }
          c.globalAlpha = 1;
          if (def.id === "lost_2") {
            if (!tewi) {
              tewi = new Image();
              tewi.src = appUrl("content/sprites/characters/tewi.png");
            }
            if (tewi.complete && tewi.naturalWidth) {
              const x = TEWI.x * T, y = (def.height - 1 - TEWI.y) * T;
              const hop = Math.abs(Math.sin(t * 2.4)) * (Math.sin(t * 0.7) > 0.4 ? 5 : 0);
              const row = Math.abs(mood.px - x - 16) > Math.abs(mood.py - y) ? (mood.px < x ? 1 : 2) : mood.py < y ? 3 : 0;
              c.fillStyle = "rgba(8,20,18,.35)";
              c.fillRect(x + 8, y + 27, 16, 3);
              c.drawImage(tewi, 32, row * 32, 32, 32, x, Math.round(y - 4 - hop), 32, 32);
            }
          }
          if (mood.clue === Clue.Lantern) for (const s of ["n", "e", "s", "w"] as const) {
            const p = post(s);
            const on = s === mood.way;
            lamps[s] = on ? 0.8 + 0.2 * Math.sin(t * 7 + Math.sin(t * 13)) : 0;
            c.drawImage(on ? lit : dark, Math.round(p.x - 16), Math.round(p.y - 47));
          }
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          air.draw(c, now, v);
          const t = now * 0.001;
          if (prop.sprite === "lost_grill" || (prop.sprite === "lost_lantern" && mood.rounds % 2 === 0)) {
            c.globalCompositeOperation = "lighter";
            c.globalAlpha = 0.42 + 0.06 * Math.sin(t * 6);
            c.drawImage(glow, thing.x - 48, thing.y - 40, 160, 150);
            c.globalCompositeOperation = "source-over";
          }
          const way = mood.way;
          if (way) {
            const to = gateAt(way);
            const from = { x: w / 2, y: h / 2 };
            if (mood.clue === Clue.Fireflies) {
              for (let i = 0; i < 16; i++) {
                const u = (t * 0.11 + i / 16) % 1;
                const x = from.x + (to.x - from.x) * u + Math.sin(t * 1.4 + i * 2.1) * 22 * (1 - u * 0.6);
                const y = from.y + (to.y - from.y) * u + Math.cos(t * 1.1 + i * 1.7) * 18 * (1 - u * 0.6) - 14;
                c.globalAlpha = Math.sin(u * Math.PI) * (0.65 + 0.35 * Math.sin(t * 5 + i * 3));
                c.fillStyle = "#c8f078";
                c.fillRect(Math.round(x) - 1, Math.round(y) - 1, 4, 4);
                c.fillStyle = "#fbffd8";
                c.fillRect(Math.round(x), Math.round(y), 2, 2);
              }
            } else if (mood.clue === Clue.Smoke) {
              for (let i = 0; i < 12; i++) {
                const u = (t * 0.07 + i / 12) % 1;
                const x = to.x + (from.x - to.x) * u * 0.8 + Math.sin(u * 9 + t * 0.6) * 12;
                const y = to.y + (from.y - to.y) * u * 0.8 - 24 - u * 26 + Math.cos(u * 7 + t * 0.5) * 8;
                const size = 26 + u * 62;
                c.globalAlpha = 0.5 * Math.sin(Math.min(1, u * 3) * Math.PI * 0.5) * (1 - u);
                c.drawImage(smokePuff(), x - size / 2, y - size / 2, size, size);
                if (i % 3 === 0 && u < 0.4) {
                  c.globalAlpha = 1 - u * 2.4;
                  rect(c, x + 5, y - 6, 2, 2, "#ffb050");
                }
              }
            } else if (mood.clue === Clue.Lantern) {
              const p = post(way);
              c.globalCompositeOperation = "lighter";
              c.globalAlpha = 0.55 * lamps[way];
              c.drawImage(glow, p.x - 64, p.y - 92, 128, 128);
              c.globalCompositeOperation = "source-over";
            }
            // The rabbit always turns up for somebody who has been round twice
            if (mood.clue === Clue.Rabbit || mood.rounds >= 2) {
              const home = { x: from.x + (to.x - from.x) * 0.62, y: from.y + (to.y - from.y) * 0.62 };
              const close = Math.hypot(mood.px - (home.x + (to.x - home.x) * bunny.u), mood.py - (home.y + (to.y - home.y) * bunny.u)) < 84;
              if (bunny.gone > now) bunny.u = 1.2;
              else if (bunny.u >= 1.15) bunny = Math.hypot(mood.px - home.x, mood.py - home.y) > 130 ? { u: 0, gone: 0 } : { u: 1.2, gone: now + 600 };
              else if (close || (bunny.u % 0.2 > 0.02 && bunny.u > 0)) {
                bunny.u += 0.012;
                if (bunny.u >= 1.15) bunny.gone = now + 3500;
              }
              const sheet = getRabbitSheet();
              if (sheet && bunny.u < 1.15) {
                const going = bunny.u % 0.2 > 0.02;
                const x = home.x + (to.x - home.x) * bunny.u, y = home.y + (to.y - home.y) * bunny.u;
                const up = going ? Math.sin(((bunny.u % 0.2) / 0.2) * Math.PI) * 11 : 0;
                const bw = sheet.width / 4, bh = sheet.height / 2;
                c.globalAlpha = Math.min(1, (1.15 - bunny.u) * 5);
                c.fillStyle = "rgba(8,20,18,.35)";
                c.fillRect(Math.round(x - 6), Math.round(y + 9), 12, 3);
                c.drawImage(sheet, (going ? 2 : Math.sin(t * 2.4) > 0.4 ? 1 : 0) * bw, (to.x >= from.x ? 0 : 1) * bh, bw, bh, Math.round(x - bw * 0.65), Math.round(y + 11 - bh * 1.3 - up), bw * 1.3, bh * 1.3);
              }
            }
          }
          c.globalAlpha = 1;
        },
      };
    },
  };
}

let mistCache: HTMLCanvasElement | null = null;
const mistPuff = (): HTMLCanvasElement => (mistCache ??= puff(128, "178,208,200"));
let smokeCache: HTMLCanvasElement | null = null;
const smokePuff = (): HTMLCanvasElement => (smokeCache ??= puff(64, "214,206,196"));
