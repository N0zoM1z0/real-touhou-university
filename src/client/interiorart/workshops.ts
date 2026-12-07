/**
 * Forest of Magic & Youkai Mountain Workshops bespoke 16-bit pixel-art pack ("workshops").
 *
 * Distinct handcrafted Touhou interiors selected by `def.id`:
 *   - `seven_day_lab`  : Marisa's Forest-of-Magic witch cottage & spellcraft lab with glowing
 *                        golden Star-Pentacle / Mini-Hakkero floor circle, hanging glowing
 *                        mushrooms, crooked shelves of "borrowed" grimoires & bubbling cauldron
 *   - `kappa_workshop` : Nitori's Genbu Hydro-Engineering Lab with flowing blue Genbu waterwheel
 *                        trench, pinned Hisoutensoku mecha blueprint, copper steam pipes & CRT rigs
 *   - `tengu_press`    : Aya's Bunbunmaru Newsroom & Printing Press with red-string scoop wall,
 *                        hanging drying newspapers, iron rotary press & Youkai Mountain windows
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

export const WORKSHOPS_SPRITES: ReadonlySet<string> = new Set([
  // Seven-Day Lab (Marisa's Witch Cottage)
  "witch_cauldron",
  "witch_hakkero_bench",
  "witch_book_pile",
  "witch_broom_rack",
  "witch_bench",
  // Kappa Hydro-Engineering Workshop (Nitori)
  "kappa_crt_terminal",
  "kappa_workbench",
  "kappa_cucumber_crate",
  "kappa_danmaku_rig",
  "kappa_bench",
  // Tengu Press & Bunbunmaru Newsroom (Aya)
  "tengu_press_machine",
  "tengu_camera_tripod",
  "tengu_scoop_desk",
  "tengu_news_stack",
  "tengu_bench",
]);

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  return [c, g];
}

function hash(x: number, y: number, s = 0): number {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) & 255;
}

// --- Floor painters ---

function paintPlankFloor(
  g: CanvasRenderingContext2D,
  px: number,
  py: number,
  gx: number,
  gy: number,
  base: string,
  hi: string,
  lo: string,
  seam: string,
): void {
  g.fillStyle = base;
  g.fillRect(px, py, T, T);
  for (let row = 0; row < 4; row++) {
    const ry = py + row * 8;
    const tone = hash(gx, gy * 4 + row, 7);
    g.fillStyle = tone < 85 ? hi : tone > 175 ? lo : base;
    g.fillRect(px, ry, T, 7);
    g.fillStyle = seam;
    g.fillRect(px, ry + 7, T, 1);
    const sx = ((gx * 11 + row * 13) & 15) + 7;
    g.fillRect(px + sx, ry, 1, 7);
  }
}

function paintKappaSlate(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number, metalBay: boolean): void {
  if (metalBay) {
    g.fillStyle = "#485866";
    g.fillRect(px, py, T, T);
    g.fillStyle = "#566878";
    g.fillRect(px + 2, py + 2, T - 4, T - 4);
    g.fillStyle = "#323e4a";
    g.fillRect(px, py + T - 1, T, 1);
    g.fillRect(px + T - 1, py, 1, T);
    // Corner rivets
    g.fillStyle = "#7c92a4";
    g.fillRect(px + 3, py + 3, 2, 2);
    g.fillRect(px + T - 5, py + 3, 2, 2);
    g.fillRect(px + 3, py + T - 5, 2, 2);
    g.fillRect(px + T - 5, py + T - 5, 2, 2);
  } else {
    paintPlankFloor(g, px, py, gx, gy, "#6d5846", "#7d6652", "#5d4a3a", "#3d3026");
  }
}

function paintRunnerCarpet(
  g: CanvasRenderingContext2D,
  px: number,
  py: number,
  gx: number,
  gy: number,
  bgCol: string,
  trimCol: string,
  dotCol: string,
): void {
  g.fillStyle = bgCol;
  g.fillRect(px, py, T, T);
  g.fillStyle = trimCol;
  g.fillRect(px, py, T, 2);
  g.fillRect(px, py + T - 2, T, 2);
  if ((gx + gy) % 2 === 0) {
    g.fillStyle = dotCol;
    g.fillRect(px + 14, py + 14, 4, 4);
  }
}

// --- North Wall Painters ---

function paintSevenDayNorthWall(g: CanvasRenderingContext2D, W: number): void {
  const wallH = T * 2;
  // Rustic dark-wood witch cottage wall
  g.fillStyle = "#3a2520";
  g.fillRect(0, 0, W, wallH);
  g.fillStyle = "#4d3228";
  for (let y = 8; y < wallH; y += 10) {
    g.fillRect(0, y, W, 8);
  }
  g.fillStyle = "#261612";
  g.fillRect(0, 0, W, 6);
  g.fillRect(0, wallH - 5, W, 5);

  // Two starry Forest of Magic windows
  for (const wx of [T + 14, W - T - 86]) {
    g.fillStyle = "#221410";
    g.fillRect(wx - 3, 10, 78, 42);
    g.fillStyle = "#16203c";
    g.fillRect(wx, 13, 72, 36);
    // Dark forest pine silhouettes
    g.fillStyle = "#1c362e";
    g.fillRect(wx + 4, 30, 18, 19);
    g.fillRect(wx + 24, 24, 20, 25);
    g.fillRect(wx + 48, 28, 20, 21);
    // Glowing Forest of Magic fireflies & stars
    g.fillStyle = "#fff4a8";
    g.fillRect(wx + 12, 18, 2, 2);
    g.fillRect(wx + 38, 16, 2, 2);
    g.fillRect(wx + 58, 20, 2, 2);
    g.fillStyle = "#7cf2d8";
    g.fillRect(wx + 20, 36, 2, 2);
    g.fillRect(wx + 46, 38, 2, 2);
    // Window crossbars
    g.fillStyle = "#5a3a28";
    g.fillRect(wx + 35, 13, 3, 36);
    g.fillRect(wx, 30, 72, 3);
  }

  // Central crooked "borrowed" grimoire bookshelf & Marisa's witch emblem banner
  const cx = Math.floor(W / 2);
  const bx = cx - 96;
  const bw = 192;
  g.fillStyle = "#2a1812";
  g.fillRect(bx, 8, bw, wallH - 12);
  g.fillStyle = "#5c3926";
  g.fillRect(bx + 3, 11, bw - 6, wallH - 17);
  const bookCols = ["#c43438", "#3468b4", "#2e8452", "#d8a83c", "#8a42b4", "#c46234"];
  for (let row = 0; row < 3; row++) {
    const sy = 15 + row * 14;
    g.fillStyle = "#2e1a12";
    g.fillRect(bx + 5, sy + 11, bw - 10, 3);
    for (let x = bx + 7; x < bx + bw - 12; x += 7) {
      if (Math.abs(x - cx) < 20 && row < 2) continue; // Space for center Hakkero crest
      const col = bookCols[(x + row * 3) % bookCols.length]!;
      const bh = 8 + ((x + row) % 3);
      g.fillStyle = col;
      g.fillRect(x, sy + (11 - bh), 5, bh);
      g.fillStyle = "#f2dca0";
      g.fillRect(x + 1, sy + (11 - bh) + 2, 3, 1);
    }
  }
  // Golden Mini-Hakkero Octagon Crest mounted in center
  g.fillStyle = "#1c1424";
  g.fillRect(cx - 16, 15, 32, 26);
  g.fillStyle = "#f4ce58";
  g.fillRect(cx - 12, 18, 24, 20);
  g.fillStyle = "#32224c";
  g.fillRect(cx - 8, 21, 16, 14);
  g.fillStyle = "#fff6c2";
  g.fillRect(cx - 4, 25, 8, 6);

  // Hanging glowing blue & violet Forest of Magic mushrooms along ceiling beam
  const mushXs = [bx - 22, bx + 18, bx + bw - 26, bx + bw + 14];
  for (let i = 0; i < mushXs.length; i++) {
    const mx = mushXs[i]!;
    g.fillStyle = "#c8b490";
    g.fillRect(mx + 2, 6, 1, 8);
    g.fillStyle = i % 2 === 0 ? "#5ce6ff" : "#d878ff";
    g.fillRect(mx - 2, 14, 9, 5);
    g.fillStyle = "#ffffff";
    g.fillRect(mx, 15, 2, 2);
    g.fillStyle = "#e8dcc4";
    g.fillRect(mx + 1, 19, 3, 4);
  }
}

function paintSevenDayStarCircle(g: CanvasRenderingContext2D, w: number, h: number): void {
  const cx = Math.floor((w * T) / 2);
  const cy = Math.floor((h * T) / 2) + 8;
  // Golden Master-Spark pentagram / octagon chalk magic circle on the wooden floor
  g.strokeStyle = "rgba(246, 208, 92, 0.52)";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, 56, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = "rgba(176, 128, 255, 0.42)";
  g.beginPath();
  g.arc(cx, cy, 46, 0, Math.PI * 2);
  g.stroke();

  // 5-pointed star inside
  g.strokeStyle = "rgba(255, 224, 118, 0.56)";
  g.lineWidth = 1.5;
  g.beginPath();
  for (let i = 0; i <= 5; i++) {
    const idx = (i * 2) % 5;
    const a = (idx / 5) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * 44;
    const py = cy + Math.sin(a) * 44;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.stroke();
}

function paintKappaNorthWall(g: CanvasRenderingContext2D, W: number): void {
  const wallH = T * 2;
  // Industrial stone-and-timber kappa dam wall
  g.fillStyle = "#364652";
  g.fillRect(0, 0, W, wallH);
  g.fillStyle = "#455866";
  for (let y = 6; y < wallH - 12; y += 12) {
    for (let x = (y % 24 === 6 ? 0 : 12); x < W; x += 24) {
      g.fillRect(x + 1, y + 1, 22, 10);
    }
  }
  // Upper copper steam pipes with brass valves running across the workshop
  g.fillStyle = "#b8683a";
  g.fillRect(0, 7, W, 6);
  g.fillStyle = "#e0925c";
  g.fillRect(0, 8, W, 2);
  for (let x = 44; x < W - 40; x += 96) {
    g.fillStyle = "#e2bd54";
    g.fillRect(x, 5, 8, 10);
    g.fillStyle = "#c83834";
    g.fillRect(x + 2, 15, 4, 4);
  }

  // Left: Genbu Waterfall Intake Window & Spinning Wooden Waterwheel
  const wx = T + 10;
  g.fillStyle = "#1e2a34";
  g.fillRect(wx - 2, 16, 86, 36);
  g.fillStyle = "#2c78a8";
  g.fillRect(wx, 18, 82, 32);
  g.fillStyle = "#68c2ec";
  for (let fx = wx + 8; fx < wx + 76; fx += 12) {
    g.fillRect(fx, 18, 5, 32);
  }
  // Wooden waterwheel on right side of intake
  g.fillStyle = "#6e4220";
  g.fillRect(wx + 50, 22, 24, 24);
  g.fillStyle = "#a66c3a";
  g.fillRect(wx + 53, 25, 18, 18);
  g.fillStyle = "#2c78a8";
  g.fillRect(wx + 57, 29, 10, 10);
  g.fillStyle = "#e6c45c";
  g.fillRect(wx + 60, 32, 4, 4);

  // Center: Giant Blue Hisoutensoku Mecha Blueprint Board!
  const cx = Math.floor(W / 2);
  const bx = cx - 82;
  g.fillStyle = "#6e4826";
  g.fillRect(bx - 4, 15, 168, 42);
  g.fillStyle = "#1a468c";
  g.fillRect(bx, 18, 160, 36);
  // Blueprint grid lines
  g.fillStyle = "rgba(130, 198, 255, 0.25)";
  for (let gx = bx + 16; gx < bx + 160; gx += 16) g.fillRect(gx, 18, 1, 36);
  for (let gy = 26; gy < 54; gy += 10) g.fillRect(bx, gy, 160, 1);
  // White blueprint technical drawing of Hisoutensoku giant silhouette + schematics
  g.fillStyle = "#d8f0ff";
  // Mecha torso & head
  g.fillRect(cx - 10, 21, 20, 6);
  g.fillRect(cx - 16, 28, 32, 14);
  g.fillRect(cx - 24, 29, 6, 14);
  g.fillRect(cx + 18, 29, 6, 14);
  g.fillRect(cx - 12, 43, 9, 9);
  g.fillRect(cx + 3, 43, 9, 9);
  // Side schematic diagrams & text lines
  g.fillRect(bx + 10, 23, 36, 2);
  g.fillRect(bx + 10, 28, 28, 2);
  g.fillRect(bx + 10, 34, 34, 12);
  g.fillStyle = "#1a468c";
  g.fillRect(bx + 12, 36, 30, 8);
  g.fillStyle = "#d8f0ff";
  g.fillRect(bx + 116, 23, 34, 2);
  g.fillRect(bx + 116, 28, 26, 2);
  g.fillRect(bx + 120, 34, 24, 14);
  g.fillStyle = "#52c4ff";
  g.fillRect(bx + 124, 38, 16, 6);

  // Right: Tool pegboard & green kappa backpack rack
  const rx = W - T - 96;
  g.fillStyle = "#5c3e26";
  g.fillRect(rx, 18, 84, 34);
  g.fillStyle = "#8a6640";
  g.fillRect(rx + 3, 21, 78, 28);
  // Wrenches, gears, gauges
  g.fillStyle = "#c8d4de";
  g.fillRect(rx + 10, 25, 4, 18);
  g.fillRect(rx + 8, 24, 8, 4);
  g.fillRect(rx + 22, 27, 4, 16);
  g.fillStyle = "#e2bd54";
  g.fillRect(rx + 36, 26, 12, 12);
  g.fillStyle = "#2c3a44";
  g.fillRect(rx + 39, 29, 6, 6);
  // Green kappa shell backpack & cucumber jar
  g.fillStyle = "#368a4c";
  g.fillRect(rx + 56, 25, 18, 18);
  g.fillStyle = "#54b86a";
  g.fillRect(rx + 59, 28, 12, 12);

  // Flowing blue Genbu Hydro-Canal Trench along the base of the north wall
  g.fillStyle = "#26323c";
  g.fillRect(T, wallH - 11, W - T * 2, 11);
  g.fillStyle = "#2c82b8";
  g.fillRect(T + 2, wallH - 9, W - T * 2 - 4, 7);
  g.fillStyle = "#6ed2fa";
  for (let x = T + 10; x < W - T - 14; x += 26) {
    g.fillRect(x, wallH - 7, 12, 2);
  }
}

function paintTenguNorthWall(g: CanvasRenderingContext2D, W: number): void {
  const wallH = T * 2;
  // Crisp editorial plaster & ink-stained cedar trim
  g.fillStyle = "#e8dfc6";
  g.fillRect(0, 0, W, wallH);
  g.fillStyle = "#6b4228";
  g.fillRect(0, wallH - 12, W, 12);
  g.fillStyle = "#3d2214";
  g.fillRect(0, 0, W, 6);
  g.fillRect(0, wallH - 13, W, 2);

  // Flanking Youkai Mountain Autumn Windows (crimson maple leaves & peaks)
  for (const wx of [T + 10, W - T - 86]) {
    g.fillStyle = "#4d2a18";
    g.fillRect(wx - 3, 10, 78, 40);
    const sky = g.createLinearGradient(0, 12, 0, 48);
    sky.addColorStop(0, "#7eb4e4");
    sky.addColorStop(1, "#f2d6b4");
    g.fillStyle = sky;
    g.fillRect(wx, 12, 72, 36);
    // Mountain peaks
    g.fillStyle = "#5a6c7a";
    g.fillRect(wx, 32, 72, 16);
    g.fillStyle = "#768a98";
    g.fillRect(wx + 12, 26, 26, 12);
    // Crimson autumn maple foliage
    g.fillStyle = "#c8382c";
    g.fillRect(wx + 2, 13, 24, 12);
    g.fillStyle = "#e66634";
    g.fillRect(wx + 50, 14, 20, 11);
    // Lattice
    g.fillStyle = "#5c341e";
    g.fillRect(wx + 35, 12, 2, 36);
    g.fillRect(wx, 29, 72, 2);
  }

  // Central Red-String Scoop Wall & Hanging Drying Bunbunmaru Papers
  const cx = Math.floor(W / 2);
  const bx = cx - 94;
  const bw = 188;
  g.fillStyle = "#5a3820";
  g.fillRect(bx - 3, 10, bw + 6, 42);
  g.fillStyle = "#b88a56";
  g.fillRect(bx, 13, bw, 36);
  // Pinned photo cards & headlines
  const pins: Array<[number, number, number, number, string]> = [
    [bx + 10, 17, 26, 18, "#f8f4e8"],
    [bx + 48, 24, 30, 20, "#f4ebd6"],
    [bx + 92, 16, 28, 18, "#f8f4e8"],
    [bx + 132, 22, 26, 20, "#f2e6cf"],
    [bx + 162, 16, 20, 16, "#f8f4e8"],
  ];
  for (const [px, py, pw, ph, col] of pins) {
    g.fillStyle = col;
    g.fillRect(px, py, pw, ph);
    g.fillStyle = "#2c282a";
    g.fillRect(px + 3, py + 3, pw - 6, 3);
    g.fillStyle = "#6c6460";
    g.fillRect(px + 3, py + 8, pw - 8, 2);
    g.fillRect(px + 3, py + 12, pw - 10, 2);
    // Red pushpin
    g.fillStyle = "#d82c32";
    g.fillRect(px + Math.floor(pw / 2) - 1, py + 1, 3, 3);
  }
  // Red conspiracy strings linking the scoops!
  g.strokeStyle = "#cc262c";
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(bx + 23, 19);
  g.lineTo(bx + 63, 26);
  g.lineTo(bx + 106, 18);
  g.lineTo(bx + 145, 24);
  g.lineTo(bx + 172, 18);
  g.stroke();

  // Bunbunmaru Crimson Masthead Banner at top center
  g.fillStyle = "#a82026";
  g.fillRect(cx - 44, 4, 88, 10);
  g.fillStyle = "#faf4e6";
  g.fillRect(cx - 34, 7, 68, 4);
  g.fillStyle = "#a82026";
  g.fillRect(cx - 18, 7, 4, 4);
  g.fillRect(cx + 14, 7, 4, 4);
}

// --- Prop Sprite Builders ---

function buildWitchCauldron(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 14);
  const y0 = 12;
  g.fillStyle = "rgba(18, 8, 24, 0.34)";
  g.fillRect(4, y0 + 26, 24, 6);
  // Cast-iron cauldron over glowing embers
  g.fillStyle = "#e66424";
  g.fillRect(9, y0 + 25, 14, 4);
  g.fillStyle = "#ffd65c";
  g.fillRect(12, y0 + 26, 8, 2);
  g.fillStyle = "#22202a";
  g.fillRect(5, y0 + 8, 22, 19);
  g.fillStyle = "#363244";
  g.fillRect(7, y0 + 10, 18, 15);
  g.fillStyle = "#181620";
  g.fillRect(4, y0 + 6, 24, 5);
  // Glowing neon-emerald/violet witch brew inside
  g.fillStyle = "#48e294";
  g.fillRect(7, y0 + 5, 18, 5);
  g.fillStyle = "#b8ffd4";
  g.fillRect(10, y0 + 6, 5, 2);
  g.fillRect(18, y0 + 7, 4, 2);
  // Floating bubble
  g.fillStyle = "#8cf8c0";
  g.fillRect(13, y0 - 2, 4, 4);
  return c;
}

function buildWitchHakkeroBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 16);
  const y0 = 12;
  g.fillStyle = "rgba(18, 8, 24, 0.32)";
  g.fillRect(3, y0 + 26, T * 2 - 6, 6);
  // Wooden spellcraft workbench
  g.fillStyle = "#462818";
  g.fillRect(5, y0 + 14, 5, 15);
  g.fillRect(T * 2 - 10, y0 + 14, 5, 15);
  g.fillStyle = "#6e4226";
  g.fillRect(3, y0 + 4, T * 2 - 6, 16);
  g.fillStyle = "#8c5634";
  g.fillRect(5, y0 + 6, T * 2 - 10, 12);
  // Glowing golden Mini-Hakkero, open grimoire & glowing potion flasks
  g.fillStyle = "#f4ce58";
  g.fillRect(10, y0 + 1, 10, 10);
  g.fillStyle = "#34224a";
  g.fillRect(12, y0 + 3, 6, 6);
  g.fillStyle = "#fff8c8";
  g.fillRect(14, y0 + 5, 2, 2);
  // Open spellbook
  g.fillStyle = "#f2e8d4";
  g.fillRect(25, y0 + 2, 16, 10);
  g.fillStyle = "#8a42b4";
  g.fillRect(27, y0 + 4, 5, 5);
  g.fillStyle = "#d84852";
  g.fillRect(34, y0 + 5, 5, 4);
  // Glowing blue & pink mushroom flasks
  g.fillStyle = "#52d8ff";
  g.fillRect(46, y0 - 2, 5, 9);
  g.fillStyle = "#f26cc8";
  g.fillRect(53, y0, 5, 8);
  return c;
}

function buildWitchBookPile(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 14);
  const y0 = 12;
  g.fillStyle = "rgba(18, 8, 24, 0.28)";
  g.fillRect(5, y0 + 26, 22, 5);
  // Precarious towering stack of "borrowed" Voile grimoires
  const books: Array<[number, number, number, string]> = [
    [6, y0 + 20, 20, "#3868b4"],
    [8, y0 + 14, 18, "#b83238"],
    [5, y0 + 8, 21, "#2e7a4c"],
    [9, y0 + 2, 16, "#7c3ca8"],
    [7, y0 - 3, 18, "#c89634"],
  ];
  for (const [bx, by, bw, col] of books) {
    g.fillStyle = col;
    g.fillRect(bx, by, bw, 6);
    g.fillStyle = "#efe6d0";
    g.fillRect(bx + 2, by + 2, bw - 4, 2);
  }
  return c;
}

function buildWitchBroomRack(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(18, 8, 24, 0.28)";
  g.fillRect(7, y0 + 28, 18, 5);
  // Wooden stand holding Marisa's flying broom & ribbon
  g.fillStyle = "#54321c";
  g.fillRect(8, y0 + 22, 16, 7);
  g.fillStyle = "#a87240";
  g.fillRect(15, y0 - 8, 3, 28);
  // Straw bristles
  g.fillStyle = "#d8aa4a";
  g.fillRect(10, y0 + 14, 12, 12);
  g.fillStyle = "#f2cc6c";
  g.fillRect(12, y0 + 16, 8, 8);
  // Signature yellow/white bow ribbon
  g.fillStyle = "#e84448";
  g.fillRect(12, y0 + 12, 8, 3);
  return c;
}

function buildWitchBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 4);
  const y0 = 6;
  g.fillStyle = "rgba(18, 8, 24, 0.26)";
  g.fillRect(4, y0 + 22, T * 2 - 8, 5);
  g.fillStyle = "#3a2216";
  g.fillRect(7, y0 + 16, 4, 9);
  g.fillRect(T * 2 - 11, y0 + 16, 4, 9);
  g.fillStyle = "#5c3622";
  g.fillRect(4, y0 + 8, T * 2 - 8, 11);
  // Star-patterned indigo seat cushions
  for (const cx of [10, 36]) {
    g.fillStyle = "#362664";
    g.fillRect(cx, y0 + 9, 18, 8);
    g.fillStyle = "#f6d462";
    g.fillRect(cx + 8, y0 + 12, 2, 2);
  }
  return c;
}

function buildKappaCrtTerminal(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(16, 22, 28, 0.34)";
  g.fillRect(3, y0 + 28, T * 2 - 6, 6);
  // Steel & brass Kappa telemetry desk
  g.fillStyle = "#3a4854";
  g.fillRect(4, y0 + 8, T * 2 - 8, 22);
  g.fillStyle = "#586c7c";
  g.fillRect(6, y0 + 10, T * 2 - 12, 16);
  g.fillStyle = "#d8a848";
  g.fillRect(4, y0 + 8, T * 2 - 8, 3);
  // Twin glowing cyan oscilloscope CRT monitors
  for (const mx of [8, 36]) {
    g.fillStyle = "#28343e";
    g.fillRect(mx, y0 - 7, 20, 16);
    g.fillStyle = "#163848";
    g.fillRect(mx + 2, y0 - 5, 16, 11);
    // Cyan waveform
    g.fillStyle = "#52f4ff";
    g.fillRect(mx + 4, y0, 4, 2);
    g.fillRect(mx + 8, y0 - 3, 3, 5);
    g.fillRect(mx + 11, y0 + 1, 5, 2);
  }
  // Brass control switches & indicator LEDs
  g.fillStyle = "#ff5a5a";
  g.fillRect(10, y0 + 14, 3, 3);
  g.fillStyle = "#62f48c";
  g.fillRect(16, y0 + 14, 3, 3);
  g.fillStyle = "#f4d458";
  g.fillRect(22, y0 + 14, 3, 3);
  return c;
}

function buildKappaWorkbench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 14);
  const y0 = 10;
  g.fillStyle = "rgba(16, 22, 28, 0.32)";
  g.fillRect(4, y0 + 26, T * 2 - 8, 6);
  // Heavy riveted hydro-engineering drafting bench
  g.fillStyle = "#483628";
  g.fillRect(6, y0 + 18, 5, 10);
  g.fillRect(T * 2 - 11, y0 + 18, 5, 10);
  g.fillStyle = "#6e523a";
  g.fillRect(4, y0 + 6, T * 2 - 8, 14);
  g.fillStyle = "#8a684a";
  g.fillRect(6, y0 + 8, T * 2 - 12, 10);
  // Unrolled blue blueprint + brass gears + screwdriver
  g.fillStyle = "#2464b4";
  g.fillRect(10, y0 + 6, 26, 11);
  g.fillStyle = "#c8ecff";
  g.fillRect(13, y0 + 8, 18, 2);
  g.fillRect(13, y0 + 12, 12, 2);
  g.fillStyle = "#e6be52";
  g.fillRect(40, y0 + 7, 8, 8);
  g.fillStyle = "#3a4854";
  g.fillRect(43, y0 + 10, 2, 2);
  g.fillStyle = "#c8d4de";
  g.fillRect(50, y0 + 9, 8, 3);
  return c;
}

function buildKappaCucumberCrate(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 10);
  const y0 = 8;
  g.fillStyle = "rgba(16, 22, 28, 0.28)";
  g.fillRect(4, y0 + 24, 24, 5);
  // Wooden shipping crate packed with fresh green kappa cucumbers!
  g.fillStyle = "#7a5230";
  g.fillRect(5, y0 + 8, 22, 18);
  g.fillStyle = "#a27246";
  g.fillRect(7, y0 + 10, 18, 14);
  g.fillStyle = "#623e22";
  g.fillRect(5, y0 + 15, 22, 2);
  // Crisp green cucumbers poking out the top
  g.fillStyle = "#2e8442";
  g.fillRect(8, y0 + 3, 5, 9);
  g.fillRect(14, y0 + 1, 5, 11);
  g.fillRect(20, y0 + 4, 4, 8);
  g.fillStyle = "#62cc72";
  g.fillRect(9, y0 + 4, 2, 6);
  g.fillRect(15, y0 + 2, 2, 7);
  return c;
}

function buildKappaDanmakuRig(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(16, 22, 28, 0.3)";
  g.fillRect(5, y0 + 28, 22, 5);
  // Brass hydro-turbine Danmaku Simulator rig
  g.fillStyle = "#3a4a58";
  g.fillRect(7, y0 + 8, 18, 22);
  g.fillStyle = "#b8743c";
  g.fillRect(9, y0 + 10, 14, 18);
  // Glowing cyan water-jet dome on top
  g.fillStyle = "#4cd8ff";
  g.fillRect(8, y0 - 4, 16, 12);
  g.fillStyle = "#d8f8ff";
  g.fillRect(11, y0 - 2, 6, 4);
  g.fillStyle = "#e6c45c";
  g.fillRect(6, y0 + 7, 20, 3);
  return c;
}

function buildKappaBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 4);
  const y0 = 6;
  g.fillStyle = "rgba(16, 22, 28, 0.26)";
  g.fillRect(4, y0 + 22, T * 2 - 8, 5);
  g.fillStyle = "#32404c";
  g.fillRect(7, y0 + 16, 4, 9);
  g.fillRect(T * 2 - 11, y0 + 16, 4, 9);
  g.fillStyle = "#52687a";
  g.fillRect(4, y0 + 8, T * 2 - 8, 11);
  // Green kappa padded cushions
  for (const cx of [10, 36]) {
    g.fillStyle = "#388856";
    g.fillRect(cx, y0 + 9, 18, 8);
    g.fillStyle = "#56b878";
    g.fillRect(cx + 2, y0 + 10, 14, 4);
  }
  return c;
}

function buildTenguPressMachine(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(28, 18, 14, 0.34)";
  g.fillRect(3, y0 + 28, T * 2 - 6, 6);
  // Heavy iron & crimson Bunbunmaru rotary printing press
  g.fillStyle = "#26282e";
  g.fillRect(4, y0 + 4, T * 2 - 8, 26);
  g.fillStyle = "#424650";
  g.fillRect(6, y0 + 6, T * 2 - 12, 20);
  g.fillStyle = "#b8282c";
  g.fillRect(6, y0 + 4, T * 2 - 12, 5);
  // Spinning ink roller & fresh Bunbunmaru newspaper sheet feeding out!
  g.fillStyle = "#181a1e";
  g.fillRect(10, y0 - 4, 44, 8);
  g.fillStyle = "#f4eee0";
  g.fillRect(16, y0 + 10, 32, 15);
  g.fillStyle = "#c42c32";
  g.fillRect(19, y0 + 12, 26, 3);
  g.fillStyle = "#383432";
  g.fillRect(19, y0 + 17, 16, 2);
  g.fillRect(19, y0 + 21, 22, 2);
  // Brass flywheel on right
  g.fillStyle = "#e2bc58";
  g.fillRect(T * 2 - 11, y0 + 8, 5, 14);
  return c;
}

function buildTenguCameraTripod(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(28, 18, 14, 0.26)";
  g.fillRect(7, y0 + 28, 18, 5);
  // Wooden tripod legs
  g.fillStyle = "#5c3820";
  g.fillRect(15, y0 + 10, 2, 20);
  g.fillRect(9, y0 + 18, 3, 12);
  g.fillRect(20, y0 + 18, 3, 12);
  // Vintage tengu accordion press camera + flash bulb
  g.fillStyle = "#242228";
  g.fillRect(8, y0, 16, 12);
  g.fillStyle = "#e2bc58";
  g.fillRect(13, y0 + 3, 6, 6);
  g.fillStyle = "#76c8f4";
  g.fillRect(14, y0 + 4, 4, 4);
  // Flash reflector dish
  g.fillStyle = "#f4f2e8";
  g.fillRect(20, y0 - 7, 7, 7);
  g.fillStyle = "#ffe88c";
  g.fillRect(22, y0 - 5, 3, 3);
  return c;
}

function buildTenguScoopDesk(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 14);
  const y0 = 10;
  g.fillStyle = "rgba(28, 18, 14, 0.3)";
  g.fillRect(4, y0 + 26, T * 2 - 8, 6);
  // Editorial desk piled with drafts, inkwell & maple feather quill
  g.fillStyle = "#52301a";
  g.fillRect(6, y0 + 18, 5, 10);
  g.fillRect(T * 2 - 11, y0 + 18, 5, 10);
  g.fillStyle = "#7c4b2a";
  g.fillRect(4, y0 + 6, T * 2 - 8, 14);
  g.fillStyle = "#9c623a";
  g.fillRect(6, y0 + 8, T * 2 - 12, 10);
  // Draft pages & crimson ink stamp
  g.fillStyle = "#f6f0e2";
  g.fillRect(10, y0 + 6, 16, 11);
  g.fillRect(29, y0 + 7, 14, 10);
  g.fillStyle = "#343030";
  g.fillRect(12, y0 + 9, 12, 2);
  g.fillRect(12, y0 + 13, 9, 2);
  g.fillStyle = "#cc2c32";
  g.fillRect(32, y0 + 9, 8, 3);
  // Feather quill & ink pot
  g.fillStyle = "#221e24";
  g.fillRect(48, y0 + 10, 5, 6);
  g.fillStyle = "#e84c38";
  g.fillRect(50, y0 + 2, 4, 8);
  return c;
}

function buildTenguNewsStack(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 12);
  const y0 = 10;
  g.fillStyle = "rgba(28, 18, 14, 0.28)";
  g.fillRect(5, y0 + 24, 22, 5);
  // Bundled stacks of Bunbunmaru newspapers tied with red twine
  g.fillStyle = "#dcd4c0";
  g.fillRect(6, y0 + 6, 20, 20);
  g.fillStyle = "#f4eee0";
  g.fillRect(6, y0 + 4, 20, 6);
  g.fillStyle = "#b8282c";
  g.fillRect(15, y0 + 4, 2, 22);
  g.fillRect(6, y0 + 14, 20, 2);
  g.fillStyle = "#423e3a";
  g.fillRect(8, y0 + 6, 5, 2);
  g.fillRect(19, y0 + 6, 5, 2);
  return c;
}

function buildTenguBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 4);
  const y0 = 6;
  g.fillStyle = "rgba(28, 18, 14, 0.26)";
  g.fillRect(4, y0 + 22, T * 2 - 8, 5);
  g.fillStyle = "#4e2d18";
  g.fillRect(7, y0 + 16, 4, 9);
  g.fillRect(T * 2 - 11, y0 + 16, 4, 9);
  g.fillStyle = "#7a4928";
  g.fillRect(4, y0 + 8, T * 2 - 8, 11);
  // Crimson-and-white Bunbunmaru press cushions
  for (const cx of [10, 36]) {
    g.fillStyle = "#b82a2e";
    g.fillRect(cx, y0 + 9, 18, 8);
    g.fillStyle = "#f6efe0";
    g.fillRect(cx + 3, y0 + 11, 12, 4);
  }
  return c;
}

export function createArtPack(): ArtPack {
  const sprites = new Map<string, HTMLCanvasElement>([
    ["witch_cauldron", buildWitchCauldron()],
    ["witch_hakkero_bench", buildWitchHakkeroBench()],
    ["witch_book_pile", buildWitchBookPile()],
    ["witch_broom_rack", buildWitchBroomRack()],
    ["witch_bench", buildWitchBench()],
    ["kappa_crt_terminal", buildKappaCrtTerminal()],
    ["kappa_workbench", buildKappaWorkbench()],
    ["kappa_cucumber_crate", buildKappaCucumberCrate()],
    ["kappa_danmaku_rig", buildKappaDanmakuRig()],
    ["kappa_bench", buildKappaBench()],
    ["tengu_press_machine", buildTenguPressMachine()],
    ["tengu_camera_tripod", buildTenguCameraTripod()],
    ["tengu_scoop_desk", buildTenguScoopDesk()],
    ["tengu_news_stack", buildTenguNewsStack()],
    ["tengu_bench", buildTenguBench()],
  ]);

  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width;
      const h = def.height;
      const W = w * T;
      const H = h * T;
      const [bg, g] = makeCanvas(W, H);
      const id = def.id;

      for (let row = 0; row < h; row++) {
        for (let gx = 0; gx < w; gx++) {
          const ch = def.layout[row]?.[gx] ?? "#";
          const px = gx * T;
          const py = row * T;
          const gy = h - 1 - row;
          if (ch === "#") {
            g.fillStyle = id === "kappa_workshop" ? "#26323c" : id === "tengu_press" ? "#3a2216" : "#24161a";
            g.fillRect(px, py, T, T);
          } else if (id === "kappa_workshop") {
            paintKappaSlate(g, px, py, gx, gy, ch === "R");
          } else if (id === "tengu_press") {
            if (ch === "R") {
              paintRunnerCarpet(g, px, py, gx, gy, "#9e262a", "#e6c46a", "#f6efe0");
            } else {
              paintPlankFloor(g, px, py, gx, gy, "#966842", "#a8784e", "#845a36", "#583a22");
            }
          } else {
            // seven_day_lab
            if (ch === "R") {
              paintRunnerCarpet(g, px, py, gx, gy, "#342254", "#d8b454", "#ffe084");
            } else {
              paintPlankFloor(g, px, py, gx, gy, "#5c3b28", "#6c4832", "#4c3020", "#2c1a12");
            }
          }
          if (ch === "D") {
            const matOuter = id === "kappa_workshop" ? "#2c749e" : id === "tengu_press" ? "#a8242a" : "#442a6e";
            const matTrim = id === "kappa_workshop" ? "#68d8fa" : "#e6c464";
            g.fillStyle = matOuter;
            g.fillRect(px + 2, py + 5, T - 4, T - 10);
            g.fillStyle = matTrim;
            g.fillRect(px + 4, py + 7, T - 8, 2);
          }
        }
      }

      if (id === "kappa_workshop") {
        paintKappaNorthWall(g, W);
      } else if (id === "tengu_press") {
        paintTenguNorthWall(g, W);
      } else {
        paintSevenDayNorthWall(g, W);
        paintSevenDayStarCircle(g, w, h);
      }

      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const spr = sprites.get(p.sprite);
        if (!spr) continue;
        const pw = (p.w ?? 1) * T;
        const baseY = (h - p.y) * T;
        const x = Math.round(p.x * T + (pw - spr.width) / 2);
        objects.push({ img: spr, x, y: baseY - spr.height, w: spr.width, h: spr.height, baseY: baseY - 2 });
      }

      const drawOver = (ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void => {
        const t = now * 0.001;
        ctx.save();
        if (id === "kappa_workshop") {
          // Animated rushing water foam along north Genbu hydro trench
          const wallH = T * 2;
          ctx.fillStyle = "rgba(182, 242, 255, 0.72)";
          for (let i = 0; i < 16; i++) {
            const fx = T + 4 + ((i * 42 + t * 44) % (W - T * 2 - 16));
            ctx.fillRect(Math.round(fx), wallH - 7 + (i % 2) * 2, 10, 2);
          }
          // Rising white steam puffs from the copper pipes
          for (let i = 0; i < 6; i++) {
            const sx2 = 48 + i * 96;
            const sy2 = 16 - ((t * 14 + i * 7) % 14);
            ctx.fillStyle = "rgba(235, 245, 255, 0.34)";
            ctx.fillRect(Math.round(sx2 + Math.sin(t * 2 + i) * 3), Math.round(sy2), 5, 4);
          }
          // Cyan CRT phosphor glow
          for (const p of (def.props ?? []) as InteriorProp[]) {
            if (p.sprite !== "kappa_crt_terminal" && p.sprite !== "kappa_danmaku_rig") continue;
            const gx = p.x * T + ((p.w ?? 1) * T) / 2;
            const gy = (h - 1 - p.y) * T + 8;
            const cg = ctx.createRadialGradient(gx, gy, 3, gx, gy, 38);
            cg.addColorStop(0, `rgba(82, 240, 255, ${0.22 + 0.06 * Math.sin(t * 3.2 + gx)})`);
            cg.addColorStop(1, "rgba(60, 200, 255, 0)");
            ctx.fillStyle = cg;
            ctx.fillRect(gx - 40, gy - 40, 80, 80);
          }
        } else if (id === "tengu_press") {
          // Crisp autumn maple leaves drifting in from Youkai Mountain windows
          for (let i = 0; i < 8; i++) {
            const lx = T + ((i * 77 + t * 18) % (W - T * 2));
            const ly = T * 2 + ((i * 41 + t * 11) % (H - T * 3));
            ctx.fillStyle = i % 2 === 0 ? "rgba(220, 62, 48, 0.78)" : "rgba(242, 128, 48, 0.75)";
            ctx.fillRect(Math.round(lx + Math.sin(t * 2.6 + i) * 5), Math.round(ly), 3, 2);
          }
          // Periodic soft press-camera flash shimmer
          const flash = Math.pow(Math.max(0, Math.sin(t * 0.9)), 24);
          if (flash > 0.05) {
            for (const p of (def.props ?? []) as InteriorProp[]) {
              if (p.sprite !== "tengu_camera_tripod") continue;
              const fx = p.x * T + 22;
              const fy = (h - 1 - p.y) * T + 4;
              const fg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 46);
              fg.addColorStop(0, `rgba(255, 250, 224, ${flash * 0.55})`);
              fg.addColorStop(1, "rgba(255, 245, 200, 0)");
              ctx.fillStyle = fg;
              ctx.fillRect(fx - 48, fy - 48, 96, 96);
            }
          }
        } else {
          // seven_day_lab: golden starlight motes & bubbling cauldron glow
          const cx = Math.floor(W / 2);
          const cy = Math.floor(H / 2) + 8;
          const sg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 68);
          sg.addColorStop(0, `rgba(255, 222, 112, ${0.14 + 0.06 * Math.sin(t * 2.2)})`);
          sg.addColorStop(1, "rgba(240, 190, 80, 0)");
          ctx.fillStyle = sg;
          ctx.fillRect(cx - 70, cy - 70, 140, 140);

          for (let i = 0; i < 10; i++) {
            const sx2 = T + 16 + ((i * 63 + t * 9) % (W - T * 2 - 32));
            const sy2 = T * 2 + 12 + ((i * 39) % (H - T * 3 - 24)) + Math.sin(t * 2.5 + i) * 6;
            ctx.fillStyle = i % 2 === 0 ? "rgba(255, 236, 136, 0.85)" : "rgba(130, 244, 210, 0.8)";
            ctx.fillRect(Math.round(sx2), Math.round(sy2), 2, 2);
          }

          for (const p of (def.props ?? []) as InteriorProp[]) {
            if (p.sprite !== "witch_cauldron") continue;
            const bx = p.x * T + 16;
            const by = (h - 1 - p.y) * T + 8;
            const bg2 = ctx.createRadialGradient(bx, by, 2, bx, by, 34);
            bg2.addColorStop(0, `rgba(88, 240, 168, ${0.26 + 0.08 * Math.sin(t * 3.4)})`);
            bg2.addColorStop(1, "rgba(72, 210, 140, 0)");
            ctx.fillStyle = bg2;
            ctx.fillRect(bx - 36, by - 36, 72, 72);
            // Rising bubbles
            const bubY = by - 6 - ((t * 18) % 18);
            ctx.fillStyle = "rgba(182, 255, 216, 0.85)";
            ctx.fillRect(Math.round(bx - 3 + Math.sin(t * 4) * 3), Math.round(bubY), 3, 3);
          }
        }
        ctx.restore();
      };

      const bgColor = id === "kappa_workshop" ? "#161e26" : id === "tengu_press" ? "#1f140e" : "#160e18";
      return { background: bg, objects, bgColor, drawOver };
    },
  };
}
