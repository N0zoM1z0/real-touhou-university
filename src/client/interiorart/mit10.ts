/**
 * "mit10" interior art pack: MIT Building 10 complex (Lobby 7, the Infinite Corridor, Lobby 10,
 * the MIThenge window, Barker Library under the Great Dome, and the Dome roof).
 *
 * Everything is painted procedurally at native pixel resolution (32 px per tile) in the town's
 * 3/4 cabinet-oblique style: 1px dark-brown outlines, 4-5 tone ramps, warm limestone palette.
 * Static layers bake once per zone; only light, dust, clocks and sparkles animate per frame.
 *
 * Floor material codes (layout chars): m marble, t terrazzo, w oak, r roof pavers, X floor under objects.
 */
import type { InteriorDef, InteriorPortal, InteriorProp } from "../../shared/interiors";
import {
  box,
  Ctx,
  cylinder,
  ditherRect,
  ellipse,
  hash2,
  hashString,
  hline,
  makeCanvas,
  mulberry32,
  px,
  rect,
  ring,
  text3x5,
  textCentered,
  textWidth,
  vline,
} from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

// ---------------------------------------------------------------------------------------------
// Palette
// ---------------------------------------------------------------------------------------------
const OUT = "#2a211c";
const VOID = "#16120f";
const MASS = "#2b231e"; // top of thick walls / ceiling mass
const LIME = ["#f3ecdf", "#e5dac6", "#d2c5ad", "#b9aa90", "#968871", "#6f6352"];
const MARB_A = ["#f2eee6", "#e6e0d4"];
const MARB_B = ["#e9e2d3", "#ddd5c4"];
const GROUT = "#cbc2b2";
const VEIN = ["#cfc6b6", "#b8ae9d"];
const TERR = { base: "#cbbfab", band: "#a99a82", chips: ["#a3967f", "#e4ddd0", "#8d806b", "#bba98c", "#d9bc8f", "#f1ece3"] };
const WOOD = ["#c48a52", "#a8723f", "#8d5d33", "#6f4626", "#52331c", "#3a2414"];
const OAK = ["#b37d4c", "#ab7546", "#a46f42", "#9c693e"];
const GOLD = ["#fbe6a2", "#e7c05a", "#c39a3a", "#8f6d24", "#5e4716"];
const BRONZE = ["#b4864a", "#8a6334", "#634424", "#3f2b17"];
const RED = ["#d9475e", "#a31f34", "#7d1727", "#561019"];
const GRAY = ["#c4c6c8", "#9ea2a6", "#7d8084", "#5b5e62", "#3e4044"];
const PLASTER = ["#f1e8d6", "#e7dcc6", "#d9ccb2"];
const TILE = ["#cdbf9f", "#bcad8c", "#a69677"];
const SKY = ["#d8eefa", "#b5dcf3", "#8cc4e8", "#649fcd"];
const GREEN = ["#6dbb6a", "#4c9a4f", "#357a3c", "#235628"];
const PAPER = ["#fffbf1", "#efe4cc", "#d8c9a8"];
const POSTER = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#a855f7", "#ec4899", "#fde047", "#22d3ee", "#f97316", "#84cc16"];
const BOOKS = ["#8c2f2f", "#2f4f8c", "#2f6b46", "#8c6a2f", "#5a2f6b", "#7a3b2a", "#24526b", "#6b5a24", "#3a3a3a", "#9c4a1e"];

type ZoneKind = "hall" | "library" | "roof";

function zoneKind(def: InteriorDef): ZoneKind {
  if (def.id === "mit_barker_library") return "library";
  if (def.id === "mit_dome_roof") return "roof";
  return "hall";
}

interface Geo {
  def: InteriorDef;
  kind: ZoneKind;
  w: number;
  h: number;
  cell(x: number, y: number): string;
  floor(x: number, y: number): boolean;
  /** Pixel top of tile row y. */
  top(y: number): number;
}

function geometry(def: InteriorDef): Geo {
  const w = def.width;
  const h = def.height;
  const cell = (x: number, y: number): string => {
    if (x < 0 || y < 0 || x >= w || y >= h) return " ";
    return def.layout[h - 1 - y][x] ?? " ";
  };
  return {
    def,
    kind: zoneKind(def),
    w,
    h,
    cell,
    floor: (x, y) => {
      const ch = cell(x, y);
      return ch !== "#" && ch !== " ";
    },
    top: (y) => (h - 1 - y) * T,
  };
}

// ---------------------------------------------------------------------------------------------
// Floors
// ---------------------------------------------------------------------------------------------
function paintTerrazzo(g: Ctx, geo: Geo, x: number, y: number, X: number, Y: number): void {
  rect(g, X, Y, T, T, TERR.base);
  // Sparse, low-contrast aggregate chips (polished terrazzo, not gravel)
  const r = mulberry32(hashString(`t${x},${y}`));
  for (let i = 0; i < 11; i++) {
    const cx = X + Math.floor(r() * T);
    const cy = Y + Math.floor(r() * T);
    px(g, cx, cy, TERR.chips[Math.floor(r() * TERR.chips.length)]);
  }
  // Long polished reflections along the corridor
  if ((x + y) % 3 === 0) hline(g, X + 4, Y + 12, 18, "#d6ccb9");
  // Brass divider strips every 4 tiles and a darker border band along walls
  if (x % 4 === 0) vline(g, X, Y, T, GOLD[3]);
  if (!geo.floor(x, y + 1)) {
    rect(g, X, Y, T, 6, TERR.band);
    hline(g, X, Y + 6, T, GOLD[3]);
  }
  if (!geo.floor(x, y - 1)) {
    rect(g, X, Y + T - 6, T, 6, TERR.band);
    hline(g, X, Y + T - 7, T, GOLD[3]);
  }
}

function paintMarble(g: Ctx, x: number, y: number, X: number, Y: number): void {
  const sx = Math.floor(x / 2);
  const sy = Math.floor(y / 2);
  const tone = (sx + sy) & 1 ? MARB_A : MARB_B;
  rect(g, X, Y, T, T, tone[0]);
  // Grout on slab edges (2x2-tile slabs)
  if (x % 2 === 0) vline(g, X, Y, T, GROUT);
  if (y % 2 === 1) hline(g, X, Y, T, GROUT);
}

function paintMarbleVeins(g: Ctx, geo: Geo): void {
  for (let sy = 0; sy * 2 < geo.h; sy++) {
    for (let sx = 0; sx * 2 < geo.w; sx++) {
      const r = mulberry32(hashString(`v${sx},${sy}`));
      if (r() < 0.35) continue;
      const x0 = sx * 2 * T;
      const yTop = geo.top(sy * 2 + 1);
      let vx = x0 + r() * 2 * T;
      let vy = yTop;
      const slope = (r() - 0.5) * 1.4;
      for (let i = 0; i < 2 * T; i++) {
        vx += slope + (r() - 0.5) * 1.2;
        vy += 1;
        const tx = Math.floor(vx / T);
        const ty = geo.h - 1 - Math.floor(vy / T);
        if (geo.cell(tx, ty) !== "m" || vx < x0 || vx >= x0 + 2 * T) continue;
        px(g, vx, vy, r() < 0.25 ? VEIN[1] : VEIN[0]);
      }
    }
  }
}

function paintOak(g: Ctx, x: number, y: number, X: number, Y: number): void {
  // Long narrow planks (8px x 128px, staggered per row), close warm tones, sparse grain streaks and a
  // single dark seam per row: long + low-contrast is what separates a plank floor from brickwork.
  const PL = 128;
  const gx = x * T;
  for (let p = 0; p < 4; p++) {
    const py = Y + p * 8;
    const row = y * 4 + (3 - p);
    const shift = Math.floor(hash2(row, 0, 11) * PL);
    const first = Math.floor((gx - shift) / PL) * PL + shift;
    for (let start = first; start < gx + T; start += PL) {
      const a = Math.max(start, gx);
      const b = Math.min(start + PL, gx + T);
      if (b <= a) continue;
      const plank = Math.floor((start - shift) / PL);
      const tone = OAK[Math.floor(hash2(plank, row, 3) * OAK.length)];
      rect(g, X + (a - gx), py, b - a, 7, tone);
      if (start >= gx) vline(g, X + (start - gx), py, 7, "#7a5130");
      // Grain: one or two faint streaks per plank segment
      const gr = hash2(plank * 7 + x, row, 9);
      if (gr < 0.55) {
        const gy = py + 2 + Math.floor(gr * 6) % 4;
        const gxa = a + Math.floor(hash2(x, row, 13) * 8);
        const glen = Math.min(b - gxa, 10 + Math.floor(hash2(x, row, 17) * 16));
        if (glen > 2) hline(g, X + (gxa - gx), gy, glen, "#956238");
      }
    }
    hline(g, X, py + 7, T, "#86592f");
  }
}


function paintPaver(g: Ctx, x: number, y: number, X: number, Y: number): void {
  const tone = hash2(x, y, 5);
  rect(g, X, Y, T, T, tone < 0.33 ? "#b9afa2" : tone < 0.66 ? "#b2a799" : "#bfb6a9");
  hline(g, X, Y, T, "#cfc6b8");
  vline(g, X, Y, T, "#cfc6b8");
  hline(g, X, Y + T - 1, T, "#8b8071");
  vline(g, X + T - 1, Y, T, "#8b8071");
  const r = mulberry32(hashString(`p${x},${y}`));
  if (r() < 0.25) hline(g, X + 4 + r() * 16, Y + 6 + r() * 20, 6, "#a89d8f"); // weathering streak
  if (r() < 0.08) ellipse(g, X + 8 + r() * 16, Y + 8 + r() * 16, 3, 2, "#8f9b6a"); // lichen
}

function paintFloors(g: Ctx, geo: Geo): void {
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (!geo.floor(x, y)) continue;
      const X = x * T;
      const Y = geo.top(y);
      const ch = geo.cell(x, y);
      const mat = ch === "X" ? floorNear(geo, x, y) : ch;
      if (mat === "m") paintMarble(g, x, y, X, Y);
      else if (mat === "w") paintOak(g, x, y, X, Y);
      else if (mat === "r") paintPaver(g, x, y, X, Y);
      else paintTerrazzo(g, geo, x, y, X, Y);
    }
  }
  paintMarbleVeins(g, geo);
}

function floorNear(geo: Geo, x: number, y: number): string {
  for (let r = 1; r < 8; r++) {
    for (const [dx, dy] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
      const ch = geo.cell(x + dx, y + dy);
      if (ch !== "X" && ch !== "#" && ch !== " ") return ch;
    }
  }
  return "r";
}

// ---------------------------------------------------------------------------------------------
// Walls
// ---------------------------------------------------------------------------------------------
/** Limestone ashlar back wall (lobbies). `X` = column px, `Y` = top of the face, `h` = face height. */
function paintLimestoneFace(g: Ctx, X: number, Y: number, h: number): void {
  rect(g, X, Y, T, h, LIME[1]);
  // Ceiling shade: two flat bands
  rect(g, X, Y, T, 22, LIME[2]);
  rect(g, X, Y + 22, T, 10, "#ddd1bb");
  const course = 12;
  for (let cy = Y + 12; cy < Y + h - 10; cy += course) {
    hline(g, X, cy, T, LIME[3]);
    hline(g, X, cy + 1, T, LIME[0]);
    const odd = Math.floor((cy - Y) / course) & 1;
    vline(g, X + (odd ? 16 : 0), cy + 1, course - 1, LIME[3]);
  }
  // Cornice
  rect(g, X, Y, T, 3, LIME[4]);
  rect(g, X, Y + 3, T, 2, LIME[0]);
  rect(g, X, Y + 5, T, 3, LIME[2]);
  hline(g, X, Y + 8, T, LIME[4]);
  // Plinth
  rect(g, X, Y + h - 9, T, 9, LIME[3]);
  hline(g, X, Y + h - 9, T, LIME[0]);
  hline(g, X, Y + h - 1, T, LIME[5]);
}

function paintCorridorFace(g: Ctx, X: number, Y: number, h: number): void {
  rect(g, X, Y, T, h, PLASTER[0]);
  rect(g, X, Y, T, 16, PLASTER[1]);
  rect(g, X, Y, T, 4, PLASTER[2]);
  hline(g, X, Y + 4, T, LIME[4]);
  const wy = Y + h - 34;
  rect(g, X, wy, T, 34, TILE[0]);
  for (let ty = wy + 6; ty < Y + h - 6; ty += 6) hline(g, X, ty, T, TILE[2]);
  for (let tx = 0; tx < T; tx += 8) {
    for (let ty = wy; ty < Y + h - 6; ty += 6) {
      const off = ((ty - wy) / 6) & 1 ? 4 : 0;
      vline(g, X + ((tx + off) % T), ty, 6, TILE[1]);
    }
  }
  rect(g, X, wy - 3, T, 3, WOOD[2]);
  hline(g, X, wy - 3, T, WOOD[0]);
  rect(g, X, Y + h - 6, T, 6, WOOD[4]);
  hline(g, X, Y + h - 6, T, WOOD[2]);
}

function paintBookcaseFace(g: Ctx, x: number, X: number, Y: number, h: number): void {
  rect(g, X, Y, T, h, WOOD[4]);
  rect(g, X, Y, T, 6, WOOD[3]);
  hline(g, X, Y + 6, T, WOOD[1]);
  const shelves = 4;
  const sh = Math.floor((h - 12) / shelves);
  const r = mulberry32(hashString(`bk${x}`));
  for (let s = 0; s < shelves; s++) {
    const sy = Y + 8 + s * sh;
    rect(g, X, sy, T, sh, WOOD[5]);
    let bx = X + 1;
    while (bx < X + T - 2) {
      const bw = 2 + Math.floor(r() * 4);
      const bh = sh - 4 - Math.floor(r() * 6);
      const c = BOOKS[Math.floor(r() * BOOKS.length)];
      rect(g, bx, sy + sh - 2 - bh, bw, bh, c);
      vline(g, bx, sy + sh - 2 - bh, bh, "rgba(255,255,255,0.18)");
      if (bh > 8) hline(g, bx, sy + sh - 2 - bh + 3, bw, GOLD[2]);
      bx += bw + (r() < 0.1 ? 2 : 0);
    }
    rect(g, X, sy + sh - 2, T, 2, WOOD[1]);
  }
  if (x % 2 === 0) {
    rect(g, X, Y, 3, h, WOOD[3]);
    vline(g, X + 1, Y, h, WOOD[1]);
  }
  rect(g, X, Y + h - 4, T, 4, WOOD[3]);
}

/** Top of a wall seen from above (side walls, wall mass edges), with a rim toward the floor. */
function paintWallTop(g: Ctx, geo: Geo, x: number, y: number, X: number, Y: number): void {
  const roof = geo.kind === "roof";
  rect(g, X, Y, T, T, roof ? LIME[3] : MASS);
  const rim = roof ? LIME[1] : "#5d4f43";
  const edge = roof ? LIME[5] : "#46392f";
  if (geo.floor(x - 1, y)) {
    rect(g, X, Y, 4, T, rim);
    vline(g, X + 4, Y, T, edge);
  }
  if (geo.floor(x + 1, y)) {
    rect(g, X + T - 4, Y, 4, T, rim);
    vline(g, X + T - 5, Y, T, edge);
  }
  if (geo.floor(x, y + 1)) {
    // south wall: we see its top edge with the floor beyond (north)
    rect(g, X, Y, T, 5, rim);
    hline(g, X, Y + 5, T, edge);
  }
  if (geo.floor(x, y - 1) && !roof) {
    rect(g, X, Y + T - 3, T, 3, rim);
  }
}

/** Paint every wall tile; back-wall faces are detected per column above each floor run. */
function paintWalls(g: Ctx, geo: Geo, faceRows: number): Set<string> {
  const faceTiles = new Set<string>();
  for (let x = 0; x < geo.w; x++) {
    for (let y = 0; y < geo.h; y++) {
      if (!geo.floor(x, y) || geo.floor(x, y + 1)) continue;
      // Face spans up from y+1 while wall tiles continue (max faceRows)
      let rows = 0;
      while (rows < faceRows && geo.cell(x, y + 1 + rows) === "#") rows++;
      if (rows === 0) continue;
      for (let k = 0; k < rows; k++) faceTiles.add(`${x},${y + 1 + k}`);
      if (geo.kind === "roof") continue; // panorama painted separately
      const X = x * T;
      const Y = geo.top(y + rows);
      const hgt = rows * T;
      const below = geo.cell(x, y);
      if (geo.kind === "library") paintBookcaseFace(g, x, X, Y, hgt);
      else if (below === "t") paintCorridorFace(g, X, Y, hgt);
      else paintLimestoneFace(g, X, Y, hgt);
    }
  }
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (geo.cell(x, y) !== "#" || faceTiles.has(`${x},${y}`)) continue;
      paintWallTop(g, geo, x, y, x * T, geo.top(y));
    }
  }
  return faceTiles;
}

/** Soft contact shadow where floor meets a back wall or side wall. */
function paintWallShadows(g: Ctx, geo: Geo): void {
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (!geo.floor(x, y)) continue;
      const X = x * T;
      const Y = geo.top(y);
      if (!geo.floor(x, y + 1)) {
        rect(g, X, Y, T, 5, "rgba(40,28,18,0.22)");
        rect(g, X, Y + 5, T, 5, "rgba(40,28,18,0.1)");
      }
      if (!geo.floor(x - 1, y)) rect(g, X, Y, 5, T, "rgba(40,28,18,0.16)");
      if (!geo.floor(x + 1, y)) rect(g, X + T - 4, Y, 4, T, "rgba(40,28,18,0.12)");
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Wall decorations (baked into the background on back-wall faces)
// ---------------------------------------------------------------------------------------------
/** Pixel rect of a prop's footprint: X/Y = top-left px, W/H = size px. */
function footprintPx(geo: Geo, p: InteriorProp): { X: number; Y: number; W: number; H: number } {
  const w = p.w ?? 1;
  const h = p.h ?? 1;
  return { X: p.x * T, Y: geo.top(p.y + h - 1), W: w * T, H: h * T };
}

function paintSkyGlass(g: Ctx, X: number, Y: number, W: number, H: number, seed: number): void {
  for (let yy = 0; yy < H; yy++) {
    const t = yy / H;
    rect(g, X, Y + yy, W, 1, t < 0.3 ? SKY[0] : t < 0.6 ? SKY[1] : t < 0.85 ? SKY[2] : SKY[3]);
  }
  const r = mulberry32(seed);
  for (let i = 0; i < 2; i++) {
    const cx = X + r() * W;
    const cy = Y + 4 + r() * H * 0.35;
    ellipse(g, cx, cy, 6 + r() * 6, 2 + r() * 2, "#ffffff");
  }
  // Courtyard tree crowns along the bottom of the glass
  const ty = Y + Math.floor(H * 0.8);
  for (let tx = X - 2; tx < X + W; tx += 7) ellipse(g, tx + 3, ty + 2 + (hash2(tx, ty, 4) * 3), 5, 4, hash2(tx, 1, 4) < 0.5 ? GREEN[2] : GREEN[1]);
  rect(g, X, ty + 4, W, Y + H - ty - 4, GREEN[2]);
}

function paintWindowArch(g: Ctx, X: number, Y: number, W: number, H: number, seed: number): void {
  const ix = X + 8;
  const iw = W - 16;
  const iy = Y + 14;
  const ih = H - 30;
  // Stone surround
  rect(g, X + 4, Y + 6, W - 8, H - 14, LIME[3]);
  ellipse(g, X + W / 2, iy + 2, iw / 2 + 4, 14, LIME[3]);
  // Glass
  paintSkyGlass(g, ix, iy, iw, ih, seed);
  // Arched head glass
  for (let yy = 0; yy < 12; yy++) {
    const half = (iw / 2) * Math.sqrt(1 - ((12 - yy) / 12) ** 2);
    rect(g, ix + iw / 2 - half, iy - 12 + yy, half * 2, 1, SKY[0]);
  }
  // Mullions & transom (dark bronze)
  const mc = BRONZE[3];
  vline(g, ix + Math.floor(iw / 2), iy - 12, ih + 12, mc);
  for (let k = 1; k < 3; k++) vline(g, ix + Math.floor((iw * k) / 3), iy, ih, mc);
  for (let yy = iy + 10; yy < iy + ih; yy += 14) hline(g, ix, yy, iw, mc);
  hline(g, ix, iy, iw, mc);
  // Keystone + sill
  rect(g, X + W / 2 - 4, Y + 2, 8, 9, LIME[1]);
  box(g, X + W / 2 - 4, Y + 2, 8, 9, LIME[1], LIME[4]);
  rect(g, X + 2, Y + H - 9, W - 4, 4, LIME[0]);
  hline(g, X + 2, Y + H - 5, W - 4, LIME[4]);
}

function paintWindowTall(g: Ctx, X: number, Y: number, W: number, H: number, seed: number): void {
  rect(g, X + 3, Y + 8, W - 6, H - 18, WOOD[4]);
  const ix = X + 6;
  const iy = Y + 11;
  const iw = W - 12;
  const ih = H - 24;
  paintSkyGlass(g, ix, iy, iw, ih, seed);
  vline(g, ix + Math.floor(iw / 2), iy, ih, WOOD[3]);
  hline(g, ix, iy + 16, iw, WOOD[3]);
  hline(g, ix, iy + Math.floor(ih * 0.62), iw, WOOD[3]);
  rect(g, X + 1, Y + H - 10, W - 2, 4, LIME[1]);
  hline(g, X + 1, Y + H - 6, W - 2, LIME[4]);
}

function paintSignPlate(g: Ctx, cx: number, y: number, label: string, fill: string, ink: string): void {
  const w = textWidth(label) + 6;
  box(g, Math.round(cx - w / 2), y, w, 9, fill, OUT);
  textCentered(g, label, cx, y + 2, ink);
}

function paintClassroomDoor(g: Ctx, X: number, Y: number, W: number, H: number, label: string): void {
  // Door frame & panel (door is ~1.5 tiles tall at the wall base)
  const dw = 30;
  const dh = 46;
  const dx = X + Math.floor((W - dw) / 2);
  const dy = Y + H - dh;
  rect(g, dx - 3, dy - 3, dw + 6, dh + 3, WOOD[4]);
  rect(g, dx, dy, dw, dh, WOOD[1]);
  rect(g, dx + 1, dy + 1, dw - 2, 2, WOOD[0]);
  box(g, dx + 6, dy + 6, dw - 12, 14, SKY[1], WOOD[4]); // vision panel
  hline(g, dx + 7, dy + 8, dw - 14, SKY[0]);
  rect(g, dx + 4, dy + 24, dw - 8, 16, WOOD[2]);
  rect(g, dx + dw - 7, dy + 26, 3, 3, GOLD[1]); // handle
  paintSignPlate(g, X + W / 2, dy - 15, label, PAPER[0], OUT);
}

function paintDoubleDoor(g: Ctx, X: number, Y: number, W: number, H: number, label: string): void {
  const dw = W - 16;
  const dh = 50;
  const dx = X + 8;
  const dy = Y + H - dh;
  rect(g, dx - 4, dy - 4, dw + 8, dh + 4, LIME[4]);
  rect(g, dx, dy, dw, dh, WOOD[2]);
  vline(g, dx + Math.floor(dw / 2), dy, dh, WOOD[4]);
  for (const ox of [dx + 8, dx + dw - 20]) {
    ellipse(g, ox + 6, dy + 14, 6, 6, OUT);
    ellipse(g, ox + 6, dy + 14, 5, 5, SKY[1]);
    px(g, ox + 4, dy + 11, SKY[0]);
  }
  rect(g, dx + Math.floor(dw / 2) - 6, dy + 26, 4, 3, GOLD[1]);
  rect(g, dx + Math.floor(dw / 2) + 2, dy + 26, 4, 3, GOLD[1]);
  paintSignPlate(g, X + W / 2, dy - 15, label, "#1f2937", "#fde68a");
}

function paintBananaDoor(g: Ctx, X: number, Y: number, W: number, H: number): void {
  const dw = 30;
  const dh = 46;
  const dx = X + Math.floor((W - dw) / 2);
  const dy = Y + H - dh;
  rect(g, dx - 3, dy - 3, dw + 6, dh + 3, WOOD[4]);
  rect(g, dx, dy, dw, dh, "#f4c430");
  rect(g, dx + 1, dy + 1, dw - 2, 2, "#ffe27a");
  // Banana icon
  for (let i = 0; i < 12; i++) {
    const bx = dx + 9 + i;
    const by = dy + 14 + Math.round(3 * Math.sin((i / 11) * Math.PI));
    rect(g, bx, by, 1, 4, i === 0 || i === 11 ? WOOD[4] : "#fff3a3");
    px(g, bx, by + 4, "#c99a12");
  }
  rect(g, dx + dw - 7, dy + 26, 3, 3, OUT);
  const w = textWidth("BANANA LOUNGE") + 6;
  box(g, Math.round(X + W / 2 - w / 2), dy - 15, w, 9, "#fff3a3", OUT);
  textCentered(g, "BANANA LOUNGE", X + W / 2, dy - 13, "#7a5a00");
}

function paintBulletinBoard(g: Ctx, X: number, Y: number, W: number, H: number, seed: number): void {
  const bx = X + 3;
  const by = Y + 6;
  const bw = W - 6;
  const bh = H - 18;
  rect(g, bx - 2, by - 2, bw + 4, bh + 4, WOOD[3]);
  hline(g, bx - 2, by - 2, bw + 4, WOOD[1]);
  rect(g, bx, by, bw, bh, "#b8875a");
  for (let k = 0; k < (bw * bh) / 40; k++) px(g, bx + hash2(k, 1, 31) * bw, by + hash2(k, 2, 31) * bh, "#a6774c");
  const r = mulberry32(seed);
  for (let i = 0; i < 16; i++) {
    const pw = 9 + Math.floor(r() * 10);
    const ph = 11 + Math.floor(r() * 10);
    const pxX = bx + Math.floor(r() * (bw - pw));
    const pyY = by + Math.floor(r() * (bh - ph));
    const c = r() < 0.35 ? PAPER[0] : POSTER[Math.floor(r() * POSTER.length)];
    rect(g, pxX + 1, pyY + 1, pw, ph, "rgba(40,25,10,0.35)");
    rect(g, pxX, pyY, pw, ph, c);
    const ink = c === PAPER[0] ? "#6b6b6b" : "rgba(255,255,255,0.8)";
    hline(g, pxX + 2, pyY + 2, pw - 4, ink);
    for (let l = pyY + 5; l < pyY + ph - 2; l += 2) hline(g, pxX + 2, l, Math.max(2, pw - 4 - Math.floor(r() * 4)), ink);
    if (r() < 0.4) {
      // tear-off tabs
      for (let tx = pxX + 1; tx < pxX + pw - 1; tx += 2) vline(g, tx, pyY + ph, 3, PAPER[1]);
    }
    px(g, pxX + Math.floor(pw / 2), pyY + 1, POSTER[0]); // push pin
  }
}

function paintPilaster(g: Ctx, X: number, Y: number, H: number): void {
  const sx = X + 6;
  const sw = 20;
  cylinder(g, sx, Y + 16, sw, H - 26, [LIME[0], LIME[1], LIME[2], LIME[3]]);
  for (let fx = sx + 3; fx < sx + sw - 2; fx += 4) vline(g, fx, Y + 18, H - 30, LIME[3]);
  // Ionic capital with volutes
  rect(g, X + 2, Y + 10, T - 4, 6, LIME[1]);
  hline(g, X + 2, Y + 10, T - 4, LIME[0]);
  ellipse(g, X + 5, Y + 14, 4, 4, LIME[2]);
  ring(g, X + 5, Y + 14, 4, 4, 1, LIME[4]);
  ellipse(g, X + T - 5, Y + 14, 4, 4, LIME[2]);
  ring(g, X + T - 5, Y + 14, 4, 4, 1, LIME[4]);
  rect(g, X + 1, Y + 7, T - 2, 3, LIME[0]);
  // Base
  rect(g, X + 3, Y + H - 12, T - 6, 4, LIME[1]);
  rect(g, X + 2, Y + H - 8, T - 4, 6, LIME[2]);
  hline(g, X + 2, Y + H - 8, T - 4, LIME[0]);
}

function paintNamePlaque(g: Ctx, X: number, Y: number, W: number, H: number, seed: number): void {
  const px0 = X + 6;
  const py0 = Y + 10;
  const pw = W - 12;
  const ph = H - 22;
  rect(g, px0 - 2, py0 - 2, pw + 4, ph + 4, BRONZE[3]);
  rect(g, px0, py0, pw, ph, BRONZE[1]);
  hline(g, px0, py0, pw, BRONZE[0]);
  rect(g, px0 + 3, py0 + 3, pw - 6, 5, BRONZE[2]);
  textCentered(g, "IN MEMORIAM", px0 + pw / 2, py0 + 3, GOLD[1]);
  const r = mulberry32(seed);
  for (let l = py0 + 11; l < py0 + ph - 3; l += 3) {
    let lx = px0 + 4;
    while (lx < px0 + pw - 6) {
      const nw = 4 + Math.floor(r() * 8);
      hline(g, lx, l, Math.min(nw, px0 + pw - 4 - lx), GOLD[2]);
      lx += nw + 3;
    }
  }
}

function paintBannerMit(g: Ctx, X: number, Y: number, H: number): void {
  const bx = X + 7;
  const bw = 18;
  hline(g, X + 4, Y + 10, T - 8, GOLD[3]);
  rect(g, bx, Y + 11, bw, H - 34, RED[1]);
  vline(g, bx, Y + 11, H - 34, RED[0]);
  vline(g, bx + bw - 1, Y + 11, H - 34, RED[2]);
  // Pointed tail
  for (let k = 0; k < 6; k++) {
    rect(g, bx + k, Y + H - 23 + k, bw - 2 * k, 1, RED[1]);
  }
  rect(g, bx + 2, Y + 18, bw - 4, 2, GRAY[1]);
  const letters = "MIT";
  for (let i = 0; i < letters.length; i++) text3x5(g, letters[i], bx + 6, Y + 26 + i * 8, "#ffffff");
}

function paintBannerPair(g: Ctx, X: number, Y: number, W: number, H: number): void {
  paintBannerMit(g, X, Y, H);
  paintBannerMit(g, X + W - T, Y, H);
  // MIT seal medallion in the middle
  const cx = X + W / 2;
  const cy = Y + H / 2 - 4;
  ellipse(g, cx, cy, 25, 25, GOLD[3]);
  ellipse(g, cx, cy, 23, 23, GOLD[1]);
  ellipse(g, cx, cy, 19, 19, RED[2]);
  ellipse(g, cx, cy, 17, 17, RED[1]);
  textCentered(g, "MIT", cx, cy - 7, "#ffffff", 2);
  textCentered(g, "1861", cx, cy + 6, GOLD[0]);
  ring(g, cx, cy, 23, 23, 1, GOLD[4]);
}

function paintArchStairs(g: Ctx, X: number, Y: number, W: number, H: number): void {
  // Opening with steps climbing away (toward the north), warm light from upstairs
  const ox = X + 10;
  const ow = W - 20;
  const oy = Y + 14;
  const oh = H - 14;
  rect(g, X + 2, Y + 2, W - 4, H - 2, LIME[2]);
  ellipse(g, X + W / 2, oy + 2, ow / 2 + 7, 16, LIME[2]);
  // Voussoirs
  for (let k = 0; k < 9; k++) {
    const a = Math.PI + (k / 8) * Math.PI;
    const vx = X + W / 2 + Math.cos(a) * (ow / 2 + 3);
    const vy = oy + 2 + Math.sin(a) * 13;
    rect(g, vx - 2, vy - 2, 4, 4, k === 4 ? LIME[0] : LIME[1]);
  }
  rect(g, ox, oy, ow, oh, "#4a3b2e");
  for (let yy = 0; yy < 12; yy++) {
    const half = (ow / 2) * Math.sqrt(1 - ((12 - yy) / 12) ** 2);
    rect(g, ox + ow / 2 - half, oy - 12 + yy, half * 2, 1, "#4a3b2e");
  }
  // Steps: lighter and narrower as they recede upward
  const steps = 9;
  for (let s = 0; s < steps; s++) {
    const t = s / (steps - 1);
    const sy = oy + oh - 6 - s * Math.floor((oh - 10) / steps);
    const inset = Math.round(t * 10);
    rect(g, ox + inset, sy, ow - 2 * inset, 4, s % 2 ? MARB_A[1] : MARB_B[0]);
    hline(g, ox + inset, sy + 4, ow - 2 * inset, LIME[4]);
  }
  // Red runner up the middle
  rect(g, X + W / 2 - 8, oy + 6, 16, oh - 6, "rgba(163,31,52,0.55)");
  // Light spilling down from Barker
  rect(g, ox + 4, oy - 8, ow - 8, 10, "rgba(255,236,170,0.35)");
  rect(g, ox + 6, oy + 2, ow - 12, 10, "rgba(255,236,170,0.18)");
  // Bronze railings
  vline(g, ox + 3, oy + 6, oh - 6, BRONZE[0]);
  vline(g, ox + ow - 4, oy + 6, oh - 6, BRONZE[0]);
}

function paintMithengeWindow(g: Ctx, X: number, Y: number, W: number, H: number): void {
  const ix = X + 10;
  const iy = Y + 10;
  const iw = W - 20;
  const ih = H - 22;
  rect(g, X + 4, Y + 4, W - 8, H - 10, LIME[3]);
  const bands = ["#5b4b8a", "#8b5d9c", "#c86f8f", "#ef8a6f", "#f7ae6b", "#fcd38a", "#fde8b0"];
  for (let yy = 0; yy < ih; yy++) {
    const t = yy / ih;
    const bi = Math.min(bands.length - 1, Math.floor(t * bands.length));
    rect(g, ix, iy + yy, iw, 1, bands[bi]);
  }
  // The sun sitting right at the end of the corridor
  const sx = ix + iw / 2;
  const sy = iy + ih * 0.72;
  ellipse(g, sx, sy, 15, 15, "#ffd27a");
  ellipse(g, sx, sy, 11, 11, "#fff0b8");
  // Distant buildings silhouetted against the sun
  for (let bx = ix; bx < ix + iw; bx += 9) {
    const bh = 6 + Math.floor(hash2(bx, 3, 2) * 12);
    rect(g, bx, iy + ih - bh, 8, bh, "#4a3355");
  }
  // Steel frame
  for (let k = 1; k < 6; k++) vline(g, ix + Math.floor((iw * k) / 6), iy, ih, "#2f2733");
  hline(g, ix, iy + Math.floor(ih * 0.4), iw, "#2f2733");
  rect(g, X + 2, Y + H - 8, W - 4, 4, LIME[0]);
  hline(g, X + 2, Y + H - 4, W - 4, LIME[4]);
}

function paintLadderHatch(g: Ctx, X: number, Y: number, W: number, H: number): void {
  const lx = X + Math.floor(W / 2) - 10;
  rect(g, lx - 6, Y + 2, 32, 16, "#1b1d33");
  for (let k = 0; k < 5; k++) px(g, lx - 3 + hash2(k, 7, 3) * 26, Y + 4 + hash2(k, 8, 3) * 12, "#e9e7ff"); // stars through the hatch
  box(g, lx - 6, Y + 2, 32, 16, "rgba(0,0,0,0)", GRAY[3]);
  vline(g, lx, Y + 18, H - 18, GRAY[3]);
  vline(g, lx + 1, Y + 18, H - 18, GRAY[1]);
  vline(g, lx + 19, Y + 18, H - 18, GRAY[3]);
  vline(g, lx + 20, Y + 18, H - 18, GRAY[1]);
  for (let ry = Y + 24; ry < Y + H - 4; ry += 9) {
    hline(g, lx + 2, ry, 17, GRAY[2]);
    hline(g, lx + 2, ry + 1, 17, GRAY[4]);
  }
  paintSignPlate(g, X + W / 2, Y + H - 34, "ROOF", "#facc15", OUT);
}

function paintWallClock(g: Ctx, X: number, Y: number): void {
  const cx = X + 16;
  const cy = Y + 14;
  ellipse(g, cx + 1, cy + 1, 9, 9, "rgba(40,30,20,0.4)");
  ellipse(g, cx, cy, 9, 9, OUT);
  ellipse(g, cx, cy, 8, 8, "#f8f6f0");
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    px(g, cx + Math.cos(a) * 6.5, cy + Math.sin(a) * 6.5, GRAY[3]);
  }
}

type WallPainter = (g: Ctx, X: number, Y: number, W: number, H: number, p: InteriorProp, seed: number) => void;
const WALL_PAINTERS: Record<string, WallPainter> = {
  wall_window_arch: (g, X, Y, W, H, _p, seed) => paintWindowArch(g, X, Y, W, H, seed),
  wall_window_tall: (g, X, Y, W, H, _p, seed) => paintWindowTall(g, X, Y, W, H, seed),
  wall_door_classroom: (g, X, Y, W, H, p) => paintClassroomDoor(g, X, Y, W, H, p.label ?? ""),
  wall_door_double: (g, X, Y, W, H, p) => paintDoubleDoor(g, X, Y, W, H, p.label ?? ""),
  wall_door_banana: (g, X, Y, W, H) => paintBananaDoor(g, X, Y, W, H),
  wall_bulletin_board: (g, X, Y, W, H, _p, seed) => paintBulletinBoard(g, X, Y, W, H, seed),
  wall_pilaster: (g, X, Y, _W, H) => paintPilaster(g, X, Y, H),
  wall_plaque_names: (g, X, Y, W, H, _p, seed) => paintNamePlaque(g, X, Y, W, H, seed),
  wall_banner_mit: (g, X, Y, _W, H) => paintBannerMit(g, X, Y, H),
  wall_banner_pair: (g, X, Y, W, H) => paintBannerPair(g, X, Y, W, H),
  wall_arch_stairs: (g, X, Y, W, H) => paintArchStairs(g, X, Y, W, H),
  wall_window_mithenge: (g, X, Y, W, H) => paintMithengeWindow(g, X, Y, W, H),
  wall_ladder_hatch: (g, X, Y, W, H) => paintLadderHatch(g, X, Y, W, H),
  wall_clock: (g, X, Y) => paintWallClock(g, X, Y),
};

function paintWallDecor(g: Ctx, geo: Geo, p: InteriorProp): void {
  const { X, Y, W, H } = footprintPx(geo, p);
  WALL_PAINTERS[p.sprite](g, X, Y, W, H, p, hashString(p.id));
}

// ---------------------------------------------------------------------------------------------
// Floor decals & portal art
// ---------------------------------------------------------------------------------------------
function paintSealMedallion(g: Ctx, X: number, Y: number, W: number, H: number): void {
  // Restrained marble-and-brass inlay: grey ring, brass lettering, a small cardinal-red center
  const cx = X + W / 2;
  const cy = Y + H / 2;
  const R = Math.min(W, H) / 2 - 10;
  ellipse(g, cx, cy, R, R, GOLD[3]);
  ellipse(g, cx, cy, R - 2, R - 2, "#d9d2c4");
  ring(g, cx, cy, R - 4, R - 4, 1, GOLD[2]);
  ring(g, cx, cy, R - 14, R - 14, 1, GOLD[2]);
  for (let k = 0; k < 32; k++) {
    const a = (k / 32) * Math.PI * 2;
    if (Math.abs(Math.sin(a)) > 0.75) continue; // leave room for the lettering
    rect(g, cx + Math.cos(a) * (R - 9) - 1, cy + Math.sin(a) * (R - 9) - 1, 2, 2, "#b9b1a2");
  }
  ellipse(g, cx, cy, R - 16, R - 16, "#ebe4d6");
  ellipse(g, cx, cy, R - 30, R - 30, RED[2]);
  ellipse(g, cx, cy, R - 32, R - 32, RED[1]);
  ring(g, cx, cy, R - 38, R - 38, 1, RED[0]);
  // Mens et Manus: open book (scholar) and hammer (smith), brass on cardinal red
  box(g, cx - 30, cy - 24, 26, 17, PAPER[0], GOLD[3]);
  vline(g, cx - 17, cy - 24, 17, GOLD[3]);
  for (let l = cy - 20; l < cy - 9; l += 3) {
    hline(g, cx - 27, l, 8, PAPER[2]);
    hline(g, cx - 14, l, 8, PAPER[2]);
  }
  box(g, cx + 10, cy - 22, 5, 20, WOOD[1], OUT);
  box(g, cx + 3, cy - 27, 19, 7, GRAY[1], OUT);
  hline(g, cx + 4, cy - 26, 17, GRAY[0]);
  textCentered(g, "MIT", cx, cy + 4, GOLD[0], 3);
  textCentered(g, "MENS ET MANUS", cx, cy - R + 6, GOLD[3]);
  textCentered(g, "1861", cx, cy + R - 11, GOLD[3]);
}

function paintOculusFloor(g: Ctx, X: number, Y: number, W: number, H: number, library: boolean): void {
  const cx = X + W / 2;
  const cy = Y + H / 2;
  if (library) {
    // Compass-rose inlay under the oculus
    ring(g, cx, cy, W / 2 - 4, H / 2 - 4, 3, WOOD[3]);
    ring(g, cx, cy, W / 2 - 8, H / 2 - 8, 2, GOLD[2]);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const len = k % 2 ? 22 : 36;
      for (let s = 0; s < len; s++) {
        const w2 = Math.max(1, Math.round((1 - s / len) * 4));
        rect(g, cx + Math.cos(a) * s - w2 / 2, cy + Math.sin(a) * s * 0.9 - w2 / 2, w2, w2, k % 2 ? WOOD[0] : GOLD[1]);
      }
    }
    textCentered(g, "MCMXVI", cx, cy + H / 2 - 20, GOLD[3]);
  }
  // Pool of daylight: three flat concentric layers
  ellipse(g, cx, cy, W / 2, H / 2, "rgba(255,248,220,0.14)");
  ellipse(g, cx, cy, W / 2 - 14, H / 2 - 12, "rgba(255,248,220,0.14)");
  ellipse(g, cx, cy, W / 2 - 30, H / 2 - 24, "rgba(255,250,230,0.16)");
}

function paintDoormat(g: Ctx, X: number, Y: number): void {
  rect(g, X + 1, Y + 4, T - 2, T - 8, RED[2]);
  rect(g, X + 3, Y + 6, T - 6, T - 12, RED[1]);
  hline(g, X + 3, Y + 8, T - 6, GOLD[2]);
  hline(g, X + 3, Y + T - 9, T - 6, GOLD[2]);
}

function paintStairsUp(g: Ctx, X: number, Y: number): void {
  for (let s = 0; s < 4; s++) {
    const sy = Y + s * 8;
    rect(g, X, sy, T, 8, s % 2 ? MARB_A[1] : MARB_B[0]);
    hline(g, X, sy, T, "#fbf8f1");
    hline(g, X, sy + 7, T, LIME[3]);
  }
}

function paintStairsDown(g: Ctx, X: number, Y: number): void {
  const tones = [OAK[0], OAK[2], WOOD[2], WOOD[3]];
  for (let s = 0; s < 4; s++) {
    const sy = Y + s * 8;
    rect(g, X, sy, T, 8, tones[s]);
    hline(g, X, sy, T, s < 2 ? "#c7965f" : WOOD[1]);
    hline(g, X, sy + 7, T, WOOD[4]);
  }
}

function paintRoofHatch(g: Ctx, X: number, Y: number): void {
  rect(g, X + 2, Y + 3, T - 4, T - 6, GRAY[3]);
  rect(g, X + 4, Y + 5, T - 8, T - 10, "#3a2a1a");
  rect(g, X + 6, Y + 7, T - 12, T - 14, "#6b4b2a"); // warm library light below
  hline(g, X + 6, Y + 11, T - 12, GRAY[1]);
  hline(g, X + 6, Y + 17, T - 12, GRAY[1]);
  hline(g, X + 4, Y + 5, T - 8, GRAY[4]);
}

/** Foot of the roof ladder: a pool of evening light from the open hatch above and the ladder's feet. */
function paintLadderFoot(g: Ctx, X: number, Y: number): void {
  rect(g, X + 2, Y + 2, T - 4, T - 4, "rgba(255,214,160,0.22)");
  rect(g, X + 6, Y + 6, T - 12, T - 12, "rgba(255,214,160,0.18)");
  for (const rx of [X + 8, X + T - 10]) {
    rect(g, rx, Y, 2, 20, GRAY[2]);
    vline(g, rx, Y, 20, GRAY[0]);
    rect(g, rx - 1, Y + 20, 4, 3, GRAY[4]);
  }
  for (let ry = Y + 3; ry < Y + 18; ry += 6) hline(g, X + 10, ry, T - 20, GRAY[1]);
}

function paintPortals(g: Ctx, geo: Geo, portals: InteriorPortal[]): void {
  for (const p of portals) {
    for (const t of p.tiles) {
      const X = t.x * T;
      const Y = geo.top(t.y);
      if (p.to === "outside") paintDoormat(g, X, Y);
      else if (geo.kind === "roof") paintRoofHatch(g, X, Y);
      else if (p.to === "mit_dome_roof") paintLadderFoot(g, X, Y);
      else if (geo.kind === "library") paintStairsDown(g, X, Y);
      else paintStairsUp(g, X, Y);
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Roof panorama: golden-hour sky, Back Bay skyline, the Charles, and a limestone balustrade
// ---------------------------------------------------------------------------------------------
function paintSkyline(g: Ctx, geo: Geo, faceTiles: Set<string>): void {
  // Backdrop region = rows above the deck (all face tiles share the same top deck row)
  let minFaceY = Infinity;
  for (const key of faceTiles) minFaceY = Math.min(minFaceY, Number(key.split(",")[1]));
  if (!Number.isFinite(minFaceY)) return;
  const bottomPx = geo.top(minFaceY) + T; // bottom edge of the lowest face row
  const W = geo.w * T;
  const sky = ["#26305e", "#3b3f7a", "#5d4f8e", "#8a5c96", "#c06c84", "#ec8a74", "#f6b07a", "#fbd49a"];
  const horizon = bottomPx - 62;
  for (let y = 0; y < horizon; y++) {
    const t = y / horizon;
    const bi = Math.min(sky.length - 1, Math.floor(t * sky.length));
    rect(g, 0, y, W, 1, sky[bi]);
  }
  // A few stars up high and the low sun
  const r = mulberry32(42);
  for (let i = 0; i < 40; i++) px(g, r() * W, r() * horizon * 0.35, r() < 0.5 ? "#e9e7ff" : "#b9b6e6");
  ellipse(g, W * 0.78, horizon - 6, 18, 18, "#ffcf7a");
  ellipse(g, W * 0.78, horizon - 6, 13, 13, "#ffeab0");
  // Skyline silhouettes (Back Bay across the river)
  const base = horizon + 14;
  const bld = (x: number, w: number, h: number, c: string, lit = 0.12) => {
    rect(g, x, base - h, w, h, c);
    for (let wy = base - h + 3; wy < base - 2; wy += 4) {
      for (let wx = x + 2; wx < x + w - 1; wx += 3) {
        if (hash2(wx, wy, 77) < lit) px(g, wx, wy, "#ffd88a");
      }
    }
  };
  let x = 0;
  while (x < W) {
    const w = 10 + Math.floor(hash2(x, 1, 9) * 22);
    const h = 14 + Math.floor(hash2(x, 2, 9) * 26);
    bld(x, w, h, hash2(x, 3, 9) < 0.5 ? "#3a3864" : "#45417a");
    x += w + 1;
  }
  // Prudential Tower (with antenna) and 200 Clarendon (blue glass slab)
  const prux = Math.round(W * 0.38);
  bld(prux, 22, 96, "#34325c", 0.22);
  rect(g, prux + 4, base - 104, 14, 8, "#34325c");
  vline(g, prux + 11, base - 132, 28, "#9aa0c8");
  px(g, prux + 11, base - 133, "#ff5a5a");
  const hx = Math.round(W * 0.55);
  for (let yy = 0; yy < 118; yy++) rect(g, hx, base - 118 + yy, 20, 1, yy % 9 < 5 ? "#6f8fd0" : "#5a78b8");
  vline(g, hx, base - 118, 118, "#9fb8ea");
  // CITGO sign on a rooftop out west
  const cgx = Math.round(W * 0.12);
  bld(cgx, 26, 34, "#3a3864");
  box(g, cgx + 3, base - 50, 20, 14, "#f2f2f2", "#2a2a3a");
  for (let k = 0; k < 6; k++) rect(g, cgx + 13 - k, base - 47 + k, 2 * k + 1, 1, "#d6332f");
  // The Charles River with sparkles, then the Esplanade trees
  rect(g, 0, base, W, 22, "#3f5f99");
  for (let i = 0; i < 160; i++) {
    const sx = r() * W;
    const sy = base + 2 + r() * 18;
    hline(g, sx, sy, 2 + r() * 3, r() < 0.5 ? "#7fa6e0" : "#f6c18d");
  }
  for (let tx = 0; tx < W; tx += 7) ellipse(g, tx + 3, base + 24, 5, 4, hash2(tx, 4, 1) < 0.5 ? "#2c4d33" : "#355a3b");
  // Limestone balustrade along the roof edge
  const by = bottomPx - 24;
  rect(g, 0, by + 18, W, 6, LIME[2]);
  hline(g, 0, by + 18, W, LIME[0]);
  rect(g, 0, by, W, 5, LIME[1]);
  hline(g, 0, by, W, LIME[0]);
  hline(g, 0, by + 5, W, LIME[4]);
  for (let bx = 4; bx < W; bx += 10) {
    rect(g, bx, by + 6, 5, 12, LIME[1]);
    vline(g, bx + 4, by + 6, 12, LIME[3]);
    rect(g, bx - 1, by + 10, 7, 3, LIME[0]);
  }
  for (let px2 = 0; px2 < W; px2 += 96) box(g, px2, by - 2, 12, 26, LIME[1], LIME[4]);
}

// ---------------------------------------------------------------------------------------------
// Objects (Y-sorted with characters). Each returns a canvas + offset from the footprint top-left.
// ---------------------------------------------------------------------------------------------
interface Sprite {
  c: HTMLCanvasElement;
  /** Offset of the sprite's top-left from the footprint's left edge (dx) and bottom edge (dy). */
  dx: number;
  dy: number;
}

/** Sprite whose bottom row sits `lift` px below the footprint's bottom edge (negative = raised). */
function spr(w: number, h: number, fw: number, draw: (g: Ctx) => void, lift = 0): Sprite {
  const [c, g] = makeCanvas(w, h);
  draw(g);
  return { c, dx: Math.round((fw - w) / 2), dy: -h + lift };
}

function columnSprite(warm: boolean, fh: number): Sprite {
  const L = warm ? ["#f2e4c8", "#e2d0ad", "#ccb68e", "#ad9670", "#8a7556"] : LIME;
  return spr(32, 124, 32, (g) => {
    // plinth + torus
    box(g, 2, 112, 28, 10, L[2], OUT);
    hline(g, 3, 113, 26, L[0]);
    box(g, 4, 106, 24, 7, L[1], OUT);
    // shaft
    rect(g, 7, 20, 18, 87, OUT);
    cylinder(g, 8, 20, 16, 87, [L[0], L[1], L[2], L[3]]);
    for (let fx = 10; fx < 24; fx += 3) vline(g, fx, 22, 83, warm ? L[3] : LIME[3]);
    // ionic capital
    box(g, 3, 13, 26, 8, L[1], OUT);
    ellipse(g, 6, 18, 4, 4, L[2]);
    ring(g, 6, 18, 4, 4, 1, OUT);
    px(g, 6, 18, OUT);
    ellipse(g, 26, 18, 4, 4, L[2]);
    ring(g, 26, 18, 4, 4, 1, OUT);
    px(g, 26, 18, OUT);
    box(g, 1, 6, 30, 8, L[0], OUT);
    hline(g, 2, 12, 28, L[3]);
  }, -1 + fh * 0);
}

function infoDeskSprite(): Sprite {
  return spr(128, 58, 128, (g) => {
    box(g, 2, 22, 124, 34, WOOD[2], OUT);
    for (let k = 0; k < 4; k++) {
      box(g, 8 + k * 30, 28, 24, 22, WOOD[1], WOOD[4]);
      hline(g, 9 + k * 30, 29, 22, WOOD[0]);
    }
    box(g, 0, 16, 128, 8, MARB_A[0], OUT);
    hline(g, 1, 17, 126, "#ffffff");
    paintSignPlate(g, 64, 38, "INFORMATION", "#1f2937", "#fde68a");
    // monitor, brochures, bell
    box(g, 84, 2, 22, 15, "#2b3a55", OUT);
    rect(g, 87, 5, 16, 9, "#5aa0e0");
    rect(g, 93, 16, 4, 2, GRAY[3]);
    for (let k = 0; k < 4; k++) rect(g, 20 + k * 5, 9, 4, 8, POSTER[k + 2]);
    ellipse(g, 60, 14, 4, 3, GOLD[1]);
    px(g, 60, 10, GOLD[3]);
  }, 0);
}

function fireHoseSprite(): Sprite {
  return spr(32, 46, 32, (g) => {
    // hydrant
    box(g, 3, 18, 12, 24, "#d23a2e", OUT);
    rect(g, 5, 20, 3, 20, "#ef6a5a");
    box(g, 1, 24, 16, 5, "#b8301f", OUT);
    ellipse(g, 9, 17, 6, 4, "#b8301f");
    rect(g, 7, 11, 4, 4, "#d23a2e");
    // hose to the fountain
    for (let i = 0; i < 12; i++) rect(g, 15 + i, 30 - Math.round(Math.sin(i / 3) * 3), 2, 2, "#e9d8a6");
    // drinking fountain
    box(g, 20, 22, 10, 20, GRAY[1], OUT);
    box(g, 18, 16, 14, 7, GRAY[0], OUT);
    ellipse(g, 25, 18, 4, 2, SKY[2]);
    px(g, 24, 14, SKY[1]);
    px(g, 25, 13, SKY[1]);
  }, 0);
}

function benchSprite(stone: boolean, w: number): Sprite {
  if (stone) {
    // Granite slab on two plinths (the MIThenge window seat)
    return spr(w, 30, w, (g) => {
      box(g, 0, 4, w, 9, LIME[1], OUT);
      hline(g, 1, 5, w - 2, LIME[0]);
      hline(g, 1, 11, w - 2, LIME[2]);
      rect(g, 0, 13, w, 4, LIME[3]);
      rect(g, 0, 13, 1, 4, OUT);
      rect(g, w - 1, 13, 1, 4, OUT);
      hline(g, 0, 17, w, OUT);
      for (const lx of [6, w - 22]) {
        box(g, lx, 17, 16, 12, LIME[2], OUT);
        vline(g, lx + 1, 18, 10, LIME[0]);
        hline(g, lx + 1, 26, 14, LIME[3]);
      }
    }, 0);
  }
  return spr(w, 44, w, (g) => {
    // backrest slats
    for (const sy of [4, 11]) {
      box(g, 3, sy, w - 6, 6, WOOD[1], OUT);
      hline(g, 4, sy + 1, w - 8, WOOD[0]);
    }
    // seat
    box(g, 1, 20, w - 2, 8, WOOD[1], OUT);
    hline(g, 2, 21, w - 4, WOOD[0]);
    hline(g, 2, 24, w - 4, WOOD[2]);
    // cast-iron ends
    for (const lx of [2, w - 6]) {
      rect(g, lx, 4, 4, 38, OUT);
      rect(g, lx + 1, 5, 2, 36, GRAY[3]);
    }
    rect(g, 6, 28, 3, 12, OUT);
    rect(g, w - 9, 28, 3, 12, OUT);
  }, 0);
}

function bannerStandSprite(label: string): Sprite {
  return spr(32, 74, 32, (g) => {
    box(g, 6, 68, 20, 5, GRAY[2], OUT);
    box(g, 5, 2, 22, 66, RED[1], OUT);
    rect(g, 6, 3, 2, 64, RED[0]);
    rect(g, 6, 58, 20, 9, GRAY[1]);
    const text = label.slice(0, 8);
    for (let i = 0; i < text.length; i++) text3x5(g, text[i], 14, 6 + i * 6, "#ffffff");
  }, 0);
}

function plantSprite(seed: number): Sprite {
  return spr(32, 60, 32, (g) => {
    const r = mulberry32(seed);
    // pot
    for (let k = 0; k < 14; k++) rect(g, 8 + Math.floor(k / 5), 44 + k, 16 - 2 * Math.floor(k / 5), 1, k < 2 ? "#c46b3c" : "#a9542b");
    hline(g, 8, 44, 16, "#e08a54");
    rect(g, 7, 43, 18, 3, "#b65d31");
    rect(g, 7, 43, 18, 1, OUT);
    // leaves (fiddle-leaf fig)
    vline(g, 16, 18, 26, WOOD[3]);
    for (let i = 0; i < 9; i++) {
      const lx = 8 + r() * 16;
      const ly = 6 + r() * 34;
      ellipse(g, lx, ly, 6, 4, GREEN[3]);
      ellipse(g, lx - 0.5, ly - 0.5, 5, 3, i % 3 === 0 ? GREEN[0] : GREEN[1]);
      hline(g, lx - 3, ly, 5, GREEN[2]);
    }
  }, 0);
}

function binsSprite(): Sprite {
  return spr(32, 38, 32, (g) => {
    box(g, 1, 10, 14, 26, "#2f6fb5", OUT);
    rect(g, 2, 11, 3, 24, "#4f8fd5");
    box(g, 0, 7, 16, 5, "#245a95", OUT);
    box(g, 17, 10, 14, 26, "#3d8b4f", OUT);
    rect(g, 18, 11, 3, 24, "#5bab6d");
    box(g, 16, 7, 16, 5, "#2d6b3c", OUT);
    // recycle glyphs
    ring(g, 8, 23, 4, 4, 1, "#e8f1fb");
    ring(g, 24, 23, 4, 4, 1, "#e6f5e9");
  }, 0);
}

function fountainSprite(): Sprite {
  return spr(32, 40, 32, (g) => {
    rect(g, 13, 26, 6, 12, GRAY[3]);
    box(g, 4, 14, 24, 12, GRAY[1], OUT);
    rect(g, 5, 15, 22, 3, GRAY[0]);
    ellipse(g, 16, 19, 8, 3, GRAY[3]);
    ellipse(g, 16, 19, 6, 2, SKY[2]);
    rect(g, 20, 10, 2, 5, GRAY[2]);
    px(g, 19, 9, SKY[1]);
  }, -2);
}

function lockersSprite(w: number, seed: number): Sprite {
  return spr(w, 84, w, (g) => {
    const r = mulberry32(seed);
    const n = Math.floor(w / 16);
    for (let i = 0; i < n; i++) {
      const lx = i * 16;
      box(g, lx, 4, 16, 78, "#7f9a8c", OUT);
      rect(g, lx + 1, 5, 2, 76, "#9db7a9");
      for (let v = 10; v < 22; v += 3) hline(g, lx + 4, v, 8, "#5d7568");
      for (let v = 62; v < 74; v += 3) hline(g, lx + 4, v, 8, "#5d7568");
      rect(g, lx + 11, 38, 2, 6, GRAY[0]);
      rect(g, lx + 5, 26, 6, 4, GRAY[0]);
      if (r() < 0.4) rect(g, lx + 4, 46 + Math.floor(r() * 8), 6, 5, POSTER[Math.floor(r() * POSTER.length)]);
    }
  }, 0);
}

function kioskSprite(): Sprite {
  return spr(32, 66, 32, (g) => {
    box(g, 8, 58, 16, 6, GRAY[3], OUT);
    box(g, 4, 2, 24, 58, "#2d3540", OUT);
    rect(g, 6, 6, 20, 32, "#1c2b4a");
    textCentered(g, "EVENTS", 16, 9, "#fde68a");
    for (let k = 0; k < 5; k++) hline(g, 8, 18 + k * 4, 6 + ((k * 5) % 10), POSTER[k + 2]);
    rect(g, 6, 42, 20, 12, RED[1]);
    textCentered(g, "MIT", 16, 45, "#ffffff");
  }, 0);
}

function bustSprite(): Sprite {
  return spr(32, 70, 32, (g) => {
    box(g, 6, 62, 20, 6, LIME[2], OUT);
    box(g, 8, 32, 16, 31, MARB_A[0], OUT);
    cylinder(g, 9, 33, 14, 29, [MARB_A[0], MARB_A[1], MARB_B[1], GROUT]);
    box(g, 5, 28, 22, 5, LIME[1], OUT);
    // bronze bust
    ellipse(g, 16, 25, 10, 5, BRONZE[2]);
    rect(g, 13, 16, 6, 8, BRONZE[1]);
    ellipse(g, 16, 11, 6, 7, BRONZE[1]);
    ellipse(g, 14, 9, 3, 3, BRONZE[0]);
    rect(g, 11, 16, 10, 2, BRONZE[3]); // beard line
    ring(g, 16, 11, 6, 7, 1, BRONZE[3]);
  }, 0);
}

function displayCaseSprite(w: number): Sprite {
  return spr(w, 58, w, (g) => {
    box(g, 0, 36, w, 20, WOOD[2], OUT);
    hline(g, 1, 37, w - 2, WOOD[0]);
    box(g, 2, 6, w - 4, 31, "rgba(190,225,240,0.35)", OUT);
    rect(g, 3, 30, w - 6, 6, "#7a2532");
    // mini police car
    box(g, 6, 22, 16, 8, "#f5f5f5", OUT);
    rect(g, 9, 19, 10, 4, "#f5f5f5");
    rect(g, 11, 18, 3, 2, "#e53935");
    rect(g, 14, 18, 3, 2, "#1e63d6");
    rect(g, 7, 25, 14, 2, "#1f3b6e");
    // R2-D2 dome
    ellipse(g, 32, 26, 7, 6, "#e8eef7");
    rect(g, 28, 22, 3, 3, "#2459b8");
    rect(g, 33, 24, 4, 2, "#2459b8");
    // cannon
    rect(g, w - 22, 24, 14, 4, GRAY[3]);
    ellipse(g, w - 18, 29, 3, 3, WOOD[3]);
    // glass glare
    for (let k = 0; k < 10; k++) px(g, 6 + k, 8 + k, "rgba(255,255,255,0.6)");
  }, 0);
}

function foodTableSprite(w: number): Sprite {
  return spr(w, 42, w, (g) => {
    box(g, 0, 16, w, 7, "#f2f2ee", OUT);
    rect(g, 4, 23, 2, 17, GRAY[3]);
    rect(g, w - 6, 23, 2, 17, GRAY[3]);
    // pizza boxes
    for (let k = 0; k < 3; k++) box(g, 4, 10 - k * 3, 20, 6, "#c79b63", "#6f4f2a");
    // donut box
    box(g, 28, 8, 18, 9, "#f7a8c8", OUT);
    for (let k = 0; k < 3; k++) {
      ring(g, 32 + k * 5, 12, 2, 2, 1, "#c9873f");
    }
    // FREE sign
    box(g, w - 21, 4, 19, 9, "#fffbe6", OUT);
    textCentered(g, "FREE", w - 11.5, 6, RED[1]);
  }, 0);
}

function bananaCrateSprite(): Sprite {
  return spr(32, 38, 32, (g) => {
    box(g, 2, 16, 28, 20, WOOD[1], OUT);
    hline(g, 3, 22, 26, WOOD[3]);
    hline(g, 3, 28, 26, WOOD[3]);
    for (let i = 0; i < 7; i++) {
      const bx = 5 + i * 3;
      for (let k = 0; k < 6; k++) rect(g, bx + k * 0.3, 8 + k + Math.round(Math.sin(i) * 2), 3, 2, k === 0 ? "#6b5a12" : "#f6d43a");
    }
    hline(g, 4, 9, 24, "#fff1a0");
    box(g, 12, 26, 19, 9, "#fffbe6", OUT);
    textCentered(g, "FREE", 21.5, 28, RED[1]);
  }, 0);
}

function readingTableSprite(w: number): Sprite {
  return spr(w, 54, w, (g) => {
    // table
    box(g, 0, 26, w, 10, WOOD[2], OUT);
    hline(g, 1, 27, w - 2, WOOD[0]);
    rect(g, 3, 36, 4, 16, WOOD[4]);
    rect(g, w - 7, 36, 4, 16, WOOD[4]);
    rect(g, 3, 44, w - 6, 2, WOOD[4]);
    // open books
    for (const bx of [10, w - 26]) {
      rect(g, bx, 27, 16, 6, PAPER[0]);
      vline(g, bx + 8, 27, 6, PAPER[2]);
      hline(g, bx + 1, 29, 5, GRAY[1]);
      hline(g, bx + 10, 29, 5, GRAY[1]);
    }
    // green banker's lamps
    for (const lx of [w / 2 - 14, w / 2 + 6]) {
      rect(g, lx + 3, 16, 2, 11, GOLD[2]);
      box(g, lx - 2, 24, 12, 3, GOLD[2], OUT);
      ellipse(g, lx + 4, 13, 8, 4, GREEN[3]);
      ellipse(g, lx + 4, 12, 7, 3, "#2e8a4f");
      hline(g, lx - 2, 11, 6, "#5cc782");
      hline(g, lx - 1, 17, 10, "#fff2b0");
    }
  }, 0);
}

function bookcaseSprite(seed: number): Sprite {
  return spr(32, 86, 32, (g) => {
    box(g, 1, 4, 30, 80, WOOD[3], OUT);
    rect(g, 1, 4, 30, 5, WOOD[2]);
    hline(g, 2, 5, 28, WOOD[0]);
    const r = mulberry32(seed);
    for (let s = 0; s < 4; s++) {
      const sy = 11 + s * 18;
      rect(g, 3, sy, 26, 16, WOOD[5]);
      let bx = 4;
      while (bx < 28) {
        const bw = 2 + Math.floor(r() * 3);
        const bh = 10 + Math.floor(r() * 5);
        rect(g, bx, sy + 16 - bh, Math.min(bw, 28 - bx), bh, BOOKS[Math.floor(r() * BOOKS.length)]);
        bx += bw;
      }
      hline(g, 3, sy + 16, 26, WOOD[1]);
    }
  }, 0);
}

function librarianDeskSprite(w: number): Sprite {
  return spr(w, 56, w, (g) => {
    box(g, 2, 22, w - 4, 32, WOOD[2], OUT);
    for (let k = 0; k < 3; k++) box(g, 8 + k * 28, 28, 22, 20, WOOD[1], WOOD[4]);
    box(g, 0, 16, w, 8, WOOD[1], OUT);
    hline(g, 1, 17, w - 2, WOOD[0]);
    paintSignPlate(g, w / 2, 38, "CIRCULATION", "#1f2937", "#fde68a");
    box(g, 10, 2, 20, 14, "#2b3a55", OUT);
    rect(g, 12, 4, 16, 9, "#6fb2e8");
    // book stack + stamp
    for (let k = 0; k < 4; k++) rect(g, 60, 12 - k * 3, 16, 3, BOOKS[k]);
    rect(g, 44, 10, 4, 6, WOOD[4]);
    rect(g, 42, 15, 8, 2, RED[1]);
  }, 0);
}

function cardCatalogSprite(w: number): Sprite {
  return spr(w, 54, w, (g) => {
    box(g, 2, 6, w - 4, 46, WOOD[2], OUT);
    hline(g, 3, 7, w - 6, WOOD[0]);
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const dx = 5 + col * 11;
        const dy = 10 + row * 8;
        box(g, dx, dy, 10, 7, WOOD[1], WOOD[4]);
        rect(g, dx + 3, dy + 2, 4, 2, PAPER[1]);
        px(g, dx + 5, dy + 5, GOLD[1]);
      }
    }
  }, 0);
}

function lecternSprite(): Sprite {
  return spr(32, 48, 32, (g) => {
    box(g, 12, 20, 8, 26, WOOD[2], OUT);
    box(g, 8, 42, 16, 5, WOOD[3], OUT);
    for (let k = 0; k < 8; k++) rect(g, 4, 12 + k, 24, 1, k === 0 ? WOOD[0] : WOOD[1]);
    rect(g, 3, 12, 26, 1, OUT);
    rect(g, 6, 8, 20, 6, PAPER[0]);
    vline(g, 16, 8, 6, PAPER[2]);
    for (let l = 9; l < 13; l += 2) {
      hline(g, 8, l, 6, GRAY[1]);
      hline(g, 18, l, 6, GRAY[1]);
    }
    rect(g, 22, 6, 1, 5, RED[2]); // ribbon
  }, 0);
}

function globeSprite(): Sprite {
  return spr(32, 52, 32, (g) => {
    rect(g, 15, 34, 2, 12, WOOD[3]);
    rect(g, 8, 46, 16, 3, WOOD[3]);
    ellipse(g, 16, 22, 12, 12, OUT);
    ellipse(g, 16, 22, 11, 11, "#3f7bb5");
    ellipse(g, 13, 19, 4, 5, "#6aa35a");
    ellipse(g, 20, 25, 3, 4, "#6aa35a");
    ellipse(g, 12, 18, 2, 2, "#8fc7f0");
    ring(g, 16, 22, 13, 13, 1, GOLD[2]);
  }, 0);
}

function quietSignSprite(): Sprite {
  return spr(32, 34, 32, (g) => {
    for (let k = 0; k < 18; k++) {
      px(g, 8 + k * 0.2, 14 + k, WOOD[3]);
      px(g, 24 - k * 0.2, 14 + k, WOOD[3]);
    }
    box(g, 5, 6, 22, 14, PAPER[0], OUT);
    textCentered(g, "QUIET", 16, 10, RED[1]);
  }, 0);
}

function binocularsSprite(): Sprite {
  return spr(32, 54, 32, (g) => {
    rect(g, 14, 24, 4, 26, GRAY[3]);
    box(g, 8, 48, 16, 4, GRAY[3], OUT);
    box(g, 6, 10, 20, 15, "#3f7a5a", OUT);
    ellipse(g, 11, 9, 4, 4, "#2b5a41");
    ellipse(g, 21, 9, 4, 4, "#2b5a41");
    ellipse(g, 11, 9, 2, 2, SKY[2]);
    ellipse(g, 21, 9, 2, 2, SKY[2]);
    rect(g, 13, 16, 6, 3, GOLD[1]);
  }, 0);
}

function toolboxSprite(): Sprite {
  return spr(32, 42, 32, (g) => {
    // plywood leaning behind
    for (let k = 0; k < 30; k++) rect(g, 4 + k * 0.25, 4 + k, 18, 1, k % 7 === 0 ? "#b99a68" : "#d8bd8c");
    // inflatable cow peeking out
    ellipse(g, 24, 16, 6, 5, "#f8f8f8");
    ellipse(g, 26, 15, 2, 2, OUT);
    ellipse(g, 21, 18, 2, 1, OUT);
    ellipse(g, 26, 20, 3, 2, "#f4b3c4");
    // toolbox
    box(g, 2, 26, 24, 12, "#d0352b", OUT);
    rect(g, 3, 27, 22, 3, "#ee5a4f");
    box(g, 9, 22, 10, 5, GRAY[3], OUT);
  }, 0);
}

function ventSprite(): Sprite {
  return spr(32, 34, 32, (g) => {
    box(g, 3, 8, 26, 24, GRAY[2], OUT);
    rect(g, 4, 9, 24, 4, GRAY[0]);
    for (let v = 15; v < 30; v += 3) hline(g, 6, v, 20, GRAY[4]);
  }, 0);
}

/** The Great Dome seen from its own roof, with the May 1994 police-car hack on top. */
function domeSprite(fw: number, fh: number): Sprite {
  const w = fw + 12;
  const h = fh + 24;
  const [c, g] = makeCanvas(w, h);
  const cx = w / 2;
  const R = fw / 2 - 12;
  const drumBottom = h - 6;
  const drumH = 50;
  const drumTop = drumBottom - drumH;
  // --- Drum: cel-shaded cylinder band with pilasters, windows and the 1916 inscription
  for (let x = 0; x < 2 * R; x++) {
    const t = x / (2 * R);
    const v = Math.abs(t - 0.3);
    rect(g, cx - R + x, drumTop, 1, drumH, v < 0.1 ? LIME[0] : v < 0.28 ? LIME[1] : v < 0.5 ? LIME[2] : LIME[3]);
  }
  for (let k = 0; k <= 10; k++) {
    const px2 = Math.round(cx - R + 6 + k * ((2 * R - 12) / 10));
    rect(g, px2 - 2, drumTop + 7, 4, drumH - 14, LIME[3]);
    vline(g, px2 - 2, drumTop + 7, drumH - 14, LIME[0]);
    if (k < 10) {
      const wx = px2 + (2 * R - 12) / 20 - 3;
      box(g, wx, drumTop + 14, 7, 13, "#3e4b68", OUT);
      hline(g, wx + 1, drumTop + 15, 5, "#6f86b0");
    }
  }
  rect(g, cx - R - 3, drumTop, 2 * R + 6, 5, LIME[4]);
  hline(g, cx - R - 3, drumTop, 2 * R + 6, LIME[0]);
  rect(g, cx - R - 3, drumBottom - 6, 2 * R + 6, 6, LIME[3]);
  hline(g, cx - R - 3, drumBottom - 6, 2 * R + 6, LIME[0]);
  hline(g, cx - R - 3, drumBottom - 1, 2 * R + 6, OUT);
  vline(g, cx - R - 3, drumTop, drumH, OUT);
  vline(g, cx + R + 2, drumTop, drumH, OUT);
  textCentered(g, "MCMXVI", cx, drumBottom - 15, LIME[5]);

  // --- Dome: hemisphere shaded from surface normals, quantized to five flat bands
  const base = drumTop + 2;
  const ry = R * 0.86;
  const img = g.getImageData(0, 0, w, h);
  const ramp = [LIME[0], LIME[1], LIME[2], LIME[3], LIME[4]].map((hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ]);
  const lx = -0.55;
  const ly = 0.62;
  const lz = 0.56;
  for (let y = Math.floor(base - ry); y < base; y++) {
    for (let x = Math.floor(cx - R); x < cx + R; x++) {
      const dx = (x + 0.5 - cx) / R;
      const dy = (base - y - 0.5) / ry;
      const rr = dx * dx + dy * dy;
      if (rr > 1 || y < 0) continue;
      const nz = Math.sqrt(1 - rr);
      const I = dx * lx + dy * ly + nz * lz;
      const band = I > 0.82 ? 0 : I > 0.62 ? 1 : I > 0.4 ? 2 : I > 0.18 ? 3 : 4;
      const o = (y * w + x) * 4;
      img.data[o] = ramp[band][0];
      img.data[o + 1] = ramp[band][1];
      img.data[o + 2] = ramp[band][2];
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // Courses of stone (latitude arcs bulging toward the viewer) and the outline
  for (let k = 1; k <= 4; k++) {
    const dy = k / 5;
    const half = R * Math.sqrt(1 - dy * dy);
    for (let x = -half + 1; x < half - 1; x++) {
      const sag = 3 * Math.sqrt(Math.max(0, 1 - (x / half) ** 2));
      px(g, cx + x, base - dy * ry + sag, "rgba(90,78,62,0.45)");
    }
  }
  for (let y = Math.floor(base - ry); y < base; y++) {
    const dy = (base - y - 0.5) / ry;
    if (dy > 1) continue;
    const half = R * Math.sqrt(Math.max(0, 1 - dy * dy));
    px(g, cx - half - 1, y, OUT);
    px(g, cx + half, y, OUT);
  }
  hline(g, cx - 4, base - ry - 1, 8, OUT);
  // Lantern / oculus ring at the apex
  ellipse(g, cx, base - ry + 3, 10, 4, LIME[3]);
  ellipse(g, cx, base - ry + 3, 7, 2, "#262233");
  ring(g, cx, base - ry + 3, 10, 4, 1, OUT);

  // --- The 1994 cruiser, parked just below the apex
  const carX = Math.round(cx + R * 0.12);
  const carY = Math.round(base - ry * 0.86);
  ellipse(g, carX + 24, carY + 24, 26, 4, "rgba(60,48,36,0.35)");
  box(g, carX, carY + 8, 48, 14, "#f6f6f4", OUT);
  box(g, carX + 9, carY, 28, 10, "#f6f6f4", OUT);
  rect(g, carX + 11, carY + 2, 10, 6, "#9cc4ea");
  rect(g, carX + 24, carY + 2, 10, 6, "#9cc4ea");
  px(g, carX + 13, carY + 3, "#dbefff");
  rect(g, carX + 16, carY - 4, 7, 4, "#e53935");
  rect(g, carX + 23, carY - 4, 7, 4, "#1e63d6");
  hline(g, carX + 16, carY - 4, 14, "#ffffff");
  rect(g, carX + 1, carY + 15, 46, 3, "#1f3b6e");
  text3x5(g, "POLICE", carX + 12, carY + 9, "#1f3b6e");
  ellipse(g, carX + 10, carY + 22, 5, 4, OUT);
  ellipse(g, carX + 38, carY + 22, 5, 4, OUT);
  px(g, carX + 10, carY + 21, GRAY[2]);
  px(g, carX + 38, carY + 21, GRAY[2]);
  rect(g, carX + 2, carY + 10, 6, 3, "#f6b8d0"); // box of donuts on the hood
  return { c, dx: Math.round((fw - w) / 2), dy: -h + 4 };
}

type ObjectPainter = (p: InteriorProp, fw: number, fh: number, seed: number) => Sprite;
const OBJECT_PAINTERS: Record<string, ObjectPainter> = {
  column_ionic: (_p, _fw, fh) => columnSprite(false, fh),
  column_barker: (_p, _fw, fh) => columnSprite(true, fh),
  info_desk: () => infoDeskSprite(),
  fire_hose_fountain: () => fireHoseSprite(),
  bench_wood: (_p, fw) => benchSprite(false, fw),
  bench_stone: (_p, fw) => benchSprite(true, fw),
  banner_stand: (p) => bannerStandSprite(p.label ?? "WELCOME"),
  plant_pot: (_p, _fw, _fh, seed) => plantSprite(seed),
  recycling_bins: () => binsSprite(),
  drinking_fountain: () => fountainSprite(),
  lockers: (_p, fw, _fh, seed) => lockersSprite(fw, seed),
  kiosk_screen: () => kioskSprite(),
  bust_pedestal: () => bustSprite(),
  display_case: (_p, fw) => displayCaseSprite(fw),
  food_table: (_p, fw) => foodTableSprite(fw),
  banana_crate: () => bananaCrateSprite(),
  reading_table: (_p, fw) => readingTableSprite(fw),
  bookcase_tall: (_p, _fw, _fh, seed) => bookcaseSprite(seed),
  librarian_desk: (_p, fw) => librarianDeskSprite(fw),
  card_catalog: (_p, fw) => cardCatalogSprite(fw),
  lectern_book: () => lecternSprite(),
  globe_stand: () => globeSprite(),
  sign_quiet: () => quietSignSprite(),
  binoculars: () => binocularsSprite(),
  hack_toolbox: () => toolboxSprite(),
  roof_vent: () => ventSprite(),
  great_dome_roof: (_p, fw, fh) => domeSprite(fw, fh),
};

function objectSprite(p: InteriorProp): Sprite {
  return OBJECT_PAINTERS[p.sprite](p, (p.w ?? 1) * T, (p.h ?? 1) * T, hashString(p.id));
}

// ---------------------------------------------------------------------------------------------
// Bake + animated layers
// ---------------------------------------------------------------------------------------------
const DECALS = new Set(["seal_medallion", "oculus_light"]);

/** Every prop sprite key this pack can draw (content integrity tests check interiors against it). */
export const MIT10_SPRITES: ReadonlySet<string> = new Set([
  ...DECALS,
  ...Object.keys(WALL_PAINTERS),
  ...Object.keys(OBJECT_PAINTERS),
]);

interface Light {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

/** Warm window light falling on the floor below every window on a back wall. */
function paintWindowLight(g: Ctx, geo: Geo, p: InteriorProp): void {
  const { X, W } = footprintPx(geo, p);
  const floorY = geo.top(p.y - 1);
  const sun = p.sprite === "wall_window_mithenge";
  const len = sun ? 3 * T : 2 * T;
  const steps: Array<[number, string]> = sun
    ? [[1, "rgba(255,176,106,0.16)"], [0.6, "rgba(255,190,120,0.14)"]]
    : [[1, "rgba(255,250,225,0.13)"], [0.55, "rgba(255,250,225,0.12)"]];
  for (const [frac, color] of steps) {
    const rows = Math.round(len * frac);
    for (let yy = 0; yy < rows; yy++) {
      // Light falls slightly to the right (sun from the upper left), clipped to floor tiles
      const skew = Math.round(yy * 0.25);
      const x0 = X + 6 + skew;
      const x1 = X + W - 6 + skew;
      const ty = geo.h - 1 - Math.floor((floorY + yy) / T);
      for (let tx = Math.floor(x0 / T); tx <= Math.floor((x1 - 1) / T); tx++) {
        if (!geo.floor(tx, ty)) continue;
        const a = Math.max(x0, tx * T);
        const b = Math.min(x1, (tx + 1) * T);
        if (b > a) rect(g, a, floorY + yy, b - a, 1, color);
      }
    }
  }
}

function contactShadow(g: Ctx, geo: Geo, p: InteriorProp): void {
  const { X, Y, W, H } = footprintPx(geo, p);
  ellipse(g, X + W / 2 + 2, Y + H - 4, W * 0.46, Math.min(7, 3 + H * 0.05), "rgba(35,24,14,0.24)");
}

function bake(def: InteriorDef): BakedZone {
  const geo = geometry(def);
  const W = geo.w * T;
  const H = geo.h * T;
  const [bg, g] = makeCanvas(W, H);
  rect(g, 0, 0, W, H, VOID);
  paintFloors(g, geo);
  const faceTiles = paintWalls(g, geo, geo.kind === "roof" ? 7 : 3);
  if (geo.kind === "roof") paintSkyline(g, geo, faceTiles);
  paintWallShadows(g, geo);
  paintPortals(g, geo, def.portals ?? []);

  const props = def.props ?? [];
  const lights: Light[] = [];
  const clocks: Array<{ x: number; y: number }> = [];
  const lamps: Array<{ x: number; y: number }> = [];
  for (const p of props) {
    if (DECALS.has(p.sprite)) {
      const fp = footprintPx(geo, p);
      if (p.sprite === "seal_medallion") paintSealMedallion(g, fp.X, fp.Y, fp.W, fp.H);
      else {
        paintOculusFloor(g, fp.X, fp.Y, fp.W, fp.H, geo.kind === "library");
        lights.push({ cx: fp.X + fp.W / 2, cy: fp.Y + fp.H / 2, rx: fp.W / 2, ry: fp.H / 2 });
      }
    }
  }
  for (const p of props) {
    if (!(p.sprite in WALL_PAINTERS)) continue;
    paintWallDecor(g, geo, p);
    if (p.sprite.startsWith("wall_window")) paintWindowLight(g, geo, p);
    if (p.sprite === "wall_clock") {
      const fp = footprintPx(geo, p);
      clocks.push({ x: fp.X + 16, y: fp.Y + 14 });
    }
  }

  const objects: ArtObject[] = [];
  for (const p of props) {
    if (!(p.sprite in OBJECT_PAINTERS)) {
      if (!(p.sprite in WALL_PAINTERS) && !DECALS.has(p.sprite)) console.warn(`[mit10] unknown sprite "${p.sprite}" (${def.id}/${p.id})`);
      continue;
    }
    const sp = objectSprite(p);
    const fp = footprintPx(geo, p);
    if (p.blocks !== false && p.sprite !== "great_dome_roof") contactShadow(g, geo, p);
    const bottom = fp.Y + fp.H;
    // Seated characters sort at py + 18 (renderer); lift seat props' baseline so sitters draw in front
    const baseY = p.seats?.length ? bottom - 6 : bottom;
    objects.push({ img: sp.c, x: fp.X + sp.dx, y: bottom + sp.dy, w: sp.c.width, h: sp.c.height, baseY });
    if (p.sprite === "reading_table") {
      lamps.push({ x: fp.X + fp.W / 2 - 10, y: bottom - 38 }, { x: fp.X + fp.W / 2 + 10, y: bottom - 38 });
    }
  }

  const stations = def.stations.map((st) => ({ x: st.x * T + 16, y: geo.top(st.y) + 4, accent: st.accent }));
  const sunAlcove = props.find((p) => p.sprite === "wall_window_mithenge");
  const kind = geo.kind;

  const zone: BakedZone = {
    background: bg,
    objects,
    bgColor: VOID,
    drawUnder(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void {
      // Real-time wall clocks
      if (clocks.length > 0) {
        const d = new Date();
        const hr = ((d.getHours() % 12) + d.getMinutes() / 60) / 12;
        const mn = d.getMinutes() / 60;
        for (const c of clocks) {
          if (c.x < view.minX - 20 || c.x > view.maxX + 20 || c.y < view.minY - 20 || c.y > view.maxY + 20) continue;
          drawHand(ctx, c.x, c.y, hr, 4, OUT);
          drawHand(ctx, c.x, c.y, mn, 6, GRAY[4]);
        }
      }
      if (kind === "roof") drawRoofSky(ctx, now, W, view);
    },
    drawOver(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void {
      for (const l of lights) drawGodRays(ctx, l, now, view);
      if (sunAlcove) drawMithengeGlow(ctx, geo, sunAlcove, now, view);
      for (const lp of lamps) {
        if (lp.x < view.minX - 30 || lp.x > view.maxX + 30) continue;
        ctx.globalAlpha = 0.16 + 0.03 * Math.sin(now * 0.003 + lp.x);
        ctx.fillStyle = "#ffe9a8";
        ctx.fillRect(Math.round(lp.x - 9), Math.round(lp.y + 6), 18, 6);
        ctx.globalAlpha = 1;
      }
      for (const st of stations) drawSparkle(ctx, st.x, st.y, now, st.accent, view);
    },
  };
  return zone;
}

function drawHand(ctx: CanvasRenderingContext2D, cx: number, cy: number, turn: number, len: number, color: string): void {
  const a = turn * Math.PI * 2 - Math.PI / 2;
  ctx.fillStyle = color;
  for (let s = 0; s <= len; s++) ctx.fillRect(Math.round(cx + Math.cos(a) * s), Math.round(cy + Math.sin(a) * s), 1, 1);
}

/** Column of daylight from the oculus with slowly drifting dust motes (1 gradient quad instead of 150+ slices). */
function drawGodRays(ctx: CanvasRenderingContext2D, l: Light, now: number, view: ViewRect): void {
  const top = Math.max(view.minY, l.cy - 260);
  const bot = l.cy + l.ry;
  if (l.cx + l.rx < view.minX || l.cx - l.rx > view.maxX || bot < view.minY || top > view.maxY) return;
  const pulse = 0.5 + 0.5 * Math.sin(now * 0.0009);
  const topHalf = l.rx * 0.55;
  const botHalf = l.rx;
  const grad = ctx.createLinearGradient(0, top, 0, bot);
  grad.addColorStop(0, "rgba(255, 246, 216, 0.035)");
  grad.addColorStop(1, `rgba(255, 246, 216, ${(0.035 + 0.025 * pulse).toFixed(3)})`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(l.cx - topHalf, top);
  ctx.lineTo(l.cx + topHalf, top);
  ctx.lineTo(l.cx + botHalf, bot);
  ctx.lineTo(l.cx - botHalf, bot);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = 0.75;
  ctx.fillStyle = "#fffbe8";
  const span = bot - top;
  for (let i = 0; i < 18; i++) {
    const seed = i * 97.13;
    const ph = ((now * 0.00004 * (1 + (i % 5) * 0.2) + i * 0.137) % 1 + 1) % 1;
    const dx = Math.sin(seed + now * 0.0006) * l.rx * 0.6;
    const y = top + ph * span;
    ctx.fillRect(Math.round(l.cx + dx), Math.round(y), 1, 1);
  }
  ctx.globalAlpha = 1;
}

function drawMithengeGlow(ctx: CanvasRenderingContext2D, geo: Geo, p: InteriorProp, now: number, view: ViewRect): void {
  // Warm sunset light streaming west along the corridor floor (1 gradient rect instead of 120 slices)
  const startX = p.x * T + (p.w ?? 1) * T;
  const endX = startX - 30 * T;
  const y0 = geo.top(8);
  const y1 = geo.top(4) + T;
  if (endX > view.maxX || startX < view.minX) return;
  const pulse = 0.85 + 0.15 * Math.sin(now * 0.0012);
  const grad = ctx.createLinearGradient(startX, 0, endX, 0);
  grad.addColorStop(0, `rgba(255, 179, 107, ${(0.1 * pulse).toFixed(3)})`);
  grad.addColorStop(1, "rgba(255, 179, 107, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(endX, y0 + 10, 30 * T, y1 - y0 - 20);
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, now: number, accent: string, view: ViewRect): void {
  if (x < view.minX - 10 || x > view.maxX + 10 || y < view.minY - 10 || y > view.maxY + 10) return;
  const ph = (now * 0.0025 + x * 0.01) % (Math.PI * 2);
  const s = Math.sin(ph);
  if (s < -0.2) return;
  const bob = Math.round(Math.sin(now * 0.004 + x) * 1.5);
  const r = s > 0.6 ? 3 : 2;
  ctx.fillStyle = accent;
  ctx.fillRect(Math.round(x) - r, Math.round(y) + bob, r * 2 + 1, 1);
  ctx.fillRect(Math.round(x), Math.round(y) + bob - r, 1, r * 2 + 1);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(Math.round(x), Math.round(y) + bob, 1, 1);
}

function drawRoofSky(ctx: CanvasRenderingContext2D, now: number, width: number, view: ViewRect): void {
  // Two slow clouds drifting across the panorama
  if (view.minY > 120) return;
  for (let i = 0; i < 3; i++) {
    const x = ((now * 0.004 * (0.6 + i * 0.25) + i * 400) % (width + 160)) - 80;
    const y = 18 + i * 22;
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = i === 1 ? "#f3c1a6" : "#d9b2c8";
    ctx.fillRect(Math.round(x), y, 46, 4);
    ctx.fillRect(Math.round(x) + 8, y - 3, 26, 3);
    ctx.fillRect(Math.round(x) + 16, y + 4, 22, 2);
  }
  ctx.globalAlpha = 1;
}

export function createArtPack(): ArtPack {
  return { bake };
}
