/**
 * Upstairs at the Scarlet Devil Mansion (`shared/orb.ts`, `shared/waltz.ts`): a floor to go round on, a window the width
 * of the lake, and, once somebody has gone through it, the lake.
 */
import type { InteriorDef } from "../../shared/interiors";
import { BALLROOM } from "../../shared/mansion";
import { FLIGHT_SEC, RING, WINDOW } from "../../shared/waltz";
import { puff } from "./bamboo";
import { damask, doors, GOLD, INK, likeness, sconce, sides, WOOD } from "./mansion";
import { mood } from "./mood";
import { ditherRect, ellipse, hash2, makeCanvas, mulberry32, rect, ring, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const WALL = 128;
export const BALLROOM_SPRITES: ReadonlySet<string> = new Set(["bal_clock"]);

const PANE_X = (WINDOW.x + 0.5) * T;
const PANE_W = 288;
const PANE_TOP = 14;
const PANE_FOOT = 118;

function marble(g: Ctx, w: number, h: number): void {
  for (let y = WALL; y < h; y += T) for (let x = 0; x < w; x += T) {
    const dark = ((x + y) / T) % 2 === 0;
    rect(g, x, y, T, T, dark ? "#7a2436" : "#cdb4a8");
    // Set on the corner, so that nobody can walk straight
    for (let i = 0; i < 12; i++) rect(g, x + 16 - i, y + 4 + i, i * 2, 1, dark ? "#93304a" : "#e0cbbc");
    for (let i = 0; i < 12; i++) rect(g, x + 5 + i, y + 16 + i, 22 - i * 2, 1, dark ? "#8a2a42" : "#d6c0b2");
    rect(g, x, y, T, 1, "rgba(255,255,255,.12)");
    rect(g, x, y + T - 1, T, 1, "rgba(30,4,12,.25)");
    if (hash2(x, y, 9) > 0.7) rect(g, x + 7, y + 6, 8, 1, "rgba(255,255,255,.4)");
  }
  ditherRect(g, 0, WALL, w, 28, "#1a060e", (_x, y) => 0.6 * (1 - (y - WALL) / 28));
}

/** Let into the floor, where the ring goes. */
function rosette(): HTMLCanvasElement {
  const [c, g] = makeCanvas(300, 300);
  ellipse(g, 150, 150, 148, 148, INK);
  ellipse(g, 150, 150, 146, 146, "#5a1228");
  ring(g, 150, 150, 138, 138, 5, GOLD[2]);
  ring(g, 150, 150, 110, 110, 3, GOLD[1]);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2, wide = k % 3 === 0 ? 11 : 6, far = k % 3 === 0 ? 108 : 92;
    for (let r = 14; r < far; r += 2) {
      const s = wide * (1 - r / far) + 1, x = 150 + Math.cos(a) * r, y = 150 + Math.sin(a) * r;
      rect(g, x - s, y - s, s * 2, s * 2, k % 3 === 0 ? "#f0dcc4" : "#b8405a");
    }
    ellipse(g, 150 + Math.cos(a + 0.26) * 124, 150 + Math.sin(a + 0.26) * 124, 6, 6, k % 2 ? "#e0a0ac" : GOLD[3]);
  }
  ellipse(g, 150, 150, 17, 17, GOLD[1]);
  ellipse(g, 150, 150, 13, 13, "#c0243a");
  ellipse(g, 146, 146, 4, 4, "#ff9aa4");
  return c;
}

/** Half width of the big window, that far down it. */
const reach = (y: number): number => {
  const rise = 52, d = y - PANE_TOP;
  return d < 0 ? 0 : d < rise ? (PANE_W / 2) * Math.sqrt(1 - (1 - d / rise) ** 2) : PANE_W / 2;
};

function casing(g: Ctx): void {
  for (const [o, c] of [[9, INK], [7, GOLD[1]], [5, GOLD[3]], [4, WOOD[0]]] as const) for (let y = PANE_TOP - o; y < PANE_FOOT + o; y++) {
    const s = Math.round(Math.max(reach(Math.max(PANE_TOP + 1, y + o)), o === 9 ? 10 : 8) + o);
    rect(g, PANE_X - s, y, s * 2, 1, c);
  }
  rect(g, PANE_X - PANE_W / 2 - 14, PANE_FOOT + 2, PANE_W + 28, 8, INK);
  rect(g, PANE_X - PANE_W / 2 - 13, PANE_FOOT + 3, PANE_W + 26, 6, WOOD[3]);
  rect(g, PANE_X - PANE_W / 2 - 13, PANE_FOOT + 3, PANE_W + 26, 1, WOOD[4]);
}

function tracery(): HTMLCanvasElement {
  const [c, g] = makeCanvas(PANE_W, PANE_FOOT);
  const mid = PANE_W / 2;
  for (let i = 1; i < 8; i++) for (let y = PANE_TOP; y < PANE_FOOT; y++) if (Math.abs(i * 36 - mid) < reach(y)) rect(g, i * 36 - (i % 2 ? 1 : 2), y, i % 2 ? 2 : 4, 1, WOOD[0]);
  for (const y of [66, 92]) rect(g, 0, y, PANE_W, 3, WOOD[0]);
  ring(g, mid, 44, 24, 24, 3, WOOD[0]);
  for (let y = PANE_TOP; y < PANE_FOOT; y += 3) for (const s of [-1, 1]) rect(g, mid + s * reach(y) - (s > 0 ? 3 : 0), y, 3, 3, GOLD[1]);
  return c;
}

function curtains(g: Ctx): void {
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const x = PANE_X + s * (PANE_W / 2 + 4 + i * 6) - 4;
    rect(g, x, 8, 8, 112 - Math.abs(i - 2) * 3, i % 2 ? "#6a0f22" : "#8f1a30");
    rect(g, x, 8, 1, 112 - Math.abs(i - 2) * 3, "#c0384e");
    rect(g, x, 78, 8, 4, GOLD[2]);
  }
}

function dais(g: Ctx): void {
  const x = 7.4 * T, w = 5.9 * T, y = WALL - 8;
  rect(g, x - 6, y + 92, w + 12, 12, "rgba(20,2,8,.45)");
  rect(g, x - 2, y - 2, w + 4, 102, INK);
  rect(g, x, y, w, 84, WOOD[3]);
  for (let i = 0; i < 84; i += 12) rect(g, x, y + i, w, 1, WOOD[2]);
  rect(g, x, y + 84, w, 14, WOOD[1]);
  rect(g, x, y + 84, w, 2, GOLD[3]);
  for (let i = 8; i < w; i += 22) rect(g, x + i, y + 89, 12, 5, GOLD[1]);
}

function clock(): HTMLCanvasElement {
  const [c, g] = makeCanvas(52, 116);
  rect(g, 6, 20, 40, 96, INK);
  rect(g, 7, 21, 38, 94, WOOD[2]);
  rect(g, 7, 21, 2, 94, WOOD[4]);
  rect(g, 2, 108, 48, 8, WOOD[1]);
  rect(g, 2, 108, 48, 1, WOOD[4]);
  rect(g, 17, 62, 18, 42, GOLD[1]);
  rect(g, 18, 63, 16, 40, "#180c12");
  ellipse(g, 26, 30, 25, 25, INK);
  ellipse(g, 26, 30, 24, 24, GOLD[1]);
  ellipse(g, 26, 30, 21, 21, "#fbf4e0");
  for (let i = 0; i < 12; i++) rect(g, 25 + Math.sin((i / 12) * Math.PI * 2) * 18, 29 - Math.cos((i / 12) * Math.PI * 2) * 18, i % 3 ? 2 : 3, i % 3 ? 2 : 3, i ? INK : "#c0243a");
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) rect(g, 26 + s * (6 + i * 3) - 2, 3 - (i % 2) * 2 + i, 4, 4, "#3a1830");
  return c;
}

/** A pair of them. `whose`: 0 anybody's, 1 hers, 2 nobody's. */
function stare(c: Ctx, x: number, y: number, whose: number, way: number, open: number): void {
  const big = whose === 2, w = big ? 10 : 7, h = Math.max(1, Math.round((big ? 13 : 9) * open)), gap = big ? 6 : 4;
  for (const s of [-1, 1]) {
    const ex = Math.round(x + (s < 0 ? -gap - w : gap)), ey = Math.round(y - h / 2);
    rect(c, ex, ey, w, h, whose === 1 ? "#ff3a4a" : big ? "#fff6c8" : "#ffffff");
    if (h > 3) rect(c, Math.round(ex + (w - 2) / 2 + way * (w / 2 - 1)), ey + (big ? 3 : 2), big ? 3 : 2, big ? 5 : 4, whose === 1 ? "#5a0010" : "#120818");
  }
}

function ballroom(def: InteriorDef): BakedZone {
  const w = def.width * T, h = def.height * T;
  const [background, g] = makeCanvas(w, h);
  const objects: ArtObject[] = [];
  damask(g, 0, w);
  marble(g, w, h);
  dais(g);
  casing(g);
  curtains(g);
  doors(g, 4 * T, false);
  const lamps: Array<[number, number, number]> = [];
  for (const x of [1.9, 6.4, 9.4, 22.9, 28.6, 31.6]) {
    sconce(g, x * T, 44);
    lamps.push([x * T, 64, 110]);
  }
  // The one from the stairs. She has asked for it to face the dancing
  const px = 25.3 * T - 14;
  rect(g, px - 38, 26, 76, 86, GOLD[1]);
  rect(g, px - 37, 27, 74, 1, GOLD[4]);
  likeness(g, px);
  sides(g, w, h);
  for (const p of def.props ?? []) {
    const img = clock(), foot = (def.height - p.y) * T - 2;
    objects.push({ img, x: Math.round((p.x + 0.5) * T + 34 - img.width / 2), y: foot - img.height, w: img.width, h: img.height, baseY: foot });
  }
  const dial = objects[0]!;
  const lead = tracery(), rose = rosette();
  const glow = puff(256, "255,196,120"), red = puff(256, "255,70,90");
  const cx = (RING.x + 0.5) * T, cy = (def.height - RING.y - 0.5) * T + 10;
  const [tile, tg] = makeCanvas(PANE_W, PANE_FOOT);
  const sky = ([top, low, moon]: readonly [string, string, string]) => {
    for (let y = PANE_TOP; y < PANE_FOOT; y++) {
      const s = Math.round(reach(y));
      rect(tg, PANE_W / 2 - s, y, s * 2, 1, y < 84 ? top : low);
    }
    ditherRect(tg, PANE_W / 2 - 100, 56, 200, 28, low, (_x, y) => (y - 56) / 34);
    ellipse(tg, PANE_W / 2, 44, 21, 21, moon);
    ellipse(tg, PANE_W / 2 - 6, 39, 5, 4, "rgba(255,255,255,.25)");
    rect(tg, 0, 86, PANE_W, 1, "rgba(255,255,255,.3)");
    for (let i = 0; i < 12; i++) rect(tg, PANE_W / 2 - 14 + hash2(i, 1, 4) * 22, 89 + i * 2.4, 8, 1, moon);
  };
  let shown = -1;
  return {
    background,
    objects,
    bgColor: "#12060c",
    drawUnder(c: Ctx, _now: number, v: ViewRect): void {
      const night = mood.minute < 6 * 60 || mood.minute >= 18.5 * 60, want = mood.scarlet > 0.05 ? 2 : night ? 1 : 0;
      if (want !== shown) {
        shown = want;
        sky(([["#c86a5a", "#e8a88a", "#fff0d0"], ["#1c2450", "#38407a", "#fff2cc"], ["#4a0c20", "#8c1a32", "#ff5a5a"]] as const)[want]!);
      }
      if (v.minY < WALL) {
        c.drawImage(tile, PANE_X - PANE_W / 2, 0);
        c.drawImage(lead, PANE_X - PANE_W / 2, 0);
      }
      c.save();
      c.translate(cx, cy);
      c.scale(1, 0.62);
      c.rotate(-mood.spun);
      c.drawImage(rose, -150, -150);
      c.restore();
    },
    drawOver(c: Ctx, now: number, v: ViewRect): void {
      const all = (a: number, style: string) => {
        c.globalAlpha = a;
        c.fillStyle = style;
        c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
      };
      // Two minutes to, or twelve
      const mx = dial.x + 26, my = dial.y + 30, past = mood.scarlet > 0.02;
      for (const [turn, far, wide] of [[past ? 0 : -0.21, 16, 2], [past ? 0 : -0.52, 10, 3]] as const) for (let r = 0; r < far; r++) rect(c, mx + Math.sin(turn) * r - wide / 2, my - Math.cos(turn) * r, wide, 2, INK);
      all(0.24 - mood.scarlet * 0.06, "#1c0620");
      if (mood.scarlet > 0) all(mood.scarlet * 0.12, "#a00a28");
      c.globalCompositeOperation = "lighter";
      for (const [x, y, r] of lamps) {
        if (x + r < v.minX || x - r > v.maxX) continue;
        c.globalAlpha = 0.22 + Math.sin(now * 0.004 + x) * 0.015;
        c.drawImage(glow, x - r, y - r, r * 2, r * 2);
      }
      c.globalAlpha = 0.2 - mood.scarlet * 0.02;
      c.drawImage(mood.scarlet > 0.05 ? red : glow, cx - 300, cy - 190, 600, 380);
      c.globalCompositeOperation = "source-over";
      const o = mood.orb;
      if (o.r > 1) {
        if (o.inside) all(0.99, "#030106");
        else {
          c.globalAlpha = 1;
          for (const [k, a] of [[1.12, 0.25], [1.06, 0.45], [1, 1]] as const) {
            c.globalAlpha = a;
            ellipse(c, Math.round(o.x), Math.round(o.y), o.r * k + Math.sin(now * 0.003 + k * 9) * 2, o.r * k + Math.cos(now * 0.0023 + k * 7) * 2, "#050208");
          }
        }
        c.globalAlpha = 1;
      }
      c.globalAlpha = 1;
      const s = mood.stares;
      for (let i = 0; i < s.length; i += 5) stare(c, s[i]!, s[i + 1]!, s[i + 2]!, s[i + 3]!, s[i + 4]!);
    },
  };
}

// ── Over the lake ──

const HORIZON = 330;
/** One width of country, and then the same again. */
const LOOP = 1024;

function hills(seed: number, high: number, c: string, lit: string): HTMLCanvasElement {
  const [out, g] = makeCanvas(LOOP, 130);
  for (let x = 0; x < LOOP; x += 2) {
    const a = (x / LOOP) * Math.PI * 2;
    const y = 130 - high * (0.55 + 0.25 * Math.sin(a * 2 + seed) + 0.14 * Math.sin(a * 5 + seed * 2) + 0.06 * Math.sin(a * 17 + seed));
    rect(g, x, y, 2, 130, c);
    rect(g, x, y, 2, 2, lit);
    if (hash2(x, seed, 3) > 0.72) for (let k = 0; k < 5; k++) rect(g, x - k, y - 9 + k * 2, k * 2 + 1, 3, c);
  }
  return out;
}

/** The house one has just left, by the window. */
function house(): HTMLCanvasElement {
  const [c, g] = makeCanvas(220, 150);
  const wall = "#5a1426", dark = "#380a1a";
  rect(g, 20, 70, 180, 80, wall);
  rect(g, 90, 30, 44, 120, wall);
  for (const [x, y, s] of [[20, 70, 30], [170, 70, 30], [90, 30, 44]] as const) for (let i = 0; i < s / 2 + 6; i++) rect(g, x + i - 6, y - i, s + 12 - i * 2, 1, dark);
  rect(g, 20, 70, 180, 3, "#8a2438");
  ellipse(g, 112, 52, 14, 14, "#f0d08a");
  rect(g, 111, 41, 2, 12, dark);
  for (let i = 0; i < 6; i++) if (i !== 2 && i !== 3) rect(g, 34 + i * 27, 90, 10, 18, i % 2 ? "#ffcf70" : dark);
  // The window, and the shape of it now
  rect(g, 84, 84, 56, 34, "#ffd890");
  for (let i = 0; i < 6; i++) {
    ellipse(g, 91 + i * 9, 95, 3, 3, dark);
    rect(g, 88 + i * 9, 98, 6, 12, dark);
  }
  return c;
}

function bank(): HTMLCanvasElement {
  const [c, g] = makeCanvas(460, 330);
  for (let x = 0; x < 460; x += 2) {
    const y = 40 + 150 * Math.exp(-x / 90) + Math.sin(x * 0.05) * 4;
    rect(g, x, y, 2, 330, "#1c3a34");
    rect(g, x, y, 2, 4, "#4a7a5a");
    if (hash2(x, 1, 5) > 0.6) rect(g, x, y - 14 - hash2(x, 2, 5) * 22, 2, 36, "#3a5a3c");
  }
  return c;
}

function lake(def: InteriorDef): BakedZone {
  const w = def.width * T, h = def.height * T;
  const [background, g] = makeCanvas(w, h);
  const band = ["#1a0a24", "#2a0c2c", "#420f32", "#621434", "#8a1e38", "#b43a44"];
  for (let i = 0; i < band.length; i++) {
    const y = (i * HORIZON) / band.length;
    rect(g, 0, y, w, HORIZON / band.length + 1, band[i]!);
    if (i) ditherRect(g, 0, y - 20, w, 20, band[i]!, (_x, b) => (b - y + 20) / 22);
  }
  const r = mulberry32(33);
  for (let i = 0; i < 260; i++) rect(g, r() * w, r() * 200, r() < 0.1 ? 2 : 1, 1, r() < 0.5 ? "#ffc8c8" : "#fff4e4");
  const mx = w / 2 + 60;
  ellipse(g, mx, 170, 112, 112, "#a82a3c");
  ellipse(g, mx, 170, 106, 106, "#e8504e");
  ellipse(g, mx, 170, 101, 101, "#ff7462");
  for (const [dx, dy, s] of [[-40, -30, 18], [26, -44, 12], [38, 22, 22], [-22, 40, 14], [-60, 22, 9], [6, -4, 8]] as const) ellipse(g, mx + dx, 170 + dy, s, s * 0.8, "#f0605a");
  const deep = ["#8a2a44", "#5a1c3c", "#3a1636", "#26102c", "#180a22"];
  for (let i = 0; i < deep.length; i++) {
    const y = HORIZON + i * i * 13;
    rect(g, 0, y, w, h - y, deep[i]!);
    if (i) ditherRect(g, 0, y - 12, w, 12, deep[i]!, (_x, b) => (b - y + 12) / 14);
  }
  const far = hills(1, 92, "#4a1434", "#7a2442"), near = hills(4, 60, "#2a0c26", "#4c1632");
  const home = house(), shore = bank(), mist = puff(256, "255,120,130");
  const strip = (c: Ctx, img: HTMLCanvasElement, speed: number, y: number, v: ViewRect) => {
    const off = (mood.clock * speed) % LOOP;
    for (let x = Math.floor((v.minX + off) / LOOP) * LOOP - off; x < v.maxX; x += LOOP) c.drawImage(img, Math.round(x), y);
  };
  return {
    background,
    objects: [],
    bgColor: "#1a0a24",
    drawUnder(c: Ctx, now: number, v: ViewRect): void {
      const t = mood.spun;
      strip(c, far, 14, HORIZON - 126, v);
      if (t < 9) {
        const k = 1.5 / (1 + t * 0.5);
        c.drawImage(home, v.minX + 150 - t * 46 - 110 * k + 60, HORIZON + 6 - 150 * k, 220 * k, 150 * k);
      }
      strip(c, near, 38, HORIZON - 122, v);
      // The moon, in pieces
      for (let i = 0; i < 46; i++) {
        const y = HORIZON + 4 + i * i * 0.15, s = 16 + i * 1.3, k = Math.sin(now * 0.003 + i * 2.3);
        rect(c, mx - s / 2 + k * (8 + i * 0.5), y, s + k * 8, 1 + i * 0.06, i % 3 ? "#ff8a6e" : "#ffd0a0");
      }
      for (let i = 0; i < 60; i++) {
        const u = hash2(i, 3, 8), y = HORIZON + 8 + u * u * 300, len = 10 + u * 46;
        const x = ((((hash2(i, 5, 8) * (w + 200) - mood.clock * (60 + u * 300)) % (w + 200)) + w + 200) % (w + 200)) - 100;
        if (x > v.minX - len && x < v.maxX) rect(c, x, y, len, u > 0.5 ? 2 : 1, i % 4 ? "rgba(255,170,170,.28)" : "rgba(255,230,210,.5)");
      }
      if (mood.shore > 0) c.drawImage(shore, Math.round(v.maxX - 440 * mood.shore), HORIZON - 10);
    },
    drawOver(c: Ctx, now: number, v: ViewRect): void {
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 7; i++) {
        const span = w + 600, x = ((((i * 311 - mood.clock * (70 + i * 26)) % span) + span) % span) - 300;
        if (x > v.maxX + 260 || x < v.minX - 260) continue;
        c.globalAlpha = 0.13 + Math.sin(now * 0.001 + i) * 0.03;
        c.drawImage(mist, x - 260, HORIZON - 30 + (i % 4) * 56, 520, 110);
      }
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
      // Out of the window, and, at the other end, into the reeds
      const t = mood.spun, white = Math.max(0, 1 - t * 2.2, (t - FLIGHT_SEC + 0.5) * 2);
      if (white > 0) {
        c.globalAlpha = Math.min(1, white);
        c.fillStyle = "#2a0c1c";
        c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
        c.globalAlpha = 1;
      }
    },
  };
}

export function createArtPack(): ArtPack {
  return { bake: (def: InteriorDef): BakedZone => (def.id === BALLROOM ? ballroom(def) : lake(def)) };
}
