import * as THREE from "three";
import type { SpriteDrawable, SpriteRef } from "../sprites";

export interface PaletteSample {
  wallHex: number;
  roofHex: number;
  accentHex: number;
}

/**
 * Caches pixel-crisp `THREE.Texture` instances backed by `SpriteBank` drawables
 * (`HTMLImageElement`, `ImageBitmap`, `HTMLCanvasElement`) and extracts per-sprite
 * architectural color palettes so 3D building volumes harmonize seamlessly with their 16-bit facades.
 */
export class TextureBridge3D {
  private drawableTexMap = new WeakMap<SpriteDrawable, THREE.Texture>();
  private spriteMatCache = new Map<string, THREE.MeshStandardMaterial>();
  private unlitSpriteMatCache = new Map<string, THREE.MeshBasicMaterial>();
  private sideTexCache = new Map<string, THREE.CanvasTexture>();
  private paletteCache = new Map<string, PaletteSample>();
  private sampleCanvas: HTMLCanvasElement;
  private sampleCtx: CanvasRenderingContext2D;
  private ownedTextures: THREE.Texture[] = [];
  private ownedMaterials: THREE.Material[] = [];

  constructor() {
    this.sampleCanvas = document.createElement("canvas");
    this.sampleCanvas.width = 48;
    this.sampleCanvas.height = 48;
    this.sampleCtx = this.sampleCanvas.getContext("2d", { willReadFrequently: true })!;
  }

  getTextureForDrawable(drawable: SpriteDrawable): THREE.Texture {
    let tex = this.drawableTexMap.get(drawable);
    if (!tex) {
      tex = new THREE.Texture(drawable as HTMLImageElement);
      // Force flipY=false so HTMLImageElement, HTMLCanvasElement, and ImageBitmap all share
      // identical top-down GPU UV layout (v=0 at image top, v=1 at image bottom).
      tex.flipY = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.needsUpdate = true;
      this.drawableTexMap.set(drawable, tex);
      this.ownedTextures.push(tex);
    }
    return tex;
  }

  /**
   * Create a dedicated UV-cropped clone texture (shares underlying GPU source) or apply UV directly.
   * For atlas sprites, we return a geometry UV helper rather than cloning textures per sprite so
   * Three.js batches drawables sharing `touhou_atlas.webp` / `spawn_atlas.webp` cleanly!
   */
  getDrawableDimensions(drawable: SpriteDrawable): { w: number; h: number } {
    if ("naturalWidth" in drawable && drawable.naturalWidth > 0) {
      return { w: drawable.naturalWidth, h: drawable.naturalHeight };
    }
    return { w: drawable.width || 1, h: drawable.height || 1 };
  }

  /** Apply exact atlas sub-rect UVs (with 0.2px inset to eliminate neighbor bleed) to a PlaneGeometry. */
  applySpriteRefUV(geo: THREE.PlaneGeometry, ref: SpriteRef, flipX = false): void {
    const dim = this.getDrawableDimensions(ref.img);
    const epsX = 0.25 / dim.w;
    const epsY = 0.25 / dim.h;
    const u0 = ref.sx / dim.w + epsX;
    const u1 = (ref.sx + ref.w) / dim.w - epsX;
    // With tex.flipY = false: image top (sy) -> v=0, image bottom (sy + h) -> v=1
    const vTop = ref.sy / dim.h + epsY;
    const vBot = (ref.sy + ref.h) / dim.h - epsY;
    const left = flipX ? u1 : u0;
    const right = flipX ? u0 : u1;

    const uv = geo.attributes.uv as THREE.BufferAttribute;
    // PlaneGeometry vertex order: 0=TL, 1=TR, 2=BL, 3=BR
    uv.setXY(0, left, vTop);
    uv.setXY(1, right, vTop);
    uv.setXY(2, left, vBot);
    uv.setXY(3, right, vBot);
    uv.needsUpdate = true;
  }

  /** Apply a single character cell `(col in 0..2, row in 0..3)` UV directly into a PlaneGeometry. */
  applyCharFrameUV(geo: THREE.PlaneGeometry, ref: SpriteRef, col: number, row: number): void {
    const dim = this.getDrawableDimensions(ref.img);
    const fw = ref.w / 3;
    const fh = ref.h / 4;
    const epsX = 0.3 / dim.w;
    const epsY = 0.3 / dim.h;
    const sx = ref.sx + col * fw;
    const sy = ref.sy + row * fh;
    const u0 = sx / dim.w + epsX;
    const u1 = (sx + fw) / dim.w - epsX;
    const vTop = sy / dim.h + epsY;
    const vBot = (sy + fh) / dim.h - epsY;

    const uv = geo.attributes.uv as THREE.BufferAttribute;
    uv.setXY(0, u0, vTop);
    uv.setXY(1, u1, vTop);
    uv.setXY(2, u0, vBot);
    uv.setXY(3, u1, vBot);
    uv.needsUpdate = true;
  }

  /** Shared lit material keyed by atlas drawable (double-sided, alpha-tested for crisp 16-bit silhouettes). */
  getLitAtlasMaterial(drawable: SpriteDrawable, keySuffix = "std"): THREE.MeshStandardMaterial {
    const tex = this.getTextureForDrawable(drawable);
    const key = `${tex.uuid}:${keySuffix}`;
    let mat = this.spriteMatCache.get(key);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({
        map: tex,
        alphaTest: 0.42,
        transparent: false,
        side: THREE.DoubleSide,
        roughness: 0.88,
        metalness: 0.02,
      });
      this.spriteMatCache.set(key, mat);
      this.ownedMaterials.push(mat);
    }
    return mat;
  }

  /** Shared unlit/emissive-friendly material for luminous sprites (e.g. Yukari gap rift, magic glows). */
  getUnlitAtlasMaterial(drawable: SpriteDrawable, transparent = false): THREE.MeshBasicMaterial {
    const tex = this.getTextureForDrawable(drawable);
    const key = `${tex.uuid}:${transparent ? "tr" : "at"}`;
    let mat = this.unlitSpriteMatCache.get(key);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({
        map: tex,
        alphaTest: transparent ? 0.05 : 0.42,
        transparent,
        side: THREE.DoubleSide,
      });
      this.unlitSpriteMatCache.set(key, mat);
      this.ownedMaterials.push(mat);
    }
    return mat;
  }

  /**
   * Sample dominant roof (top third) and wall (lower two-thirds) tones from a building sprite
   * so the 3D architectural volume behind the 16-bit facade blends naturally from every orbit angle.
   */
  sampleBuildingPalette(spritePath: string, ref: SpriteRef): PaletteSample {
    const cached = this.paletteCache.get(spritePath);
    if (cached) return cached;

    const sw = 32;
    const sh = 32;
    const ctx = this.sampleCtx;
    ctx.clearRect(0, 0, sw, sh);
    try {
      ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, sw, sh);
      const data = ctx.getImageData(0, 0, sw, sh).data;
      let roofR = 0, roofG = 0, roofB = 0, roofN = 0;
      let wallR = 0, wallG = 0, wallB = 0, wallN = 0;
      for (let y = 2; y < sh - 2; y++) {
        for (let x = 4; x < sw - 4; x++) {
          const idx = (y * sw + x) * 4;
          const a = data[idx + 3];
          if (a < 200) continue;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          // Skip near-black pixel outlines
          if (r + g + b < 75) continue;
          if (y < sh * 0.42) {
            roofR += r; roofG += g; roofB += b; roofN++;
          } else {
            wallR += r; wallG += g; wallB += b; wallN++;
          }
        }
      }
      const pack = (r: number, g: number, b: number, n: number, fallback: number): number => {
        if (n < 4) return fallback;
        const cr = Math.max(24, Math.min(235, Math.round(r / n)));
        const cg = Math.max(24, Math.min(235, Math.round(g / n)));
        const cb = Math.max(24, Math.min(235, Math.round(b / n)));
        return (cr << 16) | (cg << 8) | cb;
      };
      const roofHex = pack(roofR, roofG, roofB, roofN, 0x3b4858);
      const wallHex = pack(wallR, wallG, wallB, wallN, 0x9c8266);
      const accentHex = spritePath.includes("hakurei") || spritePath.includes("scarlet") || spritePath.includes("torii")
        ? 0xb8362c
        : spritePath.includes("moriya") || spritePath.includes("kappa")
          ? 0x2f7d6e
          : 0x7c5a3e;
      const sample = { wallHex, roofHex, accentHex };
      this.paletteCache.set(spritePath, sample);
      return sample;
    } catch {
      const fallback = { wallHex: 0x9c8266, roofHex: 0x3b4858, accentHex: 0x7c5a3e };
      this.paletteCache.set(spritePath, fallback);
      return fallback;
    }
  }

  /** Cached procedural wood/shoji/roof tile texture for 3D architectural side & back walls (zero leak on rebuild). */
  createBuildingSideTexture(baseHex: number, isRoof: boolean, repX = 1, repY = 1): THREE.CanvasTexture {
    const key = `${baseHex}:${isRoof ? 1 : 0}:${repX}:${repY}`;
    const cached = this.sideTexCache.get(key);
    if (cached) return cached;

    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const g = c.getContext("2d")!;
    const col = new THREE.Color(baseHex);
    const darker = col.clone().multiplyScalar(0.76);
    const lighter = col.clone().lerp(new THREE.Color(0xffffff), 0.16);
    g.fillStyle = `#${col.getHexString()}`;
    g.fillRect(0, 0, 64, 64);

    if (isRoof) {
      g.fillStyle = `#${darker.getHexString()}`;
      for (let y = 0; y < 64; y += 8) {
        g.fillRect(0, y, 64, 2);
      }
      g.fillStyle = `#${lighter.getHexString()}`;
      for (let y = 2; y < 64; y += 8) {
        for (let x = (y % 16 === 2 ? 0 : 4); x < 64; x += 8) {
          g.fillRect(x, y, 3, 2);
        }
      }
    } else {
      g.fillStyle = `#${darker.getHexString()}`;
      g.fillRect(0, 0, 64, 5);
      g.fillRect(0, 58, 64, 6);
      g.fillRect(0, 0, 4, 64);
      g.fillRect(60, 0, 4, 64);
      g.fillRect(30, 0, 4, 64);
      g.fillRect(0, 30, 64, 3);
      g.fillStyle = "#fef3c7";
      g.globalAlpha = 0.32;
      g.fillRect(10, 12, 14, 12);
      g.fillRect(40, 12, 14, 12);
      g.globalAlpha = 1;
      g.strokeStyle = `#${darker.getHexString()}`;
      g.lineWidth = 2;
      g.strokeRect(10, 12, 14, 12);
      g.strokeRect(40, 12, 14, 12);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repX, repY);
    tex.needsUpdate = true;
    this.sideTexCache.set(key, tex);
    this.ownedTextures.push(tex);
    return tex;
  }

  dispose(): void {
    for (const m of this.ownedMaterials) m.dispose();
    for (const t of this.ownedTextures) t.dispose();
    this.ownedMaterials.length = 0;
    this.ownedTextures.length = 0;
    this.spriteMatCache.clear();
    this.unlitSpriteMatCache.clear();
    this.sideTexCache.clear();
    this.paletteCache.clear();
  }
}
