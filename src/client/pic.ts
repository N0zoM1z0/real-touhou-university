/** Pictures with letters in them (`pic.ts`), painted once each and kept by name. */
import type { SpriteRef } from "./sprites";

export type Box = (x: number, y: number, w: number, h: number, c: string) => void;

const pics = new Map<string, SpriteRef>();

export function pic(name: string, w: number, h: number, draw: (box: Box, g: CanvasRenderingContext2D) => void): SpriteRef {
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
