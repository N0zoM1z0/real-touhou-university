/**
 * Lamplight behind the windows. Each building lists where its windows are; the panes themselves are found in the
 * sprite, once, and kept as an overlay that both renderers fade in at nightfall.
 */
import type { SpriteRef } from "./sprites";

/** Which pixels inside a box are glass or paper: pale ones, dark ones between a lattice, painted gold, the violet of an unlit room, or all. */
type Pane = "pale" | "dark" | "gold" | "unlit" | "all";
type Box = readonly [x: number, y: number, w: number, h: number, pane: Pane, strength?: number];

interface Lit {
  readonly color: readonly [number, number, number];
  readonly boxes: ReadonlyArray<Box>;
}

const PAPER = [255, 200, 112] as const;
const CRIMSON_GOLD = [255, 176, 78] as const;
const MOON = [226, 236, 255] as const;
const VIOLET = [226, 178, 255] as const;

const LIT: Readonly<Record<string, Lit>> = {
  "touhou/mystia_izakaya.png": { color: [255, 178, 84], boxes: [[4, 46, 156, 17, "gold"], [20, 63, 23, 19, "all", 0.75], [120, 63, 24, 19, "all", 0.75], [57, 82, 52, 17, "all", 0.6]] },
  "touhou/hieda_history_hall.png": { color: PAPER, boxes: [[67, 70, 30, 22, "pale"], [35, 70, 19, 18, "dark", 0.8], [110, 70, 19, 18, "dark", 0.8]] },
  // Kosuzu is still up, reading something she shouldn't
  "touhou/suzunaan.png": { color: PAPER, boxes: [[84, 42, 38, 22, "all", 0.8]] },
  "touhou/kourindou.png": { color: [232, 176, 104], boxes: [[86, 68, 54, 25, "pale", 0.7]] },
  "touhou/hakurei_shrine.png": { color: PAPER, boxes: [[66, 98, 52, 22, "dark", 0.75]] },
  "touhou/moriya_shrine.png": { color: PAPER, boxes: [[24, 88, 34, 23, "pale"], [110, 88, 34, 23, "pale"], [66, 96, 36, 24, "dark", 0.7]] },
  "touhou/boundary_hall.png": {
    color: PAPER,
    boxes: [
      [22, 102, 11, 11, "dark"], [49, 102, 11, 11, "dark"], [159, 102, 11, 11, "dark"], [184, 102, 11, 11, "dark"],
      [20, 138, 11, 12, "dark"], [49, 138, 11, 12, "dark"], [159, 138, 11, 12, "dark"], [185, 138, 11, 12, "dark"],
      [94, 56, 26, 11, "pale"], [95, 117, 26, 11, "all", 0.7], [66, 157, 13, 8, "pale"], [136, 157, 13, 8, "pale"],
    ],
  },
  "touhou/misty_lake_library.png": { color: CRIMSON_GOLD, boxes: [[8, 38, 192, 110, "unlit"], [8, 38, 42, 30, "gold"]] },
  "touhou/scarlet_clock_tower.png": { color: CRIMSON_GOLD, boxes: [[52, 72, 45, 40, "pale", 0.8], [26, 114, 15, 33, "all", 0.6], [108, 114, 15, 33, "all", 0.6], [69, 44, 12, 18, "all", 0.6]] },
  "touhou/seven_day_lab.png": { color: VIOLET, boxes: [[18, 40, 122, 98, "pale", 0.85]] },
  "touhou/kappa_workshop.png": { color: PAPER, boxes: [[51, 78, 12, 11, "dark"], [13, 116, 7, 9, "dark"]] },
  "touhou/eientei_clinic.png": { color: MOON, boxes: [[31, 87, 36, 25, "pale"], [83, 87, 36, 25, "pale"], [138, 87, 36, 25, "pale"], [76, 82, 9, 11, "pale"], [118, 82, 9, 11, "pale"]] },
  "touhou/tengu_press.png": { color: PAPER, boxes: [[36, 80, 54, 24, "pale"], [112, 74, 16, 30, "pale"], [18, 116, 18, 24, "pale"], [76, 124, 26, 22, "pale"], [118, 110, 14, 22, "pale"]] },
  "touhou/campus_dorm_east.png": { color: PAPER, boxes: [[30, 46, 98, 26, "gold"], [12, 86, 134, 32, "gold"]] },
  "touhou/campus_dorm_west.png": { color: PAPER, boxes: [[38, 48, 20, 20, "pale"], [80, 44, 38, 24, "pale"], [30, 90, 18, 22, "pale"], [68, 100, 14, 22, "pale"], [98, 90, 28, 24, "pale"]] },
  "touhou/alice_dollhouse.png": { color: PAPER, boxes: [[60, 57, 18, 14, "gold"], [22, 90, 26, 12, "gold"], [90, 94, 26, 8, "gold"]] },
};

function isPane(pane: Pane, r: number, g: number, b: number): boolean {
  const luma = 0.3 * r + 0.59 * g + 0.11 * b;
  if (pane === "pale") return luma > 142;
  if (pane === "dark") return luma < 66;
  if (pane === "gold") return r > 185 && g > 118 && r - b > 40;
  if (pane === "unlit") return b - g > 18 && r < 70;
  return true;
}

const cache = new Map<string, HTMLCanvasElement | null>();

/** Overlay the size of the sprite, transparent except for its lit panes. Null for buildings without windows. */
export function windowLight(sprite: string, ref: SpriteRef): HTMLCanvasElement | null {
  const hit = cache.get(sprite);
  if (hit !== undefined) return hit;
  const lit = LIT[sprite];
  if (!lit) {
    cache.set(sprite, null);
    return null;
  }
  const c = document.createElement("canvas");
  c.width = ref.w;
  c.height = ref.h;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, ref.w, ref.h);
  const src = g.getImageData(0, 0, ref.w, ref.h).data;
  const out = g.createImageData(ref.w, ref.h);
  for (const [bx, by, bw, bh, pane, strength = 1] of lit.boxes) {
    for (let y = by; y < Math.min(ref.h, by + bh); y++) {
      for (let x = bx; x < Math.min(ref.w, bx + bw); x++) {
        const i = (y * ref.w + x) * 4;
        if (src[i + 3]! < 128) continue;
        const pick = isPane(pane, src[i]!, src[i + 1]!, src[i + 2]!);
        // The lattice in front of a lit pane catches a little of it; brighter towards the lamp in the middle
        const mid = 1 - Math.abs((y - by) / bh - 0.55) * 0.5;
        for (let k = 0; k < 3; k++) out.data[i + k] = lit.color[k]! * (0.86 + 0.14 * mid);
        out.data[i + 3] = Math.round(255 * strength * (pick ? 0.92 * mid : pane === "gold" || pane === "unlit" ? 0 : 0.2));
      }
    }
  }
  g.clearRect(0, 0, ref.w, ref.h);
  g.putImageData(out, 0, 0);
  cache.set(sprite, c);
  return c;
}

export const LIT_BUILDINGS: ReadonlyArray<string> = Object.keys(LIT);
