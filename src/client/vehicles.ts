/**
 * Rides under (and over) their riders. The sheets come from `scripts/draw_rides.py`: 64 x 56 cells, two frames behind
 * the rider and two in front, facing right, down and up.
 */
import { Dir, type VehicleKind } from "../shared/protocol";
import { rideSpec } from "../shared/rides";
import type { SpriteRef } from "./sprites";

export const RIDE_W = 64;
export const RIDE_H = 56;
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
  /** On their own two feet: pushing rather than riding. */
  walks?: boolean;
}

const PLAIN: RideLook = { lift: 0, seat: 0, crop: 0, hover: false, shadow: 9 };
const LOOKS: ReadonlyArray<RideLook> = [
  PLAIN,
  { lift: 4, seat: 0, crop: 3, hover: true, shadow: 17 },
  { lift: 5, seat: -2, crop: 3, hover: false, shadow: 17 },
  { lift: 8, seat: 0, crop: 0, hover: false, shadow: 11 },
];

export function rideLook(ride: number): RideLook {
  return LOOKS[ride] ?? PLAIN;
}

export function rideSheet(ride: number): string {
  return `rides/${rideSpec(ride).key}.png`;
}

export class VehicleRenderer {
  constructor(private readonly get: (path: string) => SpriteRef | null) {}

  draw(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, ride: VehicleKind, frame: number, front: boolean): void {
    const ref = this.get(rideSheet(ride));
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
