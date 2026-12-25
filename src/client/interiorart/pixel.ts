/**
 * Tiny pixel-art toolkit for procedural interior art: crisp integer rects only (no anti-aliasing),
 * scanline ellipses, ordered (Bayer) dithering, ramp shading, a 3x5 pixel font and seeded RNGs.
 */
export type Ctx = CanvasRenderingContext2D;

export function makeCanvas(w: number, h: number): [HTMLCanvasElement, Ctx] {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  return [c, g];
}

export function rect(g: Ctx, x: number, y: number, w: number, h: number, c: string): void {
  if (w <= 0 || h <= 0) return;
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function px(g: Ctx, x: number, y: number, c: string): void {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), 1, 1);
}

export function hline(g: Ctx, x: number, y: number, w: number, c: string): void {
  rect(g, x, y, w, 1, c);
}

export function vline(g: Ctx, x: number, y: number, h: number, c: string): void {
  rect(g, x, y, 1, h, c);
}

/** Filled rectangle with a 1px outline. */
export function box(g: Ctx, x: number, y: number, w: number, h: number, fill: string, outline: string): void {
  rect(g, x, y, w, h, outline);
  rect(g, x + 1, y + 1, w - 2, h - 2, fill);
}

/** Pixel-exact filled ellipse (scanlines, no anti-aliasing). */
export function ellipse(g: Ctx, cx: number, cy: number, rx: number, ry: number, c: string): void {
  g.fillStyle = c;
  const y0 = Math.ceil(cy - ry);
  const y1 = Math.floor(cy + ry);
  for (let y = y0; y <= y1; y++) {
    const t = (y + 0.5 - cy) / ry;
    if (t < -1 || t > 1) continue;
    const half = rx * Math.sqrt(1 - t * t);
    const xa = Math.round(cx - half);
    const xb = Math.round(cx + half);
    if (xb > xa) g.fillRect(xa, y, xb - xa, 1);
  }
}

/** Pixel-exact ellipse ring of the given thickness. */
export function ring(g: Ctx, cx: number, cy: number, rx: number, ry: number, thick: number, c: string): void {
  g.fillStyle = c;
  const y0 = Math.ceil(cy - ry);
  const y1 = Math.floor(cy + ry);
  const irx = Math.max(0, rx - thick);
  const iry = Math.max(0, ry - thick);
  for (let y = y0; y <= y1; y++) {
    const t = (y + 0.5 - cy) / ry;
    if (t < -1 || t > 1) continue;
    const half = rx * Math.sqrt(1 - t * t);
    const ti = iry > 0 ? (y + 0.5 - cy) / iry : 2;
    const inner = ti >= -1 && ti <= 1 ? irx * Math.sqrt(1 - ti * ti) : -1;
    const xa = Math.round(cx - half);
    const xb = Math.round(cx + half);
    if (inner < 0) {
      g.fillRect(xa, y, xb - xa, 1);
    } else {
      const ia = Math.round(cx - inner);
      const ib = Math.round(cx + inner);
      if (ia > xa) g.fillRect(xa, y, ia - xa, 1);
      if (xb > ib) g.fillRect(ib, y, xb - ib, 1);
    }
  }
}

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Ordered-dither threshold in [0, 1) for pixel (x, y). */
export function bayer(x: number, y: number): number {
  return (BAYER4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
}

/** Fill pixels of a rect with `c` where `density(x, y)` exceeds the Bayer threshold. */
export function ditherRect(
  g: Ctx,
  x0: number,
  y0: number,
  w: number,
  h: number,
  c: string,
  density: number | ((x: number, y: number) => number)
): void {
  g.fillStyle = c;
  const fn = typeof density === "number" ? () => density : density;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const gx = x0 + x;
      const gy = y0 + y;
      if (fn(gx, gy) > bayer(gx, gy)) g.fillRect(gx, gy, 1, 1);
    }
  }
}

/** Vertical cylinder shading: ramp[0] = highlight ... ramp[n-1] = core shadow, light from the left. */
export function cylinder(g: Ctx, x: number, y: number, w: number, h: number, ramp: string[]): void {
  for (let i = 0; i < w; i++) {
    const t = (i + 0.5) / w; // 0..1 across
    // highlight near 30% from left, darkest at right edge
    const v = t < 0.3 ? 0.35 - t : (t - 0.3) / 0.7;
    const idx = Math.min(ramp.length - 1, Math.max(0, Math.round(v * (ramp.length - 1) + (t < 0.12 ? 1 : 0))));
    rect(g, x + i, y, 1, h, ramp[idx]);
  }
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Deterministic per-tile/pixel hash in [0, 1). */
export function hash2(x: number, y: number, seed = 0): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const packed = new Map<string, number>();

/** Ground in square dots, two pixels wide unless told: a hundred thousand of them are one picture, not a hundred thousand rectangles. */
export class Dots {
  private readonly img: ImageData;
  private readonly at: Uint32Array;

  constructor(w: number, h: number, private readonly size = 2) {
    this.img = new ImageData(w / size, h / size);
    this.at = new Uint32Array(this.img.data.buffer);
  }

  /** `x` and `y` are whole dots along, in pixels; `color` is #rrggbb. */
  put(x: number, y: number, color: string): void {
    let c = packed.get(color);
    if (c === undefined) {
      const n = parseInt(color.slice(1), 16);
      packed.set(color, (c = (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0));
    }
    this.at[(y / this.size) * this.img.width + x / this.size] = c;
  }

  /** Onto the floor. Where nothing was put, what is there already shows. */
  lay(g: Ctx): void {
    const [c, s] = makeCanvas(this.img.width, this.img.height);
    s.putImageData(this.img, 0, 0);
    g.drawImage(c, 0, 0, c.width, c.height, 0, 0, c.width * this.size, c.height * this.size);
  }
}

// 3x5 pixel font (uppercase, digits, a few symbols): each glyph = 5 rows of 3 bits
const GLYPHS: Record<string, string[]> = {
  A: ["010", "101", "111", "101", "101"], B: ["110", "101", "110", "101", "110"], C: ["011", "100", "100", "100", "011"],
  D: ["110", "101", "101", "101", "110"], E: ["111", "100", "110", "100", "111"], F: ["111", "100", "110", "100", "100"],
  G: ["011", "100", "101", "101", "011"], H: ["101", "101", "111", "101", "101"], I: ["111", "010", "010", "010", "111"],
  J: ["001", "001", "001", "101", "010"], K: ["101", "101", "110", "101", "101"], L: ["100", "100", "100", "100", "111"],
  M: ["101", "111", "111", "101", "101"], N: ["110", "101", "101", "101", "101"], O: ["010", "101", "101", "101", "010"],
  P: ["110", "101", "110", "100", "100"], Q: ["010", "101", "101", "110", "011"], R: ["110", "101", "110", "101", "101"],
  S: ["011", "100", "010", "001", "110"], T: ["111", "010", "010", "010", "010"], U: ["101", "101", "101", "101", "111"],
  V: ["101", "101", "101", "101", "010"], W: ["101", "101", "111", "111", "101"], X: ["101", "101", "010", "101", "101"],
  Y: ["101", "101", "010", "010", "010"], Z: ["111", "001", "010", "100", "111"],
  "0": ["111", "101", "101", "101", "111"], "1": ["010", "110", "010", "010", "111"], "2": ["110", "001", "010", "100", "111"],
  "3": ["110", "001", "010", "001", "110"], "4": ["101", "101", "111", "001", "001"], "5": ["111", "100", "110", "001", "110"],
  "6": ["011", "100", "111", "101", "111"], "7": ["111", "001", "010", "010", "010"], "8": ["111", "101", "111", "101", "111"],
  "9": ["111", "101", "111", "001", "110"], "-": ["000", "000", "111", "000", "000"], ".": ["000", "000", "000", "000", "010"],
  "!": ["010", "010", "010", "000", "010"], "'": ["010", "010", "000", "000", "000"], ":": ["000", "010", "000", "010", "000"],
  "(": ["001", "010", "010", "010", "001"], ")": ["100", "010", "010", "010", "100"], ",": ["000", "000", "000", "010", "100"],
  " ": ["000", "000", "000", "000", "000"],
};

/** Width in pixels of `text` in the 3x5 font (1px letter spacing) at integer `scale`. */
export function textWidth(text: string, scale = 1): number {
  return text.length === 0 ? 0 : (text.length * 4 - 1) * scale;
}

/** Draw `text` (uppercased) in the 3x5 pixel font with its top-left at (x, y). */
export function text3x5(g: Ctx, text: string, x: number, y: number, c: string, scale = 1): void {
  g.fillStyle = c;
  const up = text.toUpperCase();
  let cx = Math.round(x);
  for (const ch of up) {
    const glyph = GLYPHS[ch] ?? GLYPHS[" "];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        if (glyph[row][col] === "1") g.fillRect(cx + col * scale, Math.round(y) + row * scale, scale, scale);
      }
    }
    cx += 4 * scale;
  }
}

/** Draw `text` centered horizontally on `cx`. */
export function textCentered(g: Ctx, text: string, cx: number, y: number, c: string, scale = 1): void {
  text3x5(g, text, Math.round(cx - textWidth(text, scale) / 2), y, c, scale);
}
