/**
 * Server-authoritative indoor NPCs (tour guides, librarians, campus police...).
 *
 * Deliberately simpler than the outdoor `NpcSystem`: each NPC either stands at its post or walks a
 * fixed patrol loop (A*-expanded once at init) at a stroll, pausing at every waypoint. Idle NPCs turn
 * toward nearby players, stop and face whoever talks to them, and now and then say an ambient line
 * when someone is around. The room engine owns the ECS pose, spatial hash and chat delivery and plugs
 * in through `IndoorNpcHooks`.
 */
import { TownGrid, Vec2 } from "./grid";
import { InteriorNpcDef } from "./interiors";
import { Dir, FLAG_IS_NPC, FLAG_MOVING, FLAG_STEP_PARITY, FLAG_TALKING, vecToDir } from "./protocol";

/** Indoor NPC entity IDs live in the upper part of the NPC ID space (outdoor NPCs count up from 1). */
export const FIRST_INDOOR_NPC_ID = 3072;
export const MAX_INDOOR_NPC_ID = 4095;

export const INDOOR_NPC_WALK_SPEED = 1.3; // tiles / s (a stroll; outdoor NPCs walk at ~2.2)
const WAYPOINT_PAUSE_MS = 3200;
const BLOCKED_RETRY_MS = 700;
const FACE_RADIUS = 2.6;
const FACE_CHECK_MS = 450;
const LINE_RADIUS = 7;
const TALK_TIMEOUT_MS = 60_000;

export interface IndoorNpc {
  id: number;
  def: InteriorNpcDef;
  roomId: string;
  /** Off duty: out on campus instead (see presence.ts). */
  absent: boolean;
  name: string;
  skinIdx: number;
  x: number;
  y: number;
  dir: Dir;
  homeDir: Dir;
  cellX: number;
  cellY: number;
  /** Expanded tile loop through the patrol waypoints (empty = stationary). */
  route: Vec2[];
  /** Indices into `route` that are authored waypoints (pause there). */
  waypointAt: Set<number>;
  routeIdx: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  stepT: number;
  moving: boolean;
  stepParity: boolean;
  waitUntil: number;
  talkWithId: number;
  talkUntil: number;
  nextFaceCheck: number;
  lastFacedAt: number;
  nextLineAt: number;
  lineCursor: number;
}

export interface IndoorNpcHooks {
  /** Grid of the NPC's room (for claims and blocking checks). */
  gridFor(roomId: string): TownGrid;
  /** Nearest active player in the room within `radius` tiles, if any. */
  nearestPlayer(roomId: string, x: number, y: number, radius: number): { x: number; y: number } | null;
  /** Position of a specific player in the room (talk partner), if still there. */
  playerPos(roomId: string, playerId: number): { x: number; y: number } | null;
  /** Publish pose/flags (ECS + spatial hash). */
  sync(npc: IndoorNpc, flags: number): void;
  /** Deliver an ambient line as chat to players who can see the NPC. */
  say(npc: IndoorNpc, text: string): void;
}

export class IndoorNpcSystem {
  readonly npcs = new Map<number, IndoorNpc>();
  readonly list: IndoorNpc[] = [];

  /**
   * (Re)create NPCs for the given rooms. `skinIndexOf` maps a sprite to the shared skin table.
   * Positions are claimed on each room grid; invalid posts fall back to the nearest walkable tile.
   */
  init(
    rooms: Array<{ roomId: string; npcs: InteriorNpcDef[] }>,
    hooks: IndoorNpcHooks,
    skinIndexOf: (sprite: string) => number,
    now: number
  ): void {
    this.npcs.clear();
    this.list.length = 0;
    let nextId = FIRST_INDOOR_NPC_ID;
    for (const room of rooms) {
      const grid = hooks.gridFor(room.roomId);
      for (const def of room.npcs) {
        if (nextId > MAX_INDOOR_NPC_ID) return;
        const id = nextId++;
        const post =
          grid.isWalkable(def.x, def.y) && !grid.isBlocked(def.x, def.y, id)
            ? { x: def.x, y: def.y }
            : (grid.findNearestWalkable(def.x, def.y, 6, id) ?? { x: def.x, y: def.y });
        const { route, waypointAt } = this.expandPatrol(grid, post, def.patrol ?? []);
        const homeDir = ((def.dir ?? 0) & 3) as Dir;
        const npc: IndoorNpc = {
          id,
          def,
          roomId: room.roomId,
          absent: false,
          name: def.name,
          skinIdx: skinIndexOf(def.sprite),
          x: post.x,
          y: post.y,
          dir: homeDir,
          homeDir,
          cellX: post.x,
          cellY: post.y,
          route,
          waypointAt,
          // The loop ends back at the post, so the NPC starts "standing on" the last route tile
          routeIdx: Math.max(0, route.length - 1),
          fromX: post.x,
          fromY: post.y,
          toX: post.x,
          toY: post.y,
          stepT: 1,
          moving: false,
          stepParity: false,
          waitUntil: now + 1500 + ((id * 977) % 2500),
          talkWithId: 0,
          talkUntil: 0,
          nextFaceCheck: now,
          lastFacedAt: 0,
          nextLineAt: now + 12_000 + ((id * 7919) % 20_000),
          lineCursor: (id * 31) % Math.max(1, def.lines?.length ?? 1),
        };
        grid.claim(post.x, post.y, id);
        this.npcs.set(id, npc);
        this.list.push(npc);
        hooks.sync(npc, this.flagsOf(npc));
      }
    }
  }

  /** Go off duty or come back to the post. The caller removes the entity from view and checks nobody is in the room. */
  setAbsent(npc: IndoorNpc, absent: boolean, hooks: IndoorNpcHooks, now: number): void {
    if (npc.absent === absent) return;
    npc.absent = absent;
    const grid = hooks.gridFor(npc.roomId);
    grid.release(npc.cellX, npc.cellY, npc.id);
    npc.moving = false;
    npc.talkWithId = 0;
    npc.talkUntil = 0;
    if (absent) return;
    const post = grid.claim(npc.def.x, npc.def.y, npc.id) ? { x: npc.def.x, y: npc.def.y } : (grid.findNearestWalkable(npc.def.x, npc.def.y, 6, npc.id) ?? npc.def);
    grid.claim(post.x, post.y, npc.id);
    npc.x = npc.fromX = npc.toX = npc.cellX = post.x;
    npc.y = npc.fromY = npc.toY = npc.cellY = post.y;
    npc.routeIdx = Math.max(0, npc.route.length - 1);
    npc.dir = npc.homeDir;
    npc.waitUntil = now + 2_000;
    hooks.sync(npc, this.flagsOf(npc));
  }

  /** Expand authored waypoints into a closed tile loop starting at `post`. */
  private expandPatrol(grid: TownGrid, post: Vec2, waypoints: Vec2[]): { route: Vec2[]; waypointAt: Set<number> } {
    const route: Vec2[] = [];
    const waypointAt = new Set<number>();
    const stops = waypoints.filter((w) => grid.isWalkable(w.x, w.y));
    if (stops.length === 0) return { route, waypointAt };
    const loop = [post, ...stops];
    for (let i = 0; i < loop.length; i++) {
      const a = loop[i];
      const b = loop[(i + 1) % loop.length];
      if (a.x === b.x && a.y === b.y) continue;
      // `id` = 0: plan against static walls only (other NPCs/players are handled at step time)
      const path = grid.findPath(a.x, a.y, b.x, b.y, 0, false, grid.width * grid.height);
      if (!path || path.length === 0) return { route: [], waypointAt: new Set() };
      for (const p of path) route.push({ x: p.x, y: p.y });
      waypointAt.add(route.length - 1);
    }
    return { route, waypointAt };
  }

  private flagsOf(npc: IndoorNpc): number {
    return (
      FLAG_IS_NPC |
      (npc.moving ? FLAG_MOVING : 0) |
      (npc.stepParity ? FLAG_STEP_PARITY : 0) |
      (npc.talkWithId !== 0 ? FLAG_TALKING : 0)
    );
  }

  /** Start/stop a conversation. Returns false if the NPC does not exist. */
  setPlayerTalk(npcId: number, playerId: number, playerX: number, playerY: number, active: boolean, now: number, hooks: IndoorNpcHooks): boolean {
    const npc = this.npcs.get(npcId);
    if (!npc || npc.absent) return false;
    if (active) {
      npc.talkWithId = playerId;
      npc.talkUntil = now + TALK_TIMEOUT_MS;
      if (!npc.moving) npc.dir = vecToDir(playerX - npc.x, playerY - npc.y, npc.dir);
    } else if (npc.talkWithId === playerId) {
      npc.talkWithId = 0;
      npc.talkUntil = 0;
      npc.waitUntil = Math.max(npc.waitUntil, now + 1200);
    } else {
      return true;
    }
    hooks.sync(npc, this.flagsOf(npc));
    return true;
  }

  releasePlayerTalk(npcId: number, playerId: number, now: number, hooks: IndoorNpcHooks): void {
    this.setPlayerTalk(npcId, playerId, 0, 0, false, now, hooks);
  }

  /**
   * Claim the next route tile and start walking to it, `carry` tiles already along (leftover from the step
   * just finished). Returns false (and retries later) when the tile is taken.
   */
  private startStep(npc: IndoorNpc, now: number, hooks: IndoorNpcHooks, carry: number): boolean {
    const nextIdx = (npc.routeIdx + 1) % npc.route.length;
    const next = npc.route[nextIdx];
    const grid = hooks.gridFor(npc.roomId);
    if (grid.isBlocked(next.x, next.y, npc.id) || !grid.isWalkable(next.x, next.y)) {
      npc.waitUntil = now + BLOCKED_RETRY_MS;
      return false;
    }
    grid.release(npc.cellX, npc.cellY, npc.id);
    grid.claim(next.x, next.y, npc.id);
    npc.cellX = next.x;
    npc.cellY = next.y;
    npc.fromX = npc.x;
    npc.fromY = npc.y;
    npc.toX = next.x;
    npc.toY = next.y;
    const len = Math.hypot(next.x - npc.x, next.y - npc.y) || 1;
    npc.stepT = Math.min(0.95, carry / len);
    npc.x = npc.fromX + (npc.toX - npc.fromX) * npc.stepT;
    npc.y = npc.fromY + (npc.toY - npc.fromY) * npc.stepT;
    npc.moving = true;
    npc.stepParity = !npc.stepParity;
    npc.routeIdx = nextIdx;
    npc.dir = vecToDir(next.x - npc.fromX, next.y - npc.fromY, npc.dir);
    return true;
  }

  tick(dt: number, now: number, hooks: IndoorNpcHooks): void {
    for (let i = 0; i < this.list.length; i++) {
      const npc = this.list[i];
      if (npc.absent) continue;
      let changed = false;

      if (npc.talkWithId !== 0) {
        const partner = hooks.playerPos(npc.roomId, npc.talkWithId);
        if (!partner || now > npc.talkUntil) {
          npc.talkWithId = 0;
          npc.talkUntil = 0;
          changed = true;
        } else if (!npc.moving) {
          const d = vecToDir(partner.x - npc.x, partner.y - npc.y, npc.dir);
          if (d !== npc.dir) {
            npc.dir = d;
            changed = true;
          }
        }
      }

      if (npc.moving) {
        // Finish the current step even while talking so tiles never stay double-claimed. Progress is in
        // tiles (diagonals take longer), and a finished step chains straight into the next one in the same
        // tick with the leftover distance, so a walking NPC never stalls (or drops FLAG_MOVING) between tiles.
        const len = Math.hypot(npc.toX - npc.fromX, npc.toY - npc.fromY) || 1;
        npc.stepT += (dt * INDOOR_NPC_WALK_SPEED) / len;
        if (npc.stepT >= 1) {
          const carry = (npc.stepT - 1) * len;
          npc.moving = false;
          npc.x = npc.toX;
          npc.y = npc.toY;
          if (npc.waypointAt.has(npc.routeIdx)) npc.waitUntil = now + WAYPOINT_PAUSE_MS;
          else if (npc.talkWithId === 0 && npc.route.length > 0 && now >= npc.waitUntil) this.startStep(npc, now, hooks, carry);
        } else {
          npc.x = npc.fromX + (npc.toX - npc.fromX) * npc.stepT;
          npc.y = npc.fromY + (npc.toY - npc.fromY) * npc.stepT;
        }
        changed = true;
      } else if (npc.talkWithId === 0 && npc.route.length > 0 && now >= npc.waitUntil) {
        if (this.startStep(npc, now, hooks, 0)) changed = true;
      }

      // Idle: turn toward a nearby player, drift back to the post's facing after a while
      if (!npc.moving && npc.talkWithId === 0 && now >= npc.nextFaceCheck) {
        npc.nextFaceCheck = now + FACE_CHECK_MS;
        const p = hooks.nearestPlayer(npc.roomId, npc.x, npc.y, FACE_RADIUS);
        if (p) {
          const d = vecToDir(p.x - npc.x, p.y - npc.y, npc.dir);
          npc.lastFacedAt = now;
          if (d !== npc.dir) {
            npc.dir = d;
            changed = true;
          }
        } else if (npc.route.length === 0 && npc.dir !== npc.homeDir && now - npc.lastFacedAt > 4000) {
          npc.dir = npc.homeDir;
          changed = true;
        }
      }

      const lines = npc.def.lines;
      if (lines && lines.length > 0 && now >= npc.nextLineAt) {
        npc.nextLineAt = now + 25_000 + ((npc.id * 2654435761) >>> 0) % 20_000;
        if (npc.talkWithId === 0 && hooks.nearestPlayer(npc.roomId, npc.x, npc.y, LINE_RADIUS)) {
          hooks.say(npc, lines[npc.lineCursor % lines.length]);
          npc.lineCursor++;
        }
      }

      if (changed) hooks.sync(npc, this.flagsOf(npc));
    }
  }
}
