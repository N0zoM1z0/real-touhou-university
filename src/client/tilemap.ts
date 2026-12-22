import { TILE_BY_CODE, TileMapData } from "../shared/tiles";

const CHUNK_TILES = 16;
const MAX_CHUNKS = 64;
const MAX_REBUILDS_PER_FRAME = 3;

function isRoadCode(c: string): boolean {
  return c === "A" || c === "H" || c === "V";
}

function isGrassCode(c: string): boolean {
  return c === "G" || c === "F";
}

interface ChunkEntry {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  dirty: boolean;
  rendered: boolean;
  // Flat 5-tuples [wxPx, wyPx, baseGx, gyPx, phaseOff] precomputed at chunk bake time
  waterTiles: number[];
}

/**
 * Chunk-cached 2D tilemap renderer (16x16 tiles = 512x512px per chunk).
 * Uses integer chunk keys, opaque `{ alpha: false }` chunk canvases, and
 * pre-collected water tile lists for zero-alloc per-frame rendering.
 */
export class TileMapRenderer {
  private chunks = new Map<number, ChunkEntry>();
  private visibleWaterChunks: ChunkEntry[] = [];
  private tileset: HTMLImageElement;
  private data: TileMapData;
  private rev = 0;

  get revision(): number {
    return this.rev;
  }

  constructor(data: TileMapData, tileset: HTMLImageElement) {
    this.data = data;
    this.tileset = tileset;
  }

  get widthPx(): number {
    return this.data.width * this.data.tileSize;
  }

  get heightPx(): number {
    return this.data.height * this.data.tileSize;
  }

  getData(): TileMapData {
    return this.data;
  }

  setData(data: TileMapData): void {
    this.data = data;
    this.invalidateAll();
  }

  setTileset(tileset: HTMLImageElement): void {
    this.tileset = tileset;
    this.invalidateAll();
  }

  invalidateAll(): void {
    this.rev++;
    for (const c of this.chunks.values()) c.dirty = true;
  }

  invalidateTile(gx: number, gy: number): void {
    this.rev++;
    const cx0 = Math.round(gx);
    const cy0 = Math.round(gy);
    // Also invalidate cardinal neighbors so 4-neighbor auto-tile borders update across 16x16 chunk edges
    const coords = [
      [cx0, cy0],
      [cx0 - 1, cy0],
      [cx0 + 1, cy0],
      [cx0, cy0 - 1],
      [cx0, cy0 + 1],
    ];
    for (const [tx, ty] of coords) {
      const lx = tx - this.data.origin.x;
      const ly = ty - this.data.origin.y;
      if (lx < 0 || ly < 0 || lx >= this.data.width || ly >= this.data.height) continue;
      const pyTile = this.data.height - 1 - ly;
      const cx = Math.floor(lx / CHUNK_TILES);
      const cy = Math.floor(pyTile / CHUNK_TILES);
      const entry = this.chunks.get((cx << 16) | cy);
      if (entry) entry.dirty = true;
    }
  }

  private renderChunk(cx: number, cy: number, entry: ChunkEntry): void {
    const ts = this.data.tileSize;
    const ctx = entry.ctx;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#1b1918";
    ctx.fillRect(0, 0, entry.canvas.width, entry.canvas.height);
    entry.waterTiles.length = 0;

    const startX = cx * CHUNK_TILES;
    const startPy = cy * CHUNK_TILES;
    const endX = Math.min(this.data.width, startX + CHUNK_TILES);
    const endPy = Math.min(this.data.height, startPy + CHUNK_TILES);
    const hasAtlas = this.tileset.complete && this.tileset.naturalWidth > 0;

    for (let py = startPy; py < endPy; py++) {
      const ly = this.data.height - 1 - py;
      const row = this.data.rows[ly];
      if (!row) continue;
      for (let lx = startX; lx < endX; lx++) {
        const code = row[lx] ?? "W";
        if (code === "W") {
          const wxPx = lx * ts;
          const wyPx = py * ts;
          entry.waterTiles.push(
            wxPx,
            wyPx,
            wxPx + ((lx * 7 + py * 13) % 18),
            wyPx + 8 + ((lx * 11 + py * 5) % 14),
            lx * 0.9 + py * 1.7
          );
        }
        const def = TILE_BY_CODE[code] ?? TILE_BY_CODE.W;
        const dx = (lx - startX) * ts;
        const dy = (py - startPy) * ts;
        if (hasAtlas) {
          ctx.drawImage(this.tileset, def.index * ts, 0, ts, ts, dx, dy, ts, ts);
        } else {
          ctx.fillStyle = def.color;
          ctx.fillRect(dx, dy, ts, ts);
        }

        // Deterministic (lx, ly) micro-variants break up repetition on 1,515 grass & 1,202 brick tiles (0 runtime cost!)
        const h = ((lx * 374761393 + ly * 668265263) ^ (lx * 1274126177)) >>> 0;
        if (code === "G") {
          const v = h & 15;
          if (v === 0 || v === 1) {
            // Subtle grass tuft cluster
            const ox = 5 + ((h >> 4) % 18);
            const oy = 6 + ((h >> 9) % 16);
            ctx.fillStyle = "#5a9a42";
            ctx.fillRect(dx + ox, dy + oy + 1, 2, 3);
            ctx.fillRect(dx + ox + 3, dy + oy, 2, 4);
            ctx.fillStyle = "#95d674";
            ctx.fillRect(dx + ox + 1, dy + oy, 1, 2);
            ctx.fillRect(dx + ox + 4, dy + oy - 1, 1, 2);
          } else if (v === 2) {
            // Tiny clover / wildflower fleck
            const ox = 6 + ((h >> 5) % 18);
            const oy = 6 + ((h >> 10) % 18);
            ctx.fillStyle = (h & 32) ? "#fef08a" : "#f8fafc";
            ctx.fillRect(dx + ox, dy + oy, 2, 2);
            ctx.fillStyle = "#5a9a42";
            ctx.fillRect(dx + ox - 1, dy + oy + 2, 4, 1);
          } else if (v === 3 || v === 4) {
            // Soft darker lawn shade dapple
            ctx.fillStyle = "rgba(45, 90, 35, 0.08)";
            ctx.fillRect(dx + 3 + ((h >> 6) % 12), dy + 4 + ((h >> 11) % 12), 10, 6);
          }
        } else if (code === "K") {
          const v = h & 7;
          if (v === 0 || v === 1) {
            // Weathered Gensokyo stone-slate tone accent
            const bx = (h >> 4) % 3;
            const by = (h >> 7) % 4;
            ctx.fillStyle = v === 0 ? "rgba(130, 58, 42, 0.22)" : "rgba(218, 152, 118, 0.16)";
            ctx.fillRect(dx + bx * 10 + 1, dy + by * 8 + 1, 9, 6);
          }
        }

        // Automatic 4-neighbor pixel-art edge transitions (curbs, grass borders, plaza trim, water shadow)
        const nCode = this.data.rows[ly + 1]?.[lx] ?? "W";
        const sCode = this.data.rows[ly - 1]?.[lx] ?? "W";
        const wCode = row[lx - 1] ?? "W";
        const eCode = row[lx + 1] ?? "W";

        // Avenues wider than one tile are one surface: cover the kerb drawn into the tile where two lanes meet
        if (hasAtlas && code === "V") {
          const sx = def.index * ts;
          if (wCode === "V") ctx.drawImage(this.tileset, sx + 5, 0, 5, ts, dx, dy, 5, ts);
          if (eCode === "V") ctx.drawImage(this.tileset, sx + ts - 10, 0, 5, ts, dx + ts - 5, dy, 5, ts);
        }

        if (isRoadCode(code)) {
          // Crisp granite curb + dark gutter where asphalt meets non-road
          if (!isRoadCode(nCode)) {
            ctx.fillStyle = "#cfc7b8"; ctx.fillRect(dx, dy, ts, 2);
            ctx.fillStyle = "#5c6066"; ctx.fillRect(dx, dy + 2, ts, 1);
          }
          if (!isRoadCode(sCode)) {
            ctx.fillStyle = "#5c6066"; ctx.fillRect(dx, dy + ts - 3, ts, 1);
            ctx.fillStyle = "#cfc7b8"; ctx.fillRect(dx, dy + ts - 2, ts, 2);
          }
          if (!isRoadCode(wCode)) {
            ctx.fillStyle = "#cfc7b8"; ctx.fillRect(dx, dy, 2, ts);
            ctx.fillStyle = "#5c6066"; ctx.fillRect(dx + 2, dy, 1, ts);
          }
          if (!isRoadCode(eCode)) {
            ctx.fillStyle = "#5c6066"; ctx.fillRect(dx + ts - 3, dy, 1, ts);
            ctx.fillStyle = "#cfc7b8"; ctx.fillRect(dx + ts - 2, dy, 2, ts);
          }
        } else if (isGrassCode(code)) {
          // Soft tufted border where lawn meets brick, stone plaza, or gravel path
          if (!isGrassCode(nCode)) {
            ctx.fillStyle = "#589140"; ctx.fillRect(dx, dy, ts, 2);
            ctx.fillStyle = "#94d474"; ctx.fillRect(dx, dy + 2, ts, 1);
          }
          if (!isGrassCode(sCode)) {
            ctx.fillStyle = "#589140"; ctx.fillRect(dx, dy + ts - 2, ts, 2);
          }
          if (!isGrassCode(wCode)) {
            ctx.fillStyle = "#589140"; ctx.fillRect(dx, dy, 2, ts);
          }
          if (!isGrassCode(eCode)) {
            ctx.fillStyle = "#589140"; ctx.fillRect(dx + ts - 2, dy, 2, ts);
          }
        } else if (code === "Q") {
          // Limestone plaza border trim against brick/grass
          ctx.fillStyle = "#a89d8b";
          if (nCode !== "Q") ctx.fillRect(dx, dy, ts, 1);
          if (sCode !== "Q") ctx.fillRect(dx, dy + ts - 1, ts, 1);
          if (wCode !== "Q") ctx.fillRect(dx, dy, 1, ts);
          if (eCode !== "Q") ctx.fillRect(dx + ts - 1, dy, 1, ts);
        } else if (code === "W") {
          // Deep shoreline shadow + subtle foam where Misty Lake meets stone embankment
          if (nCode === "S" || nCode === "R") {
            ctx.fillStyle = "rgba(24, 66, 102, 0.38)"; ctx.fillRect(dx, dy, ts, 4);
            ctx.fillStyle = "rgba(216, 240, 255, 0.55)"; ctx.fillRect(dx + 3, dy + 4, ts - 6, 1);
          }
          if (sCode === "S") {
            ctx.fillStyle = "rgba(216, 240, 255, 0.45)"; ctx.fillRect(dx + 2, dy + ts - 2, ts - 4, 1);
          }
        }
      }
    }
    entry.dirty = false;
    entry.rendered = true;
  }

  draw(
    ctx: CanvasRenderingContext2D,
    minPxX: number,
    minPxY: number,
    maxPxX: number,
    maxPxY: number,
    now = 0,
    forceRebuildAll = false
  ): void {
    const ts = this.data.tileSize;
    const chunkPx = CHUNK_TILES * ts;
    const minCx = Math.max(0, Math.floor(minPxX / chunkPx));
    const maxCx = Math.min(Math.ceil(this.data.width / CHUNK_TILES) - 1, Math.floor(maxPxX / chunkPx));
    const minCy = Math.max(0, Math.floor(minPxY / chunkPx));
    const maxCy = Math.min(Math.ceil(this.data.height / CHUNK_TILES) - 1, Math.floor(maxPxY / chunkPx));

    let rebuilt = 0;
    const waterChunks = this.visibleWaterChunks;
    waterChunks.length = 0;
    for (let cy = minCy; cy <= maxCy; cy++) {
      for (let cx = minCx; cx <= maxCx; cx++) {
        const key = (cx << 16) | cy;
        let entry = this.chunks.get(key);
        if (!entry) {
          let recycled: ChunkEntry | undefined;
          if (this.chunks.size >= MAX_CHUNKS) {
            const oldestKey = this.chunks.keys().next().value;
            if (oldestKey !== undefined) {
              recycled = this.chunks.get(oldestKey);
              this.chunks.delete(oldestKey);
            }
          }
          if (recycled) {
            recycled.dirty = true;
            recycled.rendered = false;
            recycled.waterTiles.length = 0;
            entry = recycled;
          } else {
            const canvas = document.createElement("canvas");
            canvas.width = chunkPx;
            canvas.height = chunkPx;
            const cctx = canvas.getContext("2d", { alpha: false })!;
            entry = { canvas, ctx: cctx, dirty: true, rendered: false, waterTiles: [] };
          }
          this.chunks.set(key, entry);
        } else if (this.chunks.size >= MAX_CHUNKS) {
          // Refresh LRU order only when eviction pressure exists (zero per-frame Map churn otherwise)
          this.chunks.delete(key);
          this.chunks.set(key, entry);
        }
        // Always paint brand-new visible chunks (or all chunks when forceRebuildAll=true for 3D terrain baking)
        if (entry.dirty && (forceRebuildAll || !entry.rendered || rebuilt < MAX_REBUILDS_PER_FRAME)) {
          this.renderChunk(cx, cy, entry);
          rebuilt++;
        }
        ctx.drawImage(entry.canvas, cx * chunkPx, cy * chunkPx);
        if (entry.waterTiles.length > 0) waterChunks.push(entry);
      }
    }

    // Fast precomputed water shimmer only when visible chunks actually contain water (zero redundant Map lookups)
    if (now > 0 && waterChunks.length > 0) {
      const tSec = now * 0.0018;
      ctx.fillStyle = "rgba(224, 242, 254, 0.55)";
      for (let c = 0; c < waterChunks.length; c++) {
        const wt = waterChunks[c].waterTiles;
        for (let i = 0, len = wt.length; i < len; i += 5) {
          const wxPx = wt[i];
          const wyPx = wt[i + 1];
          if (wxPx + ts < minPxX || wxPx > maxPxX || wyPx + ts < minPxY || wyPx > maxPxY) continue;
          const phase = Math.sin(tSec + wt[i + 4]);
          if (phase > 0.35) {
            ctx.fillRect(wt[i + 2] + ((phase * 3 + 0.5) | 0), wt[i + 3], phase > 0.75 ? 6 : 4, 1);
          }
        }
      }
    }
  }
}
