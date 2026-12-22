import type { ToyBox } from "./toys";
import type { TownGrid, Vec2 } from "../shared/grid";
import type { InteriorDef } from "../shared/interiors";
import type { VehicleKind } from "../shared/protocol";
import type { CampusBusSystem } from "./bus";
import type { AmbientCrittersController } from "./critters";
import type { EasterEggController } from "./easter_eggs";
import type { RemoteEntity } from "./net";
import type { PassportController } from "./passport";
import type { LocalPlayer } from "./player";
import type { SortedPlacement } from "./renderer";
import type { SpellFireworksController } from "./spell_fx";
import type { SkinDef, SpriteBank } from "./sprites";
import type { TileMapRenderer } from "./tilemap";
import type { TransportController } from "./transport";
import type { WeatherController } from "./weather";

export type ViewMode = "2d" | "3d";

export type Camera3DPreset = "diorama" | "scenic" | "overview";

export interface RenderFrameOpts {
  now: number;
  dt: number;
  simMs: number;
  rttMs: number;
  jitterMs?: number;
  slowLine?: string;
  grid: TownGrid;
  groundImg: HTMLImageElement;
  tilemap: TileMapRenderer | null;
  interior: InteriorDef | null;
  sprites: SpriteBank;
  skins: SkinDef[];
  worldVersion: number;
  /** Goes up when a prop leaves its place, or comes back. */
  awayVersion?: number;
  buildingList: SortedPlacement[];
  objectList: SortedPlacement[];
  entities: Map<number, RemoteEntity>;
  local: LocalPlayer;
  renderX: number;
  renderY: number;
  myName: string;
  mySkinIdx: number;
  myVehicle: VehicleKind;
  myTyping: boolean;
  mySitting: boolean;
  dialogueOpen: boolean;
  editMode: boolean;
  hoverTile: Vec2 | null;
  selectedEntityId: string | null;
  transport?: TransportController | null;
  busSystem?: CampusBusSystem | null;
  easterEggs?: EasterEggController | null;
  weather?: WeatherController | null;
  spellFx?: SpellFireworksController | null;
  passport?: PassportController | null;
  critters?: AmbientCrittersController | null;
  toys?: ToyBox | null;
  /** Opacity of the character nobody notices (see `unnoticed.ts`). */
  unnoticedAlpha?: number;
}

export interface Renderer3DHandle {
  render(opts: RenderFrameOpts): void;
  resize(): void;
  setActive(active: boolean): void;
  snapCamera(px: number, py: number, grid?: TownGrid): void;
  viewTiles(tileSize?: number): { w: number; h: number };
  screenToWorldPx(clientX: number, clientY: number, grid?: TownGrid): Vec2;
  screenToTile(clientX: number, clientY: number, grid: TownGrid): Vec2;
  projectTileToClient(tileX: number, tileY: number, elevTiles?: number): { x: number; y: number; visible: boolean } | null;
  getCameraYawRad(): number;
  getPreset(): Camera3DPreset;
  cyclePreset(): Camera3DPreset;
  rotateYaw(deltaRad: number): void;
  tiltPitch(deltaRad: number): void;
  zoomBy(delta: number): void;
  resetCamera(): void;
  stepDownQuality(): boolean;
  triggerFade(): void;
  holdFade(): void;
  releaseFade(): void;
  captureFrameToCanvas?(targetCtx: CanvasRenderingContext2D, sx: number, sy: number, sw: number, sh: number, dx: number, dy: number, dw: number, dh: number): boolean;
  dispose(): void;
}
