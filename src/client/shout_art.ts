/** Letters one can be hit by (`shout.ts`, `rooftop.ts`). */
import { hash } from "../shared/field";
import { STEPS } from "../shared/shout";
import { text3x5 } from "./interiorart/pixel";
import { pic } from "./pic";
import type { SpriteRef } from "./sprites";

export interface Letter {
  ch: string;
  i: number;
  /** Where it comes down, and how long after it was said. */
  x: number;
  y: number;
  ms: number;
}

/** So many to a line, and lines this far apart. */
const ROW = 17, APART = 0.52;
const COLOURS = ["#ff6b57", "#ffb52e", "#f7e04a", "#7ed957", "#4ec3f0", "#b98cff"] as const;

/** All of it, word by word, so that it can still be read when it is on the ground. */
export function letters(text: string, seed: number): Letter[] {
  const rows: string[] = [""];
  for (const w of text.split(" ")) {
    if (`${rows.at(-1)} ${w}`.length > ROW) rows.push(w);
    else rows[rows.length - 1] = `${rows.at(-1)} ${w}`.trim();
  }
  const out: Letter[] = [];
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch === " ") return;
    const n = out.length;
    out.push({ ch, i: n, x: STEPS.x + (i - (r.length - 1) / 2) * APART, y: STEPS.y + 0.6 - j * 1.15 + (hash(seed, n) - 0.5) * 0.3, ms: 700 + n * 60 });
  }));
  return out;
}

export const letterRef = (ch: string, i: number): SpriteRef => pic(`letter${ch}${i % COLOURS.length}`, 16, 24, (box, g) => {
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 2], [0, 3]] as const) text3x5(g, ch, 2 + dx, 2 + dy, "#2a1a22", 4);
  text3x5(g, ch, 2, 2, COLOURS[i % COLOURS.length]!, 4);
  box(0, 23, 16, 1, "rgba(0,0,0,0)");
});

/** Over the edge of the roof, down, and once more up. */
export function shown(c: Letter, t: number): { x: number; y: number; z: number; rot: number } | null {
  const u = (t - c.ms + 620) / 620;
  if (u < 0) return null;
  const lie = (hash(c.i, 3) - 0.5) * 0.5;
  if (u < 1) return { x: STEPS.x + (c.x - STEPS.x) * u, y: STEPS.y + 3 + (c.y - STEPS.y - 3) * u, z: 128 * (1 - u * u) + Math.sin(u * Math.PI) * 26, rot: lie + (1 - u) * 5 };
  const b = Math.min(1, (t - c.ms) / 340);
  return { x: c.x, y: c.y, z: Math.sin(b * Math.PI) * 13, rot: lie * b };
}
