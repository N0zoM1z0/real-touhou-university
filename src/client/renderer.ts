import { rideLook, seen as seenRide } from "./vehicles";
import { drawGlow } from "./glow_cache";
import { disguiseOf, lookSprite } from "../shared/toys";
import { STANDING, type ToyBox } from "./toys";
import { drawFlyer } from "./transport";
import { accessoryOf, accessoryOffset, accessorySprite, dozing, PARASOL_HEADROOM, perchOf } from "./habits";
import { isUnnoticed } from "./unnoticed";
import { decodeNpcBusSeat } from "../shared/bus_schedule";
import { decodeNpcCable } from "../shared/cable_schedule";
import { TownGrid, Vec2 } from "../shared/grid";
import { type InteriorDef, allInteriorDoors, INTERIORS, interiorsVersion } from "../shared/interiors";
import { Dir, VehicleKind } from "../shared/protocol";
import type { InteriorRenderer } from "./interior";
import { mood } from "./interiorart/mood";
import type { ArtObject, BakedZone, ViewRect } from "./interiorart/types";
import { AtlasLabel, kthSmallest, LabelAtlas } from "./labelatlas";
import { InlineSpan, MarkdownLine, MarkdownLineKind, parseMarkdownLines } from "./markdown";
import { SpriteBank, SpriteRef, WorldEntityDef } from "./sprites";
import { drawOutdoorOverFx, drawOutdoorUnderFx } from "./outdoor_fx";
import type { CablePassenger } from "./transport";
import type { BusPassenger } from "./bus";
import type { RenderFrameOpts } from "./render_types";

interface CharSlot {
  px: number;
  py: number;
  sprite: string;
  dir: Dir;
  moving: boolean;
  parity: number;
  phase: number;
  name: string;
  chat: string;
  isLocal: boolean;
  isNpc: boolean;
  talking: boolean;
  thought: boolean;
  vehicle: VehicleKind;
  /** Baseline to sort by when it is not the feet (0 = the feet). */
  sortY: number;
  /** Extra room above the head for a parasol, so the name does not sit on it. */
  headroom: number;
  sitting: boolean;
  scale: number;
  /** Vertical pixel hop offset (e.g. Tewi pitfall bounce) so ground shadow & Y-sort stay planted! */
  bouncePx: number;
  /** Immutable numeric entity ID (0 = local, r.id = remote/NPC) for strict Z-sort stability. */
  entityId: number;
  /** Squared pixel distance to the local player (crowd label LOD). */
  distSq: number;
  alpha: number;
  /** Trodden on: less than 1 for a moment. */
  flat: number;
}

export interface SortedPlacement extends WorldEntityDef {
  sortY: number;
  // Lazily resolved pixel bounds for zero-allocation static rendering
  _img?: SpriteRef;
  _drawX?: number;
  _drawY?: number;
  _w?: number;
  _h?: number;
  _bottomY?: number;
  _layer?: number;
  _tieKey?: number;
  _visStamp?: number;
  _bobs?: boolean;
  /** Tall and thin: goes pale while it would hide our own player. */
  _sheer?: boolean;
  /** Draws itself, on world pixels. */
  _paint?: (ctx: CanvasRenderingContext2D) => void;
}

interface DrawItem {
  bottomY: number;
  layer: number;
  tieKey: number;
  char: CharSlot | null;
  ent: SortedPlacement | null;
  art: ArtObject | null;
  rabbitIdx: number;
}

interface CachedSpriteLabel {
  canvas: HTMLCanvasElement;
  w: number;
  h: number;
  /** Frame number of the last draw (frame-stamped LRU: hits never touch the Map). */
  lastUsed: number;
  bytes: number;
}

const CHUNK_SHIFT = 8; // 256px spatial chunks for static buildings & objects
const LABEL_SCALE = 2; // 2x supersampled offscreen text for crisp zoomed rendering
const LABEL_ATLAS_SIZE = 1024; // one shared 1024x1024 nameplate texture (~4 MB)
// Per-frame creation budgets: joining a crowd never bakes hundreds of labels/bubbles in one frame
const NEW_LABELS_PER_FRAME = 12;
const NEW_BUBBLES_PER_FRAME = 3;
// Chat bubbles are unique text: cap them by count and bytes, and free them shortly after chats expire
const BUBBLE_CACHE_MAX = 160;
const BUBBLE_BYTES_MAX = 16 * 1024 * 1024;
const BUBBLE_IDLE_FRAMES = 180;
// Crowd level-of-detail: above this many visible characters, only the nearest ones (plus anyone
// chatting/typing) get nameplates
const CROWD_LOD_CHARS = 60;
const CROWD_LOD_LABELS = 24;
// Skip the spawn pop-in animation when many characters appear at once (room change, teleport)
const POP_IN_MAX = 20;
const CIURA_GAPS = [701, 301, 132, 57, 23, 10, 4, 1] as const;
const LABEL_FONT = "700 7px ui-monospace, Menlo, monospace";
const TYPING_FRAMES = ["✎ •", "✎ ••", "✎ •••"];

/** Where a sprite meets the ground, measured up from its bottom edge. */
const SHADOW_FOOT = 5;
const FLAT_OR_AFLOAT = ["floating_torii", "fishing_deck", "boat_pier", "gap_rift", "geyser_vent", "ice_floe", "hakurei_onsen"];
const noShadowCache = new Map<string, boolean>();

/** Things that float, hover or lie flat do not throw a standing shadow. */
function castsNoShadow(sprite: string): boolean {
  let v = noShadowCache.get(sprite);
  if (v === undefined) {
    v = FLAT_OR_AFLOAT.some((k) => sprite.includes(k));
    noShadowCache.set(sprite, v);
  }
  return v;
}

function isBobbingSprite(sp?: string): boolean {
  return Boolean(
    sp && (sp.endsWith("lotus_boat.png") || sp.endsWith("ice_floe.png") || sp.endsWith("yukari_gap_rift.png"))
  );
}

/** The vent is a hole with a rim: whoever stands on it is in front of all of it. */
function sunken(sprite: string | null | undefined): number {
  return sprite?.endsWith("geyser_vent.png") ? 34 : 0;
}

/** Things are taller than people; what they say goes above them. */
function thingHeadroom(sprites: SpriteBank, path: string): number {
  const ref = sprites.get(path);
  return ref ? Math.max(0, ref.h - 34) : 0;
}

/** Just over whoever it is, however high up they sit. */
function nameY(c: CharSlot): number {
  const up = c.vehicle ? rideLook(c.vehicle).lift : 0;
  return Math.round((c.py - c.bouncePx - (c.sitting ? 29 : 22) - c.headroom - up) * 2) * 0.5;
}

/** How much is left of a stalk that is in the way. */
const SHEER = 0.3;
/** Would this picture, standing at `foot`, cover somebody standing at (x, y)? */
function hides(left: number, top: number, w: number, foot: number, x: number, y: number): boolean {
  return foot > y + 14 && top < y + 6 && left < x + 12 && left + w > x - 12;
}

export class TownRenderer {
  readonly ctx: CanvasRenderingContext2D;
  cam = { x: 0, y: 0, zoom: 2 };
  perfOn = new URLSearchParams(location.search).has("perf");

  private perfHud: HTMLElement;
  private vw = 0;
  private vh = 0;
  private rectLeft = 0;
  private rectTop = 0;
  private rectW = 1;
  private rectH = 1;
  private dpr = 1;
  private dprScale = 1;
  private fpsSmooth = 60;
  private simMsSmooth = 0;
  private drawMsSmooth = 0;
  private lastPerfPaint = 0;

  private charPool: CharSlot[] = [];
  private activeChars: CharSlot[] = [];
  private drawPool: DrawItem[] = [];
  private drawCount = 0;

  // Static spatial chunk index rebuilt only when outdoor world entities, grid, or sprite loads change
  private chunkMap = new Map<number, SortedPlacement[]>();
  private indexedWorldVer = -1;
  private indexedSpriteVer = -1;
  private indexedGrid: TownGrid | null = null;
  private visStamp = 0;

  // Nameplates live in one shared atlas texture; lookups are color -> name (no per-frame key strings)
  private labelAtlas: LabelAtlas | null = null;
  private labelAtlasResetFrame = -1;
  private nameLabels = new Map<string, Map<string, AtlasLabel>>();
  private frameNo = 0;
  private labelBudget = 0;
  private bubbleBudget = 0;
  private dialogueOpen = false;
  private bubbleBytes = 0;
  private labelCutoffSq = Infinity;
  private lodScratch = new Float64Array(256);
  private chatBubbleCache = new Map<string, CachedSpriteLabel>();
  private typingBubbleCache = new Map<string, CachedSpriteLabel>();
  private iconBubbleCache = new Map<string, CachedSpriteLabel>();
  private measureCtx: CanvasRenderingContext2D;
  private interiorRenderer: InteriorRenderer | null = null;
  private interiorRendererPromise: Promise<InteriorRenderer | null> | null = null;
  private interiorHashes: Record<string, string> = {};
  private cachedInteriorId = "";
  private cachedInteriorProps: SortedPlacement[] = [];
  private cachedInteriorPropsComplete = false;
  private fadeAlpha = 0;
  private fadeHold = false;
  private visDoorX = new Int32Array(32);
  private visDoorY = new Int32Array(32);
  private readonly viewRect: ViewRect = { minX: 0, minY: 0, maxX: 0, maxY: 0 };

  triggerFade(): void {
    this.fadeHold = false;
    this.fadeAlpha = 1;
  }

  /** Does this room still have to be painted, before anybody can see it? */
  unpainted(def: InteriorDef): boolean {
    return this.interiorRenderer?.unpainted(def) ?? false;
  }

  paintRoom(def: InteriorDef): void {
    this.interiorRenderer?.zoneFor(def);
  }

  holdFade(): void {
    this.fadeAlpha = 1;
    this.fadeHold = true;
  }

  releaseFade(): void {
    this.fadeHold = false;
  }

  private loadInteriorRenderer(): Promise<InteriorRenderer | null> {
    if (this.interiorRenderer) return Promise.resolve(this.interiorRenderer);
    if (!this.interiorRendererPromise) {
      this.interiorRendererPromise = import("./interior")
        .then(({ InteriorRenderer }) => {
          const ir = new InteriorRenderer();
          ir.setHashes(this.interiorHashes);
          this.interiorRenderer = ir;
          return ir;
        })
        .catch(() => {
          this.interiorRendererPromise = null;
          return null;
        });
    }
    return this.interiorRendererPromise;
  }

  ensureInteriorRenderer(): void {
    void this.loadInteriorRenderer();
  }

  async ensureInteriorRendererReady(sprites: SpriteBank): Promise<void> {
    const ir = await this.loadInteriorRenderer();
    if (!ir) return;
    await ir.ensurePropsAtlas(sprites);
    this.cachedInteriorPropsComplete = false;
  }

  setInteriorHashes(hashes: Record<string, string>): void {
    this.interiorHashes = hashes;
    this.interiorRenderer?.setHashes(hashes);
  }

  invalidateInteriorImage(relPath: string): void {
    this.interiorRenderer?.invalidateImage(relPath);
  }

  snapCamera(px: number, py: number): void {
    this.cam.x = px;
    this.cam.y = py;
  }

  shiftCamera(px: number, py = 0): void {
    this.cam.x += px;
    this.cam.y += py;
  }

  constructor(private canvas: HTMLCanvasElement, startPx: Vec2) {
    this.ctx = canvas.getContext("2d", { alpha: false })!;
    const mc = document.createElement("canvas");
    mc.width = 1;
    mc.height = 1;
    this.measureCtx = mc.getContext("2d")!;
    this.cam.x = startPx.x;
    this.cam.y = startPx.y;
    this.perfHud = document.getElementById("perf-hud")!;
    this.perfHud.classList.toggle("open", this.perfOn);
    this.resize();
    window.addEventListener("resize", () => this.resize());
    window.visualViewport?.addEventListener("resize", () => this.resize());
  }

  togglePerf(): void {
    this.perfOn = !this.perfOn;
    this.perfHud.classList.toggle("open", this.perfOn);
  }

  stepDownQuality(): boolean {
    if (this.dprScale <= 0.5) return false;
    // On Retina (>=1.75x) displays, drop straight to 0.5 (integer 1.0x DPR) instead of fractional 1.5x shimmer
    const isRetina = (window.devicePixelRatio || 1) >= 1.75;
    this.dprScale = isRetina || this.dprScale <= 0.75 ? 0.5 : 0.75;
    this.resize();
    return true;
  }

  resize(): void {
    this.vw = window.innerWidth;
    this.vh = window.innerHeight;
    // Cap backing store to ~1080p (~2.1M px): phones & embedded cards stay at crisp 2x DPR,
    // while large Retina desktop windows step cleanly to integer 1.0x DPR (4x less GPU/WindowServer fill-rate
    // with razor-sharp 2x nearest-neighbor pixel art and zero fractional shimmer).
    const nativeDpr = Math.min(window.devicePixelRatio || 1, 2);
    const maxPx = 1920 * 1080;
    const area = Math.max(1, this.vw * this.vh);
    const fitDpr = Math.sqrt(maxPx / area);
    let rawDpr = nativeDpr * this.dprScale;
    if (rawDpr > fitDpr) {
      rawDpr = fitDpr >= 1 ? 1 : Math.max(0.5, fitDpr);
    }
    this.dpr = Math.max(0.5, rawDpr);
    const bw = Math.floor(this.vw * this.dpr) & ~1;
    const bh = Math.floor(this.vh * this.dpr) & ~1;
    this.canvas.width = Math.max(2, bw);
    this.canvas.height = Math.max(2, bh);
    this.canvas.style.width = `${bw / this.dpr}px`;
    this.canvas.style.height = `${bh / this.dpr}px`;
    const rect = this.canvas.getBoundingClientRect();
    this.rectLeft = rect.left;
    this.rectTop = rect.top;
    this.rectW = rect.width || this.vw || 1;
    this.rectH = rect.height || this.vh || 1;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.cam.zoom = Math.min(this.vw, this.vh) < 360 ? 1 : 2;
  }

  /** Visible world area in tiles at the current zoom (reported to the server to size this client's AOI). */
  viewTiles(tileSize = 32): { w: number; h: number } {
    const z = this.cam.zoom || 1;
    return { w: this.vw / z / tileSize, h: this.vh / z / tileSize };
  }

  screenToWorldPx(clientX: number, clientY: number): Vec2 {
    return {
      x: this.cam.x + (clientX - this.rectLeft - this.rectW / 2) / this.cam.zoom,
      y: this.cam.y + (clientY - this.rectTop - this.rectH / 2) / this.cam.zoom,
    };
  }

  screenToTile(clientX: number, clientY: number, grid: TownGrid): Vec2 {
    const px = this.screenToWorldPx(clientX, clientY);
    return grid.pixelToTile(px.x, px.y);
  }

  private rebuildStaticChunks(
    buildingList: SortedPlacement[],
    objectList: SortedPlacement[],
    grid: TownGrid,
    sprites: SpriteBank
  ): void {
    this.chunkMap.clear();
    const originX = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const ts = grid.tileSize;

    const indexList = (list: SortedPlacement[], layer: number) => {
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        p._layer = layer;
        p._tieKey = layer * 100000 + i;
        p._bobs = isBobbingSprite(p.sprite);
        p._sheer = Boolean(p.sprite?.startsWith("touhou/props/bamboo_"));
        const img = p.sprite ? sprites.get(p.sprite) : null;
        let minX: number;
        let minY: number;
        let maxX: number;
        let maxYpx: number;
        if (img) {
          const w = img.w;
          const h = img.h;
          const pivX0 = p.pivotX ?? w / 2;
          const pivY0 = p.pivotY ?? h / 2;
          const worldPxX = (p.x + 0.5 + (p.offX ?? 0) - originX) * ts;
          const worldPxY = (maxY - (p.y + 0.5 + (p.offY ?? 0)) + 1.0) * ts;
          const drawY = Math.round(worldPxY - (h - pivY0));
          const drawX = p.flipX ? Math.round(worldPxX - (w - pivX0)) : Math.round(worldPxX - pivX0);
          p._img = img;
          p._drawX = drawX;
          p._drawY = drawY;
          p._w = w;
          p._h = h;
          p._bottomY = drawY + h - sunken(p.sprite);
          minX = drawX;
          minY = drawY;
          maxX = drawX + w;
          maxYpx = drawY + h;
        } else {
          p._img = undefined;
          p._bottomY = p.sortY;
          const cx = (p.x - originX) * ts;
          minX = cx - 96;
          maxX = cx + 96;
          minY = p.sortY - 192;
          maxYpx = p.sortY + 32;
        }
        const cx0 = Math.floor(minX) >> CHUNK_SHIFT;
        const cx1 = Math.floor(maxX) >> CHUNK_SHIFT;
        const cy0 = Math.floor(minY) >> CHUNK_SHIFT;
        const cy1 = Math.floor(maxYpx) >> CHUNK_SHIFT;
        for (let cx = cx0; cx <= cx1; cx++) {
          const base = (cx + 1024) << 11;
          for (let cy = cy0; cy <= cy1; cy++) {
            const key = base | (cy + 1024);
            let bucket = this.chunkMap.get(key);
            if (!bucket) {
              bucket = [];
              this.chunkMap.set(key, bucket);
            }
            bucket.push(p);
          }
        }
      }
    };

    indexList(buildingList, 10);
    indexList(objectList, 20);
  }

  /** Incrementally update only entities whose lazy sprite just finished loading. */
  private updateDirtyStaticSprites(
    buildingList: SortedPlacement[],
    objectList: SortedPlacement[],
    grid: TownGrid,
    sprites: SpriteBank,
    dirty: Set<string>
  ): void {
    const originX = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const ts = grid.tileSize;

    const patchList = (list: SortedPlacement[], layer: number) => {
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (!p.sprite || !dirty.has(p.sprite)) continue;
        const img = sprites.get(p.sprite);
        if (!img) continue;
        p._layer = layer;
        p._tieKey = layer * 100000 + i;
        p._bobs = isBobbingSprite(p.sprite);
        p._sheer = Boolean(p.sprite?.startsWith("touhou/props/bamboo_"));
        const w = img.w;
        const h = img.h;
        const pivX0 = p.pivotX ?? w / 2;
        const pivY0 = p.pivotY ?? h / 2;
        const worldPxX = (p.x + 0.5 + (p.offX ?? 0) - originX) * ts;
        const worldPxY = (maxY - (p.y + 0.5 + (p.offY ?? 0)) + 1.0) * ts;
        const drawY = Math.round(worldPxY - (h - pivY0));
        const drawX = p.flipX ? Math.round(worldPxX - (w - pivX0)) : Math.round(worldPxX - pivX0);
        p._img = img;
        p._drawX = drawX;
        p._drawY = drawY;
        p._w = w;
        p._h = h;
        p._bottomY = drawY + h - sunken(p.sprite);

        const cx0 = Math.floor(drawX) >> CHUNK_SHIFT;
        const cx1 = Math.floor(drawX + w) >> CHUNK_SHIFT;
        const cy0 = Math.floor(drawY) >> CHUNK_SHIFT;
        const cy1 = Math.floor(drawY + h) >> CHUNK_SHIFT;
        for (let cx = cx0; cx <= cx1; cx++) {
          const base = (cx + 1024) << 11;
          for (let cy = cy0; cy <= cy1; cy++) {
            const key = base | (cy + 1024);
            let bucket = this.chunkMap.get(key);
            if (!bucket) {
              bucket = [];
              this.chunkMap.set(key, bucket);
            }
            if (!bucket.includes(p)) bucket.push(p);
          }
        }
      }
    };

    patchList(buildingList, 10);
    patchList(objectList, 20);
  }

  render(opts: RenderFrameOpts): void {
    const {
      now, dt, simMs, rttMs, jitterMs, slowLine, grid, groundImg, tilemap, interior, sprites, skins, worldVersion,
      buildingList, objectList, entities, local, renderX, renderY,
      myName, mySkinIdx, myVehicle, myTyping, mySitting, dialogueOpen, editMode, hoverTile, selectedEntityId, transport, busSystem, easterEggs, weather, spellFx, passport, critters, toys,
    } = opts;
    const unnoticedAlpha = opts.unnoticedAlpha ?? 1;
    const fxNow = !interior && easterEggs ? easterEggs.getFxNow(now) : now;

    const tDraw0 = this.perfOn ? performance.now() : 0;
    if (dt > 0) {
      this.fpsSmooth = this.fpsSmooth * 0.9 + (1 / dt) * 0.1;
    }
    if (this.perfOn) this.simMsSmooth = this.simMsSmooth * 0.85 + simMs * 0.15;

    // Never index outdoor static chunks while inside a building interior (`grid` is the interior's 16x12 grid!)
    if (!interior) {
      const layout = worldVersion * 4096 + (opts.awayVersion ?? 0);
      if (this.indexedWorldVer !== layout || this.indexedGrid !== grid) {
        this.indexedWorldVer = layout;
        this.indexedGrid = grid;
        this.indexedSpriteVer = sprites.loadedVersion;
        sprites.consumeDirtySprites();
        this.rebuildStaticChunks(buildingList, objectList, grid, sprites);
      } else if (this.indexedSpriteVer !== sprites.loadedVersion) {
        this.indexedSpriteVer = sprites.loadedVersion;
        const dirty = sprites.consumeDirtySprites();
        if (dirty === null) {
          // Atlas batch or reset — full re-index
          this.rebuildStaticChunks(buildingList, objectList, grid, sprites);
        } else if (dirty.size > 0) {
          // Incremental update for only newly loaded lazy sprites (avoids full-town chunkMap rebuild)
          this.updateDirtyStaticSprites(buildingList, objectList, grid, sprites, dirty);
        }
      }
    }

    const ctx = this.ctx;
    const originX = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const ts = grid.tileSize;
    this.frameNo++;
    this.labelBudget = NEW_LABELS_PER_FRAME;
    this.bubbleBudget = NEW_BUBBLES_PER_FRAME;
    if ((this.frameNo & 127) === 0) this.sweepChatBubbles();

    // Inline tileToPixel for local target (zero Vec2 allocation); follow active transport/bus camera when riding
    const tCam = !interior ? (transport?.getCameraTarget() ?? busSystem?.getCameraTarget() ?? toys?.eyes(now) ?? null) : null;
    const camTileX = tCam ? tCam.x : renderX;
    const camTileY = tCam ? tCam.y : renderY;
    const targetPxX = (renderX + 0.5 - originX) * ts;
    const targetPxY = (maxY - renderY + 0.5) * ts;
    const camTargetPxX = (camTileX + 0.5 - originX) * ts;
    let camTargetPxY = (maxY - camTileY + 0.5) * ts;
    if (!interior && toys?.riding) camTargetPxY -= toys.riding.upOf(0) * 0.8;
    if (toys) camTargetPxY -= toys.lifted(0, now) * 0.7;
    if (interior && toys?.room) camTargetPxY -= toys.room.z(0, now) * 0.75 + (toys.room.look?.() ?? 0);
    const camAlpha = 1 - Math.exp(-dt * (tCam ? 10 : 8));
    this.cam.x += (camTargetPxX - this.cam.x) * camAlpha;
    this.cam.y += (camTargetPxY - this.cam.y) * camAlpha;

    const vw = this.vw;
    const vh = this.vh;
    const zoom = this.cam.zoom;
    const halfW = vw / (2 * zoom);
    const halfH = vh / (2 * zoom);
    const worldW = interior ? interior.width * 32 : tilemap ? tilemap.widthPx : groundImg.width > 0 ? groundImg.width : grid.width * ts;
    const worldH = interior ? interior.height * 32 : tilemap ? tilemap.heightPx : groundImg.height > 0 ? groundImg.height : grid.height * ts;
    if (worldW <= halfW * 2) this.cam.x = worldW / 2;
    else this.cam.x = Math.max(halfW, Math.min(worldW - halfW, this.cam.x));
    if (worldH <= halfH * 2) this.cam.y = worldH / 2;
    else this.cam.y = Math.max(halfH, Math.min(worldH - halfH, this.cam.y));

    const viewMinX = this.cam.x - halfW;
    const viewMaxX = this.cam.x + halfW;
    const viewMinY = this.cam.y - halfH;
    const viewMaxY = this.cam.y + halfH;

    const dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    // Skip full-screen fillRect overdraw when opaque outdoor tilemap covers 100% of the viewport
    if (interior || !tilemap || viewMinX < 0 || viewMinY < 0 || viewMaxX > worldW || viewMaxY > worldH) {
      ctx.fillStyle = interior ? (this.interiorRenderer?.getBgColor(interior) ?? "#1b1918") : "#1b1918";
      ctx.fillRect(0, 0, vw, vh);
    }

    // Direct world transform without per-frame ctx.save()/restore(), snapped to physical pixels (+ zero-alloc impact shake)
    let shakeX = 0;
    let shakeY = 0;
    if (!interior && transport) {
      const tsOff = transport.getShakeOffset(now);
      shakeX += tsOff.sx;
      shakeY += tsOff.sy;
    }
    if (!interior && easterEggs) {
      const esOff = easterEggs.getShakeOffset(now);
      shakeX += esOff.sx;
      shakeY += esOff.sy;
    }
    const worldScale = dpr * zoom;
    const worldTx = Math.round((vw / 2 - this.cam.x * zoom + shakeX) * dpr);
    const worldTy = Math.round((vh / 2 - this.cam.y * zoom + shakeY) * dpr);
    ctx.setTransform(worldScale, 0, 0, worldScale, worldTx, worldTy);

    const zone: BakedZone | null = interior && this.interiorRenderer ? this.interiorRenderer.zoneFor(interior) : null;
    const view = this.viewRect;
    view.minX = viewMinX;
    view.minY = viewMinY;
    view.maxX = viewMaxX;
    view.maxY = viewMaxY;
    if (zone) {
      // Art-pack interior: draw only the visible part of the baked background
      const bg = zone.background;
      const sx = Math.max(0, Math.floor(viewMinX));
      const sy = Math.max(0, Math.floor(viewMinY));
      const ex = Math.min(bg.width, Math.ceil(viewMaxX));
      const ey = Math.min(bg.height, Math.ceil(viewMaxY));
      if (ex > sx && ey > sy) ctx.drawImage(bg, sx, sy, ex - sx, ey - sy, sx, sy, ex - sx, ey - sy);
      zone.drawUnder?.(ctx, now, view);
    } else if (interior) {
      if (!this.interiorRenderer) {
        this.ensureInteriorRenderer();
      } else {
        // Themed room (also the placeholder while an art pack loads): props/rugs come from the interior atlas
        if (!interior.art && ((interior.props && interior.props.length > 0) || (interior.rugs && interior.rugs.length > 0))) {
          void this.interiorRenderer.ensurePropsAtlas(sprites);
        }
        this.interiorRenderer.draw(ctx, interior, now, sprites);
      }
    } else if (tilemap) {
      tilemap.draw(ctx, viewMinX, viewMinY, viewMaxX, viewMaxY, fxNow);
      for (const floor of opts.toys?.outings.floors(now) ?? []) {
        const k = floor.canvas.width / tilemap.widthPx;
        const x0 = Math.max(0, Math.floor(viewMinX * k)), y0 = Math.max(0, Math.floor(viewMinY * k));
        const w = Math.min(floor.canvas.width, Math.ceil(viewMaxX * k) + 1) - x0, h = Math.min(floor.canvas.height, Math.ceil(viewMaxY * k) + 1) - y0;
        if (w > 0 && h > 0) {
          ctx.globalAlpha = floor.alpha;
          ctx.drawImage(floor.canvas, x0, y0, w, h, x0 / k, y0 / k, w / k, h / k);
          ctx.globalAlpha = 1;
        }
      }
      opts.toys?.frost?.draw(ctx, now, viewMinX, viewMinY, viewMaxX, viewMaxY);
      drawOutdoorUnderFx(ctx, fxNow, view, grid);
      weather?.drawUnderWorld(ctx, fxNow, view, grid);
      critters?.drawUnderWorld(ctx, fxNow, view, grid);
      easterEggs?.drawUnderWorld(ctx, fxNow, view, grid);
    } else {
      const sx = Math.max(0, Math.floor(viewMinX));
      const sy = Math.max(0, Math.floor(viewMinY));
      const ex = Math.min(groundImg.width, Math.ceil(viewMaxX));
      const ey = Math.min(groundImg.height, Math.ceil(viewMaxY));
      if (ex > sx && ey > sy) {
        ctx.drawImage(groundImg, sx, sy, ex - sx, ey - sy, sx, sy, ex - sx, ey - sy);
      }
    }

    // Subtle animated gold doorstep markers on outdoor enterable buildings (batched, zero per-frame string allocs)
    if (!interior) {
      let visDoors = 0;
      const dMinX = viewMinX - 32;
      const dMaxX = viewMaxX + 32;
      const dMinY = viewMinY - 32;
      const dMaxY = viewMaxY + 32;
      const doors = this.doorMarkers();
      for (let i = 0; i < doors.length; i++) {
        const door = doors[i];
        if (opts.toys?.outings.nowhere(door.x, door.y)) continue;
        const dpx = (door.x + 0.5 - originX) * ts;
        const dpy = (maxY - door.y + 0.5) * ts;
        if (dpx < dMinX || dpx > dMaxX || dpy < dMinY || dpy > dMaxY) continue;
        if (visDoors >= this.visDoorX.length) {
          const nextX = new Int32Array(this.visDoorX.length * 2);
          const nextY = new Int32Array(this.visDoorY.length * 2);
          nextX.set(this.visDoorX);
          nextY.set(this.visDoorY);
          this.visDoorX = nextX;
          this.visDoorY = nextY;
        }
        this.visDoorX[visDoors] = Math.round(dpx);
        this.visDoorY[visDoors] = Math.round(dpy);
        visDoors++;
      }
      if (visDoors > 0) {
        const pulse = 0.55 + 0.35 * Math.sin(fxNow * 0.005);
        const bobY = Math.round(Math.sin(fxNow * 0.005) * 1.5);
        // Pass 1: all glowing doorway mats
        ctx.fillStyle = "#facc15";
        ctx.globalAlpha = pulse * 0.22;
        for (let i = 0; i < visDoors; i++) {
          ctx.fillRect(this.visDoorX[i] - 10, this.visDoorY[i] - 6, 20, 12);
        }
        // Pass 2: all pixel chevrons pointing north into doorways
        ctx.fillStyle = "#fef08a";
        ctx.globalAlpha = pulse;
        for (let i = 0; i < visDoors; i++) {
          const cx = this.visDoorX[i];
          const cy = this.visDoorY[i] - 2 + bobY;
          ctx.fillRect(cx - 1, cy - 3, 2, 2);
          ctx.fillRect(cx - 3, cy - 1, 6, 2);
          ctx.fillRect(cx - 5, cy + 1, 3, 2);
          ctx.fillRect(cx + 2, cy + 1, 3, 2);
        }
        ctx.globalAlpha = 1;
      }
    }

    // Viewport-culled edit-mode walkable overlay
    if (editMode && !interior) {
      ctx.fillStyle = "rgba(34, 197, 94, 0.24)";
      const lx0 = Math.max(0, Math.floor(viewMinX / ts));
      const lx1 = Math.min(grid.width - 1, Math.ceil(viewMaxX / ts));
      const row0 = Math.max(0, Math.floor(viewMinY / ts));
      const row1 = Math.min(grid.height - 1, Math.ceil(viewMaxY / ts));
      for (let row = row0; row <= row1; row++) {
        const ly = grid.height - 1 - row;
        const rowBase = ly * grid.width;
        const py = row * ts + 1;
        for (let lx = lx0; lx <= lx1; lx++) {
          if (grid.walkable[rowBase + lx]) {
            ctx.fillRect(lx * ts + 1, py, ts - 2, ts - 2);
          }
        }
      }
      if (hoverTile) {
        const hpx = (hoverTile.x + 0.5 - originX) * ts;
        const hpy = (maxY - hoverTile.y + 0.5) * ts;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(hpx - 16, hpy - 16, 32, 32);
      }
    }

    if (local.clickRing && now < local.clickRing.until) {
      const rpx = (local.clickRing.x + 0.5 - originX) * ts;
      const rpy = (maxY - local.clickRing.y + 0.5) * ts;
      const rem = Math.max(0, Math.min(1, (local.clickRing.until - now) / 450));
      const radius = 4 + (1 - rem) * 10;
      ctx.globalAlpha = rem * 0.9;
      ctx.strokeStyle = local.clickRing.ok ? "#ffffff" : "#ef4444";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rpx, rpy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Frustum-culled active character assembly (zero off-screen char sorting/text cost)
    const charMinX = viewMinX - 56;
    const charMaxX = viewMaxX + 56;
    const charMinY = viewMinY - 72;
    const charMaxY = viewMaxY + 56;

    this.activeChars.length = 0;
    const busPassengers: BusPassenger[] = [];
    const cablePassengers: CablePassenger[] = [];
    let poppingIn = 0;
    for (const r of entities.values()) {
      // Outdoor NPCs with FLAG_SITTING are riding either a Campus Loop Bus (!moving) or Aerial Cable Car (moving)!
      if (!interior && r.isNpc && r.sitting) {
        const sprite = lookSprite(skins, toys?.skinOf(r.id, r.skinIdx) ?? r.skinIdx);
        const chat = now < r.chatUntil ? r.chatText : "";
        if (r.moving) {
          const cab = decodeNpcCable(r.vehicle, r.stepParity);
          cablePassengers.push({
            lineIdx: cab.lineIdx,
            cabinIdx: cab.cabinIdx,
            name: r.name,
            sprite,
            chat,
          });
        } else {
          const seat = decodeNpcBusSeat(r.vehicle, r.stepParity);
          busPassengers.push({
            busIdx: seat.busIdx,
            seatIdx: seat.seatIdx,
            name: r.name,
            sprite,
            chat,
          });
        }
        continue;
      }
      if (!interior && toys?.isAloft(r.id)) continue;
      const px = (r.x + 0.5 - originX) * ts;
      const py = (maxY - r.y + 0.5) * ts;
      if (px < charMinX || px > charMaxX || py < charMinY || py > charMaxY) continue;
      const age = (now - r.spawnedAt) / 180;
      const c = this.allocChar();
      const ddx = px - targetPxX;
      const ddy = py - targetPxY;
      c.distSq = ddx * ddx + ddy * ddy;
      c.px = px;
      c.py = py;
      c.sprite = lookSprite(skins, toys?.skinOf(r.id, r.skinIdx) ?? r.skinIdx);
      if (toys) c.sprite = toys.tanned(r.id, c.sprite);
      c.dir = r.dir;
      c.moving = r.moving;
      c.parity = r.stepParity;
      c.phase = r.animTime % 1;
      c.name = r.name;
      c.chat = now < r.chatUntil ? r.chatText : "";
      c.isLocal = false;
      c.isNpc = r.isNpc;
      c.talking = r.talking;
      c.thought = r.thought;
      c.vehicle = seenRide(r.vehicle, r.id, now, r.kit);
      c.sitting = r.sitting;
      c.sortY = 0;
      c.headroom = 0;
      c.bouncePx = toys ? toys.hopPx(r.id, now) + (toys.riding?.fx.hopPx(r.id, now) ?? 0) : 0;
      c.entityId = r.id;
      c.alpha = 1;
      if (disguiseOf(r.skinIdx)) {
        c.name = "";
        c.headroom = thingHeadroom(sprites, c.sprite);
      }
      if (toys) {
        c.headroom += toys.headroom(r.id);
        c.dir = toys.dirOf(r.id, r.dir, now);
        const seen = toys.alphaOf(r.id, now);
        if (seen < 1) {
          c.alpha *= seen;
          c.name = "";
        }
      }
      if (!interior && isUnnoticed(r.name, r.isNpc)) {
        c.alpha = unnoticedAlpha;
        c.name = "";
        c.thought = false;
      }
      if (age >= 1) {
        c.scale = 1;
      } else {
        const inv = 1 - Math.max(0, age);
        c.scale = 1 - inv * inv * inv;
      }
      if (!interior) {
        const perch = perchOf(c.sprite, r.isNpc, r.moving);
        if (perch) {
          // Up on the roof: drawn just in front of the building, and heard from there
          c.px = (perch.bx + 0.5 - originX) * ts + perch.dx;
          const foot = (maxY - perch.by + 0.5) * ts + 16;
          c.py = foot - perch.up;
          c.sortY = foot + 1;
          c.sitting = true;
        }
        if (!c.chat) c.chat = dozing(c.sprite, r.isNpc, r.moving || r.talking);
      }
      if (c.scale < 0.99) poppingIn++;
      this.lifted(c, toys, now);
      const away = toys?.adrift(r.id, now);
      if (away) {
        c.px = (away.x + 0.5 - originX) * ts;
        c.py = (maxY - away.y + 0.5) * ts;
      }
    }
    if (poppingIn > POP_IN_MAX) {
      for (let i = 0; i < this.activeChars.length; i++) this.activeChars[i].scale = 1;
    }
    if (toys) {
      for (let i = 0; i < this.activeChars.length; i++) {
        const c = this.activeChars[i];
        const k = toys.sizeOf(c.entityId, now);
        if (k === 1) continue;
        c.scale *= k;
        c.headroom += (k - 1) * 34;
      }
    }
    this.labelCutoffSq = this.computeLabelCutoff();

    const hideLocal = !interior && (Boolean(transport?.hidesGroundPlayer()) || Boolean(busSystem?.isRiding()));
    const bouncePx = (!interior && easterEggs ? easterEggs.getPlayerBouncePx(now) : 0) + (toys ? toys.hopPx(0, now) + (toys.riding?.fx.hopPx(0, now) ?? 0) : 0);
    const mySpritePath = toys?.tanned(0, lookSprite(skins, mySkinIdx)) ?? lookSprite(skins, mySkinIdx);
    if (!hideLocal) {
      const lc = this.allocChar();
      lc.px = targetPxX;
      lc.py = targetPxY;
      lc.bouncePx = bouncePx;
      lc.sprite = mySpritePath;
      const seen = toys ? toys.alphaOf(0, now) : 1;
      lc.dir = toys ? toys.dirOf(0, local.dir, now) : local.dir;
      lc.moving = local.moving;
      lc.parity = local.stepParity;
      lc.phase = local.stepProgress;
      lc.name = interior && seen === 0 ? "" : myName;
      lc.chat = now < local.chatUntil ? local.chatText : "";
      lc.isLocal = true;
      lc.isNpc = false;
      lc.talking = dialogueOpen;
      this.dialogueOpen = dialogueOpen;
      lc.thought = myTyping;
      lc.vehicle = seenRide(myVehicle, 0, now);
      lc.sortY = 0;
      lc.headroom = (lc.scale - 1) * 34 + (disguiseOf(mySkinIdx) ? thingHeadroom(sprites, mySpritePath) : 0) + (toys ? toys.headroom(0) : 0);
      lc.sitting = mySitting;
      lc.scale = toys ? toys.sizeOf(0, now) : 1;
      lc.entityId = 0;
      lc.alpha = seen;
      lc.distSq = 0;
      this.lifted(lc, toys, now);
      const away = toys?.adrift(0, now);
      if (away) {
        lc.px = (away.x + 0.5 - originX) * ts;
        lc.py = (maxY - away.y + 0.5) * ts;
      }
    }

    // Unified 3/4 bottom-baseline Y-sorting using pooled DrawItems & spatial chunk culling
    this.drawCount = 0;
    for (let i = 0; i < this.activeChars.length; i++) {
      const c = this.activeChars[i];
      // Seated characters render cleanly IN FRONT of bench backrests / café chairs (layer 20, bottomY = py + 14)
      if (c.sortY > 0) {
        this.pushDraw(c.sortY, 25, c, null, null, -1, c.entityId);
      } else if (c.sitting) {
        this.pushDraw(c.py + 18, 25, c, null, null, -1, c.entityId);
      } else {
        this.pushDraw(c.py + 11, 15, c, null, null, -1, c.entityId);
      }
    }

    if (zone) {
      // Interior art objects join the same bottom-baseline Y-sort as characters (columns occlude people)
      const objs = zone.objects;
      for (let i = 0; i < objs.length; i++) {
        const o = objs[i];
        if (o.x + o.w < viewMinX - 16 || o.x > viewMaxX + 16 || o.y + o.h < viewMinY - 16 || o.y > viewMaxY + 16) continue;
        this.pushDraw(o.baseY, 10, null, null, o, -1, i);
      }
    }

    if (!interior && critters) {
      for (let i = 0; i < critters.rabbits.length; i++) {
        const r = critters.rabbits[i]!;
        const rpx = (r.x + 0.5 - originX) * ts;
        const rpy = (maxY - r.y + 0.5) * ts;
        if (rpx + 18 < viewMinX || rpx - 18 > viewMaxX || rpy + 18 < viewMinY || rpy - 18 > viewMaxY) continue;
        this.pushDraw(rpy + 5, 14, null, null, null, i, i);
      }
    }

    const solids = (interior ? toys?.room?.solids : toys?.solids) ?? [];
    for (let i = 0; i < solids.length; i++) {
      const b = solids[i]!;
      const bx = (b.x + 0.5 - originX) * ts;
      const foot = (maxY - b.y + 0.5) * ts + 14;
      const paint = (g: CanvasRenderingContext2D): void => {
        if (!b.flat && !b.bare) sprites.drawShadow(g, bx, foot - 14, Dir.Down, 0);
        g.save();
        g.globalAlpha = b.alpha ?? 1;
        g.translate(Math.round(bx), Math.round(foot - b.z - (b.flat ? 14 : 0)));
        g.rotate(b.rot);
        g.drawImage(b.ref.img, b.ref.sx, b.ref.sy, b.ref.w, b.ref.h, -b.w / 2, -b.h / 2, b.w, b.h);
        g.restore();
      };
      // Whatever lies flat is under everybody's feet
      const depth = b.flat ? foot - 40 : foot;
      this.pushDraw(depth, 24, null, { id: "stray", kind: "prop", x: b.x, y: b.y, sortY: depth, _paint: paint } as unknown as SortedPlacement, null, -1, i);
    }

    if (!interior) {
      const visMinX = viewMinX - 16;
      const visMaxX = viewMaxX + 16;
      const visMinY = viewMinY - 16;
      const visMaxY = viewMaxY + 16;
      const cx0 = Math.floor(visMinX) >> CHUNK_SHIFT;
      const cx1 = Math.floor(visMaxX) >> CHUNK_SHIFT;
      const cy0 = Math.floor(visMinY) >> CHUNK_SHIFT;
      const cy1 = Math.floor(visMaxY) >> CHUNK_SHIFT;
      const stamp = ++this.visStamp;
      const giant = toys?.riding?.giant;
      if (giant?.up) {
        const at = giant.at();
        const gx = (at.x + 0.5 - originX) * ts;
        const gy = (maxY - at.y + 0.5) * ts;
        const body = gx + 90 < visMinX || gx - 90 > visMaxX || gy + 40 < visMinY || gy - at.z - 170 > visMaxY ? null : giant.figure(gx, gy);
        if (body) this.pushDraw(body._bottomY!, 26, null, body, null, -1, 0);
      }
      for (let cx = cx0; cx <= cx1; cx++) {
        const base = (cx + 1024) << 11;
        for (let cy = cy0; cy <= cy1; cy++) {
          const bucket = this.chunkMap.get(base | (cy + 1024));
          if (!bucket) continue;
          for (let i = 0; i < bucket.length; i++) {
            const p = bucket[i];
            if (p._visStamp === stamp) continue;
            p._visStamp = stamp;
            if (p._img) {
              if (p._drawX! + p._w! < visMinX || p._drawX! > visMaxX || p._drawY! + p._h! < visMinY || p._drawY! > visMaxY) {
                continue;
              }
            }
            // Hisoutensoku has got up: only its plinth is here
            const plinth = giant?.up && p.sprite === "touhou/hisoutensoku_statue.png" && p._img ? giant.stand(p) : null;
            this.pushDraw(p._bottomY ?? p.sortY, p._layer ?? 10, null, plinth ?? p, null, -1, p._tieKey ?? 0);
          }
        }
      }
    } else if (!interior.art && interior.props && interior.props.length > 0) {
      // Y-sorted pixel-art interior furniture & props (cached per room to avoid per-frame allocations)
      // Art-pack zones skip this: their prop sprites are pack keys, not atlas paths (they'd 404 as images)
      if (this.cachedInteriorId !== interior.id || !this.cachedInteriorPropsComplete) {
        const ts = 32;
        const maxY = interior.height - 1;
        const list: SortedPlacement[] = [];
        let complete = true;
        for (let i = 0; i < interior.props.length; i++) {
          const pr = interior.props[i];
          const img = sprites.get(pr.sprite);
          if (!img) {
            complete = false;
            continue;
          }
          const px = (pr.x + 0.5) * ts;
          const py = (maxY - pr.y + 0.5) * ts;
          const pivotX = pr.pivotX ?? img.w / 2;
          const pivotY = pr.pivotY ?? 14;
          const drawX = Math.round(px - pivotX);
          const drawY = Math.round(py + pivotY - img.h);
          const bottomY = py + pivotY;
          list.push({
            id: pr.id,
            kind: "prop",
            layer: pr.layer ?? 16,
            sprite: pr.sprite,
            x: pr.x,
            y: pr.y,
            pivotX,
            pivotY,
            flipX: pr.flipX,
            sortY: bottomY,
            _img: img,
            _drawX: drawX,
            _drawY: drawY,
            _w: img.w,
            _h: img.h,
            _bottomY: bottomY,
            _layer: pr.layer ?? 16,
          });
        }
        this.cachedInteriorId = interior.id;
        this.cachedInteriorProps = list;
        this.cachedInteriorPropsComplete = complete;
      }
      for (let i = 0; i < this.cachedInteriorProps.length; i++) {
        const ent = this.cachedInteriorProps[i];
        this.pushDraw(ent._bottomY!, ent._layer!, null, ent, null, -1, i);
      }
    }
    const pool = this.drawPool;
    const count = this.drawCount;
    this.sortDrawPool(pool, count);

    // Ground-shadow pass: every standing/riding shadow in one run of same-texture draws (batched),
    // before the Y-sorted pass so buildings in front still cover them. Seated shadows stay inline
    // (they must render on top of the bench they sit on).
    if (!interior && weather) {
      const sun = weather.sunShadow(now);
      if (sun.alpha > 0.02) {
        ctx.globalAlpha = sun.alpha;
        for (let i = 0; i < count; i++) {
          const ent = pool[i].ent;
          if (!ent || !ent._img || !ent.sprite || ent._bobs || castsNoShadow(ent.sprite)) continue;
          sprites.drawCastShadow(
            ctx, ent.sprite, ent._img, ent._drawX!, ent._bottomY! - SHADOW_FOOT, Boolean(ent.flipX),
            sun.lean, sun.length, worldScale, worldTx, worldTy
          );
        }
        ctx.globalAlpha = 1;
        ctx.setTransform(worldScale, 0, 0, worldScale, worldTx, worldTy);
      }
    }
    const skids = !interior ? toys?.riding?.fx : undefined;
    if (skids) {
      ctx.fillStyle = "#2a2430";
      for (const m of skids.marks) {
        const a = skids.markAlpha(m, now);
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        ctx.fillRect(Math.round((m.x + 0.5 - originX) * ts) - 1, Math.round((maxY - m.y + 0.5) * ts) - 1, 3, 2);
      }
      ctx.globalAlpha = 1;
    }
    const sun = !interior && weather !== null && weather !== undefined && weather.sunlit(now);
    for (let i = 0; i < this.activeChars.length; i++) {
      const c = this.activeChars[i];
      if (!c.sitting && c.alpha > 0.4) sprites.drawShadow(ctx, c.px, c.py, c.dir, c.vehicle);
    }

    for (let i = 0; i < count; i++) {
      const item = pool[i];
      const art = item.art;
      if (art) {
        if (art.sheer && hides(art.x, art.y, art.w, art.baseY, targetPxX, targetPxY)) {
          ctx.globalAlpha = SHEER;
          ctx.drawImage(art.img, art.x, art.y);
          ctx.globalAlpha = 1;
        } else ctx.drawImage(art.img, art.x, art.y);
        continue;
      }
      if (item.rabbitIdx >= 0 && critters) {
        critters.drawSingleRabbit(ctx, item.rabbitIdx, fxNow, grid);
        continue;
      }
      const c = item.char;
      if (c) {
        if (c.alpha <= 0.02) continue;
        ctx.globalAlpha = c.alpha;
        const drawPy = c.py - c.bouncePx;
        if (c.isLocal && !interior) {
          passport?.drawTrail(ctx, now, view, c.px, drawPy);
        }
        if (c.scale < 0.99 || c.scale > 1.01 || c.flat !== 1) {
          // Spawn pop-in: direct scaled transform (no save/restore state stack)
          const s = worldScale * c.scale;
          ctx.setTransform(s * (2 - c.flat) ** 0.4, 0, 0, s * c.flat, worldTx + Math.round(c.px) * worldScale, worldTy + Math.round(drawPy + 10) * worldScale);
          sprites.drawCharacter(ctx, c.sprite, 0, -10, c.dir, c.moving, c.parity, c.phase, c.vehicle, c.sitting, false, c.vehicle !== 0 ? (toys?.riding?.fx.leanOf(c.entityId) ?? 0) : 0);
          ctx.setTransform(worldScale, 0, 0, worldScale, worldTx, worldTy);
        } else {
          sprites.drawCharacter(ctx, c.sprite, c.px, drawPy, c.dir, c.moving, c.parity, c.phase, c.vehicle, c.sitting, false, c.vehicle !== 0 ? (toys?.riding?.fx.leanOf(c.entityId) ?? 0) : 0);
        }
        const acc = interior ? null : accessoryOf(c.sprite, c.isNpc, c.moving, c.talking, c.vehicle !== 0 || c.sitting, sun);
        if (acc) {
          if (acc === "parasol") c.headroom = PARASOL_HEADROOM;
          const at = accessoryOffset(acc, c.dir, now);
          ctx.drawImage(accessorySprite(acc), Math.round(c.px + at.x), Math.round(drawPy + at.y));
        }
        ctx.globalAlpha = 1;
      } else {
        const ent = item.ent!;
        if (ent._paint) {
          ent._paint(ctx);
          continue;
        }
        const sel = editMode && ent.id === selectedEntityId;
        const bob = ent._bobs ? Math.round(Math.sin(fxNow * 0.0022 + ent.x * 0.9) * 1.3) : 0;
        if (ent._img && ent.sprite !== undefined) {
          const pale = ent._sheer && !hideLocal && hides(ent._drawX!, ent._drawY!, ent._w!, ent._bottomY!, targetPxX, targetPxY);
          if (pale) ctx.globalAlpha = SHEER;
          sprites.drawCachedPlacement(
            ctx,
            ent.sprite,
            ent._img,
            ent._drawX!,
            ent._drawY! + bob,
            ent._w!,
            ent._h!,
            Boolean(ent.flipX),
            sel
          );
          if (pale) ctx.globalAlpha = 1;
        } else if (bob !== 0) {
          ctx.setTransform(worldScale, 0, 0, worldScale, worldTx, worldTy + bob * worldScale);
          sprites.drawEntity(ctx, ent, originX, maxY, ts, sel);
          ctx.setTransform(worldScale, 0, 0, worldScale, worldTx, worldTy);
        } else {
          sprites.drawEntity(ctx, ent, originX, maxY, ts, sel);
        }
      }
    }

    if (zone) {
      // Interior light & atmosphere (god rays, dust motes, station sparkles) over objects and characters
      zone.drawOver?.(ctx, now, view);
      if (toys?.room) this.drawToys(ctx, toys, now, renderX, renderY, grid, sprites);
    } else if (interior && this.interiorRenderer) {
      this.interiorRenderer.drawForeground(ctx, interior);
      this.interiorRenderer.drawStationBadges(ctx, interior, now);
    } else if (!interior) {
      busSystem?.drawBuses(ctx, fxNow, view, grid, sprites, mySpritePath, busPassengers);
      drawOutdoorOverFx(ctx, fxNow, view, grid, pool, count);
      critters?.drawOverWorld(ctx, fxNow, view, grid);
      transport?.drawOverWorld(ctx, fxNow, view, grid, sprites, mySpritePath, local.dir, myName, cablePassengers);
      weather?.drawOverWorld(ctx, fxNow, view, grid, pool, count, busSystem?.buses);
      critters?.drawGlowOverWorld(ctx, fxNow, view, grid);
      spellFx?.drawOverWorld(ctx, fxNow, view);
      if (toys) this.drawToys(ctx, toys, now, renderX, renderY, grid, sprites);
      easterEggs?.drawOverWorld(ctx, now, view, grid, hideLocal ? NaN : targetPxX, targetPxY - bouncePx);
    }

    // Nameplates first (all from the shared atlas texture -> batched), then speech bubbles on top
    for (let i = 0; i < this.activeChars.length; i++) {
      this.drawLabel(this.activeChars[i]);
    }
    for (let i = 0; i < this.activeChars.length; i++) {
      this.drawBubble(this.activeChars[i], now);
    }

    // Smooth room-transition fade curtain (reset to screen-space transform first, zero string alloc)
    if (this.fadeAlpha > 0.01) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = mood.curtain;
      ctx.globalAlpha = this.fadeAlpha;
      ctx.fillRect(0, 0, vw, vh);
      ctx.globalAlpha = 1;
      if (!this.fadeHold) {
        this.fadeAlpha = Math.max(0, this.fadeAlpha - dt * 4.5);
      }
    }
    if (this.perfOn) {
      const drawMs = performance.now() - tDraw0;
      this.drawMsSmooth = this.drawMsSmooth * 0.85 + drawMs * 0.15;
      if (now - this.lastPerfPaint > 200) {
        this.lastPerfPaint = now;
        const jitPart = jitterMs !== undefined ? ` (jit ${Math.round(jitterMs)} ms)` : "";
        this.perfHud.textContent =
          `FPS   : ${Math.round(this.fpsSmooth)}\n` +
          `Sim   : ${this.simMsSmooth.toFixed(2)} ms\n` +
          `Draw  : ${this.drawMsSmooth.toFixed(2)} ms\n` +
          `RTT   : ${Math.round(rttMs)} ms${jitPart}\n` +
          `Vis   : ${this.activeChars.length} chars / ${count} draws` +
          (Number.isFinite(this.labelCutoffSq) ? ` (LOD labels)\n` : `\n`) +
          `Zoom  : ${zoom}x (DPR ${this.dpr.toFixed(2)}, Q ${Math.round(this.dprScale * 100)}%)` +
          (slowLine ? `\n${slowLine}` : "");
      }
    }
  }

  private doorCache: { version: number; list: Array<{ x: number; y: number }> } = { version: -1, list: [] };

  /** Outdoor tiles in front of every enterable entrance (main building doors + extra interior doors). */
  private doorMarkers(): Array<{ x: number; y: number }> {
    const v = interiorsVersion();
    if (this.doorCache.version !== v) {
      const list: Array<{ x: number; y: number }> = [];
      for (const def of INTERIORS) if (def.buildingId) list.push(def.returnDoor);
      for (const d of allInteriorDoors()) list.push({ x: d.door.x, y: d.door.y });
      this.doorCache = { version: v, list };
    }
    return this.doorCache.list;
  }

  /** On Hisoutensoku, or under its foot. */
  private lifted(c: CharSlot, toys: ToyBox | null | undefined, now: number): void {
    const riding = toys?.riding;
    c.flat = toys?.flat(c.entityId, now) ?? 1;
    if (riding?.benched(c.entityId)) {
      c.sitting = true;
      c.vehicle = 0;
      c.bouncePx += riding.upOf(c.entityId);
      c.sortY = c.py + 34;
    }
    if (!riding?.giant) return;
    if (!riding.benched(c.entityId)) c.bouncePx += riding.upOf(c.entityId);
    if (riding.giant.riders.has(c.entityId)) c.sortY = riding.giant.baseline + 1;
  }

  private allocChar(): CharSlot {
    const idx = this.activeChars.length;
    let slot = this.charPool[idx];
    if (!slot) {
      slot = {
        px: 0, py: 0, sprite: "", dir: Dir.Down, moving: false, parity: 0, phase: 0,
        name: "", chat: "", isLocal: false, isNpc: false, talking: false, thought: false, vehicle: 0, sitting: false, sortY: 0, headroom: 0, scale: 1,
        bouncePx: 0, entityId: 0, distSq: 0, alpha: 1, flat: 1,
      };
      this.charPool.push(slot);
    }
    this.activeChars.push(slot);
    return slot;
  }

  private pushDraw(
    bottomY: number,
    layer: number,
    char: CharSlot | null,
    ent: SortedPlacement | null,
    art: ArtObject | null,
    rabbitIdx = -1,
    tieKey = 0
  ): void {
    const idx = this.drawCount++;
    let item = this.drawPool[idx];
    if (!item) {
      item = { bottomY, layer, tieKey, char, ent, art, rabbitIdx };
      this.drawPool.push(item);
    } else {
      item.bottomY = bottomY;
      item.layer = layer;
      item.tieKey = tieKey;
      item.char = char;
      item.ent = ent;
      item.art = art;
      item.rabbitIdx = rabbitIdx;
    }
  }

  /** Fast in-place Shell sort with strict (bottomY, layer, tieKey) total order — 100% eliminates Z-fighting flicker! */
  private sortDrawPool(arr: DrawItem[], n: number): void {
    if (n <= 1) return;
    for (let g = 0; g < CIURA_GAPS.length; g++) {
      const gap = CIURA_GAPS[g];
      if (gap >= n) continue;
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        const tb = temp.bottomY;
        const tl = temp.layer;
        const tk = temp.tieKey;
        let j = i;
        while (j >= gap) {
          const prev = arr[j - gap];
          if (
            prev.bottomY < tb ||
            (prev.bottomY === tb && (prev.layer < tl || (prev.layer === tl && prev.tieKey <= tk)))
          ) {
            break;
          }
          arr[j] = prev;
          j -= gap;
        }
        arr[j] = temp;
      }
    }
  }

  /**
   * Squared-distance cutoff for nameplates: Infinity normally; in crowds (> CROWD_LOD_CHARS visible)
   * the distance of the CROWD_LOD_LABELS-th nearest remote character (quickselect, no allocation).
   */
  private computeLabelCutoff(): number {
    const chars = this.activeChars;
    const n = chars.length;
    if (n <= CROWD_LOD_CHARS) return Infinity;
    if (this.lodScratch.length < n) this.lodScratch = new Float64Array(Math.max(n, this.lodScratch.length * 2));
    const a = this.lodScratch;
    for (let i = 0; i < n; i++) a[i] = chars[i].distSq;
    return kthSmallest(a, n, Math.min(n - 1, CROWD_LOD_LABELS));
  }

  private getNameLabel(name: string, color: string): AtlasLabel | null {
    let bucket = this.nameLabels.get(color);
    if (!bucket) {
      bucket = new Map();
      this.nameLabels.set(color, bucket);
    }
    const hit = bucket.get(name);
    if (hit) return hit;
    if (this.labelBudget <= 0) return null;
    this.labelBudget--;
    const atlas = (this.labelAtlas ??= new LabelAtlas(LABEL_ATLAS_SIZE, LABEL_SCALE, () => {
      if (this.labelAtlasResetFrame === this.frameNo) {
        // Already reset once this frame (>250 active chatting/visible labels); avoid intra-frame thrash
        this.labelBudget = 0;
        return;
      }
      this.labelAtlasResetFrame = this.frameNo;
      this.nameLabels.clear();
      // Allow all currently visible characters to repaint seamlessly on the same frame after an atlas reset
      this.labelBudget = Math.max(this.labelBudget, this.activeChars.length);
    }));
    this.measureCtx.font = LABEL_FONT;
    const w = Math.ceil(this.measureCtx.measureText(name).width) + 4;
    const h = 10;
    const label = atlas.add(w, h, (g) => {
      g.font = LABEL_FONT;
      g.textAlign = "center";
      g.lineJoin = "round";
      g.lineWidth = 2;
      g.strokeStyle = "#2b2020";
      g.strokeText(name, w / 2, 7.5);
      g.fillStyle = color;
      g.fillText(name, w / 2, 7.5);
    });
    // `add` may have cleared the atlas (and nameLabels) to make room: re-resolve the bucket
    let target = this.nameLabels.get(color);
    if (!target) {
      target = new Map();
      this.nameLabels.set(color, target);
    }
    target.set(name, label);
    return label;
  }

  private freeBubble(cache: Map<string, CachedSpriteLabel>, key: string, entry: CachedSpriteLabel): void {
    entry.canvas.width = 0;
    entry.canvas.height = 0;
    if (cache === this.chatBubbleCache) this.bubbleBytes -= entry.bytes;
    cache.delete(key);
  }

  /** Free chat bubbles that have not been drawn for BUBBLE_IDLE_FRAMES (their chat expired). */
  private sweepChatBubbles(): void {
    const cutoff = this.frameNo - BUBBLE_IDLE_FRAMES;
    for (const [key, entry] of this.chatBubbleCache) {
      if (entry.lastUsed < cutoff) this.freeBubble(this.chatBubbleCache, key, entry);
    }
  }

  /** Evict least-recently-drawn bubbles until `cache` is under its count/byte budget (only on a miss). */
  private evictBubbles(cache: Map<string, CachedSpriteLabel>, incomingBytes: number): void {
    const isChat = cache === this.chatBubbleCache;
    while (
      cache.size > 0 &&
      (cache.size >= BUBBLE_CACHE_MAX || (isChat && this.bubbleBytes + incomingBytes > BUBBLE_BYTES_MAX))
    ) {
      let oldestKey = "";
      let oldest: CachedSpriteLabel | null = null;
      for (const [key, entry] of cache) {
        if (!oldest || entry.lastUsed < oldest.lastUsed) {
          oldest = entry;
          oldestKey = key;
        }
      }
      if (!oldest) break;
      this.freeBubble(cache, oldestKey, oldest);
    }
  }

  private fontForSpan(sp: InlineSpan): string {
    if (sp.code) return "7.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    if (sp.bold && sp.italic) return "italic bold 8px sans-serif";
    if (sp.bold) return "bold 8px sans-serif";
    if (sp.italic) return "italic 8px sans-serif";
    return "8px sans-serif";
  }

  private wrapMarkdownLines(
    g: CanvasRenderingContext2D,
    mdLines: MarkdownLine[],
    maxW: number,
    maxLines: number
  ): Array<{
    kind: MarkdownLineKind;
    marker?: string;
    firstOfBlock: boolean;
    indent: number;
    runs: Array<InlineSpan & { w: number }>;
    width: number;
  }> {
    const out: Array<{
      kind: MarkdownLineKind;
      marker?: string;
      firstOfBlock: boolean;
      indent: number;
      runs: Array<InlineSpan & { w: number }>;
      width: number;
    }> = [];

    for (let li = 0; li < mdLines.length; li++) {
      if (out.length >= maxLines) break;
      const ml = mdLines[li];
      let indent = 0;
      if (ml.kind === "bullet" || ml.kind === "todo" || ml.kind === "done") {
        indent = 10;
      } else if (ml.kind === "ordered") {
        g.font = "bold 7.5px sans-serif";
        indent = Math.max(11, Math.ceil(g.measureText(ml.marker ?? "1.").width) + 3);
      }
      const lineMaxW = Math.max(24, maxW - indent);
      let curRuns: Array<InlineSpan & { w: number }> = [];
      let curW = 0;
      let isFirst = true;

      const pushLine = () => {
        out.push({
          kind: ml.kind,
          marker: ml.marker,
          firstOfBlock: isFirst,
          indent,
          runs: curRuns,
          width: indent + curW,
        });
        curRuns = [];
        curW = 0;
        isFirst = false;
      };

      const appendPiece = (sp: InlineSpan, piece: string, pw: number) => {
        const prev = curRuns[curRuns.length - 1];
        if (
          prev &&
          !sp.code &&
          !prev.code &&
          prev.bold === sp.bold &&
          prev.italic === sp.italic &&
          prev.strike === sp.strike &&
          prev.href === sp.href
        ) {
          prev.text += piece;
          prev.w += pw;
        } else {
          curRuns.push({ ...sp, text: piece, w: pw });
        }
        curW += pw;
      };

      const spans = ml.spans;
      for (let s = 0; s < spans.length; s++) {
        const sp = spans[s];
        g.font = this.fontForSpan(sp);
        if (sp.code) {
          const pad = 4;
          const fullW = Math.ceil(g.measureText(sp.text).width) + pad;
          if (fullW <= lineMaxW) {
            if (curW > 0 && curW + fullW > lineMaxW) {
              if (out.length === maxLines - 1) {
                appendPiece({ text: "…" }, "…", Math.ceil(g.measureText("…").width));
                pushLine();
                return out;
              }
              pushLine();
            }
            appendPiece(sp, sp.text, fullW);
            continue;
          }
        }

        const tokens = sp.text.match(/\s+|[^\s]+/g) ?? [sp.text];
        for (let t = 0; t < tokens.length; t++) {
          const tok = tokens[t];
          const tw = g.measureText(tok).width;
          if (curW === 0 && /^\s+$/.test(tok)) continue;
          if (curW + tw <= lineMaxW) {
            appendPiece(sp, tok, tw);
            continue;
          }
          if (curW > 0 && tw <= lineMaxW) {
            if (out.length === maxLines - 1) {
              g.font = "8px sans-serif";
              appendPiece({ text: "…" }, "…", Math.ceil(g.measureText("…").width));
              pushLine();
              return out;
            }
            pushLine();
            if (!/^\s+$/.test(tok)) appendPiece(sp, tok, tw);
            continue;
          }
          const chars = Array.from(tok);
          for (let ci = 0; ci < chars.length; ci++) {
            const ch = chars[ci];
            const cw = g.measureText(ch).width;
            if (curW > 0 && curW + cw > lineMaxW) {
              if (out.length === maxLines - 1) {
                g.font = "8px sans-serif";
                appendPiece({ text: "…" }, "…", Math.ceil(g.measureText("…").width));
                pushLine();
                return out;
              }
              pushLine();
              if (ch === " ") continue;
            }
            appendPiece(sp, ch, cw);
          }
        }
      }

      if (curRuns.length > 0 || isFirst) {
        if (out.length === maxLines - 1 && li < mdLines.length - 1) {
          g.font = "8px sans-serif";
          appendPiece({ text: "…" }, "…", Math.ceil(g.measureText("…").width));
        }
        pushLine();
      }
    }

    if (out.length === 0) {
      out.push({ kind: "text", firstOfBlock: true, indent: 0, runs: [], width: 0 });
    }
    return out;
  }

  private getBubbleSprite(text: string, style: "chat" | "typing" | "icon"): CachedSpriteLabel | null {
    const cache =
      style === "chat" ? this.chatBubbleCache : style === "typing" ? this.typingBubbleCache : this.iconBubbleCache;
    let cached = cache.get(text);
    if (cached) {
      cached.lastUsed = this.frameNo;
      return cached;
    }
    if (style === "chat") {
      if (this.bubbleBudget <= 0) return null;
      this.bubbleBudget--;
    }
    const baseFont = style === "chat" ? "8px sans-serif" : style === "typing" ? "bold 8px sans-serif" : "9px sans-serif";
    this.measureCtx.font = baseFont;

    const maxInnerW = style === "chat" ? 176 : 72;
    const styledLines =
      style === "chat"
        ? this.wrapMarkdownLines(this.measureCtx, parseMarkdownLines(text), maxInnerW, 6)
        : [
            {
              kind: "text" as MarkdownLineKind,
              firstOfBlock: true,
              indent: 0,
              runs: [{ text, w: Math.ceil(this.measureCtx.measureText(text).width) }],
              width: Math.ceil(this.measureCtx.measureText(text).width),
            },
          ];

    let widest = 0;
    for (let i = 0; i < styledLines.length; i++) {
      const mw = Math.ceil(styledLines[i].width);
      if (mw > widest) widest = mw;
    }
    const lineH = 11;
    const padX = 6;
    const padY = 3;
    const w = Math.max(style === "typing" ? 30 : 20, Math.min(maxInnerW, widest) + padX * 2);
    const bodyH = styledLines.length * lineH + padY * 2;
    const tailH = 3;

    const canvasW = (w + 2) * LABEL_SCALE;
    const canvasH = (bodyH + tailH + 2) * LABEL_SCALE;
    const bytes = canvasW * canvasH * 4;
    this.evictBubbles(cache, bytes);
    const c = document.createElement("canvas");
    c.width = canvasW;
    c.height = canvasH;
    const g = c.getContext("2d")!;
    g.scale(LABEL_SCALE, LABEL_SCALE);

    const fill = "#f7efdc";
    const stroke = "#2b2020";
    const r = 1;
    g.fillStyle = fill;
    g.strokeStyle = stroke;
    g.lineWidth = 0.9;
    g.beginPath();
    g.moveTo(1 + r, 1);
    g.lineTo(1 + w - r, 1);
    g.quadraticCurveTo(1 + w, 1, 1 + w, 1 + r);
    g.lineTo(1 + w, 1 + bodyH - r);
    g.quadraticCurveTo(1 + w, 1 + bodyH, 1 + w - r, 1 + bodyH);
    g.lineTo(1 + w / 2 + 2.5, 1 + bodyH);
    g.lineTo(1 + w / 2, 1 + bodyH + tailH);
    g.lineTo(1 + w / 2 - 2.5, 1 + bodyH);
    g.lineTo(1 + r, 1 + bodyH);
    g.quadraticCurveTo(1, 1 + bodyH, 1, 1 + bodyH - r);
    g.lineTo(1, 1 + r);
    g.quadraticCurveTo(1, 1, 1 + r, 1);
    g.closePath();
    g.fill();
    g.stroke();

    if (style !== "chat") {
      g.font = baseFont;
      g.textAlign = "center";
      g.fillStyle = "#2b2020";
      g.fillText(text, 1 + w / 2, 1 + padY + lineH - 2, maxInnerW + 2);
    } else {
      g.textAlign = "left";
      const alignLeft = styledLines.length > 1 || styledLines.some((l) => l.kind !== "text");
      for (let i = 0; i < styledLines.length; i++) {
        const line = styledLines[i];
        const startX = alignLeft ? 1 + padX : 1 + (w - Math.min(maxInnerW, line.width)) / 2;
        const baselineY = 1 + padY + (i + 1) * lineH - 2.5;

        if (line.firstOfBlock) {
          if (line.kind === "bullet") {
            g.fillStyle = "#0284c7";
            g.beginPath();
            g.arc(startX + 3.5, baselineY - 2.6, 1.5, 0, Math.PI * 2);
            g.fill();
          } else if (line.kind === "todo") {
            g.fillStyle = "#ffffff";
            g.strokeStyle = "#64748b";
            g.lineWidth = 0.9;
            g.fillRect(startX + 1, baselineY - 6.2, 6, 6);
            g.strokeRect(startX + 1, baselineY - 6.2, 6, 6);
          } else if (line.kind === "done") {
            g.fillStyle = "#16a34a";
            g.fillRect(startX + 1, baselineY - 6.2, 6, 6);
            g.strokeStyle = "#ffffff";
            g.lineWidth = 1.1;
            g.beginPath();
            g.moveTo(startX + 2.2, baselineY - 3.3);
            g.lineTo(startX + 3.6, baselineY - 1.9);
            g.lineTo(startX + 5.9, baselineY - 4.9);
            g.stroke();
          } else if (line.kind === "ordered") {
            g.font = "bold 7.5px sans-serif";
            g.fillStyle = "#334155";
            g.fillText(line.marker ?? "1.", startX, baselineY);
          }
        }

        let x = startX + line.indent;
        const isDone = line.kind === "done";
        for (let j = 0; j < line.runs.length; j++) {
          const run = line.runs[j];
          g.font = this.fontForSpan(run);
          if (run.code) {
            const pillW = Math.ceil(g.measureText(run.text).width) + 4;
            g.fillStyle = "#e2e8f0";
            g.fillRect(x, baselineY - 7.5, pillW, 9.5);
            g.fillStyle = isDone ? "#64748b" : "#0f172a";
            g.fillText(run.text, x + 2, baselineY);
            x += pillW;
          } else {
            g.fillStyle = run.href ? "#0284c7" : isDone ? "#71717a" : "#18181b";
            g.fillText(run.text, x, baselineY);
            const rw = g.measureText(run.text).width;
            if (run.strike || isDone) {
              g.fillStyle = "#71717a";
              g.fillRect(x, baselineY - 2.8, rw, 0.8);
            }
            if (run.href) {
              g.fillStyle = "#0284c7";
              g.fillRect(x, baselineY + 1, rw, 0.7);
            }
            x += rw;
          }
        }
      }
    }
    cached = { canvas: c, w: w + 2, h: bodyH + tailH + 2, lastUsed: this.frameNo, bytes };
    if (style === "chat") this.bubbleBytes += bytes;
    cache.set(text, cached);
    return cached;
  }

  private drawToys(ctx: CanvasRenderingContext2D, toys: ToyBox, now: number, myX: number, myY: number, grid: TownGrid, sprites: SpriteBank): void {
    const { list, count } = toys.collect(now, myX, myY, sprites);
    const ts = grid.tileSize;
    const maxY = grid.originY + grid.height - 1;
    for (let i = 0; i < count; i++) {
      const b = list[i]!;
      const px = (b.x + 0.5 - grid.originX) * ts;
      const py = (maxY - b.y + 0.5) * ts;
      ctx.globalAlpha = b.alpha;
      if (!b.ref && b.heading === STANDING) {
        const k = b.w / 32;
        ctx.save();
        ctx.translate(px, py + 16 - b.z);
        if (b.rot) ctx.rotate(b.rot);
        ctx.scale(k, k);
        sprites.drawCharacter(ctx, b.sheet, 0, 0, toys.dirOf(0, b.dir, now), b.moving, Math.floor(now / 160) & 1, 0, 0, false, true);
        ctx.restore();
        continue;
      }
      if (!b.ref) {
        drawFlyer(ctx, sprites, b.sheet, px, py, b.z, b.rot, b.heading, Dir.Down, now);
        continue;
      }
      if (b.rot) {
        ctx.save();
        ctx.translate(px, py + 12 - b.z);
        ctx.rotate(b.rot);
        ctx.drawImage(b.ref.img, b.ref.sx, b.ref.sy, b.ref.w, b.ref.h, -b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      } else {
        ctx.drawImage(b.ref.img, b.ref.sx, b.ref.sy, b.ref.w, b.ref.h, Math.round(px - b.w / 2), Math.round(py + 12 - b.z - b.h / 2), Math.round(b.w), Math.round(b.h));
      }
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < toys.lightCount; i++) {
      const l = toys.lights[i]!;
      drawGlow(ctx, (l.x + 0.5 - grid.originX) * ts, (maxY - l.y + 0.5) * ts + 12 - l.z, l.r, "warm_lantern", l.a * (1 + 0.12 * Math.sin(now * 0.006 + i)));
    }
  }

  private drawLabel(c: CharSlot): void {
    if (!c.name) return;
    // Crowd LOD: far characters skip nameplates unless they are chatting / typing / talking
    if (!c.isLocal && !c.chat && !c.thought && !c.talking && c.distSq > this.labelCutoffSq) return;
    const color = c.isLocal ? "#fde68a" : c.isNpc ? "#fffaf0" : "#c9ecff";
    const ns = this.getNameLabel(c.name, color);
    if (!ns || !this.labelAtlas) return;
    const yName = nameY(c);
    this.ctx.drawImage(this.labelAtlas.canvas, ns.sx, ns.sy, ns.sw, ns.sh, Math.round((c.px - ns.w / 2) * 2) * 0.5, yName - 7, ns.w, ns.h);
  }

  /** The pair in the open dialogue needs no bubbles: the sheet below shows what they say. */
  private inOwnTalk(c: CharSlot): boolean {
    return this.dialogueOpen && (c.isLocal || (c.isNpc && c.distSq < 110 * 110));
  }

  private drawBubble(c: CharSlot, now: number): void {
    let bs: CachedSpriteLabel | null = null;
    if (c.chat) {
      bs = this.getBubbleSprite(c.chat.length > 200 ? c.chat.slice(0, 200) : c.chat, "chat");
    } else if (!c.isNpc && c.thought) {
      // Live animated typing bubble for human players composing a chat message
      const frame = TYPING_FRAMES[Math.floor(now / 320) % TYPING_FRAMES.length];
      bs = this.getBubbleSprite(frame, "typing");
    } else if (c.thought || (c.talking && !this.inOwnTalk(c))) {
      bs = this.getBubbleSprite("•••", "icon");
    }
    if (!bs) return;
    const yName = nameY(c);
    this.ctx.drawImage(bs.canvas, Math.round((c.px - bs.w / 2) * 2) * 0.5, yName - 8 - bs.h, bs.w, bs.h);
  }
}
