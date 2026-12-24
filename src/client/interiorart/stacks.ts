/**
 * Below the reading hall: the library proper (`shared/letters.ts`, `paper.ts`, `trolley.ts`), and the vault behind it.
 * The wall is books from one end to the other, with three bays kept empty for returns.
 */
import type { InteriorDef } from "../../shared/interiors";
import { STACKS } from "../../shared/mansion";
import { DRAUGHT, draughtAt, GRIMOIRE } from "../../shared/paper";
import { PLACES, shelfX, STOPS } from "../../shared/trolley";
import { puff } from "./bamboo";
import { doors, GOLD, INK, sides, WOOD } from "./mansion";
import { mood } from "./mood";
import { ditherRect, ellipse, hash2, makeCanvas, rect, ring, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const WALL = 128;
export const STACKS_SPRITES: ReadonlySet<string> = new Set(["stk_case", "stk_lamp", "stk_desk", "stk_tome"]);
const SPINES = ["#a03a48", "#3a5a9a", "#3f7a52", "#c09a3a", "#7a4a2c", "#d8ccb0", "#6a4a9a", "#2c3a5c", "#8c5a7a"];

function books(g: Ctx, x: number, y: number, w: number, h: number, seed: number): void {
  rect(g, x, y, w, h, "#120a12");
  for (let bx = x + 1, i = 0; bx < x + w - 3; i++) {
    const r = hash2(i, seed, 3), bw = 3 + Math.floor(r * 4), bh = h - 3 - Math.floor(hash2(i, seed, 4) * (h * 0.34));
    if (hash2(i, seed, 5) > 0.93) {
      bx += 5;
      continue;
    }
    if (bx + bw > x + w - 1) break;
    const c = SPINES[Math.floor(hash2(i, seed, 6) * SPINES.length)]!;
    rect(g, bx, y + h - bh, bw, bh, c);
    rect(g, bx, y + h - bh, 1, bh, "rgba(255,255,255,.22)");
    rect(g, bx + bw - 1, y + h - bh, 1, bh, "rgba(0,0,0,.35)");
    if (bw > 4) rect(g, bx + 1, y + h - bh + 3, bw - 2, 2, GOLD[3]);
    bx += bw;
  }
  rect(g, x, y, w, 3, "rgba(0,0,0,.4)");
}

function wall(g: Ctx, w: number): void {
  rect(g, 0, 0, w, WALL, "#1c1222");
  for (let x = 0; x < w; x += 6 * T) {
    for (const [k, [y, h]] of ([[8, 26], [40, 18], [64, 32], [102, 20]] as const).entries()) {
      books(g, x + 8, y, 6 * T - 8, h, x * 7 + k);
      rect(g, x + 8, y + h, 6 * T - 8, 5, WOOD[2]);
      rect(g, x + 8, y + h, 6 * T - 8, 1, WOOD[4]);
    }
    rect(g, x, 0, 8, WALL, WOOD[1]);
    rect(g, x + 1, 0, 2, WALL, WOOD[3]);
  }
  rect(g, 0, 0, w, 6, WOOD[1]);
  rect(g, 0, 5, w, 2, GOLD[1]);
  rect(g, 0, WALL - 3, w, 3, WOOD[0]);
}

/** A bay where nothing is kept for long. */
function bay(g: Ctx, stop: number): void {
  const x = (shelfX(stop, 0)) * T - 4, w = PLACES * T + 8;
  rect(g, x - 3, 56, w + 6, 46, GOLD[1]);
  rect(g, x - 3, 56, w + 6, 1, GOLD[4]);
  rect(g, x, 59, w, 38, "#0e0810");
  rect(g, x, 97, w, 5, WOOD[3]);
  rect(g, x, 97, w, 1, WOOD[4]);
  for (let i = 0; i <= PLACES; i++) rect(g, x + 2 + i * T, 62 + (i & 1) * 3, 3, 35 - (i & 1) * 3, SPINES[(stop * 3 + i) % SPINES.length]!);
  rect(g, x + w / 2 - 24, 50, 48, 9, WOOD[1]);
  rect(g, x + w / 2 - 22, 52, 44, 5, "#efe4c8");
  for (let i = 0; i < 6; i++) rect(g, x + w / 2 - 18 + i * 6, 54, 4, 1, INK);
}

function vaultDoor(g: Ctx, cx: number): void {
  rect(g, cx - 38, 14, 76, WALL - 14, INK);
  rect(g, cx - 34, 18, 68, WALL - 23, "#39404e");
  rect(g, cx - 34, 18, 68, 2, "#8a94a8");
  for (const y of [30, 62, 94]) {
    rect(g, cx - 34, y, 68, 7, "#262b36");
    for (let x = cx - 30; x < cx + 30; x += 10) rect(g, x, y + 2, 3, 3, "#a8b2c4");
  }
  ring(g, cx, 52, 13, 13, 3, "#a8b2c4");
  ellipse(g, cx, 52, 4, 4, GOLD[3]);
  for (let i = -5; i <= 5; i++) {
    rect(g, cx + i * 6 - 2, 54 + i * 5, 6, 4, i & 1 ? "#c8b070" : "#8a7440");
    rect(g, cx + i * 6 - 2, 54 - i * 5, 6, 4, i & 1 ? "#8a7440" : "#c8b070");
  }
  // The gap. There is a light on
  rect(g, cx - 34, WALL - 5, 68, 5, "#b89cff");
  rect(g, cx - 34, WALL - 4, 68, 3, "#f0e4ff");
}

function boards(g: Ctx, w: number, h: number): void {
  for (let y = WALL; y < h; y += 16) for (let x = -((y / 16) % 3) * 40; x < w; x += 120) {
    const v = hash2(x, y, 1);
    rect(g, x, y, 120, 16, v > 0.66 ? "#432a3a" : v > 0.33 ? "#3c2534" : "#38222f");
    rect(g, x, y, 120, 1, "#553648");
    rect(g, x, y + 15, 120, 1, "#26161f");
    rect(g, x, y, 1, 16, "#26161f");
    rect(g, x + 20 + v * 50, y + 7, 24, 1, "#2f1c28");
  }
  ditherRect(g, 0, WALL, w, 30, "#120812", (_x, y) => 0.7 * (1 - (y - WALL) / 30));
}

function round(g: Ctx, cx: number, cy: number): void {
  ellipse(g, cx, cy + 3, 246, 150, "rgba(10,2,14,.4)");
  ellipse(g, cx, cy, 244, 148, GOLD[1]);
  ellipse(g, cx, cy, 240, 144, "#3a2a6a");
  ellipse(g, cx, cy, 212, 126, GOLD[2]);
  ellipse(g, cx, cy, 208, 123, "#4a3684");
  ring(g, cx, cy, 150, 88, 3, "#7a64c0");
  ring(g, cx, cy, 90, 52, 2, "#7a64c0");
  // The seven of them, in the order she has them
  const tint = ["#f4d86a", "#c8d4f4", "#e8604a", "#58a0e8", "#6ac06a", "#e8c84a", "#b08050"];
  tint.forEach((c, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 180, y = cy + Math.sin(a) * 106;
    ellipse(g, x, y, 13, 9, "#2c2054");
    ellipse(g, x, y, 9, 6, c);
    rect(g, x - 4, y - 4, 4, 2, "rgba(255,255,255,.6)");
  });
}

/** Left open on the floor. It is a trap in the sense that everything worth reading is. */
function grimoire(g: Ctx, cx: number, cy: number): void {
  rect(g, cx - 50, cy - 26, 100, 58, "rgba(8,2,12,.5)");
  rect(g, cx - 50, cy - 30, 100, 58, "#4a1a5c");
  rect(g, cx - 50, cy - 30, 100, 2, "#8a4aa8");
  for (const s of [-1, 1]) {
    const x = s < 0 ? cx - 46 : cx + 1;
    rect(g, x, cy - 27, 45, 51, "#cbb68c");
    rect(g, x, cy - 28, 45, 49, "#f6ebcc");
    for (let i = 0; i < 9; i++) rect(g, x + 5, cy - 22 + i * 4, 22 + hash2(i, s, 9) * 13, 1, i % 4 === 3 ? "#a03a48" : "#8c7a5c");
  }
  rect(g, cx - 2, cy - 28, 4, 51, "#a8946c");
  ring(g, cx + 24, cy + 2, 12, 9, 2, "#7a3ab0");
  rect(g, cx - 48, cy - 31, 5, 5, GOLD[3]);
  rect(g, cx + 43, cy - 31, 5, 5, GOLD[3]);
}

function bookcase(k: number): HTMLCanvasElement {
  const [c, g] = makeCanvas(5 * T, 84);
  rect(g, 0, 0, 160, 84, INK);
  rect(g, 1, 1, 158, 82, WOOD[2]);
  rect(g, 1, 1, 158, 9, WOOD[3]);
  rect(g, 1, 1, 158, 1, WOOD[4]);
  for (let s = 0; s < 3; s++) {
    books(g, 6, 13 + s * 22, 148, 18, k * 11 + s);
    rect(g, 4, 31 + s * 22, 152, 3, WOOD[4]);
  }
  rect(g, 0, 79, 160, 5, WOOD[0]);
  // On top, for now
  for (let i = 0; i < 4; i++) rect(g, 20 + k * 22 + i, 7 - i * 3, 22 - i * 2, 3, SPINES[(k + i) % SPINES.length]!);
  return c;
}

function lamp(): HTMLCanvasElement {
  const [c, g] = makeCanvas(28, 74);
  ellipse(g, 14, 69, 10, 4, INK);
  rect(g, 12, 24, 4, 44, GOLD[1]);
  rect(g, 12, 24, 1, 44, GOLD[3]);
  ellipse(g, 14, 67, 8, 3, GOLD[2]);
  ellipse(g, 14, 15, 11, 12, "#5a3a9a");
  ellipse(g, 14, 15, 9, 10, "#b89cff");
  ellipse(g, 12, 13, 5, 6, "#f4ecff");
  rect(g, 8, 2, 12, 3, GOLD[2]);
  rect(g, 8, 25, 12, 3, GOLD[2]);
  return c;
}

function desk(): HTMLCanvasElement {
  const [c, g] = makeCanvas(84, 66);
  rect(g, 2, 22, 80, 42, INK);
  rect(g, 3, 23, 78, 22, WOOD[3]);
  rect(g, 3, 23, 78, 1, WOOD[4]);
  rect(g, 5, 46, 74, 17, WOOD[1]);
  rect(g, 36, 50, 12, 9, WOOD[2]);
  for (let i = 0; i < 9; i++) {
    const right = i > 4;
    rect(g, (right ? 60 : 8) + (i % 3), 38 - (i % 5) * 5, 17, 5, INK);
    rect(g, (right ? 61 : 9) + (i % 3), 38 - (i % 5) * 5, 15, 4, SPINES[(i * 4) % SPINES.length]!);
    rect(g, (right ? 61 : 9) + (i % 3), 41 - (i % 5) * 5, 15, 1, "#efe4c8");
  }
  rect(g, 31, 30, 22, 11, "#f6ebcc");
  rect(g, 41, 30, 2, 11, "#a8946c");
  return c;
}

function tome(): HTMLCanvasElement {
  const [c, g] = makeCanvas(72, 70);
  ellipse(g, 36, 62, 32, 7, "rgba(6,2,10,.6)");
  rect(g, 10, 50, 52, 14, "#4c4458");
  rect(g, 10, 50, 52, 2, "#8a80a0");
  rect(g, 8, 14, 56, 38, INK);
  rect(g, 9, 15, 54, 34, "#5a1024");
  rect(g, 9, 15, 54, 2, "#a03a48");
  rect(g, 12, 46, 50, 5, "#efe4c8");
  ellipse(g, 36, 31, 9, 8, GOLD[2]);
  ellipse(g, 36, 31, 6, 5, "#f4f0ff");
  ellipse(g, 37, 31, 2, 3, "#a01828");
  for (let i = 0; i < 12; i++) {
    rect(g, 6 + i * 5, 12 + i * 3, 5, 4, i & 1 ? "#c8b070" : "#8a7440");
    rect(g, 61 - i * 5, 12 + i * 3, 5, 4, i & 1 ? "#8a7440" : "#c8b070");
  }
  return c;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      const objects: ArtObject[] = [];
      const lights: Array<[number, number]> = [];
      const stacks = def.id === STACKS;
      wall(g, w);
      boards(g, w, h);
      if (stacks) {
        STOPS.forEach((_x, i) => bay(g, i));
        round(g, 18.5 * T, (def.height - 8) * T);
        grimoire(g, (GRIMOIRE.x + 0.5) * T, (def.height - GRIMOIRE.y - 0.5) * T);
        doors(g, 5 * T, true);
        doors(g, 10 * T, false);
        vaultDoor(g, 32 * T);
        // For the top shelf, and for people who cannot fly
        const lx = 23.6 * T;
        rect(g, lx, 4, 3, WALL - 2, WOOD[4]);
        rect(g, lx + 17, 4, 3, WALL - 2, WOOD[4]);
        for (let y = 12; y < WALL; y += 12) rect(g, lx + 2, y, 16, 3, WOOD[3]);
      } else {
        doors(g, 3 * T, false);
        ellipse(g, 10 * T, (def.height - 4) * T, 190, 80, "#2a1c4c");
        ellipse(g, 10 * T, (def.height - 4) * T, 182, 75, "#35265e");
      }
      sides(g, w, h);
      for (const p of def.props ?? []) {
        const img = p.sprite === "stk_case" ? bookcase(Number(p.id.split("_")[1])) : p.sprite === "stk_lamp" ? lamp() : p.sprite === "stk_desk" ? desk() : tome();
        const foot = (def.height - p.y) * T - 2, x = (p.x + (p.w ?? 1) / 2) * T;
        objects.push({ img, x: Math.round(x - img.width / 2), y: foot - img.height, w: img.width, h: img.height, baseY: foot, sheer: p.sprite === "stk_case" });
        if (p.sprite === "stk_lamp") lights.push([x, foot - 58]);
        if (p.sprite === "stk_tome") lights.push([x, foot - 40]);
      }
      if (stacks) for (const x of [7.5, 17, 24.6]) lights.push([x * T, 90]);
      const glow = puff(256, "184,150,255"), warm = puff(256, "255,214,150");
      return {
        background,
        objects,
        bgColor: "#0c060f",
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          c.globalAlpha = 0.2;
          c.fillStyle = "#0d0620";
          c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
          c.globalCompositeOperation = "lighter";
          lights.forEach(([x, y], i) => {
            if (x + 150 < v.minX || x - 150 > v.maxX) return;
            c.globalAlpha = 0.3 + Math.sin(now * 0.002 + i * 2) * 0.03;
            c.drawImage(glow, x - 130, y - 110, 260, 260);
          });
          if (stacks) {
            c.globalAlpha = 0.2;
            c.drawImage(warm, 18 * T - 260, (def.height - 9) * T - 180, 520, 360);
            const blow = draughtAt(mood.clock);
            if (blow) {
              c.globalAlpha = Math.abs(blow) * 0.34;
              c.fillStyle = "#d8d0ff";
              const y0 = (def.height - DRAUGHT.y1 - 0.5) * T, deep = (DRAUGHT.y1 - DRAUGHT.y0 + 1) * T;
              for (let i = 0; i < 26; i++) {
                const long = 40 + hash2(i, 1, 8) * 90;
                const u = (now * (0.5 + hash2(i, 2, 8) * 0.35) + i * 211) % (w + 200);
                const x = blow > 0 ? u - 100 : w + 100 - u;
                c.fillRect(Math.round(x), Math.round(y0 + hash2(i, 3, 8) * deep + Math.sin(x * 0.012 + i) * 6), long, 1);
              }
            }
          }
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
        },
      };
    },
  };
}
