/** Bamboo, stalk by stalk. The same hand as `scripts/draw_bamboo.py`, which draws what stands outdoors. */
import { makeCanvas, mulberry32 as mulberry, type Ctx } from "./pixel";

export type Tones = readonly [dark: string, body: string, light: string, glint: string, node: string];
type Leaves = readonly [string, string, string, string];

export const NEAR: Tones = ["#163a30", "#347046", "#68a054", "#bcd680", "#d4dea0"];
export const OLD: Tones = ["#283e28", "#687e3e", "#9caa54", "#d6d688", "#e4dea4"];
export const MID: Tones = ["#1a4a42", "#306c54", "#528e66", "#86b882", "#98c492"];
export const FAR: Tones = ["#34685e", "#447c6c", "#58927a", "#70a88a", "#7cb294"];
const LEAF_NEAR: Leaves = ["#184232", "#327040", "#629e48", "#a0c864"];
const LEAF_FAR: Leaves = ["#2c6256", "#3e7a64", "#569472", "#6ea882"];

class Cane {
  constructor(readonly g: Ctx, readonly r: () => number) {}

  private leaf(x: number, y: number, way: number, n: number, tones: Leaves): void {
    const { g } = this;
    const light = this.r() < 0.45;
    for (let i = 0; i < n; i++) {
      const fx = Math.round(x + way * i);
      const fy = Math.round(y + ((i + 1) >> 1) + ((i * i) / 24 | 0));
      g.fillStyle = tones[light ? 2 : 1];
      g.fillRect(fx, fy, 1, 1);
      if (i < n - 1) {
        g.fillStyle = tones[light ? 1 : 0];
        g.fillRect(fx, fy + 1, 1, 1);
      }
    }
  }

  spray(x: number, y: number, size: number, tones: Leaves): void {
    for (const way of [-1, 1]) for (let k = 0; k < size; k++) this.leaf(x + way, y + k * 2 - size, way, 5 + Math.floor(this.r() * 4), tones);
  }

  stalk(x: number, foot: number, top: number, lean: number, w: number, tones: Tones, leaves: Leaves, crown: number): void {
    const { g, r } = this;
    const tall = foot - top;
    const step = 13 + Math.floor(r() * 5);
    const at = (u: number) => x + lean * u + lean * 0.5 * u * u;
    let node = foot - 5 - Math.floor(r() * step);
    const [dark, body, light, glint, ring] = tones;
    for (let y = foot; y > top; y--) {
      const u = (foot - y) / tall;
      const thick = Math.max(1, Math.round(w * (1 - u * u * 0.55)));
      const cx = Math.round(at(u));
      g.fillStyle = body;
      g.fillRect(cx, y, thick, 1);
      g.fillStyle = light;
      g.fillRect(cx, y, 1, 1);
      if (thick >= 5) {
        g.fillStyle = Math.floor(y / 5) % 3 ? glint : light;
        g.fillRect(cx + 1, y, 1, 1);
      }
      if (thick > 1) {
        g.fillStyle = dark;
        g.fillRect(cx + thick - 1, y, 1, 1);
      }
      if (y !== node) continue;
      g.fillRect(cx - 1, y, thick + 2, 1);
      g.fillStyle = ring;
      g.fillRect(cx, y - 1, thick, 1);
      if (u > 0.42) {
        const way = r() < 0.5 ? -1 : 1;
        const n = 4 + Math.floor(r() * 6);
        g.fillStyle = dark;
        for (let i = 0; i < n; i++) g.fillRect(cx + (way > 0 ? thick : 0) + way * i, Math.round(y - 1 - i * 0.5), 1, 1);
        this.spray(cx + way * (n + 1), Math.round(y - 1 - n * 0.5), 2 + Math.floor(r() * 2), leaves);
      }
      node -= Math.round(step * (1 - u * 0.25));
    }
    let tx = at(1);
    let ty = top;
    const way = lean >= 0 ? 1 : -1;
    for (let i = 0; i < crown * 4; i++) {
      tx += way * (0.35 + i * 0.05);
      ty += -0.7 + i * 0.1;
      g.fillStyle = tones[1];
      g.fillRect(Math.round(tx), Math.round(ty), 1, 1);
      if (i % 3 === 1) this.spray(Math.round(tx), Math.round(ty), 2, leaves);
    }
  }
}

/** `depth` 0 is right here, 1 is half gone in the mist, 2 almost. `h` may be anything; the crown wants 40 of it. */
export function clump(seed: number, w: number, h: number, count: number, depth: number, crown = 3): HTMLCanvasElement {
  const [c, g] = makeCanvas(w, h);
  const r = mulberry(seed);
  const cane = new Cane(g, r);
  const rows: Array<[Tones, Leaves, number, number, number]> =
    depth === 0 ? [[MID, LEAF_FAR, count >> 1, 9, 4], [NEAR, LEAF_NEAR, count - (count >> 1), 3, 5]]
    : depth === 1 ? [[FAR, LEAF_FAR, count >> 1, 9, 3], [MID, LEAF_FAR, count - (count >> 1), 3, 4]]
    : [[FAR, LEAF_FAR, count, 4, 3]];
  for (const [tones, leaves, n, foot, thick] of rows) {
    for (let i = 0; i < n; i++) {
      const x = 12 + ((w - 28) * (i + 0.5)) / n + (r() - 0.5) * 7;
      const t = tones === NEAR && r() < 0.18 ? OLD : tones;
      cane.stalk(x, h - foot - Math.floor(r() * 6), 12 + Math.floor(r() * Math.min(46, h * 0.28)), (r() - 0.5) * 18 + (x - w / 2) * 0.08, thick, t, leaves, crown);
    }
  }
  return c;
}

/** Close enough to touch, and so out of focus, and so only two colours. */
export function trunk(seed: number, w: number, h: number): HTMLCanvasElement {
  const [c, g] = makeCanvas(w + 8, h);
  const r = mulberry(seed);
  let node = 40 + Math.floor(r() * 60);
  for (let y = 0; y < h; y++) {
    g.fillStyle = "#0d2622";
    g.fillRect(4, y, w, 1);
    g.fillStyle = "#17392f";
    g.fillRect(6, y, Math.round(w * 0.3), 1);
    g.fillStyle = "#24503c";
    g.fillRect(7, y, 2, 1);
    if (y === node) {
      g.fillStyle = "#081a18";
      g.fillRect(2, y, w + 4, 3);
      g.fillStyle = "#2f6246";
      g.fillRect(4, y - 2, w, 2);
      node += 74 + Math.floor(r() * 26);
    }
  }
  return c;
}
