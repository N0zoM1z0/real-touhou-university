import { setValue } from "./seal";
import { TownGrid, Vec2, WorldData } from "../shared/grid";
import { DeltaJournal } from "../shared/journal";
import { getTileCode, setTileCode, TILE_BY_CODE } from "../shared/tiles";
import { appUrl } from "./base";
import { buzz } from "./haptics";
import { SpriteBank, WorldEntityDef } from "./sprites";
import { TileMapRenderer } from "./tilemap";

type WalkTileChange = { x: number; y: number; val: number };
type GroundTileChange = { x: number; y: number; code: string; walk: number };

type EditorOp =
  | { kind: "move"; id: string; x: number; y: number; walkTiles: WalkTileChange[] }
  | { kind: "add"; entity: WorldEntityDef; walkTiles: WalkTileChange[] }
  | { kind: "remove"; id: string; walkTiles: WalkTileChange[] }
  | { kind: "walk"; x: number; y: number; val: number }
  | { kind: "ground"; tiles: GroundTileChange[] };

export interface EditorHost {
  getGrid(): TownGrid;
  getTileMap(): TileMapRenderer | null;
  getSprites(): SpriteBank;
  getWalkableData(): WorldData;
  getEntities(): WorldEntityDef[];
  setEntities(next: WorldEntityDef[]): void;
  getPlayerTile(): Vec2;
  onChanged(): void;
}

export class MapEditor {
  enabled = new URLSearchParams(location.search).has("edit");
  selectedEntityId: string | null = null;
  draggingEntity: WorldEntityDef | null = null;
  hoverTile: Vec2 | null = null;
  dirty = false;

  private journal = new DeltaJournal<EditorOp>(64);
  private dragStartPos: Vec2 | null = null;
  private dragGrabOffset: Vec2 = { x: 0, y: 0 };
  private dragOrigWalk = new Map<string, WalkTileChange>();
  private paintingGround = false;
  private paintBefore = new Map<string, GroundTileChange>();
  private paintAfter = new Map<string, GroundTileChange>();
  private tileBrushEl: HTMLSelectElement | null = null;
  private autoSaveTimer: ReturnType<typeof setTimeout> | null = null;
  private editBtn: HTMLElement;
  private bar: HTMLElement;
  private infoEl: HTMLElement;
  private saveBtn: HTMLElement;

  constructor(private host: EditorHost) {
    this.editBtn = document.getElementById("edit-btn")!;
    this.bar = document.getElementById("editor-bar")!;
    this.infoEl = document.getElementById("ed-info")!;
    this.saveBtn = document.getElementById("ed-save")!;
    this.tileBrushEl = document.getElementById("ed-tile-brush") as HTMLSelectElement | null;

    this.editBtn.addEventListener("click", () => this.setEnabled(!this.enabled));
    document.getElementById("ed-undo")!.addEventListener("click", () => this.undo());
    document.getElementById("ed-redo")!.addEventListener("click", () => this.redo());
    document.getElementById("ed-add-prop")!.addEventListener("click", () => this.addProp());
    document.getElementById("ed-del")!.addEventListener("click", () => this.deleteSelected());
    this.saveBtn.addEventListener("click", () => this.saveLive());
    this.setEnabled(this.enabled);
  }

  private saveInFlight = false;
  private saveQueued = false;

  get isBusy(): boolean {
    return Boolean(this.draggingEntity || this.paintingGround);
  }

  setEnabled(on: boolean): void {
    if (!on && (this.draggingEntity || this.paintingGround)) {
      this.onPointerUp();
    }
    this.enabled = on;
    this.bar.classList.toggle("open", on);
    setValue(this.editBtn, on ? "On" : "F2");
    if (!on) {
      this.selectedEntityId = null;
      this.draggingEntity = null;
      this.dragStartPos = null;
      this.dragOrigWalk.clear();
      this.paintingGround = false;
      this.paintBefore.clear();
      this.paintAfter.clear();
    }
  }

  setInfo(text: string): void {
    this.infoEl.textContent = text;
  }

  handleKey(e: KeyboardEvent): boolean {
    if (e.key === "F2") {
      this.setEnabled(!this.enabled);
      return true;
    }
    if (!this.enabled) return false;
    const active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return false;
    if (e.key === "Escape") {
      this.setEnabled(false);
      return true;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      if (e.shiftKey) this.redo();
      else this.undo();
      return true;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "y") {
      this.redo();
      return true;
    }
    return false;
  }

  /** Hit-test entities front-to-back using their exact sprite bounding box in world pixels */
  private hitTestEntity(worldPx: Vec2, tile: Vec2): WorldEntityDef | null {
    const grid = this.host.getGrid();
    const sprites = this.host.getSprites();
    const maxY = grid.originY + grid.height - 1;
    const ents = this.host.getEntities();

    // Check front layers first (objects/props layer 20, then buildings layer 19)
    let best: WorldEntityDef | null = null;
    let bestLayer = -1;
    let bestArea = Infinity;

    for (const ent of ents) {
      if (ent.kind === "npc") continue;
      const r = sprites.getEntityRect(ent, grid.originX, maxY, grid.tileSize);
      if (r) {
        if (worldPx.x >= r.x && worldPx.x <= r.x + r.w && worldPx.y >= r.y && worldPx.y <= r.y + r.h) {
          const area = r.w * r.h;
          const layer = ent.layer ?? 19;
          // Prefer higher layer; within same layer prefer smaller sprite so props in front of buildings win
          if (layer > bestLayer || (layer === bestLayer && area < bestArea)) {
            best = ent;
            bestLayer = layer;
            bestArea = area;
          }
        }
      } else if (Math.abs(ent.x - tile.x) <= 1 && Math.abs(ent.y - tile.y) <= 1) {
        if (bestLayer < 20) {
          best = ent;
          bestLayer = 20;
          bestArea = 1024;
        }
      }
    }
    return best;
  }

  onPointerDown(worldPx: Vec2, tile: Vec2, shiftKey: boolean): boolean {
    if (!this.enabled) return false;
    const grid = this.host.getGrid();
    if (shiftKey && grid.inBounds(tile.x, tile.y)) {
      const idx = grid.toIndex(tile.x, tile.y);
      const prevVal = grid.walkable[idx];
      const nextVal = prevVal ? 0 : 1;
      grid.walkable[idx] = nextVal;
      this.journal.push(
        `Walk (${tile.x},${tile.y})`,
        { kind: "walk", x: tile.x, y: tile.y, val: prevVal },
        { kind: "walk", x: tile.x, y: tile.y, val: nextVal }
      );
      this.dirty = true;
      this.infoEl.textContent = `Toggled (${tile.x}, ${tile.y}) -> ${nextVal ? "WALKABLE" : "BLOCKED"}`;
      this.scheduleAutoSave();
      return true;
    }

    const brush = this.tileBrushEl?.value ?? "";
    if (brush && this.host.getTileMap()) {
      this.paintingGround = true;
      this.paintBefore.clear();
      this.paintAfter.clear();
      this.paintGroundTile(tile.x, tile.y, brush);
      return true;
    }

    const hit = this.hitTestEntity(worldPx, tile);
    if (hit) {
      this.selectedEntityId = hit.id;
      if (hit.locked || hit.transitStation) {
        this.draggingEntity = null;
        this.infoEl.textContent = `Anchored: ${hit.id} (${hit.transitStation ? `Gap Express ${hit.transitStation}` : hit.sprite ?? hit.kind}) — locked in place`;
        return true;
      }
      this.draggingEntity = hit;
      this.dragStartPos = { x: hit.x, y: hit.y };
      this.dragGrabOffset = { x: hit.x - tile.x, y: hit.y - tile.y };
      this.dragOrigWalk.clear();
      this.infoEl.textContent = `Selected ${hit.id} (${hit.sprite ?? hit.kind}) @ (${hit.x}, ${hit.y})`;
    } else {
      this.selectedEntityId = null;
    }
    return false;
  }

  onPointerMove(worldPx: Vec2, tile: Vec2): void {
    if (!this.enabled) return;
    this.hoverTile = tile;
    if (this.paintingGround) {
      const brush = this.tileBrushEl?.value ?? "";
      if (brush) this.paintGroundTile(tile.x, tile.y, brush);
      return;
    }
    if (this.draggingEntity) {
      const targetX = tile.x + this.dragGrabOffset.x;
      const targetY = tile.y + this.dragGrabOffset.y;
      if (this.draggingEntity.x !== targetX || this.draggingEntity.y !== targetY) {
        const oldX = this.draggingEntity.x;
        const oldY = this.draggingEntity.y;
        this.draggingEntity.x = targetX;
        this.draggingEntity.y = targetY;
        this.shiftEntityFootprint(this.draggingEntity, oldX, oldY, targetX, targetY, this.dragOrigWalk);
        this.dirty = true;
        this.host.onChanged();
        this.infoEl.textContent = `Moved ${this.draggingEntity.id} -> (${targetX}, ${targetY}) (click Save Live)`;
      }
    } else if (!this.dirty) {
      const grid = this.host.getGrid();
      const hit = this.hitTestEntity(worldPx, tile);
      this.infoEl.textContent = `(${tile.x}, ${tile.y}) ${grid.isWalkable(tile.x, tile.y) ? "WALK" : "BLOCK"}${hit ? ` • ${hit.id}` : ""}`;
    }
  }

  private paintGroundTile(gx: number, gy: number, code: string): void {
    const tm = this.host.getTileMap();
    const grid = this.host.getGrid();
    if (!tm || !grid.inBounds(gx, gy)) return;
    const data = tm.getData();
    const prevCode = getTileCode(data, gx, gy);
    const prevWalk = grid.walkable[grid.toIndex(gx, gy)];
    const def = TILE_BY_CODE[code];
    const nextWalk = def && !def.walkable ? 0 : this.isCoveredByOther(gx, gy, "") ? 0 : 1;
    if (prevCode === code && prevWalk === nextWalk) return;
    const key = `${gx},${gy}`;
    if (!this.paintBefore.has(key)) {
      this.paintBefore.set(key, { x: gx, y: gy, code: prevCode, walk: prevWalk });
    }
    setTileCode(data, gx, gy, code);
    tm.invalidateTile(gx, gy);
    grid.walkable[grid.toIndex(gx, gy)] = nextWalk;
    this.paintAfter.set(key, { x: gx, y: gy, code, walk: nextWalk });
    this.dirty = true;
    this.infoEl.textContent = `Painted ${def?.name ?? code} @ (${gx}, ${gy})`;
  }

  onPointerUp(): boolean {
    if (this.paintingGround) {
      this.paintingGround = false;
      if (this.paintBefore.size > 0) {
        this.journal.push(
          `Paint ${this.paintBefore.size} tile${this.paintBefore.size === 1 ? "" : "s"}`,
          { kind: "ground", tiles: Array.from(this.paintBefore.values()) },
          { kind: "ground", tiles: Array.from(this.paintAfter.values()) }
        );
        this.host.onChanged();
        this.scheduleAutoSave();
      }
      this.paintBefore.clear();
      this.paintAfter.clear();
      return true;
    }
    if (!this.draggingEntity) return false;
    if (
      this.dragStartPos &&
      (this.dragStartPos.x !== this.draggingEntity.x || this.dragStartPos.y !== this.draggingEntity.y)
    ) {
      const grid = this.host.getGrid();
      const beforeWalk = Array.from(this.dragOrigWalk.values());
      const afterWalk: WalkTileChange[] = beforeWalk.map((w) => ({
        x: w.x,
        y: w.y,
        val: grid.inBounds(w.x, w.y) ? grid.walkable[grid.toIndex(w.x, w.y)] : w.val,
      }));
      this.journal.push(
        `Move ${this.draggingEntity.id}`,
        { kind: "move", id: this.draggingEntity.id, x: this.dragStartPos.x, y: this.dragStartPos.y, walkTiles: beforeWalk },
        { kind: "move", id: this.draggingEntity.id, x: this.draggingEntity.x, y: this.draggingEntity.y, walkTiles: afterWalk }
      );
      this.scheduleAutoSave();
    }
    this.draggingEntity = null;
    this.dragStartPos = null;
    this.dragOrigWalk.clear();
    return true;
  }

  undo(): void {
    const entry = this.journal.undo();
    if (!entry) return;
    this.applyOp(entry.before);
    this.infoEl.textContent = `Undo: ${entry.label}`;
    this.scheduleAutoSave();
  }

  redo(): void {
    const entry = this.journal.redo();
    if (!entry) return;
    this.applyOp(entry.after);
    this.infoEl.textContent = `Redo: ${entry.label}`;
    this.scheduleAutoSave();
  }

  private scheduleAutoSave(): void {
    if (this.autoSaveTimer) clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = setTimeout(() => {
      this.autoSaveTimer = null;
      this.saveLive();
    }, 150);
  }

  /** Check whether any other entity's footprint currently covers tile (tx, ty) */
  private isCoveredByOther(tx: number, ty: number, ignoreId: string): boolean {
    for (const other of this.host.getEntities()) {
      if (other.id === ignoreId || !other.footprint) continue;
      for (let i = 0; i < other.footprint.length; i++) {
        if (other.x + other.footprint[i][0] === tx && other.y + other.footprint[i][1] === ty) {
          return true;
        }
      }
    }
    return false;
  }

  private setTileTracked(grid: TownGrid, tx: number, ty: number, val: number, origMap: Map<string, WalkTileChange>): void {
    if (!grid.inBounds(tx, ty)) return;
    const idx = grid.toIndex(tx, ty);
    const key = `${tx},${ty}`;
    if (!origMap.has(key)) {
      origMap.set(key, { x: tx, y: ty, val: grid.walkable[idx] });
    }
    grid.walkable[idx] = val;
  }

  private shiftEntityFootprint(
    ent: WorldEntityDef,
    _oldX: number,
    _oldY: number,
    newX: number,
    newY: number,
    origMap: Map<string, WalkTileChange>
  ): void {
    const fp = ent.footprint;
    if (!fp || fp.length === 0 || !this.dragStartPos) return;
    const grid = this.host.getGrid();

    // 1. Restore every previously touched tile back to its exact pre-drag value (no wall/curb erasure!)
    for (const orig of origMap.values()) {
      if (grid.inBounds(orig.x, orig.y)) {
        grid.walkable[grid.toIndex(orig.x, orig.y)] = orig.val;
      }
    }

    // 2. Unblock the entity's original starting footprint (only if terrain is walkable & uncovered)
    const tm = this.host.getTileMap();
    const td = tm?.getData();
    for (const [dx, dy] of fp) {
      const tx = this.dragStartPos.x + dx;
      const ty = this.dragStartPos.y + dy;
      const terrainWalkable = !td || (TILE_BY_CODE[getTileCode(td, tx, ty)]?.walkable ?? false);
      if (terrainWalkable && !this.isCoveredByOther(tx, ty, ent.id)) {
        this.setTileTracked(grid, tx, ty, 1, origMap);
      }
    }

    // 3. Block only the entity's current footprint at (newX, newY)
    for (const [dx, dy] of fp) {
      this.setTileTracked(grid, newX + dx, newY + dy, 0, origMap);
    }
  }

  private applyOp(op: EditorOp): void {
    const grid = this.host.getGrid();
    if (op.kind === "move") {
      const e = this.host.getEntities().find((x) => x.id === op.id);
      if (e) {
        e.x = op.x;
        e.y = op.y;
        this.host.onChanged();
      }
      for (const w of op.walkTiles) {
        if (grid.inBounds(w.x, w.y)) grid.walkable[grid.toIndex(w.x, w.y)] = w.val;
      }
    } else if (op.kind === "add") {
      const list = this.host.getEntities();
      if (!list.some((x) => x.id === op.entity.id)) {
        this.host.setEntities([...list, { ...op.entity }]);
      }
      for (const w of op.walkTiles) {
        if (grid.inBounds(w.x, w.y)) grid.walkable[grid.toIndex(w.x, w.y)] = w.val;
      }
      this.host.onChanged();
    } else if (op.kind === "remove") {
      this.host.setEntities(this.host.getEntities().filter((x) => x.id !== op.id));
      for (const w of op.walkTiles) {
        if (grid.inBounds(w.x, w.y)) grid.walkable[grid.toIndex(w.x, w.y)] = w.val;
      }
      this.host.onChanged();
    } else if (op.kind === "walk") {
      if (grid.inBounds(op.x, op.y)) grid.walkable[grid.toIndex(op.x, op.y)] = op.val;
    } else if (op.kind === "ground") {
      const tm = this.host.getTileMap();
      for (const t of op.tiles) {
        if (tm) {
          setTileCode(tm.getData(), t.x, t.y, t.code);
          tm.invalidateTile(t.x, t.y);
        }
        if (grid.inBounds(t.x, t.y)) grid.walkable[grid.toIndex(t.x, t.y)] = t.walk;
      }
      this.host.onChanged();
    }
    this.dirty = true;
  }

  private addProp(): void {
    const speaker = window.prompt("Sign / Prop title:", "Custom Sign");
    if (!speaker) return;
    const text = window.prompt("Dialogue text:", "Welcome to our custom town!");
    if (!text) return;
    const grid = this.host.getGrid();
    const pos = this.host.getPlayerTile();
    const targetY = grid.inBounds(pos.x, pos.y + 1) ? pos.y + 1 : pos.y;
    const id = `prop_${Date.now().toString(36)}`;
    const ent: WorldEntityDef = {
      id,
      kind: "prop",
      layer: 20,
      sprite: "objects/Signs_0.png",
      x: pos.x,
      y: targetY,
      pivotX: 26.92,
      pivotY: 43.92,
      footprint: [[0, 0]],
      interact: { speaker: speaker.trim(), text: text.trim() },
    };
    const origMap = new Map<string, WalkTileChange>();
    this.setTileTracked(grid, ent.x, ent.y, 0, origMap);
    const beforeWalk = Array.from(origMap.values());
    const afterWalk: WalkTileChange[] = [{ x: ent.x, y: ent.y, val: 0 }];

    const list = this.host.getEntities();
    this.host.setEntities([...list, ent]);
    this.journal.push(
      `Add ${id}`,
      { kind: "remove", id, walkTiles: beforeWalk },
      { kind: "add", entity: { ...ent }, walkTiles: afterWalk }
    );
    this.selectedEntityId = id;
    this.dirty = true;
    this.host.onChanged();
    this.infoEl.textContent = `Added ${id} — syncing live…`;
    this.scheduleAutoSave();
  }

  private deleteSelected(): void {
    if (!this.selectedEntityId) return;
    const list = this.host.getEntities();
    const target = list.find((e) => e.id === this.selectedEntityId);
    if (!target) return;
    if (target.locked || target.transitStation) {
      this.infoEl.textContent = `Cannot delete ${target.id} — anchored in place`;
      return;
    }
    const grid = this.host.getGrid();
    const td = this.host.getTileMap()?.getData();
    const origMap = new Map<string, WalkTileChange>();
    if (target.footprint) {
      for (const [dx, dy] of target.footprint) {
        const tx = target.x + dx;
        const ty = target.y + dy;
        const terrainWalkable = !td || (TILE_BY_CODE[getTileCode(td, tx, ty)]?.walkable ?? false);
        if (terrainWalkable && !this.isCoveredByOther(tx, ty, target.id)) {
          this.setTileTracked(grid, tx, ty, 1, origMap);
        }
      }
    }
    const beforeWalk = Array.from(origMap.values());
    const afterWalk = beforeWalk.map((w) => ({
      x: w.x,
      y: w.y,
      val: grid.inBounds(w.x, w.y) ? grid.walkable[grid.toIndex(w.x, w.y)] : w.val,
    }));

    this.host.setEntities(list.filter((e) => e.id !== this.selectedEntityId));
    this.journal.push(
      `Delete ${this.selectedEntityId}`,
      { kind: "add", entity: { ...target }, walkTiles: beforeWalk },
      { kind: "remove", id: target.id, walkTiles: afterWalk }
    );
    this.infoEl.textContent = `Deleted ${this.selectedEntityId} — click Save Live`;
    this.selectedEntityId = null;
    this.dirty = true;
    this.host.onChanged();
    this.scheduleAutoSave();
  }

  private async saveLive(): Promise<void> {
    if (this.saveInFlight) {
      this.saveQueued = true;
      return;
    }
    this.saveInFlight = true;
    const grid = this.host.getGrid();
    const walkable = this.host.getWalkableData();
    const maxY = grid.originY + grid.height - 1;
    const rows: string[] = [];
    for (let y = maxY; y >= grid.originY; y--) {
      let row = "";
      for (let x = grid.originX; x < grid.originX + grid.width; x++) {
        row += grid.isWalkable(x, y) ? "#" : ".";
      }
      rows.push(row);
    }
    walkable.walkableRows = rows;
    this.saveBtn.textContent = "Saving…";
    try {
      const r = await fetch(appUrl("api/content/save"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entities: this.host.getEntities(),
          walkable,
          tiles: this.host.getTileMap()?.getData(),
        }),
      });
      const res = r.ok ? await r.json().catch(() => ({ ok: false })) : { ok: false };
      if (r.ok && res.ok) this.dirty = false;
      buzz(r.ok && res.ok ? "success" : "error");
      this.saveBtn.textContent = r.ok && res.ok ? "Saved Live ✓" : "Save failed";
      setTimeout(() => (this.saveBtn.textContent = "Save Live"), 1500);
    } catch {
      buzz("error");
      this.saveBtn.textContent = "Save failed";
      setTimeout(() => (this.saveBtn.textContent = "Save Live"), 1500);
    } finally {
      this.saveInFlight = false;
      if (this.saveQueued) {
        this.saveQueued = false;
        void this.saveLive();
      }
    }
  }
}
