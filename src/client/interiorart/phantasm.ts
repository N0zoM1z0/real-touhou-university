/**
 * Phantasm Hall — Ninth Period Dream Sanctuary bespoke 16-bit pixel-art pack ("phantasm").
 *
 * Handcrafted for `phantasm_hall`:
 *   - Deep starry cosmos boundary border & moonlit lavender-slate floating flagstones
 *   - Giant luminous Six-Seal Phantasm Magic Circle etched across the sanctuary floor
 *   - North-wall Ninth Period Dream Horizon featuring the Imperishable Full Moon over twilight
 *     clouds, floating upside-down stairways, and Yukari's crimson-ribboned Boundary Gaps
 *   - Animated rising Doremy dream bubbles, twinkling starlight, and breathing magic circle glow
 */
import type { InteriorDef, InteriorProp } from "../../shared/interiors";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;

export const PHANTASM_SPRITES: ReadonlySet<string> = new Set([
  "phantasm_seal_altar",
  "phantasm_dream_orb",
  "phantasm_ledger_stand",
  "phantasm_extra_orb",
  "phantasm_cloud_bench",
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

function paintCosmosVoid(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number): void {
  g.fillStyle = "#120c22";
  g.fillRect(px, py, T, T);
  const h1 = hash(gx, gy, 11);
  if (h1 < 160) {
    const sx = px + (h1 % 26) + 3;
    const sy = py + (hash(gx, gy, 23) % 26) + 3;
    g.fillStyle = h1 < 60 ? "#e2d4ff" : "#9c7ce8";
    g.fillRect(sx, sy, 2, 2);
  }
}

function paintDreamSlate(g: CanvasRenderingContext2D, px: number, py: number, gx: number, gy: number, sanctum: boolean): void {
  const base = sanctum ? "#2a1e46" : "#241b3c";
  const hi = sanctum ? "#352658" : "#2f244c";
  const seam = sanctum ? "#4a3278" : "#18112b";
  g.fillStyle = base;
  g.fillRect(px, py, T, T);
  const tone = hash(gx, gy, 4);
  if (tone < 110) {
    g.fillStyle = hi;
    g.fillRect(px + 2, py + 2, T - 4, T - 4);
  }
  g.fillStyle = seam;
  g.fillRect(px, py + T - 1, T, 1);
  g.fillRect(px + T - 1, py, 1, T);
  // Tiny luminous amethyst dust flecks
  if (tone > 205) {
    g.fillStyle = "#b896ff";
    g.fillRect(px + ((tone * 3) % 22) + 4, py + ((tone * 7) % 22) + 4, 2, 2);
  }
}

function drawBoundaryGap(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  // Dark abyssal slit
  g.fillStyle = "#090510";
  g.beginPath();
  g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  g.fill();
  // Crimson ribbon border
  g.strokeStyle = "#b82848";
  g.lineWidth = 2;
  g.beginPath();
  g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  g.stroke();
  // White frill dots along rim
  g.fillStyle = "#f2e8f8";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.fillRect(Math.round(x + w / 2 + Math.cos(a) * (w / 2)), Math.round(y + h / 2 + Math.sin(a) * (h / 2)), 2, 2);
  }
  // Golden watching eye inside the gap
  const ex = Math.round(x + w / 2);
  const ey = Math.round(y + h / 2);
  g.fillStyle = "#f4d46c";
  g.fillRect(ex - 4, ey - 2, 8, 4);
  g.fillStyle = "#220a18";
  g.fillRect(ex - 1, ey - 2, 2, 4);
}

function paintDreamHorizonWall(g: CanvasRenderingContext2D, W: number): void {
  const wallH = T * 2;
  // Twilight purple-indigo cosmos backdrop
  const sky = g.createLinearGradient(0, 0, 0, wallH);
  sky.addColorStop(0, "#100824");
  sky.addColorStop(0.55, "#26164a");
  sky.addColorStop(1, "#44246e");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, wallH);

  // Twinkling stars
  for (let i = 0; i < 38; i++) {
    const sx = (i * 47 + 19) % (W - 24) + 12;
    const sy = (i * 29 + 7) % (wallH - 18) + 4;
    g.fillStyle = i % 3 === 0 ? "#ffeaa8" : "#d8c4ff";
    g.fillRect(sx, sy, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
  }

  // Giant Imperishable Full Moon in center
  const cx = Math.floor(W / 2);
  g.fillStyle = "rgba(255, 232, 178, 0.22)";
  g.beginPath();
  g.arc(cx, 32, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#fff1c6";
  g.beginPath();
  g.arc(cx, 32, 22, 0, Math.PI * 2);
  g.fill();
  // Soft moon craters / lunar rabbit silhouette
  g.fillStyle = "#e6d19c";
  g.fillRect(cx - 9, 25, 6, 8);
  g.fillRect(cx - 5, 29, 7, 6);
  g.fillRect(cx + 4, 22, 6, 5);

  // Drifting dream clouds along horizon bottom
  const clouds = [
    [24, 46, 92, 16],
    [130, 50, 78, 14],
    [cx - 88, 48, 70, 14],
    [cx + 22, 49, 86, 15],
    [W - 140, 45, 110, 18],
  ];
  for (const [bx, by, bw, bh] of clouds) {
    g.fillStyle = "#361e5c";
    g.fillRect(bx, by, bw, bh);
    g.fillStyle = "#623d94";
    g.fillRect(bx + 6, by + 2, bw - 12, 5);
    g.fillStyle = "#966ec8";
    g.fillRect(bx + 14, by + 2, bw - 28, 2);
  }

  // Floating upside-down Escher stone stair motifs flanking the moon
  for (const dir of [-1, 1]) {
    const sx = cx + dir * 116;
    for (let step = 0; step < 5; step++) {
      g.fillStyle = "#5c4a82";
      g.fillRect(sx + dir * step * 9 - 8, 14 + step * 6, 16, 5);
      g.fillStyle = "#8a78b4";
      g.fillRect(sx + dir * step * 9 - 8, 14 + step * 6, 16, 2);
    }
  }

  // Yukari's Boundary Gaps peeking near the upper corners
  drawBoundaryGap(g, T + 18, 14, 34, 14);
  drawBoundaryGap(g, W - T - 54, 14, 34, 14);

  // Ornate obsidian-and-gold astral balustrade at floor seam
  g.fillStyle = "#180f30";
  g.fillRect(0, wallH - 7, W, 7);
  g.fillStyle = "#c8a258";
  g.fillRect(T, wallH - 7, W - T * 2, 2);
  for (let x = T; x < W - T; x += T) {
    g.fillStyle = "#e6c878";
    g.fillRect(x + 14, wallH - 9, 4, 6);
  }
}

function paintSixSealMagicCircle(g: CanvasRenderingContext2D, w: number, h: number): void {
  const cx = Math.floor((w * T) / 2);
  const cy = Math.floor((h * T) / 2) + 10;

  // Outer luminous ring
  g.strokeStyle = "rgba(182, 134, 255, 0.45)";
  g.lineWidth = 2;
  g.beginPath();
  g.arc(cx, cy, 66, 0, Math.PI * 2);
  g.stroke();

  g.strokeStyle = "rgba(232, 186, 112, 0.5)";
  g.beginPath();
  g.arc(cx, cy, 56, 0, Math.PI * 2);
  g.stroke();

  // Inner hexagram star
  g.strokeStyle = "rgba(218, 108, 166, 0.42)";
  g.lineWidth = 1.5;
  for (let tri = 0; tri < 2; tri++) {
    g.beginPath();
    for (let k = 0; k <= 3; k++) {
      const a = (k / 3) * Math.PI * 2 + (tri * Math.PI) / 3 - Math.PI / 2;
      const px = cx + Math.cos(a) * 52;
      const py = cy + Math.sin(a) * 52;
      if (k === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
  }

  // Six Seal Medallions around the circle
  const sealCols = ["#e84c54", "#66a2ff", "#f6d874", "#b472ff", "#ff9654", "#6ce2b2"];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const sx = Math.round(cx + Math.cos(a) * 61);
    const sy = Math.round(cy + Math.sin(a) * 61);
    g.fillStyle = "#1a1034";
    g.fillRect(sx - 5, sy - 5, 10, 10);
    g.fillStyle = sealCols[i]!;
    g.fillRect(sx - 3, sy - 3, 6, 6);
    g.fillStyle = "#fff8ee";
    g.fillRect(sx - 1, sy - 1, 2, 2);
  }
}

// --- Prop sprites ---

function buildPhantasmSealAltar(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 20);
  const y0 = 16;
  g.fillStyle = "rgba(10, 4, 24, 0.42)";
  g.fillRect(4, y0 + 28, T * 2 - 8, 6);
  // Obsidian & starlight-gold altar draped with crimson-violet runner
  g.fillStyle = "#1c1238";
  g.fillRect(4, y0 + 4, T * 2 - 8, 26);
  g.fillStyle = "#34225e";
  g.fillRect(6, y0 + 6, T * 2 - 12, 22);
  g.fillStyle = "#982450";
  g.fillRect(20, y0 + 6, 24, 22);
  g.fillStyle = "#e6c46e";
  g.fillRect(4, y0 + 3, T * 2 - 8, 4);
  g.fillRect(22, y0 + 22, 20, 2);
  // Six hovering glowing seal crystals above the altar
  const cols = ["#f0525c", "#74b0ff", "#fae07c", "#c082ff", "#ff9d5c", "#74e8be"];
  for (let i = 0; i < 6; i++) {
    const gx = 9 + i * 8;
    const gy = y0 - 7 + (i % 2 === 0 ? 0 : 2);
    g.fillStyle = cols[i]!;
    g.fillRect(gx, gy, 5, 7);
    g.fillStyle = "#ffffff";
    g.fillRect(gx + 1, gy + 1, 2, 2);
  }
  return c;
}

function buildPhantasmDreamOrb(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(10, 4, 24, 0.38)";
  g.fillRect(6, y0 + 28, 20, 5);
  // Brass & indigo astral plinth
  g.fillStyle = "#261a48";
  g.fillRect(9, y0 + 10, 14, 20);
  g.fillStyle = "#d8b462";
  g.fillRect(7, y0 + 8, 18, 4);
  g.fillRect(7, y0 + 26, 18, 4);
  // Floating glowing crimson-magenta Doremy Dream Orb
  g.fillStyle = "#a62468";
  g.fillRect(8, y0 - 7, 16, 14);
  g.fillStyle = "#e8549c";
  g.fillRect(10, y0 - 5, 12, 10);
  g.fillStyle = "#ffd6ee";
  g.fillRect(12, y0 - 3, 5, 4);
  return c;
}

function buildPhantasmLedgerStand(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 16);
  const y0 = 12;
  g.fillStyle = "rgba(10, 4, 24, 0.38)";
  g.fillRect(6, y0 + 28, T * 2 - 12, 5);
  // Levitating Dream Historiography desk
  g.fillStyle = "#2a1c4e";
  g.fillRect(10, y0 + 10, T * 2 - 20, 18);
  g.fillStyle = "#48327e";
  g.fillRect(6, y0 + 2, T * 2 - 12, 12);
  g.fillStyle = "#e2be68";
  g.fillRect(6, y0 + 2, T * 2 - 12, 2);
  // Open glowing star-charted codex
  g.fillStyle = "#efe8ff";
  g.fillRect(14, y0 - 2, 17, 11);
  g.fillRect(33, y0 - 2, 17, 11);
  g.fillStyle = "#6c48b8";
  g.fillRect(17, y0 + 1, 11, 2);
  g.fillRect(17, y0 + 5, 9, 2);
  g.fillStyle = "#d84c82";
  g.fillRect(36, y0 + 1, 10, 5);
  return c;
}

function buildPhantasmExtraOrb(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T, T + 18);
  const y0 = 14;
  g.fillStyle = "rgba(10, 4, 24, 0.38)";
  g.fillRect(6, y0 + 28, 20, 5);
  // Extra-Stage Danmaku Resonance pedestal
  g.fillStyle = "#20163e";
  g.fillRect(8, y0 + 8, 16, 22);
  g.fillStyle = "#7c58c4";
  g.fillRect(10, y0 + 10, 12, 18);
  g.fillStyle = "#e6c46e";
  g.fillRect(6, y0 + 6, 20, 4);
  // Hovering Yin-Yang crystal + orbiting bullets
  g.fillStyle = "#f4eeff";
  g.fillRect(11, y0 - 6, 10, 10);
  g.fillStyle = "#d63268";
  g.fillRect(16, y0 - 6, 5, 10);
  g.fillStyle = "#9ce6ff";
  g.fillRect(5, y0 - 4, 3, 3);
  g.fillRect(24, y0 - 1, 3, 3);
  g.fillRect(15, y0 - 11, 3, 3);
  return c;
}

function buildPhantasmCloudBench(): HTMLCanvasElement {
  const [c, g] = makeCanvas(T * 2, T + 4);
  const y0 = 6;
  g.fillStyle = "rgba(10, 4, 24, 0.32)";
  g.fillRect(4, y0 + 22, T * 2 - 8, 5);
  // Plush twilight-velvet dream pew with starlight gold trim
  g.fillStyle = "#1c1238";
  g.fillRect(6, y0 + 16, 5, 9);
  g.fillRect(T * 2 - 11, y0 + 16, 5, 9);
  g.fillStyle = "#482a7c";
  g.fillRect(4, y0 + 6, T * 2 - 8, 14);
  g.fillStyle = "#6c44ae";
  g.fillRect(7, y0 + 8, T * 2 - 14, 8);
  g.fillStyle = "#e6c46e";
  g.fillRect(4, y0 + 6, T * 2 - 8, 2);
  g.fillRect(4, y0 + 18, T * 2 - 8, 2);
  // Crescent armrest accents
  g.fillStyle = "#fae092";
  g.fillRect(6, y0 + 9, 3, 6);
  g.fillRect(T * 2 - 9, y0 + 9, 3, 6);
  return c;
}

export function createArtPack(): ArtPack {
  const sprites = new Map<string, HTMLCanvasElement>([
    ["phantasm_seal_altar", buildPhantasmSealAltar()],
    ["phantasm_dream_orb", buildPhantasmDreamOrb()],
    ["phantasm_ledger_stand", buildPhantasmLedgerStand()],
    ["phantasm_extra_orb", buildPhantasmExtraOrb()],
    ["phantasm_cloud_bench", buildPhantasmCloudBench()],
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
            paintCosmosVoid(g, px, py, gx, gy);
          } else if (ch === "R") {
            paintDreamSlate(g, px, py, gx, gy, true);
          } else {
            paintDreamSlate(g, px, py, gx, gy, false);
          }
          if (ch === "D") {
            g.fillStyle = "#4c2c84";
            g.fillRect(px + 2, py + 5, T - 4, T - 10);
            g.fillStyle = "#e2be68";
            g.fillRect(px + 4, py + 7, T - 8, 2);
          }
        }
      }

      paintDreamHorizonWall(g, W);
      paintSixSealMagicCircle(g, w, h);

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
        // Breathing glow on the central Six-Seal Magic Circle
        const cx = Math.floor(W / 2);
        const cy = Math.floor(H / 2) + 10;
        const pulse = 0.12 + 0.06 * Math.sin(t * 1.8);
        const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, 84);
        cg.addColorStop(0, `rgba(196, 134, 255, ${pulse + 0.08})`);
        cg.addColorStop(0.65, `rgba(224, 96, 168, ${pulse * 0.55})`);
        cg.addColorStop(1, "rgba(120, 60, 200, 0)");
        ctx.fillStyle = cg;
        ctx.fillRect(cx - 88, cy - 88, 176, 176);

        // Soft glow on the Imperishable Full Moon
        const mg = ctx.createRadialGradient(cx, 32, 6, cx, 32, 64);
        mg.addColorStop(0, `rgba(255, 240, 196, ${0.22 + 0.05 * Math.sin(t * 1.4)})`);
        mg.addColorStop(1, "rgba(255, 224, 160, 0)");
        ctx.fillStyle = mg;
        ctx.fillRect(cx - 66, 0, 132, 98);

        // Slowly rising translucent Doremy Dream Bubbles
        for (let i = 0; i < 12; i++) {
          const bx = T + 18 + ((i * 73) % (W - T * 2 - 36)) + Math.sin(t * 1.3 + i) * 7;
          const by = H - T - (((t * (10 + (i % 3) * 4) + i * 43) % (H - T * 2)));
          const r = 3 + (i % 3);
          ctx.strokeStyle = i % 2 === 0 ? "rgba(244, 136, 196, 0.55)" : "rgba(182, 152, 255, 0.55)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(bx, by, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "rgba(255, 246, 255, 0.55)";
          ctx.fillRect(Math.round(bx - 1), Math.round(by - 2), 1, 1);
        }

        // Glow halos over Dream Orbs
        for (const p of (def.props ?? []) as InteriorProp[]) {
          if (p.sprite !== "phantasm_dream_orb" && p.sprite !== "phantasm_extra_orb") continue;
          const ox = p.x * T + 16;
          const oy = (h - 1 - p.y) * T + 6;
          const og = ctx.createRadialGradient(ox, oy, 2, ox, oy, 32);
          og.addColorStop(0, `rgba(236, 108, 188, ${0.28 + 0.08 * Math.sin(t * 2.8 + ox)})`);
          og.addColorStop(1, "rgba(180, 80, 220, 0)");
          ctx.fillStyle = og;
          ctx.fillRect(ox - 34, oy - 34, 68, 68);
        }
        ctx.restore();
      };

      return { background: bg, objects, bgColor: "#0e081c", drawOver };
    },
  };
}
