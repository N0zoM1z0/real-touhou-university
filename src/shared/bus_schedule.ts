/**
 * Shared deterministic Grand Campus Loop Bus timetable & route kinematics (`bus_schedule.ts`).
 *
 * Used identically by:
 *  - `NpcSystem` (`src/shared/npc.ts`) for multi-modal NPC transit planning, stop queuing,
 *    boarding, riding, and disembarking on both multiplayer servers and solo loopback rooms.
 *  - `CampusBusSystem` (`src/client/bus.ts`) for 60fps vintage bus rendering, passenger
 *    windows, stop ETAs, and minimap route overlays.
 *
 * Because every leg's C1 ease-in/ease-out velocity integral and stop dwell are pure periodic
 * functions of `clockSec`, Bus #1 (Hakurei) and Bus #2 (Kappa) stay strictly 180° apart with
 * zero bunching and sub-millisecond server/client synchronization using the existing `serverMs`
 * snapshot clock (zero extra network packets!).
 */
import { Dir } from "./protocol";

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
  /** Safe walkable disembark & waiting curb tile right beside the stop sign. */
  dropX: number;
  dropY: number;
  /** Cumulative distance along the closed loop (tiles). */
  routeDist: number;
  /** Arrival time within one full lap `[0, LAP_PERIOD_SEC)` (seconds). */
  lapArrivalSec: number;
}

export interface BusPose {
  index: number;
  dist: number;
  x: number;
  y: number;
  dir: Dir;
  speed: number;
  wheelPhase: number;
  /** Seconds remaining in current stop dwell (`0` when cruising). */
  dwellLeft: number;
  /** Seconds elapsed since arriving at current stop (`0` when cruising). */
  dwellElapsed: number;
  atStopId: string | null;
  nextStopId: string;
  etaToNextSec: number;
}

export const BUS_COUNT = 2;
export const MAX_BUS_NPC_SEATS = 3; // 3 panoramic passenger windows for NPCs (+ front window for the player!)
export const BUS_CRUISE_SPEED = 6.8; // tiles/sec along the 3-tile-wide stone boulevard
export const BUS_STOP_DWELL_SEC = 3.6; // crisp boarding dwell at each of the 9 campus stops

/** 12-corner closed clockwise Grand Campus Bus Boulevard centerline (216 tiles total perimeter). */
export const BUS_ROUTE_POINTS: ReadonlyArray<readonly [number, number]> = [
  [-27, -7], // SW: Hakurei Gate corner
  [-27, 16], // NW: Forest of Magic & Seven-Day Lab (via extended Western Scarlet Lake Bridge)
  [0, 16],   // N:  Misty Lake Library & Scarlet Clock Tower -> Central Sando
  [0, 5],    // C:  North of Vermilion Bridge -> Boundary Grand Promenade
  [22, 5],   // CE: Past Boundary Hall Plaza & Youkai Mountain Gap Station -> Kappa Bridge
  [22, 13],  // NE: Kappa Joint Workshop foothills
  [37, 13],  // NE: Bunbunmaru Tengu Press & Moriya Ridge
  [37, -3],  // E:  Across Eastern Tengu Valley Bridge into Bamboo Ridge
  [43, -3],  // E:  Bamboo East Ring NE corner
  [43, -14], // SE: Bamboo East Ring SE corner (passing east of Eientei)
  [22, -14], // SE: Past Eientei Lunar Clinic & Bamboo Dorm -> Rabbit Stop
  [22, -7],  // SE: North from Rabbit Stop to South Village Boulevard
];

const RAW_STOPS: Array<Omit<BusStop, "routeDist" | "lapArrivalSec">> = [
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
let totalLen = 0;
{
  const n = BUS_ROUTE_POINTS.length;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = BUS_ROUTE_POINTS[i]!;
    const [x1, y1] = BUS_ROUTE_POINTS[(i + 1) % n]!;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const dir: Dir = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? Dir.Right : Dir.Left) : dy >= 0 ? Dir.Up : Dir.Down;
    SEGMENTS.push({ x0, y0, x1, y1, len, startDist: totalLen, dir });
    totalLen += len;
  }
}
export const TOTAL_ROUTE_LEN = totalLen;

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

export function sampleRoute(dist: number): { x: number; y: number; dir: Dir } {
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

interface TimetableLeg {
  stopIdx: number;
  stop: BusStop;
  nextStop: BusStop;
  dwellStartT: number;
  driveStartT: number;
  endT: number;
  driveDur: number;
  distStart: number;
  legDist: number;
  rampFrac: number;
}

const sortedStops: BusStop[] = RAW_STOPS.map((s) => ({
  ...s,
  routeDist: projectRouteDist(s.x, s.y),
  lapArrivalSec: 0,
})).sort((a, b) => a.routeDist - b.routeDist);

const LEGS: TimetableLeg[] = [];
let lapT = 0;
for (let i = 0; i < sortedStops.length; i++) {
  const stop = sortedStops[i]!;
  const nextStop = sortedStops[(i + 1) % sortedStops.length]!;
  let legDist = nextStop.routeDist - stop.routeDist;
  if (legDist <= 0) legDist += TOTAL_ROUTE_LEN;
  // C1 trapezoidal velocity profile: peak cruise speed = BUS_CRUISE_SPEED, smooth accel/brake ramps
  const rampFrac = Math.min(0.32, Math.max(0.08, 2.8 / legDist));
  const driveDur = legDist / (BUS_CRUISE_SPEED * (1 - rampFrac));
  stop.lapArrivalSec = lapT;
  const dwellStartT = lapT;
  const driveStartT = dwellStartT + BUS_STOP_DWELL_SEC;
  const endT = driveStartT + driveDur;
  LEGS.push({
    stopIdx: i,
    stop,
    nextStop,
    dwellStartT,
    driveStartT,
    endT,
    driveDur,
    distStart: stop.routeDist,
    legDist,
    rampFrac,
  });
  lapT = endT;
}

export const BUS_STOPS: ReadonlyArray<BusStop> = sortedStops;
export const LAP_PERIOD_SEC = lapT;

const STOP_BY_ID = new Map<string, BusStop>();
for (const s of BUS_STOPS) STOP_BY_ID.set(s.id, s);

export function findBusStopById(id: string): BusStop | undefined {
  return STOP_BY_ID.get(id);
}

export function findNearestBusStop(x: number, y: number): { stop: BusStop; dist: number } {
  let best = BUS_STOPS[0]!;
  let bestD = Infinity;
  for (let i = 0; i < BUS_STOPS.length; i++) {
    const s = BUS_STOPS[i]!;
    const d = Math.hypot(s.dropX - x, s.dropY - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return { stop: best, dist: bestD };
}

function busPhaseSec(clockSec: number, busIdx: number): number {
  const offset = (busIdx / BUS_COUNT) * LAP_PERIOD_SEC;
  const raw = clockSec + offset;
  return ((raw % LAP_PERIOD_SEC) + LAP_PERIOD_SEC) % LAP_PERIOD_SEC;
}

/** Exact deterministic pose & schedule status for bus `busIdx` at `clockSec`. */
export function sampleBusAt(clockSec: number, busIdx: number): BusPose {
  const lapPhase = busPhaseSec(clockSec, busIdx);
  const fullLaps = Math.floor((clockSec + (busIdx / BUS_COUNT) * LAP_PERIOD_SEC) / LAP_PERIOD_SEC);

  // Locate active leg (only 9 stops -> tiny linear scan)
  let leg = LEGS[LEGS.length - 1]!;
  for (let i = 0; i < LEGS.length; i++) {
    const cand = LEGS[i]!;
    if (lapPhase < cand.endT) {
      leg = cand;
      break;
    }
  }

  if (lapPhase < leg.driveStartT) {
    // Dwelling at `leg.stop` with boarding doors open!
    const dwellElapsed = lapPhase - leg.dwellStartT;
    const dwellLeft = Math.max(0, leg.driveStartT - lapPhase);
    const dist = leg.distStart;
    const pt = sampleRoute(dist);
    return {
      index: busIdx,
      dist,
      x: pt.x,
      y: pt.y,
      dir: pt.dir,
      speed: 0,
      wheelPhase: (fullLaps * TOTAL_ROUTE_LEN + dist) * 2.2,
      dwellLeft,
      dwellElapsed,
      atStopId: leg.stop.id,
      nextStopId: leg.nextStop.id,
      etaToNextSec: Math.max(1, Math.round(dwellLeft + leg.driveDur)),
    };
  }

  // Cruising along `leg` with smooth C1 ease-in / cruise / ease-out
  const u = Math.max(0, Math.min(1, (lapPhase - leg.driveStartT) / leg.driveDur));
  const r = leg.rampFrac;
  const invOneMinusR = 1 / (1 - r);
  let frac: number;
  let speedFrac: number;
  if (u < r) {
    frac = (u * u) / (2 * r * (1 - r));
    speedFrac = u / r;
  } else if (u <= 1 - r) {
    frac = (u - 0.5 * r) * invOneMinusR;
    speedFrac = 1;
  } else {
    const rem = 1 - u;
    frac = 1 - (rem * rem) / (2 * r * (1 - r));
    speedFrac = rem / r;
  }

  const dist = (leg.distStart + frac * leg.legDist) % TOTAL_ROUTE_LEN;
  const pt = sampleRoute(dist);
  return {
    index: busIdx,
    dist,
    x: pt.x,
    y: pt.y,
    dir: pt.dir,
    speed: BUS_CRUISE_SPEED * speedFrac,
    wheelPhase: (fullLaps * TOTAL_ROUTE_LEN + leg.distStart + frac * leg.legDist) * 2.2,
    dwellLeft: 0,
    dwellElapsed: 0,
    atStopId: null,
    nextStopId: leg.nextStop.id,
    etaToNextSec: Math.max(1, Math.round(leg.endT - lapPhase)),
  };
}

/** Exact seconds until `busIdx` next arrives at `stopId` (`0` if currently boarding there). */
export function getBusEtaToStop(clockSec: number, busIdx: number, stopId: string): number {
  const stop = STOP_BY_ID.get(stopId);
  if (!stop) return Math.round(LAP_PERIOD_SEC);
  const phase = busPhaseSec(clockSec, busIdx);
  // Currently dwelling at this stop?
  if (phase >= stop.lapArrivalSec && phase < stop.lapArrivalSec + BUS_STOP_DWELL_SEC) {
    return 0;
  }
  let ahead = stop.lapArrivalSec - phase;
  if (ahead < 0) ahead += LAP_PERIOD_SEC;
  return Math.max(1, Math.round(ahead));
}

/** Exact clockwise travel time (seconds) from boarding `fromStopId` to arriving at `toStopId`. */
export function getRideTimeBetweenStops(fromStopId: string, toStopId: string): number {
  const a = STOP_BY_ID.get(fromStopId);
  const b = STOP_BY_ID.get(toStopId);
  if (!a || !b || a.id === b.id) return 0;
  let dt = b.lapArrivalSec - (a.lapArrivalSec + BUS_STOP_DWELL_SEC);
  if (dt < 0) dt += LAP_PERIOD_SEC;
  return dt;
}

/** Encode NPC bus passenger metadata into the existing 8-bit pose flags (zero protocol overhead!). */
export function encodeNpcBusSeatFlags(busIdx: number, seatIdx: number): { rideBike: boolean; rideMoto: boolean; stepParity: boolean } {
  return {
    rideMoto: busIdx === 1,
    rideBike: (seatIdx & 1) !== 0,
    stepParity: (seatIdx & 2) !== 0,
  };
}

/** Decode NPC bus passenger metadata from `RemoteEntity` decoded fields (`isNpc && sitting`). */
export function decodeNpcBusSeat(vehicle: number, stepParity: number): { busIdx: number; seatIdx: number } {
  const busIdx = (vehicle & 2) !== 0 ? 1 : 0;
  const seatIdx = ((vehicle & 1) !== 0 ? 1 : 0) + (stepParity ? 2 : 0);
  return { busIdx, seatIdx };
}
