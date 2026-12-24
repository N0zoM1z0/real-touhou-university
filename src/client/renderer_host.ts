import type { InteriorDef } from "../shared/interiors";
import { setValue } from "./seal";
import type { TownGrid, Vec2 } from "../shared/grid";
import type { Camera3DPreset, Renderer3DHandle, RenderFrameOpts, ViewMode } from "./render_types";
import { TownRenderer } from "./renderer";
import type { SpriteBank } from "./sprites";
import { safeLocalGet, safeLocalSet } from "./stored";

const STORAGE_VIEW_MODE_KEY = "rtu.viewMode";

const PRESET_LABEL: Record<Camera3DPreset, string> = {
  diorama: "Diorama",
  scenic: "Scenic",
  overview: "Aerial",
};

export interface CampusRendererHostCallbacks {
  onToast?: (text: string) => void;
  onModeChange?: (mode: ViewMode, isActive3D: boolean) => void;
}

/**
 * Dual-mode renderer host wrapping the original 2D `TownRenderer` (`#game`) and a lazily-loaded
 * Three.js HD-2D 3D renderer (`#game-3d` + `#game-3d-hud`).
 *
 * Invariants:
 *  - Defaults to 2D on fresh visit (`?3d=1` / `?2d=1` override; user choice persisted in `rtu.viewMode`).
 *  - Zero 3D JS/WebGL load cost until the user switches to 3D.
 *  - Entering any interior or Map Editor (`F2`) smoothly switches to 2D and restores 3D upon exit.
 *  - Missing WebGL2 or GPU context loss automatically reverts safely to 2D.
 */
export class CampusRendererHost {
  readonly renderer2D: TownRenderer;
  readonly canvas2D: HTMLCanvasElement;
  readonly canvas3D: HTMLCanvasElement | null;
  readonly hud3DCanvas: HTMLCanvasElement | null;

  private renderer3D: Renderer3DHandle | null = null;
  private loading3D: Promise<Renderer3DHandle | null> | null = null;
  private webglFailed = false;
  private preferredMode: ViewMode = "2d";
  private using3DNow = false;
  private lastGrid: TownGrid | null = null;
  private lastOutdoorInterior = false;
  private lastEditMode = false;
  private lastCompassDir = "";
  private tipped = false;

  private viewBtn: HTMLButtonElement | null;
  private camBar: HTMLElement | null;
  private camPresetBtn: HTMLButtonElement | null;
  private camResetBtn: HTMLButtonElement | null;
  private cb: CampusRendererHostCallbacks;

  constructor(canvas2D: HTMLCanvasElement, startPx: Vec2, cb: CampusRendererHostCallbacks = {}) {
    this.canvas2D = canvas2D;
    this.cb = cb;
    this.renderer2D = new TownRenderer(canvas2D, startPx);
    this.canvas3D = document.getElementById("game-3d") as HTMLCanvasElement | null;
    this.hud3DCanvas = document.getElementById("game-3d-hud") as HTMLCanvasElement | null;
    this.viewBtn = document.getElementById("view3d-btn") as HTMLButtonElement | null;
    this.camBar = document.getElementById("cam3d-bar");
    this.camPresetBtn = document.getElementById("cam3d-preset") as HTMLButtonElement | null;
    this.camResetBtn = document.getElementById("cam3d-reset") as HTMLButtonElement | null;

    // Determine initial preferred mode: URL override wins, otherwise persisted value, defaulting to 2D
    const qs = new URLSearchParams(location.search);
    if (qs.get("3d") === "1" || qs.get("view") === "3d") {
      this.preferredMode = "3d";
    } else if (qs.get("2d") === "1" || qs.get("view") === "2d") {
      this.preferredMode = "2d";
    } else {
      const saved = safeLocalGet(STORAGE_VIEW_MODE_KEY);
      this.preferredMode = saved === "3d" ? "3d" : "2d";
    }

    this.bindUi();
    this.syncUi();

    if (this.preferredMode === "3d") {
      void this.ensure3DLoaded(false);
    }
  }

  private bindUi(): void {
    this.viewBtn?.addEventListener("click", () => {
      this.toggleMode();
    });
    document.getElementById("cam3d-left")?.addEventListener("click", () => {
      this.rotateCamera(-Math.PI / 6);
    });
    document.getElementById("cam3d-right")?.addEventListener("click", () => {
      this.rotateCamera(Math.PI / 6);
    });
    this.camResetBtn?.addEventListener("click", () => {
      this.resetCamera();
    });
    this.camPresetBtn?.addEventListener("click", () => {
      this.cycleCameraPreset();
    });
  }

  setCallbacks(cb: CampusRendererHostCallbacks): void {
    this.cb = { ...this.cb, ...cb };
  }

  get perfOn(): boolean {
    return this.renderer2D.perfOn;
  }

  set perfOn(v: boolean) {
    this.renderer2D.perfOn = v;
  }

  get cam() {
    return this.renderer2D.cam;
  }

  getPreferredMode(): ViewMode {
    return this.preferredMode;
  }

  is3DActive(): boolean {
    return this.using3DNow && this.renderer3D !== null;
  }

  getActiveCanvas(): HTMLCanvasElement {
    return this.is3DActive() && this.canvas3D ? this.canvas3D : this.canvas2D;
  }

  getCameraYawRad(): number {
    return this.is3DActive() && this.renderer3D ? this.renderer3D.getCameraYawRad() : 0;
  }

  toggleMode(): void {
    this.setPreferredMode(this.preferredMode === "3d" ? "2d" : "3d");
  }

  setPreferredMode(mode: ViewMode): void {
    if (mode === "3d" && this.webglFailed) {
      this.cb.onToast?.("WebGL2 is unavailable on this device — staying in 2D Pixel mode.");
      return;
    }
    if (mode === this.preferredMode) return;
    this.preferredMode = mode;
    safeLocalSet(STORAGE_VIEW_MODE_KEY, mode);
    if (mode === "3d") {
      const canShowNow = !this.lastOutdoorInterior && !this.lastEditMode;
      if (this.renderer3D) {
        if (canShowNow) {
          this.renderer3D.triggerFade();
          this.applyActiveVisualState(true);
          this.cb.onToast?.("🧊 HD-2D 3D Campus · Right-drag or Q/C to orbit, scroll to zoom");
        } else {
          this.cb.onToast?.("🧊 3D Campus queued — will activate when you return outdoors!");
        }
      } else {
        this.cb.onToast?.(canShowNow ? "🧊 Loading HD-2D 3D Campus…" : "🧊 Preloading 3D Campus for outdoors…");
        void this.ensure3DLoaded(true);
      }
    } else {
      this.renderer2D.triggerFade();
      this.applyActiveVisualState(false);
      this.cb.onToast?.("🗺 Switched back to 2D Pixel Campus");
    }
    this.syncUi();
    this.cb.onModeChange?.(this.preferredMode, this.is3DActive());
  }

  private async ensure3DLoaded(announce: boolean): Promise<Renderer3DHandle | null> {
    if (this.renderer3D) return this.renderer3D;
    if (this.webglFailed || !this.canvas3D || !this.hud3DCanvas) {
      this.webglFailed = true;
      this.preferredMode = "2d";
      this.syncUi();
      return null;
    }
    if (!this.loading3D) {
      this.loading3D = import("./renderer3d/index")
        .then(({ createCampus3DRenderer }) => {
          const handle = createCampus3DRenderer({
            canvas: this.canvas3D!,
            hudCanvas: this.hud3DCanvas!,
            onContextLost: () => {
              this.webglFailed = true;
              this.preferredMode = "2d";
              this.applyActiveVisualState(false);
              this.syncUi();
              this.cb.onToast?.("WebGL context lost — safely reverted to 2D Pixel mode.");
            },
          });
          this.renderer3D = handle;
          if (this.preferredMode === "3d" && !this.lastOutdoorInterior && !this.lastEditMode) {
            handle.triggerFade();
            this.applyActiveVisualState(true);
            if (announce) {
              this.cb.onToast?.("🧊 HD-2D 3D Campus · Right-drag or Q/C to orbit, scroll to zoom");
            }
          }
          this.syncUi();
          this.cb.onModeChange?.(this.preferredMode, this.is3DActive());
          return handle;
        })
        .catch((err) => {
          console.error("[3D Campus] Failed to initialize WebGL2/Three.js renderer:", err);
          this.webglFailed = true;
          this.loading3D = null;
          this.preferredMode = "2d";
          this.applyActiveVisualState(false);
          this.syncUi();
          this.cb.onToast?.("3D mode unavailable on this browser — reverted safely to 2D.");
          return null;
        });
    }
    return this.loading3D;
  }

  private applyActiveVisualState(use3D: boolean): void {
    const effective = use3D && this.renderer3D !== null && this.canvas3D !== null && this.hud3DCanvas !== null;
    if (effective === this.using3DNow) return;
    this.using3DNow = effective;
    if (this.canvas3D && this.hud3DCanvas) {
      this.canvas3D.style.display = effective ? "block" : "none";
      this.hud3DCanvas.style.display = effective ? "block" : "none";
      this.canvas2D.style.visibility = effective ? "hidden" : "visible";
    }
    this.renderer3D?.setActive(effective);
    if (effective) {
      this.renderer3D?.resize();
    } else {
      this.renderer2D.resize();
    }
    this.syncUi();
    this.cb.onModeChange?.(this.preferredMode, this.is3DActive());
  }

  private syncUi(): void {
    if (this.viewBtn) {
      const want3D = this.preferredMode === "3d";
      this.viewBtn.classList.toggle("active-3d", want3D);
      this.viewBtn.setAttribute("aria-pressed", String(want3D));
      if (want3D && !this.renderer3D && !this.webglFailed) {
        setValue(this.viewBtn, "3D, loading…");
      } else if (want3D) {
        setValue(this.viewBtn, "3D");
        this.viewBtn.title = "Active: HD-2D 3D Campus — Click or press V for 2D Pixel mode";
      } else {
        setValue(this.viewBtn, "2D");
        this.viewBtn.title = "Active: 2D Pixel Campus — Click or press V for HD-2D 3D mode";
      }
    }
    if (this.camBar) {
      this.camBar.classList.toggle("open", this.is3DActive());
    }
    if (this.camPresetBtn && this.renderer3D) {
      this.camPresetBtn.textContent = PRESET_LABEL[this.renderer3D.getPreset()];
    }
  }

  rotateCamera(deltaRad: number): void {
    if (!this.is3DActive() || !this.renderer3D) return;
    this.renderer3D.rotateYaw(deltaRad);
    this.updateCompassBadge();
  }

  tiltCamera(deltaRad: number): void {
    if (!this.is3DActive() || !this.renderer3D) return;
    this.renderer3D.tiltPitch(deltaRad);
  }

  zoomCamera(delta: number): void {
    if (!this.is3DActive() || !this.renderer3D) return;
    this.renderer3D.zoomBy(delta);
  }

  resetCamera(): void {
    if (!this.is3DActive() || !this.renderer3D) return;
    this.renderer3D.resetCamera();
    this.updateCompassBadge();
    this.syncUi();
  }

  cycleCameraPreset(): void {
    if (!this.is3DActive() || !this.renderer3D) return;
    const p = this.renderer3D.cyclePreset();
    if (this.camPresetBtn) this.camPresetBtn.textContent = PRESET_LABEL[p];
  }

  private updateCompassBadge(): void {
    if (!this.camResetBtn || !this.renderer3D) return;
    const deg = Math.round((((this.renderer3D.getCameraYawRad() * 180) / Math.PI) % 360 + 360) % 360);
    const dir =
      deg < 23 || deg >= 338 ? "N" :
      deg < 68 ? "NW" :
      deg < 113 ? "W" :
      deg < 158 ? "SW" :
      deg < 203 ? "S" :
      deg < 248 ? "SE" :
      deg < 293 ? "E" : "NE";
    if (dir !== this.lastCompassDir) {
      this.lastCompassDir = dir;
      this.camResetBtn.textContent = `${dir}`;
    }
  }

  render(opts: RenderFrameOpts): void {
    this.lastGrid = opts.grid;
    this.lastOutdoorInterior = Boolean(opts.interior);
    this.lastEditMode = Boolean(opts.editMode);

    const shouldUse3D =
      this.preferredMode === "3d" &&
      !opts.interior &&
      !opts.editMode &&
      this.renderer3D !== null &&
      !this.webglFailed;

    if (shouldUse3D !== this.using3DNow) {
      this.applyActiveVisualState(shouldUse3D);
    }

    if (this.using3DNow && this.renderer3D) {
      this.renderer3D.render(opts);
      this.updateCompassBadge();
      return;
    }
    this.renderer2D.render(opts);
  }

  togglePerf(): void {
    this.renderer2D.togglePerf();
  }

  stepDownQuality(): boolean {
    if (this.is3DActive() && this.renderer3D) {
      return this.renderer3D.stepDownQuality();
    }
    return this.renderer2D.stepDownQuality();
  }

  triggerFade(): void {
    this.renderer2D.triggerFade();
    this.renderer3D?.triggerFade();
  }

  unpainted(def: InteriorDef): boolean {
    return this.renderer2D.unpainted(def);
  }

  paintRoom(def: InteriorDef): void {
    this.renderer2D.paintRoom(def);
  }

  holdFade(): void {
    this.renderer2D.holdFade();
    this.renderer3D?.holdFade();
  }

  releaseFade(): void {
    this.renderer2D.releaseFade();
    this.renderer3D?.releaseFade();
  }

  /** Only rooms do this, and rooms are always drawn flat. */
  shiftCamera(px: number, py = 0): void {
    this.renderer2D.shiftCamera(px, py);
  }

  snapCamera(px: number, py: number): void {
    this.renderer2D.snapCamera(px, py);
    this.renderer3D?.snapCamera(px, py, this.lastGrid ?? undefined);
  }

  viewTiles(tileSize = 32): { w: number; h: number } {
    if (this.is3DActive() && this.renderer3D) {
      return this.renderer3D.viewTiles(tileSize);
    }
    return this.renderer2D.viewTiles(tileSize);
  }

  /** Everything on its head, and what is pressed with it. */
  tip(on: boolean): void {
    if (on === this.tipped) return;
    this.tipped = on;
    for (const c of [this.canvas2D, this.canvas3D, this.hud3DCanvas]) {
      c?.classList.toggle("tipped", on);
      c?.classList.toggle("righted", !on);
    }
  }

  private under(clientX: number, clientY: number): Vec2 {
    return this.tipped ? { x: window.innerWidth - clientX, y: window.innerHeight - clientY } : { x: clientX, y: clientY };
  }

  screenToWorldPx(clientX: number, clientY: number): Vec2 {
    const { x, y } = this.under(clientX, clientY);
    if (this.is3DActive() && this.renderer3D) {
      return this.renderer3D.screenToWorldPx(x, y, this.lastGrid ?? undefined);
    }
    return this.renderer2D.screenToWorldPx(x, y);
  }

  screenToTile(clientX: number, clientY: number, grid: TownGrid): Vec2 {
    const { x, y } = this.under(clientX, clientY);
    if (this.is3DActive() && this.renderer3D) {
      return this.renderer3D.screenToTile(x, y, grid);
    }
    return this.renderer2D.screenToTile(x, y, grid);
  }

  projectTileToClient(tileX: number, tileY: number, elevTiles = 0): { x: number; y: number; visible: boolean } | null {
    if (this.is3DActive() && this.renderer3D) {
      const at = this.renderer3D.projectTileToClient(tileX, tileY, elevTiles);
      return at && { ...at, ...this.under(at.x, at.y) };
    }
    return null;
  }

  captureActiveFrame(
    targetCtx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number
  ): boolean {
    if (this.is3DActive() && this.renderer3D?.captureFrameToCanvas) {
      return this.renderer3D.captureFrameToCanvas(targetCtx, sx, sy, sw, sh, dx, dy, dw, dh);
    }
    return false;
  }

  ensureInteriorRenderer(): void {
    this.renderer2D.ensureInteriorRenderer();
  }

  ensureInteriorRendererReady(sprites: SpriteBank): Promise<void> {
    return this.renderer2D.ensureInteriorRendererReady(sprites);
  }

  setInteriorHashes(hashes: Record<string, string>): void {
    this.renderer2D.setInteriorHashes(hashes);
  }

  invalidateInteriorImage(relPath: string): void {
    this.renderer2D.invalidateInteriorImage(relPath);
  }
}
