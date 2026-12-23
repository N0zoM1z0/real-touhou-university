/**
 * Procedural 16-bit pixel-art interior renderer (32px/tile, offscreen-cached per room).
 * Zero external sprite dependencies — renders themed walls, floors, rugs, furniture,
 * exit doormats, blinking lab LEDs, and interactive station markers cleanly at 60-120 FPS.
 */
import { getArtPack, loadArtPack } from "./interiorart/loader";
import type { BakedZone } from "./interiorart/types";
import { InteriorDef, InteriorTheme } from "../shared/interiors";
import { appUrl } from "./base";
import { SpriteBank } from "./sprites";

interface ThemePalette {
  bg: string;
  wallTop: string;
  wallFace: string;
  wallTrim: string;
  floorA: string;
  floorB: string;
  floorLine: string;
  rugMain: string;
  rugBorder: string;
  woodDark: string;
  woodLight: string;
  accent: string;
}

const PALETTES: Record<InteriorTheme, ThemePalette> = {
  rotunda: {
    bg: "#161412",
    wallTop: "#5c5346",
    wallFace: "#d8cfc0",
    wallTrim: "#b59d6b",
    floorA: "#e8e2d5",
    floorB: "#d6cebe",
    floorLine: "#c4baa8",
    rugMain: "#9b2335",
    rugBorder: "#d4af37",
    woodDark: "#5c3d28",
    woodLight: "#8a5f3e",
    accent: "#d4af37",
  },
  stata: {
    bg: "#14161c",
    wallTop: "#334155",
    wallFace: "#cbd5e1",
    wallTrim: "#f59e0b",
    floorA: "#dfd0b8",
    floorB: "#d4c3a7",
    floorLine: "#bfa989",
    rugMain: "#2563eb",
    rugBorder: "#f59e0b",
    woodDark: "#475569",
    woodLight: "#64748b",
    accent: "#38bdf8",
  },
  radar: {
    bg: "#0f1417",
    wallTop: "#374151",
    wallFace: "#6b7280",
    wallTrim: "#22c55e",
    floorA: "#9ca3af",
    floorB: "#8f97a3",
    floorLine: "#757d88",
    rugMain: "#1e293b",
    rugBorder: "#4ade80",
    woodDark: "#1f2937",
    woodLight: "#374151",
    accent: "#4ade80",
  },
  lab: {
    bg: "#0d131a",
    wallTop: "#1e293b",
    wallFace: "#475569",
    wallTrim: "#38bdf8",
    floorA: "#cbd5e1",
    floorB: "#bec9d6",
    floorLine: "#94a3b8",
    rugMain: "#0f172a",
    rugBorder: "#38bdf8",
    woodDark: "#1e293b",
    woodLight: "#334155",
    accent: "#38bdf8",
  },
  medialab: {
    bg: "#11161f",
    wallTop: "#cbd5e1",
    wallFace: "#f1f5f9",
    wallTrim: "#94a3b8",
    floorA: "#e2e8f0",
    floorB: "#d8e0ea",
    floorLine: "#cbd5e1",
    rugMain: "#1e293b",
    rugBorder: "#38bdf8",
    woodDark: "#475569",
    woodLight: "#64748b",
    accent: "#38bdf8",
  },
  library: {
    bg: "#1a120d",
    wallTop: "#422719",
    wallFace: "#7c4a2d",
    wallTrim: "#d4af37",
    floorA: "#9a6842",
    floorB: "#8d5d39",
    floorLine: "#6e4629",
    rugMain: "#7f1d1d",
    rugBorder: "#eab308",
    woodDark: "#4a2816",
    woodLight: "#6f3f22",
    accent: "#4ade80",
  },
  amphitheater: {
    bg: "#191112",
    wallTop: "#451a1d",
    wallFace: "#7f2b2e",
    wallTrim: "#eab308",
    floorA: "#a47449",
    floorB: "#96683e",
    floorLine: "#744e2b",
    rugMain: "#991b1b",
    rugBorder: "#facc15",
    woodDark: "#4a2515",
    woodLight: "#783f23",
    accent: "#facc15",
  },
  bookshop: {
    bg: "#1b1510",
    wallTop: "#573923",
    wallFace: "#b07d4f",
    wallTrim: "#f59e0b",
    floorA: "#c59868",
    floorB: "#b88a5b",
    floorLine: "#976d42",
    rugMain: "#9a3412",
    rugBorder: "#fde68a",
    woodDark: "#5c361d",
    woodLight: "#8b5630",
    accent: "#fbbf24",
  },
  pub: {
    bg: "#160f0c",
    wallTop: "#3b1d14",
    wallFace: "#6b3422",
    wallTrim: "#d4af37",
    floorA: "#7c4f30",
    floorB: "#6e4428",
    floorLine: "#4f2f1a",
    rugMain: "#7f1d1d",
    rugBorder: "#d4af37",
    woodDark: "#3f2012",
    woodLight: "#69381f",
    accent: "#fbbf24",
  },
  cafe: {
    bg: "#181412",
    wallTop: "#4a3728",
    wallFace: "#d6c3a5",
    wallTrim: "#8c5a3c",
    floorA: "#efe4d2",
    floorB: "#c8b398",
    floorLine: "#ae997e",
    rugMain: "#1e40af",
    rugBorder: "#fbbf24",
    woodDark: "#52321e",
    woodLight: "#825233",
    accent: "#fbbf24",
  },
};

const BOOK_COLORS = ["#dc2626", "#2563eb", "#16a34a", "#d97706", "#9333ea", "#0d9488", "#e11d48"];

interface BakedRoom {
  canvas: HTMLCanvasElement;
  rackCoords: Array<[number, number]>;
  stationBadges: Array<{ canvas: HTMLCanvasElement; cx: number; cy: number }>;
  rugsBaked: boolean;
}

const BADGE_SCALE = 2;

type BackdropDrawable = HTMLImageElement | ImageBitmap;

export class InteriorRenderer {
  private baked = new WeakMap<InteriorDef, BakedRoom>();
  private zones = new WeakMap<InteriorDef, BakedZone>();
  private images = new Map<string, BackdropDrawable>();
  private loading = new Set<string>();
  private failed = new Set<string>();
  private hashes: Record<string, string> = {};
  private propsAtlasReady = false;
  private propsAtlasPromise: Promise<void> | null = null;

  setHashes(hashes: Record<string, string>): void {
    this.hashes = hashes;
  }

  /** Fetch `interior_props_atlas.json` & `interior_props_atlas.webp` in parallel and resolve after `ingestAtlas`. */
  ensurePropsAtlas(sprites: SpriteBank): Promise<void> {
    if (this.propsAtlasReady) return Promise.resolve();
    if (this.propsAtlasPromise) return this.propsAtlasPromise;

    const jh = this.hashes["world/interior_props_atlas.json"];
    const wh = this.hashes["world/interior_props_atlas.webp"];
    const jsonUrl = appUrl(jh ? `content/world/interior_props_atlas.json?h=${jh}` : "content/world/interior_props_atlas.json");
    const webpUrl = appUrl(wh ? `content/world/interior_props_atlas.webp?h=${wh}` : "content/world/interior_props_atlas.webp");

    const framesPromise = fetch(jsonUrl)
      .then((r) => (r.ok ? (r.json() as Promise<Record<string, [number, number, number, number]>>) : null))
      .then((frames) => {
        if (frames) sprites.expectAtlas(frames);
        return frames;
      })
      .catch(() => null);

    const imgPromise = new Promise<BackdropDrawable | null>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (typeof createImageBitmap === "function") {
          createImageBitmap(img)
            .then((bmp) => resolve(bmp))
            .catch(() => resolve(img));
        } else {
          resolve(img);
        }
      };
      img.onerror = () => resolve(null);
      img.src = webpUrl;
    });

    this.propsAtlasPromise = Promise.all([framesPromise, imgPromise])
      .then(([frames, drawable]) => {
        if (frames && drawable) {
          sprites.ingestAtlas(drawable, frames);
          this.propsAtlasReady = true;
          this.baked = new WeakMap();
        } else {
          if (frames) sprites.clearAtlasPending(frames);
          this.propsAtlasPromise = null;
        }
      })
      .catch(() => {
        this.propsAtlasPromise = null;
      });

    return this.propsAtlasPromise;
  }

  invalidateImage(relPath: string): void {
    this.images.delete(relPath);
    this.loading.delete(relPath);
    this.failed.delete(relPath);
  }

  private getImage(relPath: string | undefined): BackdropDrawable | null {
    if (!relPath) return null;
    const cached = this.images.get(relPath);
    if (cached) return cached;
    if (this.loading.has(relPath) || this.failed.has(relPath)) return null;
    this.loading.add(relPath);
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const commit = (drawable: BackdropDrawable) => {
        this.images.set(relPath, drawable);
        this.loading.delete(relPath);
      };
      if (typeof createImageBitmap === "function") {
        createImageBitmap(img)
          .then(commit)
          .catch(() => commit(img));
      } else {
        commit(img);
      }
    };
    img.onerror = () => {
      this.loading.delete(relPath);
      this.failed.add(relPath);
    };
    const h = this.hashes[relPath];
    img.src = appUrl(h ? `content/${relPath}?h=${h}` : `content/${relPath}`);
    return null;
  }

  getRoomSizePx(def: InteriorDef): { w: number; h: number } {
    return { w: def.width * 32, h: def.height * 32 };
  }

  getBgColor(def: InteriorDef): string {
    return this.zones.get(def)?.bgColor ?? PALETTES[def.theme]?.bg ?? "#161412";
  }

  unpainted(def: InteriorDef): boolean {
    return Boolean(def.art) && !this.zones.has(def);
  }

  /**
   * Baked art-pack zone for `def`, or null when the zone uses the legacy themed renderer or its pack is
   * still loading (the pack is requested on first call; the legacy renderer is the fallback meanwhile).
   * Cached per definition object, so a hot-reloaded registry re-bakes automatically.
   */
  zoneFor(def: InteriorDef): BakedZone | null {
    if (!def.art) return null;
    const cached = this.zones.get(def);
    if (cached) return cached;
    const pack = getArtPack(def.art);
    if (!pack) {
      void loadArtPack(def.art);
      return null;
    }
    const zone = pack.bake(def);
    this.zones.set(def, zone);
    return zone;
  }

  private bake(def: InteriorDef, sprites?: SpriteBank): BakedRoom {
    const existing = this.baked.get(def);
    if (existing) return existing;

    const ts = 32;
    const c = document.createElement("canvas");
    c.width = def.width * ts;
    c.height = def.height * ts;
    const ctx = c.getContext("2d", { alpha: false })!;
    ctx.imageSmoothingEnabled = false;
    const pal = PALETTES[def.theme];

    const hasProps = Boolean(def.props && def.props.length > 0);
    const hasRugs = Boolean(def.rugs && def.rugs.length > 0);
    // Pass 1: Floor & Walls (architecturally themed per room; skips flat T/B/C/R boxes when real pixel-art props/rugs are present)
    for (let row = 0; row < def.height; row++) {
      const line = def.layout[row] ?? "";
      const py = row * ts;
      for (let col = 0; col < def.width; col++) {
        const ch = line[col] ?? "#";
        const px = col * ts;

        if (ch === " ") {
          // Void outside the building footprint
          ctx.fillStyle = pal.bg;
          ctx.fillRect(px, py, ts, ts);
          continue;
        }
        if (ch === "#") {
          // 3/4 cabinet wall: top cap + front facade + architectural molding/wainscot
          ctx.fillStyle = pal.wallTop;
          ctx.fillRect(px, py, ts, ts);
          const southCh = def.layout[row + 1]?.[col] ?? "#";
          if (southCh !== "#") {
            ctx.fillStyle = pal.wallFace;
            ctx.fillRect(px, py + 7, ts, ts - 10);
            ctx.fillStyle = pal.wallTrim;
            ctx.fillRect(px, py + 6, ts, 2);
            ctx.fillRect(px, py + ts - 4, ts, 3);
            // Theme-specific architectural wall detailing
            if (def.theme === "rotunda" && col % 2 === 1) {
              // Classical Corinthian pilaster column
              ctx.fillStyle = "#efe9dc";
              ctx.fillRect(px + 9, py + 8, 14, ts - 12);
              ctx.fillStyle = pal.wallTrim;
              ctx.fillRect(px + 7, py + 8, 18, 3);
              ctx.fillRect(px + 7, py + ts - 6, 18, 2);
            } else if (def.theme === "stata" && (col === 2 || col === 6 || col === 10 || col === 13)) {
              // Frank Gehry bold primary-color architectural pods
              ctx.fillStyle = col === 2 ? "#ef4444" : col === 6 ? "#f59e0b" : col === 10 ? "#2563eb" : "#eab308";
              ctx.fillRect(px + 3, py + 8, ts - 6, ts - 12);
            } else if (def.theme === "radar") {
              // I.M. Pei Brutalist board-formed concrete + 21st-floor Charles River night-sky observation windows
              if (row === 0 && col >= 3 && col <= def.width - 4 && col % 2 === 1) {
                ctx.fillStyle = "#0f172a";
                ctx.fillRect(px + 2, py + 9, ts - 4, 15);
                ctx.fillStyle = "#1e3a5f";
                ctx.fillRect(px + 3, py + 10, ts - 6, 8);
                // Tiny Boston skyline lights
                ctx.fillStyle = "#facc15";
                ctx.fillRect(px + 6, py + 19, 2, 2);
                ctx.fillRect(px + 14, py + 18, 2, 3);
                ctx.fillStyle = "#38bdf8";
                ctx.fillRect(px + 22, py + 19, 2, 2);
              } else {
                ctx.fillStyle = "rgba(0,0,0,0.14)";
                ctx.fillRect(px, py + 15, ts, 1);
              }
            } else if (def.theme === "lab") {
              // Glass-walled Kendall robotics/compute lab with cyan LED strip
              ctx.fillStyle = "rgba(56, 189, 248, 0.18)";
              ctx.fillRect(px + 2, py + 9, ts - 4, 15);
              ctx.fillStyle = "#38bdf8";
              ctx.fillRect(px + 2, py + 24, ts - 4, 1);
            } else if (def.theme === "medialab") {
              // Fumihiko Maki E14: white aluminum louvers + glass Think Tank panels + De Stijl primary red/yellow/blue accents
              ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
              ctx.fillRect(px + 2, py + 8, ts - 4, 17);
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(px + 2, py + 13, ts - 4, 1);
              ctx.fillRect(px + 2, py + 19, ts - 4, 1);
              if (col === 3 || col === 7 || col === 12) {
                ctx.fillStyle = col === 3 ? "#ef4444" : col === 7 ? "#facc15" : "#2563eb";
                ctx.fillRect(px + 2, py + 24, ts - 4, 3);
              }
            } else if (def.theme === "pub") {
              // Somerville Beacon St exposed red brick upper wall + dark mahogany wainscoting
              ctx.fillStyle = "#8a3c2b";
              ctx.fillRect(px, py + 8, ts, 10);
              ctx.fillStyle = "rgba(45,18,12,0.35)";
              ctx.fillRect(px, py + 13, ts, 1);
              ctx.fillRect(px + 15, py + 8, 1, 5);
              ctx.fillRect(px + 7, py + 14, 1, 4);
              ctx.fillRect(px + 23, py + 14, 1, 4);
              ctx.fillStyle = "#4a2214";
              ctx.fillRect(px, py + 18, ts, 10);
            } else if (def.theme === "library" || def.theme === "amphitheater") {
              // Beaux-Arts / Georgian dark wood wainscoting inset panels
              ctx.fillStyle = "rgba(0,0,0,0.18)";
              ctx.fillRect(px + 4, py + 11, ts - 8, ts - 17);
              ctx.fillStyle = "rgba(255,255,255,0.06)";
              ctx.fillRect(px + 5, py + 12, ts - 10, 1);
            } else if (def.theme === "cafe") {
              // Bright Cambridge subway-tile & brick café wall
              ctx.fillStyle = "rgba(139,90,60,0.22)";
              ctx.fillRect(px, py + 14, ts, 1);
              ctx.fillRect(px, py + 21, ts, 1);
              ctx.fillRect(px + 15, py + 8, 1, 6);
              ctx.fillRect(px + 7, py + 15, 1, 6);
              ctx.fillRect(px + 23, py + 15, 1, 6);
            }
            ctx.fillStyle = "rgba(0,0,0,0.24)";
            ctx.fillRect(px, py + ts - 1, ts, 1);
          } else {
            ctx.fillStyle = "rgba(255,255,255,0.06)";
            ctx.fillRect(px, py, ts, 1);
          }
          continue;
        }

        // Base floor tile (architecturally distinct per real-world building!)
        const checker = (col + row) % 2 === 0;
        if (def.theme === "stata" && Math.abs(col - (row * 0.45 + 4.5)) <= 1.6) {
          // Frank Gehry Student Street diagonal polished concrete thoroughfare cutting through warm birch wood
          ctx.fillStyle = checker ? "#94a3b8" : "#8998ac";
          ctx.fillRect(px, py, ts, ts);
          ctx.fillStyle = "#748396";
          ctx.fillRect(px, py + ts - 1, ts, 1);
          ctx.fillRect(px + ts - 1, py, 1, ts);
        } else if (def.theme === "lab" && col >= 9 && row >= 2 && row <= 6) {
          // Kendall Sq Robotics Safety Bay — industrial dark floor with yellow-and-black hazard perimeter!
          ctx.fillStyle = checker ? "#334155" : "#2d3a4b";
          ctx.fillRect(px, py, ts, ts);
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(px, py + ts - 1, ts, 1);
          ctx.fillRect(px + ts - 1, py, 1, ts);
          const onBayEdge = col === 9 || col === def.width - 2 || row === 2 || row === 6;
          if (onBayEdge) {
            ctx.fillStyle = (col + row) % 2 === 0 ? "#facc15" : "#111827";
            if (col === 9) ctx.fillRect(px, py, 4, ts);
            if (row === 2) ctx.fillRect(px, py, ts, 4);
            if (row === 6) ctx.fillRect(px, py + ts - 4, ts, 4);
          }
        } else {
          ctx.fillStyle = checker ? pal.floorA : pal.floorB;
          ctx.fillRect(px, py, ts, ts);
          ctx.fillStyle = pal.floorLine;
          if (
            def.theme === "library" ||
            def.theme === "bookshop" ||
            def.theme === "amphitheater" ||
            def.theme === "stata" ||
            def.theme === "pub"
          ) {
            ctx.fillRect(px, py + 8, ts, 1);
            ctx.fillRect(px, py + 16, ts, 1);
            ctx.fillRect(px, py + 24, ts, 1);
            const seamX = ((col * 7 + row * 11) % 3) * 10 + 5;
            ctx.fillRect(px + seamX, py, 1, 8);
            ctx.fillRect(px + ((seamX + 14) % 28) + 2, py + 9, 1, 7);
            ctx.fillRect(px + ((seamX + 7) % 28) + 2, py + 17, 1, 7);
            ctx.fillStyle = "rgba(255,255,255,0.04)";
            ctx.fillRect(px + 2, py + 2, ts - 4, 2);
            ctx.fillRect(px + 4, py + 18, ts - 8, 2);
          } else if (def.theme === "rotunda") {
            ctx.fillRect(px, py + ts - 1, ts, 1);
            ctx.fillRect(px + ts - 1, py, 1, ts);
            ctx.fillStyle = "rgba(180,170,150,0.18)";
            ctx.fillRect(px + 6 + ((col + row) % 3) * 4, py + 10, 8, 1);
            ctx.fillRect(px + 10 + ((col + row) % 3) * 3, py + 11, 5, 1);
          } else if (def.theme === "lab") {
            // Perforated raised data-center tiles
            ctx.fillRect(px, py + ts - 1, ts, 1);
            ctx.fillRect(px + ts - 1, py, 1, ts);
            ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
            ctx.fillRect(px + 6, py + 6, 2, 2);
            ctx.fillRect(px + 14, py + 6, 2, 2);
            ctx.fillRect(px + 22, py + 6, 2, 2);
            ctx.fillRect(px + 6, py + 22, 2, 2);
            ctx.fillRect(px + 14, py + 22, 2, 2);
            ctx.fillRect(px + 22, py + 22, 2, 2);
          } else {
            ctx.fillRect(px, py + ts - 1, ts, 1);
            ctx.fillRect(px + ts - 1, py, 1, ts);
          }
        }

        // Wall drop shadow along north & side edges for cozy room depth
        if ((def.layout[row - 1]?.[col] ?? "#") === "#") {
          ctx.fillStyle = "rgba(0,0,0,0.22)";
          ctx.fillRect(px, py, ts, 6);
        }
        if ((line[col - 1] ?? "#") === "#") {
          ctx.fillStyle = "rgba(0,0,0,0.12)";
          ctx.fillRect(px, py, 4, ts);
        }
        if ((line[col + 1] ?? "#") === "#") {
          ctx.fillStyle = "rgba(0,0,0,0.12)";
          ctx.fillRect(px + ts - 4, py, 4, ts);
        }

        if (ch === "R" && !hasRugs) {
          ctx.fillStyle = pal.rugMain;
          ctx.fillRect(px, py, ts, ts);
          const nR = (def.layout[row - 1]?.[col] ?? "") === "R";
          const sR = (def.layout[row + 1]?.[col] ?? "") === "R";
          const wR = (line[col - 1] ?? "") === "R";
          const eR = (line[col + 1] ?? "") === "R";
          ctx.fillStyle = pal.rugBorder;
          if (!nR) ctx.fillRect(px, py, ts, 3);
          if (!sR) ctx.fillRect(px, py + ts - 3, ts, 3);
          if (!wR) ctx.fillRect(px, py, 3, ts);
          if (!eR) ctx.fillRect(px + ts - 3, py, 3, ts);
        } else if (ch === "D") {
          // Warm welcome/exit doormat
          ctx.fillStyle = "#7f1d1d";
          ctx.fillRect(px + 2, py + 6, ts - 4, ts - 10);
          ctx.fillStyle = "#facc15";
          ctx.fillRect(px + 4, py + 8, ts - 8, 2);
          ctx.fillRect(px + 4, py + ts - 8, ts - 8, 2);
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(px + 13, py + 15, 6, 2);
          ctx.fillRect(px + 14, py + 17, 4, 2);
          ctx.fillRect(px + 15, py + 19, 2, 2);
        } else if (!hasProps && ch === "T") {
          // 3/4 Table / Desk / Counter
          ctx.fillStyle = "rgba(0,0,0,0.22)";
          ctx.fillRect(px + 3, py + 24, ts - 6, 6);
          ctx.fillStyle = pal.woodDark;
          ctx.fillRect(px + 2, py + 14, ts - 4, 13);
          ctx.fillStyle = pal.woodLight;
          ctx.fillRect(px + 2, py + 6, ts - 4, 11);
          ctx.fillStyle = "rgba(255,255,255,0.16)";
          ctx.fillRect(px + 3, py + 7, ts - 6, 2);
          // Legs
          ctx.fillStyle = "#291d16";
          ctx.fillRect(px + 4, py + 25, 3, 5);
          ctx.fillRect(px + ts - 7, py + 25, 3, 5);
        } else if (!hasProps && ch === "B") {
          // Bookshelf (library/bookshop/rotunda) or Server/GPU Rack (lab/radar/stata)
          ctx.fillStyle = "rgba(0,0,0,0.25)";
          ctx.fillRect(px + 2, py + 25, ts - 4, 5);
          if (def.theme === "lab" || def.theme === "radar" || def.theme === "stata") {
            ctx.fillStyle = "#1e293b";
            ctx.fillRect(px + 3, py + 2, ts - 6, 26);
            ctx.fillStyle = "#334155";
            ctx.fillRect(px + 4, py + 3, ts - 8, 5);
            ctx.fillStyle = "#0f172a";
            ctx.fillRect(px + 5, py + 10, ts - 10, 6);
            ctx.fillRect(px + 5, py + 18, ts - 10, 6);
            ctx.fillStyle = pal.accent;
            ctx.fillRect(px + 7, py + 12, 3, 2);
            ctx.fillRect(px + 7, py + 20, 3, 2);
          } else {
            ctx.fillStyle = pal.woodDark;
            ctx.fillRect(px + 2, py + 2, ts - 4, 26);
            ctx.fillStyle = pal.woodLight;
            ctx.fillRect(px + 3, py + 3, ts - 6, 4);
            // Colorful pixel book rows
            for (let shelf = 0; shelf < 2; shelf++) {
              const sy = py + 9 + shelf * 9;
              ctx.fillStyle = "#2a1810";
              ctx.fillRect(px + 4, sy, ts - 8, 7);
              for (let b = 0; b < 5; b++) {
                ctx.fillStyle = BOOK_COLORS[(col * 3 + row * 7 + shelf * 5 + b) % BOOK_COLORS.length];
                ctx.fillRect(px + 5 + b * 4, sy + 1, 3, 6);
              }
            }
          }
        } else if (!hasProps && ch === "C") {
          // Cozy chair / armchair / amphitheater seat
          ctx.fillStyle = "rgba(0,0,0,0.2)";
          ctx.fillRect(px + 6, py + 23, ts - 12, 6);
          ctx.fillStyle = pal.woodDark;
          ctx.fillRect(px + 6, py + 8, ts - 12, 16);
          ctx.fillStyle = pal.rugMain;
          ctx.fillRect(px + 8, py + 10, ts - 16, 11);
          ctx.fillStyle = "rgba(255,255,255,0.18)";
          ctx.fillRect(px + 8, py + 10, ts - 16, 2);
        }
      }
    }

    // Room-specific real-world lighting & architectural floor features
    if (def.theme === "rotunda") {
      // MIT Great Dome: concentric travertine floor rings + 27ft Pantheon oculus sunlight pool
      const cx = (def.width * ts) / 2;
      const cy = (def.height * ts) / 2 - 6;
      ctx.strokeStyle = "rgba(160, 140, 105, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 102, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 142, 0, Math.PI * 2);
      ctx.stroke();
      const grad = ctx.createRadialGradient(cx, cy, 14, cx, cy, 120);
      grad.addColorStop(0, "rgba(255, 250, 220, 0.34)");
      grad.addColorStop(0.6, "rgba(255, 244, 200, 0.15)");
      grad.addColorStop(1, "rgba(255, 244, 200, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 120, 0, Math.PI * 2);
      ctx.fill();
    } else if (def.theme === "amphitheater") {
      // HBS Aldrich Hall: concentric horseshoe amphitheater riser arcs around the teaching pit
      const cx = (def.width * ts) / 2;
      const cy = 115;
      ctx.strokeStyle = "rgba(60, 24, 14, 0.45)";
      ctx.lineWidth = 3;
      for (const rad of [98, 152, 206]) {
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(250, 204, 21, 0.25)";
      ctx.lineWidth = 1;
      for (const rad of [100, 154, 208]) {
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.stroke();
      }
    } else if (def.theme === "pub") {
      // Thirsty Scholar Pub: warm amber pendant-lamp light pools over booths & mahogany bar
      const pools = [
        [def.width * ts * 0.5, 80, 110],
        [120, 175, 76],
        [def.width * ts - 120, 175, 76],
        [120, 270, 72],
        [def.width * ts - 120, 270, 72],
      ];
      for (const [lx, ly, lr] of pools) {
        const g = ctx.createRadialGradient(lx, ly, 6, lx, ly, lr);
        g.addColorStop(0, "rgba(251, 191, 36, 0.22)");
        g.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, lr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (def.theme === "library") {
      // Widener Loker Reading Room: arched sunlit skylights + emerald banker's lamp glow pools
      for (const wc of [5, 8, 9, 12]) {
        if (wc >= def.width - 1) continue;
        const wx = wc * ts + 6;
        ctx.fillStyle = "#fef3c7";
        ctx.fillRect(wx, 9, 20, 17);
        ctx.fillStyle = "#fde68a";
        ctx.fillRect(wx + 2, 11, 16, 13);
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(wx + 9, 9, 2, 17);
        ctx.fillRect(wx, 17, 20, 2);
      }
      for (const [lx, ly] of [[144, 128], [def.width * ts - 144, 128], [144, 224], [def.width * ts - 144, 224]]) {
        const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, 60);
        g.addColorStop(0, "rgba(74, 222, 128, 0.18)");
        g.addColorStop(1, "rgba(74, 222, 128, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, 60, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (def.theme === "medialab") {
      // Fumihiko Maki E14 atrium: bright double-height daylight skylight wash + recessed LED floor strips + De Stijl glass-cube lines
      const cx = (def.width * ts) / 2;
      const cy = (def.height * ts) / 2;
      const wash = ctx.createRadialGradient(cx, cy - 20, 20, cx, cy, 190);
      wash.addColorStop(0, "rgba(255, 255, 255, 0.28)");
      wash.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(ts, ts, (def.width - 2) * ts, (def.height - 2) * ts);
      // Floor-recessed Lam Partners LED light strips framing the central atrium
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.fillRect(5 * ts, 2 * ts + 2, 2, (def.height - 4) * ts);
      ctx.fillRect((def.width - 5) * ts - 2, 2 * ts + 2, 2, (def.height - 4) * ts);
      // Subtle Mondrian primary color glass reflection bar along north atrium edge
      ctx.fillStyle = "rgba(239, 68, 68, 0.14)";
      ctx.fillRect(2 * ts, ts + 2, 3 * ts, 10);
      ctx.fillStyle = "rgba(250, 204, 21, 0.16)";
      ctx.fillRect(6 * ts, ts + 2, 4 * ts, 10);
      ctx.fillStyle = "rgba(37, 99, 235, 0.14)";
      ctx.fillRect(11 * ts, ts + 2, 3 * ts, 10);
    } else if (def.theme === "cafe" || def.theme === "bookshop") {
      // Wide sunlit Cambridge storefront windows pouring diagonal morning sunbeams onto the floor
      const winCols = def.theme === "cafe" ? [4, 5, 8, 9] : [5, 8];
      for (const wc of winCols) {
        if (wc >= def.width - 1) continue;
        const wx = wc * ts + 4;
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(wx, 8, 24, 18);
        ctx.fillStyle = "#fef9c3";
        ctx.fillRect(wx + 2, 10, 20, 14);
        ctx.fillStyle = pal.woodDark;
        ctx.fillRect(wx + 11, 8, 2, 18);
        ctx.fillRect(wx, 17, 24, 2);
        ctx.fillStyle = "rgba(254, 243, 199, 0.13)";
        ctx.beginPath();
        ctx.moveTo(wx, 32);
        ctx.lineTo(wx + 24, 32);
        ctx.lineTo(wx + 40, 108);
        ctx.lineTo(wx + 8, 108);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Wall-mounted whiteboard / banner detail on north wall (only when room uses procedural furniture)
    if (!hasProps) for (const st of def.stations) {
      const px = st.x * ts;
      const py = (def.height - 1 - st.y) * ts;
      if (st.kind === "whiteboard") {
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(px - 10, py - 24, 52, 20);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(px - 8, py - 22, 48, 16);
        ctx.fillStyle = "#2563eb";
        ctx.fillRect(px - 4, py - 18, 18, 2);
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(px - 4, py - 13, 28, 2);
        ctx.fillStyle = "#16a34a";
        ctx.fillRect(px + 18, py - 18, 14, 2);
      } else if (st.kind === "tetris") {
        // Mini Green Building Tetris CRT cabinet
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(px + 4, py - 8, 24, 24);
        ctx.fillStyle = "#22c55e";
        ctx.fillRect(px + 7, py - 5, 18, 14);
        ctx.fillStyle = "#052e16";
        ctx.fillRect(px + 9, py - 3, 14, 10);
        // Tiny tetrominoes on screen
        ctx.fillStyle = "#facc15";
        ctx.fillRect(px + 10, py + 3, 4, 4);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(px + 15, py + 1, 6, 2);
        ctx.fillStyle = "#f43f5e";
        ctx.fillRect(px + 14, py + 5, 6, 2);
      }
    }

    // Pre-collect blinking rack coordinates & pre-bake station emoji badges once (zero per-frame emoji fillText!)
    const rackCoords: Array<[number, number]> = [];
    if (def.theme === "lab" || def.theme === "radar") {
      for (let row = 0; row < def.height; row++) {
        const line = def.layout[row] ?? "";
        for (let col = 0; col < def.width; col++) {
          if (line[col] === "B") rackCoords.push([col, row]);
        }
      }
    }
    const stationBadges: Array<{ canvas: HTMLCanvasElement; cx: number; cy: number }> = [];
    for (const st of def.stations) {
      const bc = document.createElement("canvas");
      bc.width = 22 * BADGE_SCALE;
      bc.height = 22 * BADGE_SCALE;
      const bg = bc.getContext("2d")!;
      bg.scale(BADGE_SCALE, BADGE_SCALE);
      bg.fillStyle = "rgba(15, 23, 42, 0.85)";
      bg.beginPath();
      bg.arc(11, 11, 9, 0, Math.PI * 2);
      bg.fill();
      bg.strokeStyle = st.accent;
      bg.lineWidth = 1.2;
      bg.stroke();
      bg.font = "11px sans-serif";
      bg.textAlign = "center";
      bg.fillStyle = "#ffffff";
      bg.fillText(st.icon, 11, 15);
      stationBadges.push({
        canvas: bc,
        cx: (st.x + 0.5) * ts,
        cy: (def.height - 1 - st.y + 0.5) * ts,
      });
    }

    // Bake ornate pixel-art centerpiece rugs directly onto the cached room floor when sprites are ready
    let rugsBaked = true;
    if (def.rugs && def.rugs.length > 0) {
      if (sprites) {
        const maxY = def.height - 1;
        for (let i = 0; i < def.rugs.length; i++) {
          const rg = def.rugs[i];
          const ref = sprites.get(rg.sprite);
          if (!ref) {
            rugsBaked = false;
            continue;
          }
          const dw = rg.w ?? ref.w;
          const dh = rg.h ?? ref.h;
          const cx = (rg.x + 0.5) * ts;
          const cy = (maxY - rg.y + 0.5) * ts;
          ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, Math.round(cx - dw / 2), Math.round(cy - dh / 2), dw, dh);
        }
      } else {
        rugsBaked = false;
      }
    }

    const entry: BakedRoom = { canvas: c, rackCoords, stationBadges, rugsBaked };
    this.baked.set(def, entry);
    return entry;
  }

  /** Draw the cached room shell (floor, walls, ornate pixel-art rugs, oculus light). Station badges draw after Y-sorted props! */
  draw(ctx: CanvasRenderingContext2D, def: InteriorDef, now: number, sprites?: SpriteBank): void {
    const baked = this.bake(def, sprites);
    const ts = 32;
    const rw = def.width * ts;
    const rh = def.height * ts;
    const customBg = this.getImage(def.backdrop);
    if (customBg) {
      ctx.drawImage(customBg, 0, 0, rw, rh);
    } else {
      ctx.drawImage(baked.canvas, 0, 0);
      // Dynamic rug fallback only if a rug sprite was not yet loaded when the room was first baked
      if (!baked.rugsBaked && sprites && def.rugs && def.rugs.length > 0) {
        const maxY = def.height - 1;
        for (let i = 0; i < def.rugs.length; i++) {
          const rg = def.rugs[i];
          const ref = sprites.get(rg.sprite);
          if (!ref) continue;
          const dw = rg.w ?? ref.w;
          const dh = rg.h ?? ref.h;
          const cx = (rg.x + 0.5) * ts;
          const cy = (maxY - rg.y + 0.5) * ts;
          ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, Math.round(cx - dw / 2), Math.round(cy - dh / 2), dw, dh);
        }
      }
      // Subtle blinking LEDs on pre-indexed lab / radar racks (procedural fallback only)
      const racks = baked.rackCoords;
      if (racks.length > 0 && !(def.props && def.props.length > 0)) {
        const blink = Math.floor(now / 350);
        for (let i = 0; i < racks.length; i++) {
          const [col, row] = racks[i];
          const on = (blink + col * 3 + row * 5) % 3 === 0;
          ctx.fillStyle = on ? "#4ade80" : "#38bdf8";
          ctx.fillRect(col * ts + 14, row * ts + 12, 3, 2);
          ctx.fillStyle = !on ? "#f59e0b" : "#38bdf8";
          ctx.fillRect(col * ts + 19, row * ts + 20, 3, 2);
        }
      }
    }
  }

  /** Draw floating bobbing station icon badges cleanly ABOVE both characters and Y-sorted props. */
  drawStationBadges(ctx: CanvasRenderingContext2D, def: InteriorDef, now: number): void {
    const baked = this.bake(def);
    const bob = Math.round(Math.sin(now * 0.004) * 2);
    const badges = baked.stationBadges;
    for (let i = 0; i < badges.length; i++) {
      const b = badges[i];
      ctx.drawImage(b.canvas, Math.round(b.cx - 11), Math.round(b.cy - 28 + bob), 22, 22);
    }
  }

  /** Optional foreground overlay drawn above characters (for overhead archways/table tops). */
  drawForeground(ctx: CanvasRenderingContext2D, def: InteriorDef): void {
    const fg = this.getImage(def.foreground);
    if (fg) ctx.drawImage(fg, 0, 0, def.width * 32, def.height * 32);
  }
}
