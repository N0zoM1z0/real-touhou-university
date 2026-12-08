/**
 * Gensokyo Dynamic Aerial Transport & Catapult Engine (`transport.ts`).
 *
 * Powers three interactive outdoor Touhou transit spectacles at 60 FPS:
 *   1. Aimable Kappa Human-Launcher Catapult (`kappa_catapult.png`):
 *      - Step in, aim 360° & adjust distance (5..34 tiles) with mouse or WASD/Arrows
 *      - Real-time 3D parabolic trajectory arc preview + green/red walkable target reticle
 *      - Press Space or Click to LAUNCH: spring recoil burst, high-altitude spinning flight,
 *        altitude perspective scale, shrinking ground shadow, wind speedlines, camera follow,
 *        and starburst landing shockwave + flight distance toast!
 *   2. Live Suspended Kappa Aerial Steam Cable Cars (`kappa_cable_tower.png`):
 *      - Four scenic elevated cable routes (13 towers, 4 interchange hubs) spanning all 6 districts
 *      - Always-running swaying brass-and-cedar gondola cabins carrying autonomous Touhou NPC riders
 *      - Board any station tower to ride inside the panoramic cabin high above rooftops!
 *   3. Yukari Boundary Gap Warp (`yukari_gap_rift.png`):
 *      - Swirling crimson-violet fold animation warping between secret Gap Rifts across campus.
 */
import {
  ALL_CABLE_STATIONS,
  CABLE_LINES,
  CABINS_PER_LINE,
  findCableLinesAtTower,
  getCableEtaToStation,
  PHYSICAL_CABLE_TOWERS,
  sampleCableCabinAt,
  type CableLine,
  type CableStation,
} from "../shared/cable_schedule";
import type { TownGrid } from "../shared/grid";
import { Dir } from "../shared/protocol";
import { getTileCode, type TileMapData } from "../shared/tiles";
import type { ViewRect } from "./interiorart/types";
import { playSfx } from "./sfx";
import type { SpriteBank } from "./sprites";

export {
  ALL_CABLE_STATIONS,
  CABLE_LINES,
  findCableLinesAtTower,
  getCableEtaToStation,
  PHYSICAL_CABLE_TOWERS,
  type CableLine,
  type CableStation,
};

const TS = 32;

export interface CablePassenger {
  lineIdx: number;
  cabinIdx: number;
  name: string;
  sprite: string;
  chat: string;
}

export const YUKARI_GAPS: Array<{ id: string; name: string; x: number; y: number; dropX: number; dropY: number }> = [
  { id: "gap_phantasm", name: "Phantasm Northern Mist Gap", x: -6, y: 21, dropX: -5, dropY: 21 },
  { id: "gap_bell_hill", name: "Boundary Bell Hill Gap", x: 5, y: 20, dropX: 6, dropY: 20 },
  { id: "gap_bamboo", name: "Bamboo Forest False Clearing Gap", x: 25, y: -23, dropX: 26, dropY: -23 },
];

export type TransportMode = "idle" | "catapult_aim" | "catapult_fly" | "cablecar" | "gap_warp" | "boat";

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface ImpactRing {
  px: number;
  py: number;
  age: number;
  maxAge: number;
  color: string;
}

export interface TransportCallbacks {
  onArrive: (x: number, y: number, mode: "catapult" | "cablecar" | "gap" | "boat", summary?: string) => void;
  onToast: (text: string) => void;
  onBoatFish?: () => void;
}

function tileToPx(gx: number, gy: number, grid: TownGrid): { px: number; py: number } {
  const maxY = grid.originY + grid.height - 1;
  return {
    px: (gx + 0.5 - grid.originX) * TS,
    py: (maxY - gy + 0.5) * TS,
  };
}

/** Find the closest walkable tile within radius `maxR` of `(gx, gy)`. */
function snapWalkable(grid: TownGrid, gx: number, gy: number, maxR = 3): { x: number; y: number; ok: boolean } {
  const rx = Math.round(gx);
  const ry = Math.round(gy);
  if (grid.isWalkable(rx, ry)) return { x: rx, y: ry, ok: true };
  let bestX = rx;
  let bestY = ry;
  let bestD2 = Infinity;
  for (let r = 1; r <= maxR; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        const cx = rx + dx;
        const cy = ry + dy;
        if (!grid.isWalkable(cx, cy)) continue;
        const d2 = (cx - gx) ** 2 + (cy - gy) ** 2;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestX = cx;
          bestY = cy;
        }
      }
    }
    if (bestD2 < Infinity) return { x: bestX, y: bestY, ok: true };
  }
  return { x: rx, y: ry, ok: false };
}

/** Check whether tile `(gx, gy)` is navigable open water (or water passing under a Vermilion Bridge!). */
function isBoatWater(tileData: TileMapData | null, gx: number, gy: number): boolean {
  if (!tileData) return false;
  const rx = Math.round(gx);
  const ry = Math.round(gy);
  if (
    rx <= tileData.origin.x + 1 ||
    rx >= tileData.origin.x + tileData.width - 2 ||
    ry <= tileData.origin.y + 1 ||
    ry >= tileData.origin.y + tileData.height - 2
  ) {
    return false;
  }
  const code = getTileCode(tileData, rx, ry);
  return code === "W" || code === "B" || code === "R";
}

/** Find the nearest open water tile ('W') to launch a boat from a lakeside pier! */
function findLaunchWater(tileData: TileMapData | null, gx: number, gy: number): { x: number; y: number } | null {
  if (!tileData) return null;
  let bestX = 0;
  let bestY = 0;
  let bestD2 = Infinity;
  for (let r = 1; r <= 6; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const cx = Math.round(gx) + dx;
        const cy = Math.round(gy) + dy;
        if (getTileCode(tileData, cx, cy) !== "W") continue;
        if (!isBoatWater(tileData, cx, cy)) continue;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestX = cx;
          bestY = cy;
        }
      }
    }
    if (bestD2 < Infinity) return { x: bestX, y: bestY };
  }
  return null;
}

/** Draw a detailed 16-bit procedural Misty Lake Wooden Lotus Rowboat with animated rowing oars & bow lantern! */
function drawLotusRowboat(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headingRad: number,
  oarPhase: number,
  speedNorm: number,
  now: number,
  sprites: SpriteBank,
  playerSprite: string,
): void {
  const t = now * 0.001;
  const bob = Math.sin(t * 3.2) * 1.4;
  const cosH = Math.cos(headingRad);
  const sinH = Math.sin(headingRad);
  const facingDir: Dir =
    Math.abs(cosH) >= Math.abs(sinH)
      ? (cosH >= 0 ? Dir.Right : Dir.Left)
      : (sinH >= 0 ? Dir.Up : Dir.Down);
  const horizontal = Math.abs(cosH) >= Math.abs(sinH);
  const flipX = cosH < 0 ? -1 : 1;

  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy + bob));

  // Expanding concentric water ripple ring under the hull
  const rp = (t * 0.85) % 1;
  ctx.strokeStyle = `rgba(224, 247, 255, ${(1 - rp) * 0.48})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 8, (horizontal ? 24 : 15) + rp * 10, (horizontal ? 10 : 14) + rp * 6, 0, 0, Math.PI * 2);
  ctx.stroke();

  const oarSwing = Math.sin(oarPhase) * (0.4 + speedNorm * 0.65);

  if (horizontal) {
    ctx.save();
    ctx.scale(flipX, 1);

    // Far-side wooden rowing oar dipping into the water
    ctx.save();
    ctx.translate(-2, -1);
    ctx.rotate(-0.45 + oarSwing * 0.75);
    ctx.fillStyle = "#5c3317";
    ctx.fillRect(-1, -14, 2, 16);
    ctx.fillStyle = "#d97706";
    ctx.fillRect(-2, -17, 4, 5);
    ctx.restore();

    // Curved cedar wooden hull (back rim + interior)
    ctx.fillStyle = "#2b160c";
    ctx.beginPath();
    ctx.ellipse(0, 4, 23, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9a5528";
    ctx.beginPath();
    ctx.ellipse(0, 3, 21, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5a3016";
    ctx.beginPath();
    ctx.ellipse(0, 2, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c27a3e";
    ctx.fillRect(-4, -2, 8, 8);

    // Glowing pink lotus blossom & warm lantern on the bow!
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(16, -2, 6, 5);
    ctx.fillStyle = "#fbcfe8";
    ctx.fillRect(18, -3, 3, 3);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(19, -1, 2, 2);
    ctx.restore();

    // Seated Touhou character inside the boat!
    sprites.drawCharacter(ctx, playerSprite, 0, 3, facingDir, false, 0, 0, 0, true, false);

    // Front hull rim overlapping knees + near-side rowing oar!
    ctx.save();
    ctx.scale(flipX, 1);
    ctx.fillStyle = "#7c3f1c";
    ctx.fillRect(-15, 5, 30, 5);
    ctx.fillStyle = "#b46532";
    ctx.fillRect(-13, 6, 26, 2);
    ctx.fillStyle = "#fcd34d";
    ctx.fillRect(-11, 8, 22, 1);

    ctx.save();
    ctx.translate(2, 6);
    ctx.rotate(0.45 - oarSwing * 0.85);
    ctx.fillStyle = "#451a03";
    ctx.fillRect(-1, -1, 3, 16);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(-2, 13, 5, 6);
    if (speedNorm > 0.15 && Math.cos(oarPhase) > 0.2) {
      ctx.fillStyle = "rgba(224, 247, 255, 0.85)";
      ctx.fillRect(-4, 17, 9, 2);
    }
    ctx.restore();
    ctx.restore();
  } else {
    // Vertical (North / South) boat view with symmetrical twin rowing oars!
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 11, 2);
      ctx.rotate(side * (0.5 + oarSwing * 0.75));
      ctx.fillStyle = "#451a03";
      ctx.fillRect(-1, -1, side * 14, 3);
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(side > 0 ? 11 : -16, -2, 5, 5);
      ctx.restore();
    }
    ctx.fillStyle = "#2b160c";
    ctx.beginPath();
    ctx.ellipse(0, 3, 13, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9a5528";
    ctx.beginPath();
    ctx.ellipse(0, 2, 11, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5a3016";
    ctx.beginPath();
    ctx.ellipse(0, 2, 8, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    const bowY = facingDir === Dir.Up ? -16 : 15;
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(-3, bowY, 6, 5);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(-1, bowY + 1, 2, 2);
    sprites.drawCharacter(ctx, playerSprite, 0, 4, facingDir, false, 0, 0, 0, true, false);
  }

  ctx.restore();
}

interface GondolaRider {
  sprites: SpriteBank;
  sprite: string;
  dir: Dir;
  name: string;
  chat?: string;
}

/** Draw a detailed 16-bit procedural Kappa Aerial Steam Gondola Cabin at (cx, cy) with up to 2 Touhou riders! */
function drawGondolaCabin(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  swayRad: number,
  now: number,
  accent: string,
  riders?: GondolaRider[],
): void {
  const t = now * 0.001;
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  ctx.rotate(swayRad);

  // Brass cable grip & hanger arm up to the overhead cable (cable sits at y = -22)
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(-5, -24, 10, 4);
  ctx.fillStyle = "#eab308";
  ctx.fillRect(-4, -23, 8, 2);
  ctx.fillStyle = "#78350f";
  ctx.fillRect(-1, -20, 2, 10);

  // Copper steam chimney puffing on roof
  ctx.fillStyle = "#b45309";
  ctx.fillRect(7, -15, 4, 6);
  ctx.fillStyle = "#fcd34d";
  ctx.fillRect(6, -16, 6, 2);
  const puffPhase = (t * 1.9 + cx * 0.02) % 1;
  ctx.fillStyle = `rgba(241, 245, 249, ${(1 - puffPhase) * 0.65})`;
  ctx.beginPath();
  ctx.arc(9 + puffPhase * 8, -18 - puffPhase * 12, 2.5 + puffPhase * 3, 0, Math.PI * 2);
  ctx.fill();

  // Curved timber & brass gondola roof
  ctx.fillStyle = "#1f1410";
  ctx.fillRect(-18, -11, 36, 5);
  ctx.fillStyle = accent;
  ctx.fillRect(-17, -10, 34, 3);
  ctx.fillStyle = "#fef08a";
  ctx.fillRect(-15, -7, 30, 1);

  // Cabin frame + warm panoramic glass interior
  ctx.fillStyle = "#291810";
  ctx.fillRect(-16, -6, 32, 24);
  ctx.fillStyle = "#0f2a38";
  ctx.fillRect(-14, -4, 28, 12);
  ctx.fillStyle = riders && riders.length > 0 ? "rgba(254, 240, 138, 0.34)" : "rgba(125, 211, 252, 0.35)";
  ctx.fillRect(-13, -3, 26, 10);

  // Draw 1 or 2 riding Touhou characters right inside the panoramic cabin window!
  if (riders && riders.length > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-14, -6, 28, 15);
    ctx.clip();
    if (riders.length === 1) {
      const r0 = riders[0]!;
      r0.sprites.drawCharacter(ctx, r0.sprite, 0, 12, r0.dir, false, 0, 0, 0, true, false);
    } else {
      const r0 = riders[0]!;
      const r1 = riders[1]!;
      r0.sprites.drawCharacter(ctx, r0.sprite, -6, 12, r0.dir, false, 0, 0, 0, true, false);
      r1.sprites.drawCharacter(ctx, r1.sprite, 6, 12, r1.dir, false, 0, 0, 0, true, false);
    }
    ctx.restore();
  } else {
    // Cozy warm cabin interior glow for empty ambient gondolas
    ctx.fillStyle = "rgba(254, 240, 138, 0.42)";
    ctx.fillRect(-9, -1, 18, 6);
  }

  // Brass window mullions & timber lower hull
  ctx.fillStyle = "#92400e";
  ctx.fillRect(-15, 8, 30, 9);
  ctx.fillStyle = "#d97706";
  ctx.fillRect(-14, 9, 28, 3);
  ctx.fillStyle = "#fcd34d";
  ctx.fillRect(-14, 13, 28, 2);
  // Window vertical bars
  ctx.fillStyle = "#291810";
  ctx.fillRect(-5, -5, 2, 13);
  ctx.fillRect(3, -5, 2, 13);
  // Bottom brass lantern under cabin
  ctx.fillStyle = "#fde047";
  ctx.fillRect(-2, 18, 4, 3);

  ctx.restore();

  // Crisp non-rotated nameplate & live aerial banter bubble above occupied gondolas!
  if (riders && riders.length > 0) {
    const rx = Math.round(cx);
    const ry = Math.round(cy);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = riders
      .map((r) => (riders.length > 1 ? r.name.split(" ")[0] ?? r.name : r.name))
      .filter((s) => s.trim().length > 0)
      .join(" · ");
    if (label.length > 0) {
      ctx.font = "600 8px system-ui, sans-serif";
      const nw = ctx.measureText(label).width;
      ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
      ctx.fillRect(rx - nw / 2 - 4, ry - 35, nw + 8, 11);
      ctx.fillStyle = "#e0f2fe";
      ctx.fillText(label, rx, ry - 29.5);
    }

    const speaker = riders.find((r) => r.chat && r.chat.length > 0);
    if (speaker?.chat) {
      const prefix = riders.length > 1 ? `${speaker.name.split(" ")[0]}: ` : "";
      const raw = `${prefix}${speaker.chat}`;
      const msg = raw.length > 44 ? raw.slice(0, 43) + "…" : raw;
      ctx.font = "600 8.5px system-ui, sans-serif";
      const cw = ctx.measureText(msg).width;
      const bw = cw + 12;
      const bh = 15;
      const bx = rx - bw / 2;
      const by = ry - 54;
      ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(bx, by, bw, bh, 5);
      else ctx.rect(bx, by, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.fillText(msg, rx, by + bh / 2 + 0.5);
    }
    ctx.restore();
  }
}

export class TransportController {
  mode: TransportMode = "idle";
  bestFlightTiles = 0;

  // Catapult aim & flight state
  private catOriginX = 0;
  private catOriginY = 0;
  private aimAngle = -Math.PI * 0.25;
  private aimDist = 18;
  private targetX = 0;
  private targetY = 0;
  private targetValid = true;
  private flyStartAt = 0;
  private flyDurMs = 1200;
  private flyPeakPx = 150;
  private flyFromX = 0;
  private flyFromY = 0;
  private flyToX = 0;
  private flyToY = 0;
  private flyCurX = 0;
  private flyCurY = 0;
  private flyCurZ = 0;
  private flySpin = 0;

  // Cable car ride state
  private lastClockSec = 0;
  private cachedGrid: TownGrid | null = null;
  private cachedLinePts: Array<Array<{ px: number; py: number }>> = [];
  private rideLine: CableLine | null = null;
  private rideWaypoints: Array<{ x: number; y: number }> = [];
  private rideDropX = 0;
  private rideDropY = 0;
  private rideDestName = "";
  private rideSegIdx = 0;
  private rideSegT = 0;
  private rideCurX = 0;
  private rideCurY = 0;

  // Yukari Gap Warp state
  private gapFromX = 0;
  private gapFromY = 0;
  private gapToX = 0;
  private gapToY = 0;
  private gapDestName = "";
  private gapStartAt = 0;
  private readonly gapDurMs = 760;

  // Free-roaming Misty Lake Rowboat state!
  private boatX = 0;
  private boatY = 0;
  private boatVx = 0;
  private boatVy = 0;
  private boatHeading = 0;
  private boatOarPhase = 0;
  private boatSteerTarget: { x: number; y: number } | null = null;
  private boatBoostUntil = 0;
  private boatCanDock = false;
  private boatDockX = 0;
  private boatDockY = 0;
  private boatWakeAccum = 0;

  // Camera shake & juicy FX particles
  shakeUntil = 0;
  shakeMag = 0;
  private particles: BurstParticle[] = [];
  private rings: ImpactRing[] = [];
  private keysHeld = new Set<string>();
  private hudBar: HTMLDivElement;

  constructor(private cb: TransportCallbacks) {
    this.hudBar = document.createElement("div");
    this.hudBar.id = "transport-hud";
    this.hudBar.style.cssText =
      "position:fixed;left:50%;bottom:66px;transform:translateX(-50%);z-index:26;display:none;" +
      "background:rgba(15,23,42,0.92);color:#fef9c3;border:2px solid #f59e0b;border-radius:12px;" +
      "padding:8px 16px;font:600 13px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.45);" +
      "text-align:center;pointer-events:auto;backdrop-filter:blur(6px);max-width:92vw;";
    if (typeof document !== "undefined") {
      document.body.appendChild(this.hudBar);
    }
  }

  isActive(): boolean {
    return this.mode !== "idle";
  }

  /** World tile coordinate that the camera should smoothly track while using transport. */
  getCameraTarget(): { x: number; y: number } | null {
    if (this.mode === "catapult_aim") {
      // Shift camera slightly toward the landing reticle so the player sees the whole parabolic arc!
      return {
        x: this.catOriginX * 0.58 + this.targetX * 0.42,
        y: this.catOriginY * 0.58 + this.targetY * 0.42,
      };
    }
    if (this.mode === "catapult_fly") {
      return { x: this.flyCurX, y: this.flyCurY };
    }
    if (this.mode === "cablecar") {
      return { x: this.rideCurX, y: this.rideCurY };
    }
    if (this.mode === "boat") {
      return { x: this.boatX, y: this.boatY };
    }
    if (this.mode === "gap_warp") {
      const p = Math.min(1, (performance.now() - this.gapStartAt) / this.gapDurMs);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      return {
        x: this.gapFromX + (this.gapToX - this.gapFromX) * e,
        y: this.gapFromY + (this.gapToY - this.gapFromY) * e,
      };
    }
    return null;
  }

  /** Should the normal ground player sprite be hidden (because transport renders the airborne/cabin player)? */
  hidesGroundPlayer(): boolean {
    return this.mode !== "idle";
  }

  /** Zero-side-effect visual snapshot for the HD-2D 3D renderer (`transit3d.ts`). */
  get3DSnapshot(nowMs: number) {
    const gapProgress =
      this.mode === "gap_warp"
        ? Math.max(0, Math.min(1, (nowMs - this.gapStartAt) / this.gapDurMs))
        : 0;
    return {
      mode: this.mode,
      clockSec: this.lastClockSec,
      catOriginX: this.catOriginX,
      catOriginY: this.catOriginY,
      targetX: this.targetX,
      targetY: this.targetY,
      targetValid: this.targetValid,
      flyFromX: this.flyFromX,
      flyFromY: this.flyFromY,
      flyToX: this.flyToX,
      flyToY: this.flyToY,
      flyCurX: this.flyCurX,
      flyCurY: this.flyCurY,
      flyCurZ: this.flyCurZ,
      flySpin: this.flySpin,
      rideCurX: this.rideCurX,
      rideCurY: this.rideCurY,
      rideLineIdx: this.rideLine ? CABLE_LINES.indexOf(this.rideLine) : -1,
      boatX: this.boatX,
      boatY: this.boatY,
      boatHeading: this.boatHeading,
      boatOarPhase: this.boatOarPhase,
      boatBoosted: nowMs < this.boatBoostUntil,
      gapFromX: this.gapFromX,
      gapFromY: this.gapFromY,
      gapToX: this.gapToX,
      gapToY: this.gapToY,
      gapProgress,
    };
  }

  private readonly shakeOut = { sx: 0, sy: 0 };

  getShakeOffset(now: number): { sx: number; sy: number } {
    if (now >= this.shakeUntil) {
      this.shakeOut.sx = 0;
      this.shakeOut.sy = 0;
      return this.shakeOut;
    }
    const frac = (this.shakeUntil - now) / 260;
    const amp = this.shakeMag * Math.min(1, frac);
    this.shakeOut.sx = (Math.random() - 0.5) * 2 * amp;
    this.shakeOut.sy = (Math.random() - 0.5) * 2 * amp;
    return this.shakeOut;
  }

  /** Enter interactive aiming mode inside a Kappa Human-Launcher Catapult! */
  startCatapultAim(originX: number, originY: number, grid: TownGrid): void {
    this.mode = "catapult_aim";
    this.catOriginX = originX;
    this.catOriginY = originY;
    // Default aim toward the center of the campus so it's immediately valid & fun
    this.aimAngle = Math.atan2(-originY, -originX);
    this.aimDist = 18;
    this.keysHeld.clear();
    this.recomputeAimTarget(grid);
    playSfx("talk");
    this.updateHud();
  }

  /** Cancel catapult aiming or hop off cable car cleanly. */
  cancel(grid: TownGrid): void {
    if (this.mode === "catapult_aim") {
      this.mode = "idle";
      this.keysHeld.clear();
      this.hudBar.style.display = "none";
      const safe = snapWalkable(grid, this.catOriginX, this.catOriginY - 1, 3);
      this.cb.onArrive(safe.x, safe.y, "catapult");
    } else if (this.mode === "cablecar") {
      // Hop off safely at the nearest walkable spot under the cable car!
      const safe = snapWalkable(grid, this.rideCurX, this.rideCurY, 6);
      this.mode = "idle";
      this.hudBar.style.display = "none";
      playSfx("land");
      this.cb.onArrive(safe.x, safe.y, "cablecar", "🚠 Hopped off Kappa Aerial Gondola!");
    } else if (this.mode === "boat") {
      this.tryDockBoat(grid, true);
    }
  }

  /** Launch a free-roaming Misty Lake Lotus Rowboat from a lakeside pier or shoreline! */
  startBoat(pierX: number, pierY: number, tileData: TileMapData | null, grid: TownGrid): boolean {
    const water = findLaunchWater(tileData, pierX, pierY);
    if (!water) {
      this.cb.onToast("⚠️ Could not find open lake water nearby!");
      return false;
    }
    this.mode = "boat";
    this.boatX = water.x;
    this.boatY = water.y;
    this.boatVx = 0;
    this.boatVy = 0;
    this.boatHeading = Math.atan2(water.y - pierY, water.x - pierX);
    this.boatOarPhase = 0;
    this.boatSteerTarget = null;
    this.boatBoostUntil = 0;
    this.keysHeld.clear();
    const shore = snapWalkable(grid, this.boatX, this.boatY, 3);
    this.boatCanDock = shore.ok;
    this.boatDockX = shore.x;
    this.boatDockY = shore.y;
    const p = tileToPx(water.x, water.y, grid);
    this.spawnBurst(p.px, p.py, 12, ["#e0f2fe", "#7dd3fc", "#f9a8d4"]);
    playSfx("splash");
    this.updateHud();
    return true;
  }

  /** Steer the rowboat toward a clicked lake tile! */
  steerBoatTo(wx: number, wy: number): void {
    if (this.mode !== "boat") return;
    this.boatSteerTarget = { x: wx, y: wy };
  }

  /** Dock the rowboat at the nearest walkable shoreline tile! */
  tryDockBoat(grid: TownGrid, force = false): boolean {
    if (this.mode !== "boat") return false;
    const shore = snapWalkable(grid, this.boatX, this.boatY, force ? 10 : 3);
    if (!shore.ok) {
      this.cb.onToast("🚣 Row closer to any shoreline, pier, or Cirno's Islet to dock!");
      return false;
    }
    this.mode = "idle";
    this.keysHeld.clear();
    this.boatSteerTarget = null;
    this.hudBar.style.display = "none";
    const p = tileToPx(shore.x, shore.y, grid);
    this.rings.push({ px: p.px, py: p.py, age: 0, maxAge: 0.45, color: "#7dd3fc" });
    playSfx("splash");
    this.cb.onArrive(shore.x, shore.y, "boat", "⚓ Docked Misty Lake Lotus Skiff ashore!");
    return true;
  }

  /** Board a Kappa Aerial Steam Cable Car from `fromStation` to `toStation`! */
  startCableCarRide(fromStation: CableStation, toStation: CableStation): void {
    const line = CABLE_LINES.find((l) => l.id === fromStation.lineId);
    if (!line) return;
    const i0 = line.stations.findIndex((s) => s.id === fromStation.id);
    const i1 = line.stations.findIndex((s) => s.id === toStation.id);
    if (i0 < 0 || i1 < 0 || i0 === i1) return;

    const waypoints: Array<{ x: number; y: number }> = [];
    const step = i1 > i0 ? 1 : -1;
    for (let i = i0; ; i += step) {
      waypoints.push({ x: line.stations[i].x, y: line.stations[i].y });
      if (i === i1) break;
    }

    this.mode = "cablecar";
    this.rideLine = line;
    this.rideWaypoints = waypoints;
    this.rideDropX = toStation.dropX;
    this.rideDropY = toStation.dropY;
    this.rideDestName = toStation.name;
    this.rideSegIdx = 0;
    this.rideSegT = 0;
    this.rideCurX = waypoints[0].x;
    this.rideCurY = waypoints[0].y;
    playSfx("cablecar");
    this.updateHud();
  }

  /** Step into a Yukari Gap Rift and warp smoothly to another Gap across Gensokyo! */
  startGapWarp(fromX: number, fromY: number, dest: { name: string; dropX: number; dropY: number }, now: number): void {
    this.mode = "gap_warp";
    this.gapFromX = fromX;
    this.gapFromY = fromY;
    this.gapToX = dest.dropX;
    this.gapToY = dest.dropY;
    this.gapDestName = dest.name;
    this.gapStartAt = now;
    playSfx("gap");
    this.updateHud();
  }

  /** Update catapult aim target from mouse world tile coordinates. */
  aimAtWorldTile(wx: number, wy: number, grid: TownGrid): void {
    if (this.mode !== "catapult_aim") return;
    const dx = wx - this.catOriginX;
    const dy = wy - this.catOriginY;
    const rawDist = Math.hypot(dx, dy);
    if (rawDist > 0.5) {
      this.aimAngle = Math.atan2(dy, dx);
    }
    this.aimDist = Math.max(5, Math.min(34, rawDist));
    this.recomputeAimTarget(grid);
    this.updateHud();
  }

  /** Fire the Kappa Catapult! Returns true if launched. */
  fireCatapult(grid: TownGrid, now: number): boolean {
    if (this.mode !== "catapult_aim") return false;
    this.recomputeAimTarget(grid);
    if (!this.targetValid) {
      this.cb.onToast("⚠️ That spot is deep water or blocked! Aim for a green target!");
      return false;
    }

    this.mode = "catapult_fly";
    this.flyFromX = this.catOriginX;
    this.flyFromY = this.catOriginY;
    this.flyToX = this.targetX;
    this.flyToY = this.targetY;
    this.flyCurX = this.flyFromX;
    this.flyCurY = this.flyFromY;
    this.flyCurZ = 0;
    this.flySpin = 0;
    this.flyStartAt = now;

    const dist = Math.hypot(this.flyToX - this.flyFromX, this.flyToY - this.flyFromY);
    this.flyDurMs = Math.max(850, Math.min(1850, 620 + dist * 38));
    this.flyPeakPx = Math.min(240, 88 + dist * 4.6);

    // Launch recoil burst + screen shake + comedic BOING-WHOOSH!
    this.shakeUntil = now + 260;
    this.shakeMag = 7;
    const p0 = tileToPx(this.flyFromX, this.flyFromY, grid);
    this.spawnBurst(p0.px, p0.py - 8, 22, ["#fde047", "#5eead4", "#f8fafc", "#fb923c"]);
    this.rings.push({ px: p0.px, py: p0.py, age: 0, maxAge: 0.55, color: "#5eead4" });
    playSfx("catapult");
    this.updateHud();
    return true;
  }

  onKeyDown(key: string, grid: TownGrid, now: number): boolean {
    if (this.mode === "idle") return false;
    const k = key.toLowerCase();
    if (k === "escape") {
      this.cancel(grid);
      return true;
    }
    if (this.mode === "catapult_aim") {
      if (k === " " || k === "enter" || k === "e") {
        this.fireCatapult(grid, now);
        return true;
      }
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        this.keysHeld.add(k);
        return true;
      }
    }
    if (this.mode === "cablecar" && (k === " " || k === "r" || k === "e")) {
      this.cancel(grid);
      return true;
    }
    if (this.mode === "boat") {
      if (k === "e" || k === "r") {
        this.tryDockBoat(grid, false);
        return true;
      }
      if (k === "f") {
        this.keysHeld.clear();
        this.boatSteerTarget = null;
        this.boatVx = 0;
        this.boatVy = 0;
        this.cb.onBoatFish?.();
        return true;
      }
      if (k === " ") {
        if (now > this.boatBoostUntil) {
          this.boatBoostUntil = now + 520;
          this.boatVx += Math.cos(this.boatHeading) * 5.2;
          this.boatVy += Math.sin(this.boatHeading) * 5.2;
          const p = tileToPx(this.boatX, this.boatY, grid);
          this.spawnBurst(p.px, p.py + 4, 10, ["#e0f2fe", "#7dd3fc", "#ffffff"]);
          playSfx("splash");
        }
        return true;
      }
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        this.boatSteerTarget = null;
        this.keysHeld.add(k);
        return true;
      }
    }
    return true;
  }

  onKeyUp(key: string): void {
    this.keysHeld.delete(key.toLowerCase());
  }

  private recomputeAimTarget(grid: TownGrid): void {
    const rawX = this.catOriginX + Math.cos(this.aimAngle) * this.aimDist;
    const rawY = this.catOriginY + Math.sin(this.aimAngle) * this.aimDist;
    const minX = grid.originX + 2;
    const maxX = grid.originX + grid.width - 3;
    const minY = grid.originY + 2;
    const maxY = grid.originY + grid.height - 3;
    const cx = Math.max(minX, Math.min(maxX, rawX));
    const cy = Math.max(minY, Math.min(maxY, rawY));
    const snapped = snapWalkable(grid, cx, cy, 2);
    this.targetX = snapped.x;
    this.targetY = snapped.y;
    this.targetValid = snapped.ok;
  }

  private spawnBurst(px: number, py: number, count: number, colors: string[]): void {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const spd = 28 + Math.random() * 95;
      this.particles.push({
        x: px,
        y: py,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 16,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.4,
        color: colors[i % colors.length]!,
        size: 2 + (i % 3),
      });
    }
  }

  private updateHud(): void {
    if (this.mode === "idle") {
      this.hudBar.style.display = "none";
      return;
    }
    this.hudBar.style.display = "block";
    if (this.mode === "catapult_aim") {
      const dist = Math.round(Math.hypot(this.targetX - this.catOriginX, this.targetY - this.catOriginY));
      const badge = this.targetValid
        ? `<span style="color:#4ade80">● VALID LANDING (${dist} tiles)</span>`
        : `<span style="color:#f87171">● WATER / BLOCKED — Aim elsewhere!</span>`;
      this.hudBar.innerHTML =
        `🎯 <b>KAPPA HUMAN-CATAPULT</b> · ${badge}<br>` +
        `<span style="color:#cbd5e1;font-weight:500">Move Mouse or WASD to Aim · <b>Click / SPACE</b> to LAUNCH! · <b>ESC</b> to Hop Off</span>`;
    } else if (this.mode === "catapult_fly") {
      const dist = Math.round(Math.hypot(this.flyToX - this.flyFromX, this.flyToY - this.flyFromY));
      this.hudBar.innerHTML = `🚀 <b>AIRBORNE! KAPPA AIR-MAIL EXPRESS (${dist} tiles!)</b> · Hold onto your hat!!`;
    } else if (this.mode === "cablecar") {
      this.hudBar.innerHTML =
        `🚠 <b>${this.rideLine?.name ?? "Kappa Cable Car"}</b> → <span style="color:#7dd3fc">${this.rideDestName}</span><br>` +
        `<span style="color:#cbd5e1;font-weight:500">Enjoy the panoramic Gensokyo sky view! · Press <b>SPACE / ESC</b> to hop off early</span>`;
    } else if (this.mode === "gap_warp") {
      this.hudBar.innerHTML = `🌀 <b>Stepping through Yukari's Boundary Gap</b> → ${this.gapDestName}...`;
    } else if (this.mode === "boat") {
      const dockHint = this.boatCanDock
        ? `<span style="color:#4ade80">⚓ Shore nearby — Press <b>E</b> to Dock!</span>`
        : `<span style="color:#7dd3fc">🌊 Open Water (row under bridges too!)</span>`;
      this.hudBar.innerHTML =
        `🚣 <b>Misty Lake Lotus Skiff</b> · ${dockHint} ` +
        `<button id="boat-fish-btn" type="button" style="margin-left:6px;background:rgba(2,132,199,0.9);color:#f0f9ff;border:1px solid #7dd3fc;border-radius:999px;padding:2px 9px;font-size:11.5px;font-weight:700;cursor:pointer;">🎣 Fish (F)</button><br>` +
        `<span style="color:#cbd5e1;font-weight:500">WASD or Click Lake to Row · <b>SPACE</b> Oar Dash · <b>F</b> Fish Lake · <b>E / ESC</b> Dock Ashore</span>`;
      const fishBtn = this.hudBar.querySelector<HTMLButtonElement>("#boat-fish-btn");
      if (fishBtn) {
        fishBtn.onclick = () => {
          this.keysHeld.clear();
          this.boatSteerTarget = null;
          this.boatVx = 0;
          this.boatVy = 0;
          this.cb.onBoatFish?.();
        };
      }
    }
  }

  tick(dt: number, now: number, grid: TownGrid, tileData: TileMapData | null = null): void {
    // Update particles & shockwave rings
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]!;
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 110 * dt;
    }
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]!;
      r.age += dt;
      if (r.age >= r.maxAge) this.rings.splice(i, 1);
    }

    if (this.mode === "catapult_aim") {
      let changed = false;
      if (this.keysHeld.has("a") || this.keysHeld.has("arrowleft")) {
        this.aimAngle += dt * 1.9;
        changed = true;
      }
      if (this.keysHeld.has("d") || this.keysHeld.has("arrowright")) {
        this.aimAngle -= dt * 1.9;
        changed = true;
      }
      if (this.keysHeld.has("w") || this.keysHeld.has("arrowup")) {
        this.aimDist = Math.min(34, this.aimDist + dt * 18);
        changed = true;
      }
      if (this.keysHeld.has("s") || this.keysHeld.has("arrowdown")) {
        this.aimDist = Math.max(5, this.aimDist - dt * 18);
        changed = true;
      }
      if (changed) {
        this.recomputeAimTarget(grid);
        this.updateHud();
      }
    } else if (this.mode === "catapult_fly") {
      const u = Math.min(1, (now - this.flyStartAt) / this.flyDurMs);
      this.flyCurX = this.flyFromX + (this.flyToX - this.flyFromX) * u;
      this.flyCurY = this.flyFromY + (this.flyToY - this.flyFromY) * u;
      this.flyCurZ = 4 * this.flyPeakPx * u * (1 - u);
      this.flySpin = u * Math.PI * 4.5;

      // Spawn airborne starlight & steam contrail behind flying player
      if (Math.random() < 0.72) {
        const pt = tileToPx(this.flyCurX, this.flyCurY, grid);
        this.particles.push({
          x: pt.px + (Math.random() - 0.5) * 6,
          y: pt.py - this.flyCurZ + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 14,
          vy: 8 + Math.random() * 14,
          life: 0,
          maxLife: 0.45,
          color: Math.random() < 0.5 ? "#fef08a" : "#7dd3fc",
          size: 3,
        });
      }

      if (u >= 1) {
        const dist = Math.round(Math.hypot(this.flyToX - this.flyFromX, this.flyToY - this.flyFromY));
        const isRecord = dist > this.bestFlightTiles;
        if (isRecord) this.bestFlightTiles = dist;
        const landPx = tileToPx(this.flyToX, this.flyToY, grid);
        this.spawnBurst(landPx.px, landPx.py, 26, ["#fef08a", "#f9a8d4", "#7dd3fc", "#ffffff"]);
        this.rings.push({ px: landPx.px, py: landPx.py, age: 0, maxAge: 0.65, color: "#fde047" });
        this.rings.push({ px: landPx.px, py: landPx.py, age: 0.1, maxAge: 0.75, color: "#f472b6" });
        this.shakeUntil = now + 200;
        this.shakeMag = 5.5;
        playSfx("land");
        this.mode = "idle";
        this.hudBar.style.display = "none";
        const msg = isRecord
          ? `🎯 Bullseye! ${dist}-tile Kappa Air-Mail Flight! (New Record!)`
          : `🎯 Safe Landing! ${dist}-tile Kappa Catapult Flight!`;
        this.cb.onArrive(this.flyToX, this.flyToY, "catapult", msg);
      }
    } else if (this.mode === "cablecar") {
      if (this.rideSegIdx < this.rideWaypoints.length - 1) {
        const a = this.rideWaypoints[this.rideSegIdx]!;
        const b = this.rideWaypoints[this.rideSegIdx + 1]!;
        const segLen = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        const speedTilesPerSec = 9.5;
        this.rideSegT += (speedTilesPerSec / segLen) * dt;
        if (this.rideSegT >= 1) {
          this.rideSegIdx++;
          this.rideSegT = 0;
        }
        if (this.rideSegIdx >= this.rideWaypoints.length - 1) {
          // Arrived at destination cable car deck!
          this.mode = "idle";
          this.hudBar.style.display = "none";
          playSfx("cablecar");
          const landPx = tileToPx(this.rideDropX, this.rideDropY, grid);
          this.rings.push({ px: landPx.px, py: landPx.py, age: 0, maxAge: 0.5, color: "#38bdf8" });
          this.cb.onArrive(this.rideDropX, this.rideDropY, "cablecar", `🚠 Arrived at ${this.rideDestName}!`);
        } else {
          const curA = this.rideWaypoints[this.rideSegIdx]!;
          const curB = this.rideWaypoints[this.rideSegIdx + 1]!;
          this.rideCurX = curA.x + (curB.x - curA.x) * this.rideSegT;
          this.rideCurY = curA.y + (curB.y - curA.y) * this.rideSegT;
        }
      }
    } else if (this.mode === "gap_warp") {
      const p = Math.min(1, (now - this.gapStartAt) / this.gapDurMs);
      if (p >= 1) {
        this.mode = "idle";
        this.hudBar.style.display = "none";
        const landPx = tileToPx(this.gapToX, this.gapToY, grid);
        this.spawnBurst(landPx.px, landPx.py, 20, ["#c084fc", "#f43f5e", "#fef08a"]);
        this.rings.push({ px: landPx.px, py: landPx.py, age: 0, maxAge: 0.6, color: "#c084fc" });
        this.cb.onArrive(this.gapToX, this.gapToY, "gap", `🌀 Emerged at ${this.gapDestName}!`);
      }
    } else if (this.mode === "boat") {
      let ax = 0;
      let ay = 0;
      if (this.keysHeld.has("a") || this.keysHeld.has("arrowleft")) ax -= 1;
      if (this.keysHeld.has("d") || this.keysHeld.has("arrowright")) ax += 1;
      if (this.keysHeld.has("w") || this.keysHeld.has("arrowup")) ay += 1;
      if (this.keysHeld.has("s") || this.keysHeld.has("arrowdown")) ay -= 1;

      if (ax === 0 && ay === 0 && this.boatSteerTarget) {
        const dx = this.boatSteerTarget.x - this.boatX;
        const dy = this.boatSteerTarget.y - this.boatY;
        const d = Math.hypot(dx, dy);
        if (d < 0.45) {
          this.boatSteerTarget = null;
        } else {
          ax = dx / d;
          ay = dy / d;
        }
      }

      const len = Math.hypot(ax, ay);
      const accel = now < this.boatBoostUntil ? 20 : 14.5;
      if (len > 0.01) {
        ax /= len;
        ay /= len;
        this.boatVx += ax * accel * dt;
        this.boatVy += ay * accel * dt;
        this.boatHeading = Math.atan2(ay, ax);
      }

      const drag = Math.exp(-3.1 * dt);
      this.boatVx *= drag;
      this.boatVy *= drag;
      const spd = Math.hypot(this.boatVx, this.boatVy);
      const maxSpd = now < this.boatBoostUntil ? 7.8 : 5.4;
      if (spd > maxSpd) {
        this.boatVx = (this.boatVx / spd) * maxSpd;
        this.boatVy = (this.boatVy / spd) * maxSpd;
      }

      const nx = this.boatX + this.boatVx * dt;
      const ny = this.boatY + this.boatVy * dt;
      if (isBoatWater(tileData, nx, this.boatY)) {
        this.boatX = nx;
      } else {
        this.boatVx *= -0.2;
      }
      if (isBoatWater(tileData, this.boatX, ny)) {
        this.boatY = ny;
      } else {
        this.boatVy *= -0.2;
      }

      if (spd > 0.25) {
        this.boatOarPhase += dt * (4.5 + spd * 1.15);
        this.boatWakeAccum += dt * spd;
        if (this.boatWakeAccum > 0.35) {
          this.boatWakeAccum = 0;
          const bp = tileToPx(this.boatX, this.boatY, grid);
          const backX = -Math.cos(this.boatHeading);
          const backY = Math.sin(this.boatHeading);
          const perpX = -backY;
          const perpY = backX;
          for (const side of [-1, 1]) {
            this.particles.push({
              x: bp.px + backX * 14 + perpX * side * 6,
              y: bp.py + backY * 10 + perpY * side * 4 + 4,
              vx: backX * 12 + perpX * side * 14,
              vy: backY * 12 + perpY * side * 10 - 25,
              life: 0,
              maxLife: 0.42,
              color: side > 0 ? "#e0f2fe" : "#bae6fd",
              size: 2,
            });
          }
        }
      }

      const shore = snapWalkable(grid, this.boatX, this.boatY, 3);
      if (shore.ok !== this.boatCanDock) {
        this.boatCanDock = shore.ok;
        this.boatDockX = shore.x;
        this.boatDockY = shore.y;
        this.updateHud();
      } else if (shore.ok) {
        this.boatDockX = shore.x;
        this.boatDockY = shore.y;
      }
    }
  }

  /** Synchronize the shared deterministic server clock for scheduled aerial gondolas & NPC riders. */
  setClockSec(clockSec: number): void {
    this.lastClockSec = clockSec;
  }

  /**
   * Walkable ground AOI sync anchor while riding a cross-campus cable car (returns `null` once
   * within 6 tiles of the destination drop so `onArrive` never hits the 600ms server rate limit).
   */
  getCableAoiSyncTarget(grid: TownGrid): { x: number; y: number } | null {
    if (this.mode !== "cablecar") return null;
    if (Math.hypot(this.rideCurX - this.rideDropX, this.rideCurY - this.rideDropY) <= 6) return null;
    const safe = snapWalkable(grid, this.rideCurX, this.rideCurY, 6);
    return safe.ok ? { x: safe.x, y: safe.y } : null;
  }

  /** Render ALL elevated cables, scheduled swaying gondolas (with live Touhou NPC riders!), player gondola, catapult arc & bursts! */
  drawOverWorld(
    ctx: CanvasRenderingContext2D,
    now: number,
    view: ViewRect,
    grid: TownGrid,
    sprites: SpriteBank,
    playerSprite: string,
    playerDir: Dir,
    playerName: string,
    cablePassengers?: CablePassenger[],
  ): void {
    const t = now * 0.001;
    const clockSec = this.lastClockSec > 0 ? this.lastClockSec : t;
    ctx.save();

    if (this.cachedGrid !== grid) {
      this.cachedGrid = grid;
      this.cachedLinePts = CABLE_LINES.map((line) => line.stations.map((s) => tileToPx(s.x, s.y, grid)));
    }

    // 1a. PASS 1: Draw ALL 4 elevated twin-steel cable lines & ground shadows underneath every gondola!
    const CABLE_H = 68; // Pulley wheel height above tower base
    for (let li = 0; li < CABLE_LINES.length; li++) {
      const pts = this.cachedLinePts[li]!;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i]!;
        const b = pts[i + 1]!;
        const minX = Math.min(a.px, b.px) - 40;
        const maxX = Math.max(a.px, b.px) + 40;
        const minY = Math.min(a.py, b.py) - CABLE_H - 40;
        const maxY = Math.max(a.py, b.py) + 40;
        if (maxX < view.minX || minX > view.maxX || maxY < view.minY || minY > view.maxY) continue;

        const mx = (a.px + b.px) * 0.5;
        const my = (a.py + b.py) * 0.5;
        // Faint ground shadow of the cable
        ctx.strokeStyle = "rgba(15, 23, 42, 0.14)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py - 4);
        ctx.quadraticCurveTo(mx, my + 8, b.px, b.py - 4);
        ctx.stroke();

        // Twin overhead steel cables (quadratic Bezier with control-point +14 has midpoint sag 2 * 14 * u * (1 - u)!)
        ctx.strokeStyle = "rgba(30, 41, 59, 0.85)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py - CABLE_H);
        ctx.quadraticCurveTo(mx, my - CABLE_H + 14, b.px, b.py - CABLE_H);
        ctx.stroke();

        ctx.strokeStyle = "rgba(148, 163, 184, 0.65)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py - CABLE_H + 4);
        ctx.quadraticCurveTo(mx, my - CABLE_H + 18, b.px, b.py - CABLE_H + 4);
        ctx.stroke();
      }
    }

    // 1b. PASS 2: Draw all 8 deterministic scheduled Kappa Steam Gondolas (with live Touhou NPC riders!)
    for (let li = 0; li < CABLE_LINES.length; li++) {
      const line = CABLE_LINES[li]!;
      for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
        const pose = sampleCableCabinAt(clockSec, li, ci);
        const curPx = tileToPx(pose.x, pose.y, grid);
        // Exact quadratic Bezier curve height: 2 * controlOffset * u * (1 - u) = 28 * u * (1 - u)
        const sag = 28 * pose.segT * (1 - pose.segT);
        const gx = curPx.px;
        const gyBase = curPx.py;
        const gyCabin = gyBase - CABLE_H + sag + 22;
        if (gx + 56 < view.minX || gx - 56 > view.maxX || gyBase + 36 < view.minY || gyCabin - 64 > view.maxY) continue;

        // Gondola shadow on ground far below
        ctx.fillStyle = "rgba(15, 23, 42, 0.2)";
        ctx.beginPath();
        ctx.ellipse(gx, gyBase - 2, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Collect live Touhou NPC passengers riding inside cabin (li, ci)
        let riders: GondolaRider[] | undefined;
        if (cablePassengers && cablePassengers.length > 0) {
          for (let pi = 0; pi < cablePassengers.length; pi++) {
            const p = cablePassengers[pi]!;
            if (p.lineIdx !== li || p.cabinIdx !== ci) continue;
            if (!riders) riders = [];
            if (riders.length < 2) {
              riders.push({ sprites, sprite: p.sprite, dir: Dir.Down, name: p.name, chat: p.chat });
            }
          }
        }
        const sway = Math.sin(t * 2.4 + ci * 1.9 + li) * (pose.speed > 0.2 ? 0.065 : 0.02);
        drawGondolaCabin(ctx, gx, gyCabin, sway, now, line.color, riders);
      }
    }

    // 2. PLAYER-RIDDEN KAPPA GONDOLA CABIN!
    if (this.mode === "cablecar" && this.rideLine) {
      const curPx = tileToPx(this.rideCurX, this.rideCurY, grid);
      const sag = 28 * this.rideSegT * (1 - this.rideSegT);
      const cabinY = curPx.py - CABLE_H + sag + 22;
      // Ground shadow
      ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
      ctx.beginPath();
      ctx.ellipse(curPx.px, curPx.py - 2, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      const sway = Math.sin(t * 3.1) * 0.08;
      drawGondolaCabin(ctx, curPx.px, cabinY, sway, now, "#facc15", [
        { sprites, sprite: playerSprite, dir: Dir.Down, name: playerName },
      ]);
    }

    // 3. KAPPA CATAPULT REAL-TIME 3D PARABOLIC AIMING ARC & LANDING RETICLE!
    if (this.mode === "catapult_aim") {
      const p0 = tileToPx(this.catOriginX, this.catOriginY, grid);
      const p1 = tileToPx(this.targetX, this.targetY, grid);
      const dist = Math.hypot(this.targetX - this.catOriginX, this.targetY - this.catOriginY);
      const peakPx = Math.min(240, 88 + dist * 4.6);

      // Draw player sitting snugly inside the quilted red-and-cream cedar launch spoon!
      sprites.drawCharacter(ctx, playerSprite, p0.px + 10, p0.py - 26, Dir.Down, false, 0, 0, 0, true, false);

      // Rotating golden compass dial around catapult base
      ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(p0.px, p0.py, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p0.px, p0.py, 26, 0, Math.PI * 2);
      ctx.stroke();

      // Ground projection line (crisp dotted line from catapult to landing target)
      ctx.strokeStyle = this.targetValid ? "rgba(22, 163, 74, 0.55)" : "rgba(220, 38, 38, 0.55)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(p0.px, p0.py);
      ctx.lineTo(p1.px, p1.py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Continuous subtle 3D parabolic ribbon + dark-outlined marching glowing orbs!
      ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let s = 0; s <= 24; s++) {
        const u = s / 24;
        const ax = p0.px + (p1.px - p0.px) * u;
        const ay = p0.py + (p1.py - p0.py) * u - 4 * peakPx * u * (1 - u) - 18;
        if (s === 0) ctx.moveTo(ax, ay);
        else ctx.lineTo(ax, ay);
      }
      ctx.stroke();

      const dots = 22;
      const scroll = (t * 1.4) % 1;
      for (let i = 0; i < dots; i++) {
        const u = (i + scroll) / dots;
        if (u > 1) continue;
        const ax = p0.px + (p1.px - p0.px) * u;
        const ay = p0.py + (p1.py - p0.py) * u;
        const az = 4 * peakPx * u * (1 - u);
        const r = 3.0 + Math.sin(u * Math.PI) * 2.2;
        ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
        ctx.beginPath();
        ctx.arc(ax, ay - az - 18, r + 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = this.targetValid
          ? (i % 2 === 0 ? "#fde047" : "#2dd4bf")
          : "#f87171";
        ctx.beginPath();
        ctx.arc(ax, ay - az - 18, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pulsing Landing Target Reticle on the ground with crisp dark contrast ring!
      const pulse = 1 + 0.14 * Math.sin(t * 7);
      const retCol = this.targetValid ? "#22c55e" : "#ef4444";
      ctx.fillStyle = this.targetValid ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)";
      ctx.beginPath();
      ctx.ellipse(p1.px, p1.py, 19 * pulse, 12 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(15, 23, 42, 0.75)";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(p1.px, p1.py, 17 * pulse, 10.5 * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = retCol;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(p1.px, p1.py, 17 * pulse, 10.5 * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Crosshair ticks
      ctx.beginPath();
      ctx.moveTo(p1.px - 23, p1.py); ctx.lineTo(p1.px - 10, p1.py);
      ctx.moveTo(p1.px + 10, p1.py); ctx.lineTo(p1.px + 23, p1.py);
      ctx.moveTo(p1.px, p1.py - 16); ctx.lineTo(p1.px, p1.py - 6);
      ctx.moveTo(p1.px, p1.py + 6); ctx.lineTo(p1.px, p1.py + 16);
      ctx.stroke();

      // Compact floating distance pill right above landing target
      const tag = this.targetValid ? `🎯 ${Math.round(dist)}t · FIRE!` : `✖ BLOCKED`;
      ctx.font = "bold 9px system-ui, sans-serif";
      const tw = ctx.measureText(tag).width + 10;
      ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
      ctx.fillRect(Math.round(p1.px - tw / 2), Math.round(p1.py - 30), Math.round(tw), 14);
      ctx.fillStyle = this.targetValid ? "#86efac" : "#fca5a5";
      ctx.textAlign = "center";
      ctx.fillText(tag, Math.round(p1.px), Math.round(p1.py - 20));
      ctx.textAlign = "start";
    }

    // 4. AIRBORNE PARABOLIC CATAPULT FLIGHT RENDERING (HIGH ALTITUDE + SPIN + GROUND SHADOW + WIND!)
    if (this.mode === "catapult_fly") {
      const pt = tileToPx(this.flyCurX, this.flyCurY, grid);
      const u = Math.min(1, (now - this.flyStartAt) / this.flyDurMs);
      const altFrac = Math.sin(u * Math.PI); // 0 at ground, 1 at peak apex

      // Shrinking ground shadow gliding across rivers, roofs, and trees far below!
      const shScale = Math.max(0.38, 1 - altFrac * 0.55);
      ctx.fillStyle = `rgba(15, 23, 42, ${0.34 - altFrac * 0.14})`;
      ctx.beginPath();
      ctx.ellipse(pt.px, pt.py + 2, 12 * shScale, 6 * shScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Faint pulsing target ring ahead so you can watch yourself zero in on the bullseye!
      const dst = tileToPx(this.flyToX, this.flyToY, grid);
      ctx.strokeStyle = "rgba(254, 240, 138, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(dst.px, dst.py, 14 * (1 - u * 0.4), 8 * (1 - u * 0.4), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Perspective-scaled spinning airborne player!
      const airScale = 1 + altFrac * 0.58;
      const airY = pt.py - this.flyCurZ;

      // Glowing golden-cyan flight aura behind airborne player
      const aura = ctx.createRadialGradient(pt.px, airY - 12, 3, pt.px, airY - 12, 26 * airScale);
      aura.addColorStop(0, "rgba(254, 240, 138, 0.48)");
      aura.addColorStop(0.6, "rgba(56, 189, 248, 0.2)");
      aura.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(pt.px - 44, airY - 56, 88, 88);

      // Dynamic wind speedlines around airborne character
      const angle = Math.atan2(dst.py - pt.py, dst.px - pt.px);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 1.5;
      for (let k = -1; k <= 1; k++) {
        const perpX = -Math.sin(angle) * k * 9;
        const perpY = Math.cos(angle) * k * 9;
        const sx = pt.px + perpX - Math.cos(angle) * 10;
        const sy = airY - 10 + perpY - Math.sin(angle) * 10;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - Math.cos(angle) * 16, sy - Math.sin(angle) * 16);
        ctx.stroke();
      }

      // Draw spinning airborne Touhou character!
      ctx.save();
      ctx.translate(Math.round(pt.px), Math.round(airY - 10));
      ctx.rotate(this.flySpin);
      ctx.scale(airScale, airScale);
      sprites.drawCharacter(ctx, playerSprite, 0, 12, playerDir, true, Math.floor(now / 90) & 1, 0, 0, false, false);
      ctx.restore();
    }

    // 5. YUKARI BOUNDARY GAP SWIRL-WARP ANIMATION!
    if (this.mode === "gap_warp") {
      const p = Math.min(1, (now - this.gapStartAt) / this.gapDurMs);
      const isOut = p < 0.5;
      const localP = isOut ? p * 2 : (p - 0.5) * 2;
      const pt = isOut ? tileToPx(this.gapFromX, this.gapFromY, grid) : tileToPx(this.gapToX, this.gapToY, grid);
      const sc = isOut ? Math.max(0.05, 1 - localP) : Math.max(0.05, localP);

      // Swirling crimson-violet boundary portal
      const r = 18 + Math.sin(localP * Math.PI) * 14;
      const g = ctx.createRadialGradient(pt.px, pt.py - 8, 2, pt.px, pt.py - 8, r);
      g.addColorStop(0, "rgba(15, 5, 30, 0.92)");
      g.addColorStop(0.65, "rgba(192, 132, 252, 0.72)");
      g.addColorStop(1, "rgba(225, 29, 72, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt.px, pt.py - 8, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(pt.px, pt.py - 8);
      ctx.rotate(localP * Math.PI * 3);
      ctx.scale(sc, sc);
      sprites.drawCharacter(ctx, playerSprite, 0, 10, Dir.Down, false, 0, 0, 0, false, false);
      ctx.restore();
    }

    // 5b. FREE-ROAMING MISTY LAKE LOTUS ROWBOAT!
    if (this.mode === "boat") {
      const bp = tileToPx(this.boatX, this.boatY, grid);
      const spdNorm = Math.min(1, Math.hypot(this.boatVx, this.boatVy) / 5.4);
      if (this.boatSteerTarget) {
        const tp = tileToPx(this.boatSteerTarget.x, this.boatSteerTarget.y, grid);
        const p = 0.5 + 0.5 * Math.sin(t * 7);
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.45 + p * 0.4})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(tp.px, tp.py, 8 + p * 5, 5 + p * 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (this.boatCanDock) {
        const dp = tileToPx(this.boatDockX, this.boatDockY, grid);
        const p = 0.5 + 0.5 * Math.sin(t * 5);
        ctx.strokeStyle = `rgba(74, 222, 128, ${0.35 + p * 0.45})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(dp.px, dp.py, 11, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawLotusRowboat(ctx, bp.px, bp.py, this.boatHeading, this.boatOarPhase, spdNorm, now, sprites, playerSprite);
    }

    // 6. BURST PARTICLES & LANDING SHOCKWAVE RINGS!
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i]!;
      if (r.age < 0) continue;
      const f = r.age / r.maxAge;
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, 1 - f);
      ctx.lineWidth = 3 * (1 - f) + 1;
      ctx.beginPath();
      ctx.ellipse(r.px, r.py, 8 + f * 38, 5 + f * 22, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i]!;
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}
