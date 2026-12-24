/**
 * Misty Lake Library (Voile Grand Reading Hall) procedural 16-bit pixel-art interior pack.
 *
 * Renders Prof. Patchouli Knowledge's gothic-scarlet library:
 *   - Herringbone mahogany floor with crimson-and-gold seven-element velvet carpet
 *   - Tall gothic stone-and-mahogany north wall with stained-glass Misty Lake lancet windows
 *     and recessed arcane bookcases glowing with Fire/Water/Wood/Metal/Earth/Sun/Moon tomes
 *   - Animated moonlight stained-glass rays & drifting arcane dust motes
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";
import { paintPlanks } from "./floors";

const T = 32;

export const MISTYLIBRARY_SPRITES: ReadonlySet<string> = new Set([
  "voile_bookshelf",
  "voile_table",
  "voile_bench",
  "voile_podium",
  "voile_gramophone",
  "voile_banner",
]);

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  return [c, g];
}

const SEVEN_ELEMENTS = ["#e04848", "#4898e0", "#54b868", "#e8d264", "#c88848", "#f6f0d8", "#9868d8"];

const OAK = { tones: ["#664232", "#5e3c2d", "#5c3b2c", "#543528"], seam: "#42281e", grain: "#4d3024" };

function paintCrimsonCarpet(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number, isEdgeN: boolean, isEdgeS: boolean, isEdgeW: boolean, isEdgeE: boolean): void {
  g.fillStyle = "#7a1f2e";
  g.fillRect(px, py, T, T);
  // Woven diamond damask motif
  g.fillStyle = "#8e2838";
  for (let y = 2; y < T; y += 8) {
    for (let x = 2; x < T; x += 8) {
      g.fillRect(px + x, py + y, 4, 4);
    }
  }
  g.fillStyle = "#681826";
  if ((gx + gy) % 2 === 0) g.fillRect(px + 12, py + 12, 8, 8);
  // Gold embroidered border along carpet edges
  g.fillStyle = "#dfb458";
  if (isEdgeN) g.fillRect(px, py + 2, T, 2);
  if (isEdgeS) g.fillRect(px, py + T - 4, T, 2);
  if (isEdgeW) g.fillRect(px + 2, py, 2, T);
  if (isEdgeE) g.fillRect(px + T - 4, py, 2, T);
}

function paintGothicNorthWall(g: CanvasRenderingContext2D, width: number): void {
  const wallH = T * 2;
  const totalW = width * T;
  // Deep mahogany wainscoting + dark gothic slate plaster upper wall
  g.fillStyle = "#2b202e";
  g.fillRect(0, 0, totalW, wallH);
  g.fillStyle = "#3a293c";
  g.fillRect(0, 4, totalW, wallH - 24);
  // Mahogany dado panel + gold trim rail
  g.fillStyle = "#4d2e24";
  g.fillRect(0, wallH - 22, totalW, 20);
  g.fillStyle = "#351e18";
  g.fillRect(0, wallH - 2, totalW, 2);
  g.fillStyle = "#c99b44";
  g.fillRect(0, wallH - 23, totalW, 2);
  g.fillRect(0, 3, totalW, 2);

  // Repeating gothic lancet stained-glass windows overlooking moonlit Misty Lake & recessed book bays!
  for (let gx = 1; gx < width - 1; gx++) {
    const px = gx * T;
    if (gx === 4 || gx === Math.floor(width / 2) || gx === width - 5) {
      // Towering Stained-Glass Lancet Window (2 tiles wide centered on gx)
      const wx = px - 8;
      const ww = 48;
      g.fillStyle = "#1d1420";
      g.fillRect(wx - 2, 7, ww + 4, 46);
      // Night Misty Lake sky gradient inside glass
      g.fillStyle = "#1d2c4e";
      g.fillRect(wx, 9, ww, 20);
      g.fillStyle = "#2e4874";
      g.fillRect(wx, 29, ww, 12);
      // Shimmering Misty Lake water reflection
      g.fillStyle = "#4c7aa6";
      g.fillRect(wx, 41, ww, 10);
      g.fillStyle = "#b8dcff";
      g.fillRect(wx + 12, 44, 24, 2);
      // Glowing scarlet-tinted moon or stained-glass rose crest at top
      g.fillStyle = "#f4e6a8";
      g.fillRect(wx + 19, 13, 10, 10);
      g.fillStyle = "#fff8d6";
      g.fillRect(wx + 21, 15, 6, 6);
      // Scarlet stained glass side lancet panels
      g.fillStyle = "#a82e44";
      g.fillRect(wx + 2, 10, 6, 38);
      g.fillRect(wx + ww - 8, 10, 6, 38);
      g.fillStyle = "#df5872";
      g.fillRect(wx + 3, 12, 3, 12);
      g.fillRect(wx + ww - 7, 12, 3, 12);
      // Gothic stone mullions & sill
      g.fillStyle = "#231926";
      g.fillRect(wx + 9, 9, 2, 42);
      g.fillRect(wx + ww - 11, 9, 2, 42);
      g.fillRect(wx, 28, ww, 2);
      g.fillStyle = "#6e5468";
      g.fillRect(wx - 3, 51, ww + 6, 4);
    } else if (gx % 2 === 0 && Math.abs(gx - 4) > 1 && Math.abs(gx - Math.floor(width / 2)) > 1 && Math.abs(gx - (width - 5)) > 1) {
      // Built-in wall bookcase bay glowing with 7-element spellbooks!
      g.fillStyle = "#341e18";
      g.fillRect(px + 2, 10, 28, 42);
      g.fillStyle = "#22120f";
      g.fillRect(px + 4, 12, 24, 38);
      for (let shelf = 0; shelf < 3; shelf++) {
        const sy = 13 + shelf * 12;
        g.fillStyle = "#5c3626";
        g.fillRect(px + 4, sy + 9, 24, 2);
        for (let b = 0; b < 6; b++) {
          const col = SEVEN_ELEMENTS[(gx + shelf * 3 + b) % SEVEN_ELEMENTS.length];
          const bh = 6 + ((gx + b + shelf) % 3);
          g.fillStyle = col;
          g.fillRect(px + 5 + b * 4, sy + 9 - bh, 3, bh);
          g.fillStyle = "#fff4d2";
          g.fillRect(px + 6 + b * 4, sy + 10 - bh, 1, 2);
        }
      }
    }
  }
}

/** One of the bookcases is a door, and somebody has not shut it. There are steps, and it is dark. */
function paintAjar(g: CanvasRenderingContext2D): void {
  const x = 6 * T + 4;
  g.fillStyle = "#1d1420";
  g.fillRect(x - 2, 6, 60, 58);
  for (let i = 0; i < 6; i++) {
    g.fillStyle = `rgb(${70 - i * 9},${54 - i * 7},${78 - i * 9})`;
    g.fillRect(x + i * 3, 58 - i * 8, 36 - i * 3, 6);
  }
  g.fillStyle = "#c08cff";
  g.fillRect(x + 20, 14, 2, 3);
  // The bookcase, swung out towards us
  g.fillStyle = "#22120f";
  g.fillRect(x + 36, 4, 20, 62);
  g.fillStyle = "#5a3222";
  g.fillRect(x + 37, 5, 18, 60);
  for (let s = 0; s < 4; s++) {
    g.fillStyle = "#1f100d";
    g.fillRect(x + 39, 8 + s * 14, 14, 11);
    for (let b = 0; b < 4; b++) {
      g.fillStyle = SEVEN_ELEMENTS[(b * 2 + s) % SEVEN_ELEMENTS.length]!;
      g.fillRect(x + 40 + b * 3, 11 + s * 14 + (b & 1), 2, 8 - (b & 1));
    }
  }
}

function paintProp(p: InteriorProp): HTMLCanvasElement {
  const pw = (p.w ?? 1) * T;
  const ph = (p.h ?? 1) * T;
  const padTop = p.sprite === "voile_bookshelf" || p.sprite === "voile_podium" || p.sprite === "voile_banner" ? 20 : 12;
  const [c, g] = makeCanvas(pw, ph + padTop);

  if (p.sprite === "voile_bookshelf") {
    // Tall 2-tile gothic mahogany arcane bookcase
    g.fillStyle = "rgba(0,0,0,0.28)";
    g.fillRect(2, ph + padTop - 4, pw - 4, 4);
    g.fillStyle = "#281510";
    g.fillRect(2, 2, pw - 4, ph + padTop - 4);
    g.fillStyle = "#5a3222";
    g.fillRect(4, 4, pw - 8, ph + padTop - 8);
    g.fillStyle = "#c99b44";
    g.fillRect(4, 4, pw - 8, 2);
    for (let s = 0; s < 3; s++) {
      const sy = 8 + s * 12;
      g.fillStyle = "#1f100d";
      g.fillRect(6, sy, pw - 12, 10);
      for (let b = 0; b < Math.floor((pw - 14) / 4); b++) {
        const col = SEVEN_ELEMENTS[(b + s * 2 + p.x) % SEVEN_ELEMENTS.length];
        const bh = 7 + ((b + s) % 3);
        g.fillStyle = col;
        g.fillRect(7 + b * 4, sy + 10 - bh, 3, bh);
        g.fillStyle = "#fde68a";
        g.fillRect(8 + b * 4, sy + 11 - bh, 1, 2);
      }
      g.fillStyle = "#72422d";
      g.fillRect(5, sy + 10, pw - 10, 2);
    }
  } else if (p.sprite === "voile_table") {
    // Oak reading table with emerald banker's lamp & open glowing spellbook
    g.fillStyle = "rgba(0,0,0,0.28)";
    g.fillRect(3, ph + padTop - 5, pw - 6, 5);
    g.fillStyle = "#3a2016";
    g.fillRect(4, padTop + 2, pw - 8, ph - 6);
    g.fillStyle = "#7a4932";
    g.fillRect(5, padTop + 3, pw - 10, ph - 12);
    g.fillStyle = "#945d42";
    g.fillRect(6, padTop + 4, pw - 12, 3);
    // Open illuminated grimoire on left
    g.fillStyle = "#f4ead4";
    g.fillRect(10, padTop + 7, 14, 10);
    g.fillStyle = "#b89c78";
    g.fillRect(17, padTop + 7, 1, 10);
    g.fillStyle = "#8a48b8";
    g.fillRect(12, padTop + 9, 4, 2);
    g.fillRect(19, padTop + 10, 4, 2);
    // Classic glowing emerald library lamp on right
    g.fillStyle = "#d8b04c";
    g.fillRect(pw - 20, padTop + 10, 4, 6);
    g.fillStyle = "#2d9c62";
    g.fillRect(pw - 24, padTop + 5, 12, 6);
    g.fillStyle = "#78f2ad";
    g.fillRect(pw - 22, padTop + 9, 8, 2);
  } else if (p.sprite === "voile_bench") {
    // Tufted crimson-velvet 2-seat library reading bench
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#3a1e18";
    g.fillRect(4, padTop + 6, pw - 8, ph - 10);
    g.fillStyle = "#962438";
    g.fillRect(6, padTop + 8, pw - 12, ph - 16);
    g.fillStyle = "#be3850";
    g.fillRect(7, padTop + 9, pw - 14, 4);
    g.fillStyle = "#e6be64";
    g.fillRect(14, padTop + 13, 2, 2);
    g.fillRect(pw - 16, padTop + 13, 2, 2);
  } else if (p.sprite === "voile_podium") {
    // Patchouli's Seven-Element Astrolabe & Grimoire Archive Podium
    g.fillStyle = "rgba(0,0,0,0.3)";
    g.fillRect(4, ph + padTop - 5, pw - 8, 5);
    g.fillStyle = "#2a1622";
    g.fillRect(6, padTop + 2, pw - 12, ph - 6);
    g.fillStyle = "#623048";
    g.fillRect(8, padTop + 4, pw - 16, ph - 12);
    g.fillStyle = "#dfb458";
    g.fillRect(8, padTop + 4, pw - 16, 2);
    // Floating golden astrolabe + violet spellbook
    g.fillStyle = "#f2d672";
    g.fillRect(pw / 2 - 7, 6, 14, 14);
    g.fillStyle = "#341e4a";
    g.fillRect(pw / 2 - 5, 8, 10, 10);
    g.fillStyle = "#b87cf8";
    g.fillRect(pw / 2 - 3, 10, 6, 6);
    g.fillStyle = "#fff8dc";
    g.fillRect(pw / 2 - 1, 12, 2, 2);
  } else if (p.sprite === "voile_gramophone") {
    // Ornate scarlet & brass library gramophone
    g.fillStyle = "#3a1e18";
    g.fillRect(6, padTop + 10, 20, 18);
    g.fillStyle = "#7a3428";
    g.fillRect(8, padTop + 12, 16, 14);
    g.fillStyle = "#e4bc56";
    g.fillRect(14, padTop + 4, 4, 9);
    g.fillRect(10, padTop - 2, 14, 8);
    g.fillStyle = "#fff0a8";
    g.fillRect(12, padTop, 8, 3);
  } else {
    // Scarlet crest banner
    g.fillStyle = "#dfb458";
    g.fillRect(4, 2, 24, 3);
    g.fillStyle = "#8a1e30";
    g.fillRect(6, 5, 20, 32);
    g.fillStyle = "#dfb458";
    g.fillRect(12, 12, 8, 10);
    g.fillStyle = "#fce79e";
    g.fillRect(14, 14, 4, 6);
  }
  return c;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width;
      const h = def.height;
      const [bg, g] = makeCanvas(w * T, h * T);

      const tileAt = (gx: number, gy: number): string => {
        if (gx < 0 || gy < 0 || gx >= w || gy >= h) return "#";
        return def.layout[h - 1 - gy]?.[gx] ?? "#";
      };

      for (let gy = 0; gy < h; gy++) {
        for (let gx = 0; gx < w; gx++) {
          const ch = tileAt(gx, gy);
          const px = gx * T;
          const py = (h - 1 - gy) * T;
          if (ch === " ") continue;
          if (ch === "#") {
            g.fillStyle = "#241822";
            g.fillRect(px, py, T, T);
            g.fillStyle = "#3a2736";
            g.fillRect(px + 1, py + 1, T - 2, T - 2);
            continue;
          }
          paintPlanks(g, px, py, gx, gy, OAK);
          if (ch === "R") {
            paintCrimsonCarpet(
              g, px, py, gx, gy,
              tileAt(gx, gy + 1) !== "R",
              tileAt(gx, gy - 1) !== "R",
              tileAt(gx - 1, gy) !== "R",
              tileAt(gx + 1, gy) !== "R",
            );
          } else if (ch === "D") {
            g.fillStyle = "#962438";
            g.fillRect(px + 2, py + 4, T - 4, T - 8);
            g.fillStyle = "#e6be64";
            g.fillRect(px + 4, py + 6, T - 8, 2);
            g.fillRect(px + 4, py + T - 8, T - 8, 2);
          }
        }
      }

      paintGothicNorthWall(g, w);
      paintAjar(g);

      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const img = paintProp(p);
        const pw = (p.w ?? 1) * T;
        const x = p.x * T;
        const baseY = (h - p.y) * T;
        const y = baseY - img.height;
        objects.push({ img, x, y, w: pw, h: img.height, baseY: baseY - 2 });
      }

      const winXs = [4 * T + 16, Math.floor(w / 2) * T + 16, (w - 5) * T + 16];

      return {
        background: bg,
        objects,
        bgColor: "#140d16",
        drawOver(ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void {
          const t = now * 0.001;
          ctx.save();
          // Soft crimson & moonlit stained-glass shafts slanting onto the reading carpet
          for (let i = 0; i < winXs.length; i++) {
            const wx = winXs[i];
            const alpha = 0.055 + 0.02 * Math.sin(t * 0.7 + i * 1.4);
            ctx.fillStyle = i === 1 ? `rgba(214, 228, 255, ${alpha})` : `rgba(244, 152, 188, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(wx - 22, 54);
            ctx.lineTo(wx + 22, 54);
            ctx.lineTo(wx + 54, 220);
            ctx.lineTo(wx - 4, 220);
            ctx.closePath();
            ctx.fill();
          }
          // Drifting seven-element arcane dust motes
          for (let i = 0; i < 18; i++) {
            const mx = ((i * 89 + t * (6 + (i % 4) * 2)) % (w * T - 64)) + 32;
            const my = ((i * 53 + Math.sin(t * 0.8 + i) * 18) % (h * T - 96)) + 64;
            ctx.fillStyle = SEVEN_ELEMENTS[i % SEVEN_ELEMENTS.length];
            ctx.globalAlpha = 0.38 + 0.25 * Math.sin(t * 1.8 + i);
            ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
          }
          ctx.restore();
        },
      };
    },
  };
}
