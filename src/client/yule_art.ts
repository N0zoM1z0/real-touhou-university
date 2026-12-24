/** Everything there is to see at Christmas (`yule.ts`), drawn here. */
import { Dir } from "../shared/protocol";
import { slice } from "./crowd";
import type { OutingLender } from "./outings";
import type { SpriteRef } from "./sprites";

type Box = (x: number, y: number, w: number, h: number, c: string) => void;

/** Red, with a white rim and a white bobble, `w` wide. The brim is at the foot of the picture. */
const hatOn = (box: Box, x: number, y: number, w: number): void => {
  const h = Math.round(w * 0.6);
  for (let i = 0; i < h; i++) {
    const u = i / h, cut = Math.round((w / 2 - 1) * u);
    const lean = Math.round(u * u * w * 0.3);
    box(x + cut + lean, y + h - i, Math.max(2, w - cut * 2), 1, "#8f1020");
    box(x + cut + lean + 1, y + h - i, Math.max(1, w - cut * 2 - 3), 1, i % 5 === 4 ? "#b01a2c" : "#d62a3c");
  }
  const b = Math.max(3, Math.round(w / 5));
  box(x + Math.round(w * 0.72), y, b, b, "#ffffff");
  box(x + Math.round(w * 0.72), y + b - 1, b, 1, "#c9d3e6");
  box(x - 1, y + h, w + 2, Math.max(3, Math.round(w / 7)), "#ffffff");
  box(x - 1, y + h + Math.max(3, Math.round(w / 7)) - 1, w + 2, 1, "#c9d3e6");
};

export const hat = (l: OutingLender, w: number): SpriteRef => l.art(w + 6, Math.round(w * 0.6) + Math.max(3, Math.round(w / 7)) + 1, (box) => hatOn(box, 2, 0, w));

const BULBS = ["#ff5a5a", "#ffd84a", "#6ae07a", "#6ab8ff", "#ff8ad8"];
/** To hang on a cedar, which is 49 by 84. Two of them, by turns. */
export const lights = (l: OutingLender, phase: number): SpriteRef => l.art(49, 84, (box) => {
  let n = 0;
  for (const [y, x0, x1] of [[9, 18, 31], [18, 13, 36], [28, 8, 42], [39, 14, 45], [50, 5, 40], [58, 3, 24]] as const) {
    for (let x = x0; x <= x1; x += 5, n++) {
      const top = y + Math.round(Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * 3);
      const on = (n + phase) % 2 === 0;
      box(x - 1, top - 1, 4, 4, "#14281e");
      box(x, top, 2, 2, on ? BULBS[n % BULBS.length]! : "#5c5f58");
      if (on) box(x, top, 1, 1, "#ffffff");
    }
  }
  for (const [x, y, w, h] of [[24, 0, 2, 9], [20, 3, 10, 2], [22, 5, 6, 2], [21, 7, 2, 2], [27, 7, 2, 2]] as const) box(x, y, w, h, phase ? "#ffe36a" : "#fff3b0");
});

const WRAP = [["#d62a3c", "#fff1d0"], ["#2f7a4a", "#ffd84a"], ["#4a62c0", "#ffffff"], ["#fff1d0", "#d62a3c"], ["#7a4ab0", "#ffd84a"], ["#e08a2a", "#2f5a4a"]] as const;
export const parcel = (l: OutingLender, i: number): SpriteRef => l.art(22, 22, (box) => {
  const [paper, ribbon] = WRAP[i % WRAP.length]!;
  box(1, 6, 20, 16, "#2a1c20");
  box(2, 7, 18, 14, paper);
  box(2, 18, 18, 3, "rgba(20, 10, 40, 0.25)");
  box(1, 6, 20, 5, "#2a1c20");
  box(2, 7, 18, 3, paper);
  box(9, 7, 4, 14, ribbon);
  box(4, 2, 6, 5, "#2a1c20");
  box(12, 2, 6, 5, "#2a1c20");
  box(5, 3, 4, 3, ribbon);
  box(13, 3, 4, 3, ribbon);
  box(9, 4, 4, 4, ribbon);
  // Marisa's own handwriting
  box(14, 12, 7, 5, "#fbf4e0");
  box(15, 14, 4, 1, "#5a4a5a");
});

/** A doll, a spanner, a book, some medicine, five yen and a teapot. */
export const goods = (l: OutingLender, i: number): SpriteRef => l.art(18, 18, (box) => {
  if (i === 0) {
    box(5, 1, 8, 8, "#e9c65a");
    box(6, 3, 6, 5, "#f8dcc4");
    box(7, 5, 1, 2, "#2c3a7a");
    box(10, 5, 1, 2, "#2c3a7a");
    box(5, 0, 8, 2, "#c8283c");
    box(4, 9, 10, 8, "#2c3a7a");
    box(6, 10, 6, 6, "#fbf4e8");
  } else if (i === 1) {
    for (let k = 0; k < 9; k++) box(3 + k, 13 - k, 4, 3, k % 2 ? "#8a97a6" : "#aab6c4");
    box(10, 1, 3, 5, "#aab6c4");
    box(14, 2, 3, 6, "#aab6c4");
    box(11, 6, 5, 3, "#8a97a6");
    box(1, 13, 5, 4, "#8a97a6");
  } else if (i === 2) {
    box(2, 2, 14, 15, "#3a1c50");
    box(3, 3, 11, 13, "#7a4aa8");
    box(14, 3, 2, 13, "#f4ead0");
    box(6, 6, 5, 5, "#ffd84a");
    box(7, 7, 3, 3, "#7a4aa8");
  } else if (i === 3) {
    box(6, 1, 6, 3, "#c8283c");
    box(4, 4, 10, 13, "#2a3a5a");
    box(5, 5, 8, 11, "#9fd8f4");
    box(5, 8, 8, 5, "#ffffff");
    box(8, 9, 2, 3, "#c8283c");
  } else if (i === 4) {
    box(4, 2, 10, 14, "#8a6414");
    box(2, 4, 14, 10, "#8a6414");
    box(4, 3, 9, 11, "#f0c848");
    box(3, 5, 12, 7, "#f0c848");
    box(7, 7, 4, 4, "#8a6414");
  } else {
    box(4, 5, 10, 11, "#1f4a4a");
    box(5, 6, 8, 9, "#4f9a90");
    box(13, 7, 4, 2, "#1f4a4a");
    box(1, 7, 3, 7, "#1f4a4a");
    box(2, 9, 2, 3, "#4f9a90");
    box(7, 2, 4, 3, "#1f4a4a");
    box(6, 8, 3, 2, "#bfe6dc");
  }
});

/** Genjii, who has had the beard for it all along, Marisa, and what she is giving back. Null until they are both here. */
export function sleigh(l: OutingLender, foot: number): SpriteRef | null {
  const turtle = l.sprite("rides/genjii.png"), marisa = slice(l, "characters/marisa.png", Dir.Right, 1, 0, 26);
  if (!turtle || !marisa) return null;
  const c = document.createElement("canvas");
  c.width = 132;
  c.height = 58;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  const box: Box = (x, y, w, h, col) => {
    g.fillStyle = col;
    g.fillRect(x, y, w, h);
  };
  // The sack, then her, then the sleigh round both of them
  for (const [x, y, w, h] of [[8, 16, 24, 26], [5, 21, 30, 18], [12, 11, 14, 8]] as const) box(x, y, w, h, "#6a4a2a");
  for (const [x, y, w, h] of [[9, 17, 22, 24], [6, 22, 28, 16], [13, 12, 12, 7]] as const) box(x, y, w, h, "#b98a52");
  box(12, 19, 16, 2, "#6a4a2a");
  box(10, 24, 4, 10, "#d2a870");
  g.drawImage(marisa.img, marisa.sx, marisa.sy, marisa.w, marisa.h, 30, 10, 32, 26);
  hatOn(box, 38, 1, 15);
  box(2, 32, 62, 14, "#5c0e1a");
  box(3, 33, 60, 12, "#c0243a");
  box(3, 33, 60, 2, "#ffd84a");
  box(58, 24, 7, 12, "#5c0e1a");
  box(59, 25, 5, 11, "#c0243a");
  for (let x = 10; x < 56; x += 10) box(x, 38, 3, 3, "#ffd84a");
  box(0, 51, 72, 3, "#8a6414");
  box(0, 51, 72, 1, "#ffe08a");
  box(70, 46, 3, 6, "#8a6414");
  box(12, 46, 3, 5, "#8a6414");
  box(50, 46, 3, 5, "#8a6414");
  for (let i = 0; i < 12; i++) box(64 + i, 37 - Math.round(Math.sin((i / 12) * Math.PI) * -2), 1, 1, "#3a2a1a");
  g.drawImage(turtle.img, turtle.sx + foot * 64, turtle.sy + 16, 64, 36, 70, 18 + foot, 64, 36);
  hatOn(box, 114, 18 + foot, 11);
  box(124, 32 + foot, 4, 4, "#ff3a3a");
  box(125, 32 + foot, 1, 1, "#ffffff");
  return { img: c, sx: 0, sy: 0, w: 132, h: 58 };
}

const BALL = 42;
/** A globe on a wooden foot, with whatever is on this screen inside it. */
export class Globe {
  readonly ref: SpriteRef;
  private readonly g: CanvasRenderingContext2D;
  private readonly inside = document.createElement("canvas");
  private readonly round: SpriteRef;
  private readonly shell: SpriteRef;
  private at = 0;

  constructor(l: OutingLender) {
    const c = document.createElement("canvas");
    c.width = 50;
    c.height = 60;
    this.g = c.getContext("2d")!;
    this.g.imageSmoothingEnabled = false;
    this.ref = { img: c, sx: 0, sy: 0, w: 50, h: 60, rev: 0 };
    this.inside.width = this.inside.height = BALL;
    const ring = (r0: number, r1: number, put: (x: number, y: number) => void) => {
      for (let y = 0; y < BALL; y++) for (let x = 0; x < BALL; x++) {
        const d = Math.hypot(x - BALL / 2 + 0.5, y - BALL / 2 + 0.5);
        if (d >= r0 && d < r1) put(x, y);
      }
    };
    this.round = l.art(BALL, BALL, (box) => ring(0, 20, (x, y) => box(x, y, 1, 1, "#000000")));
    this.shell = l.art(50, 60, (box) => {
      ring(19, 21, (x, y) => box(x + 4, y + 2, 1, 1, x + y < BALL ? "#dff2ff" : "#7f9fc4"));
      ring(17.6, 19, (x, y) => { if (x + y > BALL * 1.25) box(x + 4, y + 2, 1, 1, "rgba(190, 220, 255, 0.55)"); });
      for (const [x, y, w, h] of [[13, 10, 3, 6], [15, 8, 4, 3], [12, 18, 2, 3]] as const) box(x, y, w, h, "rgba(255, 255, 255, 0.85)");
      box(9, 42, 32, 6, "#3a2014");
      box(10, 43, 30, 4, "#8a5630");
      box(5, 47, 40, 12, "#3a2014");
      box(6, 48, 38, 10, "#a66a3c");
      box(6, 48, 38, 2, "#cf9258");
      box(15, 50, 20, 6, "#ffd84a");
      box(17, 52, 3, 2, "#7a4a1a");
      box(22, 52, 5, 2, "#7a4a1a");
      box(29, 52, 4, 2, "#7a4a1a");
    });
    this.paint(null, null, 0, 0);
  }

  /** `wild` is how much of the snow is up, 0 to 1. */
  tick(now: number, sky: HTMLCanvasElement | null, wild: number): void {
    if (now - this.at < 110) return;
    this.at = now;
    // Once this frame has been drawn, and before the browser puts it away
    queueMicrotask(() => {
      const deep = document.getElementById("game-3d") as HTMLCanvasElement | null;
      this.paint(deep && deep.offsetWidth > 0 ? deep : (document.getElementById("game") as HTMLCanvasElement | null), sky, now, wild);
    });
  }

  private paint(from: HTMLCanvasElement | null, sky: HTMLCanvasElement | null, now: number, wild: number): void {
    const p = this.inside.getContext("2d")!;
    p.globalCompositeOperation = "source-over";
    p.fillStyle = "#8fb8e0";
    p.fillRect(0, 0, BALL, BALL);
    if (from && from.width > 0) {
      const side = Math.min(from.width, from.height) * 0.8;
      p.imageSmoothingEnabled = true;
      p.drawImage(from, (from.width - side) / 2, (from.height - side) / 2, side, side, 0, 0, BALL, BALL);
      if (sky) {
        const s = Math.min(sky.width, sky.height);
        p.drawImage(sky, (sky.width - s) / 2, 0, s, s, 0, 0, BALL, BALL);
      }
    }
    p.fillStyle = "#ffffff";
    for (let i = 0; i < 9 + wild * 34; i++) {
      const drift = now * (0.006 + (i % 4) * 0.002);
      p.fillRect(Math.round((i * 17 + Math.sin(now / 300 + i) * (2 + wild * 9) + 60) % BALL), Math.round((i * 29 + drift * (1 + wild)) % BALL), 1, 1);
    }
    p.globalCompositeOperation = "destination-in";
    p.drawImage(this.round.img, 0, 0);
    this.g.clearRect(0, 0, 50, 60);
    this.g.drawImage(this.inside, 4, 2);
    this.g.drawImage(this.shell.img, 0, 0);
    this.ref.rev = (this.ref.rev ?? 0) + 1;
  }
}
