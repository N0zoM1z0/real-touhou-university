import * as THREE from "three";
import type { TownGrid, Vec2 } from "../../shared/grid";
import type { Camera3DPreset } from "../render_types";
import { px2DToWorld3D, tileToWorldX, tileToWorldZ, world3DTo2DPx, worldToTileX, worldToTileY } from "./coords";

interface PresetSpec {
  pitch: number;
  dist: number;
  fov: number;
}

const PRESETS: Record<Camera3DPreset, PresetSpec> = {
  diorama: { pitch: 0.74, dist: 15.8, fov: 38 },
  scenic: { pitch: 0.46, dist: 12.6, fov: 44 },
  overview: { pitch: 1.06, dist: 24.5, fov: 36 },
};

const PRESET_ORDER: Camera3DPreset[] = ["diorama", "scenic", "overview"];

export interface ProjectedPoint {
  x: number;
  y: number;
  visible: boolean;
}

/**
 * Smooth HD-2D miniature perspective camera with damped follow, yaw orbit,
 * pitch tilt, scroll zoom, 3 camera presets, shake offset, and exact Ray-Plane picking.
 *
 * Uses `near = 1.2, far = 260` (~3x higher depth-buffer precision than near=0.4,
 * eliminating grazing-angle Z-fighting across the entire 88x56 campus).
 */
export class Camera3DController {
  readonly camera: THREE.PerspectiveCamera;
  readonly target = new THREE.Vector3(0.5, 0.3, -0.5);

  private desiredTarget = new THREE.Vector3(0.5, 0.3, -0.5);
  private yaw = 0;
  private desiredYaw = 0;
  private pitch = PRESETS.diorama.pitch;
  private desiredPitch = PRESETS.diorama.pitch;
  private dist = PRESETS.diorama.dist;
  private desiredDist = PRESETS.diorama.dist;
  private preset: Camera3DPreset = "diorama";
  private snappedOnce = false;

  private raycaster = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private hitPt = new THREE.Vector3();
  private projScratch = new THREE.Vector3();
  private projOut: ProjectedPoint = { x: 0, y: 0, visible: false };
  private cachedRect: DOMRect | null = null;

  constructor() {
    this.camera = new THREE.PerspectiveCamera(PRESETS.diorama.fov, 1, 1.2, 260);
    this.applyCameraPose(0, 0);
  }

  setCachedRect(rect: DOMRect): void {
    this.cachedRect = rect;
  }

  getYawRad(): number {
    return this.yaw;
  }

  getPreset(): Camera3DPreset {
    return this.preset;
  }

  getDistance(): number {
    return this.dist;
  }

  setAspect(aspect: number): void {
    this.camera.aspect = Math.max(0.2, aspect);
    this.camera.updateProjectionMatrix();
  }

  cyclePreset(): Camera3DPreset {
    const idx = PRESET_ORDER.indexOf(this.preset);
    this.preset = PRESET_ORDER[(idx + 1) % PRESET_ORDER.length]!;
    const spec = PRESETS[this.preset];
    this.desiredPitch = spec.pitch;
    this.desiredDist = spec.dist;
    this.camera.fov = spec.fov;
    this.camera.updateProjectionMatrix();
    return this.preset;
  }

  rotateYaw(deltaRad: number): void {
    this.desiredYaw += deltaRad;
  }

  tiltPitch(deltaRad: number): void {
    this.desiredPitch = Math.max(0.32, Math.min(1.25, this.desiredPitch + deltaRad));
  }

  zoomBy(delta: number): void {
    this.desiredDist = Math.max(7.5, Math.min(36, this.desiredDist + delta));
  }

  reset(): void {
    this.preset = "diorama";
    this.desiredYaw = 0;
    this.desiredPitch = PRESETS.diorama.pitch;
    this.desiredDist = PRESETS.diorama.dist;
    this.camera.fov = PRESETS.diorama.fov;
    this.camera.updateProjectionMatrix();
  }

  snapToTile(tileX: number, tileY: number, elev = 0.35): void {
    const wx = tileToWorldX(tileX);
    const wz = tileToWorldZ(tileY);
    this.target.set(wx, elev, wz);
    this.desiredTarget.set(wx, elev, wz);
    this.snappedOnce = true;
    this.applyCameraPose(0, 0);
  }

  snapTo2DPx(px: number, py: number, grid: TownGrid): void {
    const w = px2DToWorld3D(px, py, grid);
    this.target.set(w.x, 0.35, w.z);
    this.desiredTarget.set(w.x, 0.35, w.z);
    this.snappedOnce = true;
    this.applyCameraPose(0, 0);
  }

  update(
    dt: number,
    targetTileX: number,
    targetTileY: number,
    targetElev: number,
    fastFollow: boolean,
    shakePxX: number,
    shakePxY: number,
    grid: TownGrid
  ): void {
    const minX = grid.originX + 2;
    const maxX = grid.originX + grid.width - 2;
    const minY = grid.originY + 2;
    const maxY = grid.originY + grid.height - 2;
    const clampedX = Math.max(minX, Math.min(maxX, targetTileX));
    const clampedY = Math.max(minY, Math.min(maxY, targetTileY));

    this.desiredTarget.set(tileToWorldX(clampedX), targetElev, tileToWorldZ(clampedY));

    if (!this.snappedOnce) {
      this.target.copy(this.desiredTarget);
      this.yaw = this.desiredYaw;
      this.pitch = this.desiredPitch;
      this.dist = this.desiredDist;
      this.snappedOnce = true;
    } else {
      const followAlpha = 1 - Math.exp(-dt * (fastFollow ? 10 : 7.5));
      const orbitAlpha = 1 - Math.exp(-dt * 14);
      this.target.lerp(this.desiredTarget, followAlpha);
      this.yaw += (this.desiredYaw - this.yaw) * orbitAlpha;
      this.pitch += (this.desiredPitch - this.pitch) * orbitAlpha;
      this.dist += (this.desiredDist - this.dist) * orbitAlpha;
    }

    this.applyCameraPose(shakePxX * 0.025, shakePxY * 0.025);
  }

  private applyCameraPose(shakeX: number, shakeY: number): void {
    const horiz = this.dist * Math.cos(this.pitch);
    const camX = this.target.x + horiz * Math.sin(this.yaw) + shakeX;
    const camY = this.target.y + this.dist * Math.sin(this.pitch) + shakeY;
    const camZ = this.target.z + horiz * Math.cos(this.yaw);
    this.camera.position.set(camX, camY, camZ);
    this.camera.lookAt(this.target.x, this.target.y + 0.15, this.target.z);
    this.camera.updateMatrixWorld();
  }

  viewTiles(): { w: number; h: number } {
    const span = Math.max(18, this.dist * 1.65);
    return { w: span * Math.max(1, this.camera.aspect), h: span * 1.2 };
  }

  screenToGround(clientX: number, clientY: number, canvas: HTMLCanvasElement): THREE.Vector3 {
    const rect = this.cachedRect && this.cachedRect.width > 1 ? this.cachedRect : canvas.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPt)) {
      return this.hitPt;
    }
    return this.target;
  }

  screenToTile(clientX: number, clientY: number, canvas: HTMLCanvasElement): Vec2 {
    const pt = this.screenToGround(clientX, clientY, canvas);
    return {
      x: Math.round(worldToTileX(pt.x)),
      y: Math.round(worldToTileY(pt.z)),
    };
  }

  screenToWorldPx(clientX: number, clientY: number, canvas: HTMLCanvasElement, grid: TownGrid): Vec2 {
    const pt = this.screenToGround(clientX, clientY, canvas);
    return world3DTo2DPx(pt.x, pt.z, grid);
  }

  /** Zero-allocation projection returning a shared scratch object (read immediately!). */
  projectWorldToClientScratch(wx: number, wy: number, wz: number, rect: DOMRect): ProjectedPoint {
    this.projScratch.set(wx, wy, wz).project(this.camera);
    this.projOut.x = rect.left + (this.projScratch.x * 0.5 + 0.5) * rect.width;
    this.projOut.y = rect.top + (-this.projScratch.y * 0.5 + 0.5) * rect.height;
    this.projOut.visible = this.projScratch.z >= -1 && this.projScratch.z <= 1;
    return this.projOut;
  }

  projectWorldToClient(wx: number, wy: number, wz: number, rect: DOMRect): ProjectedPoint {
    const p = this.projectWorldToClientScratch(wx, wy, wz, rect);
    return { x: p.x, y: p.y, visible: p.visible };
  }
}
