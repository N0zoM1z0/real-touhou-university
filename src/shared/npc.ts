/**
 * Server-authoritative NPC simulation (spawning, wandering, POI & multi-modal Bus / Aerial Cable Car commuting, peer chat, player talk state).
 * Runs under cooperative gas metering with O(1) grid-based peer lookup and bounded per-tick A*.
 */
import { packDir, Ride } from "./rides";
import { FEAST, isFeast, paradeAt, PARADE_GAP, PARADE_MAX, paradePoint } from "./parade";
import {
  BUS_COUNT,
  BUS_STOPS,
  BusPose,
  encodeNpcBusSeatFlags,
  findBusStopById,
  findNearestBusStop,
  getBusEtaToStop,
  getRideTimeBetweenStops,
  LAP_PERIOD_SEC,
  MAX_BUS_NPC_SEATS,
  sampleBusAt,
} from "./bus_schedule";
import {
  CABLE_LINES,
  CABINS_PER_LINE,
  CableCabinPose,
  encodeNpcCableFlags,
  findCableStationById,
  getCableEtaToStation,
  getCableLinePeriod,
  MAX_CABLE_NPC_SEATS,
  PHYSICAL_CABLE_TOWERS,
  sampleCableCabinAt,
} from "./cable_schedule";
import { campusMinute, isAfterDark } from "./campus_clock";
import { isIndoors } from "./presence";
import { WorldStore } from "./ecs";
import { TownGrid, Vec2, WorldData } from "./grid";
import {
  Dir,
  FLAG_IS_NPC,
  FLAG_MOVING,
  FLAG_RIDE_BIKE,
  FLAG_RIDE_MOTO,
  FLAG_SITTING,
  FLAG_STEP_PARITY,
  FLAG_TALKING,
  FLAG_THOUGHT,
  PlayerMeta,
  vecToDir,
} from "./protocol";
import { LOCALS, routineStops } from "./routines";
import { Skit, skitLineMs, skitPartners, skitsFor, SMALL_TALK } from "./skits";
import { SpatialHash } from "./spatial";

export const MAX_NPC_ID = 4095;
const MAX_PATHS_PER_TICK = 4;

/** The same skit is not replayed on campus within this window. */
const SKIT_REPEAT_MS = 240_000;

// Grid offsets at Manhattan distance 1-2 (first 12, any pair) then 3 (last 12, only pairs with a skit)
const PEER_DX = new Int8Array([1, -1, 0, 0, 2, -2, 0, 0, 1, 1, -1, -1, 3, -3, 0, 0, 2, 2, -2, -2, 1, 1, -1, -1]);
const PEER_DY = new Int8Array([0, 0, 1, -1, 0, 0, 2, -2, 1, -1, 1, -1, 0, 0, 3, -3, 1, -1, 1, -1, 2, -2, 2, -2]);
const PEER_NEAR = 12;

export interface NpcPoi {
  name: string;
  x: number;
  y: number;
}

export interface NpcConfigData {
  playableSkins: Array<{ id: string; name: string; sprite: string }>;
  fixedNpcs: Array<{ id: string; name: string; x: number; y: number; facing: [number, number]; sprite: string; dialogue: string; beat?: Array<[number, number]> }>;
  wanderingNpcs: Array<{ id: string; name: string; sprite: string; dialogue: string }>;
  pois?: NpcPoi[];
  tuning?: {
    playerSpeed?: number;
    npcSpeed?: number;
    aoiRadius?: number;
    maxPlayers?: number;
    fallbackHosts?: string[];
  };
}

/** Vampires. By day they stay where the lake keeps the light soft. */
const SUN_SHY: ReadonlySet<string> = new Set(["remilia", "flandre"]);
const LAKESIDE = "Scarlet Clock Tower";

export type NpcBusState = "none" | "walk_to_stop" | "wait_at_stop" | "riding" | "walk_to_poi";
export type NpcCableState = "none" | "walk_to_tower" | "wait_at_tower" | "riding" | "walk_to_poi";

/** A running two-sided conversation, owned by the wanderer who started it. */
export interface ActiveSkit {
  skit: Skit;
  partnerId: number;
  /** True when the owner plays part `a`. */
  hostIsA: boolean;
  next: number;
  nextAt: number;
}

export interface ServerNpc {
  id: number;
  name: string;
  /** Character id (dialogue file name without extension): keys skits and routines. */
  charId: string;
  skit: ActiveSkit | null;
  skinIdx: number;
  dialogue: string;
  stationary: boolean;
  /** Indoors right now, as somebody else's entity: not on the grid, not in anybody's view. */
  absent: boolean;
  /** Tiles a stationary character walks between at work (Reimu and her broom). */
  beat: ReadonlyArray<Vec2>;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  dir: Dir;
  restDir: Dir;
  moving: boolean;
  stepParity: number;
  stepProgress: number;
  path: Vec2[];
  pathIdx: number;
  pauseUntil: number;
  thoughtUntil: number;
  talkWithId: number;
  talkUntil: number;
  chatCooldownUntil: number;
  // Multi-modal Grand Campus Bus commuter FSM
  busState: NpcBusState;
  busIdx: number;
  busSeat: number;
  busOriginStopId: string;
  busDestStopId: string;
  busFinalPoiX: number;
  busFinalPoiY: number;
  busFinalPoiName: string;
  busStateUntil: number;
  busCooldownUntil: number;
  busBanterCooldownUntil: number;
  // Multi-modal Kappa Aerial Cable Car commuter FSM
  cableState: NpcCableState;
  cableLineIdx: number;
  cableCabinIdx: number;
  cableOriginId: string;
  cableDestId: string;
  cableFinalPoiX: number;
  cableFinalPoiY: number;
  cableStateUntil: number;
  cableCooldownUntil: number;
  cableBanterCooldownUntil: number;
}

function charIdOf(dialogue: string | undefined): string {
  return (dialogue ?? "").replace(/\.json$/, "");
}

/** Something this character would mutter to anybody, or nothing. There is no shared pool: silence beats filler. */
export function smallTalkFor(charId: string, rnd: () => number = Math.random): string {
  const own = SMALL_TALK[charId];
  return own ? own[Math.floor(rnd() * own.length)]! : "";
}

interface Errand {
  x: number;
  y: number;
  pace: number;
  retryAt: number;
}

export class NpcSystem {
  /** Residents who have somewhere to be, instead of their day. */
  readonly errands = new Map<number, Errand>();
  /** Residents on a ride of their own (`commute.ts`). */
  private readonly mounts = new Map<number, Ride>();
  /** Residents on or behind somebody's ride, and whose. */
  readonly carried = new Map<number, number>();
  /** Who is walking behind Suika, first in line first. */
  private readonly marchers: number[] = [];

  /** Can we ask them to go somewhere? */
  isFree(npc: ServerNpc, waitingIsFree = false): boolean {
    const about = (s: string) => s !== "riding" && (waitingIsFree || !s.startsWith("wait"));
    return !npc.absent && !npc.stationary && npc.talkWithId === 0 && !npc.skit && about(npc.busState) && about(npc.cableState) && !this.errands.has(npc.id) && !this.carried.has(npc.id);
  }

  /** Free, or only standing at their desk, or waiting for something slower. */
  canRide(npc: ServerNpc): boolean {
    return npc.stationary ? !npc.absent && npc.talkWithId === 0 && !npc.skit && !this.errands.has(npc.id) : this.isFree(npc, true);
  }

  rideOf(id: number): Ride {
    return this.mounts.get(id) ?? Ride.Foot;
  }

  mount(id: number, ride: Ride, now: number): void {
    if (ride) this.mounts.set(id, ride);
    else this.mounts.delete(id);
    const npc = this.npcs.get(id);
    if (!npc || npc.absent) return;
    if (!ride && npc.stationary) npc.dir = npc.restDir;
    if (ride) {
      npc.busState = "none";
      npc.cableState = "none";
      npc.cableLineIdx = -1;
    }
    this.syncToStore(npc, now);
  }

  /** Up they go. Where they are is now where `by` is: call `carryTo` every tick. */
  pickUp(id: number, by: number, grid: TownGrid, posted = false): boolean {
    const npc = this.npcs.get(id);
    // `posted`: also those with a post, or in a queue. Whoever asks sees them home
    if (!npc || this.carried.has(id) || !(this.isFree(npc) || (posted && this.canRide(npc)))) return false;
    grid.release(npc.fromX, npc.fromY, id);
    grid.release(npc.toX, npc.toY, id);
    npc.busState = "none";
    npc.cableState = "none";
    npc.cableLineIdx = -1;
    npc.path.length = 0;
    npc.pathIdx = 0;
    npc.moving = false;
    npc.stepProgress = 0;
    this.carried.set(id, by);
    return true;
  }

  carryTo(id: number, x: number, y: number, dir: Dir, now: number): void {
    const npc = this.npcs.get(id);
    if (!npc) return;
    npc.x = x;
    npc.y = y;
    npc.dir = dir;
    this.syncToStore(npc, now);
  }

  /** Down again, on the nearest free tile, and in no hurry to get up. */
  putDown(id: number, grid: TownGrid, now: number): void {
    const npc = this.npcs.get(id);
    if (!this.carried.delete(id) || !npc) return;
    const land = grid.findNearestWalkable(npc.x, npc.y, 14, id) ?? { x: npc.homeX, y: npc.homeY };
    const at = this.claimSidewalkNear(grid, land.x, land.y, id) ?? land;
    npc.x = npc.fromX = npc.toX = at.x;
    npc.y = npc.fromY = npc.toY = at.y;
    npc.pauseUntil = now + 5000;
    this.syncToStore(npc, now);
  }

  errand(id: number, x: number, y: number, pace: number): void {
    const e = this.errands.get(id);
    if (!e) {
      this.errands.set(id, { x, y, pace, retryAt: 0 });
      // Whatever they were walking to catch can go without them
      const npc = this.npcs.get(id);
      if (npc) {
        npc.busState = "none";
        npc.cableState = "none";
        npc.cableLineIdx = -1;
      }
    } else {
      if (Math.hypot(e.x - x, e.y - y) > 0.5) e.retryAt = 0;
      e.x = x;
      e.y = y;
      e.pace = pace;
    }
  }

  /** The night parade: whoever Suika passes falls in, and stays for the lamprey. */
  private tickParade(minute: number): void {
    const d = paradeAt(minute);
    if (d < 0) {
      for (const id of this.marchers) this.errands.delete(id);
      this.marchers.length = 0;
      return;
    }
    const feast = isFeast(minute);
    if (!feast && this.marchers.length < PARADE_MAX) {
      const s = paradePoint(d);
      for (const npc of this.npcList) {
        if (this.marchers.length >= PARADE_MAX) break;
        // She sends a few of herself round to knock first; after that it is whoever she passes
        if (Math.hypot(npc.x - s.x, npc.y - s.y) > (this.marchers.length < 5 ? 30 : 9) || !this.isFree(npc)) continue;
        this.marchers.push(npc.id);
        this.errand(npc.id, s.x, s.y, 3.2);
      }
    }
    for (let i = 0; i < this.marchers.length; i++) {
      const a = (i / Math.max(1, this.marchers.length)) * Math.PI * 2;
      const p = feast ? { x: FEAST.x + Math.cos(a) * 3.2, y: FEAST.y + Math.sin(a) * 1.8 } : paradePoint(d - PARADE_GAP * (i + 1));
      this.errand(this.marchers[i]!, Math.round(p.x), Math.round(p.y), 3.2);
    }
  }

  readonly npcs = new Map<number, ServerNpc>();
  private npcList: ServerNpc[] = [];
  private cachedMetaList: PlayerMeta[] | null = null;
  private repathCursor = 0;
  private skitPlayedAt = new Map<Skit, number>();
  private poiByName = new Map<string, NpcPoi>();
  npcSpeed = 2.2;
  pois: NpcPoi[] = [];
  busEnabled = false;
  cableEnabled = false;

  constructor(
    private store: WorldStore,
    private aoi: SpatialHash
  ) {}

  get count(): number {
    return this.npcs.size;
  }

  init(world: WorldData, config: NpcConfigData, grid: TownGrid, now = performance.now(), minute = campusMinute(0)): void {
    this.npcSpeed = config.tuning?.npcSpeed ?? 2.2;
    this.npcList.length = 0;
    this.cachedMetaList = null;
    this.repathCursor = 0;
    this.pois = config.pois ? [...config.pois] : [];
    this.poiByName = new Map(this.pois.map((p) => [p.name, p]));
    this.skitPlayedAt.clear();
    this.busEnabled = BUS_STOPS.every((s) => grid.isWalkable(s.x, s.y) && grid.isWalkable(s.dropX, s.dropY));
    this.cableEnabled = PHYSICAL_CABLE_TOWERS.every((t) => grid.isWalkable(t.dropX, t.dropY));
    let npcId = 1;
    const skins = [...config.playableSkins];

    for (const fn of config.fixedNpcs) {
      if (npcId > MAX_NPC_ID) break;
      let skinIdx = skins.findIndex((s) => s.sprite === fn.sprite);
      if (skinIdx < 0) {
        skins.push({ id: fn.id, name: fn.name, sprite: fn.sprite });
        skinIdx = skins.length - 1;
      }
      const id = npcId++;
      const pos =
        grid.isWalkable(fn.x, fn.y) && !grid.isBlocked(fn.x, fn.y)
          ? { x: fn.x, y: fn.y }
          : grid.randomWalkableNear(fn.x, fn.y, 6, id);
      const faceDir = fn.facing ? vecToDir(fn.facing[0], fn.facing[1], Dir.Down) : Dir.Down;
      grid.claim(pos.x, pos.y, id);
      this.aoi.update(id, pos.x, pos.y);
      this.store.set(id, "identity", { name: fn.name, skinIdx, isNpc: true });
      this.store.setPose(id, pos.x, pos.y, faceDir, FLAG_IS_NPC, skinIdx);
      const npc: ServerNpc = {
        id,
        name: fn.name,
        charId: charIdOf(fn.dialogue),
        skit: null,
        skinIdx,
        dialogue: fn.dialogue,
        stationary: true,
        absent: false,
        beat: (fn.beat ?? []).map(([x, y]) => ({ x, y })),
        homeX: pos.x,
        homeY: pos.y,
        x: pos.x,
        y: pos.y,
        fromX: pos.x,
        fromY: pos.y,
        toX: pos.x,
        toY: pos.y,
        dir: faceDir,
        restDir: faceDir,
        moving: false,
        stepParity: 0,
        stepProgress: 0,
        path: [],
        pathIdx: 0,
        pauseUntil: 0,
        thoughtUntil: 0,
        talkWithId: 0,
        talkUntil: 0,
        chatCooldownUntil: 0,
        busState: "none",
        busIdx: -1,
        busSeat: -1,
        busOriginStopId: "",
        busDestStopId: "",
        busFinalPoiX: pos.x,
        busFinalPoiY: pos.y,
        busFinalPoiName: "",
        busStateUntil: 0,
        busCooldownUntil: 0,
        busBanterCooldownUntil: 0,
        cableState: "none",
        cableLineIdx: -1,
        cableCabinIdx: -1,
        cableOriginId: "",
        cableDestId: "",
        cableFinalPoiX: pos.x,
        cableFinalPoiY: pos.y,
        cableStateUntil: 0,
        cableCooldownUntil: 0,
        cableBanterCooldownUntil: 0,
      };
      this.npcs.set(id, npc);
      this.npcList.push(npc);
    }

    const nearbyCheck: number[] = [];
    const spawnX = world.spawn.x;
    const spawnY = world.spawn.y;
    for (const w of config.wanderingNpcs) {
      if (npcId > MAX_NPC_ID) break;
      const skinIdx = Math.max(0, skins.findIndex((s) => s.sprite === w.sprite));
      const lakeside = SUN_SHY.has(charIdOf(w.dialogue)) ? config.pois?.find((p) => p.name === LAKESIDE) : undefined;
      const local = LOCALS[charIdOf(w.dialogue)];
      let cell: Vec2 | null = local ? grid.randomWalkableNear(local.x, local.y, local.r, npcId) : lakeside ? grid.randomWalkableNear(lakeside.x, lakeside.y, 4, npcId) : null;
      if (cell && grid.isBlocked(cell.x, cell.y)) cell = null;
      for (let attempt = 0; attempt < 60 && !cell; attempt++) {
        const cand = grid.walkableList[Math.floor(Math.random() * grid.walkableList.length)];
        if (!cand || grid.isBlocked(cand.x, cand.y)) continue;
        const sdx = cand.x - spawnX;
        const sdy = cand.y - spawnY;
        if (sdx * sdx + sdy * sdy < 9) continue;
        if (this.aoi.queryArray(cand.x, cand.y, 4, nearbyCheck) === 0) {
          cell = cand;
          break;
        }
      }
      if (!cell) {
        const start = Math.floor(Math.random() * Math.max(1, grid.walkableList.length));
        for (let i = 0; i < grid.walkableList.length; i++) {
          const cand = grid.walkableList[(start + i) % grid.walkableList.length];
          if (!grid.isBlocked(cand.x, cand.y)) {
            cell = cand;
            break;
          }
        }
      }
      if (!cell) cell = world.spawn;
      const id = npcId++;
      grid.claim(cell.x, cell.y, id);
      this.aoi.update(id, cell.x, cell.y);
      this.store.set(id, "identity", { name: w.name, skinIdx, isNpc: true });
      this.store.setPose(id, cell.x, cell.y, id % 4, FLAG_IS_NPC, skinIdx);
      const npc: ServerNpc = {
        id,
        name: w.name,
        charId: charIdOf(w.dialogue),
        skit: null,
        skinIdx,
        dialogue: w.dialogue,
        stationary: false,
        absent: false,
        beat: [],
        homeX: cell.x,
        homeY: cell.y,
        x: cell.x,
        y: cell.y,
        fromX: cell.x,
        fromY: cell.y,
        toX: cell.x,
        toY: cell.y,
        dir: (id % 4) as Dir,
        restDir: Dir.Down,
        moving: false,
        stepParity: 0,
        stepProgress: 0,
        path: [],
        pathIdx: 0,
        pauseUntil: now + 1000 + Math.random() * 4000,
        thoughtUntil: 0,
        talkWithId: 0,
        talkUntil: 0,
        chatCooldownUntil: now + 4000,
        busState: "none",
        busIdx: -1,
        busSeat: -1,
        busOriginStopId: "",
        busDestStopId: "",
        busFinalPoiX: cell.x,
        busFinalPoiY: cell.y,
        busFinalPoiName: "",
        busStateUntil: 0,
        busCooldownUntil: 0,
        busBanterCooldownUntil: 0,
        cableState: "none",
        cableLineIdx: -1,
        cableCabinIdx: -1,
        cableOriginId: "",
        cableDestId: "",
        cableFinalPoiX: cell.x,
        cableFinalPoiY: cell.y,
        cableStateUntil: 0,
        cableCooldownUntil: 0,
        cableBanterCooldownUntil: 0,
      };
      this.npcs.set(id, npc);
      this.npcList.push(npc);
    }

    // Seed initial live bus passengers & stop commuters so campus transit feels alive immediately on boot!
    if (this.busEnabled && this.pois.length > 0) {
      const wanderers = this.npcList.filter((n) => !n.stationary && !LOCALS[n.charId] && !SUN_SHY.has(n.charId) && !isIndoors(n.charId, minute));
      // Skip wanderers[0] so deterministic tests inspecting the first wandering NPC remain unaffected.
      if (wanderers.length >= 6) {
        for (let bIdx = 0; bIdx < BUS_COUNT; bIdx++) {
          const rider = wanderers[1 + bIdx * 2];
          if (!rider) continue;
          const pose = sampleBusAt(0, bIdx);
          const rx = Math.round(pose.x);
          const ry = Math.round(pose.y);
          if (!grid.isWalkable(rx, ry)) continue;
          const destStop = BUS_STOPS[(bIdx * 4 + 3) % BUS_STOPS.length]!;
          grid.release(rider.fromX, rider.fromY, rider.id);
          rider.busState = "riding";
          rider.busIdx = bIdx;
          rider.busSeat = 0;
          rider.busOriginStopId = pose.atStopId ?? pose.nextStopId;
          rider.busDestStopId = destStop.id;
          rider.busFinalPoiX = destStop.dropX;
          rider.busFinalPoiY = destStop.dropY;
          rider.busFinalPoiName = destStop.shortName;
          rider.busBanterCooldownUntil = now + 7000 + bIdx * 5000;
          rider.x = pose.x;
          rider.y = pose.y;
          rider.fromX = rider.toX = rx;
          rider.fromY = rider.toY = ry;
          rider.dir = pose.dir;
          rider.moving = false;
          this.syncToStore(rider, now);
        }
        // Also nudge 2 wanderers to start a bus trip shortly after boot
        for (const idx of [2, 4]) {
          const w = wanderers[idx];
          if (w && w.busState === "none") {
            w.pauseUntil = now + 400 + idx * 250;
          }
        }
      }
    }

    // Seed initial live Aerial Cable Car passengers across the 4 lines so sky gondolas feel alive immediately!
    if (this.cableEnabled && this.pois.length > 0) {
      const wanderers = this.npcList.filter((n) => !n.stationary && !LOCALS[n.charId] && !SUN_SHY.has(n.charId) && !isIndoors(n.charId, minute) && n.busState === "none");
      // Skip wanderers[0] (overall index 0) and seed 3 aerial riders on lines 0, 1, 2!
      const seedSpecs: Array<{ wIdx: number; lineIdx: number; cabinIdx: number }> = [
        { wIdx: 3, lineIdx: 0, cabinIdx: 0 },
        { wIdx: 5, lineIdx: 1, cabinIdx: 1 },
        { wIdx: 7, lineIdx: 2, cabinIdx: 0 },
      ];
      for (const spec of seedSpecs) {
        const rider = wanderers[spec.wIdx];
        const line = CABLE_LINES[spec.lineIdx];
        if (!rider || !line || line.stations.length < 2) continue;
        const pose = sampleCableCabinAt(0, spec.lineIdx, spec.cabinIdx);
        const ground = this.nearestWalkableUnder(grid, pose.x, pose.y, rider.fromX, rider.fromY);
        const destSt = line.stations.find((s) => s.id !== (pose.atStationId ?? pose.nextStationId)) ?? line.stations[line.stations.length - 1]!;
        grid.release(rider.fromX, rider.fromY, rider.id);
        rider.cableState = "riding";
        rider.cableLineIdx = spec.lineIdx;
        rider.cableCabinIdx = spec.cabinIdx;
        rider.cableOriginId = pose.atStationId ?? line.stations[0]!.id;
        rider.cableDestId = destSt.id;
        rider.cableFinalPoiX = destSt.dropX;
        rider.cableFinalPoiY = destSt.dropY;
        rider.cableStateUntil = now + (getCableLinePeriod(spec.lineIdx) + 12) * 1000;
        rider.cableBanterCooldownUntil = now + 6000 + spec.lineIdx * 4500;
        rider.x = rider.fromX = rider.toX = ground.x;
        rider.y = rider.fromY = rider.toY = ground.y;
        rider.dir = pose.dir;
        rider.moving = false;
        this.syncToStore(rider, now);
      }
    }
  }

  clear(): void {
    for (let i = 0; i < this.npcList.length; i++) {
      const id = this.npcList[i].id;
      this.aoi.remove(id);
      this.store.removeEntity(id);
    }
    this.npcs.clear();
    this.npcList.length = 0;
    this.cachedMetaList = null;
  }

  reclaimAll(grid: TownGrid, world: WorldData, now = performance.now()): void {
    const pickFallback = (nearX: number, nearY: number, id: number): Vec2 => {
      if (grid.inBounds(nearX, nearY)) {
        const near = grid.randomWalkableNear(nearX, nearY, 6, id);
        if (!grid.isBlocked(near.x, near.y, id)) return near;
      }
      const nearSpawn = grid.randomWalkableNear(world.spawn.x, world.spawn.y, 12, id);
      if (!grid.isBlocked(nearSpawn.x, nearSpawn.y, id)) return nearSpawn;
      for (const c of grid.walkableList) {
        if (!grid.isBlocked(c.x, c.y, id)) return c;
      }
      return world.spawn;
    };

    for (let i = 0; i < this.npcList.length; i++) {
      const npc = this.npcList[i];
      if (npc.absent) continue;
      if (npc.busState === "riding") {
        npc.busState = "none";
        npc.busIdx = -1;
        npc.busSeat = -1;
      } else if (npc.busState !== "none") {
        npc.busState = "none";
      }
      if (npc.cableState === "riding") {
        npc.cableState = "none";
        npc.cableLineIdx = -1;
        npc.cableCabinIdx = -1;
      } else if (npc.cableState !== "none") {
        npc.cableState = "none";
      }
      if (npc.moving) {
        npc.moving = false;
        npc.stepProgress = 0;
        npc.x = npc.toX = npc.fromX;
        npc.y = npc.toY = npc.fromY;
      }
      npc.path.length = 0;
      npc.pathIdx = 0;

      if (!grid.claim(npc.fromX, npc.fromY, npc.id)) {
        const dest = pickFallback(npc.homeX, npc.homeY, npc.id);
        grid.claim(dest.x, dest.y, npc.id);
        npc.x = npc.fromX = npc.toX = dest.x;
        npc.y = npc.fromY = npc.toY = dest.y;
        npc.homeX = dest.x;
        npc.homeY = dest.y;
        if (npc.talkWithId !== 0) {
          const partner = this.npcs.get(npc.talkWithId);
          if (partner && partner.talkWithId === npc.id) {
            partner.talkWithId = 0;
            partner.talkUntil = 0;
            this.syncToStore(partner, now);
          }
          npc.talkWithId = 0;
          npc.talkUntil = 0;
        }
        npc.pauseUntil = now + 500 + Math.random() * 1500;
      } else if (!grid.isWalkable(npc.homeX, npc.homeY)) {
        npc.homeX = npc.fromX;
        npc.homeY = npc.fromY;
      }

      this.syncToStore(npc, now);
    }
  }

  byChar(charId: string): ServerNpc[] {
    return this.npcList.filter((n) => n.charId === charId);
  }

  /** Step off the map (into a hall, as the indoor NPC) or back onto it at `at`. The caller makes sure nobody is watching. */
  setAbsent(npc: ServerNpc, absent: boolean, grid: TownGrid, now: number, at?: Vec2): void {
    if (npc.absent === absent) return;
    npc.absent = absent;
    npc.skit = null;
    npc.path.length = 0;
    npc.pathIdx = 0;
    npc.moving = false;
    npc.stepProgress = 0;
    npc.busState = "none";
    npc.busIdx = npc.busSeat = -1;
    npc.cableState = "none";
    npc.cableLineIdx = npc.cableCabinIdx = -1;
    const partner = npc.talkWithId > 0 ? this.npcs.get(npc.talkWithId) : undefined;
    if (partner && partner.talkWithId === npc.id) {
      partner.talkWithId = 0;
      partner.talkUntil = 0;
      this.syncToStore(partner, now);
    }
    npc.talkWithId = 0;
    npc.talkUntil = 0;
    if (absent) {
      grid.release(npc.fromX, npc.fromY, npc.id);
      grid.release(npc.toX, npc.toY, npc.id);
      this.aoi.remove(npc.id);
      this.store.removeEntity(npc.id);
      return;
    }
    const want = npc.stationary || !at ? { x: npc.homeX, y: npc.homeY } : at;
    const cell = grid.claim(want.x, want.y, npc.id) ? want : (this.claimSidewalkNear(grid, want.x, want.y, npc.id) ?? want);
    npc.x = npc.fromX = npc.toX = cell.x;
    npc.y = npc.fromY = npc.toY = cell.y;
    npc.dir = npc.stationary ? npc.restDir : Dir.Down;
    npc.pauseUntil = now + 1_000 + Math.random() * 2_000;
    this.store.set(npc.id, "identity", { name: npc.name, skinIdx: npc.skinIdx, isNpc: true });
    this.syncToStore(npc, now);
  }

  toMetaList(): PlayerMeta[] {
    if (!this.cachedMetaList) {
      const out: PlayerMeta[] = new Array(this.npcList.length);
      for (let i = 0; i < this.npcList.length; i++) {
        const npc = this.npcList[i];
        out[i] = { id: npc.id, name: npc.name, skinIdx: npc.skinIdx, isNpc: true, dialogue: npc.dialogue };
      }
      this.cachedMetaList = out;
    }
    return this.cachedMetaList.slice();
  }

  setPlayerTalk(
    npcId: number,
    playerId: number,
    playerX: number,
    playerY: number,
    active: boolean,
    now: number,
    grid?: TownGrid
  ): boolean {
    const npc = this.npcs.get(npcId);
    if (!npc || npc.absent) return false;
    if (active) {
      if (this.carried.has(npcId)) return false;
      if (npc.busState === "riding" || npc.cableState === "riding") return false;
      // If interrupting peer NPC chat, release the peer NPC too
      if (npc.talkWithId > 0 && npc.talkWithId <= MAX_NPC_ID) {
        const peer = this.npcs.get(npc.talkWithId);
        if (peer && peer.talkWithId === npc.id) {
          peer.talkWithId = 0;
          peer.talkUntil = 0;
          if (peer.stationary) peer.dir = peer.restDir;
          this.syncToStore(peer, now);
        }
      }
      // If mid-step, finish/snap cleanly to nearest claimed cell so two tiles aren't locked
      if (npc.moving) {
        if (grid) grid.release(npc.toX, npc.toY, npc.id);
        npc.x = npc.toX = npc.fromX;
        npc.y = npc.toY = npc.fromY;
        npc.moving = false;
        npc.stepProgress = 0;
      }
      npc.talkWithId = playerId;
      npc.talkUntil = now + 60_000; // Safety cap so NPCs can never freeze forever
      npc.path.length = 0;
      npc.pathIdx = 0;
      if (npc.busState === "walk_to_stop") npc.busState = "none";
      if (npc.cableState === "walk_to_tower") {
        npc.cableState = "none";
        npc.cableLineIdx = -1;
      }
      npc.dir = vecToDir(playerX - npc.x, playerY - npc.y, npc.dir);
      this.syncToStore(npc, now);
      return true;
    } else if (npc.talkWithId === playerId) {
      npc.talkWithId = 0;
      npc.talkUntil = 0;
      if (npc.stationary) npc.dir = npc.restDir;
      this.syncToStore(npc, now);
      return true;
    }
    return false;
  }

  releasePlayerTalk(npcId: number, playerId: number, now: number, grid?: TownGrid): void {
    this.setPlayerTalk(npcId, playerId, 0, 0, false, now, grid);
  }

  /** Where to go next: usually somewhere that suits the hour, sometimes to see a friend, otherwise anywhere. */
  private pickPoi(npc: ServerNpc, minute: number): NpcPoi {
    const roll = Math.random();
    // Akyuu is not built for hiking, and vampires do not visit by daylight
    const keepsClose = npc.charId === "akyuu" || (SUN_SHY.has(npc.charId) && !isAfterDark(minute));
    if (roll < 0.26 && !keepsClose) {
      const friends = skitPartners(npc.charId);
      if (friends.length > 0) {
        const want = friends[Math.floor(Math.random() * friends.length)]!;
        for (const other of this.npcList) {
          if (other.charId === want && !other.absent && other.busState !== "riding" && other.cableState !== "riding") {
            return { name: other.name, x: Math.round(other.x), y: Math.round(other.y) };
          }
        }
      }
    } else if (keepsClose || roll < 0.86) {
      const stops = routineStops(npc.charId, minute);
      if (stops && stops.length > 0) {
        const poi = this.poiByName.get(stops[Math.floor(Math.random() * stops.length)]!);
        if (poi) return poi;
      }
    }
    return this.pois[Math.floor(Math.random() * this.pois.length)]!;
  }

  private pickSkit(npc: ServerNpc, other: ServerNpc, dark: boolean, now: number): Skit | null {
    const list = skitsFor(npc.charId, other.charId, dark).filter(
      (s) => now - (this.skitPlayedAt.get(s) ?? -Infinity) >= SKIT_REPEAT_MS
    );
    return list.length > 0 ? list[Math.floor(Math.random() * list.length)]! : null;
  }

  /** Speak the next line of a running skit, or drop it if either side has been called away. */
  private tickSkit(
    npc: ServerNpc,
    now: number,
    onPeerChat?: (id: number, name: string, text: string, x: number, y: number) => void
  ): void {
    const run = npc.skit;
    if (!run) return;
    const partner = this.npcs.get(run.partnerId);
    if (!partner || npc.talkWithId !== partner.id || partner.talkWithId !== npc.id) {
      npc.skit = null;
      return;
    }
    if (now < run.nextAt) return;
    const line = run.skit.lines[run.next];
    if (!line) {
      npc.skit = null;
      return;
    }
    const speaker = (line[0] === "a") === run.hostIsA ? npc : partner;
    onPeerChat?.(speaker.id, speaker.name, line[1], speaker.x, speaker.y);
    run.next++;
    run.nextAt = now + skitLineMs(line[1]);
  }

  private countStopWaiters(stopId: string): number {
    let count = 0;
    for (let i = 0; i < this.npcList.length; i++) {
      const n = this.npcList[i]!;
      if ((n.busState === "wait_at_stop" || n.busState === "walk_to_stop") && n.busOriginStopId === stopId) {
        count++;
      }
    }
    return count;
  }

  private findFreeBusSeat(busIdx: number): number {
    let usedMask = 0;
    for (let i = 0; i < this.npcList.length; i++) {
      const n = this.npcList[i]!;
      if (n.busState === "riding" && n.busIdx === busIdx && n.busSeat >= 0) {
        usedMask |= 1 << n.busSeat;
      }
    }
    for (let s = 0; s < MAX_BUS_NPC_SEATS; s++) {
      if ((usedMask & (1 << s)) === 0) return s;
    }
    return -1;
  }

  private countTowerWaiters(towerId: string): number {
    let count = 0;
    for (let i = 0; i < this.npcList.length; i++) {
      const n = this.npcList[i]!;
      if ((n.cableState === "wait_at_tower" || n.cableState === "walk_to_tower") && n.cableOriginId === towerId) {
        count++;
      }
    }
    return count;
  }

  private countCableCabinRiders(lineIdx: number, cabinIdx: number): number {
    let count = 0;
    for (let i = 0; i < this.npcList.length; i++) {
      const n = this.npcList[i]!;
      if (n.cableState === "riding" && n.cableLineIdx === lineIdx && n.cableCabinIdx === cabinIdx) {
        count++;
      }
    }
    return count;
  }

  /** Keep an airborne cable-car NPC's AOI anchor on a walkable ground tile directly beneath the cabin. */
  private nearestWalkableUnder(grid: TownGrid, gx: number, gy: number, fallbackX: number, fallbackY: number): Vec2 {
    const rx = Math.round(gx);
    const ry = Math.round(gy);
    if (grid.isWalkable(rx, ry)) return { x: rx, y: ry };
    const found = grid.findNearestWalkable(rx, ry, 8);
    if (found) return found;
    return { x: fallbackX, y: fallbackY };
  }

  /**
   * Multi-modal aerial cable car planner: checks all 4 Kappa Cable Car lines for a convenient
   * origin/destination tower pair that brings the NPC closer to `poi` (plus scenic sky rides!).
   */
  private tryPlanCableTrip(
    npc: ServerNpc,
    poi: NpcPoi,
    grid: TownGrid,
    now: number,
    clockSec: number
  ): Vec2[] | "wait_here" | null {
    if (!this.cableEnabled || now < npc.cableCooldownUntil) return null;
    const directDist = Math.hypot(poi.x - npc.fromX, poi.y - npc.fromY);
    if (directDist < 12) return null;

    let best: {
      lineIdx: number;
      orig: (typeof CABLE_LINES)[number]["stations"][number];
      dest: (typeof CABLE_LINES)[number]["stations"][number];
      score: number;
    } | null = null;

    for (let li = 0; li < CABLE_LINES.length; li++) {
      const line = CABLE_LINES[li]!;
      let orig = line.stations[0]!;
      let origD = Infinity;
      let dest = line.stations[0]!;
      let destD = Infinity;
      for (const st of line.stations) {
        const d0 = Math.hypot(st.dropX - npc.fromX, st.dropY - npc.fromY);
        if (d0 < origD) { origD = d0; orig = st; }
        const d1 = Math.hypot(st.dropX - poi.x, st.dropY - poi.y);
        if (d1 < destD) { destD = d1; dest = st; }
      }
      if (orig.id === dest.id) continue;
      if (origD > 20 || destD > 22) continue;
      if (this.countTowerWaiters(orig.id) >= 2) continue;
      const savedWalk = directDist - (origD + destD);
      if (savedWalk < 3 && Math.random() > 0.25) continue;
      const waitSec = getCableEtaToStation(clockSec, li, orig.id);
      const score = origD + destD + waitSec * 0.6;
      if (!best || score < best.score) {
        best = { lineIdx: li, orig, dest, score };
      }
    }

    if (!best) return null;
    const alreadyAtTower = Math.hypot(best.orig.dropX - npc.fromX, best.orig.dropY - npc.fromY) <= 2.6;
    let path: Vec2[] | null = null;
    if (!alreadyAtTower) {
      const target = grid.randomWalkableNear(best.orig.dropX, best.orig.dropY, 2, npc.id);
      if (target.x !== npc.fromX || target.y !== npc.fromY) {
        path = grid.findPath(npc.fromX, npc.fromY, target.x, target.y, npc.id, true, 1600);
      }
      if (!path || path.length === 0) return null;
    }

    npc.cableLineIdx = best.lineIdx;
    npc.cableOriginId = best.orig.id;
    npc.cableDestId = best.dest.id;
    npc.cableFinalPoiX = poi.x;
    npc.cableFinalPoiY = poi.y;

    if (alreadyAtTower) {
      npc.cableState = "wait_at_tower";
      npc.cableStateUntil = now + (getCableLinePeriod(best.lineIdx) + 8) * 1000;
      npc.dir = vecToDir(best.orig.x - npc.fromX, best.orig.y - npc.fromY, npc.dir);
      this.syncToStore(npc, now);
      return "wait_here";
    }

    npc.cableState = "walk_to_tower";
    npc.cableStateUntil = now + 30_000;
    return path;
  }

  private claimSidewalkNear(grid: TownGrid, gx: number, gy: number, npcId: number): Vec2 | null {
    if (grid.claim(gx, gy, npcId)) return { x: gx, y: gy };
    for (let r = 1; r <= 4; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (grid.claim(gx + dx, gy + dy, npcId)) return { x: gx + dx, y: gy + dy };
        }
      }
    }
    return null;
  }

  /**
   * Utility-based multi-modal transit planner: decides whether taking the Grand Campus Loop Bus
   * from the nearest stop to `poi` beats walking directly (with occasional scenic commuter trips).
   */
  private tryPlanBusTrip(
    npc: ServerNpc,
    poi: NpcPoi,
    grid: TownGrid,
    now: number,
    clockSec: number
  ): Vec2[] | "wait_here" | null {
    if (!this.busEnabled || now < npc.busCooldownUntil) return null;
    const orig = findNearestBusStop(npc.fromX, npc.fromY);
    const dest = findNearestBusStop(poi.x, poi.y);
    if (orig.stop.id === dest.stop.id) return null;
    if (orig.dist > 22 || dest.dist > 20) return null;
    if (this.countStopWaiters(orig.stop.id) >= 3) return null;

    const directDist = Math.hypot(poi.x - npc.fromX, poi.y - npc.fromY);
    if (directDist < 12) return null;

    const walkSec = directDist / Math.max(0.5, this.npcSpeed);
    const waitSec = Math.min(
      getBusEtaToStop(clockSec, 0, orig.stop.id),
      getBusEtaToStop(clockSec, 1, orig.stop.id)
    );
    const rideSec = getRideTimeBetweenStops(orig.stop.id, dest.stop.id);
    const totalBusSec = (orig.dist + dest.dist) / Math.max(0.5, this.npcSpeed) + waitSec + rideSec;

    // Prefer bus whenever it is competitive with walking, plus occasional scenic loop commuters
    const worthIt = (directDist >= 18 && totalBusSec <= walkSec * 1.35) || Math.random() < 0.28;
    if (!worthIt) return null;

    const alreadyAtStop = Math.hypot(orig.stop.dropX - npc.fromX, orig.stop.dropY - npc.fromY) <= 2.6;
    let path: Vec2[] | null = null;
    if (!alreadyAtStop) {
      const curbTarget = grid.randomWalkableNear(orig.stop.dropX, orig.stop.dropY, 2, npc.id);
      if (curbTarget.x !== npc.fromX || curbTarget.y !== npc.fromY) {
        path = grid.findPath(npc.fromX, npc.fromY, curbTarget.x, curbTarget.y, npc.id, true, 1600);
      }
      if (!path || path.length === 0) return null;
    }

    npc.busOriginStopId = orig.stop.id;
    npc.busDestStopId = dest.stop.id;
    npc.busFinalPoiX = poi.x;
    npc.busFinalPoiY = poi.y;
    npc.busFinalPoiName = poi.name;

    if (alreadyAtStop) {
      npc.busState = "wait_at_stop";
      npc.busStateUntil = now + (LAP_PERIOD_SEC + 10) * 1000;
      npc.dir = vecToDir(orig.stop.x - npc.fromX, orig.stop.y - npc.fromY, npc.dir);
      this.syncToStore(npc, now);
      return "wait_here";
    }

    npc.busState = "walk_to_stop";
    npc.busStateUntil = now + 30_000;
    return path;
  }

  tick(
    dt: number,
    now: number,
    grid: TownGrid,
    onPeerChat?: (id: number, name: string, text: string, x: number, y: number) => void,
    serverMs?: number
  ): void {
    const list = this.npcList;
    const n = list.length;
    if (n === 0) return;

    const clockSec = (serverMs ?? now) * 0.001;
    const minute = campusMinute(clockSec);
    this.tickParade(minute);
    const dark = isAfterDark(minute);
    let busPoses: [BusPose, BusPose] | null = null;
    if (this.busEnabled) {
      busPoses = [sampleBusAt(clockSec, 0), sampleBusAt(clockSec, 1)];
    }
    let cablePoses: CableCabinPose[][] | null = null;
    if (this.cableEnabled) {
      cablePoses = CABLE_LINES.map((line) => [
        sampleCableCabinAt(clockSec, line.index, 0),
        sampleCableCabinAt(clockSec, line.index, 1),
      ]);
    }

    // Zero-allocation cooperative gas-metered loop (40k steps / 12ms budget)
    let stepsLeft = 40000;
    const deadline = n >= 64 ? performance.now() + 12 : Infinity;
    const speed = this.npcSpeed;
    let pathsUsed = 0;
    const start = this.repathCursor % n;

    for (let k = 0; k < n; k++) {
      if (--stepsLeft <= 0 || ((stepsLeft & 255) === 0 && deadline !== Infinity && performance.now() > deadline)) break;
      const npc = list[(start + k) % n];

        if (npc.absent || this.carried.has(npc.id)) continue;
        if (npc.skit) this.tickSkit(npc, now, onPeerChat);
        if (npc.talkWithId !== 0) {
          if (npc.talkUntil > 0 && now >= npc.talkUntil) {
            npc.talkWithId = 0;
            npc.talkUntil = 0;
            npc.chatCooldownUntil = now + 12000;
            if (npc.stationary && !this.mounts.has(npc.id)) npc.dir = npc.restDir;
            this.syncToStore(npc, now);
          }
          continue;
        }
        if (npc.stationary && npc.beat.length === 0 && !this.mounts.has(npc.id) && !this.errands.has(npc.id)) continue;

        // ── State A2: Currently RIDING inside a swaying Kappa Aerial Cable Car! ──
        if (npc.cableState === "riding" && cablePoses && npc.cableLineIdx >= 0 && npc.cableLineIdx < CABLE_LINES.length) {
          if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
            npc.thoughtUntil = 0;
          }
          const cabin = cablePoses[npc.cableLineIdx]![npc.cableCabinIdx & 1]!;
          npc.dir = cabin.dir;
          // Update coarse walkable ground AOI anchor every ~4 tiles (client renders 60fps cabin analytically!)
          const anchorDist = Math.hypot(cabin.x - npc.fromX, cabin.y - npc.fromY);
          if (anchorDist >= 4.0) {
            const ground = this.nearestWalkableUnder(grid, cabin.x, cabin.y, npc.fromX, npc.fromY);
            npc.x = npc.fromX = npc.toX = ground.x;
            npc.y = npc.fromY = npc.toY = ground.y;
          }

          // Disembark cleanly when the gondola arrives at our destination tower (or safety timeout at any tower)
          const timedOut = now >= npc.cableStateUntil;
          const arrivedDest = cabin.atStationId === npc.cableDestId && cabin.dwellLeft > 0;
          const emergencyExit = timedOut && cabin.atStationId !== null;
          if (arrivedDest || emergencyExit) {
            const destSt = findCableStationById(npc.cableLineIdx, cabin.atStationId ?? npc.cableDestId);
            const drop = destSt
              ? this.claimSidewalkNear(grid, destSt.dropX, destSt.dropY, npc.id)
              : this.claimSidewalkNear(grid, npc.fromX, npc.fromY, npc.id);
            if (drop) {
              npc.cableState = "walk_to_poi";
              npc.cableLineIdx = -1;
              npc.cableCabinIdx = -1;
              npc.cableCooldownUntil = now + 20_000 + Math.random() * 22_000;
              npc.x = npc.fromX = npc.toX = drop.x;
              npc.y = npc.fromY = npc.toY = drop.y;
              npc.moving = false;
              npc.stepProgress = 0;
              npc.pauseUntil = now + 450 + Math.random() * 600;
              this.syncToStore(npc, now);
              continue;
            }
          }

          // Occasional scenic aerial Touhou banter right from the sky gondola!
          if (onPeerChat && cabin.speed > 1.5 && now >= npc.cableBanterCooldownUntil && Math.random() < dt * 0.03) {
            npc.cableBanterCooldownUntil = now + 16_000 + Math.random() * 14_000;
            const line = smallTalkFor(npc.charId);
            if (line) onPeerChat(npc.id, npc.name, line, npc.x, npc.y);
          }

          this.syncToStore(npc, now);
          continue;
        }

        // ── State B2: Waiting politely at a Kappa Cable Car Station Tower ──
        if (npc.cableState === "wait_at_tower" && cablePoses && npc.cableLineIdx >= 0 && npc.cableLineIdx < CABLE_LINES.length) {
          if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
            npc.thoughtUntil = 0;
            this.syncToStore(npc, now);
          }
          const origSt = findCableStationById(npc.cableLineIdx, npc.cableOriginId);
          if (!origSt || now >= npc.cableStateUntil) {
            npc.cableState = "none";
            npc.cableLineIdx = -1;
            npc.cableCooldownUntil = now + 14_000;
            npc.pauseUntil = now + 400;
          } else {
            let boarded = false;
            const lineCabins = cablePoses[npc.cableLineIdx]!;
            for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
              const cabin = lineCabins[ci]!;
              if (cabin.atStationId === origSt.id && cabin.dwellLeft >= 0.35) {
                if (this.countCableCabinRiders(npc.cableLineIdx, ci) < MAX_CABLE_NPC_SEATS) {
                  grid.release(npc.fromX, npc.fromY, npc.id);
                  npc.moving = false;
                  npc.stepProgress = 0;
                  npc.path.length = 0;
                  npc.pathIdx = 0;
                  npc.cableState = "riding";
                  npc.cableCabinIdx = ci;
                  npc.cableStateUntil = now + (getCableLinePeriod(npc.cableLineIdx) + 12) * 1000;
                  const ground = this.nearestWalkableUnder(grid, cabin.x, cabin.y, npc.fromX, npc.fromY);
                  npc.x = npc.fromX = npc.toX = ground.x;
                  npc.y = npc.fromY = npc.toY = ground.y;
                  npc.dir = cabin.dir;
                  npc.cableBanterCooldownUntil = now + 5_000 + Math.random() * 8_000;
                  this.syncToStore(npc, now);
                  boarded = true;
                  break;
                }
              }
            }
            if (boarded) continue;

            const wantDir = vecToDir(origSt.x - npc.fromX, origSt.y - npc.fromY, npc.dir);
            if (wantDir !== npc.dir) {
              npc.dir = wantDir;
              this.syncToStore(npc, now);
            }
            continue;
          }
        }

        // ── State A: Currently RIDING inside a Campus Loop Bus ──
        if (npc.busState === "riding" && busPoses && npc.busIdx >= 0 && npc.busIdx < BUS_COUNT) {
          if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
            npc.thoughtUntil = 0;
          }
          const bus = busPoses[npc.busIdx]!;
          const rx = Math.round(bus.x);
          const ry = Math.round(bus.y);
          npc.x = bus.x;
          npc.y = bus.y;
          npc.dir = bus.dir;
          if (grid.isWalkable(rx, ry)) {
            npc.fromX = npc.toX = rx;
            npc.fromY = npc.toY = ry;
          }

          // Staggered disembark when the bus opens doors at our destination stop
          const disembarkDelay = 0.35 + Math.max(0, npc.busSeat) * 0.45;
          if (bus.atStopId === npc.busDestStopId && bus.dwellElapsed >= disembarkDelay) {
            const destStop = findBusStopById(npc.busDestStopId);
            const drop = destStop
              ? this.claimSidewalkNear(grid, destStop.dropX, destStop.dropY, npc.id)
              : this.claimSidewalkNear(grid, rx, ry, npc.id);
            if (drop) {
              npc.busState = "walk_to_poi";
              npc.busIdx = -1;
              npc.busSeat = -1;
              npc.busCooldownUntil = now + 22_000 + Math.random() * 24_000;
              npc.x = npc.fromX = npc.toX = drop.x;
              npc.y = npc.fromY = npc.toY = drop.y;
              npc.moving = false;
              npc.stepProgress = 0;
              npc.pauseUntil = now + 450 + Math.random() * 600;
              this.syncToStore(npc, now);
              continue;
            }
          }

          // Occasional lively onboard Touhou banter while cruising
          if (onPeerChat && bus.speed > 2 && now >= npc.busBanterCooldownUntil && Math.random() < dt * 0.03) {
            npc.busBanterCooldownUntil = now + 18_000 + Math.random() * 14_000;
            const line = smallTalkFor(npc.charId);
            if (line) onPeerChat(npc.id, npc.name, line, npc.x, npc.y);
          }

          this.syncToStore(npc, now);
          continue;
        }

        // ── State B: Waiting politely on the curb at a Campus Bus Stop ──
        if (npc.busState === "wait_at_stop" && busPoses) {
          if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
            npc.thoughtUntil = 0;
            this.syncToStore(npc, now);
          }
          const origStop = findBusStopById(npc.busOriginStopId);
          if (!origStop || now >= npc.busStateUntil) {
            npc.busState = "none";
            npc.busCooldownUntil = now + 14_000;
            npc.pauseUntil = now + 400;
          } else {
            // Check if a bus is currently boarding at our stop (stagger slightly after disembark)
            const boardDelay = 0.75 + (npc.id % 3) * 0.25;
            let boarded = false;
            for (let bi = 0; bi < BUS_COUNT; bi++) {
              const bus = busPoses[bi]!;
              if (bus.atStopId === origStop.id && bus.dwellElapsed >= boardDelay && bus.dwellLeft >= 0.35) {
                const seat = this.findFreeBusSeat(bi);
                if (seat >= 0) {
                  grid.release(npc.fromX, npc.fromY, npc.id);
                  npc.moving = false;
                  npc.stepProgress = 0;
                  npc.path.length = 0;
                  npc.pathIdx = 0;
                  npc.busState = "riding";
                  npc.busIdx = bi;
                  npc.busSeat = seat;
                  npc.x = bus.x;
                  npc.y = bus.y;
                  npc.dir = bus.dir;
                  const rx = Math.round(bus.x);
                  const ry = Math.round(bus.y);
                  if (grid.isWalkable(rx, ry)) {
                    npc.fromX = npc.toX = rx;
                    npc.fromY = npc.toY = ry;
                  }
                  npc.busBanterCooldownUntil = now + 5_500 + Math.random() * 9_000;
                  this.syncToStore(npc, now);
                  boarded = true;
                  break;
                }
              }
            }
            if (boarded) continue;

            // Face approaching bus within 10 tiles, otherwise face the bus stop road
            let lookX = origStop.x;
            let lookY = origStop.y;
            let bestBusD = 10;
            for (let bi = 0; bi < BUS_COUNT; bi++) {
              const b = busPoses[bi]!;
              const bd = Math.hypot(b.x - npc.fromX, b.y - npc.fromY);
              if (bd < bestBusD) {
                bestBusD = bd;
                lookX = b.x;
                lookY = b.y;
              }
            }
            const wantDir = vecToDir(lookX - npc.fromX, lookY - npc.fromY, npc.dir);
            if (wantDir !== npc.dir) {
              npc.dir = wantDir;
              this.syncToStore(npc, now);
            }
            continue;
          }
        }

        const errand = this.errands.size > 0 ? this.errands.get(npc.id) : undefined;
        let arrivedThisTick = false;
        let leftoverDist = 0;
        if (npc.moving) {
          const dx = npc.toX - npc.fromX;
          const dy = npc.toY - npc.fromY;
          const dist = dx !== 0 && dy !== 0 ? Math.SQRT2 : 1;
          npc.stepProgress += (dt * (errand ? errand.pace : speed)) / dist;
          if (npc.stepProgress >= 1) {
            leftoverDist = (npc.stepProgress - 1) * dist;
            grid.release(npc.fromX, npc.fromY, npc.id);
            npc.x = npc.fromX = npc.toX;
            npc.y = npc.fromY = npc.toY;
            npc.stepProgress = 0;
            npc.moving = false;
            arrivedThisTick = true;
          } else {
            npc.x = npc.fromX + dx * npc.stepProgress;
            npc.y = npc.fromY + dy * npc.stepProgress;
            this.syncToStore(npc, now);
            continue;
          }
        }

        if (errand && npc.pathIdx < npc.path.length) {
          // Whoever they are after has moved on
          const goal = npc.path[npc.path.length - 1]!;
          if (Math.hypot(goal.x - errand.x, goal.y - errand.y) > 2) npc.path.length = npc.pathIdx = 0;
        }
        if (npc.pathIdx < npc.path.length) {
          const next = npc.path[npc.pathIdx];
          if (grid.claim(next.x, next.y, npc.id)) {
            npc.pathIdx++;
            if (npc.pathIdx >= npc.path.length) {
              npc.path.length = 0;
              npc.pathIdx = 0;
            }
            const ndx = next.x - npc.fromX;
            const ndy = next.y - npc.fromY;
            npc.dir = vecToDir(ndx, ndy, npc.dir);
            npc.toX = next.x;
            npc.toY = next.y;
            npc.moving = true;
            npc.stepParity ^= 1;
            const nextDist = ndx !== 0 && ndy !== 0 ? Math.SQRT2 : 1;
            // Carry fractional overshoot seamlessly into the next tile for constant-velocity NPC motion
            const prog = leftoverDist > 0 ? Math.min(0.999, leftoverDist / nextDist) : 0;
            npc.stepProgress = prog;
            npc.x = npc.fromX + ndx * prog;
            npc.y = npc.fromY + ndy * prog;
            this.syncToStore(npc, now);
          } else {
            npc.path.length = 0;
            npc.pathIdx = 0;
            if (npc.busState === "walk_to_stop") npc.busState = "none";
            if (npc.cableState === "walk_to_tower") {
              npc.cableState = "none";
              npc.cableLineIdx = -1;
            }
            npc.pauseUntil = now + 1200 + Math.random() * 1500;
            if (arrivedThisTick) this.syncToStore(npc, now);
          }
          continue;
        }
        if (arrivedThisTick) {
          // Arrived at the curb of our chosen bus stop -> switch cleanly to waiting!
          if (npc.busState === "walk_to_stop") {
            const origStop = findBusStopById(npc.busOriginStopId);
            if (origStop && Math.hypot(origStop.dropX - npc.fromX, origStop.dropY - npc.fromY) <= 3.5) {
              npc.busState = "wait_at_stop";
              npc.busStateUntil = now + (LAP_PERIOD_SEC + 10) * 1000;
              npc.dir = vecToDir(origStop.x - npc.fromX, origStop.y - npc.fromY, npc.dir);
              this.syncToStore(npc, now);
              continue;
            }
            npc.busState = "none";
          }
          // Arrived at the foot of our chosen Kappa Cable Car tower -> wait for the next gondola!
          if (npc.cableState === "walk_to_tower") {
            const origSt = findCableStationById(npc.cableLineIdx, npc.cableOriginId);
            if (origSt && Math.hypot(origSt.dropX - npc.fromX, origSt.dropY - npc.fromY) <= 3.5) {
              npc.cableState = "wait_at_tower";
              npc.cableStateUntil = now + (getCableLinePeriod(npc.cableLineIdx) + 8) * 1000;
              npc.dir = vecToDir(origSt.x - npc.fromX, origSt.y - npc.fromY, npc.dir);
              this.syncToStore(npc, now);
              continue;
            }
            npc.cableState = "none";
            npc.cableLineIdx = -1;
          }
          this.syncToStore(npc, now);
        }

        if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
          npc.thoughtUntil = 0;
          this.syncToStore(npc, now);
        }

        if (errand) {
          if (now < errand.retryAt || pathsUsed >= MAX_PATHS_PER_TICK) continue;
          if (Math.hypot(errand.x - npc.fromX, errand.y - npc.fromY) < 0.9) continue;
          pathsUsed++;
          const goal = grid.findNearestWalkable(errand.x, errand.y, 4, npc.id);
          const way = goal && (goal.x !== npc.fromX || goal.y !== npc.fromY) ? grid.findPath(npc.fromX, npc.fromY, goal.x, goal.y, npc.id, true, 1600) : null;
          if (way && way.length > 0) {
            npc.path = way;
            npc.pathIdx = 0;
          } else errand.retryAt = now + 700;
          continue;
        }

        if (now < npc.pauseUntil) continue;

        // Timeout guard for walk_to_stop & walk_to_tower
        if (npc.busState === "walk_to_stop" && now >= npc.busStateUntil) {
          npc.busState = "none";
        }
        if (npc.cableState === "walk_to_tower" && now >= npc.cableStateUntil) {
          npc.cableState = "none";
          npc.cableLineIdx = -1;
        }

        // O(1) peer-chat lookup via grid occupancy on the 24 tiles at Manhattan distance 1..3
        if (now > npc.chatCooldownUntil && !this.mounts.has(npc.id) && npc.busState === "none" && npc.cableState === "none") {
          for (let oi = 0; oi < PEER_DX.length; oi++) {
            const occId = grid.getOccupant(npc.fromX + PEER_DX[oi], npc.fromY + PEER_DY[oi]);
            if (occId <= 0 || occId === npc.id || occId > MAX_NPC_ID) continue;
            const other = this.npcs.get(occId);
            if (!other || other.moving || other.talkWithId !== 0 || other.busState !== "none" || other.cableState !== "none") continue;
            if (now < other.chatCooldownUntil) continue;
            const skit = this.pickSkit(npc, other, dark, now);
            // Faculty at their posts and people three tiles away are only bothered when there is something to say
            if (!skit && (other.stationary || oi >= PEER_NEAR || !SMALL_TALK[npc.charId])) continue;

            let dur = 4500 + Math.random() * 3500;
            if (skit) {
              dur = 900;
              for (const l of skit.lines) dur += skitLineMs(l[1]);
              this.skitPlayedAt.set(skit, now);
              npc.skit = { skit, partnerId: other.id, hostIsA: skit.a === npc.charId, next: 0, nextAt: now };
            }
            npc.talkWithId = other.id;
            npc.talkUntil = now + dur;
            npc.dir = vecToDir(other.fromX - npc.fromX, other.fromY - npc.fromY, npc.dir);
            other.talkWithId = npc.id;
            other.talkUntil = now + dur;
            other.dir = vecToDir(npc.fromX - other.fromX, npc.fromY - other.fromY, other.dir);
            other.path.length = 0;
            other.pathIdx = 0;
            this.syncToStore(npc, now);
            this.syncToStore(other, now);
            if (skit) this.tickSkit(npc, now, onPeerChat);
            else onPeerChat?.(npc.id, npc.name, smallTalkFor(npc.charId), npc.x, npc.y);
            break;
          }
          if (npc.talkWithId !== 0) continue;
        }

        // Bound A* repaths per tick so synchronized repaths never overrun the 66ms frame budget
        if (pathsUsed >= MAX_PATHS_PER_TICK) continue;
        pathsUsed++;
        this.repathCursor = (start + k + 1) % n;

        let path: Vec2[] | null = null;
        if (npc.stationary) {
          const next = npc.beat[(Math.random() * npc.beat.length) | 0]!;
          npc.pauseUntil = now + 4_000 + Math.random() * 7_000;
          if ((next.x === npc.fromX && next.y === npc.fromY) || grid.isBlocked(next.x, next.y, npc.id)) continue;
          path = grid.findPath(npc.fromX, npc.fromY, next.x, next.y, npc.id, true, 400);
          if (!path || path.length === 0) continue;
        } else if (npc.busState === "walk_to_poi") {
          // Walk from disembark bus stop curb to final campus POI destination
          npc.busState = "none";
          const poiTarget = grid.randomWalkableNear(npc.busFinalPoiX, npc.busFinalPoiY, 3, npc.id);
          if (poiTarget.x !== npc.fromX || poiTarget.y !== npc.fromY) {
            path = grid.findPath(npc.fromX, npc.fromY, poiTarget.x, poiTarget.y, npc.id, true, 1600);
          }
        } else if (npc.cableState === "walk_to_poi") {
          // Walk from disembark cable tower deck to final campus POI destination
          npc.cableState = "none";
          const poiTarget = grid.randomWalkableNear(npc.cableFinalPoiX, npc.cableFinalPoiY, 3, npc.id);
          if (poiTarget.x !== npc.fromX || poiTarget.y !== npc.fromY) {
            path = grid.findPath(npc.fromX, npc.fromY, poiTarget.x, poiTarget.y, npc.id, true, 1600);
          }
        } else if (this.pois.length > 0 && !LOCALS[npc.charId] && Math.random() < 0.64) {
          const poi = this.pickPoi(npc, minute);
          // Multi-modal transit choice: balance between Kappa Aerial Cable Cars & Grand Campus Loop Bus!
          const preferCable = Math.random() < 0.52;
          const firstPlan = preferCable
            ? this.tryPlanCableTrip(npc, poi, grid, now, clockSec)
            : this.tryPlanBusTrip(npc, poi, grid, now, clockSec);
          if (firstPlan === "wait_here") {
            continue;
          } else if (firstPlan) {
            path = firstPlan;
          } else {
            const secondPlan = preferCable
              ? this.tryPlanBusTrip(npc, poi, grid, now, clockSec)
              : this.tryPlanCableTrip(npc, poi, grid, now, clockSec);
            if (secondPlan === "wait_here") {
              continue;
            } else if (secondPlan) {
              path = secondPlan;
            } else {
              const poiTarget = grid.randomWalkableNear(poi.x, poi.y, 3, npc.id);
              if (poiTarget.x !== npc.fromX || poiTarget.y !== npc.fromY) {
                path = grid.findPath(npc.fromX, npc.fromY, poiTarget.x, poiTarget.y, npc.id, true, 1600);
              }
            }
          }
        }
        if (!path || path.length === 0) {
          const local = LOCALS[npc.charId];
          const target = local ? grid.randomWalkableNear(local.x, local.y, local.r, npc.id) : grid.randomWalkableNear(npc.homeX, npc.homeY, 9, npc.id);
          if (target.x !== npc.fromX || target.y !== npc.fromY) {
            path = grid.findPath(npc.fromX, npc.fromY, target.x, target.y, npc.id, true, 400);
          }
        }
        if (path && path.length > 0) {
          npc.path = path;
          npc.pathIdx = 0;
          if (Math.random() < 0.3) npc.thoughtUntil = now + 2800;
          // Start the first step immediately on this tick to avoid a 1-tick hesitation
          const first = path[0];
          if (grid.claim(first.x, first.y, npc.id)) {
            npc.pathIdx = 1;
            if (npc.pathIdx >= path.length) {
              npc.path.length = 0;
              npc.pathIdx = 0;
            }
            npc.dir = vecToDir(first.x - npc.fromX, first.y - npc.fromY, npc.dir);
            npc.toX = first.x;
            npc.toY = first.y;
            npc.moving = true;
            npc.stepParity ^= 1;
            npc.stepProgress = 0;
            this.syncToStore(npc, now);
          }
        } else {
          npc.pauseUntil = now + 2000 + Math.random() * 3000;
        }
      }
  }

  private syncToStore(npc: ServerNpc, now: number): void {
    let flags: number;
    if (npc.busState === "riding") {
      const seatBits = encodeNpcBusSeatFlags(npc.busIdx, npc.busSeat);
      flags =
        FLAG_IS_NPC |
        FLAG_SITTING |
        (seatBits.rideMoto ? FLAG_RIDE_MOTO : 0) |
        (seatBits.rideBike ? FLAG_RIDE_BIKE : 0) |
        (seatBits.stepParity ? FLAG_STEP_PARITY : 0) |
        (now < npc.thoughtUntil ? FLAG_THOUGHT : 0);
    } else if (npc.cableState === "riding") {
      const cabBits = encodeNpcCableFlags(npc.cableLineIdx, npc.cableCabinIdx);
      flags =
        FLAG_IS_NPC |
        FLAG_SITTING |
        FLAG_MOVING |
        (cabBits.rideMoto ? FLAG_RIDE_MOTO : 0) |
        (cabBits.rideBike ? FLAG_RIDE_BIKE : 0) |
        (cabBits.stepParity ? FLAG_STEP_PARITY : 0) |
        (now < npc.thoughtUntil ? FLAG_THOUGHT : 0);
    } else {
      flags =
        FLAG_IS_NPC |
        (npc.moving ? FLAG_MOVING : 0) |
        (npc.stepParity ? FLAG_STEP_PARITY : 0) |
        (npc.talkWithId !== 0 ? FLAG_TALKING : 0) |
        (now < npc.thoughtUntil ? FLAG_THOUGHT : 0);
    }
    this.aoi.update(npc.id, npc.x, npc.y);
    this.store.setPose(npc.id, npc.x, npc.y, packDir(npc.dir, (this.carried.get(npc.id) ?? 0) > 0 ? Ride.Tow : (this.mounts.get(npc.id) ?? 0)), flags, npc.skinIdx);
  }
}
