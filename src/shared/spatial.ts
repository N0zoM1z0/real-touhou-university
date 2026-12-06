/**
 * O(1) 2D Spatial Hash (16x16 tile cells) with flat 64x64 direct-indexed grid
 * covering [-512, +511] tiles (zero Map.get hashing on 100% of world queries)
 * plus unbounded Map fallback and exact AABB radius filtering.
 */
const INITIAL_FAST_ID = 8192;
const MAX_FAST_ID = 65536;
const GRID_SHIFT = 6; // 64x64 buckets = 1024x1024 tiles
const GRID_HALF = 32;
const GRID_MASK = (1 << GRID_SHIFT) - 1; // 63
const GRID_SIZE = 1 << (GRID_SHIFT * 2); // 4096

export class SpatialHash {
  // Direct-indexed flat bucket array for bx,by in [-32..31] (eliminates Map hashing in tight AOI loops)
  private fastGrid: Array<number[] | undefined> = new Array(GRID_SIZE);
  private buckets = new Map<number, number[]>();
  private fastCap = INITIAL_FAST_ID;
  private fastBucket = new Int32Array(INITIAL_FAST_ID).fill(-1);
  private extraBucket = new Map<number, number>();
  private posX = new Float32Array(INITIAL_FAST_ID);
  private posY = new Float32Array(INITIAL_FAST_ID);
  private extraPos = new Map<number, [number, number]>();
  private readonly shift = 4; // 16 tiles per bucket with exact AABB filtering

  private ensureFastCap(id: number): void {
    let next = this.fastCap;
    while (next <= id && next < MAX_FAST_ID) next <<= 1;
    if (next > MAX_FAST_ID) next = MAX_FAST_ID;
    const nb = new Int32Array(next).fill(-1);
    nb.set(this.fastBucket);
    this.fastBucket = nb;
    const nx = new Float32Array(next);
    nx.set(this.posX);
    this.posX = nx;
    const ny = new Float32Array(next);
    ny.set(this.posY);
    this.posY = ny;
    this.fastCap = next;
  }

  private key(bx: number, by: number): number {
    const gx = bx + GRID_HALF;
    const gy = by + GRID_HALF;
    if (((gx | gy) & ~GRID_MASK) === 0) {
      return (gx << GRID_SHIFT) | gy; // [0..4095] -> fastGrid index
    }
    return 0x1000000 | (((bx + 2048) & 0xfff) << 12) | ((by + 2048) & 0xfff);
  }

  private removeFromBucket(bucketKey: number, id: number): void {
    const isFast = bucketKey < GRID_SIZE;
    const arr = isFast ? this.fastGrid[bucketKey] : this.buckets.get(bucketKey);
    if (!arr) return;
    const idx = arr.indexOf(id);
    if (idx !== -1) {
      const last = arr.pop()!;
      if (idx < arr.length) arr[idx] = last;
      if (arr.length === 0) {
        if (isFast) this.fastGrid[bucketKey] = undefined;
        else this.buckets.delete(bucketKey);
      }
    }
  }

  update(id: number, x: number, y: number): void {
    const fast = id >= 0 && id < MAX_FAST_ID;
    if (fast) {
      if (id >= this.fastCap) this.ensureFastCap(id);
      this.posX[id] = x;
      this.posY[id] = y;
    } else {
      this.extraPos.set(id, [x, y]);
    }
    const k = this.key(Math.floor(x) >> this.shift, Math.floor(y) >> this.shift);
    const prev = fast ? this.fastBucket[id] : (this.extraBucket.get(id) ?? -1);
    if (prev === k) return;
    if (prev >= 0) this.removeFromBucket(prev, id);
    let arr: number[] | undefined;
    if (k < GRID_SIZE) {
      arr = this.fastGrid[k];
      if (!arr) {
        arr = [];
        this.fastGrid[k] = arr;
      }
    } else {
      arr = this.buckets.get(k);
      if (!arr) {
        arr = [];
        this.buckets.set(k, arr);
      }
    }
    arr.push(id);
    if (fast) this.fastBucket[id] = k;
    else this.extraBucket.set(id, k);
  }

  remove(id: number): void {
    const fast = id >= 0 && id < this.fastCap;
    const prev = fast ? this.fastBucket[id] : (this.extraBucket.get(id) ?? -1);
    if (prev >= 0) {
      this.removeFromBucket(prev, id);
      if (fast) this.fastBucket[id] = -1;
      else this.extraBucket.delete(id);
    }
    if (!fast) this.extraPos.delete(id);
  }

  /** Populate `out` Set with all entity IDs within Chebyshev radius `radiusTiles` of `(cx, cy)`. */
  query(cx: number, cy: number, radiusTiles: number, out: Set<number>): void {
    out.clear();
    const minX = cx - radiusTiles;
    const maxX = cx + radiusTiles;
    const minY = cy - radiusTiles;
    const maxY = cy + radiusTiles;
    const minBx = Math.floor(minX) >> this.shift;
    const maxBx = Math.floor(maxX) >> this.shift;
    const minBy = Math.floor(minY) >> this.shift;
    const maxBy = Math.floor(maxY) >> this.shift;
    const posX = this.posX;
    const posY = this.posY;
    const fastGrid = this.fastGrid;
    const buckets = this.buckets;
    for (let bx = minBx; bx <= maxBx; bx++) {
      const gx = bx + GRID_HALF;
      const xInFast = (gx & ~GRID_MASK) === 0;
      const fastBase = gx << GRID_SHIFT;
      const mapBase = 0x1000000 | (((bx + 2048) & 0xfff) << 12);
      for (let by = minBy; by <= maxBy; by++) {
        const gy = by + GRID_HALF;
        const arr =
          xInFast && (gy & ~GRID_MASK) === 0
            ? fastGrid[fastBase | gy]
            : buckets.get(mapBase | ((by + 2048) & 0xfff));
        if (!arr) continue;
        for (let i = 0, len = arr.length; i < len; i++) {
          const id = arr[i];
          let ex: number;
          let ey: number;
          if (id >= 0 && id < this.fastCap) {
            ex = posX[id];
            ey = posY[id];
          } else {
            const p = this.extraPos.get(id);
            if (!p) continue;
            ex = p[0];
            ey = p[1];
          }
          if (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY) out.add(id);
        }
      }
    }
  }

  /** Zero-Set-overhead query appending matching entity IDs into reusable `out` array. */
  queryArray(cx: number, cy: number, radiusTiles: number, out: number[]): number {
    out.length = 0;
    const minX = cx - radiusTiles;
    const maxX = cx + radiusTiles;
    const minY = cy - radiusTiles;
    const maxY = cy + radiusTiles;
    const shift = this.shift;
    const minBx = Math.floor(minX) >> shift;
    const maxBx = Math.floor(maxX) >> shift;
    const minBy = Math.floor(minY) >> shift;
    const maxBy = Math.floor(maxY) >> shift;
    const posX = this.posX;
    const posY = this.posY;
    const fastGrid = this.fastGrid;
    const minGx = minBx + GRID_HALF;
    const maxGx = maxBx + GRID_HALF;
    const minGy = minBy + GRID_HALF;
    const maxGy = maxBy + GRID_HALF;

    // Ultra-fast kernel path: 100% of world queries inside [-512, +511] tiles & entity IDs < 65536
    if (
      this.extraPos.size === 0 &&
      ((minGx | maxGx | minGy | maxGy) & ~GRID_MASK) === 0
    ) {
      for (let gx = minGx; gx <= maxGx; gx++) {
        const base = gx << GRID_SHIFT;
        const innerX = gx > minGx && gx < maxGx;
        for (let gy = minGy; gy <= maxGy; gy++) {
          const arr = fastGrid[base | gy];
          if (!arr) continue;
          const len = arr.length;
          if (innerX && gy > minGy && gy < maxGy) {
            // Interior bucket: every entity is mathematically inside [minX..maxX, minY..maxY] (zero posX/posY loads)
            for (let i = 0; i < len; i++) out.push(arr[i]);
          } else {
            for (let i = 0; i < len; i++) {
              const id = arr[i];
              const ex = posX[id];
              const ey = posY[id];
              if (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY) out.push(id);
            }
          }
        }
      }
      return out.length;
    }

    const buckets = this.buckets;
    const fastCap = this.fastCap;
    const extraPos = this.extraPos;
    for (let bx = minBx; bx <= maxBx; bx++) {
      const gx = bx + GRID_HALF;
      const xInFast = (gx & ~GRID_MASK) === 0;
      const fastBase = gx << GRID_SHIFT;
      const mapBase = 0x1000000 | (((bx + 2048) & 0xfff) << 12);
      for (let by = minBy; by <= maxBy; by++) {
        const gy = by + GRID_HALF;
        const arr =
          xInFast && (gy & ~GRID_MASK) === 0
            ? fastGrid[fastBase | gy]
            : buckets.get(mapBase | ((by + 2048) & 0xfff));
        if (!arr) continue;
        for (let i = 0, len = arr.length; i < len; i++) {
          const id = arr[i];
          let ex: number;
          let ey: number;
          if (id >= 0 && id < fastCap) {
            ex = posX[id];
            ey = posY[id];
          } else {
            const p = extraPos.get(id);
            if (!p) continue;
            ex = p[0];
            ey = p[1];
          }
          if (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY) out.push(id);
        }
      }
    }
    return out.length;
  }

  /**
   * Raw Int32Array AOI query kernel (zero JS Array.push overhead).
   * Writes matching entity IDs into `out[0..count)` up to `out.length` and returns `count`.
   */
  queryInt32(cx: number, cy: number, radiusTiles: number, out: Int32Array): number {
    return this.queryRectInt32(cx, cy, radiusTiles, radiusTiles, out);
  }

  /**
   * Rectangular variant of `queryInt32` (Chebyshev half-extents `rx` x `ry`), used for
   * viewport-shaped per-client AOI windows. Writes matching IDs into `out` and returns the count.
   */
  queryRectInt32(cx: number, cy: number, rx: number, ry: number, out: Int32Array): number {
    const minX = cx - rx;
    const maxX = cx + rx;
    const minY = cy - ry;
    const maxY = cy + ry;
    const shift = this.shift;
    const minBx = Math.floor(minX) >> shift;
    const maxBx = Math.floor(maxX) >> shift;
    const minBy = Math.floor(minY) >> shift;
    const maxBy = Math.floor(maxY) >> shift;
    const posX = this.posX;
    const posY = this.posY;
    const fastGrid = this.fastGrid;
    const minGx = minBx + GRID_HALF;
    const maxGx = maxBx + GRID_HALF;
    const minGy = minBy + GRID_HALF;
    const maxGy = maxBy + GRID_HALF;
    const cap = out.length;
    let count = 0;

    if (this.extraPos.size === 0 && ((minGx | maxGx | minGy | maxGy) & ~GRID_MASK) === 0) {
      for (let gx = minGx; gx <= maxGx; gx++) {
        const base = gx << GRID_SHIFT;
        const innerX = gx > minGx && gx < maxGx;
        for (let gy = minGy; gy <= maxGy; gy++) {
          const arr = fastGrid[base | gy];
          if (!arr) continue;
          const len = arr.length;
          if (innerX && gy > minGy && gy < maxGy) {
            // Interior bucket fast-copy: skips posX/posY loads & 4 float comparisons per entity
            const copyLen = count + len <= cap ? len : cap - count;
            for (let i = 0; i < copyLen; i++) out[count++] = arr[i];
          } else {
            for (let i = 0; i < len; i++) {
              const id = arr[i];
              const ex = posX[id];
              const ey = posY[id];
              if (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY && count < cap) {
                out[count++] = id;
              }
            }
          }
        }
      }
      return count;
    }

    const buckets = this.buckets;
    const fastCap = this.fastCap;
    const extraPos = this.extraPos;
    for (let bx = minBx; bx <= maxBx; bx++) {
      const gx = bx + GRID_HALF;
      const xInFast = (gx & ~GRID_MASK) === 0;
      const fastBase = gx << GRID_SHIFT;
      const mapBase = 0x1000000 | (((bx + 2048) & 0xfff) << 12);
      for (let by = minBy; by <= maxBy; by++) {
        const gy = by + GRID_HALF;
        const arr =
          xInFast && (gy & ~GRID_MASK) === 0
            ? fastGrid[fastBase | gy]
            : buckets.get(mapBase | ((by + 2048) & 0xfff));
        if (!arr) continue;
        for (let i = 0, len = arr.length; i < len; i++) {
          const id = arr[i];
          let ex: number;
          let ey: number;
          if (id >= 0 && id < fastCap) {
            ex = posX[id];
            ey = posY[id];
          } else {
            const p = extraPos.get(id);
            if (!p) continue;
            ex = p[0];
            ey = p[1];
          }
          if (ex >= minX && ex <= maxX && ey >= minY && ey <= maxY && count < cap) {
            out[count++] = id;
          }
        }
      }
    }
    return count;
  }

  clear(): void {
    this.fastGrid.fill(undefined);
    this.buckets.clear();
    this.fastBucket.fill(-1);
    this.extraBucket.clear();
    this.extraPos.clear();
  }
}
