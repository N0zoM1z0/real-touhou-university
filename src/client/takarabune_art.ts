/**
 * The treasure ship from the side (`takarabune_art.ts`): one picture of her with everybody in it, painted again and again
 * while she leans, fills up and goes under. The parts are drawn once, heading left; only the writing never turns round.
 */
import { hash } from "../shared/field";
import type { SpriteRef } from "./sprites";

type G = CanvasRenderingContext2D;
type Box = (x: number, y: number, w: number, h: number, c: string) => void;

const INK = "#2a1a22";
export const W = 336, H = 226;
/** The middle of her, and the bottom of her keel, in the picture. */
export const CX = W / 2, KEEL = 210;
/** Feet on her deck are this far above the keel. */
export const DECK = 42;
/** Of `HULL`: how long she is, and how high at either end. */
const LONG = 252, HIGH = 86;
/** On top of the cabin, where the captain stands. */
export const BRIDGE = { x: 92, up: 85 } as const;

const parts = new Map<string, HTMLCanvasElement>();

export function part(name: string, w: number, h: number, draw: (box: Box, g: G) => void): HTMLCanvasElement {
  let c = parts.get(name);
  if (c) return c;
  parts.set(name, (c = document.createElement("canvas")));
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw((x, y, bw, bh, col) => {
    g.fillStyle = col;
    g.fillRect(x, y, bw, bh);
  }, g);
  return c;
}

export const refOf = (c: HTMLCanvasElement): SpriteRef => ({ img: c, sx: 0, sy: 0, w: c.width, h: c.height });

/** Pixels from rows of letters. */
function dots(box: Box, x: number, y: number, rows: readonly string[], ink: Readonly<Record<string, string>>, k = 1): void {
  rows.forEach((row, j) => [...row].forEach((ch, i) => ink[ch] && box(x + i * k, y + j * k, k, k, ink[ch]!)));
}

/** Top of her side and bottom of it, in rows of the hull picture. */
const rail = (x: number): number => Math.round(34 - 31 * Math.max(0, (62 - x) / 62) ** 2.1 - 22 * Math.max(0, (x - 186) / 66) ** 1.8);
const keel = (x: number): number => Math.round(HIGH - 3 - 47 * Math.max(0, (74 - x) / 74) ** 2.3 - 40 * Math.max(0, (x - 200) / 52) ** 2.4);

/** Little round windows, from which one can see how high it stands. */
const PORTS = [66, 98, 130, 162, 194] as const, PORT_Y = 57;

const hull = (): HTMLCanvasElement => part("hull", LONG, HIGH, (box) => {
  const wood = ["#c98a4b", "#b87840", "#a96a38", "#985c31", "#874f2b", "#774425"];
  for (let x = 0; x < LONG; x++) {
    const a = rail(x), b = keel(x);
    box(x, a - 1, 1, b - a + 3, INK);
    // A red rail with gold along it
    box(x, a, 1, 2, "#f0634a");
    box(x, a + 2, 1, 4, "#c8322b");
    box(x, a + 6, 1, 2, "#f7c948");
    box(x, a + 8, 1, 1, "#9a6a1c");
    for (let y = a + 9; y < b; y++) {
      const d = y - a - 9, plank = Math.floor(d / 7);
      let c = wood[Math.min(5, plank)]!;
      if (d % 7 === 6) c = "#5d3420";
      else if (d % 7 === 0) c = ["#dfa564", "#cc8d50", "#bb7a43", "#a86a3a", "#955a31", "#834c29"][Math.min(5, plank)]!;
      if ((x + plank * 23) % 46 === 0 && d % 7 !== 0) c = "#5d3420";
      if ((x + plank * 23) % 46 === 2 && d % 7 === 3) c = "#4a2a1c";
      // Below the water, if there were any
      const low = b - y;
      if (low < 15) c = low === 14 ? "#f4ead2" : (Math.floor((x + (low >> 2) * 6) / 6) + (low >> 2)) & 1 ? "#24427c" : "#2f5599";
      if (low < 14 && low % 4 === 0) c = "#6d93cf";
      box(x, y, 1, 1, c);
    }
  }
  for (const x of [8, LONG - 9]) box(x, rail(x) + 1, 2, keel(x) - rail(x) - 1, "#f7c948");
  // Where the chain goes in
  box(27, rail(27) + 14, 7, 7, INK);
  box(28, rail(27) + 15, 5, 5, "#8b93a3");
  box(29, rail(27) + 16, 3, 3, INK);
});

/** On her prow, looking where she is going. */
const dragon = (): HTMLCanvasElement => part("dragon", 34, 38, (box) => dots(box, 1, 1, [
  "...........oo...........oo......",
  "..........oYYo.........oYo......",
  "...........oYYo.......oYYo......",
  "............oYYoooo..oYYo.......",
  "...........ooGGGGGGooYYo.oo.....",
  ".........ooGGGGGGGGGGoo.oRRo....",
  "........oGGGGwwwGGGGGGGooRRRo...",
  ".oooo..oGGGGwwkkwGGGGGGGoRRo....",
  "oGGGGooGGGGGwwkkwGGGgGGGRRRo....",
  "oGkGGGGGGGGGGwwwGGGggGGGoRRRo...",
  "oGGGGGGGGGGGGGGGGGggGGGGRRRo....",
  ".oYYGGGGGGGGGGGGGgGGGGGGoRRRo...",
  "..owowowoGGGGGGGGGGGGGGoRRRo....",
  "...oRRRRRoGGGGGGGGgGGGGoRRo.....",
  "..owowowooGGGGGGgGGGGGGRRRo.....",
  ".oYYYYGGGGGGGGgGGGGGGGGoRRRo....",
  "..oooYYYYYYGGgGGGGGGGGoRRRo.....",
  ".....ooooooYYYGGGgGGGGRRRo......",
  "...........oYYYGgGGGGGoRRRo.....",
  "............oYYYGGGgGGGRRo......",
  "............oYYYGGgGGGGoRRo.....",
  ".............oYYYGGGgGGGRRo.....",
  ".............oYYYGGgGGGGoRRo....",
  "..............oYYYGGGgGGGRRo....",
  "..............oYYYGGgGGGGoRRo...",
  "...............oYYYGGGgGGGRo....",
  "...............oYYYGGgGGGGGo....",
], { o: INK, G: "#3fae6a", g: "#2a8350", Y: "#f7c948", R: "#e2473a", w: "#ffffff", k: "#201020" }));

/** Everything a year can need. Heaped up in the bows. */
const treasure = (): HTMLCanvasElement => part("treasure", 62, 44, (box) => {
  // Gold, first of all
  for (let y = 0; y < 22; y++) {
    const w = 18 + y * 2;
    box(31 - w / 2 - 1, 22 + y, w + 2, 1, INK);
    for (let x = 0; x < w; x++) box(31 - w / 2 + x, 22 + y, 1, 1, hash(x + 40, y) < 0.2 ? "#fff3b8" : hash(x + 40, y) < 0.62 ? "#f7c948" : "#d99a2b");
  }
  // Coral
  for (const [x, y, w, h] of [[46, 6, 3, 22], [41, 10, 6, 3], [41, 5, 3, 7], [49, 13, 5, 3], [52, 8, 3, 7], [44, 17, 3, 3]] as const) {
    box(x - 1, y - 1, w + 2, h + 2, INK);
    box(x, y, w, h, "#f2685c");
    box(x, y, 1, h, "#ffa595");
  }
  // Two bales of rice, and a third on top
  for (const [x, y] of [[1, 27], [20, 29], [10, 16]] as const) {
    box(x, y, 20, 13, INK);
    box(x + 1, y + 1, 18, 11, "#e6c987");
    box(x + 1, y + 1, 18, 3, "#f6e2ae");
    box(x + 1, y + 10, 18, 2, "#c29f58");
    for (const q of [4, 9, 14]) box(x + q, y + 1, 2, 11, "#a9803c");
  }
  // The mallet that has anything in it one can think of
  box(24, 4, 15, 12, INK);
  box(25, 5, 13, 10, "#f7c948");
  box(25, 5, 13, 3, "#fff3b8");
  box(29, 7, 5, 6, "#c8322b");
  box(30, 16, 4, 9, INK);
  box(31, 15, 2, 9, "#c98a4b");
});

/** The palanquin, from before she was a ship. */
const cabin = (): HTMLCanvasElement => part("cabin", 64, 56, (box) => {
  box(9, 18, 46, 38, INK);
  box(10, 19, 44, 37, "#f4ead2");
  for (const x of [10, 24, 37, 51]) box(x, 19, 3, 37, "#c8322b");
  for (const x of [14, 41]) {
    box(x, 26, 9, 18, "#8c5a35");
    box(x + 1, 27, 7, 16, "#ffe9a8");
    box(x + 4, 27, 1, 16, "#8c5a35");
    box(x + 1, 34, 7, 1, "#8c5a35");
  }
  box(28, 24, 8, 32, "#4a2333");
  box(29, 24, 6, 9, "#7e4bb0");
  box(29, 24, 6, 2, "#f7c948");
  // A roof with room for one on it
  for (let y = 0; y < 13; y++) {
    const out = Math.round((y / 12) ** 1.8 * 18);
    box(13 - out, 5 + y, 38 + out * 2, 1, INK);
    if (y > 0 && y < 12) box(14 - out, 5 + y, 36 + out * 2, 1, y < 3 ? "#5d72a8" : (y & 3) === 0 ? "#2c3a68" : "#42558c");
  }
  for (let x = 3; x < 62; x += 6) box(x, 15, 3, 2, "#f7c948");
  box(11, 2, 42, 5, INK);
  box(12, 3, 40, 3, "#f7c948");
  box(12, 3, 40, 1, "#fff3b8");
});

const TAKARA = [
  ".......##.......", ".......##.......", ".##############.", ".##############.", ".##..........##.", ".##..........##.",
  "...##########...", "...##########...", ".......##.......", ".......##.......", "....########....", "....########....",
  ".......##.##....", ".......##..##...", ".##############.", ".##############.",
] as const;
export const SAIL_W = 112, SAIL_H = 86;

/** The character for treasure, on a sail one can read from the lake. */
const sail = (): HTMLCanvasElement => part("sail", SAIL_W, SAIL_H, (box) => {
  box(0, 0, SAIL_W, SAIL_H, INK);
  box(1, 1, SAIL_W - 2, SAIL_H - 2, "#fbf4e2");
  for (let x = 14; x < SAIL_W - 4; x += 14) box(x, 1, 1, SAIL_H - 2, "#e6d8ba");
  box(1, 1, SAIL_W - 2, 6, "#c8322b");
  box(1, SAIL_H - 9, SAIL_W - 2, 8, "#c8322b");
  box(1, 7, SAIL_W - 2, 1, "#f7c948");
  box(1, SAIL_H - 10, SAIL_W - 2, 1, "#f7c948");
  for (let i = 0; i < 4; i++) dots(box, SAIL_W / 2 - 32 + (i & 1), 11 + (i >> 1), TAKARA, { "#": "#7d1a20" }, 4);
  dots(box, SAIL_W / 2 - 32, 10, TAKARA, { "#": "#b3262b" }, 4);
});

export const bream = (): HTMLCanvasElement => part("bream", 21, 14, (box) => dots(box, 0, 0, [
  "......oooooo.........",
  "....ooRRRRRRoo.....oo",
  "...oRRRRrRRRRRo...oRo",
  "..oRRRRRRRrRRRRo.oRRo",
  ".oRwwRRrRRRRRrRRoRRo.",
  "oRRwkRRRRrRRRRRRRRRo.",
  "oRRRRRPRRRRrRRRRRRo..",
  "oPRRRPPPRRRRRRPRRRRo.",
  ".oPPPPPPPPPPPPPPoRRo.",
  "..oPPPPPPPPPPPPo.oRRo",
  "...ooPPPPPPPoo....oRo",
  ".....ooooooo.......oo",
], { o: INK, R: "#e8483c", r: "#ff8a6a", P: "#ffc9b0", w: "#ffffff", k: "#201020" }));

/** The kind of hat by which one can tell that somebody is Ebisu. */
export const eboshi = (): HTMLCanvasElement => part("eboshi", 16, 13, (box) => dots(box, 0, 0, [
  "......oooo......",
  "....ookkkkoo....",
  "...okkpkkkkkoo..",
  "..okkpkkkkkkkko.",
  "..okpkkkkkkkkko.",
  ".okkpkkkkkkkko..",
  ".okkkkkkkkkko...",
  ".okkkkkkkkkko...",
  ".oYYYYYYYYYYo...",
  ".oooooooooooo...",
], { o: INK, k: "#3a3350", p: "#6d6390", Y: "#f7c948" }));

/** The captain's. */
const cap = (): HTMLCanvasElement => part("cap", 18, 9, (box) => {
  box(2, 0, 14, 8, INK);
  box(0, 2, 18, 5, INK);
  box(3, 1, 12, 4, "#ffffff");
  box(1, 3, 16, 2, "#ffffff");
  box(3, 5, 12, 2, "#3557a8");
  box(8, 5, 2, 2, "#f7c948");
});

/** A long handle, a fine copper rim, and that is all. */
export const ladle = (): HTMLCanvasElement => part("ladle", 24, 12, (box) => {
  box(9, 1, 15, 3, INK);
  box(10, 2, 13, 1, "#e0ae6c");
  box(0, 0, 11, 12, INK);
  box(1, 1, 9, 10, "#d58a4a");
  box(1, 1, 9, 2, "#f6b877");
  // One can see right through it
  box(3, 3, 5, 9, "#bfe6ff");
  box(4, 5, 2, 7, "#eafaff");
});

/** A piece of the sky. */
export const blob = (): HTMLCanvasElement => part("blob", 12, 9, (box) => {
  box(2, 0, 7, 9, "#3f8fd0");
  box(0, 2, 12, 6, "#3f8fd0");
  box(1, 3, 10, 4, "#8fd4ff");
  box(3, 1, 5, 7, "#8fd4ff");
  box(3, 2, 6, 3, "#ffffff");
  box(2, 4, 4, 2, "#ffffff");
});

/** A piece of the sail. */
export const chute = (): HTMLCanvasElement => part("chute", 40, 40, (box) => {
  for (let i = 0; i < 20; i++) {
    box(2 + Math.round(i * 0.8), 14 + i, 1, 1, INK);
    box(37 - Math.round(i * 0.8), 14 + i, 1, 1, INK);
  }
  for (let y = 0; y < 15; y++) {
    const w = Math.round(20 * Math.sqrt(1 - ((14 - y) / 15) ** 2));
    box(20 - w, y, w * 2, 1, INK);
    if (y > 0) box(21 - w, y, w * 2 - 2, 1, y > 11 ? "#c8322b" : "#fbf4e2");
    if (y > 0 && y < 12) for (const k of [-0.62, 0, 0.62]) box(Math.round(20 + k * w) - 1, y, 2, 1, k ? "#e6d8ba" : "#c8322b");
  }
  for (const x of [3, 14, 25]) box(x, 14, 9, 1, "#fbf4e2");
});

export const link = (n: number): HTMLCanvasElement => part(`link${n & 1}`, 9, 13, (box) => {
  if (n & 1) {
    box(3, 0, 3, 13, INK);
    box(4, 1, 1, 11, "#aab2c4");
    return;
  }
  box(1, 0, 7, 13, INK);
  box(2, 1, 5, 11, "#8b93a3");
  box(2, 1, 1, 11, "#ccd3e0");
  box(4, 3, 1, 7, INK);
});

export const cloud = (): HTMLCanvasElement => part("cloud", 96, 34, (box) => {
  for (const [x, y, w, h] of [[6, 16, 84, 16], [18, 6, 34, 26], [46, 10, 32, 22], [0, 20, 96, 10]] as const) box(x, y, w, h, "#d8e2f2");
  for (const [x, y, w, h] of [[8, 16, 80, 9], [20, 7, 30, 14], [48, 11, 28, 12], [3, 20, 90, 5]] as const) box(x, y, w, h, "#ffffff");
});

/** What she darkens. Dots, for those who cannot do half a shadow. */
export const shade = (): HTMLCanvasElement => part("shade", 232, 54, (box) => {
  for (let y = 0; y < 54; y++) for (let x = 0; x < 232; x++) {
    const d = ((x - 116) / 116) ** 2 + ((y - 27) / 27) ** 2;
    if (d < 0.72 ? (x + y) % 2 === 0 : d < 1 && x % 2 === 0 && y % 2 === 0) box(x, y, 1, 1, "#1d2340");
  }
});

export interface Soul {
  /** Of the sheet, as `slice` cuts it. */
  who: SpriteRef | null;
  /** Pixels from the middle, towards the stern, and above the deck. */
  x: number;
  up: number;
  rot: number;
  /** Seconds since the last scoop, or -1. */
  scoop: number;
  /** Holding it up. */
  proud: boolean;
}

export interface Scene {
  t: number;
  /** 1 heading left, -1 heading right, and on the way from one to the other. */
  turn: number;
  /** Bows down, in radians. */
  pitch: number;
  /** 0 to 1. */
  sky: number;
  leaks: boolean;
  /** Seconds of going under, or -1. */
  under: number;
  crew: readonly Soul[];
  captain: SpriteRef | null;
  salutes: boolean;
}

/** The line in the air at which the sea begins, in rows of the picture. */
export const SEA = KEEL - 26;

export class Portrait {
  readonly ref: SpriteRef;
  private readonly g: G;

  constructor() {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    this.g = c.getContext("2d")!;
    this.g.imageSmoothingEnabled = false;
    this.ref = { img: c, sx: 0, sy: 0, w: W, h: H, rev: 0 };
  }

  paint(s: Scene): SpriteRef {
    const { g } = this, side = s.turn < 0 ? -1 : 1, wide = Math.max(0.34, Math.abs(s.turn)), down = Math.max(0, s.under);
    g.clearRect(0, 0, W, H);
    g.save();
    if (s.under >= 0) {
      g.beginPath();
      g.rect(0, 0, W, SEA);
      g.clip();
    }
    const dive = Math.min(1, down / 4.6);
    g.translate(CX - side * 26 * dive, KEEL - 40 + dive * dive * 232);
    g.rotate(-side * s.pitch);
    g.translate(0, 40);
    g.scale(side * wide, 1);
    // From here on she heads left, and up is up from the keel
    this.rigging(s, side);
    g.drawImage(cabin(), BRIDGE.x - 32, -DECK - 47);
    this.captain(s, side);
    g.drawImage(treasure(), -LONG / 2 + 18, -DECK - 31);
    if (s.leaks) this.springs(s.t, s.sky);
    const wet: Array<{ c: Soul; x: number }> = [], at = g.getTransform();
    for (const c of s.crew) {
      const x = at.a * c.x + at.c * -(DECK + c.up + 14) + at.e, y = at.b * c.x + at.d * -(DECK + c.up + 14) + at.f;
      if (s.under >= 0 && y > SEA - 4) wet.push({ c, x });
      else this.soul(c, side, s);
    }
    this.flood(s);
    g.drawImage(dragon(), -LONG / 2 - 21, -HIGH - 26);
    g.drawImage(hull(), -LONG / 2, -HIGH + 3);
    this.windows(s);
    g.restore();
    if (s.under >= 0) {
      this.ripples(s.under);
      this.swimmers(wet, s.under);
    }
    this.ref.rev!++;
    return this.ref;
  }

  private rigging(s: Scene, side: number): void {
    const { g } = this, foot = -DECK - 4;
    g.fillStyle = INK;
    g.fillRect(-4, foot - 128, 8, 132);
    g.fillStyle = "#a96a38";
    g.fillRect(-3, foot - 127, 6, 131);
    g.fillStyle = "#dfa564";
    g.fillRect(-2, foot - 127, 1, 131);
    // A streamer, and a gold knob
    for (let i = 0; i < 22; i++) {
      g.fillStyle = i % 8 < 4 ? "#e2473a" : "#f7c948";
      g.fillRect(3 + i * 1.5, foot - 128 + Math.round(Math.sin(s.t * 7 - i * 0.4) * (i / 9)), 2, 5);
    }
    g.fillStyle = "#f7c948";
    g.fillRect(-3, foot - 133, 6, 6);
    const top = foot - 122, img = sail(), full = 6 + Math.sin(s.t * 1.3) * 1.5;
    // Stays, fore and aft
    g.strokeStyle = INK;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, foot - 124);
    g.lineTo(-108, foot - 8);
    g.moveTo(0, foot - 124);
    g.lineTo(BRIDGE.x + 24, foot - 6);
    g.stroke();
    for (let x = 0; x < SAIL_W; x += 4) {
      const u = x / SAIL_W, belly = Math.sin(u * Math.PI) * full + Math.sin(s.t * 3.1 + u * 7) * 1.2;
      // The writing stays the right way round
      const sx = side > 0 ? x : SAIL_W - 4 - x;
      g.save();
      g.translate(-SAIL_W / 2 + x + 2, top + belly * 0.4);
      g.scale(side, 1);
      g.drawImage(img, sx, 0, 4, SAIL_H, -2, 0, 4, Math.round(SAIL_H + belly * 0.5));
      g.restore();
    }
    g.fillStyle = INK;
    g.fillRect(-SAIL_W / 2 - 4, top - 3, SAIL_W + 8, 5);
    g.fillStyle = "#c98a4b";
    g.fillRect(-SAIL_W / 2 - 3, top - 2, SAIL_W + 6, 3);
  }

  private person(ref: SpriteRef | null, x: number, up: number, rot: number, side: number): void {
    if (!ref) return;
    const { g } = this;
    g.save();
    g.translate(x, -up - 16);
    g.scale(side, 1);
    g.rotate(rot);
    const k = Math.min(1, 38 / ref.h) * (ref.h > 40 && ref.h % 32 === 0 ? 32 / 38 : 1), w = ref.h % 32 === 0 ? 32 : ref.w * k, h = ref.h % 32 === 0 ? 32 : ref.h * k;
    g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, -w / 2, 16 - h, w, h);
    g.restore();
  }

  private captain(s: Scene, side: number): void {
    const { g } = this, x = BRIDGE.x, up = BRIDGE.up + (s.leaks && !s.salutes ? Math.abs(Math.sin(s.t * 6)) * 3 : 0);
    this.person(s.captain, x, up, 0, side);
    if (!s.salutes) return;
    // Hand to the cap
    const hx = side * 6;
    g.fillStyle = INK;
    g.fillRect(x + hx - 2, -up - 24, 5, 11);
    g.fillStyle = "#ffffff";
    g.fillRect(x + hx - 1, -up - 20, 3, 6);
    g.fillStyle = "#ffdcc0";
    g.fillRect(x + hx - 1, -up - 23, 3, 3);
  }

  private soul(c: Soul, side: number, s: Scene): void {
    const { g } = this, x = Math.round(c.x), up = DECK + c.up;
    this.person(c.who, x, up, c.rot, side);
    g.save();
    g.translate(x, -up - 16);
    g.scale(side, 1);
    g.rotate(c.rot);
    g.drawImage(eboshi(), -8, -25);
    if (!s.leaks) {
      const lift = c.proud ? -15 - Math.abs(Math.sin(s.t * 9)) * 4 : 2;
      g.drawImage(bream(), -10, Math.round(lift));
    } else {
      const u = c.scoop < 0 ? 1 : Math.min(1, c.scoop / 0.34), a = u < 0.4 ? -0.9 * (u / 0.4) : -0.9 + 1.5 * ((u - 0.4) / 0.6);
      g.save();
      g.translate(5, 4);
      g.rotate(a);
      g.drawImage(ladle(), -20, -6);
      g.restore();
      // In at the top, and out at the bottom
      if (c.scoop >= 0 && c.scoop < 0.6) g.drawImage(blob(), Math.round(-20 + 6 * u), Math.round(-14 + 60 * c.scoop * c.scoop));
    }
    g.restore();
  }

  /** It comes in as a spring does. */
  private springs(t: number, sky: number): void {
    const { g } = this, b = blob();
    [-66, -6, 48].forEach((x, i) => {
      const tall = (20 + i * 5) * Math.min(1, 0.35 + sky * 2);
      for (let k = 0; k < 7; k++) {
        const u = (t * 1.7 + k / 7 + i * 0.3) % 1, w = k & 1 ? 1 : -1;
        g.drawImage(b, Math.round(x + w * u * 13 - 5), Math.round(-DECK - 20 - tall * 4 * u * (1 - u)), 10, 8);
      }
    });
  }

  /** Above the rail, once there is no more room below it. */
  private flood(s: Scene): void {
    const deep = Math.max(0, (s.sky - 0.55) / 0.45) * 27;
    if (deep < 1) return;
    const { g } = this;
    g.save();
    g.globalAlpha *= 0.86;
    for (let x = -96; x < 78; x += 2) {
      const end = Math.min(1, (x + 98) / 12, (80 - x) / 12), y = Math.round(-DECK - 8 - deep * end + Math.sin(s.t * 4 + x * 0.09) * 1.5);
      g.fillStyle = "#7cc8f8";
      g.fillRect(x, y, 2, -DECK + 12 - y);
      g.fillStyle = "#ffffff";
      g.fillRect(x, y, 2, 2);
      g.fillStyle = "#b8e6ff";
      g.fillRect(x, y + 2, 2, 3);
    }
    g.globalAlpha = 1;
    // It has weather
    for (let i = 0; i < 4; i++) {
      const x = -88 + ((i * 47 + s.t * 9) % 150);
      g.drawImage(cloud(), Math.round(x), Math.round(-DECK - 5 - deep * 0.55 + (i % 2) * 5), 24, 8);
    }
    g.restore();
  }

  private windows(s: Scene): void {
    const { g } = this;
    for (const p of PORTS) {
      const x = p - LONG / 2, y = PORT_Y - HIGH + 3, up = Math.max(0, Math.min(1, s.sky / 0.55 - (PORTS.indexOf(p) - 2) * 0.03)) * 12;
      g.fillStyle = INK;
      g.fillRect(x - 8, y - 5, 16, 10);
      g.fillRect(x - 5, y - 8, 10, 16);
      g.fillRect(x - 7, y - 7, 14, 14);
      g.fillStyle = "#f7c948";
      g.fillRect(x - 7, y - 4, 14, 8);
      g.fillRect(x - 4, y - 7, 8, 14);
      g.fillRect(x - 6, y - 6, 12, 12);
      g.fillStyle = "#59351f";
      g.fillRect(x - 5, y - 3, 10, 6);
      g.fillRect(x - 3, y - 5, 6, 10);
      g.fillRect(x - 4, y - 4, 8, 8);
      if (up <= 0) continue;
      for (let r = 0; r < 10; r++) {
        if (10 - r > up) continue;
        const w = [6, 8, 10, 10, 10, 10, 10, 10, 8, 6][r]!, top = 10 - r + 1 > up;
        g.fillStyle = top ? "#ffffff" : r > 6 ? "#5aaeea" : "#8fd4ff";
        g.fillRect(x - w / 2, y - 5 + r, w, 1);
      }
      if (up > 7) {
        g.fillStyle = "#ffffff";
        g.fillRect(x - 3 + Math.round(Math.sin(s.t * 1.5 + p) * 1.5), y, 5, 2);
      }
    }
  }

  /** Up to their chests in nothing at all. */
  private swimmers(wet: ReadonlyArray<{ c: Soul; x: number }>, t: number): void {
    const { g } = this;
    g.save();
    g.beginPath();
    g.rect(0, 0, W, SEA + 5);
    g.clip();
    wet.forEach(({ c, x }, i) => {
      const y = SEA + 5 + 13 + Math.sin(t * 4 + i * 1.9) * 2.5;
      this.person(c.who, Math.round(x), -y, Math.sin(t * 3 + i) * 0.08, 1);
      g.drawImage(eboshi(), Math.round(x) - 8, Math.round(y - 41));
    });
    // She has stayed on board. It has not
    if (t > 4.2) g.drawImage(cap(), Math.round(CX + 34), Math.round(SEA - 5 + Math.sin(t * 5) * 1.5));
    g.restore();
  }

  /** There is a surface up here, it turns out. */
  private ripples(t: number): void {
    const { g } = this, on = Math.min(1, t / 0.5) * Math.min(1, Math.max(0, (6.4 - t) / 0.8));
    if (on <= 0) return;
    g.save();
    for (let i = 0; i < 4; i++) {
      const u = (t * 0.55 + i / 4) % 1, w = 40 + u * 116;
      g.globalAlpha = on * (1 - u) * 0.95;
      g.fillStyle = i & 1 ? "#ffffff" : "#8fd4ff";
      for (let a = 0; a < Math.PI * 2; a += 0.05) g.fillRect(Math.round(CX + Math.cos(a) * w), Math.round(SEA + 4 + Math.sin(a) * w * 0.07), 4, 2);
    }
    g.globalAlpha = on;
    for (let i = 0; i < 16; i++) {
      const u = (t * (0.8 + (i % 3) * 0.3) + hash(i, 3)) % 1, x = Math.round(CX + (hash(i, 7) - 0.5) * 150), y = Math.round(SEA - u * u * 10), r = 2 + (i % 3) + Math.round(u * 2);
      for (let j = -r; j <= r; j++) {
        const k = Math.round(Math.sqrt(r * r - j * j + r * 0.6));
        g.fillStyle = "#ffffff";
        g.fillRect(x - k, y + j, k * 2, 1);
        if (Math.abs(j) === r || k < 2) continue;
        g.fillStyle = "#8fd4ff";
        g.fillRect(x - k + 1, y + j, k * 2 - 2, 1);
      }
      g.fillStyle = "#ffffff";
      if (r > 2) g.fillRect(x - r + 2, y - r + 2, 2, 2);
    }
    g.restore();
  }
}
