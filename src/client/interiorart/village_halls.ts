/**
 * Human Village & Academic Quarter bespoke 16-bit pixel-art interior pack ("villagehalls").
 *
 * Distinct handcrafted Touhou interiors selected by `def.id`:
 *   - `mystia_izakaya`     : Warm cedar Night Sparrow Izakaya with crimson noren curtains, glowing
 *                            chochin lanterns, sizzling charcoal lamprey grill hearth & live stage
 *   - `hieda_history_hall` : Edo Terakoya classroom with sliding fusuma, chalk timeline board,
 *                            hanging Hieda Chronicle scrolls, brush-ink desks & TU-IR-142 pinboard
 *   - `kourindou`          : Cozy dark-timber Kourindou antique shop with Outside World glass curio
 *                            cases ("NOT FOR SALE YET"), Rinnosuke's appraisal desk & kotatsu hearth
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import { mood } from "./mood";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

export const VILLAGEHALLS_SPRITES: ReadonlySet<string> = new Set([
  // Mystia's Night Sparrow Izakaya
  "izakaya_grill_counter",
  "izakaya_low_table",
  "izakaya_stage",
  "izakaya_barrel",
  "izakaya_bench",
  // Hieda History Hall & Terakoya
  "terakoya_lectern",
  "terakoya_desk",
  "hieda_scroll_rack",
  "incident_pinboard",
  "terakoya_bench",
  // Kourindou Antiques
  "kourindou_display",
  "kourindou_counter",
  "kourindou_shelf",
  "kourindou_kotatsu",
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
function paintSmokedCedar(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number, warm: boolean): void {
  const base = warm ? "#6d452a" : "#563826";
  const hi = warm ? "#7f5234" : "#66432e";
  const lo = warm ? "#5a3720" : "#472d1e";
  g.fillStyle = base;
  g.fillRect(px, py, T, T);
  for (let row = 0; row < 4; row++) {
    const ry = py + row * 8;
    const tone = hash(gx, gy * 4 + row, warm ? 3 : 9);
    g.fillStyle = tone < 85 ? hi : tone > 175 ? lo : base;
    g.fillRect(px, ry, T, 7);
    g.fillStyle = "#362014";
    g.fillRect(px, ry + 7, T, 1);
    const seam = ((gx * 9 + row * 13) & 15) + 8;
    g.fillRect(px + seam, ry, 1, 7);
  }
}

function paintWovenMat(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number, borderCol: string, baseA: string, baseB: string): void {
  g.fillStyle = baseA;
  g.fillRect(px, py, T, T);
  g.fillStyle = baseB;
  if ((gx + gy) % 2 === 0) {
    for (let y = 2; y < T - 2; y += 2) g.fillRect(px + 2, py + y, T - 4, 1);
  } else {
    for (let x = 2; x < T - 2; x += 2) g.fillRect(px + x, py + 2, 1, T - 4);
  }
  g.fillStyle = borderCol;
  g.fillRect(px, py, T, 2);
  g.fillRect(px, py + T - 1, T, 1);
  g.fillRect(px, py, 2, T);
  g.fillRect(px + T - 1, py, 1, T);
}

// --- North walls per room ---
function paintIzakayaWall(g: CanvasRenderingContext2D, width: number): void {
  const wallH = T * 2;
  const totalW = width * T;
  // Smoked timber plaster & cedar beams
  g.fillStyle = "#3b2316";
  g.fillRect(0, 0, totalW, wallH);
  g.fillStyle = "#5c3924";
  g.fillRect(0, 6, totalW, wallH - 12);
  g.fillStyle = "#2c180f";
  g.fillRect(0, 0, totalW, 6);
  g.fillRect(0, wallH - 6, totalW, 6);
  // Warm golden wood slat backsplash behind the counter
  for (let x = 16; x < totalW - 16; x += 8) {
    g.fillStyle = x % 16 === 0 ? "#7a4d30" : "#6a4128";
    g.fillRect(x, 12, 6, wallH - 22);
  }
  // Crimson Noren curtains hanging across the upper wall!
  for (let gx = 2; gx < width - 2; gx++) {
    const px = gx * T;
    if (gx >= 5 && gx <= width - 6) {
      // Crimson noren cloth panels with golden sparrow/crest dots
      g.fillStyle = "#982230";
      g.fillRect(px + 2, 8, 28, 22);
      g.fillStyle = "#b83040";
      g.fillRect(px + 4, 10, 24, 16);
      g.fillStyle = "#f4d67c";
      g.fillRect(px + 13, 15, 6, 6);
      g.fillStyle = "#982230";
      g.fillRect(px + 15, 17, 2, 2);
      g.fillStyle = "#4d141c";
      g.fillRect(px + 2, 28, 28, 2);
    } else {
      // Wooden hanging Japanese menu plaques ("Lamprey", "Ramen", "Sake", "Tea")
      g.fillStyle = "#e6cfa0";
      g.fillRect(px + 6, 12, 9, 26);
      g.fillRect(px + 18, 12, 9, 26);
      g.fillStyle = "#3c2416";
      for (let y = 16; y < 34; y += 4) {
        g.fillRect(px + 9, y, 3, 2);
        g.fillRect(px + 21, y, 3, 2);
      }
    }
  }
  // Glowing orange paper chochin lanterns strung below the ceiling beam!
  for (let gx = 2; gx < width - 2; gx += 2) {
    const lx = gx * T + 10;
    g.fillStyle = "#26140c";
    g.fillRect(lx + 4, 6, 2, 5);
    g.fillStyle = "#e87828";
    g.fillRect(lx, 11, 10, 14);
    g.fillStyle = "#ffb854";
    g.fillRect(lx + 2, 13, 6, 10);
    g.fillStyle = "#fff4c4";
    g.fillRect(lx + 4, 15, 2, 6);
    g.fillStyle = "#26140c";
    g.fillRect(lx + 2, 10, 6, 2);
    g.fillRect(lx + 2, 25, 6, 2);
  }
  // Open glowing charcoal hearth alcove right in the center!
  const hx = Math.floor(width / 2) * T - 24;
  g.fillStyle = "#1c1210";
  g.fillRect(hx, 34, 48, 24);
  g.fillStyle = "#5a2216";
  g.fillRect(hx + 4, 46, 40, 10);
  g.fillStyle = "#ea580c";
  g.fillRect(hx + 8, 48, 32, 6);
  g.fillStyle = "#fde047";
  g.fillRect(hx + 14, 50, 20, 3);
}

function paintTerakoyaWall(g: CanvasRenderingContext2D, width: number): void {
  const wallH = T * 2;
  const totalW = width * T;
  // Warm cream plaster & cedar schoolhouse timber
  g.fillStyle = "#523522";
  g.fillRect(0, 0, totalW, wallH);
  g.fillStyle = "#eee4cc";
  g.fillRect(0, 6, totalW, wallH - 12);
  g.fillStyle = "#62402a";
  g.fillRect(0, 0, totalW, 6);
  g.fillRect(0, wallH - 6, totalW, 6);
  for (let gx = 0; gx < width; gx += 3) g.fillRect(gx * T, 0, 4, wallH);

  // Center green wooden Terakoya lecture blackboard with chalk Gensokyo history timeline!
  const bx = 5 * T;
  const bw = (width - 10) * T;
  g.fillStyle = "#6e462a";
  g.fillRect(bx - 4, 10, bw + 8, 42);
  g.fillStyle = "#224a38";
  g.fillRect(bx, 14, bw, 34);
  g.fillStyle = "#e8f2ea";
  g.fillRect(bx + 12, 22, bw - 24, 2);
  for (let x = bx + 16; x < bx + bw - 20; x += 28) {
    g.fillRect(x, 19, 2, 8);
    g.fillRect(x - 4, 30, 14, 2);
    g.fillRect(x - 2, 35, 10, 2);
  }
  // Chalk tray
  g.fillStyle = "#94623c";
  g.fillRect(bx - 2, 48, bw + 4, 4);
  g.fillStyle = "#ffffff";
  g.fillRect(bx + 16, 47, 8, 2);
  g.fillStyle = "#fca5a5";
  g.fillRect(bx + 32, 47, 6, 2);

  // Hanging vertical calligraphy scrolls ("Gensokyo Chronicle") flanking the blackboard!
  for (const sx of [2 * T + 8, (width - 3) * T + 4]) {
    g.fillStyle = "#583824";
    g.fillRect(sx - 2, 10, 24, 3);
    g.fillRect(sx - 2, 48, 24, 3);
    g.fillStyle = "#c8b288";
    g.fillRect(sx, 13, 20, 35);
    g.fillStyle = "#faf3e0";
    g.fillRect(sx + 3, 16, 14, 29);
    g.fillStyle = "#2a201c";
    for (let y = 19; y < 41; y += 5) {
      g.fillRect(sx + 8, y, 4, 3);
    }
    // Red hanko seal stamp at bottom of scroll!
    g.fillStyle = "#c83038";
    g.fillRect(sx + 5, 39, 3, 3);
  }
}

function paintKourindouWall(g: CanvasRenderingContext2D, width: number): void {
  const wallH = T * 2;
  const totalW = width * T;
  // Dark antique timber walls + built-in floor-to-ceiling curio display shelves
  g.fillStyle = "#2e1d14";
  g.fillRect(0, 0, totalW, wallH);
  g.fillStyle = "#482e20";
  g.fillRect(0, 5, totalW, wallH - 10);
  g.fillStyle = "#24160e";
  g.fillRect(0, 0, totalW, 5);
  g.fillRect(0, wallH - 5, totalW, 5);

  const relics = ["#38bdf8", "#f43f5e", "#facc15", "#a78bfa", "#34d399", "#fb923c", "#f8fafc"];
  for (let gx = 1; gx < width - 1; gx++) {
    const px = gx * T;
    if (gx >= Math.floor(width / 2) - 2 && gx <= Math.floor(width / 2) + 1) {
      // Warm antique shoji shopfront window overlooking Human Village twilight!
      g.fillStyle = "#3a2216";
      g.fillRect(px, 8, T, 46);
      g.fillStyle = "#2c3d5e";
      g.fillRect(px + 2, 10, T - 4, 42);
      g.fillStyle = "#f4c874";
      g.fillRect(px + 10, 26, 10, 12); // distant village lantern glow
      g.fillStyle = "#5c3a24";
      g.fillRect(px, 28, T, 2);
      g.fillRect(px + 15, 10, 2, 42);
    } else {
      // Cluttered antique wooden relic shelves!
      g.fillStyle = "#362016";
      g.fillRect(px + 2, 8, 28, 46);
      g.fillStyle = "#24140d";
      g.fillRect(px + 4, 10, 24, 42);
      for (let s = 0; s < 3; s++) {
        const sy = 12 + s * 13;
        g.fillStyle = "#6c452d";
        g.fillRect(px + 4, sy + 10, 24, 2);
        // Assorted mysterious Outside World curios!
        for (let i = 0; i < 3; i++) {
          const col = relics[(gx * 3 + s * 5 + i) % relics.length];
          const rw = 5 + ((gx + i) % 3);
          const rh = 6 + ((s + i) % 3);
          g.fillStyle = col;
          g.fillRect(px + 6 + i * 7, sy + 10 - rh, rw, rh);
          g.fillStyle = "rgba(255,255,255,0.45)";
          g.fillRect(px + 7 + i * 7, sy + 11 - rh, 2, 2);
        }
      }
    }
  }
}

function paintProp(p: InteriorProp): HTMLCanvasElement {
  const pw = (p.w ?? 1) * T;
  const ph = (p.h ?? 1) * T;
  const padTop = p.sprite === "hieda_scroll_rack" || p.sprite === "kourindou_shelf" || p.sprite === "incident_pinboard" ? 18 : 10;
  const [c, g] = makeCanvas(pw, ph + padTop);

  if (p.sprite === "izakaya_grill_counter") {
    // Warm yakitori lamprey grill counter with sizzling skewers & sake flasks!
    g.fillStyle = "rgba(0,0,0,0.28)";
    g.fillRect(2, ph + padTop - 4, pw - 4, 4);
    g.fillStyle = "#381f12";
    g.fillRect(2, padTop + 2, pw - 4, ph - 5);
    g.fillStyle = "#a66a3c";
    g.fillRect(4, padTop + 4, pw - 8, ph - 12);
    g.fillStyle = "#c48450";
    g.fillRect(5, padTop + 5, pw - 10, 3);
    // Charcoal grill box + sizzling skewers
    g.fillStyle = "#262020";
    g.fillRect(10, padTop + 7, 22, 10);
    g.fillStyle = "#ea580c";
    g.fillRect(12, padTop + 9, 18, 6);
    g.fillStyle = "#fde047";
    g.fillRect(14, padTop + 10, 14, 3);
    // Wooden skewer plates & white porcelain sake tokkuri
    g.fillStyle = "#f4ead4";
    g.fillRect(pw - 24, padTop + 7, 14, 9);
    g.fillStyle = "#b45309";
    g.fillRect(pw - 22, padTop + 9, 10, 2);
    g.fillRect(pw - 22, padTop + 12, 10, 2);
    g.fillStyle = "#f8fafc";
    g.fillRect(pw - 8, padTop + 5, 4, 8);
  } else if (p.sprite === "izakaya_low_table") {
    // Low Japanese izakaya dining table with steaming ramen bowls & sake cups
    g.fillStyle = "rgba(0,0,0,0.24)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#3a1e12";
    g.fillRect(4, padTop + 5, pw - 8, ph - 9);
    g.fillStyle = "#8a4a2a";
    g.fillRect(6, padTop + 7, pw - 12, ph - 14);
    g.fillStyle = "#b4683c";
    g.fillRect(7, padTop + 8, pw - 14, 3);
    // Two ramen bowls + warm chopsticks
    g.fillStyle = "#c82834";
    g.fillRect(12, padTop + 10, 10, 8);
    g.fillRect(pw - 22, padTop + 10, 10, 8);
    g.fillStyle = "#fde68a";
    g.fillRect(14, padTop + 11, 6, 5);
    g.fillRect(pw - 20, padTop + 11, 6, 5);
  } else if (p.sprite === "izakaya_stage") {
    // Mystia's lantern-lit acoustic singing stage & wooden biwa stand
    g.fillStyle = "#3a1e14";
    g.fillRect(2, padTop + 4, pw - 4, ph - 6);
    g.fillStyle = "#982438";
    g.fillRect(4, padTop + 6, pw - 8, ph - 10);
    g.fillStyle = "#e6be58";
    g.fillRect(4, padTop + 6, pw - 8, 2);
    g.fillRect(4, ph + padTop - 6, pw - 8, 2);
    // Warm footlight lanterns + microphone/songbook stand
    g.fillStyle = "#ffca58";
    g.fillRect(8, padTop + 12, 6, 6);
    g.fillRect(pw - 14, padTop + 12, 6, 6);
    g.fillStyle = "#f8f0dc";
    g.fillRect(pw / 2 - 5, padTop + 2, 10, 10);
  } else if (p.sprite === "izakaya_barrel") {
    // Stacked Gensokyo sake casks wrapped in woven straw
    g.fillStyle = "#3b2316";
    g.fillRect(6, padTop + 4, 20, 24);
    g.fillStyle = "#d8c290";
    g.fillRect(8, padTop + 6, 16, 20);
    g.fillStyle = "#982230";
    g.fillRect(8, padTop + 12, 16, 6);
    g.fillStyle = "#8a6838";
    g.fillRect(8, padTop + 9, 16, 2);
    g.fillRect(8, padTop + 21, 16, 2);
  } else if (p.sprite === "izakaya_bench" || p.sprite === "terakoya_bench") {
    // Cedar bench with twin crimson or indigo zabuton cushions
    const cush = p.sprite === "izakaya_bench" ? "#b42c3c" : "#3a5688";
    const cushHi = p.sprite === "izakaya_bench" ? "#dc4c5c" : "#5a7ab0";
    g.fillStyle = "rgba(0,0,0,0.22)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#422718";
    g.fillRect(4, padTop + 7, pw - 8, ph - 11);
    g.fillStyle = "#94623c";
    g.fillRect(6, padTop + 9, pw - 12, ph - 16);
    g.fillStyle = cush;
    g.fillRect(8, padTop + 10, 18, 12);
    g.fillRect(pw - 26, padTop + 10, 18, 12);
    g.fillStyle = cushHi;
    g.fillRect(10, padTop + 11, 14, 4);
    g.fillRect(pw - 24, padTop + 11, 14, 4);
  } else if (p.sprite === "terakoya_lectern") {
    // Dean Keine's traditional scholar podium with open roll book & brush
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(4, ph + padTop - 4, pw - 8, 4);
    g.fillStyle = "#3a2216";
    g.fillRect(6, padTop + 2, pw - 12, ph - 6);
    g.fillStyle = "#7a4d30";
    g.fillRect(8, padTop + 4, pw - 16, ph - 12);
    g.fillStyle = "#faf2dc";
    g.fillRect(pw / 2 - 9, padTop + 6, 18, 10);
    g.fillStyle = "#364c82";
    g.fillRect(pw / 2 - 7, padTop + 8, 6, 2);
    g.fillRect(pw / 2 + 1, padTop + 8, 6, 2);
    g.fillStyle = "#dc2626";
    g.fillRect(pw / 2 + 4, padTop + 12, 3, 3);
  } else if (p.sprite === "terakoya_desk") {
    // Low Edo Terakoya student calligraphy desk with inkstone & paper scroll
    g.fillStyle = "rgba(0,0,0,0.2)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#482b18";
    g.fillRect(4, padTop + 6, pw - 8, ph - 10);
    g.fillStyle = "#a47448";
    g.fillRect(6, padTop + 8, pw - 12, ph - 15);
    g.fillStyle = "#faf5e6";
    g.fillRect(10, padTop + 10, 14, 9);
    g.fillRect(pw - 26, padTop + 10, 14, 9);
    g.fillStyle = "#22242c";
    g.fillRect(26, padTop + 11, 4, 6);
  } else if (p.sprite === "hieda_scroll_rack") {
    // Tall wooden chronicle rack packed with rolled parchment scrolls
    g.fillStyle = "rgba(0,0,0,0.26)";
    g.fillRect(2, ph + padTop - 4, pw - 4, 4);
    g.fillStyle = "#362014";
    g.fillRect(3, 4, pw - 6, ph + padTop - 8);
    g.fillStyle = "#6e462c";
    g.fillRect(5, 6, pw - 10, ph + padTop - 12);
    for (let s = 0; s < 3; s++) {
      const sy = 10 + s * 12;
      g.fillStyle = "#26160e";
      g.fillRect(7, sy, pw - 14, 9);
      for (let rx = 9; rx < pw - 11; rx += 6) {
        g.fillStyle = "#f4e6c4";
        g.fillRect(rx, sy + 2, 4, 5);
        g.fillStyle = s === 1 ? "#c83844" : "#3a6298";
        g.fillRect(rx + 1, sy + 3, 2, 3);
      }
    }
  } else if (p.sprite === "incident_pinboard") {
    // Red-string Gensokyo Incident Investigation Board (TU-IR-142!)
    g.fillStyle = "rgba(0,0,0,0.26)";
    g.fillRect(4, ph + padTop - 4, pw - 8, 4);
    g.fillStyle = "#4a2e1a";
    g.fillRect(4, 4, pw - 8, ph + padTop - 10);
    g.fillStyle = "#b88a58";
    g.fillRect(7, 7, pw - 14, ph + padTop - 16);
    // Pinned evidence notes + red investigation string!
    g.fillStyle = "#faf6ea";
    g.fillRect(10, 11, 14, 12);
    g.fillRect(pw - 24, 12, 14, 12);
    g.fillRect(pw / 2 - 7, 24, 14, 12);
    g.fillStyle = "#dc2626";
    g.fillRect(16, 12, 2, 2);
    g.fillRect(pw - 18, 13, 2, 2);
    g.fillRect(pw / 2, 25, 2, 2);
    for (let i = 0; i < 12; i++) {
      g.fillRect(17 + i, 13 + i, 1, 1);
      g.fillRect(pw - 18 - i, 14 + i, 1, 1);
    }
  } else if (p.sprite === "kourindou_display") {
    // Glass-topped wooden antique curio case with Outside World relics + red "NOT FOR SALE" tag!
    g.fillStyle = "rgba(0,0,0,0.26)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#341e14";
    g.fillRect(3, padTop + 2, pw - 6, ph - 6);
    g.fillStyle = "#7a4e32";
    g.fillRect(5, padTop + 4, pw - 10, ph - 10);
    // Soft blue glass top showing mysterious glowing relics inside
    g.fillStyle = "#2e485c";
    g.fillRect(7, padTop + 6, pw - 14, ph - 16);
    g.fillStyle = "#38bdf8";
    g.fillRect(11, padTop + 9, 8, 10); // Pocket Glass Slab!
    g.fillStyle = "#facc15";
    g.fillRect(26, padTop + 10, 10, 8); // Solar Calculator!
    g.fillStyle = "#c084fc";
    g.fillRect(pw - 22, padTop + 9, 10, 9); // Cassette Reel!
    // Tiny red "NOT FOR SALE" tag
    g.fillStyle = "#ef4444";
    g.fillRect(pw - 12, padTop + 7, 4, 3);
    // Glass glare streak
    g.fillStyle = "rgba(255,255,255,0.28)";
    g.fillRect(9, padTop + 7, pw - 18, 2);
  } else if (p.sprite === "kourindou_counter") {
    // Rinnosuke's appraisal desk with brass scale, magnifying lens & cloth mat
    g.fillStyle = "rgba(0,0,0,0.26)";
    g.fillRect(2, ph + padTop - 4, pw - 4, 4);
    g.fillStyle = "#321c12";
    g.fillRect(3, padTop + 2, pw - 6, ph - 6);
    g.fillStyle = "#6e442c";
    g.fillRect(5, padTop + 4, pw - 10, ph - 11);
    // Indigo velvet appraisal cloth + brass scale
    g.fillStyle = "#2b3e68";
    g.fillRect(10, padTop + 6, 22, 12);
    g.fillStyle = "#f4d062";
    g.fillRect(18, padTop + 8, 6, 8);
    g.fillStyle = "#faf2dc";
    g.fillRect(pw - 24, padTop + 7, 14, 10);
  } else if (p.sprite === "kourindou_shelf") {
    // Antique tall relic shelf
    g.fillStyle = "#321c12";
    g.fillRect(3, 4, pw - 6, ph + padTop - 8);
    g.fillStyle = "#5c3824";
    g.fillRect(5, 6, pw - 10, ph + padTop - 12);
    const cols = ["#f4d062", "#38bdf8", "#f43f5e", "#4ade80", "#c084fc"];
    for (let s = 0; s < 3; s++) {
      const sy = 10 + s * 12;
      g.fillStyle = "#22120b";
      g.fillRect(7, sy, pw - 14, 9);
      for (let i = 0; i < 6; i++) {
        g.fillStyle = cols[(i + s * 2) % cols.length];
        g.fillRect(9 + i * 8, sy + 2, 5, 6);
      }
    }
  } else {
    // Cozy sitable Kourindou kotatsu hearth bench with navy quilt & teapot!
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(3, ph + padTop - 4, pw - 6, 4);
    g.fillStyle = "#243658";
    g.fillRect(4, padTop + 5, pw - 8, ph - 9);
    g.fillStyle = "#3a5688";
    g.fillRect(6, padTop + 6, pw - 12, ph - 13);
    g.fillStyle = "#8a5836";
    g.fillRect(10, padTop + 8, pw - 20, ph - 17);
    g.fillStyle = "#f4ead4";
    g.fillRect(pw / 2 - 4, padTop + 11, 8, 6);
  }
  return c;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width;
      const h = def.height;
      const [bg, g] = makeCanvas(w * T, h * T);
      const isIzakaya = def.id === "mystia_izakaya";
      const isTerakoya = def.id === "hieda_history_hall";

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
            g.fillStyle = isTerakoya ? "#4c3220" : "#2c1a12";
            g.fillRect(px, py, T, T);
            g.fillStyle = isTerakoya ? "#62412a" : "#44281a";
            g.fillRect(px + 2, py + 2, T - 4, T - 4);
            continue;
          }
          if (isIzakaya) {
            if (ch === "R") paintWovenMat(g, px, py, gx, gy, "#6e262e", "#d4b67e", "#c6a66e");
            else paintSmokedCedar(g, px, py, gx, gy, true);
          } else if (isTerakoya) {
            if (ch === "R") paintSmokedCedar(g, px, py, gx, gy, true);
            else paintWovenMat(g, px, py, gx, gy, "#32444a", "#b8be7c", "#aab070");
          } else {
            // Kourindou antique shop
            if (ch === "R") paintWovenMat(g, px, py, gx, gy, "#c99b44", "#2c3d68", "#24345a");
            else paintSmokedCedar(g, px, py, gx, gy, false);
          }
          if (ch === "D") {
            g.fillStyle = isIzakaya ? "#982230" : isTerakoya ? "#3a5688" : "#7a4e32";
            g.fillRect(px + 3, py + 5, T - 6, T - 10);
            g.fillStyle = "#f4d67c";
            g.fillRect(px + 5, py + 7, T - 10, 2);
          }
        }
      }

      if (isIzakaya) paintIzakayaWall(g, w);
      else if (isTerakoya) paintTerakoyaWall(g, w);
      else paintKourindouWall(g, w);

      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const img = paintProp(p);
        const pw = (p.w ?? 1) * T;
        const x = p.x * T;
        const baseY = (h - p.y) * T;
        objects.push({ img, x, y: baseY - img.height, w: pw, h: img.height, baseY: baseY - 2 });
      }

      return {
        background: bg,
        objects,
        bgColor: isIzakaya ? "#1a0e0a" : isTerakoya ? "#1c1812" : "#121018",
        drawOver(ctx: CanvasRenderingContext2D, now: number, _view: ViewRect): void {
          const t = now * 0.001;
          ctx.save();
          if (isIzakaya) {
            // Warm flickering orange lantern pools & rising yakitori grill steam!
            const glow = 0.09 + 0.03 * Math.sin(t * 2.4);
            ctx.fillStyle = `rgba(255, 168, 72, ${glow})`;
            for (let gx = 2; gx < w - 2; gx += 4) {
              ctx.beginPath();
              ctx.arc(gx * T + 16, 48, 36, 0, Math.PI * 2);
              ctx.fill();
            }
            // Rising savory charcoal steam wisps over the center grill
            const cx = Math.floor(w / 2) * T;
            for (let i = 0; i < 6; i++) {
              const phase = (t * 0.55 + i * 0.17) % 1;
              const sx = cx + Math.sin(t * 1.5 + i * 2) * 14 + (i - 2.5) * 6;
              const sy = 56 - phase * 26;
              ctx.fillStyle = `rgba(255, 240, 220, ${(1 - phase) * 0.25})`;
              ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
            }
          } else {
            // Soft sunlit dust motes floating through Terakoya / Kourindou
            for (let i = 0; i < 10; i++) {
              const mx = ((i * 79 + t * 5) % (w * T - 64)) + 32;
              const my = ((i * 53 + Math.sin(t + i) * 12) % (h * T - 96)) + 64;
              ctx.fillStyle = isTerakoya ? "rgba(255, 244, 200, 0.3)" : "rgba(186, 224, 255, 0.3)";
              ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
            }
          }
          if (isTerakoya && mood.gloom > 0.01) {
            ctx.fillStyle = `rgba(14, 10, 34, ${mood.gloom * 0.97})`;
            ctx.fillRect(0, 0, w * T, h * T);
          }
          ctx.restore();
        },
      };
    },
  };
}
