/**
 * People who are not here (`shade.ts`): whoever came out of a link, pale and a little see-through, with their name and
 * what they said. Painted once per pose, because the diorama has no half-transparency and wants a picture.
 */
import type { Dir, VehicleKind } from "../shared/protocol";
import type { SpriteBank, SpriteRef } from "./sprites";
import { rideSheet } from "./vehicles";

const W = 64;
const H = 72;
/** Feet, from the bottom. */
const SOLE = 4;
const K = 2;
const poses = new Map<string, SpriteRef>();
const words = new Map<string, SpriteRef>();

export interface Shade {
  ref: SpriteRef;
  w: number;
  h: number;
  /** The middle of the picture, above the feet. */
  z: number;
}

function canvas(w: number, h: number): CanvasRenderingContext2D {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d")!;
}

/** `step` is 1 for standing, 0 and 2 for either foot. */
export function shade(bank: SpriteBank, sheet: string, dir: Dir, step: number, ride: VehicleKind): Shade | null {
  if (!bank.get(sheet)) return null;
  const key = `${sheet}:${dir}:${step}:${ride}`;
  let ref = poses.get(key);
  if (!ref) {
    if (poses.size > 160) poses.clear();
    const g = canvas(W * K, H * K);
    g.imageSmoothingEnabled = false;
    g.scale(K, K);
    bank.drawCharacter(g, sheet, W / 2, H - SOLE - 12, dir, step !== 1, step === 2 ? 1 : 0, 0, ride, false, false);
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "rgba(188,214,255,0.46)";
    g.fillRect(0, 0, W, H);
    ref = { img: g.canvas, sx: 0, sy: 0, w: W * K, h: H * K };
    // Not without the ride, if that is still on its way
    const under = ride ? rideSheet(ride) : "";
    if (!under || bank.get(under)) poses.set(key, ref);
  }
  return { ref, w: W, h: H, z: H / 2 - SOLE };
}

/** A name in the air, or something said. */
export function wording(text: string, said: boolean): SpriteRef {
  const key = `${said}:${text}`;
  let ref = words.get(key);
  if (!ref) {
    if (words.size > 40) words.clear();
    const font = said ? "600 12px system-ui, sans-serif" : "bold 11px ui-monospace, monospace";
    const probe = canvas(1, 1);
    probe.font = font;
    const lines: string[] = [];
    // Nobody says it all in one line
    for (const word of text.split(" ")) {
      const last = lines[lines.length - 1];
      if (last !== undefined && probe.measureText(`${last} ${word}`).width < 190) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    const w = Math.ceil(Math.max(...lines.map((s) => probe.measureText(s).width))) + (said ? 18 : 8);
    const h = lines.length * 15 + (said ? 9 : 3);
    const g = canvas(w * K, (h + (said ? 6 : 0)) * K);
    g.scale(K, K);
    g.font = font;
    g.textAlign = "center";
    g.textBaseline = "middle";
    if (said) {
      g.fillStyle = "#2a2433";
      g.fillRect(0, 0, w, h);
      g.fillRect(w / 2 - 5, h, 10, 2);
      g.fillRect(w / 2 - 3, h + 2, 6, 2);
      g.fillRect(w / 2 - 1, h + 4, 2, 2);
      g.fillStyle = "#eef4ff";
      g.fillRect(2, 2, w - 4, h - 4);
      g.fillRect(w / 2 - 3, h - 2, 6, 3);
      g.fillStyle = "#2a2433";
      lines.forEach((s, i) => g.fillText(s, w / 2, 12.5 + i * 15));
    } else {
      g.lineWidth = 3;
      g.lineJoin = "round";
      g.strokeStyle = "#1b1626";
      g.fillStyle = "#cfe2ff";
      lines.forEach((s, i) => {
        g.strokeText(s, w / 2, 9 + i * 15);
        g.fillText(s, w / 2, 9 + i * 15);
      });
    }
    words.set(key, (ref = { img: g.canvas, sx: 0, sy: 0, w: g.canvas.width, h: g.canvas.height }));
  }
  return ref;
}

/** World size of `wording`: smaller than it was painted, since the camera is closer than the page. */
export const wordSize = (ref: SpriteRef): { w: number; h: number } => ({ w: (ref.w / K) * 0.68, h: (ref.h / K) * 0.68 });
