import type { TownGrid, Vec2 } from "../../shared/grid";
import { Dir } from "../../shared/protocol";

/**
 * Canonical 3D World Coordinate System (Right-Handed Three.js Space):
 *   1 Three.js world unit = 1 campus tile (32px in 2D).
 *   X = tileX + 0.5   (+X = East)
 *   Y = elevation     (+Y = Up, ground plane = 0)
 *   Z = -(tileY + 0.5) (-Z = North, +Z = South)
 */
export const TILE_PX = 32;
export const WATER_Y = -0.34;
export const BRIDGE_Y = 0.24;
export const GROUND_Y = 0.0;
export const CABLE_TOWER_H = 4.35;

export function tileToWorldX(tileX: number): number {
  return tileX + 0.5;
}

export function tileToWorldZ(tileY: number): number {
  return -(tileY + 0.5);
}

export function worldToTileX(wx: number): number {
  return wx - 0.5;
}

export function worldToTileY(wz: number): number {
  return -wz - 0.5;
}

export function world3DTo2DPx(wx: number, wz: number, grid: TownGrid): Vec2 {
  const tx = worldToTileX(wx);
  const ty = worldToTileY(wz);
  const maxY = grid.originY + grid.height - 1;
  return {
    x: (tx + 0.5 - grid.originX) * grid.tileSize,
    y: (maxY - ty + 0.5) * grid.tileSize,
  };
}

export function px2DToWorld3D(px: number, py: number, grid: TownGrid): { x: number; z: number } {
  const maxY = grid.originY + grid.height - 1;
  const tx = px / grid.tileSize + grid.originX - 0.5;
  const ty = maxY + 0.5 - py / grid.tileSize;
  return { x: tileToWorldX(tx), z: tileToWorldZ(ty) };
}

/**
 * Convert a character's world-space cardinal facing (`Dir`) into the visually appropriate
 * 4-direction sprite row given the 3D camera orbit yaw (`cameraYawRad`).
 *
 * When cameraYawRad === 0 (looking North from South):
 *   Down (South) -> Down, Left (West) -> Left, Right (East) -> Right, Up (North) -> Up.
 * As camera orbits right (positive yaw, moving toward East), a South-facing character is
 * viewed from their left side -> shows `Right` or `Left` accordingly!
 */
export function cameraRelativeDir(worldDir: Dir, cameraYawRad: number): Dir {
  // World facing angles in (East=+X, North=+Y) -> angle measured CCW from South (0=Down, +90°=Right, 180°=Up, -90°=Left)
  let baseAngle: number;
  switch (worldDir) {
    case Dir.Down: baseAngle = 0; break;
    case Dir.Right: baseAngle = Math.PI * 0.5; break;
    case Dir.Up: baseAngle = Math.PI; break;
    case Dir.Left: baseAngle = -Math.PI * 0.5; break;
    default: baseAngle = 0; break;
  }
  // Camera sits at yaw angle `cameraYawRad` CCW from South (+Z).
  // Relative angle from camera's viewpoint:
  let rel = baseAngle - cameraYawRad;
  // Wrap to [-PI, PI]
  rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  if (rel >= -Math.PI * 0.25 && rel < Math.PI * 0.25) return Dir.Down;
  if (rel >= Math.PI * 0.25 && rel < Math.PI * 0.75) return Dir.Right;
  if (rel <= -Math.PI * 0.25 && rel > -Math.PI * 0.75) return Dir.Left;
  return Dir.Up;
}
