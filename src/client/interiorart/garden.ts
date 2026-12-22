/** Eientei as it is at the far end of the bamboo: one very long house, a dry garden, and a pond with the moon in it. */
import { nightAmount } from "../../shared/campus_clock";
import type { InteriorDef } from "../../shared/interiors";
import { getRabbitSheet } from "../critters";
import { Air, field, lantern, plant, puff, smooth } from "./bamboo";
import { mood } from "./mood";
import { bayer, ellipse, hash2, makeCanvas, mulberry32, px, rect, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

export const GARDEN_SPRITES: ReadonlySet<string> = new Set(["garden_mortar", "garden_lantern", "garden_pine"]);

const MOSS = ["#1b3b33", "#24503f", "#306349", "#417a55", "#58905e"];
const GRAVEL = ["#a7aa9c", "#b7b9aa", "#c7c8b8", "#d6d6c6"];
const WATER = ["#0f2c40", "#143a50", "#1a4a60", "#235d72"];
/** Middle of the pond, in tiles from the south-west. */
export const MOON = { x: 25, y: 9 };

function ground(g: Ctx, def: InteriorDef): void {
  const w = def.width * T, h = def.height * T;
  const floor = field(def, (c) => c !== " ");
  const gravel = field(def, (c) => c === "g");
  const pond = field(def, (c) => c === "X" || c === "s");
  /** Moss for a good way round the pond, whatever the plan says about gravel. */
  const bank = (x: number, y: number) => Math.hypot((x - 25.4) / 6.4, (y - (def.height - 10)) / 5.6);
  for (let y = 224; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      const tx = x / T, ty = y / T;
      const n = smooth(tx * 1.7, ty * 1.7, 8) * 0.6 + smooth(tx * 5, ty * 5, 9) * 0.4;
      const d = bayer(x >> 1, y >> 1);
      const f = floor(tx, ty) + (n - 0.5) * 0.5;
      let ramp = MOSS;
      let v = f > 0.42 ? 1 + n * 3 : n * 2;
      if (bank(tx, ty) + (n - 0.5) * 0.3 < 1) {
        const p = pond(tx, ty) + (n - 0.5) * 0.25;
        if (p > 0.5) {
          ramp = WATER;
          v = 0.4 + n * 2.6 + (p < 0.62 ? 1.2 : 0);
        } else if (p > 0.34) {
          // Round stones along the edge
          ramp = ["#3d4a47", "#5a6862", "#7f8d82", "#a4b0a0"];
          v = 0.6 + smooth(tx * 3.2, ty * 3.2, 4) * 3.4;
        }
      } else if (gravel(tx, ty) + (n - 0.5) * 0.4 > 0.62) {
        ramp = GRAVEL;
        // Raked: rings about the stones, long lines everywhere else
        const k = Math.min(Math.hypot(tx - 8.5, (ty - (def.height - 9.5)) * 1.4), Math.hypot(tx - 7.5, (ty - (def.height - 14.5)) * 1.4));
        const line = k < 3 ? k * 16 : ty * 16 + Math.sin(tx * 0.8) * 3;
        v = ((((Math.floor(line) % 5) + 5) % 5) === 0 ? 0.3 : 2.1) + n * 1.2;
      }
      g.fillStyle = ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor(v + d * 0.45 - 0.22)))]!;
      g.fillRect(x, y, 2, 2);
    }
  }
  // Flat stones up to the house
  const r = mulberry32(12);
  for (let y = 0; y < 18; y++) {
    const at = 18.5 + Math.sin(y * 0.45) * (y > 2 && y < 15 ? 1.2 : 0);
    for (const q of [0, 1]) {
      const cx = at * T + (q ? 17 : -15) + (r() - 0.5) * 6, cy = (def.height - y - 0.5) * T + (q ? 8 : -6) + (r() - 0.5) * 4;
      const rx = 12 + r() * 4, ry = 7 + r() * 2;
      ellipse(g, cx, cy + 2, rx, ry, "#22443a");
      ellipse(g, cx, cy, rx, ry, "#6f7f77");
      ellipse(g, cx - 1, cy - 1, rx - 2, ry - 2, "#8e9c8f");
      ellipse(g, cx - 3, cy - 2, rx - 7, ry - 4, "#a6b2a2");
    }
  }
  for (const x of [21, 22, 23, 24]) {
    const cx = (x + 0.5) * T, cy = (def.height - 9.5) * T;
    ellipse(g, cx, cy + 4, 14, 10, "#0c2030");
    ellipse(g, cx, cy, 14, 10, "#5d6c67");
    ellipse(g, cx - 1, cy - 1, 12, 8, "#8b998d");
    ellipse(g, cx - 3, cy - 3, 7, 4, "#a9b5a4");
  }
  // Leaves of the water lilies
  for (const [lx, ly, s] of [[27.8, 11.6, 9], [28.4, 10.9, 7], [23, 12.1, 8], [27.2, 7.2, 8], [22.8, 6.9, 6]] as const) {
    ellipse(g, lx * T, (def.height - ly) * T, s, s * 0.6, "#2f7a52");
    ellipse(g, lx * T - 1, (def.height - ly) * T - 1, s - 2, s * 0.6 - 1, "#4c9c62");
    rect(g, lx * T, (def.height - ly) * T - 1, s, 1, "#143a50");
  }
  ellipse(g, 27.9 * T, (def.height - 11.8) * T, 4, 3, "#f0a8c0");
  ellipse(g, 27.9 * T, (def.height - 11.9) * T, 2, 2, "#ffe2ec");
}

/** 26 tiles of house. `night` lights the paper from inside, and then one sees who is up. */
function house(g: Ctx, w: number, night: boolean): void {
  const x0 = 5 * T, x1 = 31 * T, wallTop = 150, sill = 256;
  // Wall
  rect(g, x0, wallTop, x1 - x0, sill - wallTop, "#3a2a22");
  for (let x = x0; x < x1; x += 64) {
    const door = x === x0 + 64 * 6;
    rect(g, x + 4, wallTop + 26, 56, 70, "#2a1c18");
    if (door || x === x0 + 64 * 6) continue;
    for (const half of [0, 1]) {
      const px0 = x + 5 + half * 28;
      rect(g, px0, wallTop + 28, 26, 66, "#5a4030");
      rect(g, px0 + 2, wallTop + 30, 22, 48, night ? "#ffd88e" : "#efe8d4");
      if (night) rect(g, px0 + 4, wallTop + 34, 18, 38, "#ffe7b4");
      for (let k = 1; k < 3; k++) rect(g, px0 + 2 + k * 7, wallTop + 30, 1, 48, night ? "#a8713c" : "#a08c6c");
      for (let k = 1; k < 5; k++) rect(g, px0 + 2, wallTop + 30 + k * 10, 22, 1, night ? "#a8713c" : "#a08c6c");
      rect(g, px0 + 2, wallTop + 79, 22, 13, "#7a5a40");
      rect(g, px0 + 2, wallTop + 79, 22, 1, "#9a7654");
    }
    // Plaster, and the ranma above the doors
    rect(g, x + 4, wallTop + 8, 56, 16, night ? "#6e6a78" : "#d8cfb8");
    for (let k = 0; k < 9; k++) rect(g, x + 8 + k * 6, wallTop + 11, 2, 10, "#4a3428");
  }
  if (night) {
    // Ears, on the paper
    const shade = "#c08a4c";
    for (const [sx, tall] of [[x0 + 100, 22], [x0 + 612, 26], [x0 + 634, 18]] as const) {
      ellipse(g, sx, wallTop + 74 - tall * 0.5, 6, tall * 0.4, shade);
      ellipse(g, sx, wallTop + 62 - tall * 0.5, 5, 5, shade);
      rect(g, sx - 4, wallTop + 46 - tall * 0.5, 2, 13, shade);
      rect(g, sx + 2, wallTop + 48 - tall * 0.5, 2, 11, shade);
    }
  }
  // The way in: a curtain, and a corridor that is longer than the house
  const dx = 18.5 * T;
  rect(g, dx - 44, wallTop + 6, 88, sill - wallTop - 6, "#4a3428");
  rect(g, dx - 38, wallTop + 12, 76, sill - wallTop - 12, "#120d14");
  for (let k = 0; k < 6; k++) {
    const s = 1 - k * 0.15;
    rect(g, dx - 34 * s, wallTop + 14 + k * 8, 68 * s, 2, ["#5a3c28", "#4c3324", "#3e2a20", "#30211c", "#241a18", "#1a1316"][k]!);
    rect(g, dx - 34 * s, wallTop + 14 + k * 8, 2, 90 - k * 13, ["#5a3c28", "#4c3324", "#3e2a20", "#30211c", "#241a18", "#1a1316"][k]!);
    rect(g, dx + 34 * s - 2, wallTop + 14 + k * 8, 2, 90 - k * 13, ["#5a3c28", "#4c3324", "#3e2a20", "#30211c", "#241a18", "#1a1316"][k]!);
  }
  ellipse(g, dx, wallTop + 62, 5, 5, "#ffd88e");
  for (let k = 0; k < 4; k++) {
    rect(g, dx - 37 + k * 19, wallTop + 12, 18, 26, "#2c3a6a");
    rect(g, dx - 37 + k * 19, wallTop + 12, 18, 2, "#46589a");
    rect(g, dx - 37 + k * 19 + 16, wallTop + 14, 2, 24, "#1e2850");
  }
  ellipse(g, dx, wallTop + 25, 8, 8, "#f4e6a8");
  ellipse(g, dx + 3, wallTop + 23, 7, 7, "#2c3a6a");
  // Posts
  for (let x = x0; x <= x1; x += 64) {
    rect(g, x - 4, wallTop, 8, sill - wallTop, "#5c4030");
    rect(g, x - 4, wallTop, 2, sill - wallTop, "#7c5a42");
  }
  // Veranda
  for (let y = sill; y < sill + 64; y += 8) {
    for (let x = x0 - 8; x < x1 + 8; x += 2) {
      const plank = hash2(Math.floor((x + ((y / 8) % 2) * 60) / 120), y, 3);
      g.fillStyle = plank < 0.33 ? "#8a6244" : plank < 0.66 ? "#96704e" : "#a07a56";
      g.fillRect(x, y, 2, 7);
    }
    rect(g, x0 - 8, y + 7, x1 - x0 + 16, 1, "#5e4230");
  }
  rect(g, x0 - 8, sill, x1 - x0 + 16, 6, "rgba(20,12,16,.45)");
  rect(g, x0 - 8, sill + 62, x1 - x0 + 16, 4, "#6e4e38");
  rect(g, x0 - 8, sill + 66, x1 - x0 + 16, 8, "#1c1a1c");
  for (let x = x0; x <= x1; x += 96) rect(g, x, sill + 66, 6, 9, "#4a3428");
  for (let k = 0; k < 2; k++) {
    rect(g, dx - 48 + k * 4, sill + 66 + k * 9, 96 - k * 8, 9, k ? "#7f8d82" : "#96704e");
    rect(g, dx - 48 + k * 4, sill + 66 + k * 9, 96 - k * 8, 2, k ? "#a4b0a0" : "#b48c66");
  }
  // Roof: rows of round tiles, sagging a little, and lifted at the ends
  for (let y = 0; y < wallTop + 14; y++) {
    const v = y / (wallTop + 14);
    const out = 12 + v * 46;
    for (let x = Math.round(x0 - out); x < x1 + out; x += 2) {
      const u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2 + out);
      const lift = Math.pow(Math.abs(u), 7) * 26 * v;
      const top = 16 - v * 4;
      if (y < top) continue;
      const col = ((x % 14) + 14) % 14;
      const row = (y + Math.floor(x / 14) % 2) % 12;
      const c = row === 0 ? "#1c2434" : col < 3 ? "#2a3650" : col < 8 ? "#46567a" : col < 10 ? "#5c6e94" : "#34425e";
      g.fillStyle = c;
      g.fillRect(x, Math.round(y - lift), 2, 1 + (lift > 1 ? 1 : 0));
    }
  }
  rect(g, x0 - 14, 8, x1 - x0 + 28, 10, "#2a3650");
  rect(g, x0 - 14, 8, x1 - x0 + 28, 3, "#6a7ca4");
  for (const ex of [x0 - 18, x1 + 6]) rect(g, ex, 2, 12, 16, "#34425e");
  // A gable over the door, with the moon in it
  for (let y = 0; y < 62; y++) {
    const half = 14 + y * 1.5;
    const ey = 64 + y;
    rect(g, dx - half, ey, half * 2, 1, y > 54 ? "#1c2434" : "#46567a");
    rect(g, dx - half - 4, ey, 7, 2, "#6a7ca4");
    rect(g, dx + half - 3, ey, 7, 2, "#34425e");
    if (y > 16 && y < 54) rect(g, dx - half + 14, ey, half * 2 - 28, 1, "#4a3428");
  }
  ellipse(g, dx, 104, 11, 11, "#f8ecb4");
  ellipse(g, dx + 4, 101, 9, 9, "#4a3428");
  void w;
}

function mortar(g: Ctx, x: number, y: number): void {
  rect(g, x - 11, y - 16, 22, 15, "#6e5038");
  rect(g, x - 11, y - 16, 5, 15, "#8a6848");
  rect(g, x - 9, y - 2, 18, 2, "#4a3426");
  ellipse(g, x, y - 16, 11, 5, "#a67c58");
  ellipse(g, x, y - 16, 8, 3, "#f6f2e6");
}

function pine(g: Ctx, x: number, y: number): void {
  rect(g, x - 11, y - 8, 22, 8, "#3a5a8a");
  rect(g, x - 11, y - 8, 22, 2, "#5c7cb0");
  for (let i = 0; i < 26; i++) rect(g, x - 2 + Math.sin(i * 0.22) * 7, y - 9 - i, 4, 1, i % 3 ? "#5a4030" : "#7c5a42");
  for (const [dx, dy, w] of [[-9, -24, 12], [9, -31, 13], [-3, -40, 12], [4, -20, 7]] as const) {
    ellipse(g, x + dx, y + dy, w, 5, "#1d4a38");
    ellipse(g, x + dx - 1, y + dy - 1, w - 2, 4, "#2f6a48");
    ellipse(g, x + dx - 3, y + dy - 3, w - 6, 2, "#4c8a58");
  }
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const make = (night: boolean) => {
        const [c, g] = makeCanvas(w, h);
        rect(g, 0, 0, w, h, "#122e2c");
        ground(g, def);
        house(g, w, night);
        return c;
      };
      const day = make(false);
      let lit: HTMLCanvasElement | null = null;
      const objects = plant(def, 61, (x, y) => y < 17 || x < 4 || x > 32);
      for (const p of def.props ?? []) {
        const [img, g] = makeCanvas(64, 64);
        if (p.sprite === "garden_mortar") mortar(g, 32, 60);
        else if (p.sprite === "garden_lantern") lantern(g, 32, 62, 1);
        else pine(g, 32, 60);
        const baseY = (def.height - p.y) * T - 4;
        objects.push({ img, x: p.x * T - 16, y: baseY - 62, w: 64, h: 64, baseY } satisfies ArtObject);
      }
      const air = new Air(w, h, 5);
      const glow = puff(128, "255,214,140");
      const moonlight = puff(256, "214,226,255");
      const mx = (MOON.x + 0.5) * T, my = (def.height - MOON.y - 0.5) * T;
      const zone: BakedZone = {
        background: day,
        objects,
        bgColor: "#122e2c",
        drawUnder(c: Ctx, now: number): void {
          const night = nightAmount(mood.minute);
          zone.background = night > 0.35 ? (lit ??= make(true)) : day;
          const t = now * 0.001;
          // The moon, in rows, each of which has its own idea of where it is
          for (let i = -22; i <= 22; i++) {
            const half = Math.sqrt(22 * 22 - i * i) * 1.15;
            const off = Math.sin(t * 1.5 + i * 0.55) * (1.2 + Math.abs(i) * 0.09);
            if (Math.sin(t * 0.8 + i * 1.7) > 0.93) continue;
            c.fillStyle = i < -8 ? "#fffbe4" : i < 8 ? "#f8edbe" : "#e6d494";
            c.fillRect(Math.round(mx - half + off), Math.round(my + i * 0.72), Math.round(half * 2), 1);
          }
          c.fillStyle = "rgba(196,176,110,.55)";
          for (const [ox, oy, s] of [[-8, -4, 6], [6, 3, 5], [2, -9, 3]] as const) c.fillRect(Math.round(mx + ox + Math.sin(t * 1.5 + oy) * 1.5), Math.round(my + oy), s, 2);
          for (let i = 0; i < 9; i++) {
            const u = (t * 0.2 + i * 0.31) % 1;
            c.globalAlpha = 0.5 * Math.sin(u * Math.PI);
            c.fillStyle = "#9cc8d8";
            c.fillRect(Math.round(21.6 * T + ((i * 71) % 250)), Math.round(h - 13 * T + ((i * 47) % 200)), 8, 1);
          }
          c.globalAlpha = 1;
          shishi(c, 20.4 * T, h - 12.3 * T, t);
          // Two on the mortar, and they do not miss
          const sheet = getRabbitSheet();
          if (sheet) {
            const bw = sheet.width / 4, bh = sheet.height / 2;
            const beat = (t * 1.6) % 2;
            for (const side of [0, 1]) {
              const x = 8.5 * T + (side ? 24 : -24), y = h - 9 * T - 8;
              const up = Math.max(0, Math.sin((beat - side) * Math.PI)) * 7;
              c.drawImage(sheet, (up > 2 ? 2 : 0) * bw, (side ? 1 : 0) * bh, bw, bh, Math.round(x - 12), Math.round(y - 24 - up), 24, 27);
              c.fillStyle = "#8a6848";
              const a = (side ? -1 : 1) * (0.3 + up * 0.1);
              for (let k = 0; k < 12; k++) c.fillRect(Math.round(x + (side ? -6 : 6) - Math.sin(a) * -k), Math.round(y - 12 - Math.cos(a) * k), 2, 2);
              c.fillRect(Math.round(x + (side ? -6 : 6) + Math.sin(a) * 12 - 4), Math.round(y - 12 - Math.cos(a) * 12 - 3), 9, 5);
            }
          }
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          const night = nightAmount(mood.minute);
          air.draw(c, now, v, 0.8);
          c.globalCompositeOperation = "lighter";
          c.globalAlpha = 0.16 + night * 0.3 + 0.03 * Math.sin(now * 0.0012);
          c.drawImage(moonlight, mx - 150, my - 110, 300, 220);
          if (night > 0.35) for (let x = 6; x < 31; x += 4) {
            if (x === 18) continue;
            c.globalAlpha = 0.3 * night;
            c.drawImage(glow, x * T - 70, 170, 200, 190);
          }
          c.globalAlpha = (0.2 + night * 0.35) * (0.94 + 0.06 * Math.sin(now * 0.007));
          c.drawImage(glow, 7.5 * T - 60, h - 15.7 * T - 20, 120, 110);
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
        },
      };
      return zone;
    },
  };
}

/** Fills for five seconds, tips, and says *kon*. The sound of it is `ambient.ts`. */
function shishi(c: Ctx, x: number, y: number, t: number): void {
  const u = (t % 6) / 6;
  const a = u < 0.82 ? -0.42 : u < 0.88 ? -0.42 + ((u - 0.82) / 0.06) * 0.95 : u < 0.93 ? 0.53 - ((u - 0.88) / 0.05) * 0.95 : -0.42;
  rect(c, x - 2, y - 14, 4, 16, "#4a5a34");
  rect(c, x - 30, y - 30, 3, 32, "#5e7440");
  rect(c, x - 30, y - 30, 16, 3, "#7c9450");
  c.fillStyle = "#8ed0e4";
  if (u < 0.8) c.fillRect(Math.round(x - 15), Math.round(y - 27), 1, 12);
  for (let k = -16; k <= 16; k++) {
    const px0 = x + Math.cos(a) * k, py0 = y - 14 + Math.sin(a) * k;
    rect(c, px0, py0 - 2, 2, 5, k % 11 === 0 ? "#4a5a34" : "#a3b860");
    px(c, px0, py0 - 2, "#cfdc90");
  }
  if (u > 0.82 && u < 0.9) for (let k = 0; k < 6; k++) rect(c, x + 14 + k, y - 6 + k * 2, 2, 3, "#8ed0e4");
  ellipse(c, x - 14, y + 2, 5, 3, "#5a6862");
}
