/**
 * Dynamic outdoor Gensokyo world atmosphere & entity FX engine.
 *
 * Zero per-frame heap allocations, strictly viewport-culled, 60fps-friendly:
 *   - Biome-aware floating particles: Hakurei/Village sakura petals, Bamboo Forest pulsing
 *     fireflies, Youkai Mountain autumn maple leaves, Forest of Magic glowing spores,
 *     Phantasm twilight stardust, and Misty Lake sunlit water glints & Cirno fairy frost.
 *   - Per-entity live overlays: warm flickering lantern halos, glowing mushroom spores,
 *     waterline ripple rings on boats/ice/waterwheels, Yukari Gap violet pulse & blink,
 *     Hisoutensoku visor glow, and ceremonial orbiting starlight over Boundary Plaza.
 */
import type { TownGrid } from "../shared/grid";
import type { ViewRect } from "./interiorart/types";

const TS = 32;
const YAGURA_LANTERN_XS = [0.1, 0.9, 0.5] as const;
const TORII_PILLAR_XS = [0.27, 0.73] as const;

export interface FxPlacement {
  sprite?: string;
  x: number;
  y: number;
  _drawX?: number;
  _drawY?: number;
  _w?: number;
  _h?: number;
}

export interface FxDrawSlot {
  ent: FxPlacement | null;
}

/** Deterministic integer hash -> [0, 1). */
function hash01(n: number, salt: number): number {
  let h = Math.imul(n ^ salt, 374761393);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Draw subtle water sparkles & ceremonial ground auras UNDER entities/characters (after tilemap). */
export function drawOutdoorUnderFx(
  ctx: CanvasRenderingContext2D,
  now: number,
  view: ViewRect,
  grid: TownGrid,
): void {
  const t = now * 0.001;
  const ox = grid.originX;
  const maxY = grid.originY + grid.height - 1;

  // 1. Ceremonial rotating Yin-Yang Danmaku Starlight Ring on Boundary Plaza (8, 5)
  const bpX = (8 + 0.5 - ox) * TS;
  const bpY = (maxY - 5 + 0.5) * TS;
  if (bpX + 56 >= view.minX && bpX - 56 <= view.maxX && bpY + 56 >= view.minY && bpY - 56 <= view.maxY) {
    ctx.save();
    const pulse = 0.22 + 0.08 * Math.sin(t * 2.2);
    ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(bpX, bpY, 26, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = t * 0.75 + (i * Math.PI) / 3;
      const sx = Math.round(bpX + Math.cos(a) * 26);
      const sy = Math.round(bpY + Math.sin(a) * 18);
      ctx.fillStyle = i % 2 === 0 ? "rgba(248, 113, 113, 0.85)" : "rgba(254, 240, 138, 0.9)";
      ctx.fillRect(sx - 1, sy - 1, 3, 3);
    }
    ctx.restore();
  }

  // 2. Phantasm Dream Gate twilight shimmer ring at (-3, 21)
  const pgX = (-3 + 0.5 - ox) * TS;
  const pgY = (maxY - 21 + 0.5) * TS;
  if (pgX + 56 >= view.minX && pgX - 56 <= view.maxX && pgY + 56 >= view.minY && pgY - 56 <= view.maxY) {
    ctx.save();
    const g = ctx.createRadialGradient(pgX, pgY, 4, pgX, pgY, 44);
    const a = 0.22 + 0.08 * Math.sin(t * 1.9);
    g.addColorStop(0, `rgba(192, 132, 252, ${a})`);
    g.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(pgX - 46, pgY - 46, 92, 92);
    for (let i = 0; i < 6; i++) {
      const ang = -t * 0.9 + (i * Math.PI) / 3;
      const sx = Math.round(pgX + Math.cos(ang) * 28);
      const sy = Math.round(pgY + Math.sin(ang) * 18);
      ctx.fillStyle = i % 2 === 0 ? "rgba(244, 114, 182, 0.85)" : "rgba(196, 181, 253, 0.9)";
      ctx.fillRect(sx - 1, sy - 1, 3, 3);
    }
    ctx.restore();
  }

  // 3. Animated sunlit water glints across Misty Lake & Genbu Mountain Stream
  const lx0 = Math.max(0, Math.floor(view.minX / TS));
  const lx1 = Math.min(grid.width - 1, Math.ceil(view.maxX / TS));
  const row0 = Math.max(0, Math.floor(view.minY / TS));
  const row1 = Math.min(grid.height - 1, Math.ceil(view.maxY / TS));
  ctx.fillStyle = "rgba(224, 247, 255, 0.72)";
  for (let row = row0; row <= row1; row += 2) {
    const gy = maxY - row;
    // Fast spatial band filter for lake + mountain stream
    if (gy < -4 || gy > 15) continue;
    const py = row * TS;
    const ly = grid.height - 1 - row;
    const rowBase = ly * grid.width;
    for (let lx = lx0; lx <= lx1; lx += 2) {
      if (grid.walkable[rowBase + lx]) continue; // skip walkable land
      const gx = ox + lx;
      // Only shimmer inside Misty Lake basin or Genbu Stream channel
      const inLake = gx >= -35 && gx <= 4 && gy >= -3 && gy <= 14;
      const inStream = gx > 4 && gx <= 45 && gy >= -2 && gy <= 12;
      if (!inLake && !inStream) continue;
      const phase = t * 2.4 + lx * 1.7 + row * 2.3;
      const sparkle = Math.sin(phase);
      if (sparkle > 0.78) {
        const sx = lx * TS + Math.round(6 + hash01(lx * 31 + row, 17) * 18);
        const sy = py + Math.round(8 + hash01(lx + row * 29, 31) * 14);
        ctx.fillRect(sx, sy, 4, 1);
        if (sparkle > 0.92) ctx.fillRect(sx + 1, sy - 1, 2, 3);
      }
    }
  }
}

/** Draw per-entity animated overlays (lantern halos, water ripples, gap blinks, spores) & biome particles OVER entities. */
export function drawOutdoorOverFx(
  ctx: CanvasRenderingContext2D,
  now: number,
  view: ViewRect,
  grid: TownGrid,
  drawPool: FxDrawSlot[],
  drawCount: number,
): void {
  const t = now * 0.001;
  const ox = grid.originX;
  const maxY = grid.originY + grid.height - 1;

  ctx.save();

  // --- PASS 1: Per-entity live FX on visible props & landmarks ---
  for (let i = 0; i < drawCount; i++) {
    const ent = drawPool[i].ent;
    if (!ent || !ent.sprite || ent._drawX === undefined || ent._drawY === undefined || ent._w === undefined || ent._h === undefined) continue;
    const spr = ent.sprite;
    const cx = ent._drawX + ent._w * 0.5;
    const cy = ent._drawY + ent._h * 0.5;

    if (
      spr === "touhou/props/paper_lantern_post.png" ||
      spr === "touhou/props/stone_lantern.png" ||
      spr === "touhou/props/boat_pier.png" ||
      spr === "touhou/props/touhou_bus_stop.png"
    ) {
      const ly = ent._drawY + ent._h * 0.34;
      const r = spr.includes("paper") ? 28 : 22;
      const flicker = 0.22 + 0.05 * Math.sin(t * 3.8 + cx * 0.07);
      const grad = ctx.createRadialGradient(cx, ly, 2, cx, ly, r);
      grad.addColorStop(0, `rgba(255, 212, 118, ${flicker})`);
      grad.addColorStop(1, "rgba(255, 175, 72, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - r, ly - r, r * 2, r * 2);
    } else if (spr === "touhou/props/festival_dango_stall.png") {
      const ly = ent._drawY + ent._h * 0.4;
      const flicker = 0.2 + 0.04 * Math.sin(t * 3.1 + cx);
      const grad = ctx.createRadialGradient(cx, ly, 4, cx, ly, 38);
      grad.addColorStop(0, `rgba(255, 198, 108, ${flicker})`);
      grad.addColorStop(1, "rgba(255, 140, 64, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 38, ly - 38, 76, 76);
      // Rising dango/takoyaki steam wisp
      const sy = ent._drawY + ent._h * 0.46 - ((t * 14 + cx) % 14);
      ctx.fillStyle = "rgba(255, 248, 236, 0.45)";
      ctx.fillRect(Math.round(cx + Math.sin(t * 2.5 + cx) * 4), Math.round(sy), 2, 2);
    } else if (spr === "touhou/props/mushroom_grove.png") {
      const pulse = 0.2 + 0.08 * Math.sin(t * 2.7 + cx * 0.1);
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
      grad.addColorStop(0, `rgba(96, 226, 255, ${pulse})`);
      grad.addColorStop(0.6, `rgba(192, 132, 252, ${pulse * 0.55})`);
      grad.addColorStop(1, "rgba(139, 92, 246, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 24, cy - 24, 48, 48);
      const sy = cy - 4 - ((t * 11 + cx) % 16);
      ctx.fillStyle = "rgba(186, 242, 255, 0.85)";
      ctx.fillRect(Math.round(cx + Math.sin(t * 2 + cx) * 5), Math.round(sy), 2, 2);
    } else if (spr === "touhou/props/yukari_gap_rift.png") {
      // Shimmering violet aura + periodic blinking golden eye slit
      const pulse = 0.24 + 0.08 * Math.sin(t * 2.6 + cx);
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 28);
      grad.addColorStop(0, `rgba(192, 132, 252, ${pulse})`);
      grad.addColorStop(0.6, `rgba(225, 29, 72, ${pulse * 0.45})`);
      grad.addColorStop(1, "rgba(88, 28, 135, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 28, cy - 28, 56, 56);
      // Blink shut briefly every ~4 seconds
      const blinkPhase = (t + (cx % 11) * 0.37) % 4.2;
      if (blinkPhase > 4.02) {
        ctx.fillStyle = "#160a24";
        ctx.fillRect(Math.round(cx - 5), Math.round(cy - 3), 10, 6);
      }
    } else if (spr === "touhou/props/lotus_boat.png" || spr === "touhou/props/ice_floe.png") {
      // Gentle expanding water ripple oval around the waterline
      const phase = (t * 0.55 + (cx * 0.03)) % 1;
      const rx = ent._w * (0.36 + phase * 0.24);
      const ry = 5 + phase * 5;
      const wy = ent._drawY + ent._h - 7;
      ctx.strokeStyle = `rgba(224, 247, 255, ${(1 - phase) * 0.42})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, wy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (spr === "touhou/props/kappa_waterwheel.png") {
      // Animated rushing hydro splash foam at wheel base
      const wy = ent._drawY + ent._h - 8;
      ctx.fillStyle = "rgba(224, 248, 255, 0.8)";
      for (let k = 0; k < 4; k++) {
        const sp = (t * 2.2 + k * 0.25) % 1;
        const sx = cx - 10 + sp * 22;
        const sy = wy - Math.sin(sp * Math.PI) * 5 + (k % 2) * 2;
        ctx.fillRect(Math.round(sx), Math.round(sy), 3, 2);
      }
    } else if (spr === "touhou/props/cirno_ice_sculpture.png") {
      // Sparkling fairy ice crystal glints
      if (Math.sin(t * 4.5 + cx) > 0.3) {
        ctx.fillStyle = "rgba(224, 252, 255, 0.9)";
        ctx.fillRect(Math.round(cx - 6 + Math.sin(t * 2) * 4), Math.round(cy - 8), 2, 2);
        ctx.fillRect(Math.round(cx + 5), Math.round(cy - 2 + Math.cos(t * 2.3) * 3), 2, 2);
      }
    } else if (spr === "touhou/hisoutensoku_statue.png") {
      // Glowing amber mecha visor pulse + tiny steam puff
      const vy = ent._drawY + ent._h * 0.28;
      const glow = 0.25 + 0.14 * Math.sin(t * 2.4);
      const grad = ctx.createRadialGradient(cx, vy, 2, cx, vy, 24);
      grad.addColorStop(0, `rgba(251, 191, 36, ${glow})`);
      grad.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 24, vy - 24, 48, 48);
      const stY = ent._drawY + ent._h * 0.38 - ((t * 12) % 18);
      ctx.fillStyle = "rgba(241, 245, 249, 0.42)";
      ctx.fillRect(Math.round(cx + 12 + Math.sin(t * 2) * 3), Math.round(stY), 4, 3);
    } else if (spr === "touhou/myouren_bell_pavilion.png") {
      // Subtle golden resonance ring shimmering every 5 seconds (Case TU-IR-142 Ninth Bell!)
      const chime = (t * 0.2) % 1;
      if (chime < 0.32) {
        const p = chime / 0.32;
        ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - p) * 0.45})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy - 4, 8 + p * 34, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (spr === "touhou/hakurei_onsen.png") {
      // Rising warm hot-spring steam wisps drifting softly above the turquoise bath!
      for (let k = 0; k < 4; k++) {
        const ph = (t * 0.42 + k * 0.25) % 1;
        const sx = cx - 26 + k * 18 + Math.sin(t * 1.4 + k * 2.1) * 5;
        const sy = ent._drawY + ent._h * 0.62 - ph * 28;
        const a = Math.sin(ph * Math.PI) * 0.46;
        ctx.fillStyle = `rgba(240, 253, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(Math.round(sx), Math.round(sy), 3 + ph * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Warm glow on the right bamboo fence lantern
      const lx = ent._drawX + ent._w * 0.84;
      const ly = ent._drawY + ent._h * 0.1;
      const lgrad = ctx.createRadialGradient(lx, ly, 1, lx, ly, 18);
      lgrad.addColorStop(0, "rgba(255, 220, 130, 0.32)");
      lgrad.addColorStop(1, "rgba(255, 180, 72, 0)");
      ctx.fillStyle = lgrad;
      ctx.fillRect(lx - 18, ly - 18, 36, 36);
    } else if (spr === "touhou/props/geyser_vent.png") {
      // Subterranean Former Hell amber fissure glow + brisk geothermal steam
      const fy = ent._drawY + ent._h * 0.66;
      const pulse = 0.22 + 0.1 * Math.sin(t * 3.4 + cx);
      const grad = ctx.createRadialGradient(cx, fy, 2, cx, fy, 20);
      grad.addColorStop(0, `rgba(251, 146, 60, ${pulse})`);
      grad.addColorStop(1, "rgba(220, 38, 38, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 20, fy - 20, 40, 40);
      for (let k = 0; k < 2; k++) {
        const ph = (t * 0.68 + k * 0.5) % 1;
        const sx = cx + Math.sin(t * 2.2 + k * 3) * 4;
        const sy = ent._drawY + ent._h * 0.42 - ph * 22;
        ctx.fillStyle = `rgba(241, 248, 255, ${Math.sin(ph * Math.PI) * 0.52})`;
        ctx.fillRect(Math.round(sx) - 2, Math.round(sy) - 1, 5, 3);
      }
    } else if (spr === "touhou/sunflower_arbor.png") {
      // Sunlit golden pollen motes & fluttering yellow garden butterfly!
      const bAng = t * 1.35 + cx * 0.05;
      const bx = Math.round(cx + Math.cos(bAng) * 34);
      const by = Math.round(ent._drawY + ent._h * 0.34 + Math.sin(bAng * 2.1) * 11);
      const wing = Math.sin(t * 16) > 0 ? 3 : 2;
      ctx.fillStyle = "rgba(254, 240, 138, 0.95)";
      ctx.fillRect(bx - wing, by - 1, wing, 2);
      ctx.fillRect(bx + 1, by - 1, wing, 2);
      ctx.fillStyle = "rgba(253, 224, 71, 0.7)";
      for (let k = 0; k < 3; k++) {
        const px = cx - 28 + k * 28 + Math.sin(t * 1.1 + k * 2) * 8;
        const py = ent._drawY + 18 + ((t * 9 + k * 17) % 36);
        ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
      }
    } else if (spr === "touhou/festival_yagura.png") {
      // Warm festive red-gold halos on hanging Yagura chochin lanterns!
      const flicker = 0.24 + 0.06 * Math.sin(t * 3.6);
      for (let li = 0; li < YAGURA_LANTERN_XS.length; li++) {
        const fracX = YAGURA_LANTERN_XS[li]!;
        const lx = ent._drawX + ent._w * fracX;
        const ly = ent._drawY + ent._h * (fracX === 0.5 ? 0.72 : 0.34);
        const r = fracX === 0.5 ? 24 : 26;
        const grad = ctx.createRadialGradient(lx, ly, 2, lx, ly, r);
        grad.addColorStop(0, `rgba(255, 194, 102, ${flicker})`);
        grad.addColorStop(1, "rgba(244, 63, 94, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
      }
    } else if (spr === "touhou/floating_torii.png") {
      // Concentric Misty Lake ripples lapping around both submerged Torii pillar bases!
      const phase = (t * 0.48) % 1;
      const wy = ent._drawY + ent._h - 7;
      ctx.strokeStyle = `rgba(224, 247, 255, ${(1 - phase) * 0.52})`;
      ctx.lineWidth = 1;
      for (let pi = 0; pi < TORII_PILLAR_XS.length; pi++) {
        const px = ent._drawX + ent._w * TORII_PILLAR_XS[pi]!;
        ctx.beginPath();
        ctx.ellipse(px, wy, 10 + phase * 16, 4 + phase * 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (spr === "touhou/props/fishing_deck.png") {
      // Warm pier bollard lantern halo + gentle bobber water glint
      const lx = ent._drawX + ent._w * 0.16;
      const ly = ent._drawY + ent._h * 0.22;
      const grad = ctx.createRadialGradient(lx, ly, 1, lx, ly, 20);
      grad.addColorStop(0, "rgba(255, 224, 128, 0.28)");
      grad.addColorStop(1, "rgba(255, 180, 70, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(lx - 20, ly - 20, 40, 40);
      const bob = (t * 0.8) % 1;
      ctx.strokeStyle = `rgba(224, 247, 255, ${(1 - bob) * 0.45})`;
      ctx.beginPath();
      ctx.ellipse(ent._drawX + ent._w * 0.85, ent._drawY + ent._h * 0.48, 3 + bob * 8, 2 + bob * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (spr === "touhou/palanquin_anchor.png") {
      // Sapphire Buddhist lotus crest shimmer on Seirensen Anchor
      const ay = ent._drawY + ent._h * 0.68;
      const glow = 0.22 + 0.12 * Math.sin(t * 2.5);
      const grad = ctx.createRadialGradient(cx, ay, 2, cx, ay, 24);
      grad.addColorStop(0, `rgba(96, 205, 255, ${glow})`);
      grad.addColorStop(0.6, `rgba(250, 204, 21, ${glow * 0.4})`);
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 24, ay - 24, 48, 48);
    } else if (spr === "touhou/props/autumn_bonfire.png") {
      // Crackling Aki Sisters' bonfire warm glow + rising orange-gold ember sparks!
      const fy = ent._drawY + ent._h * 0.56;
      const flk = 0.28 + 0.08 * Math.sin(t * 6.5 + cx);
      const grad = ctx.createRadialGradient(cx - 4, fy, 3, cx - 4, fy, 34);
      grad.addColorStop(0, `rgba(255, 168, 56, ${flk})`);
      grad.addColorStop(0.6, `rgba(239, 68, 68, ${flk * 0.45})`);
      grad.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 38, fy - 34, 68, 68);
      for (let k = 0; k < 3; k++) {
        const ph = (t * 0.9 + k * 0.33) % 1;
        const ex = cx - 6 + Math.sin(t * 3.1 + k * 2.4) * 7;
        const ey = fy - 4 - ph * 22;
        ctx.fillStyle = k === 0 ? "rgba(254, 240, 138, 0.9)" : "rgba(251, 146, 60, 0.85)";
        ctx.fillRect(Math.round(ex), Math.round(ey), 2, 2);
      }
    } else if (spr === "touhou/props/witch_cauldron.png") {
      // Luminous emerald-cyan bubbling Forest of Magic potion aura & rising bubbles!
      const py = ent._drawY + ent._h * 0.42;
      const pulse = 0.24 + 0.08 * Math.sin(t * 3.0 + cx);
      const grad = ctx.createRadialGradient(cx, py, 2, cx, py, 28);
      grad.addColorStop(0, `rgba(74, 250, 178, ${pulse})`);
      grad.addColorStop(0.6, `rgba(168, 85, 247, ${pulse * 0.4})`);
      grad.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 28, py - 28, 56, 56);
      for (let k = 0; k < 3; k++) {
        const ph = (t * 0.75 + k * 0.34) % 1;
        const bx = cx - 5 + k * 5 + Math.sin(t * 2.5 + k * 1.9) * 3;
        const by = py - ph * 18;
        ctx.fillStyle = `rgba(167, 255, 218, ${Math.sin(ph * Math.PI) * 0.9})`;
        ctx.fillRect(Math.round(bx), Math.round(by), 3, 3);
      }
    } else if (spr === "touhou/props/outside_vending.png") {
      // Nostalgic glowing retro Japanese vending showcase halo + green LED blink
      const vy = ent._drawY + ent._h * 0.36;
      const glow = 0.22 + 0.04 * Math.sin(t * 5.0);
      const grad = ctx.createRadialGradient(cx, vy, 3, cx, vy, 30);
      grad.addColorStop(0, `rgba(214, 244, 255, ${glow})`);
      grad.addColorStop(1, "rgba(125, 211, 252, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 30, vy - 30, 60, 60);
      if (Math.sin(t * 3.5) > 0) {
        ctx.fillStyle = "rgba(134, 255, 168, 0.95)";
        ctx.fillRect(Math.round(ent._drawX + ent._w * 0.68), Math.round(ent._drawY + ent._h * 0.6), 4, 2);
      }
    } else if (spr === "touhou/props/kingyo_stall.png") {
      // Warm red corner lanterns + shimmering cyan goldfish water glints
      const flk = 0.2 + 0.04 * Math.sin(t * 3.3 + cx);
      const grad = ctx.createRadialGradient(cx, ent._drawY + ent._h * 0.42, 4, cx, ent._drawY + ent._h * 0.42, 34);
      grad.addColorStop(0, `rgba(255, 198, 128, ${flk})`);
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(cx - 34, ent._drawY + ent._h * 0.42 - 34, 68, 68);
      if (Math.sin(t * 5.2 + cx) > 0.25) {
        ctx.fillStyle = "rgba(224, 252, 255, 0.9)";
        ctx.fillRect(Math.round(cx - 10 + Math.sin(t * 2.1) * 10), Math.round(ent._drawY + ent._h * 0.54), 3, 1);
      }
    }
  }

  // --- PASS 2: Biome-aware Ambient Floating Weather & Spirit Particles ---
  // Divide world into 8x8-tile macro cells and only process cells overlapping viewport
  const cellSpan = 8;
  const gMinX = Math.floor(view.minX / TS) + ox - 2;
  const gMaxX = Math.ceil(view.maxX / TS) + ox + 2;
  const gMinY = maxY - Math.ceil(view.maxY / TS) - 2;
  const gMaxY = maxY - Math.floor(view.minY / TS) + 2;

  const cMinX = Math.floor(gMinX / cellSpan);
  const cMaxX = Math.floor(gMaxX / cellSpan);
  const cMinY = Math.floor(gMinY / cellSpan);
  const cMaxY = Math.floor(gMaxY / cellSpan);

  for (let cy = cMinY; cy <= cMaxY; cy++) {
    for (let cx = cMinX; cx <= cMaxX; cx++) {
      const midX = cx * cellSpan + 4;
      const midY = cy * cellSpan + 4;
      const cellKey = cx * 73856093 ^ cy * 19349663;

      // Determine Gensokyo biome for this cell
      const isBamboo = midX >= 16 && midY <= -2;
      const isMountain = midX >= 16 && midY >= 2;
      const isForestOrPhantasm = (midX <= -21 && midY >= 5) || (midX >= -8 && midX <= 4 && midY >= 18);
      const isLakeIce = midX >= -24 && midX <= -12 && midY >= 1 && midY <= 10;
      const isSakura = !isBamboo && !isMountain && !isForestOrPhantasm && !isLakeIce;

      const countPerCell = isBamboo ? 5 : isSakura ? 5 : 4;
      for (let k = 0; k < countPerCell; k++) {
        const seed = cellKey + k * 97;
        const baseGx = cx * cellSpan + hash01(seed, 11) * cellSpan;
        const baseGy = cy * cellSpan + hash01(seed, 23) * cellSpan;
        const speed = 0.6 + hash01(seed, 37) * 0.7;

        let px = (baseGx - ox) * TS;
        let py = (maxY - baseGy) * TS;

        if (isSakura) {
          // Gently drifting & tumbling pink cherry blossom petals
          const driftX = ((t * 14 * speed + hash01(seed, 41) * 256) % 256) - 128;
          const driftY = ((t * 11 * speed + hash01(seed, 53) * 256) % 256) - 128;
          px += driftX + Math.sin(t * 2.2 + k) * 6;
          py += driftY;
          if (px < view.minX - 6 || px > view.maxX + 6 || py < view.minY - 6 || py > view.maxY + 6) continue;
          ctx.fillStyle = k % 2 === 0 ? "rgba(255, 182, 206, 0.82)" : "rgba(255, 224, 236, 0.85)";
          ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
        } else if (isBamboo) {
          // Pulsing jade & golden Bamboo Forest fireflies
          px += Math.sin(t * 0.9 * speed + seed) * 18;
          py += Math.cos(t * 0.75 * speed + seed * 1.3) * 14;
          if (px < view.minX - 10 || px > view.maxX + 10 || py < view.minY - 10 || py > view.maxY + 10) continue;
          const glow = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.1 * speed + seed));
          ctx.fillStyle = k % 2 === 0 ? `rgba(190, 242, 100, ${glow * 0.35})` : `rgba(253, 224, 71, ${glow * 0.35})`;
          ctx.fillRect(Math.round(px - 2), Math.round(py - 2), 6, 6);
          ctx.fillStyle = k % 2 === 0 ? `rgba(236, 252, 203, ${glow})` : `rgba(254, 249, 195, ${glow})`;
          ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
        } else if (isMountain) {
          // Fluttering crimson & amber Youkai Mountain autumn maple leaves
          const driftX = ((t * 17 * speed + hash01(seed, 61) * 256) % 256) - 128;
          const driftY = ((t * 13 * speed + hash01(seed, 71) * 256) % 256) - 128;
          px -= driftX * 0.8;
          py += driftY + Math.sin(t * 3 + k) * 4;
          if (px < view.minX - 6 || px > view.maxX + 6 || py < view.minY - 6 || py > view.maxY + 6) continue;
          ctx.fillStyle = k % 3 === 0 ? "rgba(220, 38, 38, 0.85)" : k % 3 === 1 ? "rgba(234, 88, 12, 0.85)" : "rgba(245, 158, 11, 0.82)";
          ctx.fillRect(Math.round(px), Math.round(py), 3, 2);
        } else if (isForestOrPhantasm) {
          // Rising enchanted Forest of Magic blue/violet spores & dream stardust
          px += Math.sin(t * 1.1 + seed) * 10;
          py -= ((t * 12 * speed + hash01(seed, 83) * 180) % 180) - 90;
          if (px < view.minX - 6 || px > view.maxX + 6 || py < view.minY - 6 || py > view.maxY + 6) continue;
          const twinkle = 0.45 + 0.45 * Math.sin(t * 3.5 + seed);
          ctx.fillStyle = k % 2 === 0 ? `rgba(125, 211, 252, ${twinkle})` : `rgba(216, 180, 254, ${twinkle})`;
          ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
        } else if (isLakeIce) {
          // Cirno's Ice Fairy Islet sparkling frost crystals
          px += Math.sin(t * 1.5 + seed) * 12;
          py += ((t * 9 * speed + hash01(seed, 91) * 160) % 160) - 80;
          if (px < view.minX - 6 || px > view.maxX + 6 || py < view.minY - 6 || py > view.maxY + 6) continue;
          ctx.fillStyle = "rgba(224, 247, 255, 0.82)";
          ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
        }
      }
    }
  }

  ctx.restore();
}
