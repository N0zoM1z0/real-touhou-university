/**
 * Rides under (and over) their riders. The sheets come from `scripts/draw_rides.py`: 64 x 56 cells, two frames behind
 * the rider and two in front, facing right, down and up.
 */
import { Dir, type VehicleKind } from "../shared/protocol";
import { Ride, rideSpec } from "../shared/rides";
import type { SpriteRef } from "./sprites";

export const RIDE_W = 64;
export const RIDE_H = 56;
/** Middle of a cell above the ground. */
export const RIDE_MID = 14;
/** The rider's centre in a cell. */
export const RIDE_CX = 32;
export const RIDE_CY = 30;

export interface RideLook {
  /** How far off the ground the rider sits, in pixels. */
  lift: number;
  /** Seat, forward of the middle when seen from the side. */
  seat: number;
  /** Rows of the rider hidden behind the ride. */
  crop: number;
  /** Bobs in the air rather than rolling. */
  hover: boolean;
  /** Half the width of the shadow. */
  shadow: number;
  /** A second seat this far behind, in tiles; without one the passenger is towed. */
  pillion?: number;
  /** The first three passengers sit in front, in the tray. */
  tray?: boolean;
  /** On their own two feet: pushing rather than riding. */
  walks?: boolean;
}

const PLAIN: RideLook = { lift: 0, seat: 0, crop: 0, hover: false, shadow: 9 };
const LOOKS: ReadonlyArray<RideLook> = [
  PLAIN,
  { lift: 4, seat: 0, crop: 3, hover: true, shadow: 17, pillion: 0.5 },
  { lift: 5, seat: -2, crop: 3, hover: false, shadow: 17, pillion: 0.42 },
  { lift: 8, seat: 0, crop: 0, hover: false, shadow: 11 },
  { lift: 5, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 7, seat: -3, crop: 3, hover: false, shadow: 18, pillion: 0.4 },
  { lift: 0, seat: 0, crop: 0, hover: false, shadow: 12, walks: true, tray: true },
  { lift: 4, seat: -2, crop: 8, hover: false, shadow: 14 },
  { lift: 7, seat: 0, crop: 0, hover: true, shadow: 16, pillion: 0.4 },
  { lift: 5, seat: -4, crop: 3, hover: false, shadow: 19, pillion: 0.42 },
  { lift: 3, seat: -4, crop: 6, hover: true, shadow: 1 },
  { lift: 0, seat: 0, crop: 0, hover: true, shadow: 1 },
  { lift: 38, seat: 0, crop: 0, hover: false, shadow: 1 },
];

/** What a UFO can turn out to be. The sheets are `ufo0` onwards. */
const UFOS: ReadonlyArray<RideLook> = [
  { lift: 5, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 7, seat: 0, crop: 8, hover: true, shadow: 13 },
  { lift: 4, seat: -3, crop: 9, hover: true, shadow: 17 },
  { lift: 6, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 3, seat: 0, crop: 10, hover: true, shadow: 15 },
  { lift: 2, seat: 0, crop: 0, hover: true, shadow: 15 },
];
/** Drawn numbers from here on are UFOs. */
const UFO_BASE = 32;
const EYES = Math.floor(Math.random() * 1e6);

/** The ride as this pair of eyes sees it. It never stays what it was for long. */
export function seen(ride: VehicleKind, rider: number, now: number): VehicleKind {
  if (ride !== Ride.Ufo) return ride;
  const h = Math.imul(EYES + rider * 7919 + Math.floor(now / 38_000) * 104_729, 0x9e3779b1) >>> 16;
  return (UFO_BASE + (h % UFOS.length)) as VehicleKind;
}

const ABOARD: RideLook = { lift: -4, seat: 0, crop: 13, hover: false, shadow: 1 };
const CUSHION: RideLook = { lift: 3, seat: 0, crop: 4, hover: true, shadow: 11 };
const BEHIND: RideLook = { lift: 5, seat: 0, crop: 5, hover: false, shadow: 1 };

export function rideLook(ride: number): RideLook {
  return LOOKS[ride] ?? UFOS[ride - UFO_BASE] ?? (ride === Ride.Aboard ? ABOARD : ride === Ride.Tow ? CUSHION : ride === Ride.Pillion ? BEHIND : PLAIN);
}

/** Empty when there is nothing to draw but the rider. */
export function rideSheet(ride: number): string {
  if (ride >= UFO_BASE) return `rides/ufo${ride - UFO_BASE}.png`;
  if (ride === Ride.Ski) return "rides/ski.png";
  const { key } = rideSpec(ride);
  return key && `rides/${key}.png`;
}

/** One cell of a sheet. */
export function rideCell(ref: SpriteRef, dir: Dir, frame: number, front: boolean): SpriteRef {
  const row = dir === Dir.Down ? 1 : dir === Dir.Up ? 2 : 0;
  return { img: ref.img, sx: ref.sx + ((front ? 2 : 0) + frame) * RIDE_W, sy: ref.sy + row * RIDE_H, w: RIDE_W, h: RIDE_H };
}

export class VehicleRenderer {
  constructor(private readonly get: (path: string) => SpriteRef | null) {}

  draw(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, ride: VehicleKind, frame: number, front: boolean): void {
    const sheet = rideSheet(ride);
    const ref = sheet ? this.get(sheet) : null;
    if (!ref) return;
    const row = dir === Dir.Down ? 1 : dir === Dir.Up ? 2 : 0;
    const sx = ref.sx + ((front ? 2 : 0) + frame) * RIDE_W;
    const sy = ref.sy + row * RIDE_H;
    if (dir !== Dir.Left) {
      ctx.drawImage(ref.img, sx, sy, RIDE_W, RIDE_H, cx - RIDE_CX, cy - RIDE_CY, RIDE_W, RIDE_H);
      return;
    }
    ctx.scale(-1, 1);
    ctx.drawImage(ref.img, sx, sy, RIDE_W, RIDE_H, -cx - RIDE_CX, cy - RIDE_CY, RIDE_W, RIDE_H);
    ctx.scale(-1, 1);
  }
}
