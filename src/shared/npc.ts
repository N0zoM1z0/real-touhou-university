/**
 * Server-authoritative NPC simulation (spawning, wandering, POI commuting, peer chat, player talk state).
 * Runs under cooperative gas metering with O(1) grid-based peer lookup and bounded per-tick A*.
 */
import { WorldStore } from "./ecs";
import { TownGrid, Vec2, WorldData } from "./grid";
import {
  Dir,
  FLAG_IS_NPC,
  FLAG_MOVING,
  FLAG_STEP_PARITY,
  FLAG_TALKING,
  FLAG_THOUGHT,
  PlayerMeta,
  vecToDir,
} from "./protocol";
import { SpatialHash } from "./spatial";

export const MAX_NPC_ID = 4095;
const MAX_PATHS_PER_TICK = 4;

// All 12 grid offsets at Manhattan distance 1 or 2 for O(1) peer-chat lookup
const PEER_DX = new Int8Array([1, -1, 0, 0, 2, -2, 0, 0, 1, 1, -1, -1]);
const PEER_DY = new Int8Array([0, 0, 1, -1, 0, 0, 2, -2, 1, -1, 1, -1]);

export interface NpcPoi {
  name: string;
  x: number;
  y: number;
}

export interface NpcConfigData {
  playableSkins: Array<{ id: string; name: string; sprite: string }>;
  fixedNpcs: Array<{ id: string; name: string; x: number; y: number; facing: [number, number]; sprite: string; dialogue: string }>;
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

const AMBIENT_PEER_CHAT_LINES = [
  "Heading to Misty Lake Library before Patchouli locks the stacks!",
  "Did you see Marisa's Master Spark test over Seven-Day Lab?",
  "Yakumo Gap Express was on time—slightly BEFORE I stepped in!",
  "Grabbing grilled lamprey skewers at Mystia's Night Sparrow!",
  "Watch your hitbox inside Boundary Hall's Danmaku Practicum!",
  "Crossing Vermilion Bridge—lovely sakura breeze over Misty Lake.",
  "Studying for Dean Keine's History exam at Hieda Hall.",
  "Nitori hooked up a genuine th08-web terminal in Kappa Workshop!",
  "Wait—did Cirno really freeze the southern pier again?!",
  "Meet you at Eientei Clinic for Hourai Herbal Tea!",
  "Aya already printed tomorrow's Bunbunmaru headline...",
  "Reimu moved the Hakurei repair box back to the shrine again!",
  "Passing through the Bamboo Forest—stay on the lantern path!",
  "Have you climbed to the Boundary Hall Spire Overlook yet?",
];

export interface ServerNpc {
  id: number;
  name: string;
  skinIdx: number;
  dialogue: string;
  stationary: boolean;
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
}

export class NpcSystem {
  readonly npcs = new Map<number, ServerNpc>();
  private npcList: ServerNpc[] = [];
  private cachedMetaList: PlayerMeta[] | null = null;
  private repathCursor = 0;
  npcSpeed = 2.2;
  pois: NpcPoi[] = [];

  constructor(
    private store: WorldStore,
    private aoi: SpatialHash
  ) {}

  get count(): number {
    return this.npcs.size;
  }

  init(world: WorldData, config: NpcConfigData, grid: TownGrid, now = performance.now()): void {
    this.npcSpeed = config.tuning?.npcSpeed ?? 2.2;
    this.npcList.length = 0;
    this.cachedMetaList = null;
    this.repathCursor = 0;
    this.pois = config.pois ? [...config.pois] : [];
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
        skinIdx,
        dialogue: fn.dialogue,
        stationary: true,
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
      let cell: Vec2 | null = null;
      for (let attempt = 0; attempt < 60; attempt++) {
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
        skinIdx,
        dialogue: w.dialogue,
        stationary: false,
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
        chatCooldownUntil: 0,
      };
      this.npcs.set(id, npc);
      this.npcList.push(npc);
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
    if (!npc) return false;
    if (active) {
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

  tick(
    dt: number,
    now: number,
    grid: TownGrid,
    onPeerChat?: (id: number, name: string, text: string, x: number, y: number) => void
  ): void {
    const list = this.npcList;
    const n = list.length;
    if (n === 0) return;

    // Zero-allocation cooperative gas-metered loop (40k steps / 12ms budget)
    let stepsLeft = 40000;
    const deadline = n >= 64 ? performance.now() + 12 : Infinity;
    const speed = this.npcSpeed;
    let pathsUsed = 0;
    const start = this.repathCursor % n;

    for (let k = 0; k < n; k++) {
      if (--stepsLeft <= 0 || ((stepsLeft & 255) === 0 && deadline !== Infinity && performance.now() > deadline)) break;
      const npc = list[(start + k) % n];

        if (npc.talkWithId !== 0) {
          if (npc.talkUntil > 0 && now >= npc.talkUntil) {
            npc.talkWithId = 0;
            npc.talkUntil = 0;
            npc.chatCooldownUntil = now + 12000;
            if (npc.stationary) npc.dir = npc.restDir;
            this.syncToStore(npc, now);
          }
          continue;
        }
        if (npc.stationary) continue;

        let arrivedThisTick = false;
        let leftoverDist = 0;
        if (npc.moving) {
          const dx = npc.toX - npc.fromX;
          const dy = npc.toY - npc.fromY;
          const dist = dx !== 0 && dy !== 0 ? Math.SQRT2 : 1;
          npc.stepProgress += (dt * speed) / dist;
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
            npc.pauseUntil = now + 1200 + Math.random() * 1500;
            if (arrivedThisTick) this.syncToStore(npc, now);
          }
          continue;
        }
        if (arrivedThisTick) this.syncToStore(npc, now);

        if (npc.thoughtUntil > 0 && now >= npc.thoughtUntil) {
          npc.thoughtUntil = 0;
          this.syncToStore(npc, now);
        }

        if (now < npc.pauseUntil) continue;

        // O(1) peer-chat lookup via grid occupancy on the 12 tiles at Manhattan distance 1..2
        if (now > npc.chatCooldownUntil) {
          for (let oi = 0; oi < 12; oi++) {
            const occId = grid.getOccupant(npc.fromX + PEER_DX[oi], npc.fromY + PEER_DY[oi]);
            if (occId <= npc.id || occId > MAX_NPC_ID) continue;
            const other = this.npcs.get(occId);
            if (!other || other.stationary || other.moving || other.talkWithId !== 0) continue;
            if (now < other.chatCooldownUntil) continue;

            const dur = 4500 + Math.random() * 3500;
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
            if (onPeerChat) {
              const line = AMBIENT_PEER_CHAT_LINES[Math.floor(Math.random() * AMBIENT_PEER_CHAT_LINES.length)];
              onPeerChat(npc.id, npc.name, line, npc.x, npc.y);
            }
            break;
          }
          if (npc.talkWithId !== 0) continue;
        }

        // Bound A* repaths per tick so synchronized repaths never overrun the 66ms frame budget
        if (pathsUsed >= MAX_PATHS_PER_TICK) continue;
        pathsUsed++;
        this.repathCursor = (start + k + 1) % n;

        let path: Vec2[] | null = null;
        if (this.pois.length > 0 && Math.random() < 0.55) {
          const poi = this.pois[Math.floor(Math.random() * this.pois.length)];
          const poiTarget = grid.randomWalkableNear(poi.x, poi.y, 3, npc.id);
          if (poiTarget.x !== npc.fromX || poiTarget.y !== npc.fromY) {
            path = grid.findPath(npc.fromX, npc.fromY, poiTarget.x, poiTarget.y, npc.id, true, 1600);
          }
        }
        if (!path || path.length === 0) {
          const target = grid.randomWalkableNear(npc.homeX, npc.homeY, 9, npc.id);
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
    const flags =
      FLAG_IS_NPC |
      (npc.moving ? FLAG_MOVING : 0) |
      (npc.stepParity ? FLAG_STEP_PARITY : 0) |
      (npc.talkWithId !== 0 ? FLAG_TALKING : 0) |
      (now < npc.thoughtUntil ? FLAG_THOUGHT : 0);
    this.aoi.update(npc.id, npc.x, npc.y);
    this.store.setPose(npc.id, npc.x, npc.y, npc.dir, flags, npc.skinIdx);
  }
}
