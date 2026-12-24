/**
 * What the sisters have to themselves (`shared/fate.ts`, `nobody.ts`, `bats.ts`): a salon with four suits of armour and
 * one chair, and a cellar that somebody has done her best to cheer up.
 */
import { SUITS } from "../../shared/fate";
import type { InteriorDef } from "../../shared/interiors";
import { SALON } from "../../shared/mansion";
import { BIG_FRAME, FRAMES } from "../../shared/nobody";
import { puff } from "./bamboo";
import { carpet, damask, doors, GOLD, gothic, INK, pane, sconce, sides, throne, WOOD } from "./mansion";
import { mood } from "./mood";
import { ditherRect, ellipse, hash2, makeCanvas, rect, ring, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const WALL = 128;
export const SISTERS_SPRITES: ReadonlySet<string> = new Set(["sis_throne", "sis_tea", "sis_cake", "sis_eye", "sis_bed"]);
/** Off her wings, in order. */
const CRYSTALS = ["#58c8f0", "#5a7af0", "#a06af0", "#f06ac0", "#f0604a", "#f0a040", "#f0e060", "#7ae06a"];

function parquet(g: Ctx, w: number, h: number): void {
  for (let y = WALL; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const k = ((x + y) >> 4) & 1, c = hash2(x, y, 3) > 0.5;
    rect(g, x, y, 16, 16, k ? "#5a2c2a" : "#4a2226");
    for (let i = 0; i < 16; i += 5) rect(g, x + (k ? i : 0), y + (k ? 0 : i), k ? 1 : 16, k ? 16 : 1, "rgba(20,4,10,.35)");
    if (c) rect(g, x + 3, y + 3, k ? 1 : 8, k ? 8 : 1, "rgba(255,210,180,.12)");
  }
  ditherRect(g, 0, WALL, w, 26, "#160408", (_x, y) => 0.6 * (1 - (y - WALL) / 26));
}

function drapes(g: Ctx, cx: number): void {
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const x = cx + s * (24 + i * 5) - 3;
    rect(g, x, 16, 6, 84 - (3 - i) * 5, i % 2 ? "#6a0f22" : "#8f1a30");
    rect(g, x, 16, 1, 84 - (3 - i) * 5, "#c0384e");
  }
  rect(g, cx - 46, 14, 92, 6, GOLD[1]);
  rect(g, cx - 46, 14, 92, 1, GOLD[4]);
}

function plinth(g: Ctx, x: number, h: number): void {
  const y = h - SUITS[0].y * T - 4;
  rect(g, x - 18, y - 9, 36, 10, INK);
  rect(g, x - 17, y - 8, 34, 8, WOOD[2]);
  rect(g, x - 17, y - 8, 34, 1, GOLD[2]);
}

function bricks(g: Ctx, w: number, h: number): void {
  rect(g, 0, 0, w, WALL, "#241a2e");
  for (let y = 0; y < WALL; y += 14) for (let x = -14; x < w; x += 28) {
    const r = hash2(x, y, 11);
    rect(g, x + ((y / 14) % 2) * 14, y, 27, 13, r > 0.7 ? "#4a3a56" : r > 0.3 ? "#40324c" : "#382a44");
    rect(g, x + ((y / 14) % 2) * 14, y, 27, 1, "rgba(255,230,255,.12)");
    rect(g, x + ((y / 14) % 2) * 14, y + 12, 27, 1, "rgba(0,0,0,.25)");
  }
  rect(g, 0, WALL - 8, w, 8, "#1a1222");
  for (let y = WALL; y < h; y += T) for (let x = 0; x < w; x += T) {
    const r = hash2(x, y, 12);
    rect(g, x, y, T, T, r > 0.6 ? "#4c3c58" : r > 0.3 ? "#443650" : "#3c3048");
    rect(g, x, y, T, 1, "rgba(255,230,255,.12)");
    rect(g, x, y, 1, T, "rgba(255,230,255,.07)");
    rect(g, x + T - 1, y, 1, T, "rgba(0,0,0,.28)");
    rect(g, x, y + T - 1, T, 1, "rgba(0,0,0,.28)");
    // Things that have been thrown
    if (r > 0.86) for (let i = 0; i < 5; i++) rect(g, x + 8 + i * 3, y + 10 + ((i * 7) % 11), 3, 1, "#241a2e");
  }
  ditherRect(g, 0, WALL, w, 28, "#120a1a", (_x, y) => 0.7 * (1 - (y - WALL) / 28));
}

/** In crayon, as high as she can reach. */
function crayon(g: Ctx): void {
  const man = (x: number, y: number, c: string, wings: number) => {
    ring(g, x, y, 5, 5, 1, c);
    rect(g, x, y + 5, 1, 10, c);
    rect(g, x - 5, y + 8, 11, 1, c);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) rect(g, x + s * i, y + 15 + i, 1, 1, c);
    if (wings) for (const s of [-1, 1]) for (let i = 0; i < 7; i++) rect(g, x + s * (4 + i * 2), y + 3 - (i % 3), 2, wings > 1 ? 3 : 2, wings > 1 ? "#6a8ae0" : CRYSTALS[i]!);
  };
  man(150, 88, "#f0c040", 1);
  man(186, 86, "#8ab0f0", 2);
  man(24 * T + 4, 90, "#c06ae0", 0);
  rect(g, 24 * T - 6, 78, 20, 2, "#c06ae0");
  for (let i = 0; i < 12; i++) rect(g, 25.6 * T + Math.cos(i * 0.52) * 9, 88 + Math.sin(i * 0.52) * 9, 2, 2, "#f0604a");
  for (let i = 0; i < 9; i++) rect(g, 25.6 * T - 8 + i * 2, 80 + ((i * 5) % 9) * 2, 2, 2, "#f0a040");
}

function frame(g: Ctx, x: number, y: number, w: number, h: number): void {
  rect(g, x - 2, y + 4, w + 4, h, "rgba(8,2,12,.5)");
  rect(g, x, y, w, h, GOLD[0]);
  rect(g, x + 1, y + 1, w - 2, h - 2, GOLD[2]);
  rect(g, x + 1, y + 1, w - 2, 1, GOLD[4]);
  rect(g, x + 1, y + 1, 1, h - 2, GOLD[3]);
  rect(g, x + 4, y + 4, w - 8, h - 8, GOLD[0]);
  rect(g, x + 5, y + 5, w - 10, h - 10, "#2c1a30");
  ditherRect(g, x + 5, y + 5, w - 10, h - 10, "#54304a", (_a, b) => ((b - y) / h) * 0.9);
  for (const [cx, cy] of [[x, y], [x + w - 6, y], [x, y + h - 6], [x + w - 6, y + h - 6]] as const) rect(g, cx, cy, 6, 6, GOLD[3]);
  rect(g, x + w / 2 - 9, y + h - 3, 18, 6, GOLD[1]);
  rect(g, x + w / 2 - 8, y + h - 2, 16, 4, GOLD[4]);
}

function garland(g: Ctx, w: number): void {
  for (let x = T; x < w - T; x += 4) rect(g, x, 8 + Math.abs(Math.sin(x * 0.021)) * 9, 4, 1, "#1a1222");
  for (let i = 0, x = T + 14; x < w - T; x += 24, i++) {
    const y = 9 + Math.abs(Math.sin(x * 0.021)) * 9, c = CRYSTALS[i % CRYSTALS.length]!;
    for (let k = 0; k < 5; k++) rect(g, x - [1, 3, 3, 2, 1][k]!, y + k * 3, [2, 6, 6, 4, 2][k]!, 3, c);
    rect(g, x - 2, y + 3, 2, 4, "rgba(255,255,255,.65)");
  }
}

function toys(g: Ctx, h: number): void {
  for (const [x, y, c] of [[3.2, 2.4, 0], [3.9, 2.1, 4], [3.5, 3, 6], [22.8, 9.6, 2], [23.5, 9.2, 5], [5, 6.4, 3]] as const) {
    const px = x * T, py = h - y * T;
    rect(g, px - 1, py + 2, 16, 14, "rgba(8,2,12,.4)");
    rect(g, px, py, 14, 14, INK);
    rect(g, px + 1, py + 1, 12, 5, "#fff4e0");
    rect(g, px + 1, py + 6, 12, 7, CRYSTALS[c]!);
    rect(g, px + 5, py + 8, 4, 3, "rgba(255,255,255,.7)");
  }
}

function tea(): HTMLCanvasElement {
  const [c, g] = makeCanvas(36, 44);
  ellipse(g, 18, 39, 13, 4, "rgba(10,2,8,.45)");
  rect(g, 15, 18, 6, 20, INK);
  rect(g, 16, 18, 4, 20, GOLD[1]);
  rect(g, 16, 18, 1, 20, GOLD[3]);
  rect(g, 9, 36, 18, 4, INK);
  rect(g, 10, 36, 16, 3, GOLD[1]);
  ellipse(g, 18, 18, 17, 7, INK);
  ellipse(g, 18, 16, 17, 7, "#f4ead8");
  ellipse(g, 18, 16, 14, 5, "#fffaf0");
  ellipse(g, 12, 14, 6, 3, "#c8d0e0");
  rect(g, 8, 8, 8, 6, "#ffffff");
  rect(g, 9, 8, 6, 2, "#a01c30");
  ellipse(g, 24, 10, 6, 5, "#a02238");
  rect(g, 29, 8, 4, 2, "#a02238");
  rect(g, 22, 3, 4, 3, GOLD[3]);
  return c;
}

function cake(): HTMLCanvasElement {
  const [c, g] = makeCanvas(104, 84);
  rect(g, 4, 44, 96, 36, "rgba(8,2,12,.5)");
  rect(g, 0, 36, 104, 40, "#7a2a4a");
  rect(g, 0, 36, 104, 14, "#f0d8e4");
  for (let x = 0; x < 104; x += 13) ellipse(g, x + 6, 50, 7, 5, "#f0d8e4");
  for (const [y, w, k] of [[24, 60, "#fff4ea"], [10, 40, "#ffe0ea"]] as const) {
    rect(g, 52 - w / 2 - 1, y - 1, w + 2, 18, INK);
    rect(g, 52 - w / 2, y, w, 16, k);
    for (let x = 0; x < w; x += 8) rect(g, 52 - w / 2 + x, y, 6, 5 + ((x * 3) % 7), "#d8304a");
  }
  // Where a slice has gone, and nobody will say who
  rect(g, 66, 24, 10, 16, "#a85a3a");
  for (let i = 0; i < 9; i++) rect(g, 34 + i * 4.4, 2 + (i % 2) * 2, 2, 8, CRYSTALS[i % 8]!);
  rect(g, 8, 32, 12, 5, "#ffffff");
  rect(g, 84, 33, 12, 4, "#ffffff");
  return c;
}

function eye(): HTMLCanvasElement {
  const [c, g] = makeCanvas(34, 58);
  ellipse(g, 17, 53, 14, 4, "rgba(8,2,12,.5)");
  rect(g, 8, 26, 18, 27, INK);
  rect(g, 9, 27, 16, 25, "#8a7c94");
  rect(g, 9, 27, 4, 25, "#b8acc0");
  rect(g, 4, 23, 26, 5, "#5a4c66");
  rect(g, 3, 15, 28, 9, "#7a1430");
  rect(g, 4, 14, 26, 6, "#c0304c");
  for (const x of [2, 29]) rect(g, x, 20, 3, 5, GOLD[3]);
  return c;
}

function bed(): HTMLCanvasElement {
  const [c, g] = makeCanvas(68, 74);
  rect(g, 2, 8, 64, 64, INK);
  rect(g, 3, 9, 62, 62, WOOD[1]);
  rect(g, 3, 9, 62, 3, GOLD[2]);
  rect(g, 8, 16, 52, 52, "#b8283c");
  rect(g, 8, 16, 52, 17, "#fff4f0");
  rect(g, 8, 32, 52, 4, "#fff4f0");
  for (let y = 40; y < 66; y += 9) for (let x = 12; x < 58; x += 9) rect(g, x, y, 3, 3, "#e8606e");
  ellipse(g, 24, 29, 6, 6, "#a8744a");
  rect(g, 18, 34, 12, 11, "#8a5a38");
  rect(g, 20, 27, 8, 2, "#f0604a");
  ellipse(g, 45, 26, 7, 6, "#a8744a");
  ellipse(g, 40, 20, 3, 3, "#a8744a");
  ellipse(g, 50, 20, 3, 3, "#a8744a");
  rect(g, 42, 25, 2, 2, INK);
  rect(g, 47, 25, 2, 2, INK);
  return c;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      const objects: ArtObject[] = [];
      const salon = def.id === SALON;
      const lamps: Array<[number, number, number]> = [], panes: number[] = [];
      if (salon) {
        damask(g, 0, w);
        parquet(g, w, h);
        carpet(g, 6 * T, h - 10 * T, 15 * T, 8 * T);
        for (const x of [5.8, 11.2, 16.4, 22.3]) {
          gothic(g, x * T, 40, 22, 88);
          panes.push(x * T);
        }
        for (const p of SUITS) plinth(g, (p.x + 0.5) * T, h);
        doors(g, 4 * T - 8, false);
        for (const x of [8.5, 19.5, 24.4]) {
          sconce(g, x * T, 44);
          lamps.push([x * T, 64, 110]);
        }
        lamps.push([14 * T, h - 6 * T, 260], [16.5 * T, h - 11.5 * T, 90]);
      } else {
        bricks(g, w, h);
        ellipse(g, 14.5 * T, h - 6 * T, 252, 140, "#1a1020");
        ellipse(g, 14.5 * T, h - 6 * T, 248, 136, "#5a1a4a");
        ring(g, 14.5 * T, h - 6 * T, 232, 124, 3, "#c0386a");
        ring(g, 14.5 * T, h - 6 * T, 190, 98, 2, "#c0386a");
        for (let i = 0; i < 24; i++) rect(g, 14.5 * T + Math.cos(i * 0.262) * 211 - 3, h - 6 * T + Math.sin(i * 0.262) * 111 - 3, 6, 6, CRYSTALS[i % 8]!);
        crayon(g);
        garland(g, w);
        for (const x of FRAMES) frame(g, (x + 0.5) * T - 25, 42, 50, 60);
        frame(g, (BIG_FRAME + 0.5) * T - 74, 34, 148, 76);
        doors(g, 4 * T, false);
        toys(g, h);
        lamps.push([14.5 * T, h - 7.4 * T, 240], [25.5 * T, h - 8.6 * T, 90], [4 * T, h - 9 * T, 130]);
      }
      if (salon) for (const x of panes) drapes(g, x);
      sides(g, w, h);
      for (const p of def.props ?? []) {
        const img = p.sprite === "sis_throne" ? throne() : p.sprite === "sis_tea" ? tea() : p.sprite === "sis_cake" ? cake() : p.sprite === "sis_eye" ? eye() : bed();
        const foot = (def.height - p.y) * T - 4, x = (p.x + (p.w ?? 1) / 2) * T;
        objects.push({ img, x: Math.round(x - img.width / 2), y: foot - img.height, w: img.width, h: img.height, baseY: foot });
      }
      const glow = puff(256, salon ? "255,196,120" : "255,170,200");
      return {
        background,
        objects,
        bgColor: "#0e060e",
        drawUnder(c: Ctx, _now: number, v: ViewRect): void {
          const dark = mood.minute < 6 * 60 || mood.minute >= 18.5 * 60 ? 1 : 0;
          for (const x of panes) if (x > v.minX - 40 && x < v.maxX + 40) pane(c, x, 40, 22, 88, dark, mood.day % 7 === 5);
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          const all = (a: number, style: string) => {
            c.globalAlpha = a;
            c.fillStyle = style;
            c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
          };
          all(salon ? 0.26 : 0.22, "#160420");
          const lit = 1 - (salon ? 0 : mood.dark);
          c.globalCompositeOperation = "lighter";
          for (const [i, [x, y, r]] of lamps.entries()) {
            if (x + r < v.minX || x - r > v.maxX) continue;
            c.globalAlpha = (0.24 + Math.sin(now * 0.005 + i * 2) * 0.02) * lit;
            c.drawImage(glow, x - r, y - r, r * 2, r * 2);
          }
          c.globalCompositeOperation = "source-over";
          if (!salon && mood.dark > 0) {
            all(mood.dark * 0.95, "#07020a");
            c.globalAlpha = 1;
            for (let i = 0; i < mood.eyes.length; i += 2) for (const s of [-5, 3]) rect(c, mood.eyes[i]! + s, mood.eyes[i + 1]!, 3, 4, "#ff5a6a");
          }
          c.globalAlpha = 1;
        },
      };
    },
  };
}
