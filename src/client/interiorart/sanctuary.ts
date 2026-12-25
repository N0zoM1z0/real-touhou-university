/**
 * Hakurei Shrine Sanctuary bespoke 16-bit pixel-art interior pack ("sanctuary").
 *
 * Handcrafted for `hakurei_shrine`:
 *   - Polished warm hinoki shrine floorboards & crimson-hemmed sanctuary tatami
 *   - North-wall Hakurei Main Altar with braided golden-straw shimenawa, zigzag white shide,
 *     sacred Yin-Yang mirror, vermilion pillars, and flanking open engawa bays overlooking
 *     blooming Hakurei sakura blossoms
 *   - Drifting sakura petals, soft warm sunlight shafts, and sacred altar incense glow
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";
import { FLOOR, FLOOR_MATS } from "../../shared/prayer";
import { paintPlanks, paintTatamiMat } from "./floors";
import { mood } from "./mood";

const T = 32;

export const SANCTUARY_SPRITES: ReadonlySet<string> = new Set([
  "shrine_altar",
  "shrine_saisen",
  "shrine_danmaku_stand",
  "shrine_tea_table",
  "shrine_bench",
  "shrine_lantern",
]);

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  return [c, g];
}

const HINOKI = { tones: ["#c8935c", "#bd8852", "#b88450", "#a67342"], seam: "#7a4e28", grain: "#9c6a3c" };
/** Nobody has seen this side since the place was built. */
const UNDERSIDE = { rush: "#a9c46c", weave: "#98b45c", cloth: "#2d5486", thread: "#e2bc64" };
const SHRINE_TATAMI = { rush: "#c9ba83", weave: "#bfb07a", cloth: "#98272b", thread: "#e2bc64" };


function drawShimenawa(g: CanvasRenderingContext2D, x: number, y: number, w: number): void {
  // Thick braided golden-straw shimenawa sagging gently in center
  for (let i = 0; i < w; i += 2) {
    const t = i / w;
    const sag = Math.round(Math.sin(t * Math.PI) * 7);
    const thick = Math.round(6 + Math.sin(t * Math.PI) * 5);
    g.fillStyle = "#8a6220";
    g.fillRect(x + i, y + sag - 1, 2, thick + 2);
    g.fillStyle = (i >> 2) % 2 === 0 ? "#d9b054" : "#c49638";
    g.fillRect(x + i, y + sag, 2, thick);
    g.fillStyle = "#f2d684";
    g.fillRect(x + i, y + sag + 1, 2, 2);
  }
  // 5 white zigzag shide paper streamers
  for (let k = 0; k < 5; k++) {
    const sx = x + Math.round(((k + 0.5) / 5) * w) - 3;
    const sy = y + Math.round(Math.sin(((k + 0.5) / 5) * Math.PI) * 7) + 8;
    g.fillStyle = "#f8f4ea";
    g.fillRect(sx, sy, 5, 4);
    g.fillRect(sx + 2, sy + 4, 5, 4);
    g.fillRect(sx, sy + 8, 5, 4);
    g.fillRect(sx + 2, sy + 12, 4, 4);
    g.fillStyle = "#d4cbb8";
    g.fillRect(sx + 4, sy + 1, 1, 3);
    g.fillRect(sx + 6, sy + 5, 1, 3);
    g.fillRect(sx + 4, sy + 9, 1, 3);
  }
}

function drawEngawaWindow(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  // Outer vermilion/cedar frame
  g.fillStyle = "#5c2e1c";
  g.fillRect(x - 3, y - 3, w + 6, h + 6);
  // Soft dawn-pink sky & distant Gensokyo hills
  const sky = g.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, "#9cc6e8");
  sky.addColorStop(0.55, "#e6d8de");
  sky.addColorStop(1, "#f4d2cc");
  g.fillStyle = sky;
  g.fillRect(x, y, w, h);

  // Distant green mountain ridge
  g.fillStyle = "#6c8c6c";
  g.fillRect(x, y + h - 18, w, 18);
  g.fillStyle = "#527054";
  g.fillRect(x + 8, y + h - 22, w - 24, 6);

  // Mini distant vermilion torii silhouette
  const tx = x + Math.floor(w * 0.52);
  const ty = y + h - 24;
  g.fillStyle = "#c83834";
  g.fillRect(tx - 10, ty, 20, 3);
  g.fillRect(tx - 8, ty + 5, 16, 2);
  g.fillRect(tx - 6, ty + 3, 2, 14);
  g.fillRect(tx + 4, ty + 3, 2, 14);

  // Blooming Hakurei sakura canopy framing top corners
  const puffs = [
    [x + 6, y + 6, 24, 14],
    [x + 24, y + 4, 22, 12],
    [x + w - 34, y + 5, 28, 15],
    [x + w - 18, y + 14, 16, 12],
  ];
  for (const [bx, by, bw, bh] of puffs) {
    g.fillStyle = "#e892a8";
    g.fillRect(bx, by, bw, bh);
    g.fillStyle = "#f9bfd0";
    g.fillRect(bx + 3, by + 2, bw - 6, bh - 5);
    g.fillStyle = "#ffe4ec";
    g.fillRect(bx + 6, by + 3, bw - 12, 4);
  }

  // Sliding shoji lattice mullions at left & right edges
  g.fillStyle = "#6b3e24";
  g.fillRect(x, y, 10, h);
  g.fillRect(x + w - 10, y, 10, h);
  g.fillStyle = "#f4ebd6";
  for (let sy = y + 3; sy < y + h - 3; sy += 9) {
    g.fillRect(x + 2, sy, 6, 7);
    g.fillRect(x + w - 8, sy, 6, 7);
  }
  // Wooden engawa sill
  g.fillStyle = "#8a5630";
  g.fillRect(x - 4, y + h, w + 8, 5);
  g.fillStyle = "#c48d56";
  g.fillRect(x - 4, y + h, w + 8, 2);
}

function paintSanctuaryNorthWall(g: CanvasRenderingContext2D, W: number): void {
  const wallH = T * 2;
  // Cream plaster + warm hinoki wainscot
  g.fillStyle = "#ece2ca";
  g.fillRect(0, 0, W, wallH);
  g.fillStyle = "#8c5730";
  g.fillRect(0, wallH - 14, W, 14);
  g.fillStyle = "#5c321a";
  g.fillRect(0, 0, W, 6);
  g.fillRect(0, wallH - 15, W, 2);

  // Flanking open sakura engawa windows
  const winW = Math.max(88, Math.floor(W * 0.22));
  drawEngawaWindow(g, T + 8, 10, winW, 40);
  drawEngawaWindow(g, W - T - winW - 8, 10, winW, 40);

  // Central Hakurei Honden Altar Alcove
  const alcW = Math.min(200, Math.floor(W * 0.36));
  const alcX = Math.floor((W - alcW) / 2);
  g.fillStyle = "#3a1e18";
  g.fillRect(alcX, 6, alcW, wallH - 6);
  // Subtle crimson brocade tapestry backdrop
  g.fillStyle = "#7a2024";
  g.fillRect(alcX + 10, 10, alcW - 20, wallH - 16);
  g.fillStyle = "#962a2e";
  g.fillRect(alcX + 16, 14, alcW - 32, wallH - 22);

  // Twin vermilion pillars with golden capitals
  for (const px of [alcX, alcX + alcW - 12]) {
    g.fillStyle = "#b82e2a";
    g.fillRect(px, 4, 12, wallH - 4);
    g.fillStyle = "#d94640";
    g.fillRect(px + 2, 4, 4, wallH - 4);
    g.fillStyle = "#e6bf5e";
    g.fillRect(px - 1, 6, 14, 5);
    g.fillRect(px - 1, wallH - 10, 14, 4);
  }

  // Sacred Yin-Yang Mirror (Shinkyo) centered in alcove
  const mx = Math.floor(W / 2);
  const my = 38;
  g.fillStyle = "#e2bd62";
  g.fillRect(mx - 15, my - 15, 30, 30);
  g.fillStyle = "#f8f4e8";
  g.fillRect(mx - 12, my - 12, 24, 24);
  // Yin-Yang red & white halves
  g.fillStyle = "#c82c32";
  g.fillRect(mx, my - 11, 11, 22);
  g.fillRect(mx - 5, my - 11, 6, 11);
  g.fillStyle = "#f8f4e8";
  g.fillRect(mx - 1, my, 6, 11);
  // Dots
  g.fillStyle = "#f8f4e8";
  g.fillRect(mx + 2, my - 7, 3, 3);
  g.fillStyle = "#c82c32";
  g.fillRect(mx - 4, my + 4, 3, 3);

  // Twin Gohei stands inside alcove
  for (const gx of [alcX + 26, alcX + alcW - 32]) {
    g.fillStyle = "#6c4220";
    g.fillRect(gx + 2, 30, 2, 26);
    g.fillRect(gx - 1, 53, 8, 4);
    g.fillStyle = "#faf6ee";
    g.fillRect(gx - 2, 28, 4, 12);
    g.fillRect(gx + 4, 28, 4, 12);
    g.fillStyle = "#d9d0be";
    g.fillRect(gx - 1, 32, 2, 2);
    g.fillRect(gx + 5, 36, 2, 2);
  }

  // Grand braided shimenawa across the Honden beam
  drawShimenawa(g, alcX + 6, 7, alcW - 12);

  // Hanging red-white shrine paper lanterns flanking the alcove
  for (const lx of [alcX - 24, alcX + alcW + 10]) {
    g.fillStyle = "#2b1b14";
    g.fillRect(lx + 5, 6, 2, 8);
    g.fillRect(lx + 2, 14, 8, 3);
    g.fillStyle = "#f8efe0";
    g.fillRect(lx, 17, 12, 16);
    g.fillStyle = "#cf3430";
    g.fillRect(lx, 17, 12, 4);
    g.fillRect(lx, 29, 12, 4);
    g.fillStyle = "#ffdf8c";
    g.fillRect(lx + 3, 22, 6, 6);
    g.fillStyle = "#2b1b14";
    g.fillRect(lx + 2, 33, 8, 3);
  }
}

function paintCenterYinYangRug(g: CanvasRenderingContext2D, w: number, h: number): void {
  const cx = Math.floor((w * T) / 2);
  const cy = Math.floor((h * T) / 2) + 8;
  // Subtle inlaid golden-crimson medallion in the middle of the tatami floor
  g.fillStyle = "rgba(156, 38, 42, 0.25)";
  g.beginPath();
  g.arc(cx, cy, 34, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(226, 186, 98, 0.55)";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, 32, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(cx, cy, 22, 0, Math.PI * 2);
  g.stroke();
}

// --- Prop sprites ---

function buildShrineAltar(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 18);
  const y0 = 14;
  // Shadow
  g.fillStyle = "rgba(32,16,10,0.28)";
  g.fillRect(3, y0 + 28, T * 2 - 6, 6);
  // Red & black lacquered offering altar table
  g.fillStyle = "#2c1412";
  g.fillRect(4, y0 + 4, T * 2 - 8, 26);
  g.fillStyle = "#9c2424";
  g.fillRect(6, y0 + 6, T * 2 - 12, 22);
  g.fillStyle = "#c83834";
  g.fillRect(4, y0 + 2, T * 2 - 8, 7);
  g.fillStyle = "#e8c264";
  g.fillRect(6, y0 + 11, T * 2 - 12, 2);
  // Central golden Yin-Yang emblem on altar front
  g.fillStyle = "#f2d274";
  g.fillRect(28, y0 + 16, 8, 8);
  g.fillStyle = "#c42c30";
  g.fillRect(32, y0 + 17, 3, 6);
  // Tabletop sacred items: white sake flasks, mochi tray, golden Yin-Yang orb
  g.fillStyle = "#f4efe4";
  g.fillRect(10, y0 - 4, 6, 8);
  g.fillRect(48, y0 - 4, 6, 8);
  g.fillStyle = "#e8c264";
  g.fillRect(26, y0 - 7, 12, 10);
  g.fillStyle = "#f8f4ea";
  g.fillRect(28, y0 - 5, 8, 6);
  g.fillStyle = "#cc2c32";
  g.fillRect(32, y0 - 5, 4, 6);
  // Red-white ofuda slip
  g.fillStyle = "#faf6ee";
  g.fillRect(19, y0 - 2, 5, 6);
  g.fillStyle = "#cc2c32";
  g.fillRect(20, y0 - 1, 3, 2);
  return c;
}

function buildShrineSaisen(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 14);
  const y0 = 12;
  g.fillStyle = "rgba(32,16,10,0.28)";
  g.fillRect(4, y0 + 26, T * 2 - 8, 6);
  // Classic slatted cedar saisen-bako (donation box)
  g.fillStyle = "#4d2c16";
  g.fillRect(6, y0 + 2, T * 2 - 12, 26);
  g.fillStyle = "#8a562c";
  g.fillRect(8, y0 + 4, T * 2 - 16, 22);
  g.fillStyle = "#b07440";
  g.fillRect(6, y0, T * 2 - 12, 9);
  // Slats on top
  for (let x = 10; x < T * 2 - 10; x += 6) {
    g.fillStyle = "#2b160a";
    g.fillRect(x, y0 + 1, 2, 7);
  }
  // Gleaming yen coins & small white sign on front
  g.fillStyle = "#f6d658";
  g.fillRect(22, y0 + 3, 3, 2);
  g.fillRect(36, y0 + 2, 3, 2);
  g.fillStyle = "#efe6d0";
  g.fillRect(20, y0 + 13, 24, 10);
  g.fillStyle = "#4a2a18";
  g.fillRect(24, y0 + 15, 16, 2);
  g.fillRect(26, y0 + 19, 12, 2);
  // Corner iron brackets
  g.fillStyle = "#2c2a2c";
  g.fillRect(6, y0 + 4, 4, 4);
  g.fillRect(T * 2 - 10, y0 + 4, 4, 4);
  g.fillRect(6, y0 + 24, 4, 4);
  g.fillRect(T * 2 - 10, y0 + 24, 4, 4);
  return c;
}

function buildShrineDanmakuStand(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(32,16,10,0.26)";
  g.fillRect(4, y0 + 28, T - 8, 5);
  // Lacquered Spell Card / Talisman Lectern
  g.fillStyle = "#422018";
  g.fillRect(8, y0 + 8, 16, 22);
  g.fillStyle = "#982424";
  g.fillRect(10, y0 + 10, 12, 18);
  g.fillStyle = "#c83834";
  g.fillRect(4, y0 + 2, 24, 10);
  // Floating Spell Card & glowing red-white ofuda above
  g.fillStyle = "#fff8ee";
  g.fillRect(6, y0 - 8, 9, 11);
  g.fillStyle = "#d93438";
  g.fillRect(8, y0 - 6, 5, 7);
  g.fillStyle = "#ffec99";
  g.fillRect(18, y0 - 6, 8, 9);
  g.fillStyle = "#cc2c32";
  g.fillRect(20, y0 - 4, 4, 5);
  return c;
}

function buildShrineTeaTable(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 8);
  const y0 = 8;
  g.fillStyle = "rgba(32,16,10,0.24)";
  g.fillRect(4, y0 + 24, T * 2 - 8, 6);
  // Warm lacquered low chabudai tea table
  g.fillStyle = "#4f2616";
  g.fillRect(8, y0 + 20, 5, 8);
  g.fillRect(T * 2 - 13, y0 + 20, 5, 8);
  g.fillStyle = "#7a3b20";
  g.fillRect(5, y0 + 6, T * 2 - 10, 16);
  g.fillStyle = "#9e522e";
  g.fillRect(7, y0 + 8, T * 2 - 14, 12);
  // Green teapot & steaming teacups
  g.fillStyle = "#4c7a52";
  g.fillRect(14, y0 + 8, 10, 8);
  g.fillStyle = "#6ca070";
  g.fillRect(16, y0 + 7, 6, 4);
  // Teacups
  g.fillStyle = "#efe8d8";
  g.fillRect(28, y0 + 12, 5, 5);
  g.fillRect(48, y0 + 11, 5, 5);
  g.fillStyle = "#72a858";
  g.fillRect(29, y0 + 13, 3, 2);
  g.fillRect(49, y0 + 12, 3, 2);
  // Plate of pink-white sakura mochi
  g.fillStyle = "#e6dfd0";
  g.fillRect(35, y0 + 10, 11, 7);
  g.fillStyle = "#f4a4ba";
  g.fillRect(37, y0 + 11, 4, 4);
  g.fillStyle = "#faf6ee";
  g.fillRect(41, y0 + 12, 4, 4);
  return c;
}

function buildShrineBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 4);
  const y0 = 6;
  g.fillStyle = "rgba(32,16,10,0.22)";
  g.fillRect(4, y0 + 22, T * 2 - 8, 5);
  // Wooden shrine bench draped in crimson festival cloth (mosen)
  g.fillStyle = "#4f2b16";
  g.fillRect(7, y0 + 16, 4, 9);
  g.fillRect(T * 2 - 11, y0 + 16, 4, 9);
  g.fillStyle = "#a82428";
  g.fillRect(4, y0 + 8, T * 2 - 8, 13);
  g.fillStyle = "#cc363a";
  g.fillRect(6, y0 + 9, T * 2 - 12, 8);
  g.fillStyle = "#e6c266";
  g.fillRect(6, y0 + 18, T * 2 - 12, 2);
  // Two embroidered seat cushions
  for (const cx of [12, 38]) {
    g.fillStyle = "#f2e6cf";
    g.fillRect(cx, y0 + 10, 14, 7);
    g.fillStyle = "#d9c4a0";
    g.fillRect(cx + 2, y0 + 12, 10, 3);
  }
  return c;
}

function buildShrineLantern(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(32,16,10,0.24)";
  g.fillRect(7, y0 + 28, 18, 5);
  // Standing wooden & washi andon lantern
  g.fillStyle = "#4d2c18";
  g.fillRect(8, y0 + 24, 16, 6);
  g.fillRect(9, y0 - 2, 14, 26);
  g.fillStyle = "#ffebb4";
  g.fillRect(11, y0 + 1, 10, 18);
  g.fillStyle = "#ffd06c";
  g.fillRect(13, y0 + 6, 6, 8);
  g.fillStyle = "#6e3e20";
  g.fillRect(9, y0 + 9, 14, 2);
  g.fillRect(7, y0 - 4, 18, 4);
  return c;
}

export function createArtPack(): ArtPack {
  const sprites = new Map<string, HTMLCanvasElement>([
    ["shrine_altar", buildShrineAltar()],
    ["shrine_saisen", buildShrineSaisen()],
    ["shrine_danmaku_stand", buildShrineDanmakuStand()],
    ["shrine_tea_table", buildShrineTeaTable()],
    ["shrine_bench", buildShrineBench()],
    ["shrine_lantern", buildShrineLantern()],
  ]);

  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width;
      const h = def.height;
      const W = w * T;
      const H = h * T;
      const [bg, g] = makeCanvas(W, H);

      for (let row = 0; row < h; row++) {
        for (let gx = 0; gx < w; gx++) {
          const ch = def.layout[row]?.[gx] ?? "#";
          const px = gx * T;
          const py = row * T;
          const gy = h - 1 - row;
          if (ch === "#") {
            g.fillStyle = "#3a1e14";
            g.fillRect(px, py, T, T);
          } else if (ch === "R") {
            paintTatamiMat(g, px, py, gx, gy, SHRINE_TATAMI);
          } else {
            paintPlanks(g, px, py, gx, gy, HINOKI);
          }
          if (ch === "D") {
            g.fillStyle = "#9e2428";
            g.fillRect(px + 2, py + 5, T - 4, T - 10);
            g.fillStyle = "#e6c264";
            g.fillRect(px + 4, py + 7, T - 8, 2);
          }
        }
      }

      paintSanctuaryNorthWall(g, W);
      paintCenterYinYangRug(g, w, h);

      // Soft warm edge shadow along east/west walls
      g.fillStyle = "rgba(44, 20, 12, 0.22)";
      g.fillRect(T, T * 2, 6, H - T * 3);
      g.fillRect(W - T - 6, T * 2, 6, H - T * 3);

      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const spr = sprites.get(p.sprite);
        if (!spr) continue;
        const pw = (p.w ?? 1) * T;
        const baseY = (h - p.y) * T;
        const x = Math.round(p.x * T + (pw - spr.width) / 2);
        objects.push({ img: spr, x, y: baseY - spr.height, w: spr.width, h: spr.height, baseY: baseY - 2 });
      }

      // Each mat from below, for when somebody has rolled over it
      const [under, u] = makeCanvas(FLOOR.w * T, FLOOR.h * T);
      for (let i = 0; i < FLOOR_MATS; i++) {
        const c = i % FLOOR.w, r = Math.floor(i / FLOOR.w);
        paintTatamiMat(u, c * T, (FLOOR.h - 1 - r) * T, FLOOR.x + c, FLOOR.y + r, UNDERSIDE);
      }
      const drawUnder = (ctx: CanvasRenderingContext2D, now: number): void => {
        for (let i = 0; i < FLOOR_MATS; i++) {
          const at = mood.turned[i]!;
          if (at === 0) continue;
          const over = Math.min(1, (now - Math.abs(at)) / 340), up = at > 0;
          if (!up && over >= 1) continue;
          const c = i % FLOOR.w, row = FLOOR.h - 1 - Math.floor(i / FLOOR.w);
          const x = (FLOOR.x + c) * T, y = (h - 1 - FLOOR.y - (FLOOR.h - 1) + row) * T;
          const fresh = up === over > 0.5, wide = Math.abs(Math.cos(over * Math.PI)) * T, hop = Math.sin(over * Math.PI) * 9;
          if (over < 1) {
            ctx.fillStyle = "#4a2c1a";
            ctx.fillRect(x, y, T, T);
          }
          if (fresh) ctx.drawImage(under, c * T, row * T, T, T, x + (T - wide) / 2, y - hop, wide, T);
          else ctx.drawImage(bg, x, y, T, T, x + (T - wide) / 2, y - hop, wide, T);
        }
      };

      const drawOver = (ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void => {
        const t = now * 0.001;
        ctx.save();
        // Gentle morning sunlight beams from the two open sakura engawa windows
        const winW = Math.max(88, Math.floor(W * 0.22));
        for (const wx of [T + 14, W - T - winW - 2]) {
          const grad = ctx.createLinearGradient(wx, T * 2, wx + 40, T * 5.2);
          grad.addColorStop(0, "rgba(255, 236, 206, 0.16)");
          grad.addColorStop(1, "rgba(255, 236, 206, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(wx, T * 2);
          ctx.lineTo(wx + winW - 12, T * 2);
          ctx.lineTo(wx + winW + 24, T * 5.2);
          ctx.lineTo(wx + 24, T * 5.2);
          ctx.closePath();
          ctx.fill();
        }

        // Warm pulsing altar mirror & lantern aura
        const pulse = 0.14 + 0.05 * Math.sin(t * 2.1);
        const cx = Math.floor(W / 2);
        const aura = ctx.createRadialGradient(cx, 38, 4, cx, 38, 68);
        aura.addColorStop(0, `rgba(255, 224, 146, ${pulse + 0.08})`);
        aura.addColorStop(1, "rgba(255, 210, 120, 0)");
        ctx.fillStyle = aura;
        ctx.fillRect(cx - 70, 0, 140, 110);

        // Drifting pink Hakurei sakura petals
        for (let i = 0; i < 14; i++) {
          const px = ((i * 89 + t * (10 + (i % 4) * 3)) % (W - T * 2)) + T;
          const py = ((i * 53 + t * (12 + (i % 3) * 4)) % (H - T * 3)) + T * 2;
          const wobble = Math.sin(t * 2.4 + i) * 5;
          ctx.fillStyle = i % 2 === 0 ? "rgba(255, 186, 206, 0.82)" : "rgba(255, 226, 236, 0.78)";
          ctx.fillRect(Math.round(px + wobble), Math.round(py), 3, 2);
        }

        // Soft glowing amber glow on standing lanterns
        for (const p of (def.props ?? []) as InteriorProp[]) {
          if (p.sprite !== "shrine_lantern") continue;
          const lx = p.x * T + 16;
          const ly = (h - 1 - p.y) * T + 8;
          const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36);
          lg.addColorStop(0, `rgba(255, 206, 112, ${0.24 + 0.05 * Math.sin(t * 3 + lx)})`);
          lg.addColorStop(1, "rgba(255, 190, 90, 0)");
          ctx.fillStyle = lg;
          ctx.fillRect(lx - 38, ly - 38, 76, 76);
        }
        ctx.restore();
      };

      return { background: bg, objects, bgColor: "#1f120c", drawUnder, drawOver };
    },
  };
}
