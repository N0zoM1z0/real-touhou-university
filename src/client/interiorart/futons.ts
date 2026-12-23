/** Lights out: bedding from wall to wall, and a paper wall with the veranda behind it (`pillow_fight.ts` has the rest). */
import type { InteriorDef } from "../../shared/interiors";
import { HATCH, Hush } from "../../shared/pillows";
import { puff } from "./bamboo";
import { mood } from "./mood";
import { ellipse, hash2, makeCanvas, rect, type Ctx } from "./pixel";
import type { ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
export const FUTONS_SPRITES: ReadonlySet<string> = new Set();

const TOP = 30;
const SILL = 128;
const X0 = 64;
const X1 = 576;
const DOOR_X = (HATCH.x + 0.5) * T;
const SHADE = "#8d7440";

const QUILTS = [["#5a78b8", "#40588e", "#dfe8f8"], ["#c0607c", "#94445c", "#f8dfe6"], ["#6a9a70", "#4c7452", "#e2f0dc"]] as const;

function futon(g: Ctx, x: number, y: number, k: number): void {
  const [c, d, f] = QUILTS[k % 3]!;
  rect(g, x + 2, y + 3, 48, 62, "rgba(30,22,40,.35)");
  rect(g, x, y, 48, 62, "#cfc8d4");
  rect(g, x + 1, y + 1, 46, 58, "#f4f0ee");
  const kick = (hash2(k, 3, 9) - 0.5) * 12;
  rect(g, x + 3 + kick * 0.4, y + 20, 44, 40, d);
  rect(g, x + 4 + kick * 0.4, y + 21, 42, 37, c);
  rect(g, x + 4 + kick * 0.4, y + 21, 42, 6, f);
  for (let i = 0; i < 7; i++) rect(g, x + 8 + kick * 0.4 + ((i * 17) % 34), y + 31 + ((i * 11) % 24), 3, 3, f);
}

/** Tall, a hat with a cross on it, a plait, and a lamp in one hand. */
function eirin(g: Ctx, x: number, t: number): void {
  const bob = Math.abs(Math.sin(t * 6)) * 2;
  const y = SILL - 8 - bob;
  rect(g, x - 10, y - 40, 20, 42, SHADE);
  rect(g, x - 14, y - 16, 28, 18, SHADE);
  ellipse(g, x, y - 49, 9, 9, SHADE);
  rect(g, x - 9, y - 66, 18, 10, SHADE);
  rect(g, x - 1, y - 64, 3, 7, "#e4c98a");
  rect(g, x - 3, y - 62, 7, 3, "#e4c98a");
  for (let k = 0; k < 6; k++) rect(g, x - 15 - Math.sin(t * 6 + k) * 1.5, y - 44 + k * 6, 5, 5, SHADE);
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      rect(g, 0, 0, w, h, "#0d0b14");
      // Tatami
      for (let y = SILL; y < 352; y += 32) for (let x = X0; x <= X1; x += 64) {
        const off = ((y / 32) % 2) * 32;
        const px = x + off - 32;
        const l = Math.max(X0, px), r = Math.min(X1, px + 64);
        if (r <= l) continue;
        rect(g, l, y, r - l, 32, "#8c8a5c");
        for (let k = 2; k < 32; k += 3) rect(g, l, y + k, r - l, 1, "#7e7c50");
        rect(g, l, y, r - l, 2, "#33405e");
      }
      rect(g, X1 - 64, SILL, 64, 224, "rgba(0,0,0,.05)");
      for (let i = 0; i < 16; i++) futon(g, X0 + 8 + (i % 8) * 62 + (hash2(i, 1, 4) - 0.5) * 8, 146 + Math.floor(i / 8) * 104 + (hash2(i, 2, 4) - 0.5) * 12, i * 2 + Math.floor(i / 8));
      // Wall at the back
      rect(g, X0 - 8, 0, X1 - X0 + 16, SILL, "#2a1c18");
      rect(g, X0 - 8, TOP - 10, X1 - X0 + 16, 10, "#5a3c28");
      rect(g, X0 - 8, TOP - 10, X1 - X0 + 16, 2, "#80583a");
      for (const x of [X0 - 8, X1]) {
        rect(g, x, 0, 8, 360, "#4a3226");
        rect(g, x, 0, 2, 360, "#6e4c38");
      }
      rect(g, X0 - 8, 352, X1 - X0 + 16, 8, "#4a3226");
      // The way out: a door that was shut a moment ago
      rect(g, 284, 352, 72, 34, "#5a3c28");
      rect(g, 288, 352, 64, 32, "#8a6244");
      rect(g, 288, 352, 64, 3, "#ffd88e");
      const lamp = puff(128, "255,214,140");
      const dim = puff(256, "214,226,255");
      const open = { u: 0 };
      return {
        background,
        objects: [],
        bgColor: "#0d0b14",
        drawUnder(c: Ctx, now: number): void {
          const { hush } = mood;
          const t = now * 0.001;
          const gone = Math.min(1, (now - hush.at) / Math.max(1, hush.ms));
          open.u += ((hush.state === Hush.Look ? 1 : 0) - open.u) * 0.2;
          // Paper with the veranda light behind it
          rect(c, X0, TOP, X1 - X0, SILL - TOP - 4, "#cdb27a");
          rect(c, X0, TOP, X1 - X0, 60, "#d6bd86");
          const far = hush.left ? X0 - 30 : X1 + 30;
          const away = hush.left ? X1 + 30 : X0 - 30;
          let x: number | null = null;
          if (hush.state === Hush.Steps) x = far + (DOOR_X - far) * gone;
          // On past, a good way. And back
          else if (hush.state === Hush.Past) x = DOOR_X + (away - DOOR_X) * 0.45 * Math.sin(gone * Math.PI);
          else if (hush.state === Hush.Fight && hush.at > 0 && now - hush.at < 2600) x = DOOR_X + (away - DOOR_X) * ((now - hush.at) / 2600);
          c.save();
          c.beginPath();
          c.rect(X0, TOP, X1 - X0, SILL - TOP - 4);
          c.clip();
          if (x !== null) {
            c.globalAlpha = 0.5;
            c.drawImage(lamp, x - 70, TOP - 24, 140, 130);
            c.globalAlpha = 1;
            eirin(c, x, t);
          }
          // Bamboo, further off
          c.globalAlpha = 0.16;
          for (let k = 0; k < 11; k++) rect(c, X0 + 24 + k * 48 + Math.sin(t * 0.7 + k) * 3, TOP, 5, 100, "#3a4a30");
          c.globalAlpha = 1;
          c.restore();
          for (let k = 0; k < 8; k++) {
            const px = X0 + k * 64;
            const hatch = px <= DOOR_X && DOOR_X < px + 64;
            const s = hatch ? open.u * 46 : 0;
            if (hatch && open.u > 0.02) {
              rect(c, px, TOP, 64, SILL - TOP - 4, "#18243c");
              ellipse(c, px + 46, TOP + 20, 10, 10, "#f8f0cc");
              rect(c, px, SILL - 26, 64, 22, "#8a6244");
              c.drawImage(lamp, px - 30, TOP - 6, 124, 124);
            }
            for (let j = 1; j < 4; j++) rect(c, px + j * 16 - s, TOP, 1, 74, "#7c5a34");
            for (let j = 1; j < 5; j++) rect(c, px - s, TOP + j * 16, 64, 1, "#7c5a34");
            if (!hatch || open.u < 0.5) rect(c, px, SILL - 26, 64, 20, "#6e4c38");
            rect(c, px - 3, TOP, 6, SILL - TOP, "#5a3c28");
          }
          rect(c, X1 - 3, TOP, 6, SILL - TOP, "#5a3c28");
          rect(c, X0, SILL - 4, X1 - X0, 5, "#4a3226");
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          c.globalAlpha = 0.34;
          c.fillStyle = "#141a44";
          c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
          c.globalCompositeOperation = "lighter";
          c.globalAlpha = 0.22;
          c.drawImage(dim, X0 - 20, SILL - 60, X1 - X0 + 40, 240);
          if (open.u > 0.02) {
            // Straight across everybody's faces
            const sway = Math.sin(now * 0.0016) * 90 * open.u;
            c.globalAlpha = 0.3 * open.u;
            c.fillStyle = "#ffdc96";
            c.beginPath();
            c.moveTo(DOOR_X - 22, SILL);
            c.lineTo(DOOR_X + 22, SILL);
            c.lineTo(DOOR_X + 120 + sway, 352);
            c.lineTo(DOOR_X - 120 + sway, 352);
            c.fill();
          }
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
        },
      };
    },
  };
}
