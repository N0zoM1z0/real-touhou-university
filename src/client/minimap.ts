/**
 * Interactive expandable minimap for Real Touhou University:
 *  - Compact corner mode (click to expand) & large centered interactive mode (click anywhere to walk)
 *  - Curated landmark icons (11 enterable halls / 13 interior zones, Scenic Spots, Yakumo Gap Express, Grand Campus Bus loop, 4 Aerial Cable Car lines)
 *  - Live route preview line, moving Campus Loop Buses & Aerial Cable Car cabins, target pin, characters, and hover landmark readout
 */
import { TownGrid, Vec2 } from "../shared/grid";
import { INTERIOR_DOORS } from "../shared/interior_doors";
import { TileMapData } from "../shared/tiles";
import { buzz } from "./haptics";
import { RemoteEntity } from "./net";
import { LocalPlayer } from "./player";
import { SortedPlacement } from "./renderer";
import { TownConfig, WorldEntityDef } from "./sprites";
import { BUS_ROUTE_POINTS, BUS_STOPS, type LiveBus } from "./bus";
import {
  CABLE_LINES,
  CABINS_PER_LINE,
  PHYSICAL_CABLE_TOWERS,
  sampleCableCabinAt,
} from "../shared/cable_schedule";

interface MapPoi {
  kind: "enter" | "transit" | "ride" | "scenic" | "cable";
  x: number;
  y: number;
  destX: number;
  destY: number;
  shortLabel: string;
  fullLabel: string;
  labelDy?: number;
}

const SHORT_INTERIOR_LABELS: Record<string, { label: string; dy?: number }> = {
  boundary_hall: { label: "Boundary Hall", dy: -8 },
  misty_lake_library: { label: "Mansion Library", dy: -8 },
  seven_day_lab: { label: "7-Day Lab", dy: -8 },
  kappa_workshop: { label: "Kappa Lab", dy: -8 },
  tengu_press: { label: "Bunbunmaru", dy: -8 },
  eientei_clinic: { label: "Eientei", dy: 11 },
  mystia_izakaya: { label: "Mystia's", dy: 11 },
  hieda_history_hall: { label: "Hieda Hall", dy: 11 },
  hakurei_shrine: { label: "Hakurei Shrine", dy: 11 },
  kourindou: { label: "Kourindou", dy: 11 },
  phantasm_hall: { label: "Phantasm Gate", dy: -8 },
  sdm_hall: { label: "Scarlet Mansion", dy: -8 },
};

export interface MinimapCallbacks {
  getGrid(): TownGrid;
  getTileData(): TileMapData | null;
  getBuildings(): SortedPlacement[];
  getObjects(): WorldEntityDef[];
  getConfig(): TownConfig;
  getEntities(): Map<number, RemoteEntity>;
  getPlayer(): LocalPlayer;
  getOutdoorPos?(): Vec2;
  getBuses?(): LiveBus[];
  getClockSec?(): number;
  getMyId(): number;
  isIndoors(): boolean;
  onWalkTo(dest: Vec2, label: string): boolean;
}

/** Flat washes, as if printed in five inks */
const WASH: Readonly<Record<string, string>> = {
  W: "#a9c3c9", S: "#b9c4ae", G: "#c3cfa4", F: "#c3cfa4", Y: "#cdc697", X: "#a3b79b", C: "#9db08a", N: "#e4e2d2",
  P: "#ddd0ab", D: "#e8dcbb", Q: "#efe2c4", K: "#e5d3ae", A: "#d9c49a", H: "#d9c49a", V: "#d9c49a", B: "#c9977b", R: "#b5563f",
};
const INK = "#2b2020";
const INK_SOFT = "#6b5a4c";
const HALL = "#4a3a30";
const MAP_FONT = '"Shippori Mincho", "Noto Serif CJK JP", Georgia, serif';

const DASH_EXPANDED = [4, 3];
const DASH_MINI = [2, 2];

function inkLabel(g: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color: string): void {
  g.font = `600 ${size}px ${MAP_FONT}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.lineWidth = 3;
  g.strokeStyle = "#f7efdc";
  g.strokeText(text, x, y);
  g.fillStyle = color;
  g.fillText(text, x, y);
}

export class MinimapController {
  private wrap = document.getElementById("minimap-wrap")!;
  private canvas = document.getElementById("minimap") as HTMLCanvasElement;
  private ctx = this.canvas.getContext("2d", { alpha: false })!;
  private titleEl = document.getElementById("minimap-title")!;
  private toggleSizeBtn = document.getElementById("minimap-size-btn")!;
  private closeBtn = document.getElementById("minimap-close-btn")!;
  private footerEl = document.getElementById("minimap-footer")!;
  private mapBtn = document.getElementById("map-btn");

  // Dual cached backgrounds so toggling expand/shrink never re-bakes 4,928 tiles
  private bgCompact: HTMLCanvasElement | null = null;
  private bgExpanded: HTMLCanvasElement | null = null;
  private dirtyCompact = true;
  private dirtyExpanded = true;
  private lastRenderAt = 0;
  private pois: MapPoi[] = [];

  isOpen = false;
  isExpanded = false;

  private hoverText = "";
  private destPin: { x: number; y: number; ok: boolean; until: number } | null = null;
  private shrinkTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private cb: MinimapCallbacks) {
    this.toggleSizeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.setExpanded(!this.isExpanded);
    });
    this.closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.close();
    });

    this.canvas.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!this.isExpanded) {
        this.setExpanded(true);
        buzz("light");
        return;
      }
      this.handleExpandedClick(e.clientX, e.clientY);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.isExpanded) return;
      const tile = this.clientToTile(e.clientX, e.clientY);
      const poi = this.findNearbyPoi(tile.x, tile.y, 3.2);
      if (poi) {
        this.hoverText = `Walk to ${poi.fullLabel}`;
      } else {
        this.hoverText = "Walk here";
      }
      this.footerEl.textContent = this.hoverText;
    });

    this.canvas.addEventListener("pointerleave", () => {
      if (this.isExpanded) {
        this.hoverText = "";
        this.resetFooter();
      }
    });
  }

  markDirty(): void {
    this.dirtyCompact = true;
    this.dirtyExpanded = true;
    this.lastRenderAt = 0;
  }

  toggleOpen(): void {
    if (this.isOpen) {
      this.close();
    } else {
      this.isOpen = true;
      this.isExpanded = false;
      this.lastRenderAt = 0;
      this.syncDom();
    }
  }

  setExpanded(expanded: boolean): void {
    if (this.shrinkTimer) {
      clearTimeout(this.shrinkTimer);
      this.shrinkTimer = null;
    }
    if (expanded) this.isOpen = true;
    this.isExpanded = expanded;
    this.lastRenderAt = 0;
    this.syncDom();
  }

  close(): void {
    if (this.shrinkTimer) {
      clearTimeout(this.shrinkTimer);
      this.shrinkTimer = null;
    }
    this.isOpen = false;
    this.isExpanded = false;
    this.syncDom();
  }

  private syncDom(): void {
    this.wrap.classList.toggle("open", this.isOpen);
    this.wrap.classList.toggle("expanded", this.isOpen && this.isExpanded);
    if (this.mapBtn) {
      this.mapBtn.setAttribute("aria-expanded", String(this.isOpen));
    }
    this.titleEl.textContent = this.isExpanded ? "Campus guide" : "Map";
    this.toggleSizeBtn.textContent = this.isExpanded ? "⤡" : "⤢";
    this.toggleSizeBtn.title = this.isExpanded ? "Shrink to corner minimap" : "Expand interactive map";
    this.resetFooter();
  }

  private resetFooter(): void {
    if (!this.isExpanded) {
      this.footerEl.textContent = "";
      return;
    }
    this.footerEl.textContent = this.cb.isIndoors()
      ? "Step outside first to walk across the campus"
      : "Choose a place to walk there";
  }

  private clientToTile(clientX: number, clientY: number): Vec2 {
    const grid = this.cb.getGrid();
    const rect = this.canvas.getBoundingClientRect();
    const u = Math.max(0, Math.min(0.9999, (clientX - rect.left) / Math.max(1, rect.width)));
    const v = Math.max(0, Math.min(0.9999, (clientY - rect.top) / Math.max(1, rect.height)));
    const tx = Math.floor(u * grid.width) + grid.originX;
    const ty = grid.originY + grid.height - 1 - Math.floor(v * grid.height);
    return { x: tx, y: ty };
  }

  private findNearbyPoi(tx: number, ty: number, maxDist: number): MapPoi | null {
    let best: MapPoi | null = null;
    let bestD = maxDist;
    for (const p of this.pois) {
      const d = Math.hypot(p.x - tx, p.y - ty);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  }

  private handleExpandedClick(clientX: number, clientY: number): void {
    if (this.cb.isIndoors()) {
      buzz("warning");
      this.footerEl.textContent = "Step outside first to walk across the campus";
      return;
    }
    const grid = this.cb.getGrid();
    const clicked = this.clientToTile(clientX, clientY);
    const poi = this.findNearbyPoi(clicked.x, clicked.y, 3.0);

    let dest: Vec2 | null = null;
    let label = `(${clicked.x}, ${clicked.y})`;
    if (poi) {
      dest = grid.findNearestWalkable(poi.destX, poi.destY, 5, this.cb.getMyId());
      label = poi.fullLabel;
    } else {
      dest = grid.findNearestWalkable(clicked.x, clicked.y, 8, this.cb.getMyId());
    }

    if (!dest) {
      this.destPin = { x: clicked.x, y: clicked.y, ok: false, until: performance.now() + 700 };
      buzz("error");
      this.footerEl.textContent = "No walkable route near that spot — try closer to a road or bridge!";
      return;
    }

    const ok = this.cb.onWalkTo(dest, label);
    this.destPin = { x: dest.x, y: dest.y, ok, until: performance.now() + 1800 };
    this.lastRenderAt = 0;
    if (ok) {
      buzz("selection");
      this.footerEl.textContent = `Walking to ${label}…`;
      if (this.shrinkTimer) clearTimeout(this.shrinkTimer);
      this.shrinkTimer = setTimeout(() => {
        if (this.isOpen && this.isExpanded) this.setExpanded(false);
      }, 260);
    } else {
      buzz("error");
      this.footerEl.textContent = "Couldn't find a walking route there.";
    }
  }

  private rebuildPois(): void {
    const pois: MapPoi[] = [];
    const buildings = this.cb.getBuildings();
    const objects = this.cb.getObjects();
    const cfg = this.cb.getConfig();

    // 1. All 10 enterable buildings (gold icons; upstairs zones have no outdoor door)
    for (const def of INTERIOR_DOORS) {
      const b = buildings.find((e) => e.id === def.buildingId);
      const moved = Boolean(b && Math.hypot(b.x - def.returnDoor.x, b.y - def.returnDoor.y) > 4);
      const short = SHORT_INTERIOR_LABELS[def.id];
      pois.push({
        kind: "enter",
        x: b ? b.x : def.returnDoor.x,
        y: b ? b.y : def.returnDoor.y + 1,
        destX: moved ? b!.x : def.returnDoor.x,
        destY: moved ? b!.y - 1 : def.returnDoor.y,
        shortLabel: short?.label ?? def.doorLabel,
        fullLabel: def.title,
        labelDy: short?.dy ?? -8,
      });
    }

    // 2. Yakumo Gap Express stations (purple G circles)
    for (const stop of cfg.transitStops ?? []) {
      pois.push({
        kind: "transit",
        x: stop.x,
        y: stop.y,
        destX: stop.x,
        destY: stop.y,
        shortLabel: "G",
        fullLabel: `Gap Express · ${stop.name}`,
      });
    }

    // 3. Broom & Scooter ride docks (cyan icons)
    for (const obj of objects) {
      if (obj.interactPreset === "bluebike" || obj.sprite?.includes("bluebike") || obj.sprite?.includes("marisa_broom_rack")) {
        pois.push({
          kind: "ride",
          x: obj.x,
          y: obj.y,
          destX: obj.x,
          destY: obj.y - 1,
          shortLabel: "Ride",
          fullLabel: "Broom & Scooter Dock",
        });
      }
    }
    // 4. Curated Scenic Campus Landmarks (Batch 1 new district highlights!)
    const SCENIC_PINS: Array<{ id: string; shortLabel: string; fullLabel: string; destDx: number; destDy: number; labelDy: number }> = [
      { id: "bldg_hakurei_onsen", shortLabel: "Onsen", fullLabel: "Hakurei Rear Hot Spring", destDx: 0, destDy: -2, labelDy: 10 },
      { id: "bldg_sunflower_arbor", shortLabel: "Sunflowers", fullLabel: "Yuuka's Garden of the Sun", destDx: 0, destDy: -2, labelDy: -8 },
      { id: "bldg_festival_yagura", shortLabel: "Yagura", fullLabel: "Human Village Festival Yagura", destDx: 0, destDy: 3, labelDy: 10 },
      { id: "bldg_palanquin_anchor", shortLabel: "Anchor", fullLabel: "Palanquin Ship Golden Anchor", destDx: 0, destDy: -2, labelDy: 10 },
    ];
    for (const sp of SCENIC_PINS) {
      const b = buildings.find((e) => e.id === sp.id);
      if (!b) continue;
      pois.push({
        kind: "scenic",
        x: b.x,
        y: b.y,
        destX: b.x + sp.destDx,
        destY: b.y + sp.destDy,
        shortLabel: sp.shortLabel,
        fullLabel: sp.fullLabel,
        labelDy: sp.labelDy,
      });
    }
    const fishingDeck = objects.find((o) => o.sprite?.includes("fishing_deck"));
    if (fishingDeck) {
      pois.push({
        kind: "scenic",
        x: fishingDeck.x,
        y: fishingDeck.y,
        destX: fishingDeck.x,
        destY: fishingDeck.y + 1,
        shortLabel: "Angling Pier",
        fullLabel: "Misty Lake Angling Pier & Floating Torii",
        labelDy: -8,
      });
    }
    const bonfire = objects.find((o) => o.sprite?.includes("autumn_bonfire"));
    if (bonfire) {
      pois.push({
        kind: "scenic",
        x: bonfire.x,
        y: bonfire.y,
        destX: bonfire.x,
        destY: bonfire.y - 1,
        shortLabel: "Bonfire",
        fullLabel: "Aki Sisters' Autumn Bonfire",
        labelDy: 10,
      });
    }
    const vending = objects.find((o) => o.sprite?.includes("outside_vending"));
    if (vending) {
      pois.push({
        kind: "scenic",
        x: vending.x,
        y: vending.y,
        destX: vending.x + 1,
        destY: vending.y,
        shortLabel: "Vending",
        fullLabel: "Outside-World Vending Machine",
        labelDy: -8,
      });
    }

    // 5. Kappa Aerial Cable Car Towers (hoverable & click-to-walk across all 4 lines!)
    for (const tw of PHYSICAL_CABLE_TOWERS) {
      pois.push({
        kind: "cable",
        x: tw.x,
        y: tw.y,
        destX: tw.dropX,
        destY: tw.dropY,
        shortLabel: tw.shortName,
        fullLabel: `Cable Car · ${tw.name}`,
      });
    }

    this.pois = pois;
  }

  private rebuildBackground(scale: number): HTMLCanvasElement {
    const grid = this.cb.getGrid();
    const mw = grid.width * scale;
    const mh = grid.height * scale;
    const isExp = this.isExpanded;
    let bg = isExp ? this.bgExpanded : this.bgCompact;
    if (!bg) {
      bg = document.createElement("canvas");
      if (isExp) this.bgExpanded = bg;
      else this.bgCompact = bg;
    }
    bg.width = mw;
    bg.height = mh;

    this.rebuildPois();
    const bctx = bg.getContext("2d", { alpha: false })!;
    bctx.fillStyle = "#e4e2d2";
    bctx.fillRect(0, 0, mw, mh);

    const td = this.cb.getTileData();
    if (td) {
      for (let py = 0; py < td.height; py++) {
        const row = td.rows[td.height - 1 - py];
        if (!row) continue;
        for (let lx = 0; lx < td.width; lx++) {
          bctx.fillStyle = WASH[row[lx] ?? "N"] ?? "#efe2c4";
          bctx.fillRect(lx * scale, py * scale, scale, scale);
        }
      }
    }
    const X = (x: number) => (x - grid.originX + 0.5) * scale;
    const Y = (y: number) => (grid.height - 1 - (y - grid.originY) + 0.5) * scale;

    const halls = new Set(INTERIOR_DOORS.map((d) => d.buildingId));
    for (const b of this.cb.getBuildings()) {
      bctx.fillStyle = halls.has(b.id) ? HALL : "rgba(107, 90, 76, 0.45)";
      for (const [fx, fy] of b.footprint ?? [[0, 0]]) bctx.fillRect(X(b.x + fx) - scale / 2, Y(b.y + fy) - scale / 2, scale, scale);
    }

    // Transport stays in quiet ink; red is only ever you
    bctx.strokeStyle = INK_SOFT;
    bctx.lineWidth = isExp ? 1.6 : 0.8;
    bctx.setLineDash(isExp ? [2, 4] : [1, 2]);
    bctx.beginPath();
    for (let i = 0; i <= BUS_ROUTE_POINTS.length; i++) {
      const [rx, ry] = BUS_ROUTE_POINTS[i % BUS_ROUTE_POINTS.length]!;
      if (i === 0) bctx.moveTo(X(rx), Y(ry));
      else bctx.lineTo(X(rx), Y(ry));
    }
    bctx.stroke();
    bctx.setLineDash([]);
    if (isExp) {
      bctx.strokeStyle = "rgba(93, 127, 150, 0.75)";
      bctx.lineWidth = 1.3;
      for (const line of CABLE_LINES) {
        bctx.beginPath();
        line.stations.forEach((st, i) => (i === 0 ? bctx.moveTo(X(st.x), Y(st.y)) : bctx.lineTo(X(st.x), Y(st.y))));
        bctx.stroke();
      }
      bctx.fillStyle = "#5d7f96";
      for (const tw of PHYSICAL_CABLE_TOWERS) bctx.fillRect(X(tw.x) - 2.5, Y(tw.y) - 2.5, 5, 5);
      bctx.strokeStyle = INK_SOFT;
      bctx.fillStyle = "#f7efdc";
      bctx.lineWidth = 1.5;
      for (const s of BUS_STOPS) {
        bctx.beginPath();
        bctx.arc(X(s.x), Y(s.y), 3.2, 0, Math.PI * 2);
        bctx.fill();
        bctx.stroke();
      }
    }

    for (const poi of this.pois) {
      const cx = X(poi.x), cy = Y(poi.y);
      if (poi.kind === "transit") {
        bctx.fillStyle = "#6b3f8c";
        bctx.beginPath();
        bctx.arc(cx, cy, isExp ? 3.6 : 1.6, 0, Math.PI * 2);
        bctx.fill();
      } else if (poi.kind === "scenic" && isExp) {
        bctx.fillStyle = "#b98a3a";
        bctx.beginPath();
        bctx.moveTo(cx, cy - 4);
        bctx.lineTo(cx + 4, cy);
        bctx.lineTo(cx, cy + 4);
        bctx.lineTo(cx - 4, cy);
        bctx.closePath();
        bctx.fill();
      }
    }
    if (isExp) {
      // The sheet is drawn at 9 px a tile and shrunk to fit, so small screens get fewer, larger words
      const small = window.innerWidth < 640;
      if (!small) for (const poi of this.pois) if (poi.kind === "scenic") inkLabel(bctx, poi.shortLabel, X(poi.x), Y(poi.y) + (poi.labelDy ?? -8) * 1.35, 12, INK_SOFT);
      for (const poi of this.pois) if (poi.kind === "enter") inkLabel(bctx, poi.shortLabel, X(poi.x), Y(poi.y) + (poi.labelDy ?? -8) * (small ? 2.4 : 1.7), small ? 23 : 14, INK);
    }

    if (isExp) this.dirtyExpanded = false;
    else this.dirtyCompact = false;
    return bg;
  }

  render(now: number): void {
    if (!this.isOpen) return;
    // Throttle minimap repaints to ~15 Hz (aligned with server tick; instant repaint on open/expand/click)
    if (now - this.lastRenderAt < 66) return;
    this.lastRenderAt = now;

    const grid = this.cb.getGrid();
    const scale = this.isExpanded ? 9 : 2;
    const mw = grid.width * scale;
    const mh = grid.height * scale;
    let bg = this.isExpanded ? this.bgExpanded : this.bgCompact;
    const needBake = this.isExpanded ? this.dirtyExpanded : this.dirtyCompact;
    if (!bg || needBake || bg.width !== mw || bg.height !== mh) {
      bg = this.rebuildBackground(scale);
    }
    if (this.canvas.width !== mw || this.canvas.height !== mh) {
      this.canvas.width = mw;
      this.canvas.height = mh;
    }

    const ctx = this.ctx;
    ctx.drawImage(bg, 0, 0);

    const player = this.cb.getPlayer();

    // Active walking path line (outdoors only, remaining waypoints)
    if (!this.cb.isIndoors() && player.pathIdx < player.path.length) {
      ctx.save();
      ctx.strokeStyle = "#c81e3a";
      ctx.lineWidth = scale >= 4 ? 2 : 1.2;
      ctx.setLineDash(scale >= 4 ? DASH_EXPANDED : DASH_MINI);
      ctx.beginPath();
      const sx = (player.x - grid.originX + 0.5) * scale;
      const sy = (grid.height - 1 - (player.y - grid.originY) + 0.5) * scale;
      ctx.moveTo(sx, sy);
      for (let i = player.pathIdx; i < player.path.length; i++) {
        const pt = player.path[i];
        const px = (pt.x - grid.originX + 0.5) * scale;
        const py = (grid.height - 1 - (pt.y - grid.originY) + 0.5) * scale;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      const end = player.path[player.path.length - 1];
      const ex = (end.x - grid.originX + 0.5) * scale;
      const ey = (grid.height - 1 - (end.y - grid.originY) + 0.5) * scale;
      ctx.fillStyle = "#c81e3a";
      ctx.beginPath();
      ctx.arc(ex, ey, scale >= 4 ? 3.5 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brief click destination ripple pin
    if (this.destPin && now < this.destPin.until) {
      const px = (this.destPin.x - grid.originX + 0.5) * scale;
      const py = (grid.height - 1 - (this.destPin.y - grid.originY) + 0.5) * scale;
      const rem = (this.destPin.until - now) / 1800;
      ctx.strokeStyle = this.destPin.ok ? "#c81e3a" : "#6b5a4c";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(px, py, (scale >= 4 ? 5 : 2.5) + (1 - rem) * 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    // NPCs (subtle) and Remote Humans (bright sky blue) — outdoor world coordinates only.
    // Batched: NPC squares share one fillStyle; all human dots go into ONE path with a single fill/stroke
    // (per-dot beginPath/fill was O(N) canvas state flushes at 15 Hz in crowded channels).
    if (!this.cb.isIndoors()) {
      const entities = this.cb.getEntities();
      const npcS = scale >= 4 ? 2.4 : 1.5;
      const humanR = scale >= 4 ? 3.8 : 2;
      ctx.fillStyle = "rgba(43, 32, 32, 0.5)";
      let humans = 0;
      for (const r of entities.values()) {
        if (!r.isNpc) {
          humans++;
          continue;
        }
        // Skip NPCs currently riding buses/cable cars (already represented by live vehicle markers!)
        if (r.sitting) continue;
        const cx = (r.x - grid.originX + 0.5) * scale;
        const cy = (grid.height - 1 - (r.y - grid.originY) + 0.5) * scale;
        ctx.fillRect(cx - npcS / 2, cy - npcS / 2, npcS, npcS);
      }
      if (humans > 0) {
        ctx.beginPath();
        for (const r of entities.values()) {
          if (r.isNpc) continue;
          const cx = (r.x - grid.originX + 0.5) * scale;
          const cy = (grid.height - 1 - (r.y - grid.originY) + 0.5) * scale;
          ctx.moveTo(cx + humanR, cy);
          ctx.arc(cx, cy, humanR, 0, Math.PI * 2);
        }
        ctx.fillStyle = "#2f5d7c";
        ctx.fill();
        if (scale >= 4) {
          ctx.strokeStyle = "#f7efdc";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Live moving Campus Loop Buses on the minimap!
      const buses = this.cb.getBuses?.();
      if (buses) {
        const br = scale >= 4 ? 4.8 : 2.2;
        for (const b of buses) {
          const bx = (b.x - grid.originX + 0.5) * scale;
          const by = (grid.height - 1 - (b.y - grid.originY) + 0.5) * scale;
          ctx.fillStyle = INK_SOFT;
          ctx.strokeStyle = "#f7efdc";
          ctx.lineWidth = scale >= 4 ? 1.6 : 0.9;
          ctx.beginPath();
          ctx.rect(bx - br, by - br * 0.75, br * 2, br * 1.5);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Live moving Aerial Kappa Steam Gondolas across all 4 lines!
      const clockSec = this.cb.getClockSec ? this.cb.getClockSec() : now * 0.001;
      const cr = scale >= 4 ? 3.1 : 1.5;
      for (const line of CABLE_LINES) {
        for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
          const pose = sampleCableCabinAt(clockSec, line.index, ci);
          const gx = (pose.x - grid.originX + 0.5) * scale;
          const gy = (grid.height - 1 - (pose.y - grid.originY) + 0.5) * scale;
          ctx.fillStyle = "#5d7f96";
          ctx.strokeStyle = "#f7efdc";
          ctx.lineWidth = scale >= 4 ? 1.1 : 0.6;
          ctx.beginPath();
          ctx.arc(gx, gy, cr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    // Local player dot (pulsing gold with crisp white outline; uses outdoor entrance position when indoors)
    const pinPos = this.cb.getOutdoorPos ? this.cb.getOutdoorPos() : player;
    const plx = (pinPos.x - grid.originX + 0.5) * scale;
    const ppy = (grid.height - 1 - (pinPos.y - grid.originY) + 0.5) * scale;
    const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
    ctx.strokeStyle = `rgba(200, 30, 58, ${(0.25 + pulse * 0.5).toFixed(2)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(plx, ppy, (scale >= 4 ? 6.5 : 3.2) + pulse * 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#c81e3a";
    ctx.beginPath();
    ctx.arc(plx, ppy, scale >= 4 ? 4.2 : 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
}
