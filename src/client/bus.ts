/**
 * Real Touhou University Grand Campus Loop Bus System (`bus.ts`).
 *
 * Operates TWO live, continuously running 16-bit vintage Japanese Gensokyo commuter buses
 * spaced 180° apart on a widened 3-tile-wide paved stone boulevard loop covering all 6 districts:
 *   - Bus 0: "Hakurei Express (はくれい号)" — crimson-and-cream retro bus with golden Yin-Yang crest
 *   - Bus 1: "Kappa Loop (かっぱ号)"       — Nitori's teal-and-brass retro steam-bus with puffing stack
 *
 * Synchronized to the exact shared deterministic timetable in `src/shared/bus_schedule.ts` so
 * autonomous Touhou NPC commuters (walking to stops, queuing, boarding, riding inside panoramic
 * windows, chatting, and disembarking at campus POIs) match the buses to the exact pixel on both
 * Solo Mode and Multiplayer!
 */
import {
  BUS_ROUTE_POINTS,
  BUS_STOPS,
  BusStop,
  findBusStopById,
  getBusEtaToStop,
  sampleBusAt,
} from "../shared/bus_schedule";
import type { TownGrid } from "../shared/grid";
import { Dir } from "../shared/protocol";
import type { ViewRect } from "./interiorart/types";
import { playSfx } from "./sfx";
import type { SpriteBank } from "./sprites";

export { BUS_ROUTE_POINTS, BUS_STOPS };
export type { BusStop };

const TS = 32;

export interface BusPassenger {
  busIdx: number;
  seatIdx: number;
  name: string;
  sprite: string;
  chat: string;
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
  nextStopId: string;
  etaToNextSec: number;
}

export interface BusCallbacks {
  onArrive: (x: number, y: number, summary?: string) => void;
  onToast: (text: string) => void;
}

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

/** Draw a crisp onboard speech bubble floating cleanly above the moving bus roof! */
function drawOnboardBubble(ctx: CanvasRenderingContext2D, speaker: string, text: string, yTop: number): void {
  const label = `${speaker}: ${text}`;
  const trimmed = label.length > 46 ? `${label.slice(0, 45)}…` : label;
  ctx.save();
  ctx.font = "600 8px system-ui, sans-serif";
  const tw = Math.ceil(ctx.measureText(trimmed).width);
  const bw = tw + 10;
  const bh = 14;
  const bx = Math.round(-bw / 2);
  const by = Math.round(yTop - bh);

  ctx.fillStyle = "rgba(255, 251, 235, 0.96)";
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 4);
  ctx.fill();
  ctx.stroke();

  // Pointer tail toward the bus window
  ctx.beginPath();
  ctx.moveTo(-3, by + bh);
  ctx.lineTo(3, by + bh);
  ctx.lineTo(0, by + bh + 3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#1c1917";
  ctx.textAlign = "center";
  ctx.fillText(trimmed, 0, by + 10);
  ctx.textAlign = "start";
  ctx.restore();
}

/** Render a crisp 16-bit vintage Japanese Gensokyo Campus Loop Bus with real Touhou passengers inside! */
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
  riders: ReadonlyArray<BusPassenger>,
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

  // Map NPC riders by window seat index (0, 1, 2)
  const seatRiders: Array<BusPassenger | null> = [null, null, null];
  for (let i = 0; i < riders.length; i++) {
    const r = riders[i]!;
    const s = Math.max(0, Math.min(2, r.seatIdx));
    if (!seatRiders[s]) {
      seatRiders[s] = r;
    } else {
      const empty = seatRiders.indexOf(null);
      if (empty >= 0) seatRiders[empty] = r;
    }
  }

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

    // Kappa bus puffing copper steam chimney on rear roof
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
      // Hakurei Express golden Yin-Yang roof sign
      ctx.fillStyle = outline;
      ctx.fillRect(-10, -23, 20, 6);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(-9, -22, 18, 4);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(-2, -21, 4, 2);
    }

    // Main outer bus body silhouette (60x27 rounded Japanese vintage bus)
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

    // 4 panoramic illuminated passenger windows:
    //   Windows 0, 1, 2 -> Real Touhou NPC commuters!
    //   Window 3 (front) -> Riding player character!
    const winXs = [-24, -12, 0, 13];
    for (let i = 0; i < winXs.length; i++) {
      const wx = winXs[i]!;
      const ww = i === 3 ? 12 : 10;
      const occupant = i < 3 ? seatRiders[i] : null;
      const lit = (i === 3 && isPlayerAboard) || Boolean(occupant);

      ctx.fillStyle = "#1e293b";
      ctx.fillRect(wx, -11, ww, 10);
      ctx.fillStyle = i === 3 && isPlayerAboard ? "#fef08a" : lit ? "#fde68a" : "#bae6fd";
      ctx.fillRect(wx + 1, -10, ww - 2, 8);

      // Render real Touhou character sprite cleanly inside each occupied panoramic window!
      if (occupant) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(wx + 1, -11, ww - 2, 10);
        ctx.clip();
        ctx.scale(flip, 1); // keep character sprite un-mirrored inside window
        sprites.drawCharacter(ctx, occupant.sprite, flip * (wx + ww * 0.5), 3, bus.dir, false, 0, 0, 0, true, false);
        ctx.restore();
      } else if (i === 3 && isPlayerAboard) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(13, -12, 12, 11);
        ctx.clip();
        ctx.scale(flip, 1);
        sprites.drawCharacter(ctx, playerSprite, flip * 19, 3, bus.dir, false, 0, 0, 0, true, false);
        ctx.restore();
      }

      // Subtle glass reflection shine over window corner
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.fillRect(wx + 2, -9, 2, 3);
    }

    // Folding boarding door step when stopped at a station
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

    // Blinking amber boarding hazard lamps (or green "NEXT STOP" bell indicator)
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
    // Vertical (North / South) front or rear bus view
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

    // Outer bus hull (34x38 vertical)
    ctx.fillStyle = outline;
    ctx.fillRect(-17, -24, 34, 38);
    // Roof top surface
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

    // Wide panoramic windshield / rear window showing player + NPC riders side-by-side!
    const anyRider = isPlayerAboard || riders.length > 0;
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(-13, -6, 26, 9);
    ctx.fillStyle = isPlayerAboard ? "#fef08a" : anyRider ? "#fde68a" : "#bae6fd";
    ctx.fillRect(-12, -5, 24, 7);

    if (anyRider) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-12, -7, 24, 10);
      ctx.clip();
      // Draw up to 2 NPCs on left/right window slots and player in center (or 3 NPCs across)
      const npcSlots = isPlayerAboard ? [-7, 7] : [-7, 0, 7];
      for (let i = 0; i < riders.length && i < npcSlots.length; i++) {
        sprites.drawCharacter(ctx, riders[i]!.sprite, npcSlots[i]!, 8, bus.dir, false, 0, 0, 0, true, false);
      }
      if (isPlayerAboard) {
        sprites.drawCharacter(ctx, playerSprite, 0, 8, bus.dir, false, 0, 0, 0, true, false);
      }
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

  // Crisp roof badge when player is aboard, bus is boarding, or NPC commuters are riding inside!
  const totalRiders = riders.length + (isPlayerAboard ? 1 : 0);
  if (isPlayerAboard || stopped || riders.length > 0) {
    const tag = isPlayerAboard
      ? `🚌 ${bus.code} (ABOARD · ${totalRiders})`
      : stopped
        ? `🚌 ${bus.code} · BOARDING (${totalRiders})`
        : `🚌 ${bus.code} · ${riders.length} ${riders.length === 1 ? "RIDER" : "RIDERS"}`;
    ctx.font = "bold 8px system-ui, sans-serif";
    const tw = ctx.measureText(tag).width + 8;
    ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
    ctx.fillRect(Math.round(-tw / 2), -36, Math.round(tw), 12);
    ctx.fillStyle = isPlayerAboard ? "#fef08a" : stopped ? "#86efac" : "#e0f2fe";
    ctx.textAlign = "center";
    ctx.fillText(tag, 0, -27);
    ctx.textAlign = "start";
  }

  // Float active onboard NPC speech bubble cleanly above the roof badge!
  for (let i = 0; i < riders.length; i++) {
    const r = riders[i]!;
    if (r.chat) {
      drawOnboardBubble(ctx, r.name.split(" ")[0] ?? r.name, r.chat, -40);
      break;
    }
  }

  ctx.restore();
}

export class CampusBusSystem {
  readonly buses: LiveBus[];
  ridingBusIdx = -1;
  targetStopId: string | null = null;
  stopBellPressed = false;
  private lastClockSec = 0;
  private prevStopId: [string | null, string | null] = [null, null];
  private fellowNames: string[] = [];
  private hudBar: HTMLDivElement;

  constructor(private cb: BusCallbacks) {
    const p0 = sampleBusAt(0, 0);
    const p1 = sampleBusAt(0, 1);
    this.buses = [
      {
        index: 0,
        name: "Hakurei Express (はくれい号)",
        code: "Hakurei #1",
        livery: "hakurei",
        dist: p0.dist,
        x: p0.x,
        y: p0.y,
        dir: p0.dir,
        speed: p0.speed,
        wheelPhase: p0.wheelPhase,
        dwellLeft: p0.dwellLeft,
        atStopId: p0.atStopId,
        nextStopId: p0.nextStopId,
        etaToNextSec: p0.etaToNextSec,
      },
      {
        index: 1,
        name: "Kappa Loop (かっぱ号)",
        code: "Kappa #2",
        livery: "kappa",
        dist: p1.dist,
        x: p1.x,
        y: p1.y,
        dir: p1.dir,
        speed: p1.speed,
        wheelPhase: p1.wheelPhase,
        dwellLeft: p1.dwellLeft,
        atStopId: p1.atStopId,
        nextStopId: p1.nextStopId,
        etaToNextSec: p1.etaToNextSec,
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

  /** Find a passing bus close enough to wave down and board right from the street. */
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
    const stop = findBusStopById(bus.nextStopId) ?? BUS_STOPS[0]!;
    return { stop, etaSec: bus.etaToNextSec };
  }

  /** Exact timetable seconds until `bus` reaches `targetStop` (`0` if currently boarding there). */
  getEtaToStop(bus: LiveBus, targetStop: BusStop): number {
    return getBusEtaToStop(this.lastClockSec, bus.index, targetStop.id);
  }

  /** Hop onto a live scheduled bus (preserves 100% synchronization with NPC commuters!). */
  boardBus(busIdx: number, targetStopId: string | null = null): void {
    const bus = this.buses[busIdx];
    if (!bus) return;
    this.ridingBusIdx = busIdx;
    this.targetStopId = targetStopId;
    this.stopBellPressed = false;
    playSfx("cablecar");
    this.updateHud();
  }

  /** Hop off the bus cleanly onto the curb/sidewalk. */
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
    const destStop = this.targetStopId ? findBusStopById(this.targetStopId) : null;
    const status = bus.atStopId
      ? `<span style="color:#4ade80">● Stopped at ${findBusStopById(bus.atStopId)?.name ?? "Station"}</span>`
      : `Next: <span style="color:#7dd3fc">${next.stop.name} (${next.etaSec}s)</span>`;
    const autoNote = destStop ? ` · <span style="color:#fde047">🔔 Auto-Exit: ${destStop.shortName}</span>` : "";
    const ridersNote =
      this.fellowNames.length > 0
        ? ` · <span style="color:#f9a8d4">👥 With: ${this.fellowNames.join(", ")}</span>`
        : "";
    this.hudBar.style.borderColor = bus.livery === "hakurei" ? "#dc2626" : "#14b8a6";
    this.hudBar.style.display = "block";
    this.hudBar.innerHTML =
      `🚌 <b>${bus.name}</b> · ${status}${autoNote}${ridersNote}<br>` +
      `<span style="color:#cbd5e1;font-weight:500"><b>SPACE</b> Ring Next-Stop Bell · <b>E / ESC</b> Hop Off Anywhere</span>`;
  }

  tick(dt: number, grid: TownGrid, clockSec: number): void {
    this.lastClockSec = clockSec;
    let hudDirty = false;

    for (let i = 0; i < this.buses.length; i++) {
      const bus = this.buses[i]!;
      const pose = sampleBusAt(clockSec, i);
      const prevAt = this.prevStopId[i];

      bus.dist = pose.dist;
      bus.x = pose.x;
      bus.y = pose.y;
      bus.dir = pose.dir;
      bus.speed = pose.speed;
      bus.wheelPhase = pose.wheelPhase;
      bus.dwellLeft = pose.dwellLeft;
      bus.atStopId = pose.atStopId;
      bus.nextStopId = pose.nextStopId;
      bus.etaToNextSec = pose.etaToNextSec;

      // Trigger arrival chime / auto-exit on the exact transition into a stop
      if (pose.atStopId && pose.atStopId !== prevAt) {
        if (this.ridingBusIdx === i) {
          const hitStop = findBusStopById(pose.atStopId);
          if (hitStop && (this.targetStopId === hitStop.id || this.stopBellPressed)) {
            this.disembark(grid, hitStop);
          } else {
            playSfx("cablecar");
            hudDirty = true;
          }
        }
      } else if (!pose.atStopId && prevAt && this.ridingBusIdx === i) {
        hudDirty = true;
      }

      this.prevStopId[i] = pose.atStopId;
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
    passengers?: ReadonlyArray<BusPassenger>,
  ): void {
    // Track fellow passengers riding on the player's bus for the live HUD!
    if (this.ridingBusIdx >= 0 && passengers) {
      const names: string[] = [];
      for (let i = 0; i < passengers.length; i++) {
        const p = passengers[i]!;
        if (p.busIdx === this.ridingBusIdx) {
          names.push(p.name.split(" ")[0] ?? p.name);
        }
      }
      this.fellowNames = names;
    } else if (this.fellowNames.length > 0) {
      this.fellowNames = [];
    }

    // Draw in Y order so southern bus renders cleanly in front if ever close
    const sorted = [...this.buses].sort((a, b) => b.y - a.y);
    for (const bus of sorted) {
      const pt = tileToPx(bus.x, bus.y, grid);
      if (pt.px + 96 < view.minX || pt.px - 96 > view.maxX || pt.py + 96 < view.minY || pt.py - 96 > view.maxY) {
        continue;
      }
      const riders: BusPassenger[] = [];
      if (passengers) {
        for (let i = 0; i < passengers.length; i++) {
          const p = passengers[i]!;
          if (p.busIdx === bus.index) riders.push(p);
        }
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
        riders,
      );
    }
  }
}
