/** A daruma of any size, turned any way, painted on a round thing one dot at a time; and the sash it wears (`shared/daruma.ts`). */
import type { SpriteRef } from "./sprites";

export const enum Mood {
  Watching = 0,
  /** One brow down. It has seen something. */
  Doubt = 1,
  Furious = 2,
  /** Eyes shut, and air coming out. */
  Sighing = 3,
}

type Rgb = readonly [number, number, number];
const RED: readonly Rgb[] = [[112, 14, 34], [166, 22, 40], [208, 34, 44], [236, 74, 62]];
const SKIN: readonly Rgb[] = [[202, 158, 124], [234, 196, 156], [250, 224, 190], [255, 238, 214]];
const INK: Rgb = [30, 18, 30], WHITE: Rgb = [255, 255, 255], GOLD: Rgb = [246, 190, 62], LIP: Rgb = [178, 44, 48];
/** Turns to either side, and looks up, straight and down. */
const YAWS = 3;
const TURN = 0.36;

const dolls = new Map<string, SpriteRef>();

/** What is painted at (x, y) of its front, both from -1 to 1 and y upwards. `dot` is the size of one dot. */
function paint(x: number, y: number, dot: number, lit: number, look: number, side: number, mood: Mood, eyes: 1 | 2): Rgb {
  const thin = Math.max(0.055, dot * 0.72), face = (x / 0.64) ** 2 + ((y - 0.2) / 0.46) ** 2;
  if (face > 1) {
    if (face < 1.16 + dot) return RED[Math.max(0, lit - 2)]!;
    // Gold on the belly, in strokes that nobody can read
    const curl = Math.abs(x) - 0.2 - 0.16 * Math.sin((y + 0.36) * 7);
    if (y < -0.36 && y > -0.86 && (Math.abs(curl) < thin * 0.8 || Math.abs(Math.abs(x) - 0.52 - y * 0.2) < thin * 0.7)) return GOLD;
    return RED[lit]!;
  }
  const s = x < 0 ? -1 : 1, ax = Math.abs(x), ex = ax - 0.27, ey = y - 0.2, r = Math.max(0.19, dot * 1.9), small = dot > 0.075;
  const cross = mood === Mood.Furious ? 0.6 : mood === Mood.Doubt && s === 1 ? 0.45 : mood === Mood.Sighing ? -0.45 : -0.08;
  const brow = 0.45 + (ax - 0.28) * cross;
  if (ax > 0.07 && ax < 0.52 && y > brow - Math.max(0.05, dot * 0.55) && y < brow + Math.max(0.08, dot * 0.75)) return INK;
  const eye = Math.hypot(ex, ey * 1.05);
  if (mood === Mood.Sighing) {
    if (Math.abs(ex) < r && Math.abs(ey + 0.05 - ex * ex * 2) < thin) return INK;
  } else if (eye < r) {
    // On a small one there is no room for a rim
    if (!small && eye > r - thin * 1.05) return INK;
    const px = x - s * 0.27 - side * 0.055, py = ey - look * 0.055;
    // The other one is painted in when it has come true
    return (s === -1 || eyes === 2) && Math.hypot(px, py) < Math.max(0.082, dot * 0.95) ? INK : WHITE;
  }
  if (small) return ax < 0.12 && Math.abs(y + 0.14) < thin ? LIP : SKIN[lit]!;
  // The moustache goes up like a crane, or down
  const lift = mood === Mood.Furious ? -0.25 : 0.35;
  if (ax > 0.05 && ax < 0.46 && Math.abs(y + 0.06 - (ax - 0.1) * lift) < thin) return INK;
  if (ax < (mood === Mood.Sighing ? 0.09 : 0.16) && Math.abs(y + 0.16) < (mood === Mood.Sighing ? 0.08 : thin * 0.9)) return LIP;
  return SKIN[lit]!;
}

/** `yaw` from -3 (looking left) to 3, `look` from -1 (down) to 1. */
export function daruma(px: number, yaw: number, look: number, mood: Mood, eyes: 1 | 2): SpriteRef {
  const turn = Math.max(-YAWS, Math.min(YAWS, Math.round(yaw))), key = `${px}|${turn}|${look}|${mood}|${eyes}`;
  let ref = dolls.get(key);
  if (ref) return ref;
  if (dolls.size > 260) dolls.clear();
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d")!;
  canvas.width = canvas.height = px;
  const img = g.createImageData(px, px), dot = 2 / px, cos = Math.cos(turn * TURN), sin = Math.sin(turn * TURN), wide = (y: number) => Math.sqrt(Math.max(0, 1 - y * y)) * (0.93 - 0.07 * y);
  const inside = (i: number, j: number): boolean => {
    const x = (i + 0.5) * dot - 1, y = 1 - (j + 0.5) * dot;
    return y > -0.97 && Math.abs(x) <= wide(y);
  };
  for (let j = 0; j < px; j++) for (let i = 0; i < px; i++) {
    if (!inside(i, j)) continue;
    const edge = !inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1);
    const x = (i + 0.5) * dot - 1, y = 1 - (j + 0.5) * dot, z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
    const light = -x * 0.42 + y * 0.52 + z * 0.74, lit = light > 0.9 ? 3 : light > 0.42 ? 2 : light > 0.02 ? 1 : 0;
    const fx = x * cos - z * sin, fz = x * sin + z * cos;
    const c = edge ? INK : fz > 0 ? paint(fx, y, dot, lit, look, Math.sign(turn), mood, eyes) : RED[lit]!;
    img.data.set([c[0], c[1], c[2], 255], (j * px + i) * 4);
  }
  g.putImageData(img, 0, 0);
  dolls.set(key, (ref = { img: canvas, sx: 0, sy: 0, w: px, h: px }));
  return ref;
}

const K = 2;
const sashes = new Map<string, SpriteRef>();

/** White cloth with a red end to it, and on it what is no more. `whose` goes above, smaller. */
export function sash(text: string, whose: string | null, torn: boolean): SpriteRef {
  const key = `${text}|${whose}|${torn}`;
  let ref = sashes.get(key);
  if (ref) return ref;
  if (sashes.size > 40) sashes.clear();
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d")!, font = "700 11px system-ui, sans-serif", small = "bold 9px ui-monospace, monospace";
  g.font = font;
  const w = Math.ceil(Math.max(g.measureText(text).width, whose ? whose.length * 5.6 : 0)) + 26, h = whose ? 28 : 18;
  canvas.width = w * K;
  canvas.height = h * K;
  g.scale(K, K);
  g.fillStyle = "#2a1c28";
  g.fillRect(0, 1, w, h - 2);
  g.fillRect(1, 0, w - 2, h);
  g.fillStyle = "#fdf8ea";
  g.fillRect(1, 1, w - 2, h - 2);
  g.fillStyle = "#c8202c";
  for (const x of [1, w - 7]) g.fillRect(x, 1, 6, h - 2);
  g.fillStyle = "#d8cdb4";
  g.fillRect(7, h - 3, w - 14, 2);
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (whose) {
    g.font = small;
    g.fillStyle = "#8a6a58";
    g.fillText(whose, w / 2, 8);
  }
  g.font = font;
  g.fillStyle = "#2a1c28";
  g.fillText(text, w / 2, h - 9);
  if (torn) {
    const half = g.measureText(text).width / 2;
    g.fillStyle = "#c8202c";
    for (let x = -half - 2; x < half + 2; x += 1) g.fillRect(w / 2 + x, h - 9 + Math.round(Math.sin(x * 0.35)), 1.4, 1.6);
  }
  sashes.set(key, (ref = { img: canvas, sx: 0, sy: 0, w: canvas.width, h: canvas.height }));
  return ref;
}

export const sashSize = (ref: SpriteRef): { w: number; h: number } => ({ w: (ref.w / K) * 0.78, h: (ref.h / K) * 0.78 });

type Box = (x: number, y: number, w: number, h: number, c: string) => void;
type Art = (w: number, h: number, draw: (box: Box) => void) => SpriteRef;

/** Two shelves in red cloth, without anything on them. */
export const stall = (art: Art): SpriteRef => art(92, 44, (box) => {
  for (const [y, x, w] of [[0, 10, 72], [18, 2, 88]] as const) {
    box(x, y, w, 26, "#2a1420");
    box(x + 1, y + 1, w - 2, 24, "#a81c2c");
    box(x + 1, y + 1, w - 2, 4, "#e04a44");
    box(x + 1, y + 5, w - 2, 1, "#7a1022");
    for (let i = x + 6; i < x + w - 4; i += 9) box(i, y + 7, 2, 17, "#8a1424");
    box(x + 1, y + 23, w - 2, 1, "#f2b83c");
  }
});

export const star = (art: Art): SpriteRef => art(7, 7, (box) => {
  box(3, 0, 1, 7, "#8a5a10");
  box(0, 3, 7, 1, "#8a5a10");
  box(2, 1, 3, 5, "#ffd84a");
  box(1, 2, 5, 3, "#ffd84a");
  box(3, 3, 1, 1, "#ffffff");
});

/** It has a brush in it, and there is ink on the brush. */
export const brush = (art: Art): SpriteRef => art(6, 22, (box) => {
  box(1, 0, 4, 15, "#3a2418");
  box(2, 1, 2, 13, "#d9a860");
  box(0, 14, 6, 5, "#1a141c");
  box(1, 19, 4, 2, "#1a141c");
  box(2, 21, 2, 1, "#1a141c");
});
