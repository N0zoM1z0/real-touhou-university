import { TownGrid, Vec2 } from "../shared/grid";
import { rideSpec } from "../shared/rides";
import { Dir, vecToDir } from "../shared/protocol";
import { buzz } from "./haptics";
import { Drive, type DriveEvent, type DriveWorld } from "./drive";
import { RemoteEntity } from "./net";
import { WorldEntityDef } from "./sprites";

export type PendingInteract =
  | { kind: "npc"; entity: RemoteEntity }
  | { kind: "world"; entity: WorldEntityDef };

const MOVE_KEYS = new Set(["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"]);

export class LocalPlayer {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  // Lightyear-style decaying visual error offset for smooth server reconciliation
  visErrX = 0;
  visErrY = 0;
  dir: Dir = Dir.Down;
  moving = false;
  stepParity = 0;
  stepProgress = 0;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  path: Vec2[] = [];
  pathIdx = 0;
  private blockedWaitTicks = 0;
  private rerouteAttempts = 0;
  pending: PendingInteract | null = null;
  engagedTarget: PendingInteract | null = null;
  chatText = "";
  chatUntil = 0;
  clickRing: { x: number; y: number; ok: boolean; until: number } | null = null;
  nearbyTarget: PendingInteract | null = null;
  /** Optional 3D camera orbit yaw (radians) so WASD/Arrows follow screen-relative directions. */
  cameraYawRad = 0;

  // Riding: free movement with weight, see `drive.ts`
  readonly drive = new Drive();
  ride = 0;
  driving = false;
  /** The trick key is down. */
  trickHeld = false;
  /** Tea, lamprey and other encouragement. */
  haste = 1;
  /** The feet do not listen to the keys. Whatever carries us still does. */
  deaf = false;
  driveWorld: DriveWorld | null = null;
  onDrive: ((events: readonly DriveEvent[]) => void) | null = null;

  /** Set by the host: is this tile part of the forest that hides the campus? */
  isHiddenForest: ((x: number, y: number) => boolean) | null = null;
  onTurnedAround: (() => void) | null = null;
  /** While set, the barrier is walking you home and the keys do nothing. */
  private turnedUntil = 0;

  private keys = new Set<string>();
  private lastHoriz = 0;
  private lastVert = 0;
  private dpadDir: Vec2 = { x: 0, y: 0 };
  private moveInputVec: Vec2 = { x: 0, y: 0 };
  private readonly nearestScratch: Vec2 = { x: 0, y: 0 };
  private readonly nearbyNpcScratch: { kind: "npc"; entity: RemoteEntity } = { kind: "npc", entity: null as unknown as RemoteEntity };
  private readonly nearbyWorldScratch: { kind: "world"; entity: WorldEntityDef } = { kind: "world", entity: null as unknown as WorldEntityDef };

  constructor(spawn: Vec2, public speed = 4.2) {
    this.x = this.prevX = this.fromX = this.toX = spawn.x;
    this.y = this.prevY = this.fromY = this.toY = spawn.y;
  }

  snapTo(x: number, y: number, dir?: Dir): void {
    const rx = Math.round(x);
    const ry = Math.round(y);
    this.x = this.prevX = this.fromX = this.toX = rx;
    this.y = this.prevY = this.fromY = this.toY = ry;
    this.visErrX = 0;
    this.visErrY = 0;
    if (dir !== undefined) this.dir = dir;
    // Whoever puts us somewhere else also takes the speed away
    this.driving = false;
    this.drive.stop();
    this.moving = false;
    this.stepProgress = 0;
    this.path.length = 0;
    this.pathIdx = 0;
    this.blockedWaitTicks = 0;
    this.rerouteAttempts = 0;
  }

  /** The whole of us, some tiles to the side, in the middle of a step. Nobody should be able to tell. */
  shift(dx: number, dy = 0): void {
    this.x += dx;
    this.prevX += dx;
    this.fromX += dx;
    this.toX += dx;
    this.y += dy;
    this.prevY += dy;
    this.fromY += dy;
    this.toY += dy;
    for (const p of this.path) {
      p.x += dx;
      p.y += dy;
    }
    if (this.clickRing) {
      this.clickRing.x += dx;
      this.clickRing.y += dy;
    }
  }

  /** Place player cleanly on a sub-tile bench/chair seat (preserving exact seat slot coordinates). */
  seatAt(x: number, y: number, dir: Dir): void {
    this.x = this.prevX = this.fromX = this.toX = x;
    this.y = this.prevY = this.fromY = this.toY = y;
    this.visErrX = 0;
    this.visErrY = 0;
    this.dir = dir;
    this.driving = false;
    this.drive.stop();
    this.moving = false;
    this.stepProgress = 0;
    this.path.length = 0;
    this.pathIdx = 0;
    this.blockedWaitTicks = 0;
    this.rerouteAttempts = 0;
    this.pending = null;
    this.engagedTarget = null;
    this.driving = false;
    this.drive.stop();
  }

  /**
   * Lightyear-style visual error correction on authoritative server `BinOp.Correct`:
   * snaps canonical simulation state immediately while decaying small visual offsets (<= 4 tiles)
   * smoothly across subsequent frames so minor lag corrections never pop the sprite or camera.
   */
  correctTo(x: number, y: number, dir?: Dir): void {
    const rx = Math.round(x);
    const ry = Math.round(y);
    const curVisX = this.x + this.visErrX;
    const curVisY = this.y + this.visErrY;
    const ex = curVisX - rx;
    const ey = curVisY - ry;
    this.snapTo(rx, ry, dir);
    if (ex * ex + ey * ey <= 16) {
      this.visErrX = ex;
      this.visErrY = ey;
    }
  }

  decayVisualError(dt: number): void {
    if (this.visErrX === 0 && this.visErrY === 0) return;
    const decay = Math.exp(-dt * 16);
    this.visErrX *= decay;
    this.visErrY *= decay;
    if (Math.abs(this.visErrX) < 0.002) this.visErrX = 0;
    if (Math.abs(this.visErrY) < 0.002) this.visErrY = 0;
  }

  setPath(p: Vec2[]): void {
    this.path = p;
    this.pathIdx = 0;
    this.blockedWaitTicks = 0;
    this.rerouteAttempts = 0;
  }

  bindDpad(onStart?: (dx: number, dy: number) => void): void {
    // One thumb, which slides from arrow to arrow without coming up
    let thumb: number | null = null;
    document.querySelectorAll<HTMLButtonElement>("[data-dir]").forEach((btn) => {
      const point = (at: HTMLElement) => {
        const [dx, dy] = at.dataset.dir!.split(",").map(Number);
        if (thumb !== null && this.dpadDir.x === dx && this.dpadDir.y === dy) return;
        onStart?.(dx, dy);
        this.dpadDir.x = dx;
        this.dpadDir.y = dy;
        this.path.length = 0;
        this.pathIdx = 0;
        this.pending = null;
      };
      const stop = (e: PointerEvent) => {
        if (e.pointerId !== thumb) return;
        thumb = null;
        this.dpadDir.x = 0;
        this.dpadDir.y = 0;
      };
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        point(btn);
        thumb = e.pointerId;
        try { btn.setPointerCapture(e.pointerId); } catch {}
      });
      btn.addEventListener("pointermove", (e) => {
        if (e.pointerId !== thumb) return;
        const under = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-dir]");
        if (under) point(under);
      });
      btn.addEventListener("pointerup", stop);
      btn.addEventListener("pointercancel", stop);
      btn.addEventListener("lostpointercapture", stop);
    });
  }

  onKeyDown(key: string): boolean {
    const lower = key.toLowerCase();
    if (MOVE_KEYS.has(lower)) {
      this.keys.add(lower);
      if (lower === "arrowleft" || lower === "a") this.lastHoriz = -1;
      else if (lower === "arrowright" || lower === "d") this.lastHoriz = 1;
      else if (lower === "arrowup" || lower === "w") this.lastVert = 1;
      else if (lower === "arrowdown" || lower === "s") this.lastVert = -1;
      this.path.length = 0;
      this.pathIdx = 0;
      this.pending = null;
      return true;
    }
    return false;
  }

  /** Which way the keys or buttons point, whether or not we may go there. */
  intent(): Readonly<Vec2> {
    return this.getMoveInput(false);
  }

  /** The arrow buttons on a phone, as held. */
  get pad(): Readonly<Vec2> {
    return this.dpadDir;
  }

  onKeyUp(key: string): void {
    this.keys.delete(key.toLowerCase());
  }

  clearInput(): void {
    this.trickHeld = false;
    this.keys.clear();
    this.lastHoriz = 0;
    this.lastVert = 0;
    this.dpadDir.x = 0;
    this.dpadDir.y = 0;
  }

  /** Walk directly to a ground tile (used after dismissing dialogue by tapping outside; silent on blocked tiles). */
  walkToTile(tile: Vec2, grid: TownGrid, myId: number): boolean {
    const startX = Math.round(this.toX);
    const startY = Math.round(this.toY);
    this.pending = null;
    this.engagedTarget = null;
    const path = grid.findPath(startX, startY, tile.x, tile.y, myId, true);
    if (path && path.length > 0) {
      this.setPath(path);
      this.clickRing = { x: tile.x, y: tile.y, ok: true, until: performance.now() + 450 };
      return true;
    }
    return false;
  }

  hasActiveMotion(): boolean {
    return (
      this.driving ||
      this.moving ||
      this.path.length > 0 ||
      this.keys.size > 0 ||
      this.dpadDir.x !== 0 ||
      this.dpadDir.y !== 0
    );
  }

  handleTileClick(
    tile: Vec2,
    grid: TownGrid,
    myId: number,
    entities: Map<number, RemoteEntity>,
    interactables: WorldEntityDef[],
    onInteract: (target: PendingInteract) => void
  ): void {
    const startX = Math.round(this.toX);
    const startY = Math.round(this.toY);

    for (const ent of entities.values()) {
      if (!ent.isNpc || ent.sitting) continue;
      const tdx = tile.x - ent.x;
      const tdy = tile.y - ent.y;
      if (tdx * tdx + tdy * tdy <= 1.21) {
        const sdx = startX - ent.x;
        const sdy = startY - ent.y;
        if (sdx * sdx + sdy * sdy <= 2.56) {
          this.path.length = 0;
          this.pathIdx = 0;
          this.pending = null;
          this.dir = vecToDir(ent.x - this.x, ent.y - this.y, this.dir);
          this.engagedTarget = { kind: "npc", entity: ent };
          buzz("light");
          return;
        }
        const approach = grid.findApproachCell(startX, startY, Math.round(ent.x), Math.round(ent.y), myId);
        if (approach) {
          const p = grid.findPath(startX, startY, approach.x, approach.y, myId, true);
          if (p) {
            this.setPath(p);
            this.pending = { kind: "npc", entity: ent };
            this.engagedTarget = null;
            this.clickRing = { x: approach.x, y: approach.y, ok: true, until: performance.now() + 450 };
            buzz("light");
            return;
          }
        }
      }
    }

    for (const prop of interactables) {
      const clickRadius = (prop.interactRange ?? 1.65) > 2.0 ? 1.8 : 1.2;
      const reachRadius = Math.max(1.8, prop.interactRange ?? 1.8);
      if (this.distToWorldEntity(tile.x, tile.y, prop) <= clickRadius) {
        if (this.distToWorldEntity(startX, startY, prop) <= reachRadius) {
          onInteract({ kind: "world", entity: prop });
          return;
        }
        const approach =
          grid.findApproachCell(startX, startY, tile.x, tile.y, myId) ??
          grid.findApproachCell(startX, startY, prop.x, prop.y, myId);
        if (approach) {
          const p = grid.findPath(startX, startY, approach.x, approach.y, myId, true);
          if (p) {
            this.setPath(p);
            this.pending = { kind: "world", entity: prop };
            this.clickRing = { x: approach.x, y: approach.y, ok: true, until: performance.now() + 450 };
            buzz("light");
            return;
          }
        }
      }
    }

    this.pending = null;
    this.engagedTarget = null;
    const path = grid.findPath(startX, startY, tile.x, tile.y, myId, true);
    if (path && path.length > 0) {
      this.setPath(path);
      this.clickRing = { x: tile.x, y: tile.y, ok: true, until: performance.now() + 450 };
      buzz("light");
    } else {
      this.clickRing = { x: tile.x, y: tile.y, ok: false, until: performance.now() + 350 };
      buzz("error");
    }
  }

  stepFixed(
    fixedDt: number,
    grid: TownGrid,
    myId: number,
    locked: boolean,
    entities: Map<number, RemoteEntity>,
    onInteract: (target: PendingInteract) => void
  ): void {
    this.prevX = this.x;
    this.prevY = this.y;
    if (this.driveFixed(fixedDt, locked)) return;
    locked ||= this.deaf;
    if (!this.moving) {
      this.stepProgress = 0;
      this.startNextStep(grid, myId, locked, entities, onInteract);
    }
    if (this.moving) {
      let sdx = this.toX - this.fromX;
      let sdy = this.toY - this.fromY;
      let dist = sdx !== 0 && sdy !== 0 ? Math.SQRT2 : 1;
      this.stepProgress += (fixedDt * this.speed) / dist;
      while (this.stepProgress >= 1) {
        // Convert fractional overshoot to world distance so cardinal <-> diagonal turns preserve constant speed
        const leftoverDist = (this.stepProgress - 1) * dist;
        this.x = this.toX;
        this.y = this.toY;
        if (this.startNextStep(grid, myId, locked, entities, onInteract)) {
          sdx = this.toX - this.fromX;
          sdy = this.toY - this.fromY;
          dist = sdx !== 0 && sdy !== 0 ? Math.SQRT2 : 1;
          this.stepProgress = leftoverDist / dist;
        } else {
          this.moving = false;
          this.stepProgress = 0;
          break;
        }
      }
      if (this.moving) {
        this.x = this.fromX + (this.toX - this.fromX) * this.stepProgress;
        this.y = this.fromY + (this.toY - this.fromY) * this.stepProgress;
      }
    }
  }

  /** One step of a ride. False when there is nothing to ride, or a click is taking us somewhere tile by tile. */
  private driveFixed(dt: number, locked: boolean): boolean {
    const d = this.drive;
    const world = this.driveWorld;
    if (!world || this.ride === 0 || locked) {
      if (this.driving) this.park();
      return false;
    }
    const kd = this.deaf ? { x: 0, y: 0 } : this.getMoveInput(false);
    const pushed = kd.x !== 0 || kd.y !== 0;
    if (!this.driving) {
      if (!pushed && !this.trickHeld) return false;
      const n = this.moving ? this.speed / (Math.hypot(this.toX - this.fromX, this.toY - this.fromY) || 1) : 0;
      d.stop();
      d.start(this.x, this.y, (this.toX - this.fromX) * n, (this.toY - this.fromY) * n);
      this.driving = true;
      this.stepProgress = 0;
    }
    if (this.path.length > 0) {
      if (d.overWater) this.path.length = this.pathIdx = 0;
      else {
        this.park();
        return false;
      }
    }
    if (pushed) {
      this.dir = vecToDir(kd.x, kd.y, this.dir);
      this.engagedTarget = null;
    }
    const fx = this.dir === Dir.Right ? 1 : this.dir === Dir.Left ? -1 : 0;
    const fy = this.dir === Dir.Up ? 1 : this.dir === Dir.Down ? -1 : 0;
    d.step(dt, this.ride, kd.x, kd.y, fx, fy, this.trickHeld, world, this.haste);
    if (!d.active && !pushed) {
      // Roll to the middle of the tile, where everything else expects us
      const k = Math.min(1, dt * 9);
      d.x += (Math.round(d.x) - d.x) * k;
      d.y += (Math.round(d.y) - d.y) * k;
    }
    this.x = d.x;
    this.y = d.y;
    this.fromX = this.toX = Math.round(d.x);
    this.fromY = this.toY = Math.round(d.y);
    this.moving = d.speed > 0.4;
    this.stepProgress = (this.stepProgress + d.speed * dt * 0.6) % 1;
    if (d.events.length > 0) this.onDrive?.(d.events);
    if (this.driving && !d.active && !pushed && Math.abs(d.x - this.toX) + Math.abs(d.y - this.toY) < 0.02) this.park();
    return true;
  }

  /** Somebody ran into us. Only means anything on a ride. */
  shove(vx: number, vy: number): void {
    if (this.ride === 0) return;
    this.tug(vx, vy, false);
    // For a moment the wheels have no say in it
    this.drive.boost = Math.max(this.drive.boost, 0.22);
  }

  /** Drawn along by something, a little every frame, and free to pull the other way unless it is `towed`. */
  tug(vx: number, vy: number, towed: boolean): void {
    if (this.ride === 0) return;
    const d = this.underway();
    if (towed) d.boost = Math.max(d.boost, 0.05);
    d.vx += vx;
    d.vy += vy;
    const over = d.speed / (rideSpec(this.ride).cap - 2);
    if (over > 1) {
      d.vx /= over;
      d.vy /= over;
    }
  }

  /** Exactly that fast and that way, for this frame, whatever the keys say. */
  drift(vx: number, vy: number): void {
    if (this.ride === 0) return;
    const d = this.underway();
    d.boost = Math.max(d.boost, 0.05);
    d.vx = vx;
    d.vy = vy;
  }

  private underway(): Drive {
    const d = this.drive;
    if (!this.driving) {
      d.stop();
      d.start(this.x, this.y);
      this.driving = true;
      this.stepProgress = 0;
      this.path.length = this.pathIdx = 0;
    }
    return d;
  }

  /** Back to walking pace and whole tiles. */
  private park(): void {
    this.driving = false;
    this.drive.stop();
    this.moving = false;
    this.stepProgress = 0;
    const x = Math.round(this.x);
    const y = Math.round(this.y);
    this.visErrX += this.x - x;
    this.visErrY += this.y - y;
    this.x = this.prevX = this.fromX = this.toX = x;
    this.y = this.prevY = this.fromY = this.toY = y;
  }

  findNearby(
    locked: boolean,
    entities: Map<number, RemoteEntity>,
    interactables: WorldEntityDef[]
  ): PendingInteract | null {
    if (locked) {
      this.engagedTarget = null;
      this.nearbyTarget = null;
      return null;
    }
    if (this.engagedTarget) {
      if (this.engagedTarget.kind === "npc") {
        const live = entities.get(this.engagedTarget.entity.id);
        if (live && live.isNpc && !live.sitting) {
          const dx = live.x - this.x;
          const dy = live.y - this.y;
          if (dx * dx + dy * dy <= 3.4225) {
            this.engagedTarget.entity = live;
            this.nearbyTarget = this.engagedTarget;
            return this.nearbyTarget;
          }
        }
      }
      this.engagedTarget = null;
    }
    // Facing unit vector (Down: y-, Left: x-, Right: x+, Up: y+)
    const fdx = this.dir === Dir.Right ? 1 : this.dir === Dir.Left ? -1 : 0;
    const fdy = this.dir === Dir.Up ? 1 : this.dir === Dir.Down ? -1 : 0;

    let bestNpc: RemoteEntity | null = null;
    let bestWorld: WorldEntityDef | null = null;
    let bestScore = Infinity;
    for (const e of entities.values()) {
      if (!e.isNpc || e.sitting || e.vehicle !== 0) continue;
      const dx = e.x - this.x;
      const dy = e.y - this.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > 2.7225) continue; // 1.65^2 squared-distance early reject
      const d = Math.sqrt(d2);
      const dot = d > 0.01 ? (dx * fdx + dy * fdy) / d : 1;
      const score = d - 0.35 - (dot > 0.35 ? 0.65 : 0);
      if (score < bestScore) {
        bestScore = score;
        bestNpc = e;
        bestWorld = null;
      }
    }
    for (let i = 0; i < interactables.length; i++) {
      const prop = interactables[i];
      const maxRange = prop.interactRange ?? 1.65;
      // Fast O(1) coarse AABB reject before scanning multi-cell building footprints
      const coarse = maxRange + 8;
      if (Math.abs(prop.x - this.x) > coarse || Math.abs(prop.y - this.y) > coarse) continue;
      const nearest = this.nearestPointOnEntity(this.x, this.y, prop);
      const dx = nearest.x - this.x;
      const dy = nearest.y - this.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > maxRange * maxRange) continue;
      const d = Math.sqrt(d2);
      const dot = d > 0.01 ? (dx * fdx + dy * fdy) / d : 1;
      // Extended-range props (e.g. sailboats on the river) only engage when you are facing them!
      if (maxRange > 2.0 && dot < 0.45) continue;
      // Strongly prefer whatever is directly in front of the player's facing direction
      const score = (maxRange > 2.0 ? d * 0.4 : d) - (dot > 0.35 ? 0.85 : 0);
      if (score < bestScore) {
        bestScore = score;
        bestWorld = prop;
        bestNpc = null;
      }
    }
    if (bestNpc) {
      this.nearbyNpcScratch.entity = bestNpc;
      this.nearbyTarget = this.nearbyNpcScratch;
    } else if (bestWorld) {
      this.nearbyWorldScratch.entity = bestWorld;
      this.nearbyTarget = this.nearbyWorldScratch;
    } else {
      this.nearbyTarget = null;
    }
    return this.nearbyTarget;
  }

  private nearestPointOnEntity(px: number, py: number, e: WorldEntityDef): Vec2 {
    const out = this.nearestScratch;
    if (e.footprint && e.footprint.length > 0) {
      let bestD2 = Infinity;
      let bx = e.x;
      let by = e.y;
      for (let i = 0; i < e.footprint.length; i++) {
        const cell = e.footprint[i];
        const cx = e.x + cell[0];
        const cy = e.y + cell[1];
        const dx = cx - px;
        const dy = cy - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD2) {
          bestD2 = d2;
          bx = cx;
          by = cy;
        }
      }
      out.x = bx;
      out.y = by;
      return out;
    }
    out.x = e.x;
    out.y = e.y;
    return out;
  }

  private distToWorldEntity(px: number, py: number, e: WorldEntityDef): number {
    const pt = this.nearestPointOnEntity(px, py, e);
    return Math.hypot(pt.x - px, pt.y - py);
  }

  private getMoveInput(locked: boolean): Vec2 {
    const out = this.moveInputVec;
    if (locked || (this.turnedUntil > 0 && performance.now() < this.turnedUntil)) {
      out.x = 0;
      out.y = 0;
      return out;
    }
    let ix: number;
    let iy: number;
    if (this.dpadDir.x !== 0 || this.dpadDir.y !== 0) {
      ix = this.dpadDir.x;
      iy = this.dpadDir.y;
    } else {
      const left = this.keys.has("arrowleft") || this.keys.has("a");
      const right = this.keys.has("arrowright") || this.keys.has("d");
      const up = this.keys.has("arrowup") || this.keys.has("w");
      const down = this.keys.has("arrowdown") || this.keys.has("s");
      ix = left && right ? this.lastHoriz : right ? 1 : left ? -1 : 0;
      iy = up && down ? this.lastVert : up ? 1 : down ? -1 : 0;
    }
    if ((ix !== 0 || iy !== 0) && Math.abs(this.cameraYawRad) > 0.05) {
      // Rotate screen-space input by 3D camera yaw into world tile (x=East, y=North) coordinates.
      // Camera sits at offset (+sin(yaw), +cos(yaw)) in (X=East, Z=South), looking toward (-sin(yaw), -cos(yaw)).
      // Therefore in tile (East, North) space: screenRight = (cos(yaw), sin(yaw)), screenUp = (-sin(yaw), cos(yaw)).
      const c = Math.cos(this.cameraYawRad);
      const s = Math.sin(this.cameraYawRad);
      const wx = ix * c - iy * s;
      const wy = ix * s + iy * c;
      const len = Math.hypot(wx, wy) || 1;
      const nx = wx / len;
      const ny = wy / len;
      out.x = Math.abs(nx) >= 0.38 ? (nx > 0 ? 1 : -1) : 0;
      out.y = Math.abs(ny) >= 0.38 ? (ny > 0 ? 1 : -1) : 0;
      return out;
    }
    out.x = ix;
    out.y = iy;
    return out;
  }

  /** Nobody leaves by walking: two steps back the way you came, facing the campus. */
  private turnAround(grid: TownGrid, myId: number, dx: number, dy: number): boolean {
    this.path.length = 0;
    this.pathIdx = 0;
    for (let i = 1; i <= 2; i++) {
      const x = this.toX - dx * i, y = this.toY - dy * i;
      if (grid.isBlocked(x, y, myId)) break;
      this.path.push({ x, y });
    }
    this.pending = null;
    this.dir = vecToDir(-dx, -dy, this.dir);
    this.turnedUntil = performance.now() + 750;
    this.onTurnedAround?.();
    return false;
  }

  private startNextStep(
    grid: TownGrid,
    myId: number,
    locked: boolean,
    entities: Map<number, RemoteEntity>,
    onInteract: (target: PendingInteract) => void
  ): boolean {
    if (locked) return false;
    const kd = this.getMoveInput(locked);
    let nx = this.toX;
    let ny = this.toY;

    if (kd.x !== 0 || kd.y !== 0) {
      const candX = nx + kd.x;
      const candY = ny + kd.y;
      if (this.isHiddenForest?.(candX, candY)) return this.turnAround(grid, myId, kd.x, kd.y);
      const occId = grid.getOccupant(candX, candY);
      if (occId > 0) {
        const ent = entities.get(occId);
        if (ent && ent.isNpc) {
          // Soft-engage only: face the NPC and
          // pin the manual Talk prompt instead of auto-opening dialogue on bump.
          this.dir = vecToDir(kd.x, kd.y, this.dir);
          const alreadyEngaged = this.engagedTarget?.kind === "npc" && this.engagedTarget.entity.id === ent.id;
          this.engagedTarget = { kind: "npc", entity: ent };
          if (!alreadyEngaged) buzz("light");
          return false;
        }
      }

      if (kd.x !== 0 && kd.y !== 0) {
        if (
          !grid.isBlocked(nx + kd.x, ny + kd.y, myId) &&
          !grid.isBlocked(nx + kd.x, ny, myId) &&
          !grid.isBlocked(nx, ny + kd.y, myId)
        ) {
          nx += kd.x;
          ny += kd.y;
        } else if (!grid.isBlocked(nx + kd.x, ny, myId)) {
          nx += kd.x;
        } else if (!grid.isBlocked(nx, ny + kd.y, myId)) {
          ny += kd.y;
        } else {
          this.dir = vecToDir(kd.x, kd.y, this.dir);
          return false;
        }
      } else if (!grid.isBlocked(candX, candY, myId)) {
        nx = candX;
        ny = candY;
      } else {
        this.dir = vecToDir(kd.x, kd.y, this.dir);
        return false;
      }
    } else if (this.pathIdx < this.path.length) {
      let next = this.path[this.pathIdx];
      if (grid.isBlocked(next.x, next.y, myId)) {
        const goal = this.path[this.path.length - 1];
        // If we are already adjacent to a blocked final tile, we've effectively arrived
        if (this.pathIdx === this.path.length - 1 && Math.abs(goal.x - this.toX) <= 1 && Math.abs(goal.y - this.toY) <= 1) {
          this.path.length = 0;
          this.pathIdx = 0;
          this.blockedWaitTicks = 0;
          this.rerouteAttempts = 0;
          if (this.pending) {
            const target = this.pending;
            this.pending = null;
            if (target.kind === "npc") {
              this.dir = vecToDir(target.entity.x - this.x, target.entity.y - this.y, this.dir);
              this.engagedTarget = target;
            } else {
              onInteract(target);
            }
          }
          return false;
        }

        // Dynamic A* detour with exponential backoff (ticks 0, 16, 40, 72 at 60 Hz) & local search before full-map fallback
        const retryNow =
          this.blockedWaitTicks === 0 ||
          this.blockedWaitTicks === 16 ||
          this.blockedWaitTicks === 40 ||
          this.blockedWaitTicks === 72;
        if (this.rerouteAttempts < 6 && retryNow) {
          this.rerouteAttempts++;
          const targetGoal = grid.isBlocked(goal.x, goal.y, myId)
            ? grid.findNearestWalkable(goal.x, goal.y, 4, myId)
            : goal;
          if (targetGoal) {
            const detour =
              grid.findPath(this.toX, this.toY, targetGoal.x, targetGoal.y, myId, true, 400) ??
              grid.findPath(this.toX, this.toY, targetGoal.x, targetGoal.y, myId, true, grid.width * grid.height);
            if (detour && detour.length > 0) {
              this.path = detour;
              this.pathIdx = 0;
              this.blockedWaitTicks = 0;
              next = this.path[0];
            }
          }
        }

        // Still blocked (e.g., temporary 1-tile bottleneck): pause briefly and retry before giving up
        if (grid.isBlocked(next.x, next.y, myId)) {
          this.blockedWaitTicks++;
          if (this.blockedWaitTicks > 90) {
            this.path.length = 0;
            this.pathIdx = 0;
            this.blockedWaitTicks = 0;
            this.rerouteAttempts = 0;
          }
          return false;
        }
      }
      this.blockedWaitTicks = 0;
      this.pathIdx++;
      if (this.pathIdx >= this.path.length) {
        this.path.length = 0;
        this.pathIdx = 0;
        this.rerouteAttempts = 0;
      }
      nx = next.x;
      ny = next.y;
    } else {
      if (this.pending) {
        const target = this.pending;
        this.pending = null;
        if (target.kind === "npc") {
          this.dir = vecToDir(target.entity.x - this.x, target.entity.y - this.y, this.dir);
          this.engagedTarget = target;
        } else {
          onInteract(target);
        }
      }
      return false;
    }

    this.engagedTarget = null;
    this.dir = vecToDir(nx - this.toX, ny - this.toY, this.dir);
    this.fromX = this.toX;
    this.fromY = this.toY;
    this.toX = nx;
    this.toY = ny;
    this.moving = true;
    this.stepParity ^= 1;
    return true;
  }
}
