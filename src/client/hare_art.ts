/** Earth rabbits (`hare_art.ts`): two heads high, three colours of hair, and one expression between the nine of them. */
import { Dir } from "../shared/protocol";
import type { SpriteRef } from "./sprites";

export const HARE_W = 18;
export const HARE_H = 26;

/** k outline, w fur, p inside of the ear, h hair, l light on it, s skin, e eye, b blush, f frock, d its folds, c collar. */
const FRONT = [
  "...kk........kk...",
  "..kwwk......kwwk..",
  "..kwpk......kpwk..",
  "..kwpwk....kwpwk..",
  "...kwpk....kpwk...",
  "...kwwwk..kwwwk...",
  "....kwwkkkkwwk....",
  "...kkhhhhhhhhkk...",
  "..khhllhhhhhhhhk..",
  "..khlhhhhhhhhhhk..",
  "..khhhshhhhshhhk..",
  "..khhsssssssshhk..",
  "..khhsesssseshhk..",
  "..khhsesssseshhk..",
  "..khhbssssssbhhk..",
  "...khhssssssshk...",
  "....kkcccccckk....",
  "...kfffccccfffk...",
  "..kfffffffffffdk..",
  "..ksfffffffffdsk..",
  "...kffffffffddk...",
  "...kfffffffffdk...",
  "...kkddddddddkk...",
];
const BACK = [
  ...FRONT.slice(0, 8),
  "..khhllhhhhhhhhk..",
  "..khlhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "..khhhhhhhhhhhhk..",
  "...khhhhhhhhhhk...",
  "....kkhhhhhhkk....",
  "...kffffffffffk...",
  "..kffffffffffddk..",
  "..ksfffwwwwffdsk..",
  "...kffwwwwwwfdk...",
  "...kfffwwwwffdk...",
  "...kkddddddddkk...",
];
const SIDE = [
  ".....kkkk.........",
  "...kkwwwwk........",
  "..kwwppwwwk.......",
  "...kkkkwpwwk......",
  ".......kwpwk......",
  "........kwwwk.....",
  "......kkkwwwk.....",
  "....kkhhhhhhkk....",
  "...khhhllhhhhhk...",
  "...khhhhhhhhhhhk..",
  "...ksshhhhhhhhhk..",
  "...kssshhhhhhhhk..",
  "...ksesshhhhhhhk..",
  "...ksesshhhhhhhk..",
  "...ksbsshhhhhhhk..",
  "....kssshhhhhhk...",
  ".....kcccchhkk....",
  "....kfffffffk.....",
  "....kfffffffdk....",
  "....kfsffffffwk...",
  "....kffffffddwwk..",
  "....kffffffddwk...",
  "....kkdddddddk....",
];
const LEGS: Readonly<Record<"front" | "side", readonly string[][]>> = {
  front: [["....ksk....ksk....", "....kkk....kkk....", ".................."], ["....ksk....kkk....", "....ksk...........", "....kkk..........."], ["....kkk....ksk....", "...........ksk....", "...........kkk...."]],
  side: [["......ksskk.......", "......kkkk........", ".................."], ["....ksk...ksk.....", "...ksk.....ksk....", "...kk.......kk...."], ["......ksksk.......", ".....ksk.ksk......", ".....kk...kk......"]],
};
const HAIR = [["#f1ece6", "#ffffff"], ["#7c5640", "#a5785a"], ["#5a5868", "#8a889c"]] as const;
const FROCK = [["#f0a2b4", "#d67c94"], ["#a9c8ea", "#7fa4d0"], ["#f2d79a", "#d6b26c"]] as const;

const cells = new Map<number, SpriteRef>();

/** Rabbit `k`, facing that way. `step` 0 is standing, 1 and 2 are either foot. */
export function hare(k: number, dir: Dir, step: number): SpriteRef {
  const key = (k % 9) * 16 + dir * 4 + step;
  let ref = cells.get(key);
  if (ref) return ref;
  const c = document.createElement("canvas");
  c.width = HARE_W;
  c.height = HARE_H;
  const g = c.getContext("2d")!;
  const [h, l] = HAIR[k % 3]!, [f, d] = FROCK[Math.floor(k / 3) % 3]!;
  const ink: Readonly<Record<string, string>> = { k: "#33202e", w: "#fbf5f2", p: "#f0b0b8", h, l, s: "#fbdcc2", e: "#8a2434", b: "#f2a898", f, d, c: "#fffaf0" };
  const side = dir === Dir.Left || dir === Dir.Right;
  const rows = [...(side ? SIDE : dir === Dir.Up ? BACK : FRONT), ...LEGS[side ? "side" : "front"][step]!];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = ink[row[x]!];
      if (!ch) continue;
      g.fillStyle = ch;
      g.fillRect(dir === Dir.Right ? HARE_W - 1 - x : x, y, 1, 1);
    }
  });
  cells.set(key, (ref = { img: c, sx: 0, sy: 0, w: HARE_W, h: HARE_H }));
  return ref;
}

/** Which foot, for somebody on the move. */
export function footOf(moving: boolean, now: number, k: number): number {
  return moving ? 1 + (Math.floor(now / 120 + k * 0.5) & 1) : 0;
}
