/** Suzunaan ("bookshop"): books up to the ceiling, lamplight, wet paper on a line, and a press that is older than the shop. */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import { mood } from "./mood";
import { hash2, makeCanvas, rect, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const WALL = T * 2;
export const BOOKSHOP_SPRITES: ReadonlySet<string> = new Set(["suzu_counter", "suzu_shelf", "suzu_table", "suzu_press"]);

const INK = "#24140e";
const WOOD = ["#3a2216", "#54321f", "#70452a", "#925f3a", "#b98250"] as const;
const PAPER = ["#b9a67c", "#e2d3ab", "#f6ecd0", "#fffaf0"] as const;
const CLOTH = ["#b23a3f", "#2f5d78", "#c98a2f", "#4d7550", "#6d4a78", "#8a5a34", "#d8c9a0", "#34406a"] as const;

const shade = (g: Ctx, x: number, y: number, w: number, h: number): void => rect(g, x, y, w, h, "rgba(20,10,6,0.28)");

/** A row of books: none of them the same height, some of them asleep on their neighbour. */
function row(g: Ctx, x0: number, x1: number, foot: number, high: number, seed: number): void {
  rect(g, x0, foot - high - 2, x1 - x0, high + 2, "#1c100b");
  for (let x = x0 + 1, i = 0; x < x1 - 2; i++) {
    const r = hash2(i, seed, 5), w = 2 + Math.floor(r * 4), h = high - Math.floor(hash2(i, seed, 9) * 4) - 1;
    if (hash2(i, seed, 3) > 0.08 && x + w < x1) {
      const c = CLOTH[Math.floor(hash2(i, seed, 1) * CLOTH.length)]!;
      rect(g, x, foot - h, w, h, c);
      rect(g, x, foot - h, 1, h, "rgba(255,240,210,0.28)");
      if (w > 2) rect(g, x + 1, foot - h + 3, w - 2, h > 8 ? 3 : 1, PAPER[1]);
    }
    x += w + (hash2(i, seed, 7) > 0.9 ? 2 : 0);
  }
  rect(g, x0, foot, x1 - x0, 2, WOOD[3]);
}

function floor(g: Ctx, x: number, y: number, gx: number, gy: number): void {
  rect(g, x, y, T, T, WOOD[1]);
  for (let k = 0; k < 4; k++) {
    const r = hash2(gx >> 1, gy * 4 + k, 2);
    rect(g, x, y + k * 8, T, 7, r > 0.66 ? "#603a24" : r > 0.3 ? "#5a3622" : WOOD[1]);
    if ((gx + k * 3) % 4 === 0) rect(g, x + 9 + k * 4, y + k * 8, 1, 7, INK);
    if (hash2(gx, gy, k) > 0.7) rect(g, x + 6, y + k * 8 + 3, 11, 1, "#4a2c1b");
    rect(g, x, y + k * 8 + 7, T, 1, "#331d12");
  }
}

function wall(g: Ctx, w: number): void {
  const all = w * T;
  rect(g, 0, 0, all, WALL, WOOD[0]);
  for (let gx = 1; gx < w - 1; gx += 3) {
    const x0 = gx * T + 2, x1 = Math.min(w - 1, gx + 3) * T - 2;
    if (gx === 10) continue;
    for (let s = 0; s < 4; s++) row(g, x0, x1, 15 + s * 14, 11, gx * 11 + s);
    rect(g, x0 - 3, 0, 3, WALL, WOOD[2]);
    rect(g, x1, 0, 3, WALL, WOOD[1]);
  }
  // The way to the back, and a curtain across it
  const x = 10 * T;
  rect(g, x - 2, 0, T * 3 + 2, WALL, "#160d0a");
  for (let i = 0; i < 4; i++) {
    const px = x + 2 + i * 23;
    rect(g, px, 6, 21, 40, "#2b3f63");
    rect(g, px, 6, 2, 40, "#3d5684");
    rect(g, px + 18, 6, 3, 40, "#1f2f4c");
  }
  rect(g, x - 2, 4, T * 3 + 2, 4, WOOD[4]);
  // A bell, which is what the shop is called after
  rect(g, x + 38, 16, 18, 16, "#f0d27a");
  rect(g, x + 41, 13, 12, 3, "#f0d27a");
  rect(g, x + 45, 10, 4, 3, "#f0d27a");
  rect(g, x + 38, 24, 18, 2, "#a8792a");
  rect(g, x + 45, 27, 4, 5, INK);
  rect(g, 0, 0, all, 4, WOOD[2]);
  rect(g, 0, WALL - 4, all, 4, INK);
  // Yesterday's work, hung up to dry
  for (let i = 0; i < 5; i++) {
    const px = 13.4 * T + i * 32;
    rect(g, px, 8 + (i % 2) * 2, 22, 29, PAPER[2]);
    rect(g, px, 8 + (i % 2) * 2, 22, 1, PAPER[0]);
    rect(g, px + 9, 5, 3, 6, WOOD[4]);
    const c = CLOTH[(i * 3) % CLOTH.length]!;
    if (i % 3 === 0) {
      rect(g, px + 4, 22, 14, 11, c);
      rect(g, px + 8, 15, 6, 8, INK);
    } else for (let k = 0; k < 6; k++) rect(g, px + 16 - k * 2 - (k % 2), 13 + k, 1, 18 - k * 2, INK);
  }
  rect(g, 13.2 * T, 6, 5.3 * T, 1, "#d9c59a");
}

function paint(p: InteriorProp): HTMLCanvasElement {
  const pw = (p.w ?? 1) * T, top = p.sprite === "suzu_press" ? 44 : p.sprite === "suzu_shelf" ? 34 : 14, H = T + top;
  const [c, g] = makeCanvas(pw, H);
  shade(g, 2, H - 5, pw - 2, 5);
  if (p.sprite === "suzu_shelf") {
    rect(g, 1, 2, pw - 2, H - 5, INK);
    rect(g, 2, 3, pw - 4, H - 7, WOOD[2]);
    rect(g, 2, 3, pw - 4, 3, WOOD[4]);
    for (let s = 0; s < 4; s++) row(g, 5, pw - 5, 18 + s * 14, 11, p.x * 7 + p.y * 13 + s);
    // Whatever did not fit
    for (let i = 0; i < 3; i++) rect(g, 10 + i * 2, 2 - i * 2 + 1, 22 - i * 3, 2, CLOTH[(p.y + i * 2) % CLOTH.length]!);
  } else if (p.sprite === "suzu_counter") {
    rect(g, 1, top - 4, pw - 2, T, INK);
    rect(g, 2, top + 8, pw - 4, T - 13, WOOD[1]);
    for (let x = 8; x < pw - 8; x += 22) rect(g, x, top + 11, 16, T - 19, WOOD[2]);
    rect(g, 2, top - 3, pw - 4, 11, WOOD[4]);
    rect(g, 2, top - 3, pw - 4, 2, "#d9a56c");
    // The ledger, the bell, the paste, the lamp
    rect(g, 34, top - 5, 24, 9, PAPER[0]);
    rect(g, 35, top - 6, 11, 8, PAPER[3]);
    rect(g, 47, top - 6, 10, 8, PAPER[2]);
    for (let k = 0; k < 3; k++) rect(g, 37, top - 4 + k * 2, 7, 1, "#6a5a48");
    rect(g, 68, top - 6, 8, 6, "#e6c057");
    rect(g, 70, top - 8, 4, 2, "#fff0b8");
    rect(g, 8, top - 13, 14, 15, INK);
    rect(g, 9, top - 12, 12, 13, "#ffdf9a");
    rect(g, 12, top - 10, 6, 9, "#fff8dc");
    for (let i = 0; i < 4; i++) rect(g, 80 - (i % 2), top - 5 - i * 3, 13, 3, CLOTH[i + 1]!);
  } else if (p.sprite === "suzu_table") {
    rect(g, 2, top + 6, pw - 4, T - 12, INK);
    rect(g, 3, top + 4, pw - 6, 12, WOOD[4]);
    rect(g, 5, top + 17, 3, 9, WOOD[2]);
    rect(g, pw - 8, top + 17, 3, 9, WOOD[2]);
    // Today's, stood up so that one sees it
    rect(g, 9, top - 11, 15, 19, INK);
    rect(g, 10, top - 10, 13, 17, "#b23a3f");
    rect(g, 12, top - 7, 9, 5, PAPER[2]);
    rect(g, 22, top - 10, 1, 17, PAPER[3]);
    rect(g, 4, top + 4, 9, 3, CLOTH[1]);
    rect(g, 19, top + 6, 9, 3, CLOTH[2]);
  } else {
    // Two posts, a screw, and a great deal of weight
    rect(g, 6, 4, 10, H - 9, INK);
    rect(g, pw - 16, 4, 10, H - 9, INK);
    rect(g, 7, 5, 8, H - 11, WOOD[3]);
    rect(g, pw - 15, 5, 8, H - 11, WOOD[3]);
    rect(g, 7, 5, 2, H - 11, WOOD[4]);
    rect(g, pw - 15, 5, 2, H - 11, WOOD[4]);
    rect(g, 2, 2, pw - 4, 13, INK);
    rect(g, 3, 3, pw - 6, 11, WOOD[2]);
    rect(g, 3, 3, pw - 6, 3, WOOD[4]);
    rect(g, pw / 2 - 5, 14, 10, 22, "#4c566a");
    for (let y = 15; y < 35; y += 4) rect(g, pw / 2 - 5, y, 10, 2, "#8c99ae");
    rect(g, 20, 26, pw - 40, 4, WOOD[4]);
    rect(g, 15, 25, 7, 6, "#b23a3f");
    rect(g, pw - 22, 25, 7, 6, "#b23a3f");
    rect(g, 18, 37, pw - 36, 9, INK);
    rect(g, 19, 38, pw - 38, 7, WOOD[3]);
    rect(g, 3, 50, pw - 6, 20, INK);
    rect(g, 4, 51, pw - 8, 18, WOOD[1]);
    rect(g, 4, 51, pw - 8, 6, WOOD[4]);
    rect(g, 24, 49, pw - 48, 4, PAPER[3]);
    for (let x = 28; x < pw - 28; x += 5) rect(g, x, 50, 3, 1, INK);
  }
  return c;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width, h = def.height;
      const [bg, g] = makeCanvas(w * T, h * T);
      let sheet: { x: number; y: number; w: number; h: number } | null = null;
      for (let gy = 0; gy < h; gy++) for (let gx = 0; gx < w; gx++) {
        const ch = def.layout[h - 1 - gy]?.[gx] ?? "#", x = gx * T, y = (h - 1 - gy) * T;
        if (ch === "#") {
          rect(g, x, y, T, T, INK);
          rect(g, x + 2, y + 2, T - 4, T - 4, WOOD[0]);
          continue;
        }
        floor(g, x, y, gx, gy);
        if (ch === "D") {
          rect(g, x + 2, y + 4, T - 4, T - 8, "#2b3f63");
          rect(g, x + 4, y + 7, T - 8, 2, "#f0d27a");
        }
        if (ch === "R") {
          const s = (sheet ??= { x, y, w: 0, h: 0 });
          s.w = Math.max(s.w, x + T - s.x);
          s.y = Math.min(s.y, y);
        }
      }
      wall(g, w);
      const rows = def.layout.filter((r) => r.includes("R")).length;
      if (sheet) {
        sheet.h = rows * T;
        rect(g, sheet.x - 3, sheet.y - 3, sheet.w + 8, sheet.h + 8, "rgba(20,10,6,0.35)");
        rect(g, sheet.x - 4, sheet.y - 4, sheet.w + 8, sheet.h + 8, PAPER[0]);
        rect(g, sheet.x - 2, sheet.y - 2, sheet.w + 4, sheet.h + 4, PAPER[2]);
        // Where the middle of it goes
        const mx = sheet.x + sheet.w / 2, my = sheet.y + sheet.h / 2;
        for (const s of [-1, 1]) {
          rect(g, mx + (s < 0 ? -15 : 9), my - 1, 6, 2, "#d9907c");
          rect(g, mx - 1, my + (s < 0 ? -15 : 9), 2, 6, "#d9907c");
        }
        for (let i = 0; i < 260; i++) rect(g, sheet.x + Math.floor(hash2(i, 1) * (sheet.w - 6)), sheet.y + Math.floor(hash2(i, 2) * sheet.h), 2 + (i % 4), 1, i % 3 ? "#efe3c2" : PAPER[3]);
      }
      const objects: ArtObject[] = (def.props ?? []).map((p) => {
        const img = paint(p), baseY = (h - p.y) * T;
        return { img, x: p.x * T, y: baseY - img.height, w: img.width, h: img.height, baseY: baseY - 2 };
      });
      return {
        background: bg,
        objects,
        bgColor: "#140c09",
        drawUnder(ctx: CanvasRenderingContext2D): void {
          if (mood.sheet && sheet) ctx.drawImage(mood.sheet, sheet.x, sheet.y, sheet.w, sheet.h);
        },
        drawOver(ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void {
          const glow = 0.08 + 0.02 * Math.sin(now * 0.0021);
          ctx.fillStyle = `rgba(255,190,96,${glow})`;
          for (const [x, y, r] of [[5.4, 3.4, 92], [5.4, 3.4, 48], [16.5, 3.4, 70]] as const) {
            ctx.beginPath();
            ctx.arc(x * T, y * T, r, 0, Math.PI * 2);
            ctx.fill();
          }
          for (let i = 0; i < 12; i++) {
            const x = (i * 97 + now * 0.004) % (w * T - 64) + 32, y = 70 + ((i * 61 + Math.sin(now * 0.0006 + i) * 16) % (h * T - 120));
            ctx.fillStyle = "rgba(255,236,190,0.32)";
            ctx.fillRect(Math.round(x), Math.round(y), 2, 2);
          }
        },
      };
    },
  };
}
