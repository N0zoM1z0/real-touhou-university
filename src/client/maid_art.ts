/** Fairy maids (`maid_art.ts`): one uniform, five colours of hair, and wings that nobody has let the laundry near. */
import { Dir } from "../shared/protocol";
import type { SpriteRef } from "./sprites";

export const MAID_W = 26;
export const MAID_H = 28;

/** k outline, c cap, r ribbon, h hair, l light on it, s skin, e eye, b blush, d dress, n its folds, a apron, f apron in shadow. */
const FRONT = [
  "......kkkkkk......",
  "....kkcccccckk....",
  "...kccrccccrcck...",
  "..kccccccccccck...",
  "..khhhhllhhhhhhk..",
  "..khhlhhhhhhhhhk..",
  "..khhhshhhhshhhk..",
  "..khhsssssssshhk..",
  "..khhsesssseshhk..",
  "..khhsesssseshhk..",
  "..khhbssssssbhhk..",
  "...khhssssssshk...",
  "....kkcrrrrckk....",
  "...kddaaaaaaddk...",
  "..kdddaaaaaadddk..",
  "..ksddaaaaaaddsk..",
  "...kddaaaaaaddk...",
  "...kddaaaaaaddk...",
  "..kdddafaafadddk..",
  "..knnnccccccnnnk..",
  "...kkkkkkkkkkkk...",
];
const BACK = [
  ...FRONT.slice(0, 4),
  "..khhhhllhhhhhhk..",
  "..khhlhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "...khhhhhhhhhhk...",
  "....kkhhhhhhkk....",
  "...kdddddddddnk...",
  "..kddddaaaadddnk..",
  "..ksddaaaaaaddsk..",
  "...kdddaaaadddk...",
  "...kddddaaddddk...",
  "..kddddddddddnnk..",
  "..knnnnnnnnnnnnk..",
  "...kkkkkkkkkkkk...",
];
const SIDE = [
  "......kkkkkk......",
  "....kkcccccckk....",
  "...kcrcccccccck...",
  "...kcccccccccck...",
  "...khhhllhhhhhk...",
  "...khhhhhhhhhhhk..",
  "...ksshhhhhhhhhk..",
  "...ksssshhhhhhhk..",
  "...ksesshhhhhhhk..",
  "...ksesshhhhhhhk..",
  "...ksbssshhhhhhk..",
  "....kssssshhhhk...",
  ".....kccrchhkk....",
  "....kaaddddddk....",
  "....kaadddddddk...",
  "....kaasddddddk...",
  "....kaadddddddk...",
  "....kaaddddddk....",
  "...kaaadddddddnk..",
  "...kcccnnnnnnnnk..",
  "....kkkkkkkkkkk...",
];
const HAIR = [["#e8c25a", "#fff0a8"], ["#6aa86a", "#a8d8a0"], ["#d87a9a", "#ffb8cc"], ["#6a7ec8", "#a8b8f0"], ["#8a5a3a", "#c0906a"]] as const;

/** Koakuma has the same cut of dress in black, no cap, a great deal of red hair, and four wings. */
const FIEND: Readonly<Record<string, string>> = { k: "#1a1018", c: "#f4eef0", r: "#c0243a", h: "#c8283c", l: "#f0606a", s: "#fbe0cc", e: "#5a1024", b: "#f2a898", d: "#2a2430", n: "#18141e", a: "#3a3244", f: "#2a2430" };
const KOAKUMA = 10;

const cells = new Map<number, SpriteRef>();

/** Maid `k`, facing that way. `step` 0 is standing, 1 and 2 are either foot. */
export function maid(k: number, dir: Dir, step: number): SpriteRef {
  const key = k * 16 + dir * 4 + step;
  let ref = cells.get(key);
  if (ref) return ref;
  const c = document.createElement("canvas");
  c.width = MAID_W;
  c.height = MAID_H;
  const g = c.getContext("2d")!;
  const [h, l] = HAIR[k % 5]!;
  const fiend = k === KOAKUMA;
  const ink: Readonly<Record<string, string>> = fiend ? FIEND : { k: "#1c1424", c: "#ffffff", r: "#c0243a", h, l, s: "#fbdcc2", e: "#3a2450", b: "#f2a898", d: "#2c3560", n: "#1e2444", a: "#fbf8f4", f: "#cfcbe0" };
  const side = dir === Dir.Left || dir === Dir.Right;
  const box = (x: number, y: number, w: number, bh: number, col: string) => {
    g.fillStyle = col;
    g.fillRect(dir === Dir.Right ? MAID_W - x - w : x, y, w, bh);
  };
  // Wings, a beat behind the feet
  const lift = step === 2 ? 1 : 0;
  const wing = (x: number, y: number, flip: boolean) => {
    if (fiend) {
      for (const [dx, dy, w, bh] of [[0, 1, 2, 4], [1, 3, 2, 6], [3, 5, 2, 6]] as const) box(flip ? x + 5 - dx - w : x + dx, y + dy - lift, w, bh, "#3a1c30");
      return;
    }
    for (const [dx, dy, w, bh, col] of [[0, 0, 5, 9, "#8fb8e0"], [1, 1, 4, 7, "#d8f0ff"], [2, 8, 3, 6, "#8fb8e0"], [2, 9, 2, 4, "#c0e4fa"]] as const) box(flip ? x + 5 - dx - w : x + dx, y + dy - lift, w, bh, col);
  };
  if (side) wing(20, 10, true);
  else {
    wing(0, 10, false);
    wing(21, 10, true);
  }
  const legs = side ? [[10, 3], [step === 1 ? 7 : step === 2 ? 13 : 13, 3]] : [[step === 1 ? -1 : 9, 3], [step === 2 ? -1 : 14, 3]];
  for (const [x, w] of legs) if (x! >= 0) {
    box(x!, 21, w!, 5, "#fbf8f4");
    box(x! - (side ? 1 : 0), 25, w! + (side ? 1 : 0), 2, "#1c1424");
  }
  (side ? SIDE : dir === Dir.Up ? BACK : FRONT).forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      // Where the others have a cap she has more hair
      const c = fiend && y < 4 && (row[x] === "c" || row[x] === "r") ? "h" : row[x]!;
      if (ink[c]) box(x + 4, y + 1, 1, 1, ink[c]!);
    }
  });
  if (fiend) for (const x of side ? [12] : [5, 19]) {
    box(x, 2, 3, 3, "#3a1c30");
    box(x === 5 ? 3 : x + 2, 1, 2, 2, "#3a1c30");
  }
  cells.set(key, (ref = { img: c, sx: 0, sy: 0, w: MAID_W, h: MAID_H }));
  return ref;
}

export const koakuma = (dir: Dir, step: number): SpriteRef => maid(KOAKUMA, dir, step);
