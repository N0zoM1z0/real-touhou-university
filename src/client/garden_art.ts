/** What grows in the Garden of the Sun, for everybody who draws some of it (`garden_art.ts`). */
import type { OutingLender } from "./outings";
import type { SpriteRef } from "./sprites";

const refs = new Map<string, SpriteRef>();

function once(l: Pick<OutingLender, "art">, key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
  let r = refs.get(key);
  if (!r) refs.set(key, (r = l.art(w, h, draw)));
  return r;
}

/** A sunflower that is looking `dx`, `dy`, both of them -1, 0 or 1. */
export function flower(l: Pick<OutingLender, "art">, dx: number, dy: number): SpriteRef {
  return once(l, `flower${dx}${dy}`, 17, 17, (box) => {
    for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) {
      const px = x - 8, py = y - 8, r = Math.hypot(px, py), a = Math.atan2(py, px);
      const edge = 7.4 + Math.cos(a * 9), c = Math.hypot(px - dx * 1.8, py - dy * 1.8);
      if (r > edge) continue;
      box(x, y, 1, 1, r > edge - 1.1 ? "#8a4a12" : c < 4 ? (c < 2 ? "#5a2f14" : (x + y) % 2 ? "#6e3b18" : "#4a240e") : c < 5 ? "#c9801a" : (Math.round(a * 4) + 99) % 2 ? "#ffd23c" : "#f2b01e");
    }
    // It does have a face
    for (const s of [-1, 1]) box(8 + dx * 3 + s * 2 - (s < 0 ? 0 : 1), 7 + dy * 2, 1, 2, "#fff8e0");
  });
}

export const stalk = (l: Pick<OutingLender, "art">): SpriteRef => once(l, "stalk", 13, 22, (box) => {
  box(5, 0, 3, 22, "#1f5a2c");
  box(6, 0, 1, 22, "#58a83e");
  box(0, 8, 6, 3, "#2f7a34");
  box(1, 8, 4, 1, "#7cc64e");
  box(7, 13, 6, 3, "#2f7a34");
  box(8, 13, 4, 1, "#7cc64e");
});
