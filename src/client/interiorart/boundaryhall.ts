/**
 * "boundaryhall" interior art pack: Touhou University Boundary Hall 3-zone flagship complex:
 *  1. `boundary_hall`      — Grand Atrium: hinoki planks, marble border, giant Hakurei Great Barrier
 *                            wall mural, inlaid Yin-Yang floor medallion, Y-sorted vermilion pillars,
 *                            shimenawa banner, Danmaku console, sitable cedar benches, drifting sakura petals.
 *  2. `boundary_mezzanine` — Sage's Gap Mezzanine: twilight cedar gallery, Yukari's animated blinking
 *                            boundary-gap mural, violet stained-glass windows, grimoire stacks & benches.
 *  3. `boundary_roof`      — Boundary Spire Overlook: 5-tile panoramic Gensokyo horizon (Imperishable
 *                            Full Moon, Mount Youkai, Misty Lake & Scarlet Mansion silhouette), drifting
 *                            twilight clouds, central dark-slate Yin-Yang spire dome & brass telescope.
 *
 * Native 32px/tile 16-bit 3/4 cabinet-oblique pixel art: crisp 1px dark-brown outlines, flat ramps,
 * deterministic static background bake + cheap view-culled animations.
 */
import type { InteriorDef, InteriorPortal, InteriorProp } from "../../shared/interiors";
import {
  box,
  Ctx,
  cylinder,
  ditherRect,
  ellipse,
  hash2,
  hashString,
  hline,
  makeCanvas,
  mulberry32,
  px,
  rect,
  ring,
  textCentered,
  vline,
} from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

// ---------------------------------------------------------------------------------------------
// Touhou University Boundary Hall Palette
// ---------------------------------------------------------------------------------------------
const OUT = "#261914";
const VOID = "#140e12";
const MASS = "#2a1b19";
const VERMILION = ["#ef5a4a", "#cf372e", "#a12420", "#721616", "#4b0d10"];
const GOLD = ["#fef0a5", "#ecc254", "#c5942e", "#8f661c", "#5b3f10"];
const HINOKI = ["#c89862", "#be8e58", "#b4834e", "#aa7945"];
const TWILIGHT_WOOD = ["#5e4b5c", "#544252", "#4a3949", "#403040"];
const MARBLE_A = ["#efe8da", "#e3dac8"];
const MARBLE_B = ["#e7dfd0", "#dad0bc"];
const GROUT = "#c4b9a4";
const PLASTER = ["#f4ecdc", "#e7dcc6", "#d5c6ab", "#b7a68a"];
const PLUM_WALL = ["#3d2c42", "#312236", "#26192b"];
const SLATE = ["#5c687a", "#455062", "#323b4a", "#232934"];
const PAVER = ["#948e88", "#88827c", "#9e9891"];
const PURPLE = ["#e879f9", "#c084fc", "#9333ea", "#6b21a8", "#3b0764"];
const CRIMSON_RUG = ["#a82430", "#8d1c27", "#6f141d"];
const PURPLE_RUG = ["#5b2a78", "#482061", "#35164a"];
const SAKURA = ["#ffd7e4", "#f9a8c4", "#e87aa4", "#c65482"];
const SCROLLS = ["#d64545", "#3b6eb5", "#3c8c5c", "#d9a338", "#8b52b5", "#c86d3b", "#2e7d8a", "#a83c6b"];

type ZoneKind = "atrium" | "mezzanine" | "roof";

function zoneKind(def: InteriorDef): ZoneKind {
  if (def.id === "boundary_mezzanine") return "mezzanine";
  if (def.id === "boundary_roof") return "roof";
  return "atrium";
}

interface Geo {
  def: InteriorDef;
  kind: ZoneKind;
  w: number;
  h: number;
  cell(x: number, y: number): string;
  floor(x: number, y: number): boolean;
  top(y: number): number;
}

function geometry(def: InteriorDef): Geo {
  const w = def.width;
  const h = def.height;
  const cell = (x: number, y: number): string => {
    if (x < 0 || y < 0 || x >= w || y >= h) return " ";
    return def.layout[h - 1 - y][x] ?? " ";
  };
  return {
    def,
    kind: zoneKind(def),
    w,
    h,
    cell,
    floor: (x, y) => {
      const ch = cell(x, y);
      return ch !== "#" && ch !== " ";
    },
    top: (y) => (h - 1 - y) * T,
  };
}

function footprintPx(geo: Geo, p: InteriorProp): { X: number; Y: number; W: number; H: number } {
  const pw = (p.w ?? 1) * T;
  const ph = (p.h ?? 1) * T;
  const X = p.x * T;
  const Y = geo.top(p.y + (p.h ?? 1) - 1);
  return { X, Y, W: pw, H: ph };
}

// ---------------------------------------------------------------------------------------------
// Floors
// ---------------------------------------------------------------------------------------------
function paintHinoki(g: Ctx, x: number, y: number, X: number, Y: number, palette: string[]): void {
  const PL = 128;
  const gx = x * T;
  const seamCol = palette === TWILIGHT_WOOD ? "#2d202e" : "#875c34";
  const grainCol = palette === TWILIGHT_WOOD ? "#382839" : "#9c6e42";
  for (let p = 0; p < 4; p++) {
    const py = Y + p * 8;
    const row = y * 4 + (3 - p);
    const shift = Math.floor(hash2(row, 0, 19) * PL);
    const first = Math.floor((gx - shift) / PL) * PL + shift;
    for (let start = first; start < gx + T; start += PL) {
      const a = Math.max(start, gx);
      const b = Math.min(start + PL, gx + T);
      if (b <= a) continue;
      const plank = Math.floor((start - shift) / PL);
      const tone = palette[Math.floor(hash2(plank, row, 7) * palette.length)];
      rect(g, X + (a - gx), py, b - a, 7, tone);
      if (start >= gx) vline(g, X + (start - gx), py, 7, seamCol);
      const gr = hash2(plank * 11 + x, row, 13);
      if (gr < 0.5) {
        const gy = py + 2 + (Math.floor(gr * 6) % 4);
        const gxa = a + Math.floor(hash2(x, row, 23) * 8);
        const glen = Math.min(b - gxa, 9 + Math.floor(hash2(x, row, 29) * 14));
        if (glen > 2) hline(g, X + (gxa - gx), gy, glen, grainCol);
      }
    }
    hline(g, X, py + 7, T, seamCol);
  }
}

function paintMarble(g: Ctx, x: number, y: number, X: number, Y: number): void {
  const sx = Math.floor(x / 2);
  const sy = Math.floor(y / 2);
  const tone = (sx + sy) & 1 ? MARBLE_A : MARBLE_B;
  rect(g, X, Y, T, T, tone[0]);
  if (x % 2 === 0) vline(g, X, Y, T, GROUT);
  if (y % 2 === 1) hline(g, X, Y, T, GROUT);
  if (hash2(x, y, 41) < 0.25) {
    hline(g, X + 6, Y + 14, 14, tone[1]);
  }
}

function paintCarpet(g: Ctx, geo: Geo, x: number, y: number, X: number, Y: number, rug: string[]): void {
  rect(g, X, Y, T, T, rug[0]);
  // Subtle brocade weave
  for (let yy = 0; yy < T; yy += 8) {
    for (let xx = 0; xx < T; xx += 8) {
      px(g, X + xx + 3, Y + yy + 3, rug[1]);
      px(g, X + xx + 4, Y + yy + 4, rug[1]);
    }
  }
  const n = geo.cell(x, y + 1) === "R";
  const s = geo.cell(x, y - 1) === "R";
  const w = geo.cell(x - 1, y) === "R";
  const e = geo.cell(x + 1, y) === "R";
  if (!n) {
    rect(g, X, Y, T, 2, rug[2]);
    rect(g, X, Y + 2, T, 2, GOLD[1]);
    hline(g, X, Y + 5, T, GOLD[3]);
  }
  if (!s) {
    rect(g, X, Y + T - 2, T, 2, rug[2]);
    rect(g, X, Y + T - 4, T, 2, GOLD[1]);
    hline(g, X, Y + T - 6, T, GOLD[3]);
  }
  if (!w) {
    rect(g, X, Y, 2, T, rug[2]);
    rect(g, X + 2, Y, 2, T, GOLD[1]);
    vline(g, X + 5, Y, T, GOLD[3]);
  }
  if (!e) {
    rect(g, X + T - 2, Y, 2, T, rug[2]);
    rect(g, X + T - 4, Y, 2, T, GOLD[1]);
    vline(g, X + T - 6, Y, T, GOLD[3]);
  }
}

function paintRoofPaver(g: Ctx, x: number, y: number, X: number, Y: number): void {
  const tone = PAVER[Math.floor(hash2(x, y, 53) * PAVER.length)];
  rect(g, X, Y, T, T, tone);
  hline(g, X, Y, T, "#b3ada6");
  vline(g, X, Y, T, "#b3ada6");
  hline(g, X, Y + T - 1, T, "#635f5c");
  vline(g, X + T - 1, Y, T, "#635f5c");
  const r = mulberry32(hashString(`rp${x},${y}`));
  if (r() < 0.28) hline(g, X + 5 + r() * 14, Y + 6 + r() * 18, 7, "#76716c");
  if (r() < 0.14) {
    // Fallen pink sakura petal resting on rooftop stone
    px(g, X + 6 + r() * 18, Y + 6 + r() * 18, SAKURA[1]);
    px(g, X + 7 + r() * 18, Y + 6 + r() * 18, SAKURA[0]);
  }
}

function floorNear(geo: Geo, x: number, y: number): string {
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    const ch = geo.cell(x + dx, y + dy);
    if (ch === "m" || ch === "w" || ch === "r" || ch === "R") return ch;
  }
  return geo.kind === "roof" ? "r" : "w";
}

function paintFloors(g: Ctx, geo: Geo): void {
  const woodPal = geo.kind === "mezzanine" ? TWILIGHT_WOOD : HINOKI;
  const rugPal = geo.kind === "mezzanine" ? PURPLE_RUG : CRIMSON_RUG;
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (!geo.floor(x, y)) continue;
      const X = x * T;
      const Y = geo.top(y);
      const ch = geo.cell(x, y);
      const mat = ch === "X" || ch === "D" ? floorNear(geo, x, y) : ch;
      if (mat === "m") paintMarble(g, x, y, X, Y);
      else if (mat === "R") paintCarpet(g, geo, x, y, X, Y, rugPal);
      else if (mat === "r") paintRoofPaver(g, x, y, X, Y);
      else paintHinoki(g, x, y, X, Y, woodPal);

      // Exit doormat detail on 'D' tiles
      if (ch === "D") {
        box(g, X + 2, Y + 6, T - 4, T - 10, "#991b1b", GOLD[2]);
        hline(g, X + 5, Y + 10, T - 10, GOLD[1]);
        hline(g, X + 5, Y + T - 9, T - 10, GOLD[1]);
      }
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Walls & Panoramic Rooftop Horizon (Mount Youkai, Imperishable Moon & Misty Lake!)
// ---------------------------------------------------------------------------------------------
function paintWalls(g: Ctx, geo: Geo, northH: number): Set<string> {
  const faceTiles = new Set<string>();
  const isMezz = geo.kind === "mezzanine";
  const isRoof = geo.kind === "roof";

  // 1. Identify north-facing wall faces (vertical band immediately above walkable floor)
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (geo.cell(x, y) !== "#") continue;
      // Check if floor exists within northH tiles directly south
      let dist = 0;
      for (let d = 1; d <= northH; d++) {
        if (geo.floor(x, y - d)) {
          dist = d;
          break;
        }
      }
      if (dist > 0) {
        faceTiles.add(`${x},${y}`);
        const X = x * T;
        const Y = geo.top(y);
        if (isRoof) {
          // Low dark-slate Japanese roof parapet on row dist===1; rows 2..northH become the Gensokyo sky vista!
          if (dist === 1) {
            rect(g, X, Y, T, T, "#1e1b2e");
            // Carved stone & vermilion roof balustrade along bottom 20px
            rect(g, X, Y + 12, T, 20, SLATE[2]);
            rect(g, X, Y + 12, T, 4, VERMILION[1]);
            hline(g, X, Y + 11, T, OUT);
            hline(g, X, Y + 16, T, VERMILION[3]);
            // Decorative rail posts
            for (const px0 of [2, 15, 28]) {
              rect(g, X + px0, Y + 16, 3, 14, VERMILION[2]);
              px(g, X + px0 + 1, Y + 10, GOLD[0]);
            }
            hline(g, X, Y + T - 2, T, SLATE[3]);
            hline(g, X, Y + T - 1, T, OUT);
          }
        } else {
          // Traditional Japanese Shinto-Academic timber & plaster / twilight plum wall!
          if (isMezz) {
            rect(g, X, Y, T, T, PLUM_WALL[1]);
            // Vertical dark timber wainscot beams
            if (x % 2 === 0) {
              rect(g, X, Y, 3, T, "#211524");
              vline(g, X + 3, Y, T, "#4e3956");
            }
            if (dist === 1) {
              // Lower carved wood dado + gold trim
              rect(g, X, Y + 18, T, 14, "#241628");
              hline(g, X, Y + 17, T, GOLD[2]);
              hline(g, X, Y + 18, T, GOLD[0]);
              hline(g, X, Y + T - 1, T, OUT);
            } else if (dist === northH) {
              // Upper vermilion & gold cornice frieze
              rect(g, X, Y, T, 8, MASS);
              rect(g, X, Y + 8, T, 4, VERMILION[2]);
              hline(g, X, Y + 12, T, GOLD[1]);
              hline(g, X, Y + 13, T, OUT);
            }
          } else {
            // Atrium: warm cream Japanese shikkui plaster framed by vermilion & dark cedar beams
            rect(g, X, Y, T, T, PLASTER[0]);
            // Subtle architectural timber posts framing the cream shikkui plaster wall
            if (x % 4 === 0 && dist >= 2) {
              rect(g, X + 13, Y, 6, T, "#6c422a");
              vline(g, X + 13, Y, T, OUT);
              vline(g, X + 18, Y, T, OUT);
            }
            if (dist === 1) {
              // Lower dark hinoki wainscot + vermilion chair rail + brass stud line
              rect(g, X, Y + 18, T, 14, "#5a3622");
              hline(g, X, Y + 16, T, VERMILION[1]);
              hline(g, X, Y + 17, T, VERMILION[3]);
              hline(g, X, Y + 20, T, "#73472e");
              hline(g, X, Y + T - 1, T, OUT);
              if (x % 2 === 0) rect(g, X + 14, Y + 23, 3, 3, GOLD[1]);
            } else if (dist === northH) {
              // Ceiling timber frieze + vermilion beam
              rect(g, X, Y, T, 7, MASS);
              rect(g, X, Y + 7, T, 5, VERMILION[1]);
              hline(g, X, Y + 7, T, VERMILION[0]);
              hline(g, X, Y + 12, T, GOLD[2]);
              hline(g, X, Y + 13, T, OUT);
            } else {
              hline(g, X, Y, T, PLASTER[1]);
            }
          }
        }
      } else {
        // Side/south solid wall cap
        const X = x * T;
        const Y = geo.top(y);
        if (isRoof) {
          // Outer slate rooftop tile trim around east/west/south edges
          rect(g, X, Y, T, T, SLATE[3]);
          if (geo.floor(x, y + 1)) {
            // South parapet top rim
            rect(g, X, Y, T, 6, VERMILION[2]);
            hline(g, X, Y, T, OUT);
            hline(g, X, Y + 6, T, OUT);
          } else if (geo.floor(x - 1, y)) {
            rect(g, X, Y, 6, T, VERMILION[2]);
            vline(g, X, Y, T, OUT);
            vline(g, X + 6, Y, T, OUT);
          } else if (geo.floor(x + 1, y)) {
            rect(g, X + T - 6, Y, 6, T, VERMILION[2]);
            vline(g, X + T - 6, Y, T, OUT);
            vline(g, X + T - 1, Y, T, OUT);
          }
        } else {
          rect(g, X, Y, T, T, MASS);
          if (geo.floor(x, y + 1)) {
            hline(g, X, Y, T, VERMILION[2]);
            hline(g, X, Y + 1, T, GOLD[3]);
          }
          if (geo.floor(x - 1, y)) vline(g, X, Y, T, OUT);
          if (geo.floor(x + 1, y)) vline(g, X + T - 1, Y, T, OUT);
        }
      }
    }
  }
  return faceTiles;
}

/**
 * Paint the sweeping 5-tile-tall Gensokyo Twilight Panorama across the north horizon of `boundary_roof`:
 *  - Twilight violet -> dusk rose -> warm sunset amber sky with twinkling stars
 *  - Luminous Imperishable Full Moon with subtle crater shading & silver halo
 *  - Distant Mount Youkai peak (with Moriya Shrine summit lantern & waterfall ribbon!)
 *  - Shimmering Misty Lake with the silhouette of Scarlet Devil Mansion on the western shore!
 */
function paintGensokyoSkyline(g: Ctx, geo: Geo): void {
  const W = geo.w * T;
  const skyH = 4 * T + 12; // rows above the vermilion balustrade

  // 1. Stepped twilight sky bands (crisp 16-bit palette, zero muddy gradients)
  const bands: Array<[number, number, string]> = [
    [0, 26, "#161630"],
    [26, 48, "#231e44"],
    [48, 70, "#3a2954"],
    [70, 90, "#63385d"],
    [90, 108, "#9b4f62"],
    [108, 124, "#cf7a63"],
    [124, skyH, "#edb178"],
  ];
  for (const [y0, y1, col] of bands) {
    rect(g, 0, y0, W, y1 - y0, col);
    if (y0 > 0) ditherRect(g, 0, y0 - 4, W, 6, col, (_x, yy) => (yy - (y0 - 4)) / 6);
  }

  // 2. Crisp pixel stars in upper twilight sky
  const rng = mulberry32(hashString("gensokyo_sky"));
  for (let i = 0; i < 64; i++) {
    const sx = Math.floor(rng() * W);
    const sy = Math.floor(rng() * 64);
    const bright = rng() > 0.65;
    px(g, sx, sy, bright ? "#fffbe8" : "#c7c4e8");
    if (bright && rng() > 0.5) {
      px(g, sx - 1, sy, "#9e9ad0");
      px(g, sx + 1, sy, "#9e9ad0");
    }
  }

  // 3. Imperishable Full Moon (iconic TH08 homage!)
  const moonX = Math.round(W * 0.74);
  const moonY = 38;
  ellipse(g, moonX, moonY, 27, 27, "rgba(255, 245, 200, 0.14)");
  ellipse(g, moonX, moonY, 21, 21, "rgba(255, 248, 215, 0.24)");
  ellipse(g, moonX, moonY, 16, 16, "#fef8d4");
  ellipse(g, moonX - 3, moonY - 3, 12, 12, "#fffdf0");
  // Delicate pixel lunar maria
  ellipse(g, moonX + 4, moonY + 2, 5, 4, "#e6dcaf");
  ellipse(g, moonX - 5, moonY + 5, 4, 3, "#e6dcaf");
  ellipse(g, moonX + 2, moonY - 6, 3, 2, "#ece3bc");

  // 4. Far mountain range + Mount Youkai (NE/center-right)
  const horizonY = skyH - 22;
  const ridgeTopAt = (x: number): number => {
    const ridgeFar =
      Math.sin(x * 0.011 + 0.6) * 10 +
      Math.sin(x * 0.029) * 4 +
      Math.exp(-Math.pow((x - W * 0.58) / 78, 2)) * 50 +
      Math.exp(-Math.pow((x - W * 0.22) / 65, 2)) * 22;
    return Math.round(horizonY - 12 - ridgeFar);
  };
  for (let x = 0; x < W; x += 2) {
    const topY = ridgeTopAt(x);
    rect(g, x, topY, 2, horizonY - topY, "#362b4d");
    rect(g, x, topY, 2, 2, "#6c5686");
  }

  // Moriya Shrine tiny silhouetted torii & warm lantern flush on Mount Youkai's exact summit!
  const peakX = Math.round(W * 0.58);
  const peakY = ridgeTopAt(peakX);
  rect(g, peakX - 6, peakY - 7, 12, 2, "#c83834");
  rect(g, peakX - 4, peakY - 5, 2, 6, "#c83834");
  rect(g, peakX + 2, peakY - 5, 2, 6, "#c83834");
  px(g, peakX, peakY - 2, "#fef08a");

  // Waterfall silver mist ribbon descending Mount Youkai from below the western shoulder
  const fallX = peakX - 20;
  const fallStart = ridgeTopAt(fallX) + 4;
  for (let wy = fallStart; wy < horizonY; wy += 2) {
    const wx = fallX + Math.round(Math.sin(wy * 0.16) * 1.5);
    rect(g, wx, wy, 3, 2, wy % 4 === 0 ? "#cbd5e1" : "#94a3b8");
  }

  // 5. Misty Lake shimmering water band along the bottom of the panorama
  rect(g, 0, horizonY, W, skyH - horizonY, "#2a3b64");
  for (let y = horizonY + 2; y < skyH - 2; y += 3) {
    const tint = y < horizonY + 8 ? "#56618e" : "#3a4f7c";
    for (let x = 8; x < W - 8; x += 28) {
      const len = 10 + Math.floor(hash2(x, y, 71) * 14);
      hline(g, x + (y % 7) * 2, y, len, tint);
    }
  }
  // Golden moon reflection on Misty Lake!
  for (let y = horizonY + 2; y < skyH - 2; y += 2) {
    const spread = 14 - Math.floor((y - horizonY) * 0.3);
    if (spread > 2) {
      hline(g, moonX - spread, y, spread * 2, y % 4 === 0 ? "#fde68a" : "#d4a96a");
    }
  }

  // 6. Distant Scarlet Devil Mansion clock-tower silhouette on NW shore!
  const sdmX = Math.round(W * 0.18);
  const sdmY = horizonY - 20;
  rect(g, sdmX - 24, sdmY + 6, 48, 16, "#2c1a2e");
  rect(g, sdmX - 10, sdmY - 12, 20, 34, "#3b1d32");
  // Pointed gothic spire
  for (let i = 0; i < 10; i++) {
    rect(g, sdmX - 10 + i, sdmY - 12 - i, 20 - i * 2, 1, "#221124");
  }
  // Glowing tiny scarlet mansion windows + clock face
  rect(g, sdmX - 3, sdmY - 5, 6, 6, "#fde68a");
  px(g, sdmX, sdmY - 2, "#221124");
  for (const wx of [-18, -12, 10, 16]) {
    rect(g, sdmX + wx, sdmY + 11, 2, 4, "#fbbf24");
  }
}

function paintWallShadows(g: Ctx, geo: Geo): void {
  for (let y = 0; y < geo.h; y++) {
    for (let x = 0; x < geo.w; x++) {
      if (!geo.floor(x, y)) continue;
      const X = x * T;
      const Y = geo.top(y);
      if (geo.cell(x, y + 1) === "#") {
        rect(g, X, Y, T, 5, "rgba(22, 12, 16, 0.24)");
        rect(g, X, Y + 5, T, 3, "rgba(22, 12, 16, 0.10)");
      }
      if (geo.cell(x - 1, y) === "#") {
        rect(g, X, Y, 4, T, "rgba(22, 12, 16, 0.16)");
      }
    }
  }
}

function paintPortals(g: Ctx, geo: Geo, portals: InteriorPortal[]): void {
  for (const p of portals) {
    if (p.tiles.length === 0) continue;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const t of p.tiles) {
      minX = Math.min(minX, t.x);
      maxX = Math.max(maxX, t.x);
      minY = Math.min(minY, t.y);
      maxY = Math.max(maxY, t.y);
    }
    const X = minX * T;
    const Y = geo.top(maxY);
    const W = (maxX - minX + 1) * T;
    const H = (maxY - minY + 1) * T;

    if (p.to !== "outside") {
      // Ornate hinoki & vermilion staircase / hatch frame
      box(g, X + 2, Y + 2, W - 4, H - 4, "#4a2e20", OUT);
      const steps = 6;
      for (let i = 0; i < steps; i++) {
        const sy = Y + 4 + Math.floor((i * (H - 8)) / steps);
        rect(g, X + 5, sy, W - 10, 3, i % 2 === 0 ? "#c89862" : "#a87644");
        hline(g, X + 5, sy + 3, W - 10, "#3a2216");
      }
      // Vermilion side handrails with brass caps
      rect(g, X + 2, Y + 2, 3, H - 4, VERMILION[1]);
      rect(g, X + W - 5, Y + 2, 3, H - 4, VERMILION[1]);
      px(g, X + 3, Y + 3, GOLD[0]);
      px(g, X + W - 4, Y + 3, GOLD[0]);
      // Subtle directional label
      const up = p.id.startsWith("to_") || p.id.startsWith("up_");
      textCentered(g, up ? "UP" : "DOWN", X + W / 2, Y + H / 2 - 2, GOLD[0], 1);
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Floor Decals (Hakurei Yin-Yang Seal Medallion & Yukari Gap Eye Floor Seal)
// ---------------------------------------------------------------------------------------------
function paintYinYangMedallion(g: Ctx, X: number, Y: number, W: number, H: number): void {
  const cx = X + W / 2;
  const cy = Y + H / 2;
  const R = Math.min(W, H) / 2 - 4;

  // Outer carved brass & crimson octagonal-feel double ring
  ellipse(g, cx, cy, R, R, GOLD[3]);
  ellipse(g, cx, cy, R - 2, R - 2, GOLD[1]);
  ellipse(g, cx, cy, R - 5, R - 5, CRIMSON_RUG[1]);
  ring(g, cx, cy, R - 6, R - 6, 2, GOLD[0]);
  ellipse(g, cx, cy, R - 10, R - 10, MARBLE_A[0]);

  // Eight-trigram compass ticks around the ring
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const tx = Math.round(cx + Math.cos(a) * (R - 7));
    const ty = Math.round(cy + Math.sin(a) * (R - 7));
    rect(g, tx - 1, ty - 1, 3, 3, GOLD[0]);
  }

  // Pixel-exact Hakurei Yin-Yang Orb inside!
  const yr = R - 14;
  ellipse(g, cx, cy, yr, yr, "#fdf8ee");
  // Crimson right/top half
  for (let yy = Math.ceil(cy - yr); yy <= Math.floor(cy + yr); yy++) {
    for (let xx = Math.ceil(cx - yr); xx <= Math.floor(cx + yr); xx++) {
      const dx = xx - cx;
      const dy = yy - cy;
      if (dx * dx + dy * dy <= yr * yr && dx >= 0) {
        px(g, xx, yy, VERMILION[1]);
      }
    }
  }
  ellipse(g, cx, cy - yr / 2, yr / 2, yr / 2, VERMILION[1]);
  ellipse(g, cx, cy + yr / 2, yr / 2, yr / 2, "#fdf8ee");
  ellipse(g, cx, cy - yr / 2, Math.max(3, Math.round(yr * 0.16)), Math.max(3, Math.round(yr * 0.16)), "#fdf8ee");
  ellipse(g, cx, cy + yr / 2, Math.max(3, Math.round(yr * 0.16)), Math.max(3, Math.round(yr * 0.16)), VERMILION[1]);
  ring(g, cx, cy, yr, yr, 2, GOLD[2]);
}

function paintGapFloorSeal(g: Ctx, X: number, Y: number, W: number, H: number): void {
  const cx = X + W / 2;
  const cy = Y + H / 2;
  const rx = W / 2 - 4;
  const ry = H / 2 - 4;
  ring(g, cx, cy, rx, ry, 3, PURPLE[2]);
  ring(g, cx, cy, rx - 5, ry - 5, 2, GOLD[1]);
  ellipse(g, cx, cy, rx - 10, ry - 10, "rgba(59, 7, 100, 0.45)");
  ring(g, cx, cy, rx - 14, ry - 14, 1, PURPLE[0]);
}

// ---------------------------------------------------------------------------------------------
// Wall Decorations (Giant Hakurei Barrier Mural, Yukari's Gap Mural, Shimenawa, Stained Glass!)
// ---------------------------------------------------------------------------------------------
const WALL_PAINTERS: Record<string, (g: Ctx, X: number, Y: number, W: number, H: number, p: InteriorProp) => void> = {
  /** Giant 8-tile-wide Hakurei Great Barrier Mural across the Atrium north wall! */
  mural_hakurei_barrier(g, X, Y, W) {
    const mh = 66;
    const my = Y - 42;
    // Ornate cedar & gold frame
    box(g, X + 2, my, W - 4, mh, "#1b1628", OUT);
    box(g, X + 5, my + 3, W - 10, mh - 6, "#261e3d", GOLD[2]);
    const ix = X + 7;
    const iy = my + 5;
    const iw = W - 14;
    const ih = mh - 10;

    // Dawn-to-twilight painted fresco sky
    rect(g, ix, iy, iw, 14, "#24224a");
    rect(g, ix, iy + 14, iw, 12, "#583566");
    rect(g, ix, iy + 26, iw, 12, "#b55264");
    rect(g, ix, iy + 38, iw, ih - 38, "#e89c6a");

    // Crimson sun on left + crescent moon on right (Reimu & Yukari / Gensokyo duality!)
    const cx = ix + Math.floor(iw / 2);
    ellipse(g, ix + 34, iy + 22, 11, 11, "#ef4444");
    ellipse(g, ix + 34, iy + 22, 7, 7, "#fca5a5");
    ellipse(g, ix + iw - 34, iy + 18, 9, 9, "#fef08a");
    ellipse(g, ix + iw - 30, iy + 16, 7, 7, "#24224a");

    // Mount Youkai + rolling hills silhouette
    for (let dx = 0; dx < iw; dx += 2) {
      const h1 =
        6 +
        Math.exp(-Math.pow((dx - iw * 0.25) / 28, 2)) * 16 +
        Math.exp(-Math.pow((dx - iw * 0.72) / 36, 2)) * 22;
      rect(g, ix + dx, iy + ih - Math.round(h1), 2, Math.round(h1), "#2b2140");
    }

    // Centerpiece: Vermilion Hakurei Torii Gate + Golden Boundary Rings!
    ring(g, cx, iy + 26, 22, 22, 1, GOLD[0]);
    ring(g, cx, iy + 26, 28, 18, 1, "rgba(232, 121, 249, 0.7)");
    // Torii gate
    rect(g, cx - 18, iy + 15, 36, 3, "#1a1418");
    rect(g, cx - 16, iy + 18, 32, 3, VERMILION[0]);
    rect(g, cx - 13, iy + 24, 26, 2, VERMILION[1]);
    rect(g, cx - 10, iy + 21, 3, 28, VERMILION[1]);
    rect(g, cx + 7, iy + 21, 3, 28, VERMILION[1]);
    // Tiny Yin-Yang jewel floating under the Torii crossbeam
    ellipse(g, cx, iy + 32, 5, 5, "#ffffff");
    ellipse(g, cx + 1, iy + 32, 4, 4, VERMILION[0]);
    px(g, cx - 2, iy + 32, "#ffffff");
    px(g, cx + 2, iy + 32, "#ffffff");

    // Drifting pink sakura petals painted across the fresco
    const rng = mulberry32(hashString("mural_petals"));
    for (let i = 0; i < 24; i++) {
      const px0 = ix + 6 + Math.floor(rng() * (iw - 12));
      const py0 = iy + 6 + Math.floor(rng() * (ih - 14));
      px(g, px0, py0, SAKURA[i % 2]);
      px(g, px0 + 1, py0, SAKURA[0]);
    }

    // Golden plaque underneath mural
    box(g, cx - 54, my + mh - 1, 108, 11, "#3a2319", GOLD[2]);
    textCentered(g, "GREAT HAKUREI BARRIER", cx, my + mh + 2, GOLD[0], 1);
  },

  /** Sacred braided Shimenawa rope + white zigzag gohei streamers */
  wall_shimenawa(g, X, Y, W) {
    const sy = Y - 38;
    for (let dx = 4; dx < W - 4; dx++) {
      const t = (dx - 4) / (W - 8);
      const sag = Math.round(Math.sin(t * Math.PI) * 7);
      const thick = 3 + Math.round(Math.sin(t * Math.PI) * 3);
      rect(g, X + dx, sy + sag, 1, thick, dx % 4 < 2 ? GOLD[1] : GOLD[2]);
      px(g, X + dx, sy + sag, GOLD[0]);
      px(g, X + dx, sy + sag + thick, OUT);
    }
    // Hanging white zigzag gohei streamers
    for (const frac of [0.22, 0.5, 0.78]) {
      const gx = X + Math.round(W * frac);
      const gy = sy + 7;
      for (let k = 0; k < 4; k++) {
        rect(g, gx + (k % 2 === 0 ? -2 : 0), gy + k * 3, 4, 3, "#ffffff");
        px(g, gx + (k % 2 === 0 ? -3 : 4), gy + k * 3 + 1, OUT);
      }
    }
  },

  /** Yukari Yakumo's signature Boundary Gap Mural (animated eye blinks in drawUnder!) */
  mural_yukari_gap(g, X, Y, W) {
    const cx = X + W / 2;
    const cy = Y - 14;
    // Deep void almond-shaped rift
    ellipse(g, cx, cy, 42, 18, OUT);
    ellipse(g, cx, cy, 39, 15, "#1a0628");
    ring(g, cx, cy, 38, 14, 2, PURPLE[2]);
    // Crimson ribbon bows tied along the gap edges (iconic Yukari motif!)
    for (const [rx, ry] of [[-32, -9], [32, -9], [-28, 10], [28, 10], [0, -14], [0, 14]]) {
      rect(g, cx + rx - 4, cy + ry - 2, 9, 4, VERMILION[0]);
      rect(g, cx + rx - 1, cy + ry - 1, 3, 2, "#fef2f2");
    }
  },

  /** Violet-and-gold arched stained-glass window */
  wall_window_gap(g, X, Y, W) {
    const wx = X + 5;
    const wy = Y - 36;
    const ww = W - 10;
    const wh = 44;
    box(g, wx, wy, ww, wh, "#1e1b4b", GOLD[2]);
    // Glowing moonlit violet panes
    rect(g, wx + 3, wy + 3, ww - 6, wh - 6, "#581c87");
    rect(g, wx + 5, wy + 5, ww - 10, 14, "#a855f7");
    rect(g, wx + 5, wy + 21, ww - 10, 14, "#7e22ce");
    // Mullion cross + golden diamond center
    vline(g, wx + Math.floor(ww / 2), wy + 3, wh - 6, OUT);
    hline(g, wx + 3, wy + 19, ww - 6, OUT);
    rect(g, wx + Math.floor(ww / 2) - 2, wy + 17, 5, 5, GOLD[0]);
  },
};

// ---------------------------------------------------------------------------------------------
// Y-Sorted 3/4 Pixel-Art Objects (Pillars, Danmaku Console, Spire Dome, Benches, Lanterns, etc.)
// ---------------------------------------------------------------------------------------------
interface ObjectSprite {
  c: HTMLCanvasElement;
  dx: number;
  dy: number;
}

const OBJECT_PAINTERS: Record<string, (p: InteriorProp) => ObjectSprite> = {
  /** Tall Y-sorted Vermilion Lacquered Shrine Pillar (characters walk cleanly behind it!) */
  pillar_vermilion() {
    const [c, g] = makeCanvas(28, 76);
    // Stone & brass octagonal base plinth
    box(g, 2, 62, 24, 12, SLATE[1], OUT);
    rect(g, 4, 64, 20, 4, SLATE[0]);
    box(g, 5, 56, 18, 7, GOLD[1], OUT);
    hline(g, 6, 57, 16, GOLD[0]);
    // Cylindrical vermilion shaft
    rect(g, 6, 12, 16, 44, OUT);
    cylinder(g, 7, 13, 14, 42, VERMILION);
    // Gold ornamental ring band
    rect(g, 6, 22, 16, 4, GOLD[2]);
    hline(g, 7, 23, 14, GOLD[0]);
    // Bracketed shrine capital
    box(g, 2, 2, 24, 11, VERMILION[2], OUT);
    hline(g, 3, 3, 22, VERMILION[0]);
    box(g, 4, 10, 20, 4, GOLD[1], OUT);
    return { c, dx: 2, dy: -74 };
  },

  /** Glowing Vermilion & Brass Spell-Card Danmaku Practicum Arcade Console */
  danmaku_console() {
    const [c, g] = makeCanvas(44, 52);
    // Wooden shrine-arcade cabinet body
    box(g, 4, 8, 36, 42, VERMILION[2], OUT);
    rect(g, 6, 10, 32, 38, VERMILION[1]);
    box(g, 6, 2, 32, 8, GOLD[1], OUT);
    textCentered(g, "SPELL", 22, 4, OUT, 1);
    // Dark CRT / arcane crystal screen with miniature glowing bullet spiral!
    box(g, 9, 13, 26, 18, "#0f172a", OUT);
    px(g, 22, 18, "#f43f5e");
    for (const [bx, by, col] of [
      [15, 17, "#38bdf8"], [29, 17, "#38bdf8"], [13, 22, "#facc15"], [31, 22, "#facc15"],
      [18, 25, "#e879f9"], [26, 25, "#e879f9"], [22, 27, "#ffffff"],
    ] as const) {
      rect(g, bx, by, 2, 2, col);
    }
    // Control deck with joystick & red/blue buttons
    box(g, 6, 32, 32, 9, "#3a2216", OUT);
    rect(g, 12, 34, 3, 5, "#94a3b8");
    rect(g, 11, 32, 5, 3, "#ef4444");
    rect(g, 23, 35, 3, 3, "#facc15");
    rect(g, 28, 35, 3, 3, "#38bdf8");
    // Gold coin slot
    box(g, 18, 43, 8, 5, GOLD[2], OUT);
    return { c, dx: -6, dy: -50 };
  },

  /** Carved Hinoki Ledger & Incident Desk */
  ledger_desk(p) {
    const wPx = (p.w ?? 2) * T;
    const [c, g] = makeCanvas(wPx, 42);
    box(g, 2, 14, wPx - 4, 26, "#6d4226", OUT);
    rect(g, 4, 16, wPx - 8, 12, "#a8723f");
    hline(g, 4, 16, wPx - 8, "#c89862");
    box(g, 6, 28, wPx - 12, 10, "#502f1b", OUT);
    // Open chronicle scroll + inkstone + red hanko seal
    box(g, 10, 17, 18, 10, "#fffbf0", "#8b7355");
    hline(g, 12, 19, 14, "#64748b");
    hline(g, 12, 22, 11, "#64748b");
    px(g, 24, 24, "#dc2626");
    if (wPx >= 60) {
      box(g, wPx - 22, 18, 10, 8, "#1e293b", OUT);
      rect(g, wPx - 14, 15, 2, 6, "#d97706"); // brush
    }
    return { c, dx: 0, dy: -40 };
  },

  /** Prismriver Koto & Brass Gramophone Jukebox Stand */
  koto_jukebox() {
    const [c, g] = makeCanvas(40, 48);
    box(g, 5, 20, 30, 26, "#5c341f", OUT);
    rect(g, 7, 22, 26, 22, "#7d482a");
    box(g, 9, 25, 22, 15, GOLD[2], OUT);
    for (let y = 27; y < 38; y += 3) hline(g, 11, y, 18, "#3a2216");
    // Brass horn on top
    box(g, 15, 13, 10, 8, GOLD[1], OUT);
    ellipse(g, 21, 9, 9, 6, GOLD[1]);
    ellipse(g, 22, 9, 6, 4, GOLD[3]);
    px(g, 17, 7, GOLD[0]);
    return { c, dx: -4, dy: -46 };
  },

  /** 2-Seat Sitable Vermilion-Cushioned Cedar Bench (baseY lifted so sitters sort cleanly in front!) */
  shrine_bench(p) {
    const wPx = (p.w ?? 2) * T;
    const [c, g] = makeCanvas(wPx, 36);
    // Backrest cedar slats + vermilion cushion
    box(g, 3, 6, wPx - 6, 12, "#8d5834", OUT);
    hline(g, 5, 8, wPx - 10, "#b87a4b");
    hline(g, 5, 12, wPx - 10, "#6d4022");
    // Seat with plush red shrine cushion
    box(g, 2, 17, wPx - 4, 10, VERMILION[1], OUT);
    hline(g, 4, 19, wPx - 8, VERMILION[0]);
    hline(g, 4, 24, wPx - 8, VERMILION[2]);
    // Legs
    box(g, 4, 26, 6, 9, "#5c361d", OUT);
    box(g, wPx - 10, 26, 6, 9, "#5c361d", OUT);
    return { c, dx: 0, dy: -34 };
  },

  /** Tall Shrine Scroll & Grimoire Bookshelf */
  bookshelf_scrolls(p) {
    const wPx = (p.w ?? 2) * T;
    const [c, g] = makeCanvas(wPx, 58);
    box(g, 2, 2, wPx - 4, 54, "#52301c", OUT);
    hline(g, 4, 4, wPx - 8, "#7d4b2b");
    const rng = mulberry32(hashString(`bs${p.id}`));
    for (let shelf = 0; shelf < 3; shelf++) {
      const sy = 8 + shelf * 15;
      rect(g, 5, sy, wPx - 10, 12, "#2a1710");
      let bx = 6;
      while (bx < wPx - 10) {
        const bw = 3 + Math.floor(rng() * 3);
        const bh = 8 + Math.floor(rng() * 4);
        const col = SCROLLS[Math.floor(rng() * SCROLLS.length)];
        rect(g, bx, sy + 12 - bh, bw, bh, col);
        px(g, bx, sy + 12 - bh + 2, GOLD[0]);
        bx += bw + 1;
      }
      hline(g, 4, sy + 12, wPx - 8, "#7d4b2b");
    }
    return { c, dx: 0, dy: -56 };
  },

  /** Glowing Tall Japanese Paper Lantern Stand (casts warm animated glow in drawOver!) */
  lantern_stand() {
    const [c, g] = makeCanvas(28, 56);
    // Wooden tripod pedestal
    box(g, 7, 46, 14, 8, "#4a2c1c", OUT);
    box(g, 12, 26, 4, 22, "#6b4128", OUT);
    // Warm paper lantern shade with vermilion top & bottom rims
    box(g, 6, 10, 16, 18, "#fff3c4", OUT);
    rect(g, 8, 12, 12, 14, "#fde68a");
    rect(g, 10, 14, 8, 10, "#fffbeb");
    box(g, 5, 6, 18, 5, VERMILION[1], OUT);
    box(g, 5, 27, 18, 4, VERMILION[1], OUT);
    px(g, 13, 4, GOLD[0]);
    px(g, 14, 4, GOLD[0]);
    return { c, dx: 2, dy: -54 };
  },

  /** Potted Blooming Sakura Bonsai Tree */
  sakura_bonsai() {
    const [c, g] = makeCanvas(34, 48);
    // Blue-and-white porcelain planter
    box(g, 8, 34, 18, 12, "#f1f5f9", OUT);
    rect(g, 10, 38, 14, 4, "#3b82f6");
    rect(g, 10, 33, 14, 3, "#5c3d28");
    // Twisted trunk
    rect(g, 15, 22, 4, 12, "#52321e");
    rect(g, 12, 19, 4, 5, "#52321e");
    // Lush pink sakura cloud clusters
    ellipse(g, 17, 14, 13, 9, SAKURA[2]);
    ellipse(g, 13, 12, 9, 7, SAKURA[1]);
    ellipse(g, 21, 13, 8, 6, SAKURA[1]);
    ellipse(g, 16, 9, 8, 5, SAKURA[0]);
    px(g, 11, 10, "#ffffff");
    px(g, 20, 10, "#ffffff");
    return { c, dx: -1, dy: -46 };
  },

  /** Yukari's Lacquered Seminar Desk with Folding Fan & Purple Gap Lantern */
  gap_table(p) {
    const wPx = (p.w ?? 2) * T;
    const [c, g] = makeCanvas(wPx, 42);
    box(g, 2, 14, wPx - 4, 26, "#2c1738", OUT);
    rect(g, 4, 16, wPx - 8, 11, "#4a245e");
    hline(g, 4, 16, wPx - 8, GOLD[1]);
    // Open folding fan
    ellipse(g, 18, 21, 7, 4, "#fef2f2");
    hline(g, 13, 21, 10, VERMILION[0]);
    // Glowing violet lantern orb
    ellipse(g, wPx - 16, 18, 5, 5, PURPLE[1]);
    ellipse(g, wPx - 16, 18, 2, 2, "#ffffff");
    return { c, dx: 0, dy: -40 };
  },

  /** Giant Central Pagoda Spire Dome for the Boundary Spire Overlook Roof (4x3 footprint!) */
  spire_dome(p) {
    const wPx = (p.w ?? 4) * T;
    const hPx = (p.h ?? 3) * T;
    const [c, g] = makeCanvas(wPx + 16, hPx + 64);
    const cx = Math.floor(c.width / 2);
    const base = c.height - 6;

    // Octagonal vermilion drum base
    box(g, cx - 52, base - 38, 104, 34, VERMILION[2], OUT);
    rect(g, cx - 50, base - 36, 100, 30, VERMILION[1]);
    for (let wx = cx - 40; wx <= cx + 32; wx += 18) {
      box(g, wx, base - 30, 10, 16, "#fef08a", OUT);
      rect(g, wx + 2, base - 28, 6, 12, "#fde68a");
    }
    hline(g, cx - 52, base - 39, 104, GOLD[1]);

    // Sweeping dark-slate curved Japanese pagoda roof
    for (let i = 0; i < 42; i++) {
      const t = i / 41;
      const half = Math.round(64 * Math.pow(1 - t, 0.72));
      const ry = base - 38 - i;
      const col = i % 5 === 0 ? SLATE[0] : i < 18 ? SLATE[1] : SLATE[2];
      rect(g, cx - half, ry, half * 2, 2, col);
      px(g, cx - half, ry, OUT);
      px(g, cx + half - 1, ry, OUT);
      // Tile ribs
      for (let rx = -half + 8; rx < half - 6; rx += 10) {
        px(g, cx + rx, ry, SLATE[3]);
      }
    }
    // Upturned eaves gold trim
    rect(g, cx - 64, base - 40, 128, 3, GOLD[2]);
    hline(g, cx - 63, base - 40, 126, GOLD[0]);

    // Golden Yin-Yang Dharma Spire Finial at very top!
    rect(g, cx - 4, base - 94, 8, 16, GOLD[2]);
    ellipse(g, cx, base - 102, 11, 11, GOLD[1]);
    ring(g, cx, base - 102, 11, 11, 2, OUT);
    ellipse(g, cx, base - 102, 7, 7, "#ffffff");
    rect(g, cx, base - 109, 7, 14, "#1e1b4b");
    ellipse(g, cx, base - 105, 3, 3, "#1e1b4b");
    ellipse(g, cx, base - 99, 3, 3, "#ffffff");
    px(g, cx, base - 105, "#ffffff");
    px(g, cx, base - 99, "#1e1b4b");
    rect(g, cx - 1, base - 122, 2, 10, GOLD[0]);

    return { c, dx: -8, dy: -(c.height - 4) };
  },

  /** Brass Rooftop Telescope aimed at Mount Youkai & the Imperishable Moon */
  telescope() {
    const [c, g] = makeCanvas(32, 42);
    // Dark wood tripod
    rect(g, 14, 20, 3, 18, "#52321e");
    rect(g, 9, 28, 3, 12, "#3e2415");
    rect(g, 19, 28, 3, 12, "#3e2415");
    // Angled brass barrel pointing up-right
    for (let i = 0; i < 16; i++) {
      const tx = 8 + i;
      const ty = 22 - Math.round(i * 0.65);
      rect(g, tx, ty - 1, 3, 5, OUT);
      rect(g, tx, ty, 2, 3, i % 4 === 0 ? GOLD[0] : GOLD[1]);
    }
    rect(g, 23, 10, 4, 5, "#bae6fd"); // lens glint
    return { c, dx: 0, dy: -40 };
  },
};

const DECALS = new Set(["medallion_yinyang", "gap_portal_floor"]);

/** All sprite keys supported by the "boundaryhall" art pack (validated by tests/engine.test.ts). */
export const BOUNDARYHALL_SPRITES: ReadonlySet<string> = new Set([
  ...Object.keys(WALL_PAINTERS),
  ...Object.keys(OBJECT_PAINTERS),
  ...DECALS,
]);

function contactShadow(g: Ctx, geo: Geo, p: InteriorProp): void {
  const { X, Y, W, H } = footprintPx(geo, p);
  ellipse(g, X + W / 2 + 2, Y + H - 4, W * 0.44, Math.min(7, 3 + H * 0.05), "rgba(28, 16, 18, 0.25)");
}

function bake(def: InteriorDef): BakedZone {
  const geo = geometry(def);
  const W = geo.w * T;
  const H = geo.h * T;
  const [bg, g] = makeCanvas(W, H);
  rect(g, 0, 0, W, H, VOID);
  paintFloors(g, geo);
  paintWalls(g, geo, geo.kind === "roof" ? 5 : 3);
  if (geo.kind === "roof") paintGensokyoSkyline(g, geo);
  paintWallShadows(g, geo);
  paintPortals(g, geo, def.portals ?? []);

  const props = def.props ?? [];
  const lanterns: Array<{ x: number; y: number; color: string }> = [];
  let gapMuralPos: { cx: number; cy: number } | null = null;
  let oculusCenter: { cx: number; cy: number; rx: number; ry: number } | null = null;

  for (const p of props) {
    if (DECALS.has(p.sprite)) {
      const fp = footprintPx(geo, p);
      if (p.sprite === "medallion_yinyang") {
        paintYinYangMedallion(g, fp.X, fp.Y, fp.W, fp.H);
        oculusCenter = { cx: fp.X + fp.W / 2, cy: fp.Y + fp.H / 2, rx: fp.W / 2, ry: fp.H / 2 };
      } else {
        paintGapFloorSeal(g, fp.X, fp.Y, fp.W, fp.H);
      }
    }
  }

  for (const p of props) {
    const painter = WALL_PAINTERS[p.sprite];
    if (!painter) continue;
    const fp = footprintPx(geo, p);
    painter(g, fp.X, fp.Y, fp.W, fp.H, p);
    if (p.sprite === "mural_yukari_gap") {
      gapMuralPos = { cx: fp.X + fp.W / 2, cy: fp.Y - 14 };
    } else if (p.sprite === "wall_window_gap") {
      // Soft moonlight wash on floor below stained-glass window
      rect(g, fp.X + 4, fp.Y + T, fp.W - 8, 56, "rgba(168, 85, 247, 0.11)");
    }
  }

  const objects: ArtObject[] = [];
  for (const p of props) {
    const painter = OBJECT_PAINTERS[p.sprite];
    if (!painter) continue;
    const sp = painter(p);
    const fp = footprintPx(geo, p);
    if (p.blocks !== false && p.sprite !== "spire_dome") contactShadow(g, geo, p);
    const bottom = fp.Y + fp.H;
    const baseY = p.seats?.length ? bottom - 6 : bottom;
    objects.push({ img: sp.c, x: fp.X + sp.dx, y: bottom + sp.dy, w: sp.c.width, h: sp.c.height, baseY });
    if (p.sprite === "lantern_stand") {
      lanterns.push({ x: fp.X + 16, y: bottom - 34, color: "#fde68a" });
    } else if (p.sprite === "gap_table") {
      lanterns.push({ x: fp.X + fp.W - 16, y: bottom - 22, color: "#e879f9" });
    }
  }

  const stations = def.stations.map((st) => ({ x: st.x * T + 16, y: geo.top(st.y) + 4, accent: st.accent }));
  const kind = geo.kind;

  return {
    background: bg,
    objects,
    bgColor: VOID,
    drawUnder(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void {
      // Yukari's Gap Mural gently blinking golden eye!
      if (gapMuralPos && gapMuralPos.cx >= view.minX - 50 && gapMuralPos.cx <= view.maxX + 50) {
        const blinkCycle = (now * 0.0005) % 6;
        const open = blinkCycle > 0.25;
        const { cx, cy } = gapMuralPos;
        if (open) {
          ctx.fillStyle = "#fef9c3";
          ctx.fillRect(cx - 10, cy - 3, 20, 6);
          ctx.fillRect(cx - 6, cy - 5, 12, 10);
          ctx.fillStyle = "#c026d3";
          ctx.fillRect(cx - 4, cy - 4, 8, 8);
          ctx.fillStyle = "#180820";
          ctx.fillRect(cx - 1, cy - 3, 3, 6);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(cx - 3, cy - 3, 2, 2);
        } else {
          ctx.fillStyle = "#c084fc";
          ctx.fillRect(cx - 9, cy, 18, 1);
        }
      }
      // Drifting twilight clouds across the Gensokyo rooftop panorama!
      if (kind === "roof" && view.minY < 130) {
        for (let i = 0; i < 4; i++) {
          const cx = ((now * 0.005 * (0.55 + i * 0.18) + i * 240) % (W + 140)) - 70;
          const cy = 22 + i * 20;
          ctx.globalAlpha = 0.45;
          ctx.fillStyle = i % 2 === 0 ? "#f3bfa8" : "#c8a4d4";
          ctx.fillRect(Math.round(cx), cy, 48, 4);
          ctx.fillRect(Math.round(cx) + 10, cy - 3, 26, 3);
          ctx.fillRect(Math.round(cx) + 16, cy + 4, 20, 2);
        }
        ctx.globalAlpha = 1;
      }
    },
    drawOver(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void {
      // Golden shrine light shaft + drifting sakura petals over the Atrium Yin-Yang Medallion!
      if (oculusCenter) {
        const l = oculusCenter;
        const top = Math.max(view.minY, l.cy - 220);
        const bot = l.cy + l.ry;
        if (l.cx + l.rx >= view.minX && l.cx - l.rx <= view.maxX && bot >= view.minY && top <= view.maxY) {
          const pulse = 0.5 + 0.5 * Math.sin(now * 0.0011);
          const grad = ctx.createLinearGradient(0, top, 0, bot);
          grad.addColorStop(0, "rgba(255, 240, 210, 0.03)");
          grad.addColorStop(1, `rgba(255, 232, 195, ${(0.04 + 0.025 * pulse).toFixed(3)})`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(l.cx - l.rx * 0.55, top);
          ctx.lineTo(l.cx + l.rx * 0.55, top);
          ctx.lineTo(l.cx + l.rx, bot);
          ctx.lineTo(l.cx - l.rx, bot);
          ctx.closePath();
          ctx.fill();

          // Drifting sakura petals & golden motes
          const span = bot - top;
          for (let i = 0; i < 16; i++) {
            const ph = ((now * 0.000045 * (1 + (i % 4) * 0.25) + i * 0.17) % 1 + 1) % 1;
            const px0 = l.cx + Math.sin(i * 41.3 + now * 0.0009) * l.rx * 0.85;
            const py0 = top + ph * span;
            ctx.fillStyle = i % 3 === 0 ? "#fef08a" : "#fbcfe8";
            ctx.fillRect(Math.round(px0), Math.round(py0), i % 3 === 0 ? 1 : 2, i % 3 === 0 ? 1 : 2);
          }
        }
      }

      // Rooftop drifting sakura petals in evening breeze
      if (kind === "roof") {
        for (let i = 0; i < 14; i++) {
          const px0 = ((now * 0.018 * (0.7 + (i % 4) * 0.2) + i * 97) % (W + 40)) - 20;
          const py0 = 130 + ((now * 0.008 + i * 53) % (H - 150)) + Math.sin(now * 0.002 + i) * 6;
          if (px0 < view.minX || px0 > view.maxX || py0 < view.minY || py0 > view.maxY) continue;
          ctx.fillStyle = i % 2 === 0 ? "#fbcfe8" : "#f9a8d4";
          ctx.fillRect(Math.round(px0), Math.round(py0), 2, 2);
        }
      }

      // Soft flickering lantern halos
      for (const lp of lanterns) {
        if (lp.x < view.minX - 30 || lp.x > view.maxX + 30 || lp.y < view.minY - 30 || lp.y > view.maxY + 30) continue;
        ctx.globalAlpha = 0.16 + 0.04 * Math.sin(now * 0.004 + lp.x);
        ctx.fillStyle = lp.color;
        ctx.beginPath();
        ctx.arc(lp.x, lp.y, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Interactive station sparkles
      for (const st of stations) {
        if (st.x < view.minX - 10 || st.x > view.maxX + 10 || st.y < view.minY - 10 || st.y > view.maxY + 10) continue;
        const s = Math.sin((now * 0.0028 + st.x * 0.01) % (Math.PI * 2));
        if (s < -0.2) continue;
        const bob = Math.round(Math.sin(now * 0.004 + st.x) * 1.5);
        const r = s > 0.6 ? 3 : 2;
        ctx.fillStyle = st.accent;
        ctx.fillRect(Math.round(st.x) - r, Math.round(st.y) + bob, r * 2 + 1, 1);
        ctx.fillRect(Math.round(st.x), Math.round(st.y) + bob - r, 1, r * 2 + 1);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(Math.round(st.x), Math.round(st.y) + bob, 1, 1);
      }
    },
  };
}

export function createArtPack(): ArtPack {
  return { bake };
}
