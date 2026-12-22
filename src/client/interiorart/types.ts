import type { InteriorDef } from "../../shared/interiors";

/** World-pixel rectangle currently on screen (interior coordinates: x right, y down, 32 px per tile). */
export interface ViewRect {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/** A Y-sorted sprite: drawn at (x, y) top-left, sorted against characters by `baseY` (footprint bottom edge). */
export interface ArtObject {
  img: HTMLCanvasElement;
  x: number;
  y: number;
  w: number;
  h: number;
  baseY: number;
  /** Goes pale while it would hide our own player. */
  sheer?: boolean;
}

/** A fully baked interior zone: one static background + sorted objects + animated layers. */
export interface BakedZone {
  /** Floor, walls, wall decorations and floor decals for the whole zone (width*32 x height*32). */
  background: HTMLCanvasElement;
  objects: ArtObject[];
  /** Color shown outside the zone (and behind transparent void tiles). */
  bgColor: string;
  /** Animated details drawn after the background, before objects and characters. */
  drawUnder?(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void;
  /** Light and atmosphere drawn over objects and characters (god rays, dust, station sparkles). */
  drawOver?(ctx: CanvasRenderingContext2D, now: number, view: ViewRect): void;
}

export interface ArtPack {
  bake(def: InteriorDef): BakedZone;
}
