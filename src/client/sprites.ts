import { Dir, type VehicleKind } from "../shared/protocol";
import { appUrl } from "./base";
import { rideLook, VehicleRenderer } from "./vehicles";

export interface SkinDef {
  id: string;
  name: string;
  sprite: string;
}

export interface DistrictDef {
  name: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TransitStopDef {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface InteractActionDef {
  label: string;
  url?: string;
  modal?: "verify" | "signup";
}

export interface InteractPresetDef {
  speaker: string;
  facts: string[];
  action?: InteractActionDef;
}

export interface TownConfig {
  pois: Array<{ name: string; x: number; y: number }>;
  townName: string;
  audio: string;
  tuning?: {
    playerSpeed?: number;
    npcSpeed?: number;
    aoiRadius?: number;
    maxPlayers?: number;
    fallbackHosts?: string[];
  };
  districts?: DistrictDef[];
  transitStops?: TransitStopDef[];
  interactPresets?: Record<string, InteractPresetDef>;
  playableSkins: SkinDef[];
  fixedNpcs: Array<{
    id: string;
    name: string;
    x: number;
    y: number;
    facing: [number, number];
    sprite: string;
    dialogue: string;
  }>;
  wanderingNpcs: Array<{ id: string; name: string; sprite: string; dialogue: string }>;
}

export interface WorldEntityDef {
  id: string;
  kind: "building" | "object" | "prop" | "npc";
  layer: number;
  sprite?: string;
  x: number;
  y: number;
  offX?: number;
  offY?: number;
  pivotX?: number;
  pivotY?: number;
  flipX?: boolean;
  locked?: boolean;
  footprint?: [number, number][];
  interactRange?: number;
  interactPreset?: string;
  transitStation?: string;
  interact?: {
    speaker: string;
    portrait?: string;
    text?: string;
    facts?: string[];
    action?: InteractActionDef;
    dialogue?: string;
  };
}

export type SpriteDrawable = HTMLImageElement | HTMLCanvasElement | ImageBitmap;

export interface SpriteRef {
  img: SpriteDrawable;
  sx: number;
  sy: number;
  w: number;
  h: number;
  /** Goes up whenever the picture has been drawn again. */
  rev?: number;
}

const EMPTY_DIRTY_SET = new Set<string>();

/** After the name of a sheet: the same person, after some time in the sun with goggles on. */
export const TAN = "#tan";
const isSkin = (r: number, g: number, b: number): boolean => r > 188 && g > 125 && b > 95 && r - b > 26 && r - b < 115 && g - b > 4 && g - b < 62;

export class SpriteBank {
  private cache = new Map<string, SpriteRef>();
  private flippedCache = new Map<string, HTMLCanvasElement>();
  private silhouettes = new Map<string, HTMLCanvasElement>();
  private loading = new Set<string>();
  private atlasPending = new Set<string>();
  private failedUntil = new Map<string, number>();
  private failCount = new Map<string, number>();
  private hashes: Record<string, string> = {};
  private shadowCanvas: HTMLCanvasElement | null = null;
  /** Cached ellipse shadows: [vehicle side view, vehicle front/back view, seated]. */
  private ellipseShadows: Array<HTMLCanvasElement | null> = [null, null, null];
  private vehicles = new VehicleRenderer((path) => this.get(path));
  private atlasTextures = new Set<SpriteDrawable>();
  private dirtySprites = new Set<string>();
  loadedVersion = 0;
  /** The same, for what the campus itself is built of: nobody's ride, and nobody's clothes. */
  campusVersion = 0;

  /** Returns sprite keys loaded since the last call (null means full re-index needed, e.g. atlas ingest). */
  consumeDirtySprites(): Set<string> | null {
    if (this.dirtySprites.has("*")) {
      this.dirtySprites.clear();
      return null;
    }
    if (this.dirtySprites.size === 0) return EMPTY_DIRTY_SET;
    const out = new Set(this.dirtySprites);
    this.dirtySprites.clear();
    return out;
  }

  setHashes(hashes: Record<string, string>): void {
    this.hashes = hashes;
  }

  /** Mark sprites that will arrive in touhou_atlas.webp so individual HTTP fetches are suppressed. */
  expectAtlas(frames: Record<string, [number, number, number, number]>): void {
    for (const key of Object.keys(frames)) this.atlasPending.add(key);
  }

  private dropFlipped(key: string): void {
    this.silhouettes.delete(key);
    this.silhouettes.delete(`${key}|f`);
    const c = this.flippedCache.get(key);
    if (c) {
      c.width = 0;
      c.height = 0;
      this.flippedCache.delete(key);
    }
  }

  /** Register zero-copy UV sub-rects into a single atlas texture (0 offscreen canvases created!). */
  ingestAtlas(atlasImg: SpriteDrawable, frames: Record<string, [number, number, number, number]>): void {
    this.atlasTextures.add(atlasImg);
    for (const [key, [sx, sy, w, h]] of Object.entries(frames)) {
      const prev = this.cache.get(key);
      if (prev && prev.img !== atlasImg && !this.atlasTextures.has(prev.img) && "close" in prev.img) {
        try { (prev.img as ImageBitmap).close(); } catch {}
      }
      this.cache.set(key, { img: atlasImg, sx, sy, w, h });
      this.dropFlipped(key);
      this.atlasPending.delete(key);
      this.loading.delete(key);
    }
    this.dirtySprites.add("*");
    this.loadedVersion++;
    this.campusVersion++;
  }

  /** Release atlas lock if an atlas download fails, falling back to individual sprite PNGs. */
  clearAtlasPending(frames?: Record<string, [number, number, number, number]>): void {
    if (frames) {
      for (const key of Object.keys(frames)) this.atlasPending.delete(key);
    } else {
      this.atlasPending.clear();
    }
    this.dirtySprites.add("*");
    this.loadedVersion++;
    this.campusVersion++;
  }

  private changed(spritePath: string): void {
    this.dirtySprites.add(spritePath);
    this.loadedVersion++;
    if (spritePath.startsWith("touhou/")) this.campusVersion++;
  }

  /** A picture that was painted here, under a name of its own. */
  lend(key: string, canvas: HTMLCanvasElement): void {
    this.cache.set(key, { img: canvas, sx: 0, sy: 0, w: canvas.width, h: canvas.height });
    this.dropFlipped(key);
    this.changed(key);
  }

  invalidate(spritePath: string): void {
    const prev = this.cache.get(spritePath);
    if (prev && !this.atlasTextures.has(prev.img) && "close" in prev.img) {
      try { (prev.img as ImageBitmap).close(); } catch {}
    }
    this.cache.delete(spritePath);
    this.dropFlipped(spritePath);
    this.atlasPending.delete(spritePath);
    this.loading.delete(spritePath);
    this.failedUntil.delete(spritePath);
    this.failCount.delete(spritePath);
    this.changed(spritePath);
    this.get(spritePath);
  }

  private tan(sheet: string): SpriteRef | null {
    const from = this.get(sheet);
    if (!from) return null;
    const c = document.createElement("canvas"), g = c.getContext("2d")!, fh = from.h / 4, u = fh / 32;
    c.width = from.w;
    c.height = from.h;
    g.drawImage(from.img, from.sx, from.sy, from.w, from.h, 0, 0, from.w, from.h);
    const px = g.getImageData(0, 0, c.width, c.height), d = px.data;
    for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) {
      const x0 = (col * from.w) / 3;
      let brow = -1;
      for (let y = 0; y < fh; y++) {
        const at = (x: number) => ((row * fh + y) * c.width + x) * 4;
        const skin: number[] = [];
        for (let x = x0; x < x0 + from.w / 3; x++) if (d[at(x) + 3]! > 128 && isSkin(d[at(x)]!, d[at(x) + 1]!, d[at(x) + 2]!)) skin.push(at(x));
        if (brow < 0 && y < 18 * u && skin.length >= 4 * u) brow = y;
        // Where the goggles were
        if (brow >= 0 && y >= brow + 2 * u && y < brow + 4 * u && y < 20 * u) continue;
        for (const i of skin) for (const [j, k] of [[0, 0.66], [1, 0.47], [2, 0.35]] as const) d[i + j] = Math.round(d[i + j]! * k);
      }
    }
    g.putImageData(px, 0, 0);
    const ref: SpriteRef = { img: c, sx: 0, sy: 0, w: from.w, h: from.h };
    this.cache.set(sheet + TAN, ref);
    return ref;
  }

  get(spritePath: string): SpriteRef | null {
    const ref = this.cache.get(spritePath);
    if (ref && ref.w > 0) return ref;
    if (spritePath.endsWith(TAN)) return this.tan(spritePath.slice(0, -TAN.length));
    if (this.atlasPending.has(spritePath)) return null;
    if (!this.loading.has(spritePath)) {
      const retryAt = this.failedUntil.get(spritePath);
      if (retryAt !== undefined && performance.now() < retryAt) return null;
      this.loading.add(spritePath);
      const el = new Image();
      el.decoding = "async";
      el.onload = () => {
        const commit = (drawable: SpriteDrawable, w: number, h: number) => {
          this.cache.set(spritePath, { img: drawable, sx: 0, sy: 0, w, h });
          this.dropFlipped(spritePath);
          this.loading.delete(spritePath);
          this.failedUntil.delete(spritePath);
          this.failCount.delete(spritePath);
          this.changed(spritePath);
        };
        if (typeof createImageBitmap === "function") {
          createImageBitmap(el)
            .then((bmp) => commit(bmp, bmp.width, bmp.height))
            .catch(() => commit(el, el.naturalWidth, el.naturalHeight));
        } else {
          commit(el, el.naturalWidth, el.naturalHeight);
        }
      };
      el.onerror = () => {
        this.loading.delete(spritePath);
        const tries = (this.failCount.get(spritePath) ?? 0) + 1;
        this.failCount.set(spritePath, tries);
        // Stop hammering missing 404 sprites after 3 attempts (invalidate() still resets on live-patch)
        if (tries >= 3) {
          this.failedUntil.set(spritePath, Infinity);
        } else {
          const backoffMs = 1000 * (1 << (tries - 1));
          this.failedUntil.set(spritePath, performance.now() + backoffMs);
        }
      };
      const h = this.hashes[`sprites/${spritePath}`];
      el.src = appUrl(h ? `content/sprites/${spritePath}?h=${h}` : `content/sprites/${spritePath}`);
    }
    return null;
  }

  private getFlipped(spritePath: string, ref: SpriteRef): HTMLCanvasElement | null {
    let c = this.flippedCache.get(spritePath);
    if (c) return c;
    if (typeof document === "undefined") return null;
    c = document.createElement("canvas");
    c.width = ref.w;
    c.height = ref.h;
    const g = c.getContext("2d");
    if (g) {
      g.imageSmoothingEnabled = false;
      g.translate(ref.w, 0);
      g.scale(-1, 1);
      g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, ref.w, ref.h);
    }
    this.flippedCache.set(spritePath, c);
    return c;
  }

  /** Solid silhouette of a placement sprite, baked once, for cast shadows. */
  private getSilhouette(spritePath: string, ref: SpriteRef, flipX: boolean): HTMLCanvasElement | null {
    const key = flipX ? `${spritePath}|f` : spritePath;
    const hit = this.silhouettes.get(key);
    if (hit) return hit;
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = ref.w;
    c.height = ref.h;
    const g = c.getContext("2d");
    if (g) {
      g.imageSmoothingEnabled = false;
      if (flipX) {
        g.translate(ref.w, 0);
        g.scale(-1, 1);
      }
      g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, ref.w, ref.h);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = "#141830";
      g.fillRect(0, 0, ref.w, ref.h);
    }
    this.silhouettes.set(key, c);
    return c;
  }

  /**
   * Cast shadow of a placement as its sheared silhouette. The caller owns globalAlpha and must restore the
   * world transform afterwards; `s`, `tx`, `ty` are the world transform.
   */
  drawCastShadow(
    ctx: CanvasRenderingContext2D,
    spritePath: string,
    ref: SpriteRef,
    drawX: number,
    baseY: number,
    flipX: boolean,
    lean: number,
    length: number,
    s: number,
    tx: number,
    ty: number
  ): void {
    const img = this.getSilhouette(spritePath, ref, flipX);
    if (!img) return;
    // (u, v) in the silhouette -> x = drawX + u + lean * (h - v), y = baseY - length * (h - v)
    ctx.setTransform(s, 0, -lean * s, length * s, tx + (drawX + lean * ref.h) * s, ty + (baseY - length * ref.h) * s);
    ctx.drawImage(img, 0, 0);
  }

  /** Pre-baked soft ellipse (rx x ry, fill) so per-character shadows are plain drawImage calls. */
  private getEllipseShadow(slot: number, rx: number, ry: number, fill: string): HTMLCanvasElement | null {
    const cached = this.ellipseShadows[slot];
    if (cached) return cached;
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = Math.ceil(rx * 2);
    c.height = Math.ceil(ry * 2);
    const g = c.getContext("2d");
    if (g) {
      g.fillStyle = fill;
      g.beginPath();
      g.ellipse(rx, ry, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
    }
    this.ellipseShadows[slot] = c;
    return c;
  }

  /** Ground shadow under a standing or riding character (drawn in the renderer's batched shadow pass). */
  drawShadow(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, vehicle: VehicleKind): void {
    const sx = Math.round(cx * 2) * 0.5;
    const sy = Math.round((cy + 11) * 2) * 0.5;
    if (vehicle !== 0) {
      const wide = rideLook(vehicle).shadow;
      const rx = dir === Dir.Left || dir === Dir.Right ? wide : Math.min(wide, 10);
      const img = this.getEllipseShadow(10 + rx, rx, rx > 12 ? 5 : 4, "rgba(0, 0, 0, 0.28)");
      if (img) ctx.drawImage(img, sx - rx, sy - 4);
      return;
    }
    const shadow = this.getShadow();
    if (shadow) {
      ctx.drawImage(shadow, sx - 10, Math.round((cy + 6) * 2) * 0.5);
    } else {
      ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
      ctx.beginPath();
      ctx.ellipse(sx, sy, 8, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private getShadow(): HTMLCanvasElement | null {
    if (this.shadowCanvas) return this.shadowCanvas;
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 20;
    c.height = 10;
    const g = c.getContext("2d");
    if (g) {
      g.fillStyle = "rgba(0, 0, 0, 0.22)";
      g.beginPath();
      g.ellipse(10, 5, 8, 3.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    this.shadowCanvas = c;
    return c;
  }

  getEntityRect(
    p: WorldEntityDef,
    originX: number,
    maxY: number,
    tileSize: number
  ): { x: number; y: number; w: number; h: number } | null {
    if (!p.sprite) return null;
    const ref = this.get(p.sprite);
    if (!ref) return null;
    const pivX0 = p.pivotX ?? ref.w / 2;
    const pivY0 = p.pivotY ?? ref.h / 2;
    const worldPxX = (p.x + 0.5 + (p.offX ?? 0) - originX) * tileSize;
    const worldPxY = (maxY - (p.y + 0.5 + (p.offY ?? 0)) + 1.0) * tileSize;
    const drawY = Math.round(worldPxY - (ref.h - pivY0));
    const drawX = p.flipX
      ? Math.round(worldPxX - (ref.w - pivX0))
      : Math.round(worldPxX - pivX0);
    return { x: drawX, y: drawY, w: ref.w, h: ref.h };
  }

  /** Zero-copy atlas sub-rect draw path used by TownRenderer. */
  drawCachedPlacement(
    ctx: CanvasRenderingContext2D,
    spritePath: string,
    ref: SpriteRef,
    drawX: number,
    drawY: number,
    w: number,
    h: number,
    flipX: boolean,
    selected = false
  ): void {
    if (flipX) {
      const flipped = this.getFlipped(spritePath, ref);
      if (flipped) ctx.drawImage(flipped, drawX, drawY);
    } else {
      ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, drawX, drawY, ref.w, ref.h);
    }
    if (selected) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.strokeRect(drawX, drawY, w, h);
    }
  }

  drawEntity(
    ctx: CanvasRenderingContext2D,
    p: WorldEntityDef,
    originX: number,
    maxY: number,
    tileSize: number,
    selected = false
  ): void {
    if (!p.sprite) return;
    const ref = this.get(p.sprite);
    if (!ref) return;
    const pivX0 = p.pivotX ?? ref.w / 2;
    const pivY0 = p.pivotY ?? ref.h / 2;
    const worldPxX = (p.x + 0.5 + (p.offX ?? 0) - originX) * tileSize;
    const worldPxY = (maxY - (p.y + 0.5 + (p.offY ?? 0)) + 1.0) * tileSize;
    const drawY = Math.round(worldPxY - (ref.h - pivY0));
    const drawX = p.flipX
      ? Math.round(worldPxX - (ref.w - pivX0))
      : Math.round(worldPxX - pivX0);
    this.drawCachedPlacement(ctx, p.sprite, ref, drawX, drawY, ref.w, ref.h, Boolean(p.flipX), selected);
  }

  /** Somebody with a leaf on their head. The tail is the part that is hard to get right. */
  private drawDisguise(ctx: CanvasRenderingContext2D, path: string, cx: number, cy: number, moving: boolean, phase: number): void {
    const ref = this.get(path);
    if (!ref) return;
    const x = Math.round(cx);
    const foot = Math.round(cy + 13 - (moving ? Math.abs(Math.sin(phase * Math.PI)) * 4 : 0));
    const peek = moving ? 1 : Math.max(0, Math.sin(performance.now() * 0.0009) * 6 - 5);
    const tail = peek > 0 ? this.get("touhou/props/tanuki_tail.png") : null;
    if (tail) ctx.drawImage(tail.img, tail.sx, tail.sy, tail.w, tail.h, x + Math.round(ref.w / 2 - 14 + peek * 10), foot - tail.h, tail.w, tail.h);
    ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, x - (ref.w >> 1), foot - ref.h, ref.w, ref.h);
  }

  drawCharacter(
    ctx: CanvasRenderingContext2D,
    spritePath: string,
    cx: number,
    cy: number,
    dir: Dir,
    moving: boolean,
    stepParity: number,
    footPhase: number,
    vehicle: VehicleKind = 0,
    sitting = false,
    withShadow = true,
    lean = 0
  ): void {
    if (spritePath.startsWith("touhou/")) {
      this.drawDisguise(ctx, spritePath, cx, cy, moving, footPhase);
      return;
    }
    const ref = this.get(spritePath);
    if (!ref) {
      ctx.fillStyle = "#f5d76e";
      ctx.fillRect(Math.round(cx - 5), Math.round(cy - 10), 10, 14);
      return;
    }

    const fw = ref.w / 3;
    const fh = ref.h / 4;
    // Target world size stays 32x32 so 64x64 HD character frames render at exact 2x sub-tile
    // pixel density (exact 1:1 native screen pixels at cam.zoom=2, and crisp 2x integer on Retina).
    const dw = Math.min(fw, 32);
    const dh = Math.min(fh, 32);
    let col = 1;
    // Hold stepping frame slightly longer (0.65) so leg strides read crisply in all 4 directions
    const look = rideLook(vehicle);
    if (!sitting && (vehicle === 0 || look.walks) && moving && footPhase < 0.65) {
      col = stepParity ? 2 : 0;
    }
    const sx = ref.sx + Math.round(col * fw);
    const sy = ref.sy + Math.round(dir * fh);

    if (sitting) {
      // Clean 16-bit seated posture: shift up 7px so hips rest squarely on bench slats (y=27..33),
      // render upper ~78% torso/head + neat tucked shoes/lower-legs at the front seat edge
      const dx = Math.round(cx - dw / 2);
      const dy = Math.round(cy - dh / 2 - 11);
      const upperSrcH = Math.round(fh * 0.78);
      const upperDstH = Math.round(dh * 0.78);
      const legSrcH = Math.round(fh * 0.16);
      const legDstH = Math.round(dh * 0.16);
      const legShiftX = dir === Dir.Right ? 2 : dir === Dir.Left ? -2 : 0;
      const seatShadow = this.getEllipseShadow(2, 7, 2.5, "rgba(0, 0, 0, 0.24)");
      if (seatShadow) ctx.drawImage(seatShadow, Math.round(cx) - 7, dy + upperDstH - 1);
      ctx.drawImage(ref.img, sx, sy, fw, upperSrcH, dx, dy, dw, upperDstH);
      ctx.drawImage(ref.img, sx, sy + fh - legSrcH, fw, legSrcH, dx + legShiftX, dy + upperDstH - 1, dw, legDstH);
      return;
    }

    if (withShadow) this.drawShadow(ctx, cx, cy, dir, vehicle);

    if (vehicle !== 0) {
      this.drawRider(ctx, ref, sx, sy, fw, fh, dw, dh, cx, cy, dir, vehicle, moving && footPhase >= 0.5 ? 1 : 0, moving, lean);
      return;
    }
    const drawX = Math.round((cx - dw / 2) * 2) * 0.5;
    const drawY = Math.round((cy - dh / 2 - 4) * 2) * 0.5;
    ctx.drawImage(ref.img, sx, sy, fw, fh, drawX, drawY, dw, dh);
  }

  /** Ride, rider, and the part of the ride that is in front of them; the whole lot leaning into the turn. */
  private drawRider(
    ctx: CanvasRenderingContext2D, ref: SpriteRef, sx: number, sy: number, fw: number, fh: number, dw: number, dh: number,
    cx: number, cy: number, dir: Dir, ride: VehicleKind, frame: number, moving: boolean, lean: number
  ): void {
    const look = rideLook(ride);
    const x = Math.round(cx * 2) * 0.5;
    const bob = look.hover ? Math.round(Math.sin(performance.now() * 0.004 + x * 0.01) * 3) * 0.5 : moving && frame ? -0.5 : 0;
    const y = Math.round((cy + bob) * 2) * 0.5;
    const tilt = Math.abs(lean) > 0.012;
    if (tilt) {
      ctx.save();
      ctx.translate(x, y + 12);
      ctx.rotate(lean);
      ctx.translate(-x, -y - 12);
    }
    this.vehicles.draw(ctx, x, y, dir, ride, frame, false);
    const seat = dir === Dir.Right ? look.seat : dir === Dir.Left ? -look.seat : 0;
    const keep = 1 - look.crop / 32;
    ctx.drawImage(ref.img, sx, sy, fw, fh * keep, x - dw / 2 + seat, y - dh / 2 - 4 - look.lift, dw, dh * keep);
    this.vehicles.draw(ctx, x, y, dir, ride, frame, true);
    if (tilt) ctx.restore();
  }
}
