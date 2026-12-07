/**
 * Real Touhou University Grand Campus Loop Bus System (`bus.ts`).
 *
 * Operates TWO live, continuously running 16-bit vintage Japanese Gensokyo commuter buses
 * spaced 180° apart on a widened 3-tile-wide paved stone boulevard loop covering all 6 districts:
 *   - Bus 0: "Hakurei Express (はくれい号)" — crimson-and-cream retro bus with golden Yin-Yang crest
 *   - Bus 1: "Kappa Loop (かっぱ号)"       — Nitori's teal-and-brass retro steam-bus with puffing stack
 *
 * Features:
 *   - Smooth acceleration/deceleration at all 9 named campus stops (3.2s boarding dwell + amber flashers)
 *   - Board from any of the 9 Bus Stop Signs (live ETAs + target auto-exit stop + express boarding)
 *     OR wave down & hop straight onto a passing bus on the street!
 *   - Live passenger view: your 32x32 Touhou character visibly rides inside the panoramic bus window
 *   - Press SPACE while riding to ring the Japanese "Next Stop!" bus bell, or E/ESC to hop off anytime
 *   - Exposes live route polyline, stops & bus coordinates for the interactive Campus Minimap (M)!
 */
import type { TownGrid } from "../shared/grid";
import { Dir } from "../shared/protocol";
import type { ViewRect } from "./interiorart/types";
import { playSfx } from "./sfx";
import type { SpriteBank } from "./sprites";

const TS = 32;

export interface BusStop {
  id: string;
  name: string;
  shortName: string;
  /** Bus centerline stop coordinate on the 3-tile-wide stone avenue. */
  x: number;
  y: number;
  /** Bus stop sign prop placement on the adjacent sidewalk curb. */
  signX: number;
  signY: number;
  /** Safe walkable disembark tile right beside the stop sign. */
  dropX: number;
  dropY: number;
  /** Cumulative distance along the closed loop (computed at boot). */
  routeDist: number;
}

/** 12-corner closed clockwise Grand Campus Bus Boulevard centerline (216 tiles total perimeter). */
export const BUS_ROUTE_POINTS: ReadonlyArray<readonly [number, number]> = [
  [-27, -7], // SW: Hakurei Gate corner
  [-27, 16], // NW: Forest of Magic & Seven-Day Lab (via Scarlet Lake Bridge!)
  [0, 16],   // N:  Misty Lake Library & Scarlet Clock Tower -> Central Sandō
  [0, 5],    // C:  North of Vermilion Bridge -> Boundary Grand Promenade
  [22, 5],   // CE: Past Boundary Hall Plaza & Youkai Mountain Gap Station -> Kappa Bridge
  [22, 13],  // NE: Kappa Joint Workshop foothills
  [37, 13],  // NE: Bunbunmaru Tengu Press & Moriya Ridge
  [37, -3],  // E:  Across Eastern Tengu Valley Bridge into Bamboo Ridge
  [43, -3],  // E:  Bamboo East Ring NE corner
  [43, -14], // SE: Bamboo East Ring SE corner (passing east of Eientei!)
  [22, -14], // SE: Past Eientei Lunar Clinic & Bamboo Dorm -> Rabbit Stop
  [22, -7],  // SE: North from Rabbit Stop to South Village Boulevard
];

const RAW_STOPS: Array<Omit<BusStop, "routeDist">> = [
  { id: "bus_hakurei", name: "Hakurei Shrine Gate", shortName: "Hakurei", x: -25, y: -7, signX: -25, signY: -5, dropX: -25, dropY: -6 },
  { id: "bus_forest", name: "Forest of Magic · 7-Day Lab", shortName: "7-Day Lab", x: -27, y: 15, signX: -29, signY: 15, dropX: -28, dropY: 15 },
  { id: "bus_library", name: "Misty Lake Library", shortName: "Library", x: -16, y: 16, signX: -16, signY: 18, dropX: -16, dropY: 17 },
  { id: "bus_boundary", name: "Boundary Hall Plaza", shortName: "Boundary", x: 8, y: 5, signX: 10, signY: 7, dropX: 9, dropY: 6 },
  { id: "bus_kappa", name: "Kappa Workshop · Moriya", shortName: "Kappa Lab", x: 26, y: 13, signX: 26, signY: 15, dropX: 26, dropY: 14 },
  { id: "bus_tengu", name: "Bunbunmaru Tengu Press", shortName: "Tengu Press", x: 36, y: 13, signX: 35, signY: 15, dropX: 36, dropY: 14 },
  { id: "bus_eientei", name: "Eientei Lunar Clinic", shortName: "Eientei", x: 36, y: -14, signX: 36, signY: -12, dropX: 36, dropY: -13 },
  { id: "bus_rabbit", name: "Rabbit Stop · Bamboo Forest", shortName: "Rabbit Stop", x: 22, y: -14, signX: 20, signY: -14, dropX: 21, dropY: -14 },
  { id: "bus_village", name: "Human Village · Hieda & Mystia", shortName: "Village", x: 0, y: -7, signX: 2, signY: -5, dropX: 1, dropY: -6 },
];

interface RouteSeg {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  len: number;
  startDist: number;
  dir: Dir;
}

const SEGMENTS: RouteSeg[] = [];
let TOTAL_ROUTE_LEN = 0;
{
  const n = BUS_ROUTE_POINTS.length;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = BUS_ROUTE_POINTS[i]!;
    const [x1, y1] = BUS_ROUTE_POINTS[(i + 1) % n]!;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const dir: Dir = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? Dir.Right : Dir.Left) : dy >= 0 ? Dir.Up : Dir.Down;
    SEGMENTS.push({ x0, y0, x1, y1, len, startDist: TOTAL_ROUTE_LEN, dir });
    TOTAL_ROUTE_LEN += len;
  }
}

/** Project a point `(x, y)` onto the nearest point on the closed loop to get its route distance. */
function projectRouteDist(x: number, y: number): number {
  let bestDist = 0;
  let bestD2 = Infinity;
  for (const s of SEGMENTS) {
    const dx = s.x1 - s.x0;
    const dy = s.y1 - s.y0;
    const l2 = dx * dx + dy * dy;
    const t = l2 > 0 ? Math.max(0, Math.min(1, ((x - s.x0) * dx + (y - s.y0) * dy) / l2)) : 0;
    const px = s.x0 + dx * t;
    const py = s.y0 + dy * t;
    const d2 = (x - px) ** 2 + (y - py) ** 2;
    if (d2 < bestD2) {
      bestD2 = d2;
      bestDist = s.startDist + t * s.len;
    }
  }
  return bestDist;
}

export const BUS_STOPS: BusStop[] = RAW_STOPS.map((s) => ({
  ...s,
  routeDist: projectRouteDist(s.x, s.y),
})).sort((a, b) => a.routeDist - b.routeDist);

function sampleRoute(dist: number): { x: number; y: number; dir: Dir } {
  const d = ((dist % TOTAL_ROUTE_LEN) + TOTAL_ROUTE_LEN) % TOTAL_ROUTE_LEN;
  for (let i = SEGMENTS.length - 1; i >= 0; i--) {
    const s = SEGMENTS[i]!;
    if (d >= s.startDist) {
      const t = s.len > 0 ? Math.min(1, (d - s.startDist) / s.len) : 0;
      return {
        x: s.x0 + (s.x1 - s.x0) * t,
        y: s.y0 + (s.y1 - s.y0) * t,
        dir: s.dir,
      };
    }
  }
  const s0 = SEGMENTS[0]!;
  return { x: s0.x0, y: s0.y0, dir: s0.dir };
}

export interface LiveBus {
  index: number;
  name: string;
  code: string;
  livery: "hakurei" | "kappa";
  dist: number;
  x: number;
  y: number;
  dir: Dir;
  speed: number;
  wheelPhase: number;
  dwellLeft: number;
  atStopId: string | null;
  lastStopId: string | null;
}

export interface BusCallbacks {
  onArrive: (x: number, y: number, summary?: string) => void;
  onToast: (text: string) => void;
}

const CRUISE_SPEED = 6.8; // tiles/sec along the 3-tile-wide stone bus boulevard
const STOP_DWELL_SEC = 3.2;

function tileToPx(gx: number, gy: number, grid: TownGrid): { px: number; py: number } {
  const maxY = grid.originY + grid.height - 1;
  return {
    px: (gx + 0.5 - grid.originX) * TS,
    py: (maxY - gy + 0.5) * TS,
  };
}

/** Find closest walkable sidewalk tile near `(gx, gy)`. */
function snapWalkableSidewalk(grid: TownGrid, gx: number, gy: number): { x: number; y: number } {
  const rx = Math.round(gx);
  const ry = Math.round(gy);
  if (grid.isWalkable(rx, ry)) return { x: rx, y: ry };
  for (let r = 1; r <= 5; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        if (grid.isWalkable(rx + dx, ry + dy)) return { x: rx + dx, y: ry + dy };
      }
    }
  }
  return { x: rx, y: ry };
}

/** Render a crisp 16-bit vintage Japanese Gensokyo Campus Loop Bus in 4 directions! */
function drawBusSprite(
  ctx: CanvasRenderingContext2D,
  bus: LiveBus,
  px: number,
  py: number,
  now: number,
  isPlayerAboard: boolean,
  sprites: SpriteBank,
  playerSprite: string,
  stopBellActive: boolean,
): void {
  const t = now * 0.001;
  const isHakurei = bus.livery === "hakurei";
  const bodyMain = isHakurei ? "#b91c1c" : "#0f766e";
  const bodyHi = isHakurei ? "#dc2626" : "#14b8a6";
  const roofCol = isHakurei ? "#fef3c7" : "#d6d3d1";
  const stripeCol = isHakurei ? "#facc15" : "#fbbf24";
  const outline = "#1c1311";
  const stopped = bus.dwellLeft > 0;
  const flashOn = stopped && Math.floor(now / 260) % 2 === 0;
  const bounce = stopped ? 0 : Math.sin(bus.wheelPhase * 2) * 0.6;
  const wheelSpin = Math.floor(bus.wheelPhase) & 1;

  ctx.save();
  ctx.translate(Math.round(px), Math.round(py + bounce));

  const horiz = bus.dir === Dir.Left || bus.dir === Dir.Right;
  if (horiz) {
    const flip = bus.dir === Dir.Left ? -1 : 1;

    // Ground shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
    ctx.beginPath();
    ctx.ellipse(0, 12, 31, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.scale(flip, 1);

    // Warm forward headlight cone
    ctx.fillStyle = "rgba(254, 240, 138, 0.22)";
    ctx.beginPath();
    ctx.moveTo(29, 2);
    ctx.lineTo(62, -9);
    ctx.lineTo(62, 14);
    ctx.closePath();
    ctx.fill();

    // Kappa bus puffing copper steam chimney on rear roof!
    if (!isHakurei) {
      ctx.fillStyle = "#92400e";
      ctx.fillRect(-23, -24, 5, 8);
      ctx.fillStyle = "#fcd34d";
      ctx.fillRect(-24, -25, 7, 2);
      const puff = (t * 2.1 + bus.index) % 1;
      ctx.fillStyle = `rgba(241, 245, 249, ${(1 - puff) * 0.6})`;
      ctx.beginPath();
      ctx.arc(-21 - puff * 14, -27 - puff * 10, 2.5 + puff * 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Hakurei Express golden Yin-Yang roof sign & shrine lantern ornament!
      ctx.fillStyle = outline;
      ctx.fillRect(-10, -23, 20, 6);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(-9, -22, 18, 4);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(-2, -21, 4, 2);
    }

    // Main outer bus body silhouette (60x28 rounded Japanese vintage bus)
    ctx.fillStyle = outline;
    ctx.fillRect(-30, -17, 60, 27);
    // Cream curved roof upper deck
    ctx.fillStyle = roofCol;
    ctx.fillRect(-28, -16, 56, 7);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-26, -15, 52, 2);

    // Lower painted livery chassis + golden trim stripe
    ctx.fillStyle = bodyMain;
    ctx.fillRect(-29, -9, 58, 17);
    ctx.fillStyle = bodyHi;
    ctx.fillRect(-28, -8, 56, 5);
    ctx.fillStyle = stripeCol;
    ctx.fillRect(-29, 0, 58, 3);

    // 4 panoramic illuminated passenger windows
    const winXs = [-24, -12, 0, 13];
    for (let i = 0; i < winXs.length; i++) {
      const wx = winXs[i]!;
      const ww = i === 3 ? 12 : 10;
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(wx, -11, ww, 10);
      ctx.fillStyle = isPlayerAboard && i === 3 ? "#fef08a" : "#bae6fd";
      ctx.fillRect(wx + 1, -10, ww - 2, 8);
      // Cute ambient student silhouette in middle windows
      if (i === 1) {
        ctx.fillStyle = "#475569";
        ctx.fillRect(wx + 3, -6, 4, 4);
      }
      // Subtle glass shine
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillRect(wx + 2, -9, 2, 3);
    }

    // Draw riding player character right inside the front panoramic window!
    if (isPlayerAboard) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(13, -12, 13, 12);
      ctx.clip();
      ctx.scale(flip, 1); // keep character un-flipped inside window
      sprites.drawCharacter(ctx, playerSprite, flip * 19, 3, bus.dir, false, 0, 0, 0, true, false);
      ctx.restore();
    }

    // Folding boarding door step when stopped at a station!
    if (stopped) {
      ctx.fillStyle = "#fde047";
      ctx.fillRect(3, 8, 9, 4);
      ctx.fillStyle = "#78350f";
      ctx.fillRect(4, 9, 7, 2);
    }

    // Front brass bumper, glowing round headlamp & ruby tail lamp
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(28, 4, 4, 4);
    ctx.fillRect(-31, 4, 3, 4);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(28, -2, 3, 4);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-30, -1, 2, 4);

    // Blinking amber boarding hazard lamps (or green "NEXT STOP" bell indicator!)
    if (flashOn) {
      ctx.fillStyle = "#fb923c";
      ctx.fillRect(27, -14, 4, 4);
      ctx.fillRect(-30, -14, 4, 4);
    }
    if (isPlayerAboard && stopBellActive) {
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(14, -21, 8, 4);
    }

    // Twin spoked rubber wheels
    for (const wx of [-18, 17]) {
      ctx.fillStyle = "#09090b";
      ctx.fillRect(wx - 5, 6, 10, 9);
      ctx.fillRect(wx - 4, 5, 8, 11);
      ctx.fillStyle = "#27272a";
      ctx.fillRect(wx - 4, 6, 8, 9);
      ctx.fillStyle = "#fcd34d";
      ctx.fillRect(wx - 2, 8, 4, 5);
      ctx.fillStyle = wheelSpin === 0 ? "#fef9c3" : "#b45309";
      ctx.fillRect(wx - 1, 9, 2, 3);
    }

    ctx.restore();
  } else {
    // Vertical (North / South) front or rear bus view!
    const facingSouth = bus.dir === Dir.Down;

    // Ground shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.34)";
    ctx.beginPath();
    ctx.ellipse(0, 14, 19, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Headlight beam pointing north or south
    ctx.fillStyle = "rgba(254, 240, 138, 0.22)";
    if (facingSouth) {
      ctx.beginPath();
      ctx.moveTo(-12, 11); ctx.lineTo(12, 11); ctx.lineTo(22, 38); ctx.lineTo(-22, 38);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(-10, -24); ctx.lineTo(10, -24); ctx.lineTo(18, -46); ctx.lineTo(-18, -46);
      ctx.closePath();
      ctx.fill();
    }

    // Outer bus hull (34x40 vertical)
    ctx.fillStyle = outline;
    ctx.fillRect(-17, -24, 34, 38);
    // Roof top surface (visible in 3/4 view!)
    ctx.fillStyle = roofCol;
    ctx.fillRect(-15, -22, 30, 18);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-13, -20, 26, 4);
    // Roof Yin-Yang badge or Kappa chimney
    if (isHakurei) {
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(-4, -16, 8, 6);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(-2, -15, 4, 4);
    } else {
      ctx.fillStyle = "#92400e";
      ctx.fillRect(6, -21, 5, 6);
      const puff = (t * 2.1 + bus.index) % 1;
      ctx.fillStyle = `rgba(241, 245, 249, ${(1 - puff) * 0.6})`;
      ctx.beginPath();
      ctx.arc(8, -24 - puff * 10, 2.5 + puff * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front or rear face
    ctx.fillStyle = bodyMain;
    ctx.fillRect(-16, -4, 32, 16);
    ctx.fillStyle = stripeCol;
    ctx.fillRect(-16, 3, 32, 3);

    // Wide windshield / rear window
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(-13, -6, 26, 9);
    ctx.fillStyle = isPlayerAboard ? "#fef08a" : "#bae6fd";
    ctx.fillRect(-12, -5, 24, 7);

    if (isPlayerAboard) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-12, -7, 24, 10);
      ctx.clip();
      sprites.drawCharacter(ctx, playerSprite, 0, 8, bus.dir, false, 0, 0, 0, true, false);
      ctx.restore();
    }

    // Dual headlights (south) or ruby tail lamps (north)
    const lampCol = facingSouth ? "#fef08a" : "#ef4444";
    ctx.fillStyle = lampCol;
    ctx.fillRect(-14, 6, 4, 4);
    ctx.fillRect(10, 6, 4, 4);
    // Center emblem
    ctx.fillStyle = "#facc15";
    ctx.fillRect(-3, 6, 6, 4);
    // Bumper
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(-15, 11, 30, 3);
    // Side tires peeking out
    ctx.fillStyle = "#09090b";
    ctx.fillRect(-19, 3, 3, 9);
    ctx.fillRect(16, 3, 3, 9);

    if (flashOn) {
      ctx.fillStyle = "#fb923c";
      ctx.fillRect(-16, -8, 4, 4);
      ctx.fillRect(12, -8, 4, 4);
    }
  }

  // Subtle crisp bus badge above the roof when player is aboard or bus is stopped
  if (isPlayerAboard || stopped) {
    const tag = isPlayerAboard ? `🚌 ${bus.code} (ABOARD)` : `🚌 ${bus.code} · BOARDING`;
    ctx.font = "bold 8px system-ui, sans-serif";
    const tw = ctx.measureText(tag).width + 8;
    ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
    ctx.fillRect(Math.round(-tw / 2), -36, Math.round(tw), 12);
    ctx.fillStyle = isPlayerAboard ? "#fef08a" : "#86efac";
    ctx.textAlign = "center";
    ctx.fillText(tag, 0, -27);
    ctx.textAlign = "start";
  }

  ctx.restore();
}

export class CampusBusSystem {
  readonly buses: LiveBus[];
  ridingBusIdx = -1;
  targetStopId: string | null = null;
  stopBellPressed = false;
  private hudBar: HTMLDivElement;

  constructor(private cb: BusCallbacks) {
    const p0 = sampleRoute(0);
    const p1 = sampleRoute(TOTAL_ROUTE_LEN * 0.5);
    this.buses = [
      {
        index: 0,
        name: "Hakurei Express (はくれい号)",
        code: "Hakurei #1",
        livery: "hakurei",
        dist: 0,
        x: p0.x,
        y: p0.y,
        dir: p0.dir,
        speed: CRUISE_SPEED,
        wheelPhase: 0,
        dwellLeft: 0,
        atStopId: null,
        lastStopId: null,
      },
      {
        index: 1,
        name: "Kappa Loop (かっぱ号)",
        code: "Kappa #2",
        livery: "kappa",
        dist: TOTAL_ROUTE_LEN * 0.5,
        x: p1.x,
        y: p1.y,
        dir: p1.dir,
        speed: CRUISE_SPEED,
        wheelPhase: 0,
        dwellLeft: 0,
        atStopId: null,
        lastStopId: null,
      },
    ];

    this.hudBar = document.createElement("div");
    this.hudBar.id = "bus-hud";
    this.hudBar.style.cssText =
      "position:fixed;left:50%;bottom:66px;transform:translateX(-50%);z-index:26;display:none;" +
      "background:rgba(15,23,42,0.93);color:#fef9c3;border:2px solid #dc2626;border-radius:12px;" +
      "padding:8px 16px;font:600 13px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.45);" +
      "text-align:center;pointer-events:auto;backdrop-filter:blur(6px);max-width:92vw;";
    if (typeof document !== "undefined") {
      document.body.appendChild(this.hudBar);
    }
  }

  isRiding(): boolean {
    return this.ridingBusIdx >= 0;
  }

  getCameraTarget(): { x: number; y: number } | null {
    if (this.ridingBusIdx < 0) return null;
    const b = this.buses[this.ridingBusIdx]!;
    return { x: b.x, y: b.y };
  }

  /** Find a passing bus close enough to wave down and board right from the street! */
  findNearbyBus(px: number, py: number, maxRange = 3.2): LiveBus | null {
    let best: LiveBus | null = null;
    let bestD = maxRange;
    for (const b of this.buses) {
      const d = Math.hypot(b.x - px, b.y - py);
      if (d <= bestD) {
        bestD = d;
        best = b;
      }
    }
    return best;
  }

  /** Match the BusStop closest to a world bus-stop sign entity. */
  findStopNear(x: number, y: number): BusStop {
    let best = BUS_STOPS[0]!;
    let bestD = Infinity;
    for (const s of BUS_STOPS) {
      const d = Math.hypot(s.signX - x, s.signY - y);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }

  /** Next stop ahead of `bus` along the clockwise loop + estimated seconds until arrival. */
  getNextStop(bus: LiveBus): { stop: BusStop; etaSec: number } {
    const cur = ((bus.dist % TOTAL_ROUTE_LEN) + TOTAL_ROUTE_LEN) % TOTAL_ROUTE_LEN;
    let bestStop = BUS_STOPS[0]!;
    let bestAhead = TOTAL_ROUTE_LEN;
    for (const s of BUS_STOPS) {
      let ahead = s.routeDist - cur;
      if (ahead <= 0.4) ahead += TOTAL_ROUTE_LEN;
      if (ahead < bestAhead) {
        bestAhead = ahead;
        bestStop = s;
      }
    }
    return { stop: bestStop, etaSec: Math.max(1, Math.round(bestAhead / CRUISE_SPEED + bus.dwellLeft)) };
  }

  /** Estimated seconds until `bus` reaches `targetStop`. */
  getEtaToStop(bus: LiveBus, targetStop: BusStop): number {
    if (bus.atStopId === targetStop.id) return 0;
    const cur = ((bus.dist % TOTAL_ROUTE_LEN) + TOTAL_ROUTE_LEN) % TOTAL_ROUTE_LEN;
    let ahead = targetStop.routeDist - cur;
    if (ahead < 0) ahead += TOTAL_ROUTE_LEN;
    return Math.max(1, Math.round(ahead / CRUISE_SPEED + bus.dwellLeft));
  }

  /** Board a specific bus (optionally teleporting the bus directly to `atStop` for instant express boarding!). */
  boardBus(busIdx: number, targetStopId: string | null = null, snapToStop?: BusStop): void {
    const bus = this.buses[busIdx];
    if (!bus) return;
    if (snapToStop) {
      bus.dist = snapToStop.routeDist;
      const pos = sampleRoute(bus.dist);
      bus.x = pos.x;
      bus.y = pos.y;
      bus.dir = pos.dir;
      bus.dwellLeft = 0.7;
      bus.atStopId = snapToStop.id;
      bus.lastStopId = snapToStop.id;
    }
    this.ridingBusIdx = busIdx;
    this.targetStopId = targetStopId;
    this.stopBellPressed = false;
    playSfx("cablecar");
    this.updateHud();
  }

  /** Hop off the bus cleanly onto the curb/sidewalk! */
  disembark(grid: TownGrid, atStop?: BusStop): void {
    if (this.ridingBusIdx < 0) return;
    const bus = this.buses[this.ridingBusIdx]!;
    this.ridingBusIdx = -1;
    this.targetStopId = null;
    this.stopBellPressed = false;
    this.hudBar.style.display = "none";
    const dest = atStop
      ? { x: atStop.dropX, y: atStop.dropY }
      : snapWalkableSidewalk(grid, bus.x, bus.y);
    playSfx("cablecar");
    const msg = atStop
      ? `🚌 Arrived at ${atStop.name}!`
      : `🚌 Hopped off ${bus.code}!`;
    this.cb.onArrive(dest.x, dest.y, msg);
  }

  onKeyDown(key: string, grid: TownGrid): boolean {
    if (this.ridingBusIdx < 0) return false;
    const k = key.toLowerCase();
    if (k === " ") {
      // Ring Japanese "Next Stop!" stop-request bell!
      if (!this.stopBellPressed) {
        this.stopBellPressed = true;
        const bus = this.buses[this.ridingBusIdx]!;
        const next = this.getNextStop(bus);
        this.targetStopId = next.stop.id;
        playSfx("cablecar");
        this.cb.onToast(`🔔 Ding-Dong! Stopping at ${next.stop.name}!`);
        this.updateHud();
      }
      return true;
    }
    if (k === "e" || k === "escape" || k === "r") {
      this.disembark(grid);
      return true;
    }
    return true;
  }

  private updateHud(): void {
    if (this.ridingBusIdx < 0) {
      this.hudBar.style.display = "none";
      return;
    }
    const bus = this.buses[this.ridingBusIdx]!;
    const next = this.getNextStop(bus);
    const destStop = this.targetStopId ? BUS_STOPS.find((s) => s.id === this.targetStopId) : null;
    const status = bus.atStopId
      ? `<span style="color:#4ade80">● Stopped at ${BUS_STOPS.find((s) => s.id === bus.atStopId)?.name ?? "Station"}</span>`
      : `Next: <span style="color:#7dd3fc">${next.stop.name} (${next.etaSec}s)</span>`;
    const autoNote = destStop ? ` · <span style="color:#fde047">🔔 Auto-Exit: ${destStop.shortName}</span>` : "";
    this.hudBar.style.borderColor = bus.livery === "hakurei" ? "#dc2626" : "#14b8a6";
    this.hudBar.style.display = "block";
    this.hudBar.innerHTML =
      `🚌 <b>${bus.name}</b> · ${status}${autoNote}<br>` +
      `<span style="color:#cbd5e1;font-weight:500"><b>SPACE</b> Ring Next-Stop Bell · <b>E / ESC</b> Hop Off Anywhere</span>`;
  }

  tick(dt: number, grid: TownGrid): void {
    let hudDirty = false;
    for (let i = 0; i < this.buses.length; i++) {
      const bus = this.buses[i]!;
      const isPlayerHere = this.ridingBusIdx === i;

      if (bus.dwellLeft > 0) {
        bus.dwellLeft = Math.max(0, bus.dwellLeft - dt);
        bus.speed = 0;
        if (bus.dwellLeft <= 0) {
          bus.atStopId = null;
          if (isPlayerHere) hudDirty = true;
        }
        continue;
      }

      // Check upcoming stop for smooth approach deceleration & stop dwell
      const cur = ((bus.dist % TOTAL_ROUTE_LEN) + TOTAL_ROUTE_LEN) % TOTAL_ROUTE_LEN;
      let nearestAhead = Infinity;
      let hitStop: BusStop | null = null;
      for (const s of BUS_STOPS) {
        if (s.id === bus.lastStopId) continue;
        let ahead = s.routeDist - cur;
        if (ahead < -TOTAL_ROUTE_LEN * 0.5) ahead += TOTAL_ROUTE_LEN;
        if (ahead >= 0 && ahead < nearestAhead) {
          nearestAhead = ahead;
          hitStop = s;
        }
      }

      const targetSpd = nearestAhead < 2.6 ? Math.max(2.2, CRUISE_SPEED * (nearestAhead / 2.6)) : CRUISE_SPEED;
      bus.speed += (targetSpd - bus.speed) * Math.min(1, dt * 6);
      const step = bus.speed * dt;

      if (hitStop && nearestAhead <= step + 0.12) {
        bus.dist = hitStop.routeDist;
        bus.dwellLeft = STOP_DWELL_SEC;
        bus.atStopId = hitStop.id;
        bus.lastStopId = hitStop.id;
        bus.speed = 0;
        const pos = sampleRoute(bus.dist);
        bus.x = pos.x;
        bus.y = pos.y;
        bus.dir = pos.dir;
        if (isPlayerHere) {
          if (this.targetStopId === hitStop.id || this.stopBellPressed) {
            this.disembark(grid, hitStop);
          } else {
            playSfx("cablecar");
            hudDirty = true;
          }
        }
      } else {
        bus.dist = (bus.dist + step) % TOTAL_ROUTE_LEN;
        bus.wheelPhase += step * 2.2;
        const pos = sampleRoute(bus.dist);
        bus.x = pos.x;
        bus.y = pos.y;
        bus.dir = pos.dir;
        // Clear `lastStopId` once 2 tiles past it so full loop stops work again
        if (bus.lastStopId) {
          const prev = BUS_STOPS.find((s) => s.id === bus.lastStopId);
          if (prev) {
            const dPrev = Math.abs(bus.dist - prev.routeDist);
            if (dPrev > 2.5 && dPrev < TOTAL_ROUTE_LEN - 2.5) bus.lastStopId = null;
          }
        }
      }
    }

    if (hudDirty || (this.ridingBusIdx >= 0 && Math.floor(performance.now() / 500) !== Math.floor((performance.now() - dt * 1000) / 500))) {
      this.updateHud();
    }
  }

  drawBuses(
    ctx: CanvasRenderingContext2D,
    now: number,
    view: ViewRect,
    grid: TownGrid,
    sprites: SpriteBank,
    playerSprite: string,
  ): void {
    // Draw in Y order so southern bus renders cleanly in front if ever close
    const sorted = [...this.buses].sort((a, b) => b.y - a.y);
    for (const bus of sorted) {
      const pt = tileToPx(bus.x, bus.y, grid);
      if (pt.px + 80 < view.minX || pt.px - 80 > view.maxX || pt.py + 80 < view.minY || pt.py - 80 > view.maxY) {
        continue;
      }
      drawBusSprite(
        ctx,
        bus,
        pt.px,
        pt.py,
        now,
        this.ridingBusIdx === bus.index,
        sprites,
        playerSprite,
        this.stopBellPressed,
      );
    }
  }
}
