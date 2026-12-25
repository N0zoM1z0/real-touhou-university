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
  Flight, FROM_GAP, FROM_ROOF, GAP_Z, ROOF_Z, TO_GAP, flightShape, flightZ, type FlightShape,
} from "../shared/toys";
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
import { CALM, HANDS } from "./touch";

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

/** What happened between take-off and landing. */
export interface FlightReport {
  style: number;
  tiles: number;
  gaps: number;
  water: boolean;
  roof: boolean;
  /** Came down in the hot spring. */
  bath: boolean;
  /** On one's stomach across the frozen lake, in tiles. */
  ice: number;
}

export interface TransportCallbacks {
  onArrive: (x: number, y: number, mode: "catapult" | "cablecar" | "gap" | "boat", summary?: string, flight?: FlightReport) => void;
  /** Off the ground (again): tell whoever is watching. */
  catchFall?: (x: number, y: number) => boolean;
  /** Is this water frozen, and if so, where does somebody end up who comes down on it going that way? */
  skid?: (x: number, y: number, dx: number, dy: number, tiles: number) => { x: number; y: number } | null;
  /** A waypoint passed, with a jolt. */
  onBump?: (x: number, y: number) => void;
  onLaunch?: (leg: { x: number; y: number; tx: number; ty: number; a: number }) => void;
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

/**
 * Which rift you come out of, and where that throws you. Heading and distance are kept; the rift chosen is the one with
 * the most open campus ahead of it, so a shot always comes out the same way.
 */
export function exitGap(used: ReadonlyArray<number>, dx: number, dy: number, dist: number, grid: TownGrid): { gap: number; x: number; y: number; into: number } {
  const minX = grid.originX + 3, maxX = grid.originX + grid.width - 4;
  const minY = grid.originY + 3, maxY = grid.originY + grid.height - 4;
  let best = { gap: 0, x: 0, y: 0, into: -1, run: -1 };
  const fresh = YUKARI_GAPS.map((_, i) => i).filter((i) => !used.includes(i));
  // Every rift used up: out of the first one again
  for (const i of fresh.length > 0 ? fresh : [used[0]!]) {
    const g = YUKARI_GAPS[i]!;
    let run = dist;
    if (dx > 0.001) run = Math.min(run, (maxX - g.x) / dx);
    if (dx < -0.001) run = Math.min(run, (minX - g.x) / dx);
    if (dy > 0.001) run = Math.min(run, (maxY - g.y) / dy);
    if (dy < -0.001) run = Math.min(run, (minY - g.y) / dy);
    if (run <= best.run) continue;
    const x = g.x + dx * run;
    const y = g.y + dy * run;
    const into = YUKARI_GAPS.findIndex((o, j) => j !== i && !used.includes(j) && Math.hypot(o.x - x, o.y - y) <= 2.2);
    best = { gap: i, x: into >= 0 ? YUKARI_GAPS[into]!.x : x, y: into >= 0 ? YUKARI_GAPS[into]!.y : y, into, run };
  }
  return best;
}

let auraSprite: HTMLCanvasElement | null = null;

function aura(): HTMLCanvasElement {
  if (auraSprite) return auraSprite;
  auraSprite = document.createElement("canvas");
  auraSprite.width = auraSprite.height = 80;
  const g = auraSprite.getContext("2d")!;
  const r = g.createRadialGradient(40, 40, 3, 40, 40, 38);
  r.addColorStop(0, "rgba(254, 240, 138, 0.48)");
  r.addColorStop(0.6, "rgba(56, 189, 248, 0.2)");
  r.addColorStop(1, "rgba(56, 189, 248, 0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 80, 80);
  return auraSprite;
}

/** Anybody (or anything) in mid-air: shadow on the ground, speed lines, and the spin. */
export function drawFlyer(
  ctx: CanvasRenderingContext2D, sprites: SpriteBank, sprite: string, px: number, py: number, z: number,
  spin: number, heading: number, dir: Dir, now: number
): void {
  const alt = Math.min(1, z / 200);
  const sh = Math.max(0.38, 1 - alt * 0.55);
  ctx.fillStyle = `rgba(15, 23, 42, ${(0.34 - alt * 0.14).toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(px, py + 2, 12 * sh, 6 * sh, 0, 0, Math.PI * 2);
  ctx.fill();
  const y = py - z;
  ctx.drawImage(aura(), Math.round(px - 40), Math.round(y - 52));
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 1.5;
  const c = Math.cos(heading), s = Math.sin(heading);
  ctx.beginPath();
  for (let k = -1; k <= 1; k++) {
    const sx = px - s * k * 9 - c * 10;
    const sy = y - 10 + c * k * 9 - s * 10;
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - c * 16, sy - s * 16);
  }
  ctx.stroke();
  ctx.save();
  ctx.translate(Math.round(px), Math.round(y - 10));
  ctx.rotate(spin);
  const k = 1 + alt * 0.58;
  ctx.scale(k, k);
  if (sprite.startsWith("characters/")) {
    sprites.drawCharacter(ctx, sprite, 0, 4, dir, true, Math.floor(now / 90) & 1, 0, 0, false, false);
  } else {
    const ref = sprites.get(sprite);
    if (ref) ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, -ref.w / 2, -ref.h / 2, ref.w, ref.h);
  }
  ctx.restore();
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
      ctx.font = "700 7px ui-monospace, Menlo, monospace";
      ctx.lineJoin = "round";
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#2b2020";
      ctx.strokeText(label, rx, ry - 29.5);
      ctx.fillStyle = "#fffaf0";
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
  /** The aim is on one of Yukari's rifts. */
  private aimGap = -1;
  private flyStartAt = 0;
  private flyFlags = 0;
  private flyShape: FlightShape = flightShape(0, 10);
  /** Rifts already used on this flight, and the one at the end of this leg. */
  private flyGaps: number[] = [];
  private flyIntoGap = -1;
  private report: FlightReport = { style: 0, tiles: 0, gaps: 0, water: false, roof: false, bath: false, ice: 0 };
  private tileData: TileMapData | null = null;
  private pad = { x: 0, y: 0 };
  private hand: { x: number; y: number; at: number } | null = null;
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
    this.hudBar.className = "ride-slip";
    if (typeof document !== "undefined") {
      document.body.appendChild(this.hudBar);
    }
  }

  isActive(): boolean {
    return this.mode !== "idle";
  }

  /** What threw us, while in the air. */
  get flightStyle(): Flight | null {
    return this.mode === "catapult_fly" ? this.report.style : null;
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
      aimGap: this.aimGap >= 0,
      flyFromX: this.flyFromX,
      flyFromY: this.flyFromY,
      flyToX: this.flyToX,
      flyToY: this.flyToY,
      flyCurX: this.flyCurX,
      flyCurY: this.flyCurY,
      flyCurZ: this.flyCurZ,
      flySpin: this.flySpin,
      astride: this.flightStyle === Flight.Log || this.flightStyle === Flight.Fist,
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
    if (now >= this.shakeUntil || CALM) {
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
  /** Where our rowboat is, for everybody else. */
  boatPose(): { x: number; y: number; dir: Dir; moving: boolean } | null {
    if (this.mode !== "boat") return null;
    const c = Math.cos(this.boatHeading);
    const s = Math.sin(this.boatHeading);
    return { x: this.boatX, y: this.boatY, dir: Math.abs(c) > 0.7 ? (c > 0 ? Dir.Right : Dir.Left) : s > 0 ? Dir.Up : Dir.Down, moving: Math.hypot(this.boatVx, this.boatVy) > 0.4 };
  }

  boatSpeed(): { x: number; y: number } {
    return { x: this.boatVx, y: this.boatVy };
  }

  /** Another boat, or something that thinks it is one. */
  shoveBoat(vx: number, vy: number): void {
    this.boatVx += vx;
    this.boatVy += vy;
  }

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
    this.aimDist = Math.max(5, Math.min(this.reach, rawDist));
    this.recomputeAimTarget(grid);
    this.updateHud();
  }

  /** Fire the Kappa Catapult! Returns true if launched. */
  fireCatapult(grid: TownGrid, now: number): boolean {
    if (this.mode !== "catapult_aim") return false;
    this.recomputeAimTarget(grid);
    this.beginFlight(Flight.Catapult);
    this.leg(this.catOriginX, this.catOriginY, this.targetX, this.targetY, Flight.Catapult, now, this.aimGap);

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

  /** Straight up. There is something up there to aim at. */
  fireAtMoon(grid: TownGrid, now: number): boolean {
    if (this.mode !== "catapult_aim") return false;
    const { catOriginX: x, catOriginY: y } = this;
    const a = Math.random() * Math.PI * 2;
    const to = grid.findNearestWalkable(x + Math.cos(a) * 5, y + Math.sin(a) * 4, 6) ?? { x, y };
    this.throwPlayer(Flight.Moon, x, y, to.x, to.y, grid, now, [], "The moon was not as far away as it looks.");
    playSfx("catapult");
    return true;
  }

  /** Thrown by something other than the catapult: a geyser, a gatekeeper. */
  throwPlayer(style: Flight, x: number, y: number, tx: number, ty: number, grid: TownGrid, now: number, route: ReadonlyArray<{ x: number; y: number }> = [], caption = "Meiling was awake."): void {
    this.beginFlight((style & 15) as Flight);
    this.kickCaption = caption;
    this.route = [...route];
    this.keysHeld.clear();
    this.leg(x, y, tx, ty, style, now);
    const p = tileToPx(x, y, grid);
    this.rings.push({ px: p.px, py: p.py, age: 0, maxAge: 0.5, color: style === Flight.Geyser ? "#e0f2fe" : "#fde047" });
    if (style < Flight.Dash) {
      this.shakeUntil = now + 260;
      this.shakeMag = 6;
    }
    this.updateHud();
  }

  /** Whose foot, or fist, it was. */
  private kickCaption = "";
  /** Waypoints still to come, for a ride that goes round corners. */
  private route: Array<{ x: number; y: number }> = [];
  /** The catapult's range depends on how much of you there is. */
  reach = 34;

  /** Height of whoever is in the air, in pixels. */
  get flightZ(): number {
    return this.mode === "catapult_fly" ? this.flyCurZ : 0;
  }

  get flightHeading(): number {
    return Math.atan2(this.flyFromY - this.flyToY, this.flyToX - this.flyFromX);
  }

  private beginFlight(style: Flight): void {
    this.route = [];
    this.mode = "catapult_fly";
    this.flyGaps.length = 0;
    this.report = { style, tiles: 0, gaps: 0, water: false, roof: false, bath: false, ice: 0 };
  }

  private leg(x: number, y: number, tx: number, ty: number, flags: number, now: number, intoGap = -1): void {
    this.flyIntoGap = intoGap;
    if (intoGap >= 0) flags |= TO_GAP;
    this.flyFromX = this.flyCurX = x;
    this.flyFromY = this.flyCurY = y;
    this.flyToX = tx;
    this.flyToY = ty;
    this.flyFlags = flags;
    this.flyShape = flightShape(flags, Math.hypot(tx - x, ty - y));
    this.flyCurZ = this.flyShape.z0;
    this.flyStartAt = now;
    this.cb.onLaunch?.({ x, y, tx, ty, a: flags });
  }

  /** Arrow buttons on a phone. */
  setPad(x: number, y: number): void {
    this.pad.x = x;
    this.pad.y = y;
  }

  private held(...keys: string[]): boolean {
    return keys.some((k) => this.keysHeld.has(k));
  }

  /**
   * The end of a leg. A rift throws you out of another one with the same speed and heading; water and roofs send you
   * on to the nearest dry ground; anything else is a landing.
   */
  private endLeg(now: number, grid: TownGrid): void {
    const { flyFromX: fx, flyFromY: fy, flyToX: tx, flyToY: ty } = this;
    const at = tileToPx(tx, ty, grid);
    const dist = Math.hypot(tx - fx, ty - fy);
    const style = this.flyFlags & 15;
    if (style !== Flight.Toss) this.report.tiles += dist;
    if (this.flyIntoGap >= 0) {
      this.flyGaps.push(this.flyIntoGap);
      this.report.gaps++;
      this.rings.push({ px: at.px, py: at.py - GAP_Z, age: 0, maxAge: 0.5, color: "#c084fc" });
      const out = exitGap(this.flyGaps, (tx - fx) / dist, (ty - fy) / dist, Math.max(9, dist), grid);
      const g = YUKARI_GAPS[out.gap]!;
      const p = tileToPx(g.x, g.y, grid);
      this.spawnBurst(p.px, p.py - GAP_Z, 20, ["#c084fc", "#f43f5e", "#f5d0fe", "#facc15"]);
      this.rings.push({ px: p.px, py: p.py - GAP_Z, age: 0, maxAge: 0.6, color: "#f43f5e" });
      playSfx("gap");
      this.leg(g.x, g.y, out.x, out.y, Flight.Catapult | FROM_GAP, now, out.into);
      if (out.into < 0) this.hand = { x: g.x, y: g.y, at: now };
      this.updateHud();
      return;
    }
    const next = this.route.shift();
    if (next) {
      this.cb.onBump?.(tx, ty);
      this.leg(tx, ty, next.x, next.y, style, now);
      return;
    }
    const bath = style < Flight.Toss && Boolean(this.cb.catchFall?.(tx, ty));
    this.report.bath = bath;
    if (bath) {
      this.spawnBurst(at.px, at.py, 34, ["#e0f2fe", "#99f6e4", "#ffffff", "#5eead4"]);
      playSfx("splash");
    }
    const far = Math.max(1, dist);
    const skid = grid.isWalkable(tx, ty) ? null : this.cb.skid?.(tx, ty, (tx - fx) / far, (ty - fy) / far, Math.min(9, 3 + dist / 5));
    if (skid && style <= Flight.Toss && this.report.ice === 0) {
      // Stomach first, and on across the lake
      const on = Math.hypot(skid.x - tx, skid.y - ty);
      this.report.ice = Math.max(1, Math.round(on));
      this.spawnBurst(at.px, at.py, 30, ["#ffffff", "#dff4fd", "#9fd3ea", "#ffffff"]);
      this.rings.push({ px: at.px, py: at.py, age: 0, maxAge: 0.7, color: "#dff4fd" });
      this.shakeUntil = now + 240;
      this.shakeMag = 6.5;
      playSfx("headbutt");
      if (on > 0.5) {
        this.leg(tx, ty, skid.x, skid.y, Flight.Slip, now);
        this.updateHud();
        return;
      }
    }
    const spot = skid ? { x: Math.round(tx), y: Math.round(ty), ok: true } : snapWalkable(grid, tx, ty, bath ? 4 : 1);
    if (!spot.ok && style !== Flight.Toss) {
      const water = isBoatWater(this.tileData, tx, ty);
      const shore = snapWalkable(grid, tx, ty, 16);
      if (shore.ok) {
        if (water) {
          this.report.water = true;
          this.spawnBurst(at.px, at.py, 34, ["#e0f2fe", "#7dd3fc", "#ffffff", "#38bdf8"]);
          this.rings.push({ px: at.px, py: at.py, age: 0, maxAge: 0.8, color: "#e0f2fe" });
          playSfx("splash");
        } else {
          this.report.roof = true;
          this.spawnBurst(at.px, at.py - ROOF_Z, 14, ["#d6d3d1", "#a8a29e", "#fde047"]);
          playSfx("boing");
        }
        this.shakeUntil = now + 180;
        this.shakeMag = 5;
        this.leg(tx, ty, shore.x, shore.y, Flight.Toss | (water ? 0 : FROM_ROOF), now);
        this.updateHud();
        return;
      }
    }
    const tiles = Math.round(this.report.tiles);
    const isRecord = this.report.style === Flight.Catapult && tiles > this.bestFlightTiles;
    if (isRecord) this.bestFlightTiles = tiles;
    if (this.report.style < Flight.Dash) {
      this.spawnBurst(at.px, at.py, 26, ["#fef08a", "#f9a8d4", "#7dd3fc", "#ffffff"]);
      this.rings.push({ px: at.px, py: at.py, age: 0, maxAge: 0.65, color: "#fde047" });
      this.rings.push({ px: at.px, py: at.py, age: 0.1, maxAge: 0.75, color: "#f472b6" });
      this.shakeUntil = now + 200;
      this.shakeMag = 5.5;
      playSfx("land");
    } else playSfx("step");
    this.mode = "idle";
    this.keysHeld.clear();
    this.hudBar.style.display = "none";
    const r = this.report;
    const how = r.bath || r.style === Flight.Log
      ? ""
      : r.ice > 0 && !r.water
      ? `Stomach first, and ${r.ice === 1 ? "no further" : `the last ${r.ice} of them across the ice`}.`
      : r.water
      ? "Something with a tail threw you back out of the lake."
      : r.roof
        ? "You slid off a roof. It has been reported."
        : r.gaps > 0
          ? r.gaps === 1 ? "In at one gap, out at another." : `${r.gaps} gaps in one flight. Somebody applauded, once.`
          : r.style === Flight.Catapult ? "Feet first, more or less." : "";
    this.cb.onArrive(spot.x, spot.y, "catapult", how ? `${tiles} tiles${isRecord ? ", your best yet" : ""}. ${how}` : undefined, { ...r, tiles });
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
    if (this.mode === "catapult_fly") {
      this.keysHeld.add(k);
      return true;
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
    this.aimGap = YUKARI_GAPS.findIndex((g) => Math.hypot(g.x - rawX, g.y - rawY) <= 1.8);
    const gap = YUKARI_GAPS[this.aimGap];
    const snapped = gap ?? snapWalkable(grid, cx, cy, 1);
    this.targetX = snapped.x;
    this.targetY = snapped.y;
    // Lakes and roofs are allowed. They are just not comfortable.
    this.targetValid = Boolean(gap) || (snapped as { ok?: boolean }).ok === true;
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
    if (this.mode === "idle" || (this.mode === "catapult_fly" && this.report.style >= Flight.Dash && this.report.style !== Flight.Log)) {
      this.hudBar.style.display = "none";
      return;
    }
    this.hudBar.style.display = "block";
    if (this.mode === "catapult_aim") {
      const dist = Math.round(Math.hypot(this.targetX - this.catOriginX, this.targetY - this.catOriginY));
      const badge = this.aimGap >= 0
        ? `<span class="gap">straight into the gap</span>`
        : this.targetValid
          ? `<span class="ok">${dist} tiles, dry ground</span>`
          : this.cb.skid?.(this.targetX, this.targetY, 1, 0, 1)
            ? `<span class="ok">${dist} tiles, onto the ice. Stomach first</span>`
          : isBoatWater(this.tileData, this.targetX, this.targetY)
            ? `<span class="no">${dist} tiles, and wet</span>`
            : `<span class="no">${dist} tiles, onto a roof</span>`;
      this.hudBar.innerHTML =
        `<b>Kappa Catapult</b> · ${badge}<br>` +
        (HANDS ? "Tap where you would like to land." : `<span class="help">Aim with the pointer or WASD. <b>Click</b> or <b>Space</b> to let go. <b>Esc</b> to climb out.</span>`);
    } else if (this.mode === "catapult_fly") {
      const style = this.flyFlags & 15;
      this.hudBar.innerHTML =
        style === Flight.Log
          ? `<b>Timber.</b> Hold the rope. There is no rope.`
          : style === Flight.Geyser
          ? `<b>Caution. Caution. Caution.</b><br><span class="help">${HANDS ? "Arrows" : "WASD"} to steer. The hot spring is just next door.</span>`
          : style === Flight.Kick
            ? `<b>${this.kickCaption}</b>`
            : this.flyFlags & FROM_GAP
              ? `<b>Out the other side.</b> Hold on to your hat.`
              : `<b>Airborne.</b> Hold on to your hat.`;
    } else if (this.mode === "cablecar") {
      this.hudBar.innerHTML =
        `<b>${this.rideLine?.name ?? "Kappa Cable Car"}</b> → <span>${this.rideDestName}</span><br>` +
        `<span class="help">Enjoy the panoramic Gensokyo sky view! · Press <b>SPACE / ESC</b> to hop off early</span>`;
    } else if (this.mode === "gap_warp") {
      this.hudBar.innerHTML = this.gapDestName ? `<b>Stepping through Yukari's Boundary Gap</b> → ${this.gapDestName}...` : `<b>In.</b>`;
    } else if (this.mode === "boat") {
      const dockHint = this.boatCanDock
        ? `<span class="ok">Shore nearby${HANDS ? "" : ": press <b>E</b> to Dock!"}</span>`
        : `<span>Open water</span>`;
      this.hudBar.innerHTML =
        `<b>Misty Lake Lotus Skiff</b> · ${dockHint} ` +
        `<button id="boat-fish-btn" type="button" class="btn" style="margin-left:6px">Fish${HANDS ? "" : " (F)"}</button><br>` +
        `<span class="help">WASD or Click Lake to Row · <b>SPACE</b> Oar Dash · <b>F</b> Fish Lake · <b>E / ESC</b> Dock Ashore</span>`;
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
    this.tileData = tileData;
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
        this.aimDist = Math.min(this.reach, this.aimDist + dt * 18);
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
      const u = Math.min(1, (now - this.flyStartAt) / this.flyShape.durMs);
      if ((this.flyFlags & 15) === Flight.Geyser && u < 0.96) {
        const ix = (this.held("d", "arrowright") ? 1 : 0) - (this.held("a", "arrowleft") ? 1 : 0) + this.pad.x;
        const iy = (this.held("w", "arrowup") ? 1 : 0) - (this.held("s", "arrowdown") ? 1 : 0) + this.pad.y;
        const nx = this.flyToX + ix * dt * 6.5;
        const ny = this.flyToY + iy * dt * 6.5;
        if (Math.hypot(nx - this.flyFromX, ny - this.flyFromY) < 13) {
          this.flyToX = Math.max(grid.originX + 2, Math.min(grid.originX + grid.width - 3, nx));
          this.flyToY = Math.max(grid.originY + 2, Math.min(grid.originY + grid.height - 3, ny));
        }
      }
      this.flyCurX = this.flyFromX + (this.flyToX - this.flyFromX) * u;
      this.flyCurY = this.flyFromY + (this.flyToY - this.flyFromY) * u;
      this.flyCurZ = flightZ(this.flyShape, u);
      // A tree falls the way it falls
      this.flySpin = u * this.flyShape.spin * (this.report.style === Flight.Topple && this.flyToX < this.flyFromX ? -1 : 1);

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

      if (u >= 1) this.endLeg(now, grid);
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
        this.cb.onArrive(this.gapToX, this.gapToY, "gap", this.gapDestName ? `🌀 Emerged at ${this.gapDestName}!` : undefined);
      }
    } else if (this.mode === "boat") {
      let ax = 0;
      let ay = 0;
      if (this.keysHeld.has("a") || this.keysHeld.has("arrowleft")) ax -= 1;
      if (this.keysHeld.has("d") || this.keysHeld.has("arrowright")) ax += 1;
      if (this.keysHeld.has("w") || this.keysHeld.has("arrowup")) ay += 1;
      if (this.keysHeld.has("s") || this.keysHeld.has("arrowdown")) ay -= 1;
      if (this.pad.x !== 0 || this.pad.y !== 0) {
        this.boatSteerTarget = null;
        ax = this.pad.x;
        ay = this.pad.y;
      }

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

    // 1a. PASS 1: Draw the cable lines underneath every gondola!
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
        // One pale wire, clearer while you hang from it. The +14 control point sags 28 * u * (1 - u), like the cabins
        const mine = this.mode === "cablecar" && this.rideLine === CABLE_LINES[li];
        ctx.strokeStyle = mine ? "rgba(244, 238, 226, 0.9)" : "rgba(226, 226, 220, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py - CABLE_H);
        ctx.quadraticCurveTo(mx, my - CABLE_H + 14, b.px, b.py - CABLE_H);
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
      ctx.strokeStyle = this.aimGap >= 0 ? "rgba(147, 51, 234, 0.7)" : this.targetValid ? "rgba(22, 163, 74, 0.55)" : "rgba(220, 38, 38, 0.55)";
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
        ctx.fillStyle = this.aimGap >= 0
          ? (i % 2 === 0 ? "#c084fc" : "#f43f5e")
          : this.targetValid
          ? (i % 2 === 0 ? "#fde047" : "#2dd4bf")
          : "#f87171";
        ctx.beginPath();
        ctx.arc(ax, ay - az - 18, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pulsing Landing Target Reticle on the ground with crisp dark contrast ring!
      const pulse = 1 + 0.14 * Math.sin(t * 7);
      const retCol = this.aimGap >= 0 ? "#a855f7" : this.targetValid ? "#22c55e" : "#ef4444";
      ctx.fillStyle = this.aimGap >= 0 ? "rgba(168, 85, 247, 0.3)" : this.targetValid ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)";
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
      const tag = this.aimGap >= 0 ? "Into the gap" : `${Math.round(dist)} tiles`;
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
      const u = Math.min(1, (now - this.flyStartAt) / this.flyShape.durMs);
      const dst = tileToPx(this.flyToX, this.flyToY, grid);
      if (this.flyIntoGap < 0 && this.report.style < Flight.Dash) {
        ctx.strokeStyle = "rgba(254, 240, 138, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(dst.px, dst.py, 14 * (1 - u * 0.4), 8 * (1 - u * 0.4), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      const pt = tileToPx(this.flyCurX, this.flyCurY, grid);
      // On a pillar, the toy box draws the rider after the pillar
      if (this.report.style !== Flight.Log && this.report.style !== Flight.Fist) drawFlyer(ctx, sprites, playerSprite, pt.px, pt.py, this.flyCurZ, this.flySpin, Math.atan2(dst.py - pt.py, dst.px - pt.px), playerDir, now);
    }

    // Somebody waves from the last rift
    if (this.hand) {
      const age = (now - this.hand.at) / 1500;
      if (age >= 1) this.hand = null;
      else {
        const p = tileToPx(this.hand.x, this.hand.y, grid);
        const wave = Math.sin(now * 0.018) * 3;
        const rise = Math.min(1, age * 6, (1 - age) * 6) * 13;
        const x = Math.round(p.px - 4 + wave);
        const y = Math.round(p.py - GAP_Z - rise);
        ctx.fillStyle = "#7c5aa8";
        ctx.fillRect(Math.round(p.px - 3), y + 7, 6, Math.round(rise));
        ctx.fillStyle = "#3a2450";
        ctx.fillRect(x - 1, y - 1, 10, 9);
        ctx.fillStyle = "#fffafa";
        ctx.fillRect(x, y + 2, 8, 5);
        for (let i = 0; i < 4; i++) ctx.fillRect(x + i * 2, y - (i === 0 ? 0 : 2), 1, 4);
      }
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
