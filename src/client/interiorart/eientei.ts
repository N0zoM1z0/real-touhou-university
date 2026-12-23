/**
 * Eientei Lunar Clinic & Moonlit Bamboo Pavilion procedural 16-bit pixel-art interior pack.
 *
 * Renders Prof. Eirin Yagokoro & Kaguya Houraisan's traditional Japanese clinic:
 *   - Woven emerald-gold tatami mats with dark indigo brocade borders + polished hinoki engawa runner
 *   - North shoji-screen wall opening onto an Imperishable Full Moon & Bamboo Garden panorama
 *   - Apothecary medicine tansu chests, golden lunar-rabbit byobu screen, Hourai tea brazier & triage desk
 *   - Animated lunar beams, drifting bamboo fireflies & rising herbal tea steam
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";
import { paintPlanks, paintTatamiMat } from "./floors";

const T = 32;

export const EIENTEI_SPRITES: ReadonlySet<string> = new Set([
  "eientei_tansu",
  "eientei_counter",
  "eientei_byobu",
  "eientei_bench",
  "eientei_tea",
  "eientei_gramophone",
]);

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  return [c, g];
}

const ENGAWA = { tones: ["#c69964", "#bd8f5b", "#b08250", "#b88a58"], seam: "#7d5836", grain: "#a3764a" };
const MOON_TATAMI = { rush: "#b8be7c", weave: "#aeb572", cloth: "#2f3d44", thread: "#5b6f78" };


function paintBambooMoonWall(g: CanvasRenderingContext2D, width: number): void {
  const wallH = T * 2;
  const totalW = width * T;
  // Traditional Japanese cedar timber & cream shikkui plaster wall
  g.fillStyle = "#4c3222";
  g.fillRect(0, 0, totalW, wallH);
  g.fillStyle = "#efe6d2";
  g.fillRect(0, 6, totalW, wallH - 12);
  // Cedar crossbeams & timber posts
  g.fillStyle = "#5c3b28";
  g.fillRect(0, 0, totalW, 7);
  g.fillRect(0, wallH - 6, totalW, 6);
  for (let gx = 0; gx < width; gx += 3) {
    g.fillRect(gx * T, 0, 5, wallH);
  }

  // Grand central open shoji veranda window looking out at the Imperishable Full Moon & Bamboo Forest!
  const winX = 4 * T;
  const winW = Math.max(8 * T, (width - 8) * T);
  g.fillStyle = "#3a2216";
  g.fillRect(winX - 4, 6, winW + 8, wallH - 10);
  // Deep indigo lunar night sky
  g.fillStyle = "#16203c";
  g.fillRect(winX, 10, winW, 24);
  g.fillStyle = "#223456";
  g.fillRect(winX, 34, winW, 18);
  // Giant Imperishable Full Moon!
  const moonX = winX + Math.floor(winW * 0.5);
  const moonY = 26;
  g.fillStyle = "rgba(255, 244, 188, 0.25)";
  g.fillRect(moonX - 18, moonY - 14, 36, 28);
  g.fillStyle = "#f8e8a6";
  g.fillRect(moonX - 12, moonY - 11, 24, 22);
  g.fillStyle = "#fff8dc";
  g.fillRect(moonX - 10, moonY - 9, 20, 18);
  // Subtle lunar rabbit silhouette inside the moon!
  g.fillStyle = "#e6cf84";
  g.fillRect(moonX - 3, moonY - 3, 5, 6);
  g.fillRect(moonX - 2, moonY - 7, 2, 4);
  g.fillRect(moonX + 1, moonY - 6, 2, 3);

  // Swaying bamboo forest silhouettes across the garden panorama
  for (let bx = winX + 8; bx < winX + winW - 8; bx += 14) {
    if (Math.abs(bx - moonX) < 16) continue;
    g.fillStyle = "#225838";
    g.fillRect(bx, 10, 4, 42);
    g.fillStyle = "#3a8452";
    g.fillRect(bx + 1, 10, 2, 42);
    for (let ny = 16; ny < 50; ny += 10) {
      g.fillStyle = "#143824";
      g.fillRect(bx, ny, 4, 1);
      g.fillStyle = "#4ea464";
      g.fillRect(bx + 4, ny - 2, 6, 2);
      g.fillRect(bx - 5, ny + 2, 5, 2);
    }
  }
  // Open sliding shoji lattice screens tucked on left and right edges of panorama
  for (const sx of [winX, winX + winW - 28]) {
    g.fillStyle = "#f6eed8";
    g.fillRect(sx, 10, 28, 42);
    g.fillStyle = "#6e4830";
    g.fillRect(sx, 10, 28, 2);
    g.fillRect(sx, 50, 28, 2);
    for (let lx = 0; lx <= 28; lx += 7) g.fillRect(sx + lx, 10, 1, 42);
    for (let ly = 10; ly <= 50; ly += 10) g.fillRect(sx, ly, 28, 1);
  }
}

function paintProp(p: InteriorProp): HTMLCanvasElement {
  const pw = (p.w ?? 1) * T;
  const ph = (p.h ?? 1) * T;
  const padTop = p.sprite === "eientei_tansu" || p.sprite === "eientei_byobu" ? 18 : 10;
  const [c, g] = makeCanvas(pw, ph + padTop);

  if (p.sprite === "eientei_tansu") {
    // Traditional apothecary medicine tansu chest with glowing Hourai elixir bottles
    g.fillStyle = "rgba(0,0,0,0.26)";
    g.fillRect(2, ph + padTop - 4, pw - 4, 4);
    g.fillStyle = "#2e1b12";
    g.fillRect(3, 6, pw - 6, ph + padTop - 10);
    g.fillStyle = "#683e28";
    g.fillRect(5, 8, pw - 10, ph + padTop - 14);
    // Grid of apothecary herb drawers with brass pulls
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const dx = 7 + col * 12;
        const dy = 12 + row * 10;
        g.fillStyle = "#522f1e";
        g.fillRect(dx, dy, 10, 8);
        g.fillStyle = "#e6be58";
        g.fillRect(dx + 4, dy + 3, 2, 2);
      }
    }
    // Glowing red & sapphire Hourai elixir flasks perched on top
    g.fillStyle = "#e04458";
    g.fillRect(10, 1, 5, 6);
    g.fillStyle = "#66c8ff";
    g.fillRect(20, 2, 5, 5);
    g.fillStyle = "#f4dc6c";
    g.fillRect(pw - 18, 1, 5, 6);
  } else if (p.sprite === "eientei_counter") {
    // Eientei Triage & Lunar Pharmacy Desk with mortar, scrolls & herbs
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(2, ph + padTop - 5, pw - 4, 5);
    g.fillStyle = "#3c2418";
    g.fillRect(3, padTop + 2, pw - 6, ph - 6);
    g.fillStyle = "#94643c";
    g.fillRect(5, padTop + 4, pw - 10, ph - 12);
    g.fillStyle = "#b88254";
    g.fillRect(6, padTop + 5, pw - 12, 3);
    // Porcelain mortar & pestle + triage medical scroll
    g.fillStyle = "#f6f2e8";
    g.fillRect(10, padTop + 6, 10, 8);
    g.fillStyle = "#52a868";
    g.fillRect(12, padTop + 8, 6, 3);
    g.fillStyle = "#fbf4dc";
    g.fillRect(pw - 24, padTop + 6, 16, 10);
    g.fillStyle = "#c83848";
    g.fillRect(pw - 22, padTop + 8, 10, 2);
    g.fillStyle = "#3a4868";
    g.fillRect(pw - 22, padTop + 11, 12, 2);
  } else if (p.sprite === "eientei_byobu") {
    // Golden-leaf Japanese folding byobu screen with full moon & bamboo
    g.fillStyle = "rgba(0,0,0,0.22)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#3a2216";
    g.fillRect(4, 2, pw - 8, ph + padTop - 6);
    g.fillStyle = "#e8c468";
    g.fillRect(6, 4, pw - 12, ph + padTop - 10);
    g.fillStyle = "#f6dc8a";
    g.fillRect(8, 6, pw - 16, ph + padTop - 14);
    // Moon + bamboo ink motif
    g.fillStyle = "#fff8dc";
    g.fillRect(pw / 2 - 6, 9, 12, 12);
    g.fillStyle = "#387446";
    g.fillRect(12, 10, 3, 28);
    g.fillRect(pw - 16, 12, 3, 26);
    // Folding panel crease
    g.fillStyle = "#7a5228";
    g.fillRect(pw / 2, 4, 1, ph + padTop - 10);
  } else if (p.sprite === "eientei_bench") {
    // Cedar waiting bench with twin indigo zabuton floor cushions
    g.fillStyle = "rgba(0,0,0,0.22)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#4c2e1e";
    g.fillRect(4, padTop + 7, pw - 8, ph - 11);
    g.fillStyle = "#a67448";
    g.fillRect(6, padTop + 9, pw - 12, ph - 16);
    // Two indigo silk zabuton cushions
    g.fillStyle = "#364c82";
    g.fillRect(8, padTop + 10, 18, 12);
    g.fillRect(pw - 26, padTop + 10, 18, 12);
    g.fillStyle = "#5670b0";
    g.fillRect(10, padTop + 11, 14, 4);
    g.fillRect(pw - 24, padTop + 11, 14, 4);
  } else if (p.sprite === "eientei_tea") {
    // Steaming iron Hourai Herbal Tea brazier
    g.fillStyle = "#482b1c";
    g.fillRect(6, padTop + 10, 20, 18);
    g.fillStyle = "#885636";
    g.fillRect(8, padTop + 12, 16, 14);
    g.fillStyle = "#262830";
    g.fillRect(11, padTop + 6, 10, 10);
    g.fillStyle = "#52c484";
    g.fillRect(14, padTop + 9, 4, 3);
  } else {
    // Bamboo acoustic lunar music box
    g.fillStyle = "#38683e";
    g.fillRect(7, padTop + 8, 18, 20);
    g.fillStyle = "#589c5a";
    g.fillRect(9, padTop + 10, 14, 16);
    g.fillStyle = "#f4dc74";
    g.fillRect(12, padTop + 13, 8, 8);
  }
  return c;
}

/** For patients who came through the bamboo, and for rabbits who are not here. */
function paintBackDoor(g: CanvasRenderingContext2D, x: number): void {
  const box = (dx: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = c;
    g.fillRect(x + dx, y, w, h);
  };
  box(-6, 8, 44, 56, "#3a2216");
  box(-2, 12, 36, 52, "#1b3b33");
  for (const [dx, c] of [[2, "#225838"], [11, "#3a8452"], [22, "#225838"], [29, "#3a8452"]] as const) box(dx, 12, 4, 46, c);
  box(-2, 57, 36, 7, "#8e9c8f");
  for (let k = 0; k < 3; k++) {
    box(-2 + k * 12, 12, 11, 17, "#2c3a6a");
    box(-2 + k * 12, 12, 11, 2, "#46589a");
  }
  // Two ears, in white
  box(12, 17, 2, 8, "#f4f0e6");
  box(17, 17, 2, 8, "#f4f0e6");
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
            g.fillStyle = "#3a2418";
            g.fillRect(px, py, T, T);
            g.fillStyle = "#523524";
            g.fillRect(px + 2, py + 2, T - 4, T - 4);
            continue;
          }
          if (ch === "R") {
            paintPlanks(g, px, py, gx, gy, ENGAWA);
          } else {
            paintTatamiMat(g, px, py, gx, gy, MOON_TATAMI);
            if (ch === "D") {
              g.fillStyle = "#364c82";
              g.fillRect(px + 3, py + 5, T - 6, T - 10);
              g.fillStyle = "#f4dc74";
              g.fillRect(px + 5, py + 7, T - 10, 2);
            }
          }
        }
      }

      paintBambooMoonWall(g, w);
      for (const p of def.portals ?? []) if (p.id === "back") paintBackDoor(g, p.tiles[0]!.x * T);

      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const img = paintProp(p);
        const pw = (p.w ?? 1) * T;
        const x = p.x * T;
        const baseY = (h - p.y) * T;
        const y = baseY - img.height;
        objects.push({ img, x, y, w: pw, h: img.height, baseY: baseY - 2 });
      }

      return {
        background: bg,
        objects,
        bgColor: "#141d26",
        drawOver(ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void {
          const t = now * 0.001;
          ctx.save();
          // Soft lunar moonlight beams from the open bamboo garden veranda
          const alpha = 0.065 + 0.02 * Math.sin(t * 0.6);
          ctx.fillStyle = `rgba(248, 242, 196, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(w * T * 0.35, 56);
          ctx.lineTo(w * T * 0.65, 56);
          ctx.lineTo(w * T * 0.72, 240);
          ctx.lineTo(w * T * 0.28, 240);
          ctx.closePath();
          ctx.fill();
          // Drifting emerald-gold bamboo fireflies
          for (let i = 0; i < 14; i++) {
            const fx = ((i * 73 + Math.sin(t * 0.9 + i) * 28) % (w * T - 64)) + 32;
            const fy = ((i * 47 + Math.cos(t * 0.7 + i * 1.3) * 20) % (h * T - 96)) + 64;
            ctx.fillStyle = i % 2 === 0 ? "#dcf8a8" : "#fff4b8";
            ctx.globalAlpha = 0.35 + 0.3 * Math.sin(t * 2.1 + i);
            ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
          }
          ctx.restore();
        },
      };
    },
  };
}
