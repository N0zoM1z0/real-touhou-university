/** A card as large as a door (`shared/karuta.ts`): the back, and thirty fronts. */
import { DECK } from "../shared/karuta";
import { Dir } from "../shared/protocol";
import type { Lender } from "./toys_rough";
import { slice } from "./crowd";
import { NAMES } from "./karuta_lines";
import type { SpriteRef } from "./sprites";

export const CARD_W = 46, CARD_H = 60;
const K = 3;
const made = new Map<number, SpriteRef>();
const FELT = ["#f7ecd0", "#fbe6dc", "#e6eef2", "#eef0d6"] as const;

/** `i` in the deck. Null until their picture has come. */
export function cardRef(l: Pick<Lender, "sprite">, i: number): SpriteRef | null {
  const had = made.get(i);
  if (had) return had;
  const who = slice(l, `characters/${DECK[i]}.png`, Dir.Down, 1, 0, 26, 3);
  if (!who) return null;
  const c = document.createElement("canvas");
  c.width = CARD_W * K;
  c.height = CARD_H * K;
  const g = c.getContext("2d")!, rect = (x: number, y: number, w: number, h: number, ink: string): void => {
    g.fillStyle = ink;
    g.fillRect(x, y, w, h);
  };
  g.imageSmoothingEnabled = false;
  g.scale(K, K);
  rect(0, 0, CARD_W, CARD_H, "#1f3a2c");
  rect(1, 1, CARD_W - 2, CARD_H - 2, "#3f7a55");
  rect(3, 3, CARD_W - 6, CARD_H - 6, FELT[i % FELT.length]!);
  // A cloud of gold, as on the good ones
  for (const [x, y, w] of [[3, 3, 26], [3, 5, 17], [22, 44, 21], [29, 42, 14]] as const) rect(x, y, w, 2, "#e2bf62");
  g.drawImage(who.img, who.sx, who.sy, who.w, who.h, CARD_W / 2 - 19.5, 6, 39, 39);
  rect(3, 45, CARD_W - 6, 12, "#2b1a12");
  g.fillStyle = "#f7ecd0";
  g.font = "bold 8px system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(NAMES[i]!, CARD_W / 2, 51.5, CARD_W - 9);
  const ref = { img: c, sx: 0, sy: 0, w: c.width, h: c.height };
  made.set(i, ref);
  return ref;
}
