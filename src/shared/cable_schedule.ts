/**
 * Shared deterministic Kappa Aerial Steam Cable Car timetable & network (`cable_schedule.ts`).
 *
 * Used identically by:
 *  - `NpcSystem` (`src/shared/npc.ts`) for autonomous Touhou NPC aerial commuters (queuing at
 *    cable towers, boarding swaying gondolas, riding visibly overhead, and disembarking).
 *  - `TransportController` (`src/client/transport.ts`) for 60fps overhead steel cables, swaying
 *    brass-and-glass Kappa Steam Gondolas, panoramic NPC passenger windows, and player rides.
 *  - `MinimapController` (`src/client/minimap.ts`) for live aerial cable routes & moving cabins.
 *
 * All 4 aerial lines (13 physical tower stations, 4 shared interchange hubs) run 2 cabins each
 * (8 live gondolas total) 180° out of phase using C1 ease-in/ease-out kinematics and 2.6s station
 * dwells sampled from the existing synchronized `serverMs` clock (zero extra network packets!).
 */
import { Dir } from "./protocol";

export interface CableStation {
  id: string;
  lineId: string;
  name: string;
  shortName: string;
  /** Physical `kappa_cable_tower.png` coordinate on the map. */
  x: number;
  y: number;
  /** Safe walkable tile right beside the station stairs for boarding/disembarking. */
  dropX: number;
  dropY: number;
}

export interface CableLine {
  index: number;
  id: string;
  name: string;
  shortName: string;
  color: string;
  stations: CableStation[];
}

export interface CableCabinPose {
  lineIdx: number;
  cabinIdx: number;
  x: number;
  y: number;
  /** Normalized `[0, 1]` progress along current tower-to-tower span (for parabolic cable sag). */
  segT: number;
  dir: Dir;
  speed: number;
  /** Seconds remaining in station boarding dwell (`0` while gliding between towers). */
  dwellLeft: number;
  atStationId: string | null;
  nextStationId: string;
  etaToNextSec: number;
}

export const CABINS_PER_LINE = 2;
export const MAX_CABLE_NPC_SEATS = 2; // 2 cozy seats inside each panoramic Kappa Gondola!
export const CABLE_CRUISE_SPEED = 5.4; // tiles/sec gliding smoothly above rooftops
export const CABLE_DWELL_SEC = 2.6; // crisp station boarding pause

/**
 * 13 unique physical Kappa Cable Car station towers covering all 6 Gensokyo districts
 * (4 corner towers act as multi-line Interchange Hubs connecting North-South & East-West lines!).
 */
export interface PhysicalCableTower {
  id: string;
  name: string;
  shortName: string;
  x: number;
  y: number;
  dropX: number;
  dropY: number;
}

export const PHYSICAL_CABLE_TOWERS: ReadonlyArray<PhysicalCableTower> = [
  // North Ridge (West -> East)
  { id: "cc_forest_nw", name: "Forest of Magic · 7-Day Lab Deck", shortName: "7-Day Lab", x: -34, y: 18, dropX: -34, dropY: 17 },
  { id: "cc_misty_west", name: "Misty Lake Library Deck", shortName: "Misty Library", x: -21, y: 18, dropX: -21, dropY: 17 },
  { id: "cc_boundary_n", name: "Boundary Hall North Deck", shortName: "Boundary Hall", x: 2, y: 15, dropX: 2, dropY: 14 },
  { id: "cc_kappa_mtn", name: "Kappa Ravine Summit Deck", shortName: "Kappa Ravine", x: 20, y: 16, dropX: 20, dropY: 15 },
  { id: "cc_tengu_ne", name: "Tengu Press & Mountain Deck", shortName: "Tengu Press", x: 42, y: 17, dropX: 42, dropY: 16 },
  // Moriya High Ridge & Mid-Campus Scenic Decks
  { id: "cc_moriya_n", name: "Moriya & Bonfire Ridge Deck", shortName: "Moriya Ridge", x: 21, y: 22, dropX: 21, dropY: 21 },
  { id: "cc_alice_w", name: "Alice's Dollhouse Glade Deck", shortName: "Alice's Glade", x: -32, y: 1, dropX: -33, dropY: 1 },
  { id: "cc_sunflower_e", name: "Genbu Ridge & Sunflower Deck", shortName: "Sunflowers", x: 41, y: 1, dropX: 41, dropY: 0 },
  // South Panorama (West -> East)
  { id: "cc_onsen_sw", name: "Hakurei Onsen & Gate Deck", shortName: "Hakurei Onsen", x: -36, y: -15, dropX: -35, dropY: -15 },
  { id: "cc_hakurei_s", name: "Hakurei Sakura Deck", shortName: "Hakurei Shrine", x: -21, y: -9, dropX: -21, dropY: -10 },
  { id: "cc_village_c", name: "Human Village Square Deck", shortName: "Human Village", x: 4, y: -9, dropX: 4, dropY: -10 },
  { id: "cc_eientei_e", name: "Eientei Bamboo Deck", shortName: "Eientei", x: 30, y: -11, dropX: 30, dropY: -12 },
  { id: "cc_bamboo_se", name: "Bamboo Dorm & Clearing Deck", shortName: "Bamboo Dorm", x: 35, y: -21, dropX: 34, dropY: -21 },
];

const TOWER_BY_ID = new Map<string, PhysicalCableTower>(PHYSICAL_CABLE_TOWERS.map((t) => [t.id, t]));

function bindStations(lineId: string, towerIds: string[]): CableStation[] {
  return towerIds.map((id) => {
    const t = TOWER_BY_ID.get(id)!;
    return { id: t.id, lineId, name: t.name, shortName: t.shortName, x: t.x, y: t.y, dropX: t.dropX, dropY: t.dropY };
  });
}

export const CABLE_LINES: CableLine[] = [
  {
    index: 0,
    id: "north_express",
    name: "Misty Lake & Youkai Ridge Express",
    shortName: "North Ridge",
    color: "#38bdf8",
    stations: bindStations("north_express", ["cc_forest_nw", "cc_misty_west", "cc_boundary_n", "cc_kappa_mtn", "cc_tengu_ne"]),
  },
  {
    index: 1,
    id: "south_panorama",
    name: "Hakurei–Bamboo Panorama Line",
    shortName: "South Panorama",
    color: "#f472b6",
    stations: bindStations("south_panorama", ["cc_onsen_sw", "cc_hakurei_s", "cc_village_c", "cc_eientei_e", "cc_bamboo_se"]),
  },
  {
    index: 2,
    id: "west_skyway",
    name: "Scarlet Lake–Onsen Skyway",
    shortName: "West Skyway",
    color: "#a855f7",
    stations: bindStations("west_skyway", ["cc_forest_nw", "cc_alice_w", "cc_onsen_sw"]),
  },
  {
    index: 3,
    id: "east_skyway",
    name: "Moriya–Bamboo Mountain Skyway",
    shortName: "East Skyway",
    color: "#10b981",
    stations: bindStations("east_skyway", ["cc_moriya_n", "cc_tengu_ne", "cc_sunflower_e", "cc_bamboo_se"]),
  },
];

export const ALL_CABLE_STATIONS: CableStation[] = CABLE_LINES.flatMap((l) => l.stations);

// --- Periodic Round-Trip Schedule Kinematics per Line (C1 ease-in/out + station dwells) ---
interface CableLeg {
  from: CableStation;
  to: CableStation;
  startSec: number;
  dwellEndSec: number;
  endSec: number;
  dist: number;
  dir: Dir;
}

interface LineSchedule {
  line: CableLine;
  legs: CableLeg[];
  periodSec: number;
}

/** Smooth C1 trapezoidal-sinusoidal progress u(t) in [0, 1] with zero velocity at both towers. */
function easeLeg(u: number): { pos: number; vel: number } {
  const c = Math.max(0, Math.min(1, u));
  const pos = 0.5 - 0.5 * Math.cos(Math.PI * c);
  const vel = 0.5 * Math.PI * Math.sin(Math.PI * c);
  return { pos, vel };
}

const LINE_SCHEDULES: LineSchedule[] = CABLE_LINES.map((line) => {
  const st = line.stations;
  // Build closed ping-pong sequence: 0 -> 1 -> ... -> n-1 -> n-2 -> ... -> 1 -> (back to 0)
  const order: CableStation[] = [];
  for (let i = 0; i < st.length; i++) order.push(st[i]!);
  for (let i = st.length - 2; i >= 1; i--) order.push(st[i]!);

  const legs: CableLeg[] = [];
  let cursor = 0;
  for (let i = 0; i < order.length; i++) {
    const from = order[i]!;
    const to = order[(i + 1) % order.length]!;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const travelSec = Math.max(2.0, dist / CABLE_CRUISE_SPEED);
    const dir: Dir = Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? Dir.Right : Dir.Left) : dy >= 0 ? Dir.Up : Dir.Down;
    const startSec = cursor;
    const dwellEndSec = startSec + CABLE_DWELL_SEC;
    const endSec = dwellEndSec + travelSec;
    legs.push({ from, to, startSec, dwellEndSec, endSec, dist, dir });
    cursor = endSec;
  }
  return { line, legs, periodSec: cursor };
});

export function getCableLinePeriod(lineIdx: number): number {
  return LINE_SCHEDULES[lineIdx]?.periodSec ?? 40;
}

/**
 * Sample the deterministic pose of cable cabin `(lineIdx, cabinIdx)` at `clockSec`.
 * Cabins 0 and 1 on each line stay strictly 180° out of phase across the full round-trip cycle.
 */
export function sampleCableCabinAt(clockSec: number, lineIdx: number, cabinIdx: number): CableCabinPose {
  const sched = LINE_SCHEDULES[lineIdx] ?? LINE_SCHEDULES[0]!;
  const period = sched.periodSec;
  const phase = cabinIdx === 1 ? period * 0.5 : 0;
  // Slight deterministic line phase offset so all 4 lines feel organically staggered!
  const lineOffset = lineIdx * 4.7;
  const t = (((clockSec + phase + lineOffset) % period) + period) % period;

  const legs = sched.legs;
  let leg = legs[0]!;
  for (let i = 0; i < legs.length; i++) {
    const l = legs[i]!;
    if (t >= l.startSec && t < l.endSec) {
      leg = l;
      break;
    }
  }

  if (t < leg.dwellEndSec) {
    return {
      lineIdx: sched.line.index,
      cabinIdx: cabinIdx & 1,
      x: leg.from.x,
      y: leg.from.y,
      segT: 0,
      dir: leg.dir,
      speed: 0,
      dwellLeft: leg.dwellEndSec - t,
      atStationId: leg.from.id,
      nextStationId: leg.to.id,
      etaToNextSec: leg.endSec - t,
    };
  }

  const travelDur = Math.max(0.01, leg.endSec - leg.dwellEndSec);
  const u = (t - leg.dwellEndSec) / travelDur;
  const { pos, vel } = easeLeg(u);
  return {
    lineIdx: sched.line.index,
    cabinIdx: cabinIdx & 1,
    x: leg.from.x + (leg.to.x - leg.from.x) * pos,
    y: leg.from.y + (leg.to.y - leg.from.y) * pos,
    segT: pos,
    dir: leg.dir,
    speed: (leg.dist / travelDur) * vel,
    dwellLeft: 0,
    atStationId: null,
    nextStationId: leg.to.id,
    etaToNextSec: leg.endSec - t,
  };
}

/** Find all CableLine + CableStation entries serving a physical tower near `(gx, gy)`. */
export function findCableLinesAtTower(gx: number, gy: number): Array<{ line: CableLine; station: CableStation }> {
  let bestTower = PHYSICAL_CABLE_TOWERS[0]!;
  let bestD = Infinity;
  for (const t of PHYSICAL_CABLE_TOWERS) {
    const d = Math.hypot(t.x - gx, t.y - gy);
    if (d < bestD) {
      bestD = d;
      bestTower = t;
    }
  }
  const out: Array<{ line: CableLine; station: CableStation }> = [];
  for (const line of CABLE_LINES) {
    const st = line.stations.find((s) => s.id === bestTower.id);
    if (st) out.push({ line, station: st });
  }
  return out;
}

export function findCableStationById(lineIdx: number, stationId: string): CableStation | undefined {
  return CABLE_LINES[lineIdx]?.stations.find((s) => s.id === stationId);
}

/** Minimum seconds until any cabin on `lineIdx` arrives at `stationId` (0 if currently dwelling there). */
export function getCableEtaToStation(clockSec: number, lineIdx: number, stationId: string): number {
  const sched = LINE_SCHEDULES[lineIdx];
  if (!sched) return 999;
  const period = sched.periodSec;
  let best = period;
  for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
    const phase = ci === 1 ? period * 0.5 : 0;
    const lineOffset = lineIdx * 4.7;
    const t = (((clockSec + phase + lineOffset) % period) + period) % period;
    for (const leg of sched.legs) {
      if (leg.from.id !== stationId) continue;
      if (t >= leg.startSec && t < leg.dwellEndSec) return 0;
      let dt = leg.startSec - t;
      if (dt < 0) dt += period;
      if (dt < best) best = dt;
    }
  }
  return best;
}

/**
 * Encode NPC aerial cable car passenger metadata into the existing 8-bit pose flags
 * (distinguished from Bus riders by `FLAG_MOVING = 1` alongside `FLAG_IS_NPC | FLAG_SITTING`!).
 */
export function encodeNpcCableFlags(lineIdx: number, cabinIdx: number): {
  rideBike: boolean;
  rideMoto: boolean;
  stepParity: boolean;
} {
  return {
    rideBike: (lineIdx & 1) !== 0,
    rideMoto: (lineIdx & 2) !== 0,
    stepParity: (cabinIdx & 1) !== 0,
  };
}

/** Decode NPC aerial cable car metadata from `RemoteEntity` (`isNpc && sitting && moving`). */
export function decodeNpcCable(vehicle: number, stepParity: number): { lineIdx: number; cabinIdx: number } {
  return {
    lineIdx: vehicle & 3,
    cabinIdx: stepParity ? 1 : 0,
  };
}
