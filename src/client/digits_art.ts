/**
 * What eleven years do to somebody, eleven at a time (`shared/digits.ts`). Every look gets a sheet of its own for every age,
 * painted once over the ordinary one, dot by dot, so that both renderers walk it about like any other. And the wheels that
 * count, the tray, and what is left of a beard once it has reached the ground.
 */
import { Dir } from "../shared/protocol";
import type { SpriteRef } from "./sprites";

type Rgb = readonly [number, number, number];
type Box = (x: number, y: number, w: number, h: number, c: string) => void;
export type Art = (w: number, h: number, draw: (box: Box) => void) => SpriteRef;

/** One frame of somebody: thirty-two by thirty-two, and out of bounds is nobody's business. */
class Cell {
  constructor(readonly d: Uint8ClampedArray<ArrayBuffer> = new Uint8ClampedArray(4096)) {}

  has(x: number, y: number): boolean {
    return x >= 0 && y >= 0 && x < 32 && y < 32 && this.d[(y * 32 + x) * 4 + 3]! > 100;
  }

  at(x: number, y: number): Rgb {
    const i = (y * 32 + x) * 4;
    return [this.d[i]!, this.d[i + 1]!, this.d[i + 2]!];
  }

  put(x: number, y: number, c: Rgb): void {
    if (x < 0 || y < 0 || x > 31 || y > 31) return;
    const i = (y * 32 + x) * 4;
    this.d[i] = c[0];
    this.d[i + 1] = c[1];
    this.d[i + 2] = c[2];
    this.d[i + 3] = 255;
  }

  copy(from: Cell, x: number, y: number, tx: number, ty: number): void {
    if (from.has(x, y)) this.put(tx, ty, from.at(x, y));
  }

  /** Rows of letters. `side` -1 turns them round about `x`. */
  rows(x: number, y: number, art: readonly string[], ink: Readonly<Record<string, Rgb>>, side: 1 | -1 = 1): void {
    art.forEach((row, j) => [...row].forEach((c, i) => ink[c] && this.put(x + i * side, y + j, ink[c]!)));
  }
}

const lum = (c: Rgb): number => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const skinny = ([r, g, b]: Rgb): boolean => r > 205 && g > 150 && g < 235 && b > 115 && b < 215 && r - b > 28 && r > g && g > b && g - b < 52;
/** Round the colours in twelve steps, out of the way of the greys. */
const hueOf = ([r, g, b]: Rgb): number => 100 + Math.round((Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b) / Math.PI) * 6);
const spread = (c: Rgb): number => Math.max(...c) - Math.min(...c);

const INK: Rgb = [30, 22, 34];
const SNOW: Rgb = [250, 250, 255], ASH: Rgb = [205, 208, 226], SMOKE: Rgb = [160, 164, 190];

interface Face {
  /** Middle of it, and the last row with any skin in it. */
  x: number;
  chin: number;
  /** How far it sticks out to the left, seen from the left, and to the right, seen from the right. */
  nose: readonly [number, number];
  skin: Rgb;
  hair: Rgb;
}

/** Rows of skin that belong together, below any hat. Null: nobody can find it (Yukari has seen to that). */
function patch(c: Cell): { x0: number; x1: number; y1: number } | null {
  const row = (y: number): number[] => {
    const out: number[] = [];
    for (let x = 6; x < 26; x++) if (c.has(x, y) && skinny(c.at(x, y))) out.push(x);
    return out;
  };
  let best = 0, most = 1;
  for (let y = 9; y < 19; y++) {
    const n = row(y).length;
    if (n > most) [best, most] = [y, n];
  }
  if (!best) return null;
  let y1 = best;
  while (y1 < 18 && row(y1 + 1).length >= 3) y1++;
  const all = row(best);
  return { x0: all[0]!, x1: all.at(-1)!, y1 };
}

function faceOf(front: Cell, left: Cell, right: Cell): Face {
  const f = patch(front), l = patch(left), r = patch(right);
  const x = f ? Math.round((f.x0 + f.x1) / 2) : 15, chin = Math.max(14, f?.y1 ?? 17);
  let sum: Rgb = [0, 0, 0], n = 0;
  const near = new Map<number, { c: Rgb; n: number }>();
  for (let y = chin - 5; y < chin; y++) for (let dx = -8; dx <= 8; dx++) {
    if (!front.has(x + dx, y)) continue;
    const c = front.at(x + dx, y);
    if (skinny(c)) {
      sum = [sum[0] + c[0], sum[1] + c[1], sum[2] + c[2]];
      n++;
    } else if (Math.abs(dx) > 4 && (lum(c) > 26 || (front.has(x + dx - 1, y) && front.has(x + dx + 1, y)))) {
      const key = spread(c) > 40 ? hueOf(c) : lum(c) >> 5 || 1, had = near.get(key) ?? { c, n: 0 };
      near.set(key, { c: mix(had.c, c, 1 / ++had.n), n: had.n });
    }
  }
  const hair = [...near.values()].sort((a, b) => b.n - a.n)[0]?.c ?? [90, 70, 60];
  return { x, chin, nose: [Math.max(8, Math.min(12, l?.x0 ?? 10)), Math.max(19, Math.min(23, r?.x1 ?? 21))], skin: n ? [sum[0] / n, sum[1] / n, sum[2] / n] : [250, 212, 176], hair };
}

/** The same hair, `k` of the way to white. Hats stay what they were, or nobody would know whose they are. */
function greyed(c: Cell, f: Face, k: number, to: number): void {
  const dark = lum(f.hair) < 70, sat = spread(f.hair) / Math.max(30, ...f.hair);
  const like = (q: Rgb, x: number, y: number): boolean => {
    if (skinny(q)) return false;
    // A line round something is black, too, but there is nobody on the far side of it
    if (dark) return lum(q) < 92 && spread(q) < 60 && c.has(x - 1, y) && c.has(x + 1, y) && c.has(x, y - 1);
    if (lum(q) < 24) return false;
    const m = Math.max(...q), n = Math.max(...f.hair), off = Math.abs(q[0] / m - f.hair[0] / n) + Math.abs(q[1] / m - f.hair[1] / n) + Math.abs(q[2] / m - f.hair[2] / n);
    return off < 0.42 && Math.abs(spread(q) / Math.max(30, m) - sat) < 0.4;
  };
  // Some have a frock to match, and that is not going to turn grey
  const last = c.has(f.x, f.chin + 5) && like(c.at(f.x, f.chin + 5), f.x, f.chin + 5) ? f.chin + 1 : to;
  for (let y = 0; y <= last; y++) for (let x = 0; x < 32; x++) {
    if (!c.has(x, y)) continue;
    const q = c.at(x, y);
    if (!like(q, x, y)) continue;
    const v = dark ? 130 + lum(q) * 1.6 : 120 + lum(q) * 0.62;
    c.put(x, y, mix(q, [Math.min(250, v), Math.min(250, v + 2), Math.min(255, v + 12)], k));
  }
}

/** What one is given at sixty, to be a child again in: a red waistcoat, padded. */
function waistcoat(c: Cell, f: Face): void {
  for (let y = f.chin + 2; y < 25; y++) for (let x = f.x - 8; x <= f.x + 8; x++) {
    if (!c.has(x, y)) continue;
    const q = c.at(x, y), v = lum(q);
    if (v < 30 || skinny(q)) continue;
    const k = (y - f.chin) % 4 === 1 ? 0.72 : 1;
    c.put(x, y, [Math.min(255, 150 + v * 0.42) * k, (22 + v * 0.16) * k, (30 + v * 0.18) * k]);
  }
}

/** Bent over a walking stick. `s`: which way it is they are looking, 0 to the front, null to the back. */
function stooped(from: Cell, f: Face, s: -1 | 0 | 1 | null, out: number, down: number): Cell {
  const to = new Cell(), hip = 24;
  const torso = (): void => {
    for (let y = f.chin + 1 + down; y < hip; y++) {
      const u = (hip - y) / (hip - f.chin - 1 - down), src = Math.round(hip - u * (hip - f.chin - 1));
      for (let x = 0; x < 32; x++) from.has(x, src) && to.copy(from, x, src, x + (s ? Math.round(s * out * u * u) : 0), y);
    }
  };
  const legs = (): void => {
    for (let y = hip; y < 32; y++) for (let x = 0; x < 32; x++) to.copy(from, x, y, x, y);
  };
  const head = (): void => {
    for (let y = 0; y <= f.chin + 1; y++) for (let x = 0; x < 32; x++) to.copy(from, x, y, x + (s ? s * out : 0), y + down + (s === 0 ? 1 : 0));
  };
  legs();
  if (s === null) {
    head();
    torso();
    // All one sees from behind is a back
    for (let x = f.x - 6; x <= f.x + 6; x++) if (to.has(x, f.chin + 1 + down)) to.put(x, f.chin + down + 1, mix(to.at(x, f.chin + down + 1), INK, 0.5));
  } else {
    torso();
    head();
  }
  return to;
}

const WOOD: Readonly<Record<string, Rgb>> = { k: [52, 30, 20], b: [150, 92, 48], l: [206, 148, 84] };

function stick(c: Cell, x: number, y: number, side: 1 | -1): void {
  c.rows(x, y, [".kkk.", "kblbk", "kbkbk", "kbk.k"], WOOD, side);
  for (let j = y + 4; j < 32; j++) c.rows(x, j, [j === 31 ? "kkk" : j % 5 === 0 ? "kbk" : "klk"], WOOD, side);
}

/** A moustache one could hang a coat on, `x` being the middle of it. */
function moustache(c: Cell, x: number, y: number, s: -1 | 0 | 1, hair: Rgb, light: Rgb): void {
  const ink = { m: hair, h: light };
  if (s === 0) c.rows(x - 5, y - 2, ["m.........m", "mm..mmm..mm", ".mhhmmmhhm.", "..mmm.mmm.."], ink);
  else c.rows(x + s * 3, y - 2, ["m.......", "mm..mm..", ".mhhmmm.", "..mmmm.."], ink, s === 1 ? -1 : 1);
}

function brows(c: Cell, x: number, y: number, s: -1 | 0 | 1, col: Rgb): void {
  if (s === 0) c.rows(x - 5, y, ["mm.......mm", ".mmm...mmm."], { m: col });
  else c.rows(x + s, y, ["..mm", "mmm."], { m: col }, s === 1 ? -1 : 1);
}

/** From under the moustache down to row `to`. */
function beard(c: Cell, x: number, y: number, to: number, s: -1 | 0 | 1, wide: number): void {
  for (let j = y; j <= to; j++) {
    const u = (j - y) / Math.max(1, to - y), half = Math.max(1, Math.round(wide * (1 - u * u * 0.75)));
    const mid = x + (s === 0 ? Math.round(Math.sin(u * 5) * u * 1.2) : 0);
    for (let i = -half; i <= half; i++) {
      const edge = Math.abs(i) === half || j === to;
      if (edge && j > y) c.put(mid + i, j, SMOKE);
      else c.put(mid + i, j, (i * 2 + j + 40) % 5 === 0 ? ASH : SNOW);
    }
  }
}

/** How old one looks, as the first of the two digits: 3 for thirty-one, 9 for ninety-seven. */
function older(from: Cell, f: Face, s: -1 | 0 | 1 | null, age: number, step: number): Cell {
  const src = new Cell(from.d.slice()), tall = f.chin + 1;
  if (age >= 5) greyed(src, f, age === 5 ? 0.45 : age === 6 ? 0.75 : 1, age >= 7 && lum(f.hair) > 70 ? 31 : tall);
  if (age === 6) waistcoat(src, f);
  // Not so far that their hat falls off the picture
  let room = 9;
  if (s) for (let y = 0; y <= f.chin; y++) for (let x = 0; x < 32; x++) if (src.has(x, y)) room = Math.min(room, s < 0 ? x : 31 - x);
  const out = Math.min(room, [0, 0, 0, 0, 0, 3, 4, 5, 6, 6][age]!), down = [0, 0, 0, 0, 0, 2, 3, 4, 5, 6][age]!;
  const c = age >= 5 ? stooped(src, f, s, out, down) : src;
  const low = age >= 5 ? down + (s === 0 ? 1 : 0) : 0, chin = f.chin + low, x = s ? (s < 0 ? f.nose[0] : f.nose[1]) + s * out : f.x;
  const hair: Rgb = age < 5 ? [44, 28, 32] : age === 5 ? [128, 130, 150] : SNOW;
  if (age === 3) {
    // The office party was on the twenty-eighth. Some of them have not been home
    const y = f.chin - 6;
    for (let i = 0; i < 32; i++) if (c.has(i, y)) for (const j of [0, 1]) c.put(i, y + j, (i + j * 2) % 5 < 2 ? [240, 196, 70] : [206, 38, 58]);
    const t = s === null ? f.x - 1 : s === 0 ? f.x + 6 : f.x - s * 5;
    c.rows(t, y - 1, ["krrk", "krrk", "kryk", "kyrk", "krrk", "krrk", ".kk."], { k: INK, r: [206, 38, 58], y: [240, 196, 70] });
  }
  if (s !== null) {
    if (age >= 7) brows(c, x, chin - 6, s, age === 7 ? ASH : SNOW);
    if (age === 7) beard(c, s ? x - s * 2 : x, chin, chin + 6, s, 3);
    if (age >= 8) beard(c, s ? x - s : x, chin, age === 8 ? 30 : 31, s, 4);
    if (age >= 4) moustache(c, x, chin, s, hair, age < 5 ? [104, 70, 62] : age === 5 ? [190, 192, 208] : ASH);
  }
  if (age >= 6) {
    const nudge = step === 0 ? 1 : step === 2 ? -1 : 0;
    if (s === null) stick(c, f.x + 9, 17, 1);
    else if (s === 0) stick(c, f.x + 9 + (nudge > 0 ? 1 : 0), 17, 1);
    else stick(c, Math.max(4, Math.min(27, x + s * 4 + s * nudge)), 18, s === 1 ? -1 : 1);
  }
  return c;
}

/** Eight, and only just. All of it is new except the hat. */
function newborn(from: Cell, f: Face, s: -1 | 0 | 1 | null, step: number, loud: boolean): Cell {
  const c = new Cell(), cloth: Rgb = pastel(from, f), shade = mix(cloth, INK, 0.28), diaper: Rgb = [246, 246, 252], fold: Rgb = [196, 202, 222];
  const ink: Record<string, Rgb> = { k: INK, s: f.skin, t: mix(f.skin, [190, 110, 90], 0.35), c: cloth, d: shade, w: diaper, f: fold, y: [255, 206, 74], b: [92, 168, 232], h: f.hair };
  const kick = step === 0 ? 1 : step === 2 ? -1 : 0;
  const lid = Math.max(8, f.chin - 4), hop = loud ? 1 + (step === 1 ? 0 : 1) : 0;
  /** Whatever they have on their head, in the size it used to be the right one for. */
  const hat = (dx: number, floor: number): void => {
    for (let y = 0; y < lid; y++) for (let x = 0; x < 32; x++) c.copy(from, x, y, x + dx, floor - lid + y - hop);
  };
  const face = (mid: number, y: number, look: number): void => {
    for (let j = -1; j < 10; j++) for (let i = -8; i <= 8; i++) {
      const r = (i / 7.4) ** 2 + ((j - 4) / 5.6) ** 2;
      if (r < 1) c.put(mid + i, y + j, r > 0.78 ? INK : f.skin);
    }
    // Tufts of what will be hair
    for (const e of [-1, 1]) if (look !== e) c.rows(mid + e * 6, y - 1, ["hh", "hh", "h."], { h: f.hair }, e === 1 ? 1 : -1);
    const px = mid + look * 2;
    if (loud) c.rows(px - 5, y + 2, ["kk.......kk", ".kk.kkk.kk.", "kk.krrrk.kk", "..krrrrrk..", "..krppprk..", "...kkkkk..."], { k: INK, r: [150, 26, 44], p: [244, 130, 130] });
    else {
      c.rows(px - 4, y + 1, ["kk.....kk", ".kkk.kkk.", ".kk...kk.", ".kk...kk."], { k: INK });
      c.rows(px - 2, y + 5, [".www.", "wyyyw", ".www."], { w: ink.b!, y: ink.y! });
    }
    for (const e of [-1, 1]) if (look !== -e) c.rows(px + e * 5, y + 4, ["p", "p"], { p: [246, 150, 140] });
  };
  if (s === 0) {
    // Hands first
    c.rows(f.x - 7, 22, [".kkkkkkkkkkkkk.", "kcccccccccccccd", "kccccccccccccdk", "kccccccccccccdk", ".kccccccccccdk.", "..kkkkkkkkkkk.."], ink);
    for (const e of [-1, 1] as const) c.rows(f.x + e * (kick === e ? 5 : 6), 25 - (kick === e ? 3 : 0), ["kkk.", "kcck", "kcck", "kssk", "kssk", ".kk."], ink, e);
    face(f.x, 17, 0);
    hat(0, 19);
  } else if (s === null) {
    hat(0, 17);
    c.rows(f.x - 7, 15, ["....kkkkkkk....", "..kkcccccccdkk.", ".kccccccccccddk", ".kwwwwwwwwwwffk", "kwwwwwwwwwwwwfk", "kwwwwwwfwwwwwfk", "kwwwwwwfwwwwwfk", ".kwwwwwfwwwwfk.", "..kkwwwfwwwkk..", "....kkkkkkk...."], ink);
    for (const e of [-1, 1] as const) c.rows(f.x + e * 3, 25 - (kick === e ? 3 : 0), ["kkkk", "kssk", "ksstk", "kssk", ".kk."], ink, e);
  } else {
    const at = s < 0 ? 0 : 31, flip = s < 0 ? 1 : -1, x = (n: number): number => at + n * flip;
    // From the back of them to the front: a leg, what there is of a body, an arm
    c.rows(x(22 + kick * 3), 25, ["kkkkkk..", "kssssskk", "kstttssk", ".kkkkkk."], ink, flip);
    c.rows(x(12), 18, ["......kkkkkkkkk...", "...kkkccccwwwwwkk.", "..kccccccwwwwwwwfk", ".kcccccccwwwwwwwfk", "kccccccccwwwwwwffk", "kcccccccdwwwwwwffk", ".kddddddddfffffkk.", "..kkkkkkkkkkkkk..."], ink, flip);
    // One hand forward, and the other one back
    for (const h of [kick * 4, -kick * 4]) c.rows(x(12 - h), 24, ["kkkk", "kcck", "kcck", "kcdk", "kssk", "kssk", ".kk."], ink, flip);
    face(x(11), 16 + Math.abs(kick), s);
    hat(x(11) - (s < 0 ? 14 : 17), 18 + Math.abs(kick));
  }
  return c;
}

/** What they had on, washed too hot. */
function pastel(from: Cell, f: Face): Rgb {
  let best: Rgb = [150, 170, 220], most = -1;
  for (let y = f.chin + 2; y < 25; y++) for (let x = f.x - 5; x <= f.x + 5; x++) {
    if (!from.has(x, y)) continue;
    const c = from.at(x, y);
    if (!skinny(c) && spread(c) > most) [best, most] = [c, spread(c)];
  }
  return mix(best, SNOW, 0.38);
}

/** `age` is the first digit, 0 being a baby. `loud`: with its mouth open. */
export function agedSheet(ref: SpriteRef, age: number, loud = false): HTMLCanvasElement {
  const read = document.createElement("canvas");
  read.width = 96;
  read.height = 128;
  const g = read.getContext("2d", { willReadFrequently: true })!;
  g.imageSmoothingEnabled = false;
  g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, 96, 128);
  const cell = (row: number, col: number): Cell => new Cell(g.getImageData(col * 32, row * 32, 32, 32).data);
  const face = faceOf(cell(0, 1), cell(1, 1), cell(2, 1));
  const out = document.createElement("canvas");
  out.width = 96;
  out.height = 128;
  const to = out.getContext("2d")!;
  for (const [dir, s] of [[Dir.Down, 0], [Dir.Left, -1], [Dir.Right, 1], [Dir.Up, null]] as const) for (let col = 0; col < 3; col++) {
    const from = cell(dir, col), done = age === 0 ? newborn(cell(dir, 1), face, s, col, loud) : older(from, face, s, age, col);
    to.putImageData(new ImageData(done.d, 32, 32), col * 32, dir * 32);
  }
  return out;
}

// ── The wheels ──

/** Six across. */
const FIGURES: readonly string[] = [
  ".####.##..####..####..####..##.####.", "..##...###....##....##....##..######", ".####.##..##...##...##...##...######", ".####.##..##...##.....####..##.####.", "...##...###..####.##.##.######...##.",
  "########....#####.....####..##.####.", ".####.##....#####.##..####..##.####.", "######....##...##...##...##....##...", ".####.##..##.####.##..####..##.####.", ".####.##..##.#####....####..##.####.",
];
const PLATE = 9, HIGH = 12;
const wheels = new Map<number, SpriteRef>();

/** Figure `n`, `eighths` of the way round to the next one. The housing is not part of it. */
export function wheel(art: Art, n: number, eighths: number, hot: boolean): SpriteRef {
  const key = n * 16 + eighths + (hot ? 160 : 0);
  let ref = wheels.get(key);
  if (!ref) wheels.set(key, (ref = art(PLATE, HIGH, (box) => {
    box(0, 0, PLATE, HIGH, hot ? "#b3202e" : "#f6eed8");
    const turn = Math.round((eighths / 8) * HIGH);
    for (const [fig, off] of [[n, -turn], [(n + 1) % 10, HIGH - turn]] as const) {
      const rows = FIGURES[fig]!;
      for (let i = 0; i < rows.length; i++) {
        const x = 1 + (i % 6), y = 3 + Math.floor(i / 6) + off;
        if (rows[i] === "#" && y >= 0 && y < HIGH) box(x, y, 1, 1, hot ? "#fff4d6" : "#2a2130");
      }
      if (off > 0) box(0, off, PLATE, 1, hot ? "#7c1220" : "#c4b48e");
    }
    // It is round, after all
    box(0, 0, PLATE, 1, hot ? "#7c1220" : "#b8a67e");
    box(0, HIGH - 1, PLATE, 1, hot ? "#7c1220" : "#b8a67e");
  })));
  return ref;
}

export const HOUSING_W = 25, HOUSING_H = 18;
export const WHEEL_DX = PLATE / 2 + 0.5;

/** Room for two of them. */
export const housing = (art: Art): SpriteRef => art(HOUSING_W, HOUSING_H, (box) => {
  box(1, 0, HOUSING_W - 2, HOUSING_H, "#1d1622");
  box(0, 1, HOUSING_W, HOUSING_H - 2, "#1d1622");
  box(1, 1, HOUSING_W - 2, HOUSING_H - 2, "#a8783a");
  box(1, 1, HOUSING_W - 2, 1, "#e6bd6a");
  box(2, 2, HOUSING_W - 4, HOUSING_H - 4, "#1d1622");
});

/** The one there was no room for. */
export const carry = (art: Art): SpriteRef => art(11, 14, (box) => {
  box(1, 0, 9, 14, "#1d1622");
  box(0, 1, 11, 12, "#1d1622");
  box(1, 1, 9, 12, "#f6eed8");
  [..."..##...###....##....##....##..######"].forEach((c, i) => c === "#" && box(2 + (i % 6), 4 + Math.floor(i / 6), 1, 1, "#b3202e"));
  box(1, 12, 9, 1, "#b8a67e");
});

// ── On the table, and in the hand ──

function lump(box: Box, x: number, y: number, w: number, h: number): void {
  box(x + 2, y, w - 4, h, "#3a2f40");
  box(x + 1, y + 1, w - 2, h - 2, "#3a2f40");
  box(x, y + 2, w, h - 3, "#3a2f40");
  box(x + 2, y + 1, w - 4, h - 2, "#fbf8f0");
  box(x + 1, y + 2, w - 2, h - 4, "#fbf8f0");
  box(x + 2, y + h - 3, w - 4, 2, "#d8d0dc");
  box(x + 3, y + 1, Math.max(1, w - 8), 1, "#ffffff");
}

/** One, two or three, one on top of the other. */
export const mochi = (art: Art, n: number): SpriteRef => art(14, 6 + n * 5, (box) => {
  for (let i = 0; i < n; i++) lump(box, i, (n - 1 - i) * 5 + 1, 14 - i * 2, 8);
});

/** The tray, on its stand, with a year for everybody and a bitter orange on top. */
export const tray = (art: Art): SpriteRef => art(48, 50, (box) => {
  // A stand of plain wood, with the hole that nobody can explain
  box(9, 33, 30, 17, "#3a2418");
  box(10, 34, 28, 15, "#d9ae72");
  box(10, 34, 28, 2, "#b88750");
  box(10, 46, 28, 3, "#b88750");
  for (const [x, y, w, h] of [[21, 37, 6, 9], [20, 38, 8, 7], [19, 40, 10, 4]] as const) box(x, y, w, h, "#3a2418");
  box(2, 28, 44, 6, "#3a2418");
  box(3, 29, 42, 4, "#e9c488");
  box(3, 32, 42, 1, "#b88750");
  // Paper with folds in it, over the edge
  for (const x of [8, 32]) {
    box(x, 27, 8, 9, "#3a2f40");
    box(x + 1, 27, 6, 5, "#ffffff");
    box(x + 2, 32, 4, 3, "#e8e4f0");
  }
  for (const [x, y] of [[4, 21], [15, 22], [25, 22], [34, 21], [10, 15], [20, 15], [29, 15]] as const) lump(box, x, y, 11, 8);
  lump(box, 13, 7, 22, 10);
  box(20, 1, 9, 8, "#7a3410");
  box(19, 2, 11, 6, "#7a3410");
  box(20, 2, 9, 6, "#f08a24");
  box(21, 2, 4, 2, "#ffc266");
  box(24, 0, 2, 2, "#3c6a34");
  box(26, 0, 4, 2, "#5aa04c");
});

/** A drum the size of a biscuit on a stick, with a bead on a string to either side. `way`: which way it is being twirled. */
export const rattle = (art: Art, way: 0 | 1): SpriteRef => art(17, 24, (box) => {
  box(7, 12, 3, 12, "#3a2418");
  box(8, 12, 1, 11, "#d9ae72");
  box(4, 2, 9, 11, "#3a2418");
  box(3, 3, 11, 9, "#3a2418");
  box(4, 3, 9, 9, "#c8283c");
  box(5, 4, 7, 7, "#fbf4e2");
  box(7, 5, 3, 5, "#c8283c");
  box(6, 6, 5, 3, "#c8283c");
  const up = way ? 2 : 9;
  for (const [x, y] of [[0, up], [14, 11 - up + 1]] as const) {
    box(x, y, 3, 3, "#3a2418");
    box(x + 1, y, 1, 2, "#ffc266");
  }
});

/** So much of a beard, seen from above, as lies between two steps. `n`: how far from the chin, from 0 to 11. */
export const strand = (art: Art, n: number): SpriteRef => {
  const h = Math.max(3, 11 - Math.floor(n * 0.75));
  return art(14, h, (box) => {
    box(0, 0, 14, h, "#8f93b4");
    box(0, 1, 14, h - 2, "#fafaff");
    for (let y = 2; y < h - 1; y += 3) box((n * 5 + y) % 6, y, 8, 1, "#c6cade");
  });
};

export const tip = (art: Art): SpriteRef => art(9, 5, (box) => {
  box(0, 0, 6, 5, "#8f93b4");
  box(6, 1, 2, 3, "#8f93b4");
  box(8, 2, 1, 1, "#8f93b4");
  box(0, 1, 5, 3, "#fafaff");
  box(5, 2, 2, 1, "#fafaff");
});

export const tear = (art: Art): SpriteRef => art(5, 5, (box) => {
  box(1, 0, 3, 5, "#3a7fc4");
  box(0, 1, 5, 3, "#3a7fc4");
  box(1, 1, 3, 3, "#a4dcff");
  box(1, 1, 1, 1, "#ffffff");
});
