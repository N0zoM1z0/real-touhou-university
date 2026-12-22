/**
 * Hand-painted touches over the 32px tile grid, all applied once while a terrain chunk is baked: packed earth with
 * large soft tones, natural borders where one ground creeps over another, and the forest that hides the campus edge.
 */

const TS = 32;
const SHEET_TILES = 8;
const SHEET = TS * SHEET_TILES;

const fract = (v: number) => v - Math.floor(v);
const noise = (a: number, b: number, k = 0) => fract(Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453);
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Value noise that repeats after `periodX` by `periodY` lattice cells, so the sheet tiles without a seam. */
function softNoise(x: number, y: number, periodX: number, periodY: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const ease = (t: number) => t * t * (3 - 2 * t);
  const u = ease(x - xi), v = ease(y - yi);
  const at = (i: number, j: number) => noise(mod(i, periodX), mod(j, periodY));
  const top = at(xi, yi) * (1 - u) + at(xi + 1, yi) * u;
  const low = at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u;
  return top * (1 - v) + low * v;
}

const EARTH: ReadonlyArray<readonly [number, number, number]> = [[183, 156, 124], [192, 166, 134], [199, 174, 142], [207, 183, 151]];
let earth: HTMLCanvasElement | null = null;

/** Trodden village earth: 8x8 tiles of soft tones, painted once. */
function earthSheet(): HTMLCanvasElement {
  if (earth) return earth;
  const c = document.createElement("canvas");
  c.width = c.height = SHEET;
  const g = c.getContext("2d")!;
  const img = g.createImageData(SHEET, SHEET);
  const px = 2;
  for (let y = 0; y < SHEET; y += px) {
    for (let x = 0; x < SHEET; x += px) {
      const v = softNoise((x / SHEET) * 4, (y / SHEET) * 6, 4, 6) * 0.8 + noise(x, y, 3) * 0.2;
      const [r, gr, b] = EARTH[v < 0.3 ? 0 : v < 0.5 ? 1 : v < 0.7 ? 2 : 3]!;
      for (let j = 0; j < px; j++) {
        for (let i = 0; i < px; i++) {
          const o = ((y + j) * SHEET + x + i) * 4;
          img.data[o] = r; img.data[o + 1] = gr; img.data[o + 2] = b; img.data[o + 3] = 255;
        }
      }
    }
  }
  g.putImageData(img, 0, 0);
  earth = c;
  return c;
}

export function drawEarth(ctx: CanvasRenderingContext2D, dx: number, dy: number, lx: number, py: number): void {
  ctx.drawImage(earthSheet(), mod(lx, SHEET_TILES) * TS, mod(py, SHEET_TILES) * TS, TS, TS, dx, dy, TS, TS);
  const h = noise(lx, py, 11);
  if (h < 0.1) {
    // An old stepping stone, sunk level with the path
    const x = dx + 4 + 2 * Math.floor(noise(lx, py, 12) * 6);
    const y = dy + 6 + 2 * Math.floor(noise(lx, py, 13) * 7);
    const w = 10 + 2 * Math.floor(noise(lx, py, 14) * 4);
    ctx.fillStyle = "#94806a"; ctx.fillRect(x, y + 2, w, 6);
    ctx.fillStyle = "#d6c9b2"; ctx.fillRect(x + 2, y, w - 4, 6); ctx.fillRect(x, y + 2, w, 3);
  } else if (h > 0.95) {
    ctx.fillStyle = "#7f9660";
    ctx.fillRect(dx + 10, dy + 14, 2, 4); ctx.fillRect(dx + 14, dy + 12, 2, 6); ctx.fillRect(dx + 18, dy + 15, 2, 3);
  }
}

/** Ground that grows over its neighbours; a higher rank wins. Paving, bridges and water keep crisp edges. */
const RANK: Readonly<Record<string, number>> = { Q: 1, K: 1, P: 2, D: 3, G: 5, F: 5, Y: 6, X: 7, C: 7 };
const RIM: Readonly<Record<string, string>> = { G: "#4f8a41", F: "#4f8a41", Y: "#4a7a3a", X: "#2b5d54", C: "#376f42" };

const wave = (w: number, side: number) => 2 * Math.round((4 + 2.6 * Math.sin(w * 0.071 + side) + 1.2 * Math.sin(w * 0.19)) / 2);

export type TileAt = (lx: number, ly: number) => string;

/** Let higher-ranked neighbours creep a few pixels into this tile. `index` maps a code to its tileset column. */
export function drawCreep(
  ctx: CanvasRenderingContext2D, tileset: CanvasImageSource, index: (code: string) => number,
  at: TileAt, lx: number, ly: number, py: number, dx: number, dy: number
): void {
  const base = RANK[at(lx, ly)];
  if (base === undefined) return;
  const n = at(lx, ly + 1), s = at(lx, ly - 1), w = at(lx - 1, ly), e = at(lx + 1, ly);
  const over = (c: string) => (RANK[c] ?? 0) > base && !(base === 5 && RANK[c] === 5);
  const strip = (code: string, side: number) => {
    const sx = index(code) * TS;
    const rim = RIM[code];
    const along = (side < 2 ? lx : py) * TS;
    for (let i = 0; i < TS; i += 2) {
      const d = Math.max(0, wave(along + i, side));
      for (const [depth, fill] of [[d + 2, rim], [d, null]] as const) {
        if (depth <= 0 || (fill === undefined)) continue;
        const x = side === 2 ? 0 : side === 3 ? TS - depth : i;
        const y = side === 0 ? 0 : side === 1 ? TS - depth : i;
        const bw = side < 2 ? 2 : depth, bh = side < 2 ? depth : 2;
        if (fill) { ctx.fillStyle = fill; ctx.fillRect(dx + x, dy + y, bw, bh); }
        else if (code === "K") ctx.drawImage(earthSheet(), mod(lx, 8) * TS + x, mod(py, 8) * TS + y, bw, bh, dx + x, dy + y, bw, bh);
        else ctx.drawImage(tileset, sx + x, y, bw, bh, dx + x, dy + y, bw, bh);
      }
    }
  };
  if (over(n)) strip(n, 0);
  if (over(s)) strip(s, 1);
  if (over(w)) strip(w, 2);
  if (over(e)) strip(e, 3);
  // A neighbour touching only at the corner rounds it off
  const corners: ReadonlyArray<readonly [number, number, string, string]> = [[-1, 1, w, n], [1, 1, e, n], [-1, -1, w, s], [1, -1, e, s]];
  for (const [cx, cy, a, b] of corners) {
    const c = at(lx + cx, ly + cy);
    if (!over(c) || over(a) || over(b)) continue;
    const sx = index(c) * TS;
    for (let j = 0; j < 6; j += 2) {
      const len = 6 - j;
      const x = cx < 0 ? 0 : TS - len, y = cy > 0 ? j : TS - 2 - j;
      ctx.drawImage(tileset, sx + x, y, len, 2, dx + x, dy + y, len, 2);
    }
  }
}

const CANOPY = [
  { shade: "#1d3a2f", body: "#315b45", light: "#4a7a55" },
  { shade: "#31564a", body: "#476f5e", light: "#628672" },
] as const;

/** Tiles inside the map edge covered by the hidden forest. */
export const EDGE_TILES = 2;
const MIST_PX = 60;

/**
 * Treetops round the map, thinning into the barrier's mist. `x0`/`y0` is the chunk's top-left tile. Canopies reach
 * across tile borders, so each chunk also paints the trees of its neighbours' first two tiles.
 */
export function drawForestEdge(
  ctx: CanvasRenderingContext2D, x0: number, y0: number, size: number, width: number, height: number, at: TileAt
): void {
  const depth = (x: number, y: number) => Math.min(x, y, width - 1 - x, height - 1 - y);
  if (depth(x0, y0) > 3 && depth(x0 + size - 1, y0 + size - 1) > 3 && depth(x0 + size - 1, y0) > 3 && depth(x0, y0 + size - 1) > 3) return;
  const forest = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < height && at(x, height - 1 - y) === "N";
  ctx.fillStyle = "#274a3a";
  for (let y = y0; y < y0 + size; y++) for (let x = x0; x < x0 + size; x++) if (forest(x, y)) ctx.fillRect((x - x0) * TS, (y - y0) * TS, TS, TS);
  for (let y = y0 - 2; y < y0 + size + 2; y++) {
    for (let x = x0 - 2; x < x0 + size + 2; x++) {
      if (!forest(x, y)) continue;
      const tone = CANOPY[depth(x, y) === 0 ? 1 : 0]!;
      for (let k = 0; k < 2; k++) {
        const r = 13 + Math.floor(noise(x, y, k) * 8);
        const cx = (x - x0) * TS + 2 * Math.floor(noise(x, y, k + 5) * 16);
        const cy = (y - y0) * TS + 2 * Math.floor(noise(x, y, k + 9) * 14);
        for (let j = -r; j <= r; j += 2) {
          const half = 2 * Math.floor(Math.sqrt(r * r - j * j) / 2 + noise(j, x, y) * 1.4);
          ctx.fillStyle = tone.shade; ctx.fillRect(cx - half, cy + j, half * 2, 2);
          if (j < r * 0.45 && half > 4) { ctx.fillStyle = tone.body; ctx.fillRect(cx - half + 3, cy + j, half * 2 - 8, 2); }
          if (j < -r * 0.2 && half > 3) { ctx.fillStyle = tone.light; ctx.fillRect(cx - half + 5, cy + j, half - 3, 2); }
        }
      }
    }
  }
  const px = 4;
  const w = width * TS, h = height * TS;
  for (let y = 0; y < size * TS; y += px) {
    const gy = y0 * TS + y;
    for (let x = 0; x < size * TS; x += px) {
      const gx = x0 * TS + x;
      const near = Math.min(gx, gy, w - gx, h - gy);
      if (near > MIST_PX + 20) continue;
      const m = 1 - (near + 10 * Math.sin(gx * 0.021) + 10 * Math.sin(gy * 0.027 + 1)) / MIST_PX;
      if (m <= 0.05) continue;
      ctx.fillStyle = `rgba(226,235,236,${(Math.round(Math.min(1, m) * 9) / 9 * 0.96).toFixed(2)})`;
      ctx.fillRect(x, y, px, px);
    }
  }
}

/** One treetop clump in greys, for 3D to tint by distance. */
export function treetopSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const lobes = [[20, 40, 16], [45, 42, 15], [32, 24, 19], [24, 52, 12], [42, 54, 11]] as const;
  for (const [cx, cy, r] of lobes) {
    for (let j = -r; j <= r; j += 2) {
      const half = 2 * Math.floor(Math.sqrt(r * r - j * j) / 2 + noise(j, cx, cy) * 1.4);
      g.fillStyle = "#7d8f8c"; g.fillRect(cx - half, cy + j, half * 2, 2);
      if (j < r * 0.5 && half > 4) { g.fillStyle = "#c4cfc6"; g.fillRect(cx - half + 3, cy + j, half * 2 - 7, 2); }
      if (j > -r * 0.8 && j < -r * 0.1 && half > 5) {
        g.fillStyle = "#dfe8da";
        for (let i = 0; i < 3; i++) g.fillRect(cx - half + 5 + 2 * Math.floor(noise(j, i, cx) * half * 0.5), cy + j, 4, 2);
      }
    }
  }
  return c;
}
