/** People who are not of this year (`leap.ts`, `past.ts`): themselves, as they look in an old photograph. */
import { Dir } from "../shared/protocol";
import { lookSprite } from "../shared/toys";
import { cutout } from "./crowd";
import type { OutingLender } from "./outings";
import type { SpriteRef } from "./sprites";

const prints = new Map<string, SpriteRef>();

/** Somebody with look `look`, and no colour left but that of the paper. Null if they are a lantern. */
export function bygone(l: OutingLender, look: number, dir: Dir, step: number): SpriteRef | null {
  const ref = cutout(l, look, dir, step, 0, 32);
  if (!ref) return null;
  const key = `${lookSprite(l.host.skins, look)}:${dir}:${step}:${ref.w}`;
  let print = prints.get(key);
  if (!print) {
    if (prints.size > 200) prints.clear();
    const c = document.createElement("canvas");
    c.width = ref.w;
    c.height = ref.h;
    const g = c.getContext("2d")!;
    g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, ref.w, ref.h);
    const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const v = p[i]! * 0.3 + p[i + 1]! * 0.59 + p[i + 2]! * 0.11;
      p[i] = v * 0.86 + 34;
      p[i + 1] = v * 0.8 + 26;
      p[i + 2] = v * 0.68 + 24;
    }
    g.putImageData(d, 0, 0);
    prints.set(key, (print = { img: c, sx: 0, sy: 0, w: c.width, h: c.height }));
  }
  return print;
}

/** Feet `z` pixels up. */
export function standBygone(l: OutingLender, look: number, x: number, y: number, z: number, dir: Dir, step: number, rot = 0, alpha = 1): void {
  const ref = bygone(l, look, dir, step);
  if (ref) l.board(ref, x, y, z + 16, 32, 32, rot, alpha);
  else l.standing(lookSprite(l.host.skins, look), x, y, z, dir, 1, step !== 1, rot);
}
