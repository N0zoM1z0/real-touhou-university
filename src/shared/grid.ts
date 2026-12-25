export interface Vec2 {
  x: number;
  y: number;
}

export interface WorldProp {
  id: string;
  name: string;
  x: number;
  y: number;
  text: string;
}

export interface FixedNpcDef {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: [number, number];
  sprite: string;
  dialogue: string;
}

export interface WorldData {
  name: string;
  tileSize: number;
  origin: Vec2;
  width: number;
  height: number;
  spawn: Vec2;
  props: WorldProp[];
  fixedNpcs: FixedNpcDef[];
  walkableRows: string[];
  /** "~" for water, its banks and bridge rails. */
  waterRows?: string[];
}

// Static 8-way direction table for zero-allocation A* neighbor expansion
const DIR_DX = new Int8Array([1, -1, 0, 0, 1, 1, -1, -1]);
const DIR_DY = new Int8Array([0, 0, 1, -1, 1, -1, 1, -1]);
const DIR_COST = new Int8Array([10, 10, 10, 10, 14, 14, 14, 14]);
const APPROACH_DX = new Int8Array([0, 0, -1, 1]);
const APPROACH_DY = new Int8Array([-1, 1, 0, 0]);

export class TownGrid {
  readonly originX: number;
  readonly originY: number;
  readonly width: number;
  readonly height: number;
  readonly tileSize: number;
  readonly walkable: Uint8Array;
  readonly water: Uint8Array;
  readonly occupant: Int32Array; // 0 = empty, >0 = entity ID
  readonly walkableList: Vec2[] = [];

  /** Trodden by many feet, and a little easier to walk on. */
  private readonly worn: Uint8Array;
  private wornTiles = 0;

  private gScore: Int32Array;
  private cameFrom: Int32Array;
  // Unified open/closed stamp array (open = st, closed = st + 1): halves A* stamp L1 footprint
  private nodeStamp: Int32Array;
  private heapIdx: Int32Array;
  private heapF: Int32Array;
  private dirOff: Int32Array;
  private claimedMark: Uint8Array;
  private stamp = 0;

  constructor(data: WorldData) {
    this.originX = data.origin.x;
    this.originY = data.origin.y;
    this.width = data.width;
    this.height = data.height;
    this.tileSize = data.tileSize;
    const total = this.width * this.height;
    this.walkable = new Uint8Array(total);
    this.water = new Uint8Array(total);
    this.occupant = new Int32Array(total);
    this.claimedMark = new Uint8Array(total);
    this.worn = new Uint8Array(total);
    this.gScore = new Int32Array(total);
    this.cameFrom = new Int32Array(total);
    this.nodeStamp = new Int32Array(total);
    const heapCap = Math.max(256, total);
    this.heapIdx = new Int32Array(heapCap);
    this.heapF = new Int32Array(heapCap);
    const w = this.width;
    this.dirOff = new Int32Array([1, -1, w, -w, w + 1, -w + 1, w - 1, -w - 1]);

    for (let row = 0; row < this.height; row++) {
      const line = data.walkableRows[row] ?? "";
      const wet = data.waterRows?.[row] ?? "";
      const y = this.originY + (this.height - 1 - row);
      for (let col = 0; col < this.width; col++) {
        if (wet[col] === "~") this.water[this.toIndex(this.originX + col, y)] = 1;
        if (line[col] === "#") {
          const x = this.originX + col;
          const idx = this.toIndex(x, y);
          this.walkable[idx] = 1;
          this.walkableList.push({ x, y });
        }
      }
    }
  }

  inBounds(x: number, y: number): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    return lx >= 0 && lx < this.width && ly >= 0 && ly < this.height;
  }

  toIndex(x: number, y: number): number {
    return (Math.round(y) - this.originY) * this.width + (Math.round(x) - this.originX);
  }

  /** On the map at all. */
  has(x: number, y: number): boolean {
    return x >= this.originX && y >= this.originY && x < this.originX + this.width && y < this.originY + this.height;
  }

  isWalkable(x: number, y: number): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return false;
    return this.walkable[ly * this.width + lx] === 1;
  }

  /** A house has sat down here, or has got up. */
  cover(tiles: ReadonlyArray<{ readonly x: number; readonly y: number }>, on: boolean): void {
    for (const t of tiles) {
      if (!this.inBounds(t.x, t.y)) continue;
      const i = this.toIndex(t.x, t.y), was = this.walkable[i] === 1;
      if (was !== on) continue;
      this.walkable[i] = on ? 0 : 1;
      const at = this.walkableList.findIndex((p) => p.x === t.x && p.y === t.y);
      if (on && at >= 0) this.walkableList.splice(at, 1);
      else if (!on && at < 0) this.walkableList.push({ x: t.x, y: t.y });
    }
  }

  isWater(x: number, y: number): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return false;
    return this.water[ly * this.width + lx] === 1;
  }

  getOccupant(x: number, y: number): number {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return 0;
    return this.occupant[ly * this.width + lx];
  }

  /** Somebody else is standing there, whatever there is to stand on. */
  isTaken(x: number, y: number, selfId = 0): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return true;
    const occ = this.occupant[ly * this.width + lx];
    return occ !== 0 && occ !== selfId;
  }

  isBlocked(x: number, y: number, selfId = 0): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return true;
    const idx = ly * this.width + lx;
    if (this.walkable[idx] === 0) return true;
    const occ = this.occupant[idx];
    return occ !== 0 && occ !== selfId;
  }

  private claimedIndices: number[] = [];

  claim(x: number, y: number, entityId: number): boolean {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return false;
    const idx = ly * this.width + lx;
    if (this.walkable[idx] === 0) return false;
    const cur = this.occupant[idx];
    if (cur !== 0 && cur !== entityId) return false;
    if (entityId !== 0 && this.claimedMark[idx] === 0) {
      this.claimedMark[idx] = 1;
      this.claimedIndices.push(idx);
    }
    this.occupant[idx] = entityId;
    return true;
  }

  release(x: number, y: number, entityId: number): void {
    const lx = Math.round(x) - this.originX;
    const ly = Math.round(y) - this.originY;
    if (lx < 0 || lx >= this.width || ly < 0 || ly >= this.height) return;
    const idx = ly * this.width + lx;
    if (this.occupant[idx] === entityId) this.occupant[idx] = 0;
  }

  clearOccupants(): void {
    const occ = this.occupant;
    const mark = this.claimedMark;
    const claimed = this.claimedIndices;
    for (let i = 0; i < claimed.length; i++) {
      const idx = claimed[i];
      occ[idx] = 0;
      mark[idx] = 0;
    }
    claimed.length = 0;
  }

  tileToPixel(tx: number, ty: number): Vec2 {
    const maxY = this.originY + this.height - 1;
    return {
      x: (tx - this.originX + 0.5) * this.tileSize,
      y: (maxY - ty + 0.5) * this.tileSize,
    };
  }

  pixelToTile(px: number, py: number): Vec2 {
    const maxY = this.originY + this.height - 1;
    return {
      x: Math.floor(px / this.tileSize) + this.originX,
      y: maxY - Math.floor(py / this.tileSize),
    };
  }

  randomWalkableNear(cx: number, cy: number, radius = 6, selfId = 0): Vec2 {
    const span = radius * 2 + 1;
    for (let attempt = 0; attempt < 50; attempt++) {
      const dx = Math.floor(Math.random() * span) - radius;
      const dy = Math.floor(Math.random() * span) - radius;
      if (!this.isBlocked(cx + dx, cy + dy, selfId)) {
        return { x: cx + dx, y: cy + dy };
      }
    }
    if (!this.isBlocked(cx, cy, selfId)) return { x: cx, y: cy };
    return this.walkableList[Math.floor(Math.random() * this.walkableList.length)] ?? { x: 0, y: 0 };
  }

  /** Deterministic expanding-ring search for the closest walkable tile (ideal for map clicks on buildings/water). */
  findNearestWalkable(cx: number, cy: number, maxRadius = 8, selfId = 0): Vec2 | null {
    const rx = Math.round(cx);
    const ry = Math.round(cy);
    if (!this.isBlocked(rx, ry, selfId)) return { x: rx, y: ry };
    let bestX = 0;
    let bestY = 0;
    let bestD2 = Infinity;
    for (let r = 1; r <= maxRadius; r++) {
      for (let dx = -r; dx <= r; dx++) {
        for (let dy = -r; dy <= r; dy++) {
          if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
          const nx = rx + dx;
          const ny = ry + dy;
          if (this.isBlocked(nx, ny, selfId)) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD2) {
            bestD2 = d2;
            bestX = nx;
            bestY = ny;
          }
        }
      }
      if (bestD2 < Infinity) return { x: bestX, y: bestY };
    }
    return null;
  }

  /** Pick closest walkable unoccupied neighbor adjacent to target (tx, ty) */
  findApproachCell(fromX: number, fromY: number, tx: number, ty: number, selfId = 0): Vec2 | null {
    let bestX = 0;
    let bestY = 0;
    let bestDistSq = Infinity;
    for (let i = 0; i < 4; i++) {
      const nx = tx + APPROACH_DX[i];
      const ny = ty + APPROACH_DY[i];
      if (this.isBlocked(nx, ny, selfId)) continue;
      const dx = nx - fromX;
      const dy = ny - fromY;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestX = nx;
        bestY = ny;
      }
    }
    return bestDistSq < Infinity ? { x: bestX, y: bestY } : null;
  }

  /** From now on people prefer to walk on this tile (or not any more). */
  wear(idx: number, on: boolean): void {
    if (idx < 0 || idx >= this.worn.length || (this.worn[idx] === 1) === on) return;
    this.worn[idx] = on ? 1 : 0;
    this.wornTiles += on ? 1 : -1;
  }

  /** 8-way A* with corner-cutting prevention, zero per-call heap allocations & inlined bounds */
  findPath(
    startX: number,
    startY: number,
    goalX: number,
    goalY: number,
    selfId = 0,
    respectOccupancy = true,
    maxExpanded = Math.max(1500, Math.floor(this.width * this.height * 0.65)),
    /** Paths or no paths, straight there. */
    direct = this.wornTiles === 0
  ): Vec2[] | null {
    const sx = Math.round(startX);
    const sy = Math.round(startY);
    const gx = Math.round(goalX);
    const gy = Math.round(goalY);
    const ox = this.originX;
    const oy = this.originY;
    const w = this.width;
    const h = this.height;
    const slx = sx - ox;
    const sly = sy - oy;
    const glx = gx - ox;
    const gly = gy - oy;
    if (slx < 0 || slx >= w || sly < 0 || sly >= h) return null;
    if (glx < 0 || glx >= w || gly < 0 || gly >= h) return null;

    const walkable = this.walkable;
    const occupant = this.occupant;
    const goalIdx = gly * w + glx;
    if (walkable[goalIdx] === 0) return null;
    if (respectOccupancy) {
      const occ = occupant[goalIdx];
      if (occ !== 0 && occ !== selfId) return null;
    }
    if (sx === gx && sy === gy) return [];

    if (this.stamp >= 0x7ffffff0) {
      this.nodeStamp.fill(0);
      this.stamp = 0;
    }
    const openSt = (this.stamp += 2);
    const closedSt = openSt + 1;
    const startIdx = sly * w + slx;

    const nodeStamp = this.nodeStamp;
    const gScore = this.gScore;
    const cameFrom = this.cameFrom;
    let heapIdx = this.heapIdx;
    let heapF = this.heapF;
    let heapLen = 0;

    nodeStamp[startIdx] = openSt;
    gScore[startIdx] = 0;
    cameFrom[startIdx] = -1;
    {
      const adx = slx > glx ? slx - glx : glx - slx;
      const ady = sly > gly ? sly - gly : gly - sly;
      const mn = adx < ady ? adx : ady;
      const mx = adx > ady ? adx : ady;
      heapIdx[0] = startIdx;
      heapF[0] = mn * 14 + (mx - mn) * 10;
      heapLen = 1;
    }

    let expanded = 0;
    while (heapLen > 0 && expanded < maxExpanded) {
      const cur = heapIdx[0];
      heapLen--;
      if (heapLen > 0) {
        // 4-ary min-heap siftDown: halves tree height & scans 4 contiguous children in one L1 cache line
        const lastI = heapIdx[heapLen];
        const lastF = heapF[heapLen];
        let i = 0;
        while (true) {
          const c0 = (i << 2) + 1;
          if (c0 >= heapLen) break;
          let best = c0;
          let bestF = heapF[c0];
          const cEnd = c0 + 4 < heapLen ? c0 + 4 : heapLen;
          for (let c = c0 + 1; c < cEnd; c++) {
            const cf = heapF[c];
            if (cf < bestF) {
              bestF = cf;
              best = c;
            }
          }
          if (lastF <= bestF) break;
          heapIdx[i] = heapIdx[best];
          heapF[i] = bestF;
          i = best;
        }
        heapIdx[i] = lastI;
        heapF[i] = lastF;
      }

      if (nodeStamp[cur] === closedSt) continue;
      nodeStamp[cur] = closedSt;

      if (cur === goalIdx) {
        const path: Vec2[] = [];
        let c = cur;
        while (c !== startIdx && c !== -1) {
          const lx = c % w;
          const ly = (c - lx) / w;
          path.push({ x: ox + lx, y: oy + ly });
          c = cameFrom[c];
        }
        path.reverse();
        return path;
      }

      expanded++;
      const clx = cur % w;
      const cly = (cur - clx) / w;
      const curG = gScore[cur];
      const dirOff = this.dirOff;

      for (let d = 0; d < 8; d++) {
        const dx = DIR_DX[d];
        const dy = DIR_DY[d];
        const nlx = clx + dx;
        const nly = cly + dy;
        if (nlx < 0 || nlx >= w || nly < 0 || nly >= h) continue;
        const nIdx = cur + dirOff[d];
        const nSt = nodeStamp[nIdx];
        if (nSt === closedSt || walkable[nIdx] === 0) continue;
        if (respectOccupancy) {
          const occ = occupant[nIdx];
          if (occ !== 0 && occ !== selfId) continue;
        }

        if (dx !== 0 && dy !== 0) {
          const s1 = cur + dx;
          const s2 = dy > 0 ? cur + w : cur - w;
          if (walkable[s1] === 0 || walkable[s2] === 0) continue;
          if (respectOccupancy) {
            const o1 = occupant[s1];
            const o2 = occupant[s2];
            if ((o1 !== 0 && o1 !== selfId) || (o2 !== 0 && o2 !== selfId)) continue;
          }
        }

        const nextG = curG + DIR_COST[d] - (direct ? 0 : this.worn[nIdx] * 4);
        if (nSt !== openSt || nextG < gScore[nIdx]) {
          nodeStamp[nIdx] = openSt;
          gScore[nIdx] = nextG;
          cameFrom[nIdx] = cur;

          const adx = nlx > glx ? nlx - glx : glx - nlx;
          const ady = nly > gly ? nly - gly : gly - nly;
          const mn = adx < ady ? adx : ady;
          const mx = adx > ady ? adx : ady;
          // A path is worth a small detour, so do not be too sure that straight on is best
          const h = mn * 14 + (mx - mn) * 10;
          const f = nextG + (direct ? h : (h * 27) >> 5);

          if (heapLen >= heapIdx.length) {
            const nextCap = heapIdx.length * 2;
            const nIdxArr = new Int32Array(nextCap);
            const nFArr = new Int32Array(nextCap);
            nIdxArr.set(heapIdx);
            nFArr.set(heapF);
            this.heapIdx = heapIdx = nIdxArr;
            this.heapF = heapF = nFArr;
          }
          // 4-ary min-heap siftUp
          let i = heapLen++;
          while (i > 0) {
            const p = (i - 1) >> 2;
            if (heapF[p] <= f) break;
            heapIdx[i] = heapIdx[p];
            heapF[i] = heapF[p];
            i = p;
          }
          heapIdx[i] = nIdx;
          heapF[i] = f;
        }
      }
    }

    // It has looked at too many ways round
    return direct || heapLen === 0 ? null : this.findPath(startX, startY, goalX, goalY, selfId, respectOccupancy, maxExpanded, true);
  }
}
