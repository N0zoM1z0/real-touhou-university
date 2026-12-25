/** What Cirno's sled is made of (`sled_art.ts`): planks, ice, snow, and a jizo who has opinions. */
import { text3x5, textCentered, textWidth } from "./interiorart/pixel";
import type { SpriteRef } from "./sprites";

type Box = (x: number, y: number, w: number, h: number, c: string) => void;

const pics = new Map<string, SpriteRef>();

function pic(name: string, w: number, h: number, draw: (box: Box, g: CanvasRenderingContext2D) => void): SpriteRef {
  let ref = pics.get(name);
  if (ref) return ref;
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = w;
  c.height = h;
  draw((x, y, bw, bh, col) => {
    g.fillStyle = col;
    g.fillRect(x, y, bw, bh);
  }, g);
  pics.set(name, (ref = { img: c, sx: 0, sy: 0, w, h }));
  return ref;
}

const INK = "#33211a";
const FROST = "#2b6f9c";

/** One seat of it from the front, 18 wide without its outline, so that they join. `n`: its number, 0 for none. */
export function seat(n: number, end = 0): SpriteRef {
  return pic(`seat${n}:${end}`, 20, 17, (box, g) => {
    // The plank one sits on, its front edge, and the runner under it
    box(0, 0, 20, 1, INK);
    box(0, 1, 20, 2, "#d79a5c");
    box(3 + ((n * 5) % 9), 1, 6, 1, "#ebb87a");
    box(0, 3, 20, 7, "#a9683a");
    box(0, 3, 20, 1, "#c98549");
    box(0, 9, 20, 1, "#7b4727");
    box(0, 10, 20, 1, INK);
    box(18, 2, 1, 8, "#7b4727");
    box(4, 11, 2, 3, "#8fd8f4");
    box(14, 11, 2, 3, "#8fd8f4");
    box(0, 13, 20, 1, "#eafcff");
    box(0, 14, 20, 2, "#9fe3fa");
    box(0, 16, 20, 1, FROST);
    if (end) {
      const x = end < 0 ? 0 : 19;
      box(x, 0, 1, 11, INK);
      box(x, 13, 1, 4, FROST);
    }
    if (n > 0) {
      box(6, 4, 7, 5, "#f3e3c0");
      text3x5(g, String(n), 8, 4, "#8a2f28");
    }
  });
}

/** The same, coming towards one or going away: no joints to be seen, only the end of a plank. */
export function bench(): SpriteRef {
  return pic("bench", 26, 17, (box) => {
    box(1, 0, 24, 11, INK);
    box(2, 1, 22, 3, "#d79a5c");
    box(4, 1, 9, 1, "#ebb87a");
    box(2, 4, 22, 6, "#a9683a");
    box(2, 9, 22, 1, "#7b4727");
    for (const x of [2, 20]) {
      box(x, 11, 4, 5, "#9fe3fa");
      box(x, 11, 1, 5, "#eafcff");
      box(x, 16, 4, 1, FROST);
    }
  });
}

/** One plank more than there was, nailed on in a hurry, with nothing under it. */
export function ledge(): SpriteRef {
  return pic("ledge", 24, 8, (box) => {
    box(0, 0, 24, 8, INK);
    box(1, 1, 22, 2, "#f1d29a");
    box(1, 3, 22, 4, "#cfa566");
    box(9, 5, 11, 1, "#b0854b");
    for (const [x, y] of [[2, 4], [5, 5]] as const) box(x, y, 2, 1, "#5d6872");
  });
}

/** The runners curl up in front. */
export function nose(west: boolean): SpriteRef {
  return pic(`nose:${west}`, 17, 25, (put) => {
    const box: Box = (x, y, w, h, c) => put(west ? 17 - x - w : x, y, w, h, c);
    const line = [[0, 22], [3, 22], [6, 21], [8, 20], [10, 18], [11, 15], [11, 12], [10, 9], [8, 7], [6, 7], [5, 9], [6, 11]] as const;
    for (const [x, y] of line) box(x, y - 1, 5, 5, FROST);
    for (const [x, y] of line) box(x + 1, y, 3, 3, "#9fe3fa");
    for (const [x, y] of line) box(x + 1, y, 1, 1, "#f2fdff");
  });
}

export type Mood = "calm" | "tight" | "cross";

/** He is made of stone, and even so. 22 by 33, the board not included. */
export function jizo(mood: Mood): SpriteRef {
  return pic(`jizo:${mood}`, 22, 33, (box) => {
    const dark = "#3d434b", mid = "#9aa3ab", lit = "#c6ced4", low = "#77818a";
    // Head
    box(6, 0, 10, 1, dark);
    box(4, 1, 14, 1, dark);
    box(3, 2, 16, 12, dark);
    box(5, 14, 12, 1, dark);
    box(6, 1, 10, 1, lit);
    box(4, 2, 14, 11, mid);
    box(5, 2, 9, 4, lit);
    box(6, 13, 10, 1, low);
    box(16, 5, 2, 7, low);
    if (mood === "calm") {
      for (const x of [6, 12]) {
        box(x, 7, 4, 1, dark);
        box(x, 6, 1, 1, dark);
        box(x + 3, 6, 1, 1, dark);
      }
      box(9, 10, 4, 1, "#5c656d");
    } else if (mood === "tight") {
      for (const x of [5, 12]) {
        box(x, 4, 5, 6, dark);
        box(x + 1, 5, 3, 4, "#ffffff");
        box(x + 2, 6, 1, 2, dark);
      }
      box(9, 11, 4, 2, dark);
      box(10, 11, 2, 1, "#ffffff");
    } else {
      box(5, 4, 3, 1, dark);
      box(7, 5, 3, 1, dark);
      box(12, 5, 3, 1, dark);
      box(14, 4, 3, 1, dark);
      box(6, 7, 4, 1, dark);
      box(12, 7, 4, 1, dark);
      box(8, 11, 6, 1, dark);
      box(7, 12, 1, 1, dark);
      box(14, 12, 1, 1, dark);
    }
    // Moss on one ear
    box(3, 8, 2, 3, "#7fa05a");
    // Robe, bib, hands
    box(2, 17, 18, 15, dark);
    box(3, 16, 16, 15, dark);
    box(4, 16, 14, 14, mid);
    box(4, 16, 3, 14, lit);
    box(15, 18, 3, 12, low);
    box(1, 29, 20, 4, dark);
    box(2, 30, 18, 2, "#b4bcc3");
    box(5, 14, 12, 7, "#7d1f22");
    box(6, 14, 10, 6, "#d8413f");
    box(6, 14, 10, 1, "#f07a6a");
    box(9, 24, 4, 4, lit);
    box(9, 23, 4, 1, dark);
  });
}

/** The board that says HOME, with the string it hangs by. */
export function board(): SpriteRef {
  return pic("board", 23, 17, (box, g) => {
    for (let i = 0; i < 7; i++) {
      box(5 + i, 7 - i, 1, 1, "#6b4428");
      box(17 - i, 7 - i, 1, 1, "#6b4428");
    }
    box(0, 7, 23, 10, INK);
    box(1, 8, 21, 8, "#f6e6bd");
    box(1, 15, 21, 1, "#d2b57c");
    text3x5(g, "HOME", 4, 9, "#a8231f");
  });
}

/** In Cirno's hand, on a post. */
export function sign(lines: readonly string[], post = 20): SpriteRef {
  const w = Math.max(...lines.map((s) => textWidth(s))) + 9, h = lines.length * 7 + 6;
  return pic(`sign:${lines.join("/")}:${post}`, w, h + post, (box, g) => {
    const mid = Math.floor(w / 2);
    box(mid - 2, h - 2, 5, post + 2, INK);
    box(mid - 1, h - 2, 3, post + 1, "#8a5a34");
    box(0, 1, w, h - 2, INK);
    box(1, 0, w - 2, h, INK);
    box(1, 1, w - 2, h - 2, "#e9f6fb");
    box(1, h - 3, w - 2, 2, "#b5dcec");
    lines.forEach((s, i) => textCentered(g, s, mid + 0.5, 3 + i * 7, i === lines.length - 1 && lines.length > 1 ? "#2f7fb5" : "#23405c"));
    // It has icicles
    for (const [x, d] of [[4, 4], [9, 2], [w - 7, 5], [w - 12, 3]] as const) {
      box(x, h, 2, d, "#c8f1ff");
      box(x, h + d, 1, 1, "#8fd8f4");
    }
  });
}

/** The small one, and the one that has had some care taken over it. */
export function snowman(size: number): SpriteRef {
  const ink = "#5b7f9d";
  if (size === 1) return pic("snow1", 18, 27, (box) => {
    round(box, 9, 7, 6, ink, "#f7fcff", "#cfe4f0");
    round(box, 9, 18, 9, ink, "#f7fcff", "#cfe4f0");
    for (const x of [6, 10]) box(x, 5, 2, 2, "#26313c");
    box(8, 8, 5, 1, "#ef8a35");
    box(8, 15, 2, 2, "#26313c");
    box(8, 20, 2, 2, "#26313c");
  });
  return pic("snow2", 34, 35, (box) => {
    round(box, 17, 10, 9, ink, "#f7fcff", "#cfe4f0");
    round(box, 17, 24, 16, ink, "#f7fcff", "#cfe4f0", 11);
    // Wings, of icicle: it is a portrait
    for (const [x, y] of [[1, 8], [0, 13], [2, 18]] as const) for (const side of [0, 1]) {
      const a = side ? 33 - x - 5 : x;
      box(a, y, 6, 3, FROST);
      box(a + 1, y + 1, 4, 1, "#c8f1ff");
    }
    for (const x of [13, 19]) box(x, 8, 2, 3, "#26313c");
    box(16, 11, 6, 2, "#ef8a35");
    box(9, 1, 16, 2, "#2d74b8");
    box(12, 0, 10, 2, "#2d74b8");
    for (const [x, y] of [[13, 14], [15, 15], [17, 15], [19, 14]] as const) box(x, y, 2, 1, "#26313c");
    box(8, 18, 18, 3, "#c63b3b");
    box(20, 19, 4, 8, "#c63b3b");
    box(20, 25, 4, 1, "#f3a0a0");
  });
}

function round(box: Box, cx: number, cy: number, r: number, ink: string, lit: string, low: string, ry = r): void {
  for (let y = -ry; y <= ry; y++) {
    const half = Math.round(Math.sqrt(Math.max(0, 1 - (y / (ry + 0.4)) ** 2)) * r);
    if (half < 1) continue;
    box(cx - half, cy + y, half * 2, 1, ink);
    if (half > 1 && Math.abs(y) < ry) {
      box(cx - half + 1, cy + y, half * 2 - 2, 1, y > ry * 0.45 ? low : lit);
      if (y <= ry * 0.45) box(cx + half - 3, cy + y, 2, 1, low);
    }
  }
}

/** What they are made from. */
export function heap(): SpriteRef {
  return pic("heap", 40, 22, (box) => {
    round(box, 20, 14, 19, "#5b7f9d", "#f7fcff", "#d3e6f1", 7);
    round(box, 15, 9, 9, "#5b7f9d", "#f7fcff", "#e3f0f7", 7);
    round(box, 26, 12, 8, "#f7fcff", "#ffffff", "#e3f0f7", 5);
    box(6, 13, 26, 6, "#eef7fb");
    box(3, 20, 34, 2, "#b5d3e4");
    // Two carrots, waiting
    box(28, 15, 6, 2, "#ef8a35");
    box(30, 18, 5, 2, "#ef8a35");
    box(34, 14, 2, 2, "#5f9a45");
  });
}

/** Lying on the ground, the long way along x. `i`: they are not all alike. */
export function ice(i: number): SpriteRef {
  return pic(`ice${i % 4}`, 22, 30, (box) => {
    const jag = (x: number, k: number) => [0, 1, 0, 2, 1, 0, 1, 2][(x + i * 3 + k) % 8]!;
    for (let x = 0; x < 22; x++) {
      const a = jag(x >> 1, 0), b = 30 - jag(x >> 1, 3);
      box(x, a, 1, b - a, "#6fc6ea");
      box(x, a + 1, 1, b - a - 2, "#bdeefb");
      box(x, a + 4, 1, b - a - 8, "#dcf8ff");
    }
    // Where the runners have been
    box(0, 9, 22, 1, "#8bd4ef");
    box(0, 20, 22, 1, "#8bd4ef");
    box(3 + i * 4, 13, 7, 1, "#ffffff");
    box(9 - (i % 3) * 3, 16, 5, 1, "#ffffff");
    box(12 - i, 5, 6, 1, "#ffffff");
  });
}

/** What it lies on when it lies there. */
export function apron(): SpriteRef {
  return pic("apron", 214, 34, (box) => {
    for (let x = 0; x < 214; x++) {
      const end = Math.min(x, 213 - x), cut = end < 14 ? Math.round((14 - end) ** 2 / 15) : 0;
      const a = cut + [0, 1, 1, 0, 2, 1, 0][(x >> 2) % 7]!, b = 34 - cut - [1, 0, 2, 1, 0, 1][(x >> 2) % 6]!;
      if (b - a < 4) continue;
      box(x, a, 1, b - a, "#5fb8df");
      box(x, a + 1, 1, b - a - 2, "#a9e4f7");
      box(x, a + 3, 1, b - a - 7, "#d2f4fd");
    }
    for (const [x, y, w] of [[18, 9, 16], [52, 24, 22], [70, 12, 9], [104, 20, 26], [126, 8, 14], [160, 22, 18], [178, 11, 12]] as const) box(x, y, w, 1, "#ffffff");
    for (const [x, y] of [[40, 14], [41, 15], [42, 17], [44, 18], [140, 15], [141, 13], [143, 12]] as const) box(x, y, 1, 1, "#6fc6ea");
  });
}

export const spark = (): SpriteRef => pic("spark", 7, 7, (box) => {
  box(3, 0, 1, 7, "#ffffff");
  box(0, 3, 7, 1, "#ffffff");
  box(2, 2, 3, 3, "#c8f1ff");
  box(3, 3, 1, 1, "#ffffff");
});

export const flake = (): SpriteRef => pic("flake", 6, 6, (box) => {
  box(1, 0, 4, 6, "#d5e9f3");
  box(0, 1, 6, 4, "#f7fcff");
});

export const feather = (): SpriteRef => pic("feather", 5, 9, (box) => {
  box(1, 0, 3, 7, "#5a3a4c");
  box(2, 1, 1, 7, "#e6b8c6");
  box(2, 7, 1, 2, "#5a3a4c");
});

/** Here, please. */
export const arrow = (): SpriteRef => pic("arrow", 11, 9, (box) => {
  for (let y = 0; y < 6; y++) box(y, y + 2, 11 - y * 2, 1, "#ffffff");
  box(3, 0, 5, 3, "#ffffff");
  for (let y = 0; y < 5; y++) box(y + 1, y + 2, Math.max(1, 9 - y * 2), 1, "#e2463f");
  box(4, 1, 3, 2, "#e2463f");
});

/** It folds up. She has it with her wherever she goes. */
export const grill = (): SpriteRef => pic("grill", 26, 22, (box) => {
  box(3, 13, 2, 9, INK);
  box(21, 13, 2, 9, INK);
  box(1, 7, 24, 8, INK);
  box(2, 8, 22, 6, "#5d6872");
  box(2, 8, 22, 1, "#8b98a3");
  for (const x of [4, 9, 14, 19]) box(x, 11, 3, 2, "#ff8a3a");
  for (const x of [5, 11, 17]) {
    box(x, 1, 4, 7, "#4a2416");
    box(x + 1, 2, 2, 5, "#c06a30");
    box(x + 1, 0, 1, 1, "#e4cd96");
    box(x + 1, 8, 1, 3, "#e4cd96");
  }
});
