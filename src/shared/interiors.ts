/**
 * Shared enterable building interior definitions (used identically by client, Bun server,
 * and Cloudflare Worker Durable Object).
 *
 * Room data lives in `public/content/world/interiors.json` (bundled into every runtime via a static
 * JSON import; the Bun server and the client hot-swap it with `registerInteriors`), so rooms can be
 * edited, image-backed (`backdrop` / `foreground`), and hot-reloaded without touching TS.
 *
 * Coordinates: origin (0,0) at the south-west tile, x grows east, y grows north;
 * `layout[0]` is the northern-most row (y = height - 1).
 *
 * Layout tile legend:
 *   '#' = wall (blocked)            ' ' = void outside the building (blocked)
 *   'T' = table / desk / counter    'B' = bookshelf / rack / cabinet    'C' = chair / sofa / pew   (blocked)
 *   'X' = blocked floor under a large art-pack object (e.g. a dome); drawn as regular floor
 *   'D' = exit doormat (walkable — stepping on it exits back to the outdoor door you came in by)
 *   'R' = accent rug / carpet (walkable)
 *   any other character = walkable floor; art packs may read it as a floor material code
 * Props (`props`) are Y-sorted sprites: interior-atlas PNGs (legacy themed rooms) or art-pack keys
 * (zones with `art`), with optional blocking footprints, seats and plaques.
 */
import interiorsData from "../../public/content/world/interiors.json";
import { Vec2, WorldData } from "./grid";

export type InteriorTheme =
  | "rotunda"
  | "stata"
  | "radar"
  | "lab"
  | "medialab"
  | "library"
  | "amphitheater"
  | "bookshop"
  | "pub"
  | "cafe";

export type StationKind =
  | "whiteboard"
  | "guestbook"
  | "tetris"
  | "coffee"
  | "banana"
  | "ai_train"
  | "hbs_quiz"
  | "jukebox"
  | "plaque"
  | "appraisal"
  | "clinic"
  | "incidents"
  | "phantasm"
  | "tewi"
  | "tty";

export interface InteriorStation {
  id: string;
  x: number;
  y: number;
  kind: StationKind;
  label: string;
  icon: string;
  accent: string;
  facts?: string[];
}

export interface RoomNote {
  author: string;
  text: string;
}

export interface RoomActivityState {
  notes: RoomNote[];
  highScore: number;
  highScoreBy: string;
  counter: number;
  counterLabel: string;
}

/** A seat slot on a prop (sub-tile position; `Math.round` of it must lie on the prop's footprint). */
export interface InteriorSeat {
  x: number;
  y: number;
  /** Facing direction while seated (Dir: 0 down, 1 left, 2 right, 3 up). */
  dir: number;
}

/**
 * Sprite placed in an interior, Y-sorted with characters. In legacy themed rooms `sprite` is an
 * interior-atlas path (e.g. "interiors/mahogany_bookshelf.png") drawn around (x, y) with the pivot
 * fields; in art-pack zones (`InteriorDef.art`) it is a pack sprite key drawn on its footprint.
 */
export interface InteriorProp {
  id: string;
  sprite: string;
  /** Atlas props: tile position of the pivot (may be fractional). Art-pack props: south-west tile of the footprint. */
  x: number;
  y: number;
  /** Atlas props: pivot inside the image in px (default: horizontal center, 14 px below the tile center). */
  pivotX?: number;
  pivotY?: number;
  /** Atlas props: draw layer for equal sort depth (default 16). */
  layer?: number;
  flipX?: boolean;
  /** Footprint size in tiles (default 1 x 1), extending east (w) and north (h) from the anchor. */
  w?: number;
  h?: number;
  /** Whether the footprint blocks movement (default false; walls and furniture in `layout` always block). */
  blocks?: boolean;
  /** Inspectable plaque (same shape as outdoor entities' `interact`). */
  interact?: { speaker: string; facts: string[] };
  seats?: InteriorSeat[];
  /** Short sign text painted by the art pack (room numbers, banners). */
  label?: string;
}

/** @deprecated name kept for existing imports; same shape as `InteriorProp`. */
export type InteriorPropDef = InteriorProp;

/** Ornate pixel-art floor rug (interior-atlas sprite) drawn under characters and props. */
export interface InteriorRugDef {
  sprite: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
}

/** Walkable trigger tiles that move the player to another interior zone or back outside. */
export interface InteriorPortal {
  id: string;
  tiles: Vec2[];
  /** Destination interior id, or "outside" for an outdoor exit. */
  to: string;
  toX: number;
  toY: number;
  dir: number;
  label: string;
  /** Nobody walks into it by accident: it has to be asked for. */
  shut?: boolean;
}

/** Extra outdoor entrance leading into this interior (besides the main `buildingId` door). */
export interface InteriorDoor {
  id: string;
  /** Outdoor tile in front of the entrance. */
  x: number;
  y: number;
  spawnX: number;
  spawnY: number;
  dir: number;
  label: string;
}

/** Server-authoritative indoor NPC. */
export interface InteriorNpcDef {
  id: string;
  name: string;
  /** Character sheet; must be one of `config.playableSkins` sprites. */
  sprite: string;
  dialogue: string;
  x: number;
  y: number;
  dir: number;
  /** Optional patrol loop (walkable tiles), walked slowly in order. */
  patrol?: Vec2[];
  /** Ambient lines said to nearby players now and then. */
  lines?: string[];
}

export interface InteriorDef {
  id: string;
  buildingId: string;
  title: string;
  subtitle: string;
  doorLabel: string;
  /** Palette for the legacy procedural renderer (also used as a fallback while an art pack loads). */
  theme: InteriorTheme;
  /** Optional relative path under `content/` for a pre-rendered pixel-art room backdrop. */
  backdrop?: string;
  /** Optional relative path under `content/` for an overhead foreground layer drawn above characters. */
  foreground?: string;
  /** Ornate pixel-art floor rugs drawn under characters and Y-sorted props (legacy themed rooms). */
  rugs?: InteriorRugDef[];
  /** Lazily loaded client art pack (e.g. "eientei"); absent = legacy themed renderer. */
  art?: string;
  /** Ambient sound preset for the client (e.g. "hall", "library", "roof"). */
  ambient?: string;
  width: number;
  height: number;
  spawn: Vec2;
  exitTiles: Vec2[];
  returnDoor: Vec2;
  layout: string[]; // length = height; layout[0] = top (north, y = height-1)
  stations: InteriorStation[];
  initialActivity: RoomActivityState;
  props?: InteriorProp[];
  portals?: InteriorPortal[];
  doors?: InteriorDoor[];
  npcs?: InteriorNpcDef[];
}

/** Live registry (mutated in place by `registerInteriors` so existing imports stay valid). */
export const INTERIORS: InteriorDef[] = [];
const BY_ID = new Map<string, InteriorDef>();
const BY_BUILDING = new Map<string, InteriorDef>();
const DOORS = new Map<string, { def: InteriorDef; door: InteriorDoor }>();
let registryVersion = 0;

/** Replace the interior registry (startup, content hot-reload, client live patch). */
export function registerInteriors(defs: InteriorDef[]): void {
  INTERIORS.length = 0;
  BY_ID.clear();
  BY_BUILDING.clear();
  DOORS.clear();
  for (const def of defs) {
    INTERIORS.push(def);
    BY_ID.set(def.id, def);
    if (def.buildingId && !BY_BUILDING.has(def.buildingId)) BY_BUILDING.set(def.buildingId, def);
    for (const door of def.doors ?? []) DOORS.set(door.id, { def, door });
  }
  registryVersion++;
}

/** The building has gone for a walk, and its door with it. */
export function moveDoor(buildingId: string, at: Vec2): void {
  const def = BY_BUILDING.get(buildingId);
  if (!def || (def.returnDoor.x === at.x && def.returnDoor.y === at.y)) return;
  def.returnDoor = { x: at.x, y: at.y };
  registryVersion++;
}

/** Incremented on every `registerInteriors` call (cache invalidation for derived data). */
export function interiorsVersion(): number {
  return registryVersion;
}

registerInteriors(interiorsData as unknown as InteriorDef[]);

export function getInteriorById(id: string): InteriorDef | undefined {
  return BY_ID.get(id);
}

export function getInteriorForBuilding(buildingId: string): InteriorDef | undefined {
  return BY_BUILDING.get(buildingId);
}

/** Extra outdoor entrance by id (see `InteriorDef.doors`). */
export function getInteriorDoor(doorId: string): { def: InteriorDef; door: InteriorDoor } | undefined {
  return DOORS.get(doorId);
}

/** All extra outdoor entrances across interiors. */
export function allInteriorDoors(): Array<{ def: InteriorDef; door: InteriorDoor }> {
  return Array.from(DOORS.values());
}

export function isInteriorExitTile(def: InteriorDef, x: number, y: number): boolean {
  const rx = Math.round(x);
  const ry = Math.round(y);
  for (let i = 0; i < def.exitTiles.length; i++) {
    if (def.exitTiles[i].x === rx && def.exitTiles[i].y === ry) return true;
  }
  return false;
}

/** Portal whose trigger tiles include the (rounded) position, if any. */
export function interiorPortalAt(def: InteriorDef, x: number, y: number): InteriorPortal | undefined {
  const portals = def.portals;
  if (!portals) return undefined;
  const rx = Math.round(x);
  const ry = Math.round(y);
  for (const p of portals) {
    if (p.shut) continue;
    for (const t of p.tiles) if (t.x === rx && t.y === ry) return p;
  }
  return undefined;
}

export function getInteriorPortal(def: InteriorDef, portalId: string): InteriorPortal | undefined {
  return def.portals?.find((p) => p.id === portalId);
}

const BLOCKED_LAYOUT = new Set(["#", " ", "T", "B", "C", "X"]);

/** Whether a layout character is walkable floor (before props are applied). */
export function isWalkableLayoutChar(ch: string | undefined): boolean {
  return ch !== undefined && !BLOCKED_LAYOUT.has(ch);
}

/** Visit every tile of a prop's footprint. */
export function forEachPropTile(prop: InteriorProp, fn: (x: number, y: number) => void): void {
  const w = Math.max(1, prop.w ?? 1);
  const h = Math.max(1, prop.h ?? 1);
  for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) fn(prop.x + dx, prop.y + dy);
}

/** Convert an InteriorDef's ASCII layout (+ blocking prop footprints) into WorldData for TownGrid. */
export function buildInteriorWorldData(def: InteriorDef): WorldData {
  const rows = def.layout.map((row) => {
    const out: string[] = [];
    for (let i = 0; i < def.width; i++) out.push(isWalkableLayoutChar(row[i]) ? "#" : ".");
    return out;
  });
  for (const prop of def.props ?? []) {
    if (prop.blocks !== true) continue;
    forEachPropTile(prop, (x, y) => {
      const row = def.height - 1 - y;
      if (row >= 0 && row < def.height && x >= 0 && x < def.width) rows[row][x] = ".";
    });
  }
  return {
    name: def.title,
    tileSize: 32,
    origin: { x: 0, y: 0 },
    width: def.width,
    height: def.height,
    spawn: { ...def.spawn },
    props: [],
    fixedNpcs: [],
    walkableRows: rows.map((r) => r.join("")),
  };
}

/** Seat tiles (rounded seat positions) of an interior's props. */
export function interiorSeatTiles(def: InteriorDef): Vec2[] {
  const out: Vec2[] = [];
  for (const prop of def.props ?? []) {
    for (const seat of prop.seats ?? []) out.push({ x: Math.round(seat.x), y: Math.round(seat.y) });
  }
  return out;
}

export function cloneActivityState(src: RoomActivityState): RoomActivityState {
  return {
    notes: src.notes.map((n) => ({ ...n })),
    highScore: src.highScore,
    highScoreBy: src.highScoreBy,
    counter: src.counter,
    counterLabel: src.counterLabel,
  };
}
