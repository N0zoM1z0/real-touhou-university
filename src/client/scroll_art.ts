/** What is painted on the Long One (`shared/scroll.ts`): all of them, on their way somewhere, two tiles at a time. */
import type { Dir } from "../shared/protocol";
import { hash } from "../shared/field";
import { slice } from "./crowd";
import type { Lender } from "./toys_rough";
import type { SpriteRef } from "./sprites";

/** Along the way, in tiles, and across it, in pixels. */
export const PIECE = 2;
export const ACROSS = 74;
const K = 2, INK = "#3a2a24";
/** Akyuu's hand. She has annotated it, as she does. */
const NOTES = [
  "It begins at my door.", "Here it was still tidy.", "A lake. It was larger then.", "Fig. 9: nobody agrees on this.", "The Dragon, from memory.", "Turn here.",
  "Everybody walked.", "Some of them say they led.", "This one owes me a book.", "An oni. The cup is to scale.", "The night was dark. I had ink left.", "The moon, twice, by mistake.", "They were all friends by then.", "This never happened.",
  "It happened here.", "Rain, or the brush slipped.", "They are lost.", "I was eight.", "I was dead for this part.", "Copied from life. She moved.", "The end, I thought, in 1173.", "More of them.",
] as const;
const made = new Map<string, SpriteRef>();

function ink(from: SpriteRef, tone: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  g.drawImage(from.img, from.sx, from.sy, from.w, from.h, 0, 0, 32, 32);
  // Faded, as if painted, but still them
  g.globalCompositeOperation = "source-atop";
  g.globalAlpha = 0.42;
  g.fillStyle = tone;
  g.fillRect(0, 0, 32, 32);
  return c;
}

/** Piece `i`, going `across` the screen or up it. Null while they are still being fetched. */
export function piece(l: Pick<Lender, "sprite">, looks: ReadonlyArray<{ sprite: string }>, i: number, across: boolean, dir: Dir): SpriteRef | null {
  const key = `${i}:${across}`, had = made.get(key);
  if (had) return had;
  const w = across ? PIECE * 32 : ACROSS, h = across ? ACROSS : PIECE * 32;
  const who: SpriteRef[] = [];
  for (let k = 0; k < 2; k++) {
    const look = looks[(i * 2 + k) % Math.max(1, looks.length)];
    if (!look?.sprite.startsWith("characters/")) continue;
    const s = slice(l, look.sprite, dir, (i + k) % 2 ? 0 : 2);
    if (!s) return null;
    who.push(s);
  }
  const c = document.createElement("canvas");
  c.width = w * K;
  c.height = h * K;
  const g = c.getContext("2d")!, rect = (x: number, y: number, rw: number, rh: number, tone: string): void => {
    g.fillStyle = tone;
    g.fillRect(x, y, rw, rh);
  };
  g.scale(K, K);
  g.imageSmoothingEnabled = false;
  rect(0, 0, w, h, "#f0e3c1");
  for (let k = 0; k < 40; k++) rect(hash(i, k) * w, hash(i, k + 50) * h, 3, 1, k % 2 ? "#e6d6ae" : "#f8eed4");
  // Silk down both edges
  for (const e of [0, 1]) {
    const at = e * ((across ? h : w) - 6);
    if (across) rect(0, at, w, 6, "#7d3140");
    else rect(at, 0, 6, h, "#7d3140");
    for (let k = 2; k < (across ? w : h); k += 8) if (across) rect(k, at + 2, 3, 2, "#d9b25f");
    else rect(at + 2, k, 2, 3, "#d9b25f");
  }
  const x0 = across ? 0 : 6, y0 = across ? 6 : 0, iw = across ? w : w - 12, ih = across ? h - 12 : h;
  // Hills, a pine, a band of golden cloud
  g.globalAlpha = 0.34;
  for (let k = 0; k < 2; k++) {
    const mx = x0 + iw * (0.2 + 0.6 * hash(i, 80 + k)), r = 10 + hash(i, 90 + k) * 12;
    for (let y = 0; y < r; y++) rect(Math.max(x0, mx - y * 1.1), y0 + 6 + y, Math.min(iw - (mx - x0) + y, y * 2.2), 1, k ? "#5f7d74" : "#6a7f98");
  }
  g.globalAlpha = 1;
  const px = x0 + 5 + hash(i, 61) * (iw - 16), py = y0 + ih * 0.5;
  rect(px, py, 2, 12, INK);
  for (let k = 0; k < 3; k++) rect(px - 5 + k, py - 1 + k * 3, 12 - k * 2, 2, "#4d6b4f");
  for (let k = 0; k < 2; k++) rect(x0 + hash(i, 70 + k) * iw * 0.5, y0 + 3 + k * 4, iw * 0.4, 3, "#e2bf62");
  who.forEach((s, k) => {
    const wx = across ? x0 + 2 + k * 31 : x0 + 1 + k * 30, wy = across ? y0 + 18 + (k % 2) * 6 : y0 + 12 + (k % 2) * 12;
    g.globalAlpha = 0.92;
    g.drawImage(ink(s, k % 2 ? "#e9d3a0" : "#dcc49a"), wx, wy, 32, 32);
    g.globalAlpha = 1;
  });
  g.fillStyle = INK;
  g.font = "italic 600 5.6px Georgia, 'Times New Roman', serif";
  g.textAlign = "center";
  g.fillText(NOTES[i % NOTES.length]!, x0 + iw / 2, y0 + ih - 3, iw - 2);
  const ref = { img: c, sx: 0, sy: 0, w: c.width, h: c.height };
  if (made.size > 60) made.clear();
  made.set(key, ref);
  return ref;
}
