/**
 * Pre-baked Offscreen Radial Glow Sprite Cache (`glow_cache.ts`).
 *
 * Eliminates 40-80 per-frame `ctx.createRadialGradient()` + `rgba(...)` string
 * allocations across `outdoor_fx.ts`, `weather.ts`, and `easter_eggs.ts`.
 * Each tint is rendered ONCE onto a lightweight 64x64 offscreen canvas (~16 KB)
 * and blitted with hardware-accelerated `ctx.drawImage()` + `ctx.globalAlpha`.
 */

export type GlowTint =
  | "warm_lantern"
  | "dango_gold"
  | "fire_amber"
  | "cyan_spore"
  | "violet_gap"
  | "emerald_cauldron"
  | "ice_vending"
  | "moon_gold"
  | "scarlet_mist"
  | "onsen_teal"
  | "sapphire_anchor"
  | "bus_headlight";

const GLOW_STOPS: Record<GlowTint, ReadonlyArray<[number, string]>> = {
  warm_lantern: [
    [0, "rgba(255, 214, 120, 1)"],
    [0.52, "rgba(255, 186, 82, 0.38)"],
    [1, "rgba(255, 175, 72, 0)"],
  ],
  dango_gold: [
    [0, "rgba(255, 198, 108, 1)"],
    [0.55, "rgba(255, 152, 72, 0.36)"],
    [1, "rgba(255, 140, 64, 0)"],
  ],
  fire_amber: [
    [0, "rgba(255, 168, 56, 1)"],
    [0.55, "rgba(239, 68, 68, 0.42)"],
    [1, "rgba(234, 88, 12, 0)"],
  ],
  cyan_spore: [
    [0, "rgba(96, 226, 255, 1)"],
    [0.58, "rgba(192, 132, 252, 0.48)"],
    [1, "rgba(139, 92, 246, 0)"],
  ],
  violet_gap: [
    [0, "rgba(192, 132, 252, 1)"],
    [0.58, "rgba(225, 29, 72, 0.42)"],
    [1, "rgba(88, 28, 135, 0)"],
  ],
  emerald_cauldron: [
    [0, "rgba(74, 250, 178, 1)"],
    [0.58, "rgba(168, 85, 247, 0.38)"],
    [1, "rgba(16, 185, 129, 0)"],
  ],
  ice_vending: [
    [0, "rgba(214, 244, 255, 1)"],
    [0.55, "rgba(125, 211, 252, 0.36)"],
    [1, "rgba(125, 211, 252, 0)"],
  ],
  moon_gold: [
    [0, "rgba(254, 249, 195, 1)"],
    [0.45, "rgba(253, 224, 71, 0.46)"],
    [1, "rgba(253, 224, 71, 0)"],
  ],
  scarlet_mist: [
    [0, "rgba(244, 63, 94, 1)"],
    [0.55, "rgba(225, 29, 72, 0.38)"],
    [1, "rgba(244, 63, 94, 0)"],
  ],
  onsen_teal: [
    [0, "rgba(154, 244, 238, 1)"],
    [0.55, "rgba(94, 234, 212, 0.36)"],
    [1, "rgba(45, 212, 191, 0)"],
  ],
  sapphire_anchor: [
    [0, "rgba(96, 205, 255, 1)"],
    [0.58, "rgba(250, 204, 21, 0.4)"],
    [1, "rgba(56, 189, 248, 0)"],
  ],
  bus_headlight: [
    [0, "rgba(254, 243, 199, 1)"],
    [0.5, "rgba(254, 243, 199, 0.42)"],
    [1, "rgba(254, 243, 199, 0)"],
  ],
};

const SPRITE_SIZE = 64;
const cache = new Map<GlowTint, HTMLCanvasElement>();

function getGlowSprite(tint: GlowTint): HTMLCanvasElement | null {
  let c = cache.get(tint);
  if (c) return c;
  if (typeof document === "undefined") return null;
  c = document.createElement("canvas");
  c.width = SPRITE_SIZE;
  c.height = SPRITE_SIZE;
  const gctx = c.getContext("2d");
  if (!gctx) return null;
  const half = SPRITE_SIZE / 2;
  const grad = gctx.createRadialGradient(half, half, 2, half, half, half);
  const stops = GLOW_STOPS[tint];
  for (let i = 0; i < stops.length; i++) {
    grad.addColorStop(stops[i]![0], stops[i]![1]);
  }
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  cache.set(tint, c);
  return c;
}

/** Draw a circular radial glow halo using a cached GPU texture (zero per-frame allocations!). */
export function drawGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  tint: GlowTint,
  alpha: number,
): void {
  if (alpha <= 0.005 || radius <= 0) return;
  const sprite = getGlowSprite(tint);
  if (!sprite) return;
  const prevAlpha = ctx.globalAlpha;
  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = true;
  ctx.globalAlpha = prevAlpha * alpha;
  ctx.drawImage(sprite, cx - radius, cy - radius, radius * 2, radius * 2);
  ctx.globalAlpha = prevAlpha;
  ctx.imageSmoothingEnabled = prevSmooth;
}

/** Draw an elliptical radial glow (e.g. wide drifting Scarlet Mist ribbon) with zero allocations. */
export function drawGlowEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tint: GlowTint,
  alpha: number,
): void {
  if (alpha <= 0.005 || rx <= 0 || ry <= 0) return;
  const sprite = getGlowSprite(tint);
  if (!sprite) return;
  const prevAlpha = ctx.globalAlpha;
  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = true;
  ctx.globalAlpha = prevAlpha * alpha;
  ctx.drawImage(sprite, cx - rx, cy - ry, rx * 2, ry * 2);
  ctx.globalAlpha = prevAlpha;
  ctx.imageSmoothingEnabled = prevSmooth;
}
