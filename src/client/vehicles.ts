/**
 * Procedural 16-bit pixel-art Touhou vehicle renderer (zero external assets, cached offscreen sprites).
 * Renders three distinct, richly shaded 4-directional Gensokyo rides matched to 32x32 chibi scale:
 *  - Vehicle 1: Marisa's Magic Broom (polished cedar broomstick, golden straw bristles, scarlet bow,
 *               trailing twinkling gold starlight dust)
 *  - Vehicle 2: Kappa Steam Scooter (Nitori's teal-and-brass steam-powered scooter, spoked wheels,
 *               copper boiler pipe, glowing headlamp cone, and drifting white steam puffs)
 *  - Vehicle 3: Hakurei Yin-Yang Hover-Orb (floating golden-trimmed crimson & pearl Yin-Yang
 *               spell-card disc with orbiting danmaku pearls and radiant aura trail)
 */
import { Dir, VehicleKind } from "../shared/protocol";

const SPRITE_W = 44;
const SPRITE_H = 36;
const ANCHOR_X = 22;
const ANCHOR_Y = 20;

type Layer = "back" | "front";

function px(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string): void {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function drawWheel(
  g: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  brassRim: boolean,
  spin: number
): void {
  px(g, cx - 2, cy - 4, 5, 9, "#18181b");
  px(g, cx - 4, cy - 2, 9, 5, "#18181b");
  px(g, cx - 3, cy - 3, 7, 7, "#18181b");
  px(g, cx - 2, cy - 3, 5, 7, "#27272a");
  px(g, cx - 3, cy - 2, 7, 5, "#27272a");
  const rimCol = brassRim ? "#fcd34d" : "#94a3b8";
  px(g, cx - 1, cy - 2, 3, 5, rimCol);
  px(g, cx - 2, cy - 1, 5, 3, rimCol);
  px(g, cx - 1, cy - 1, 3, 3, brassRim ? "#b45309" : "#475569");
  if (spin === 0) {
    px(g, cx, cy - 2, 1, 5, "#fef9c3");
    px(g, cx - 2, cy, 5, 1, "#fde68a");
  } else {
    px(g, cx - 1, cy - 1, 1, 1, "#fef9c3");
    px(g, cx + 1, cy + 1, 1, 1, "#fef9c3");
    px(g, cx + 1, cy - 1, 1, 1, "#fde68a");
    px(g, cx - 1, cy + 1, 1, 1, "#fde68a");
  }
  px(g, cx, cy, 1, 1, "#451a03");
}

function drawOutlinedPill(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  outline = "#2a1810"
): void {
  px(g, x + 1, y, w - 2, h, outline);
  px(g, x, y + 1, w, h - 2, outline);
  px(g, x + 1, y + 1, w - 2, h - 2, fill);
}

/** Draw right-facing Marisa's Magic Broom onto a 44x36 canvas (left is horizontally mirrored). */
function paintBroomSide(g: CanvasRenderingContext2D, layer: Layer, spin: number): void {
  const cx = ANCHOR_X;
  const cy = ANCHOR_Y + 4;

  if (layer === "back") {
    // Sweeping golden straw tail bristles (left / rear)
    drawOutlinedPill(g, cx - 18, cy - 3, 12, 9, "#eab308", "#3f2612");
    px(g, cx - 17, cy - 2, 9, 2, "#fde047");
    px(g, cx - 16, cy + 1, 9, 2, "#ca8a04");
    px(g, cx - 18, cy + 3, 8, 1, "#a16207");
    // Bristle notches at very tail tip
    px(g, cx - 19, cy - 1, 2, 1, "#fde047");
    px(g, cx - 19, cy + 2, 2, 1, "#eab308");
    // Scarlet ribbon & gold binding band around bristles
    px(g, cx - 8, cy - 3, 3, 9, "#2a1810");
    px(g, cx - 7, cy - 2, 2, 7, "#dc2626");
    px(g, cx - 7, cy, 2, 2, "#facc15");
    // Hanging red ribbon tails
    px(g, cx - 9, cy + 5, 2, 3, "#dc2626");
    px(g, cx - 6, cy + 5, 2, 2, "#b91c1c");

    // Long polished cedar broom handle stretching right
    px(g, cx - 6, cy - 1, 22, 4, "#2a1810");
    px(g, cx - 5, cy, 20, 2, "#b45309");
    px(g, cx - 5, cy, 20, 1, "#d97706");
    // Tiny golden star charm at front tip
    px(g, cx + 15, cy - 2, 3, 5, "#2a1810");
    px(g, cx + 16, cy - 1, 2, 3, "#fde047");
    px(g, cx + 17, cy, 2, 1, "#fef9c3");
    if (spin === 0) {
      px(g, cx - 20, cy - 4, 2, 2, "#fef08a");
    } else {
      px(g, cx - 19, cy + 6, 2, 2, "#fde047");
    }
  } else {
    // Subtle front shine over rider's knee on broomstick
    px(g, cx - 1, cy, 6, 2, "#d97706");
    px(g, cx, cy, 4, 1, "#f59e0b");
  }
}

/** Draw right-facing Kappa Steam Scooter onto a 44x36 canvas (left is horizontally mirrored). */
function paintKappaScooterSide(g: CanvasRenderingContext2D, layer: Layer, spin: number): void {
  const cx = ANCHOR_X;
  const cy = ANCHOR_Y;
  const wheelY = cy + 8;
  const rearX = cx - 9;
  const frontX = cx + 9;

  if (layer === "back") {
    drawWheel(g, rearX, wheelY, true, spin);
    drawWheel(g, frontX, wheelY, true, spin);

    // Copper exhaust pipe & brass boiler valve
    px(g, rearX - 7, wheelY - 3, 7, 3, "#2a1810");
    px(g, rearX - 6, wheelY - 2, 5, 1, "#f59e0b");
    px(g, rearX - 7, wheelY - 6, 3, 4, "#b45309");

    // Teal Kappa chassis body & brass trim
    drawOutlinedPill(g, rearX - 4, cy - 1, 13, 8, "#0d9488", "#134e4a");
    px(g, rearX - 2, cy, 9, 2, "#2dd4bf");
    px(g, rearX - 2, cy + 3, 9, 2, "#fcd34d"); // brass stripe
    // Floorboard
    px(g, rearX + 4, wheelY - 2, 10, 3, "#134e4a");
    px(g, rearX + 5, wheelY - 1, 8, 1, "#5eead4");

    // Leather seat
    drawOutlinedPill(g, cx - 9, cy - 4, 10, 4, "#92400e", "#2a1810");
    px(g, cx - 8, cy - 3, 7, 1, "#d97706");

    // Front teal leg-shield + brass kappa emblem
    for (let i = 0; i < 11; i++) {
      const fx = frontX - 2 + Math.floor(i * 0.25);
      const fy = cy - 5 + i;
      px(g, fx - 1, fy, 5, 1, "#134e4a");
      px(g, fx, fy, 3, 1, i < 5 ? "#14b8a6" : "#0f766e");
    }
    px(g, frontX + 1, cy - 1, 2, 2, "#fde047");

    // Brass headlamp + handlebars
    drawOutlinedPill(g, frontX - 3, cy - 8, 6, 4, "#0d9488", "#134e4a");
    px(g, frontX + 2, cy - 7, 2, 3, "#fef08a");
    px(g, frontX - 5, cy - 7, 3, 2, "#2a1810");
  } else {
    px(g, cx - 4, wheelY - 2, 7, 3, "#134e4a");
    px(g, cx - 3, wheelY - 1, 5, 1, "#f59e0b");
  }
}

/** Floating Hakurei Yin-Yang Spell-Card Hover-Disc (Vehicle 3) drawn in back/front layers. */
function paintYinYangOrb(g: CanvasRenderingContext2D, layer: Layer, spin: number): void {
  const cx = ANCHOR_X;
  const cy = ANCHOR_Y + 6;
  if (layer === "back") {
    // Glowing golden rimmed hover-disc beneath feet
    drawOutlinedPill(g, cx - 15, cy - 3, 30, 10, "#facc15", "#581c87");
    drawOutlinedPill(g, cx - 13, cy - 2, 26, 8, "#fff8eb", "#7c2d12");
    // Crimson half of Yin-Yang
    px(g, cx, cy - 1, 12, 6, "#dc2626");
    px(g, cx - 3, cy - 1, 4, 3, "#dc2626");
    px(g, cx + 1, cy + 2, 3, 3, "#fff8eb");
    // Yin-Yang eyes
    px(g, cx + 5, cy, 2, 2, "#fff8eb");
    px(g, cx - 7, cy + 2, 2, 2, "#dc2626");
    // Twin floating spell-card talismans / orbiting pearls
    const off = spin === 0 ? 0 : 2;
    px(g, cx - 19, cy - 2 + off, 3, 3, "#f472b6");
    px(g, cx + 16, cy - off, 3, 3, "#38bdf8");
  } else {
    // Front golden highlight rim over rider's boots
    px(g, cx - 11, cy + 4, 22, 2, "#fde047");
    px(g, cx - 7, cy + 5, 14, 1, "#fef9c3");
  }
}

/** Front-facing (Dir.Down) Magic Broom & Kappa Steam Scooter. */
function paintFront(g: CanvasRenderingContext2D, vehicle: VehicleKind, layer: Layer, spin: number): void {
  const cx = ANCHOR_X;
  const cy = ANCHOR_Y;
  if (vehicle === 1) {
    if (layer === "back") {
      // Straw bristles fanning behind rider
      drawOutlinedPill(g, cx - 5, cy + 2, 10, 6, "#eab308", "#3f2612");
      px(g, cx - 3, cy + 3, 6, 2, "#fde047");
    } else {
      // Broom tip pointing forward with golden star
      px(g, cx - 2, cy + 3, 4, 7, "#2a1810");
      px(g, cx - 1, cy + 4, 2, 5, "#d97706");
      px(g, cx - 1, cy + 8, 2, 2, "#fde047");
      if (spin === 0) px(g, cx + 4, cy + 6, 2, 2, "#fef08a");
    }
    return;
  }

  if (layer === "back") {
    px(g, cx - 2, cy + 5, 4, 8, "#18181b");
    px(g, cx - 1, cy + 6, 2, 6, spin === 0 ? "#3f3f46" : "#52525b");
    px(g, cx - 8, cy - 7, 16, 2, "#134e4a");
    px(g, cx - 7, cy - 7, 14, 1, "#fcd34d");
  } else {
    drawOutlinedPill(g, cx - 6, cy - 1, 12, 9, "#0d9488", "#134e4a");
    px(g, cx - 4, cy, 8, 2, "#2dd4bf");
    px(g, cx - 1, cy + 1, 2, 6, "#fde047");
    drawOutlinedPill(g, cx - 3, cy - 7, 6, 4, "#b45309", "#2a1810");
    px(g, cx - 2, cy - 6, 4, 2, "#fef08a");
  }
}

/** Rear-facing (Dir.Up) Magic Broom & Kappa Steam Scooter. */
function paintBack(g: CanvasRenderingContext2D, vehicle: VehicleKind, layer: Layer, spin: number): void {
  const cx = ANCHOR_X;
  const cy = ANCHOR_Y;
  if (vehicle === 1) {
    if (layer === "front") {
      // Prominent straw bristles & scarlet ribbon facing camera!
      drawOutlinedPill(g, cx - 6, cy + 3, 12, 7, "#eab308", "#3f2612");
      px(g, cx - 4, cy + 4, 8, 2, "#fde047");
      px(g, cx - 3, cy + 2, 6, 2, "#dc2626");
      px(g, cx - 1, cy + 2, 2, 2, "#facc15");
      if (spin === 0) px(g, cx - 7, cy + 8, 2, 2, "#fef08a");
    } else {
      px(g, cx - 2, cy + 1, 4, 5, "#b45309");
    }
    return;
  }

  if (layer === "back") {
    px(g, cx - 8, cy - 6, 16, 2, "#134e4a");
    px(g, cx - 7, cy - 6, 14, 1, "#fcd34d");
  } else {
    px(g, cx - 2, cy + 6, 4, 7, "#18181b");
    px(g, cx - 1, cy + 7, 2, 5, spin === 0 ? "#3f3f46" : "#52525b");
    drawOutlinedPill(g, cx - 6, cy, 12, 8, "#0d9488", "#134e4a");
    px(g, cx - 4, cy + 1, 8, 2, "#2dd4bf");
    px(g, cx - 2, cy + 4, 4, 2, "#ef4444"); // ruby tail lamp
    px(g, cx + 4, cy + 6, 3, 2, "#f59e0b"); // copper exhaust
  }
}

const HEADLIGHT_POLY: Record<Dir, ReadonlyArray<readonly [number, number]>> = {
  [Dir.Right]: [[11, -5], [30, -11], [30, 5]],
  [Dir.Left]: [[-11, -5], [-30, -11], [-30, 5]],
  [Dir.Down]: [[-3, 1], [3, 1], [11, 22], [-11, 22]],
  [Dir.Up]: [[-3, -8], [3, -8], [9, -22], [-9, -22]],
};

export class VehicleRenderer {
  private cache = new Map<string, HTMLCanvasElement>();
  private headlightCones = new Map<Dir, { canvas: HTMLCanvasElement; ox: number; oy: number }>();

  private getHeadlightCone(dir: Dir): { canvas: HTMLCanvasElement; ox: number; oy: number } | null {
    const cached = this.headlightCones.get(dir);
    if (cached) return cached;
    if (typeof document === "undefined") return null;
    const pts = HEADLIGHT_POLY[dir];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const [x, y] of pts) {
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    const ox = Math.floor(minX);
    const oy = Math.floor(minY);
    const c = document.createElement("canvas");
    c.width = Math.ceil(maxX) - ox + 1;
    c.height = Math.ceil(maxY) - oy + 1;
    const g = c.getContext("2d");
    if (g) {
      g.fillStyle = "rgba(254, 240, 138, 0.20)";
      g.beginPath();
      g.moveTo(pts[0][0] - ox, pts[0][1] - oy);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0] - ox, pts[i][1] - oy);
      g.closePath();
      g.fill();
    }
    const entry = { canvas: c, ox, oy };
    this.headlightCones.set(dir, entry);
    return entry;
  }

  private getSprite(vehicle: VehicleKind, dir: Dir, layer: Layer, spin: number): HTMLCanvasElement | null {
    if (typeof document === "undefined" || vehicle === 0) return null;
    const key = `${vehicle}:${dir}:${layer}:${spin}`;
    const existing = this.cache.get(key);
    if (existing) return existing;

    const c = document.createElement("canvas");
    c.width = SPRITE_W;
    c.height = SPRITE_H;
    const g = c.getContext("2d");
    if (!g) return null;
    g.imageSmoothingEnabled = false;

    if (vehicle === 3) {
      paintYinYangOrb(g, layer, spin);
    } else if (dir === Dir.Right) {
      if (vehicle === 1) paintBroomSide(g, layer, spin);
      else paintKappaScooterSide(g, layer, spin);
    } else if (dir === Dir.Left) {
      g.translate(SPRITE_W, 0);
      g.scale(-1, 1);
      if (vehicle === 1) paintBroomSide(g, layer, spin);
      else paintKappaScooterSide(g, layer, spin);
    } else if (dir === Dir.Down) {
      paintFront(g, vehicle, layer, spin);
    } else {
      paintBack(g, vehicle, layer, spin);
    }

    this.cache.set(key, c);
    return c;
  }

  drawBack(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: Dir,
    vehicle: VehicleKind,
    moving: boolean,
    phase: number
  ): void {
    if (vehicle === 0) return;

    if (vehicle === 3) {
      // Soft crimson-gold radiant floating halo under the Yin-Yang Hover-Orb
      const grad = ctx.createRadialGradient(cx, cy + 7, 3, cx, cy + 7, 22);
      grad.addColorStop(0, "rgba(250, 204, 21, 0.34)");
      grad.addColorStop(0.6, "rgba(244, 63, 94, 0.16)");
      grad.addColorStop(1, "rgba(192, 132, 252, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 22, cy - 15, 44, 44);
    } else if (vehicle === 2) {
      const cone = this.getHeadlightCone(dir);
      if (cone) ctx.drawImage(cone.canvas, cx + cone.ox, cy + cone.oy);
    }

    if (moving) {
      const p1 = phase;
      const p2 = (phase + 0.5) % 1;
      if (vehicle === 3) {
        // Orbiting rainbow/sakura danmaku trail behind the Yin-Yang Hover-Orb!
        for (const p of [p1, p2]) {
          const dist = 10 + p * 16;
          const ox = dir === Dir.Right ? -dist : dir === Dir.Left ? dist : Math.sin(p * Math.PI * 2) * 8;
          const oy = dir === Dir.Down ? -dist * 0.6 : dir === Dir.Up ? dist * 0.5 : 5 + Math.cos(p * Math.PI * 2) * 4;
          ctx.fillStyle = p < 0.5 ? "rgba(244, 114, 182, 0.85)" : "rgba(192, 132, 252, 0.8)";
          ctx.fillRect(Math.round(cx + ox) - 1, Math.round(cy + oy) - 1, 3, 3);
          ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
          ctx.fillRect(Math.round(cx + ox), Math.round(cy + oy), 1, 1);
        }
      } else if (vehicle === 1) {
        // Marisa's twinkling gold starlight dust behind Magic Broom!
        for (const p of [p1, p2]) {
          const dist = 12 + p * 14;
          const ox = dir === Dir.Right ? -dist : dir === Dir.Left ? dist : (p - 0.5) * 6;
          const oy = dir === Dir.Down ? -dist * 0.6 : dir === Dir.Up ? dist * 0.5 : 4 - p * 4;
          const sz = p < 0.5 ? 3 : 2;
          ctx.fillStyle = p < 0.5 ? "rgba(254, 240, 138, 0.85)" : "rgba(250, 204, 21, 0.55)";
          ctx.fillRect(Math.round(cx + ox), Math.round(cy + oy), sz, sz);
        }
      } else {
        // Kappa Steam Scooter white steam puffs!
        for (const p of [p1, p2]) {
          const dist = 13 + p * 12;
          const ox = dir === Dir.Right ? -dist : dir === Dir.Left ? dist : 4;
          const oy = dir === Dir.Down ? -dist * 0.6 : dir === Dir.Up ? dist * 0.5 : 5 - p * 4;
          const r = 1.6 + p * 2.2;
          ctx.fillStyle = `rgba(226, 232, 240, ${(1 - p) * 0.45})`;
          ctx.beginPath();
          ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const spin = moving && phase >= 0.5 ? 1 : 0;
    const spr = this.getSprite(vehicle, dir, "back", spin);
    if (spr) {
      ctx.drawImage(spr, cx - ANCHOR_X, cy - ANCHOR_Y);
    }
  }

  drawFront(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: Dir,
    vehicle: VehicleKind,
    moving: boolean,
    phase: number
  ): void {
    if (vehicle === 0) return;
    const spin = moving && phase >= 0.5 ? 1 : 0;
    const spr = this.getSprite(vehicle, dir, "front", spin);
    if (spr) {
      ctx.drawImage(spr, cx - ANCHOR_X, cy - ANCHOR_Y);
    }
  }
}
