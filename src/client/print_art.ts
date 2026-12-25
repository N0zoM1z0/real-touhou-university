/** Four inks (`shared/print.ts`): people in one of them, their face in one of them, and a portrait in all of them. */
import { INKS, type Plate } from "../shared/print";
import type { SpriteRef } from "./sprites";

export const COLOURS = ["yellow", "red", "blue", "black"] as const;
type Rgb = readonly [number, number, number];
/** Full, and in the light. */
const INK: ReadonlyArray<readonly [Rgb, Rgb]> = [[[238, 178, 38], [255, 226, 122]], [[202, 48, 52], [250, 132, 118]], [[38, 84, 152], [120, 176, 226]], [[30, 24, 32], [96, 88, 104]]];
export const hex = (ink: number, lit = 0): string => `rgb(${INK[ink]![lit]!.join(",")})`;

function canvas(w: number, h: number): CanvasRenderingContext2D {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d", { willReadFrequently: true })!;
}

function sheetOf(ref: SpriteRef): CanvasRenderingContext2D {
  const g = canvas(96, 128);
  g.imageSmoothingEnabled = false;
  g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, 96, 128);
  return g;
}

/** Somebody who has been in the tub, from the hair to the socks. The whites of their eyes are still white. */
export function dyed(ref: SpriteRef, ink: number): HTMLCanvasElement {
  const g = sheetOf(ref), d = g.getImageData(0, 0, 96, 128), [full, lit] = INK[ink]!;
  for (let i = 0; i < d.data.length; i += 4) {
    if (d.data[i + 3]! < 40) continue;
    const l = (d.data[i]! * 0.3 + d.data[i + 1]! * 0.59 + d.data[i + 2]! * 0.11) / 255;
    if (l > 0.985) continue;
    for (let c = 0; c < 3; c++) d.data[i + c] = l < 0.34 ? full[c]! * (0.34 + l * 1.3) : full[c]! + (lit[c]! - full[c]!) * Math.min(1, (l - 0.34) * 1.5);
  }
  g.putImageData(d, 0, 0);
  return g.canvas;
}

/** The face as it comes off on something: only the dark parts, and not all of them. */
export function facePrint(ref: SpriteRef, ink: number): HTMLCanvasElement {
  const from = sheetOf(ref), g = canvas(24, 20), d = from.getImageData(36, 1, 24, 20), [full] = INK[ink]!;
  for (let y = 0; y < 20; y++) for (let x = 0; x < 24; x++) {
    const i = (y * 24 + x) * 4;
    if (d.data[i + 3]! < 60) continue;
    const l = (d.data[i]! * 0.3 + d.data[i + 1]! * 0.59 + d.data[i + 2]! * 0.11) / 255;
    d.data[i] = full[0];
    d.data[i + 1] = full[1];
    d.data[i + 2] = full[2];
    d.data[i + 3] = l < 0.36 ? 235 : l < 0.7 ? 165 : 70;
    if ((x * 7 + y * 13) % 11 === 0) d.data[i + 3]! *= 0.3;
  }
  g.putImageData(d, 0, 0);
  return g.canvas;
}

/** Somebody with somebody else's face on theirs. */
export function stamped(ref: SpriteRef, face: HTMLCanvasElement): HTMLCanvasElement {
  const g = sheetOf(ref), on = canvas(96, 128);
  for (let col = 0; col < 3; col++) on.drawImage(face, col * 32 + 6, 4);
  // It stays on them, and off the air around them
  g.globalCompositeOperation = "source-atop";
  g.drawImage(on.canvas, 0, 0);
  return g.canvas;
}

export const PRINT_W = 224, PRINT_H = 160;
const BLOW = 6, FROM = { x: 35, y: 1, w: 26, h: 24 } as const;
const cut = new Map<string, HTMLCanvasElement>();

/** What one block prints of a portrait: full colour, a screen of dots, or nothing. */
function block(ref: SpriteRef, name: string, ink: number): HTMLCanvasElement {
  const key = `${name}:${ink}`, had = cut.get(key);
  if (had) return had;
  if (cut.size > 24) cut.clear();
  const { x: sx, y: sy, w, h } = FROM, d = sheetOf(ref).getImageData(sx, sy, w, h).data, g = canvas(w * BLOW, h * BLOW);
  g.fillStyle = hex(ink);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    if (d[i + 3]! < 90) continue;
    const rgb = [d[i]! / 255, d[i + 1]! / 255, d[i + 2]! / 255] as const, light = Math.max(...rgb), l = rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11;
    // Yellow keeps back the blue, red the green, blue the red; black is for the lines
    const much = ink === 3 ? (l < 0.27 ? 1 : l < 0.36 ? 0.5 : 0) : light < 0.05 ? 0 : (light - rgb[ink === 0 ? 2 : ink === 1 ? 1 : 0]!) / light;
    const px = x * BLOW, py = y * BLOW;
    if (much > 0.52) g.fillRect(px, py, BLOW, BLOW);
    else if (much > 0.27) {
      g.fillRect(px, py, 3, 3);
      g.fillRect(px + 3, py + 3, 3, 3);
    } else if (much > 0.1) g.fillRect(px + 2 * (y % 2), py + 1, 2, 2);
  }
  cut.set(key, g.canvas);
  return g.canvas;
}

/** All that has been printed so far. */
export function portrait(g: CanvasRenderingContext2D, ref: SpriteRef, name: string, plates: ReadonlyArray<Plate | null>, scale = 1): void {
  for (let ink = 0; ink < INKS; ink++) {
    const p = plates[ink];
    if (!p) continue;
    const b = block(ref, name, ink);
    g.save();
    g.scale(scale, scale);
    g.globalCompositeOperation = "multiply";
    g.translate(PRINT_W / 2 + p.dx, PRINT_H / 2 + p.dy);
    g.rotate(p.tilt);
    g.imageSmoothingEnabled = scale !== 1;
    g.drawImage(b, -b.width / 2, -b.height / 2);
    g.restore();
  }
}
