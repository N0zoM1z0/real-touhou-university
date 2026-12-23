import * as THREE from "three";
import {
  CABINS_PER_LINE,
  CABLE_LINES,
  sampleCableCabinAt,
} from "../../shared/cable_schedule";
import { Dir } from "../../shared/protocol";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import { joltPx, type BusPassenger, type CampusBusSystem, type LiveBus } from "../bus";
import type { SpriteBank } from "../sprites";
import type { CablePassenger, TransportController } from "../transport";
import type { IncidentWeather } from "../weather";
import { BRIDGE_Y, CABLE_TOWER_H, GROUND_Y, TILE_PX, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";
import { freezeStaticTransforms, mergeBufferGeometries } from "./geom_utils";
import type { Extra3DBubble } from "./index";
import type { TextureBridge3D } from "./textures3d";

interface Bus3DVisual {
  root: THREE.Group;
  wheels: THREE.Mesh[];
  headlightCones: THREE.Group;
  headlightMat: THREE.MeshBasicMaterial;
  bodyMats: THREE.MeshStandardMaterial[];
  hazardFlashers: THREE.Mesh[];
  steamPuffs: THREE.Mesh[];
  curYaw: number;
  initedYaw: boolean;
}

interface Gondola3DVisual {
  root: THREE.Group;
  cabinPivot: THREE.Group;
  roofMat: THREE.MeshLambertMaterial;
  sideMat: THREE.MeshStandardMaterial;
  endMat: THREE.MeshStandardMaterial;
  steamPuff: THREE.Mesh;
  groundShadow: THREE.Mesh;
}

const GONDOLA_TINT = new THREE.Color(0x4a3525);

function dirToBusYaw(dir: Dir): number {
  switch (dir) {
    case Dir.Right: return 0;
    case Dir.Left: return Math.PI;
    case Dir.Up: return Math.PI / 2;
    case Dir.Down: return -Math.PI / 2;
    default: return 0;
  }
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/** Crisp 16-bit procedural pixel-art side livery + window-only emissive mask for vintage Touhou buses! */
function createBusSideTextures(livery: "hakurei" | "kappa"): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const isHak = livery === "hakurei";
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 64;
  const g = c.getContext("2d")!;

  const em = document.createElement("canvas");
  em.width = 128;
  em.height = 64;
  const eg = em.getContext("2d")!;
  eg.fillStyle = "#000000";
  eg.fillRect(0, 0, 128, 64);

  // Upper vintage cream / mist cabin + lower crimson / kappa-teal skirt
  g.fillStyle = isHak ? "#faf3e0" : "#e2ecec";
  g.fillRect(0, 0, 128, 34);
  g.fillStyle = isHak ? "#b91c1c" : "#0f766e";
  g.fillRect(0, 34, 128, 30);

  // Dark 16-bit outline trim + golden waist belt stripe
  g.fillStyle = "#29201a";
  g.fillRect(0, 0, 128, 2);
  g.fillRect(0, 62, 128, 2);
  g.fillRect(0, 0, 2, 64);
  g.fillRect(126, 0, 2, 64);
  g.fillStyle = isHak ? "#f59e0b" : "#d97706";
  g.fillRect(2, 33, 124, 3);

  // Subtle side rivets & lower panel seams
  g.fillStyle = isHak ? "#7f1d1d" : "#115e59";
  for (let x = 22; x < 110; x += 22) g.fillRect(x, 38, 1, 22);
  // Wheel arch cutouts painted dark
  g.fillStyle = "#18181b";
  g.fillRect(18, 50, 20, 14);
  g.fillRect(88, 50, 20, 14);
  // Folding passenger door near front (+X = right side of texture)
  g.strokeStyle = "#3f2e21";
  g.lineWidth = 2;
  g.strokeRect(108, 10, 14, 48);
  g.fillStyle = "#475569";
  g.fillRect(114, 10, 2, 48);

  // 4 Panoramic glowing retro windows with dark rubber mullions, glass sheen & cute chibi commuter silhouettes!
  const winXs = [8, 33, 58, 83];
  for (let i = 0; i < winXs.length; i++) {
    const wx = winXs[i]!;
    g.fillStyle = "#292524";
    g.fillRect(wx - 1, 7, 21, 22);
    g.fillStyle = "#fef3c7";
    g.fillRect(wx, 8, 19, 20);
    // Window-only emissive glow!
    eg.fillStyle = "#fde68a";
    eg.fillRect(wx, 8, 19, 20);
    // Cute chibi Touhou passenger silhouette inside windows 1 & 2
    if (i === 1 || i === 2) {
      g.fillStyle = i === 1 ? (isHak ? "#dc2626" : "#2563eb") : (isHak ? "#7c3aed" : "#059669");
      g.fillRect(wx + 6, 17, 7, 11);
      g.fillStyle = "#fde4cf";
      g.fillRect(wx + 6, 12, 7, 6);
      g.fillStyle = i === 1 ? "#1e1b4b" : "#92400e";
      g.fillRect(wx + 5, 11, 9, 3);
      eg.fillStyle = "#92400e";
      eg.fillRect(wx + 6, 12, 7, 15);
    }
    // Diagonal pixel glass reflection glint
    g.fillStyle = "#ffffff";
    g.fillRect(wx + 2, 10, 3, 6);
    g.fillRect(wx + 5, 10, 2, 3);
  }
  // Door window
  g.fillStyle = "#fef3c7";
  g.fillRect(110, 12, 10, 16);
  eg.fillStyle = "#fde68a";
  eg.fillRect(110, 12, 10, 16);

  // Route plaque on lower side
  g.fillStyle = "#fef9c3";
  g.fillRect(48, 42, 30, 11);
  g.strokeStyle = "#78350f";
  g.lineWidth = 1;
  g.strokeRect(48, 42, 30, 11);
  g.fillStyle = isHak ? "#b91c1c" : "#0f766e";
  g.fillRect(51, 46, 24, 3);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(em);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.magFilter = THREE.NearestFilter;
  emissiveMap.minFilter = THREE.NearestFilter;
  emissiveMap.needsUpdate = true;
  return { map, emissiveMap };
}

/** Crisp 16-bit front/rear pixel texture for Touhou buses (windshield, wipers, grille & crest). */
function createBusEndTextures(livery: "hakurei" | "kappa", isFront: boolean): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const isHak = livery === "hakurei";
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;

  const em = document.createElement("canvas");
  em.width = 64;
  em.height = 64;
  const eg = em.getContext("2d")!;
  eg.fillStyle = "#000000";
  eg.fillRect(0, 0, 64, 64);

  g.fillStyle = isHak ? "#faf3e0" : "#e2ecec";
  g.fillRect(0, 0, 64, 34);
  g.fillStyle = isHak ? "#b91c1c" : "#0f766e";
  g.fillRect(0, 34, 64, 30);
  g.fillStyle = "#29201a";
  g.fillRect(0, 0, 64, 2);
  g.fillRect(0, 62, 64, 2);
  g.fillStyle = "#f59e0b";
  g.fillRect(2, 33, 60, 3);

  // Split vintage windshield / rear window
  g.fillStyle = "#292524";
  g.fillRect(7, 8, 50, 21);
  g.fillStyle = "#fef3c7";
  g.fillRect(9, 10, 21, 17);
  g.fillRect(34, 10, 21, 17);
  eg.fillStyle = "#fde68a";
  eg.fillRect(9, 10, 21, 17);
  eg.fillRect(34, 10, 21, 17);

  if (isFront) {
    // Illuminated destination rollsign above windshield
    g.fillStyle = "#1c1917";
    g.fillRect(16, 2, 32, 6);
    g.fillStyle = "#fef08a";
    g.fillRect(18, 3, 28, 4);
    eg.fillStyle = "#fef08a";
    eg.fillRect(18, 3, 28, 4);
    // Chrome radiator grille
    g.fillStyle = "#334155";
    g.fillRect(20, 42, 24, 14);
    g.fillStyle = "#cbd5e1";
    for (let y = 44; y < 55; y += 3) g.fillRect(22, y, 20, 1);
  } else {
    // Ruby tail lamps + license plate
    g.fillStyle = "#ef4444";
    g.fillRect(8, 44, 8, 6);
    g.fillRect(48, 44, 8, 6);
    eg.fillStyle = "#ef4444";
    eg.fillRect(8, 44, 8, 6);
    eg.fillRect(48, 44, 8, 6);
    g.fillStyle = "#fef9c3";
    g.fillRect(24, 46, 16, 8);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(em);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.magFilter = THREE.NearestFilter;
  emissiveMap.minFilter = THREE.NearestFilter;
  emissiveMap.needsUpdate = true;
  return { map, emissiveMap };
}

/** Crisp 16-bit cedar & mullioned window texture + WINDOW-ONLY emissive mask for Kappa Aerial Gondolas! */
function createGondolaTextures(): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const c = document.createElement("canvas");
  c.width = 48;
  c.height = 32;
  const g = c.getContext("2d")!;

  const em = document.createElement("canvas");
  em.width = 48;
  em.height = 32;
  const eg = em.getContext("2d")!;
  eg.fillStyle = "#000000";
  eg.fillRect(0, 0, 48, 32);

  // Dark-outlined vintage cedar cabin timber
  g.fillStyle = "#3b2110";
  g.fillRect(0, 0, 48, 32);
  g.fillStyle = "#7c451c";
  g.fillRect(2, 16, 44, 14);
  g.fillStyle = "#5c3214";
  for (let x = 6; x < 46; x += 5) g.fillRect(x, 16, 1, 14);
  // Brass waist rail & corner rivets
  g.fillStyle = "#f59e0b";
  g.fillRect(1, 14, 46, 2);
  g.fillStyle = "#fde68a";
  g.fillRect(3, 14, 2, 2);
  g.fillRect(43, 14, 2, 2);

  // 3 cozy warm panoramic windows (ONLY these illuminate in emissiveMap!)
  for (const [wx, ww] of [
    [4, 11],
    [18, 12],
    [33, 11],
  ]) {
    g.fillStyle = "#fef3c7";
    g.fillRect(wx, 3, ww, 10);
    eg.fillStyle = "#fde68a";
    eg.fillRect(wx, 3, ww, 10);
    g.fillStyle = "#ffffff";
    g.fillRect(wx + 1, 4, 2, 4);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(em);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.magFilter = THREE.NearestFilter;
  emissiveMap.minFilter = THREE.NearestFilter;
  emissiveMap.needsUpdate = true;
  return { map, emissiveMap };
}

/** Crisp 16-bit cedar plank texture for the sculpted Wasen Lotus Rowboat. */
function createBoatPlankTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#8c572b";
  g.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 8) {
    g.fillStyle = y % 16 === 0 ? "#9c6334" : "#7c4b23";
    g.fillRect(0, y, 64, 7);
    g.fillStyle = "#4e2d14";
    g.fillRect(0, y + 7, 64, 1);
  }
  // Structural rib bands
  g.fillStyle = "#5c3618";
  for (let x = 14; x < 64; x += 18) g.fillRect(x, 0, 3, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Iconic 128x128 16-bit Yukari Yakumo Boundary Gap dimensional tear with crimson bows & golden slit eyes! */
function createYukariGapTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 128, 128);

  // Outer luminous violet-magenta border
  g.fillStyle = "#a855f7";
  g.beginPath();
  g.ellipse(64, 64, 48, 28, 0, 0, Math.PI * 2);
  g.fill();

  // Inner deep crimson-violet rim
  g.fillStyle = "#4c1d95";
  g.beginPath();
  g.ellipse(64, 64, 42, 22, 0, 0, Math.PI * 2);
  g.fill();

  // Pitch-black dimensional void
  g.fillStyle = "#09040e";
  g.beginPath();
  g.ellipse(64, 64, 36, 17, 0, 0, Math.PI * 2);
  g.fill();

  // Blinking golden slit boundary eyes peering from within!
  for (const [ex, ey, er] of [
    [46, 62, 7],
    [66, 66, 8],
    [82, 60, 6],
  ]) {
    g.fillStyle = "#fef9c3";
    g.beginPath();
    g.ellipse(ex, ey, er, er * 0.55, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#dc2626";
    g.beginPath();
    g.ellipse(ex, ey, er * 0.45, er * 0.48, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#09040e";
    g.fillRect(ex - 1, ey - er * 0.45, 2, er * 0.9);
  }

  // 4 iconic crimson satin ribbon bows pinned around the gap edge!
  const drawBow = (bx: number, by: number) => {
    g.fillStyle = "#dc2626";
    g.fillRect(bx - 10, by - 5, 8, 8);
    g.fillRect(bx + 2, by - 5, 8, 8);
    g.fillStyle = "#f43f5e";
    g.fillRect(bx - 8, by - 3, 5, 4);
    g.fillRect(bx + 3, by - 3, 5, 4);
    g.fillStyle = "#fef08a";
    g.fillRect(bx - 2, by - 3, 4, 5);
  };
  drawBow(32, 42);
  drawBow(96, 42);
  drawBow(32, 86);
  drawBow(96, 86);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/** Soft longitudinal fade alpha map for bus headlight cones (bright at lamp -> 0 at far edge). */
function createHeadlightFadeTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0.0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.38)");
  grad.addColorStop(1.0, "rgba(255,255,255,0.0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function smoothBridgeBaseY(tx: number, ty: number, tileData: TileMapData | null): number {
  if (!tileData) return GROUND_Y;
  const rx = Math.round(tx);
  const ry = Math.round(ty);
  if (getTileCode(tileData, rx, ry) !== "B") return GROUND_Y;
  const isLand = (c: string) => c !== "W" && c !== "B" && c !== "R";
  const fx = tx - rx + 0.5;
  const fy = ty - ry + 0.5;
  let factor = 1;
  if (isLand(getTileCode(tileData, rx, ry + 1))) factor = Math.min(factor, Math.max(0.08, 1 - fy));
  if (isLand(getTileCode(tileData, rx, ry - 1))) factor = Math.min(factor, Math.max(0.08, fy));
  if (isLand(getTileCode(tileData, rx - 1, ry))) factor = Math.min(factor, Math.max(0.08, fx));
  if (isLand(getTileCode(tileData, rx + 1, ry))) factor = Math.min(factor, Math.max(0.08, 1 - fx));
  return GROUND_Y + BRIDGE_Y * factor;
}

/**
 * High-Craft 3D Gensokyo Sea-Land-Air Transport Layer:
 *  - 2 Vintage 16-bit Pixel-Textured Commuter Buses (`Hakurei #1` & `Kappa #2`) with window-only emissives,
 *    Yin-Yang roof crest / 3-stage steam chimney, bumpers, blinking boarding flashers & soft Night headlights
 *  - 4 Elevated 3D Kappa Cable Car Lines (merged 1-mesh catenary cables + 8 cedar-and-brass gondolas with
 *    window-only glow, A-frame yoke, copper steam chimney, under-lantern & projected ground shadows)
 *  - Sculpted Japanese Wasen Lotus Rowboat with recessed cedar hull, prow chōchin lantern, hinged feathering oars & V-wake
 *  - 3D Kappa Catapult alternating gold/teal parabolic arc + layered reticle + spinning flight
 *  - Procedural 128x128 16-bit Yukari Yakumo Boundary Gap dimensional tear with crimson bows & golden eyes
 */
export class Transit3DLayer {
  readonly group = new THREE.Group();

  private busesGroup = new THREE.Group();
  private cablesGroup = new THREE.Group();
  private cableMat: THREE.MeshBasicMaterial | null = null;
  private gondolasGroup = new THREE.Group();
  private boatGroup = new THREE.Group();
  private catapultGroup = new THREE.Group();
  private gapGroup = new THREE.Group();

  private busVisuals: Bus3DVisual[] = [];
  private gondolaVisuals: Gondola3DVisual[] = [];
  private playerGondola: Gondola3DVisual;

  // Shared gondola textures & geometries
  private gondolaTex: { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture };
  private headlightFadeTex: THREE.CanvasTexture;
  private gTrolleyGeo: THREE.BufferGeometry;
  private gRoofGeo: THREE.BufferGeometry;
  private gChimneyGeo: THREE.BufferGeometry;
  private gBodyGeo: THREE.BufferGeometry;
  private gBumperGeo: THREE.BufferGeometry;
  private gLanternGeo: THREE.BufferGeometry;
  private gShadowGeo: THREE.BufferGeometry;
  private gSteamGeo: THREE.BufferGeometry;
  private gBrassMat: THREE.MeshStandardMaterial;
  private gCopperMat: THREE.MeshStandardMaterial;
  private gFloorMat: THREE.MeshLambertMaterial;
  private gLanternMat: THREE.MeshBasicMaterial;
  private gShadowMat: THREE.MeshBasicMaterial;

  // Rowboat meshes
  private boatRoot: THREE.Group;
  private leftOarPivot: THREE.Group;
  private rightOarPivot: THREE.Group;
  private boatRiderMesh: THREE.Mesh;
  private boatRiderGeo: THREE.PlaneGeometry;
  private boatWakeGroup: THREE.Group;
  private boatRiderLastKey = "";

  // Catapult aim arc & flying rider
  private arcBeads: THREE.Mesh[] = [];
  private arcBeadMatA: THREE.MeshBasicMaterial;
  private arcBeadMatB: THREE.MeshBasicMaterial;
  private reticleOuter: THREE.Mesh;
  private reticleInner: THREE.Mesh;
  private reticleMat: THREE.MeshBasicMaterial;
  private flyRiderMesh: THREE.Mesh;
  private flyRiderGeo: THREE.PlaneGeometry;
  private flyShadowMesh: THREE.Mesh;
  private flyRiderLastKey = "";

  // Yukari Gap dimensional tear
  private gapTearMesh: THREE.Mesh;
  private gapHaloMesh: THREE.Mesh;

  private ownedGeos: THREE.BufferGeometry[] = [];
  private ownedMats: THREE.Material[] = [];
  private ownedTexs: THREE.Texture[] = [];

  constructor(private textures: TextureBridge3D) {
    this.group.name = "Transit3D";
    this.group.add(
      this.busesGroup,
      this.cablesGroup,
      this.gondolasGroup,
      this.boatGroup,
      this.catapultGroup,
      this.gapGroup
    );

    this.gondolaTex = createGondolaTextures();
    this.trackTex(this.gondolaTex.map);
    this.trackTex(this.gondolaTex.emissiveMap);
    this.headlightFadeTex = this.trackTex(createHeadlightFadeTexture());

    // Shared merged trolley carriage + forked A-frame hanger yoke (1 mesh per gondola instead of 5!)
    const tParts: THREE.BufferGeometry[] = [];
    const bar = new THREE.BoxGeometry(0.44, 0.08, 0.11);
    bar.translate(0, 0.04, 0);
    tParts.push(bar);
    for (const wx of [-0.15, 0.15]) {
      const sh = new THREE.CylinderGeometry(0.08, 0.08, 0.07, 8);
      sh.rotateX(Math.PI / 2);
      sh.translate(wx, 0.09, 0);
      tParts.push(sh);
    }
    const yokeL = new THREE.CylinderGeometry(0.022, 0.024, 0.68, 6);
    yokeL.rotateZ(-0.24);
    yokeL.translate(-0.08, -0.32, 0);
    const yokeR = new THREE.CylinderGeometry(0.022, 0.024, 0.68, 6);
    yokeR.rotateZ(0.24);
    yokeR.translate(0.08, -0.32, 0);
    tParts.push(yokeL, yokeR);
    this.gTrolleyGeo = this.trackGeo(mergeBufferGeometries(tParts, false, false)!);
    for (const p of tParts) p.dispose();

    // Flared vintage alpine roof + copper chimney + cabin + waist bumper + under-lantern
    this.gRoofGeo = this.trackGeo(new THREE.CylinderGeometry(0.32, 0.62, 0.2, 4));
    this.gRoofGeo.rotateY(Math.PI / 4);
    this.gChimneyGeo = this.trackGeo(new THREE.CylinderGeometry(0.045, 0.055, 0.26, 7));
    this.gBodyGeo = this.trackGeo(new THREE.BoxGeometry(0.88, 0.62, 0.64));
    this.gBumperGeo = this.trackGeo(new THREE.BoxGeometry(0.94, 0.06, 0.7));
    this.gLanternGeo = this.trackGeo(new THREE.SphereGeometry(0.085, 8, 6));
    this.gShadowGeo = this.trackGeo(new THREE.CircleGeometry(0.46, 14));
    this.gShadowGeo.rotateX(-Math.PI / 2);
    this.gSteamGeo = this.trackGeo(new THREE.SphereGeometry(0.09, 6, 5));

    this.gBrassMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 })
    );
    this.gCopperMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.4, metalness: 0.55 })
    );
    this.gFloorMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x3f2311 }));
    this.gLanternMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    this.gShadowMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x090b10,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );

    // 1. Build 2 high-craft vintage 3D Japanese commuter buses
    this.busVisuals.push(this.createBusVisual("hakurei"));
    this.busVisuals.push(this.createBusVisual("kappa"));
    for (const bv of this.busVisuals) this.busesGroup.add(bv.root);

    // 2. Build all 4 elevated 3D catenary steel cable spans merged into 1 single draw call (-12 draw calls!)
    this.buildCableLines();

    // 3. Build 8 aerial gondolas + 1 player-boarded gondola
    const totalCabins = CABLE_LINES.length * CABINS_PER_LINE;
    for (let i = 0; i < totalCabins; i++) {
      const raw = new THREE.Color(CABLE_LINES[Math.floor(i / CABINS_PER_LINE)]!.color);
      raw.lerp(GONDOLA_TINT, 0.32);
      const gv = this.createGondolaVisual(raw.getHex());
      this.gondolaVisuals.push(gv);
      this.gondolasGroup.add(gv.root, gv.groundShadow);
    }
    this.playerGondola = this.createGondolaVisual(0xb45309);
    this.playerGondola.root.visible = false;
    this.playerGondola.groundShadow.visible = false;
    this.gondolasGroup.add(this.playerGondola.root, this.playerGondola.groundShadow);

    // 4. Build sculpted Wasen Lotus Rowboat
    const boatBuilt = this.createBoatVisual();
    this.boatRoot = boatBuilt.root;
    this.leftOarPivot = boatBuilt.leftOarPivot;
    this.rightOarPivot = boatBuilt.rightOarPivot;
    this.boatRiderMesh = boatBuilt.riderMesh;
    this.boatRiderGeo = boatBuilt.riderGeo;
    this.boatWakeGroup = boatBuilt.wakeGroup;
    this.boatRoot.visible = false;
    this.boatGroup.add(this.boatRoot);

    // 5. Build alternating gold/teal 3D Catapult parabolic arc + layered landing reticle
    const beadGeo = this.trackGeo(new THREE.OctahedronGeometry(0.13, 0));
    this.arcBeadMatA = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    this.arcBeadMatB = this.trackMat(new THREE.MeshBasicMaterial({ color: 0x2dd4bf }));
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(beadGeo, i % 2 === 0 ? this.arcBeadMatA : this.arcBeadMatB);
      m.visible = false;
      this.arcBeads.push(m);
      this.catapultGroup.add(m);
    }
    const retOuterGeo = this.trackGeo(new THREE.RingGeometry(0.48, 0.68, 24));
    retOuterGeo.rotateX(-Math.PI / 2);
    const retInnerGeo = this.trackGeo(new THREE.RingGeometry(0.14, 0.26, 16));
    retInnerGeo.rotateX(-Math.PI / 2);
    this.reticleMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      })
    );
    this.reticleOuter = new THREE.Mesh(retOuterGeo, this.reticleMat);
    this.reticleInner = new THREE.Mesh(retInnerGeo, this.reticleMat);
    this.reticleOuter.visible = false;
    this.reticleInner.visible = false;
    this.reticleOuter.renderOrder = 5;
    this.reticleInner.renderOrder = 5;
    this.catapultGroup.add(this.reticleOuter, this.reticleInner);

    this.flyRiderGeo = this.trackGeo(new THREE.PlaneGeometry(1.15, 1.15));
    const flyFallback = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide }));
    this.flyRiderMesh = new THREE.Mesh(this.flyRiderGeo, flyFallback);
    this.flyRiderMesh.visible = false;
    this.catapultGroup.add(this.flyRiderMesh);

    const shGeo = this.trackGeo(new THREE.CircleGeometry(0.45, 16));
    shGeo.rotateX(-Math.PI / 2);
    const shMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x090b10,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      })
    );
    this.flyShadowMesh = new THREE.Mesh(shGeo, shMat);
    this.flyShadowMesh.visible = false;
    this.flyShadowMesh.renderOrder = 4;
    this.catapultGroup.add(this.flyShadowMesh);

    // 6. Iconic 128x128 Yukari Boundary Gap dimensional tear with crimson bows & golden eyes!
    const gapTex = this.trackTex(createYukariGapTexture());
    const tearMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        map: gapTex,
        transparent: true,
        alphaTest: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.gapTearMesh = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(2.1, 2.1)), tearMat);
    const haloMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xc084fc,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.gapHaloMesh = new THREE.Mesh(this.trackGeo(new THREE.RingGeometry(0.75, 1.12, 24)), haloMat);
    this.gapHaloMesh.position.z = -0.04;
    this.gapGroup.add(this.gapHaloMesh, this.gapTearMesh);
    this.gapGroup.visible = false;
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.ownedGeos.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.ownedMats.push(m);
    return m;
  }

  private trackTex<T extends THREE.Texture>(t: T): T {
    this.ownedTexs.push(t);
    return t;
  }

  private createBusVisual(livery: "hakurei" | "kappa"): Bus3DVisual {
    const root = new THREE.Group();
    const isHak = livery === "hakurei";

    const sideTex = createBusSideTextures(livery);
    const frontTex = createBusEndTextures(livery, true);
    const backTex = createBusEndTextures(livery, false);
    this.trackTex(sideTex.map);
    this.trackTex(sideTex.emissiveMap);
    this.trackTex(frontTex.map);
    this.trackTex(frontTex.emissiveMap);
    this.trackTex(backTex.map);
    this.trackTex(backTex.emissiveMap);

    const sideMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map: sideTex.map,
        emissive: 0xfef3c7,
        emissiveMap: sideTex.emissiveMap,
        emissiveIntensity: 0.22,
        roughness: 0.62,
        metalness: 0.08,
      })
    );
    const frontMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map: frontTex.map,
        emissive: 0xfef3c7,
        emissiveMap: frontTex.emissiveMap,
        emissiveIntensity: 0.28,
        roughness: 0.6,
        metalness: 0.08,
      })
    );
    const backMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map: backTex.map,
        emissive: 0xffd0c0,
        emissiveMap: backTex.emissiveMap,
        emissiveIntensity: 0.35,
        roughness: 0.62,
        metalness: 0.08,
      })
    );
    const roofCapMat = this.trackMat(
      new THREE.MeshLambertMaterial({ color: isHak ? 0x991b1b : 0x115e59 })
    );
    const roofCreamMat = this.trackMat(
      new THREE.MeshLambertMaterial({ color: isHak ? 0xfaf3e0 : 0xe2e8f0 })
    );
    const underMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x1f2937 }));
    const chromeMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.3, metalness: 0.72 })
    );
    const brassMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 })
    );
    const tireMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x18181b }));

    // Multi-material pixel-art main bus body (+X = Front, -X = Rear, ±Z = Sides)
    const body = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.34, 1.12, 1.16)), [
      frontMat,
      backMat,
      roofCreamMat,
      underMat,
      sideMat,
      sideMat,
    ]);
    body.position.set(0, 0.78, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    root.add(body);

    // 2-tier chamfered retro roof crown + twin air vent pods
    const roofLower = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.38, 0.1, 1.2)), roofCapMat);
    roofLower.position.set(0, 1.38, 0);
    roofLower.castShadow = true;
    const roofCrown = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.04, 0.09, 0.96)), roofCreamMat);
    roofCrown.position.set(-0.04, 1.46, 0);
    root.add(roofLower, roofCrown);

    // Chrome front & rear bumpers + twin side-view mirrors
    const bumperGeo = this.trackGeo(new THREE.BoxGeometry(0.1, 0.11, 1.24));
    const bFront = new THREE.Mesh(bumperGeo, chromeMat);
    bFront.position.set(1.19, 0.28, 0);
    const bBack = new THREE.Mesh(bumperGeo, chromeMat);
    bBack.position.set(-1.19, 0.28, 0);
    const mirrorGeo = this.trackGeo(new THREE.BoxGeometry(0.06, 0.16, 0.12));
    const mL = new THREE.Mesh(mirrorGeo, chromeMat);
    mL.position.set(1.12, 1.06, -0.64);
    const mR = new THREE.Mesh(mirrorGeo, chromeMat);
    mR.position.set(1.12, 1.06, 0.64);
    root.add(bFront, bBack, mL, mR);

    // Brass front hood Yin-Yang emblem + twin glowing headlamps
    const crest = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 10)), brassMat);
    crest.rotation.z = Math.PI / 2;
    crest.position.set(1.18, 0.56, 0);
    const lampMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    const lampGeo = this.trackGeo(new THREE.SphereGeometry(0.085, 8, 6));
    const l1 = new THREE.Mesh(lampGeo, lampMat);
    l1.position.set(1.18, 0.44, -0.38);
    const l2 = new THREE.Mesh(lampGeo, lampMat);
    l2.position.set(1.18, 0.44, 0.38);
    root.add(crest, l1, l2);

    // Blinking amber roof-corner boarding flashers (active when bus dwells at stop!)
    const flashMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    const flashGeo = this.trackGeo(new THREE.SphereGeometry(0.065, 6, 5));
    const hazardFlashers: THREE.Mesh[] = [];
    for (const [fx, fz] of [
      [1.14, -0.52],
      [1.14, 0.52],
      [-1.14, -0.52],
      [-1.14, 0.52],
    ]) {
      const fl = new THREE.Mesh(flashGeo, flashMat);
      fl.position.set(fx, 1.44, fz);
      fl.visible = false;
      root.add(fl);
      hazardFlashers.push(fl);
    }

    // Livery-specific roof showcase: Hakurei golden Yin-Yang roof crest vs Kappa brass steam chimney + 3 puffs!
    const steamPuffs: THREE.Mesh[] = [];
    if (isHak) {
      const signBase = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.42, 0.08, 0.36)), roofCapMat);
      signBase.position.set(0.18, 1.54, 0);
      const signOrb = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 12)), brassMat);
      signOrb.rotation.x = Math.PI / 2;
      signOrb.position.set(0.18, 1.72, 0);
      root.add(signBase, signOrb);
    } else {
      const stack = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.075, 0.1, 0.48, 8)), brassMat);
      stack.position.set(-0.62, 1.72, 0.24);
      const rim = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.12, 0.08, 0.08, 8)), brassMat);
      rim.position.set(-0.62, 1.96, 0.24);
      root.add(stack, rim);
      const puffGeo = this.trackGeo(new THREE.SphereGeometry(0.15, 7, 5));
      for (let k = 0; k < 3; k++) {
        const pm = this.trackMat(
          new THREE.MeshBasicMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.65, depthWrite: false })
        );
        const puff = new THREE.Mesh(puffGeo, pm);
        puff.position.set(-0.62, 2.08 + k * 0.22, 0.24);
        root.add(puff);
        steamPuffs.push(puff);
      }
    }

    // Soft longitudinal-gradient headlight cones
    const headlightCones = new THREE.Group();
    const coneGeo = this.trackGeo(new THREE.ConeGeometry(0.54, 3.0, 14, 1, true));
    coneGeo.rotateZ(Math.PI / 2);
    const headlightMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xfef3c7,
        alphaMap: this.headlightFadeTex,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide,
      })
    );
    const c1 = new THREE.Mesh(coneGeo, headlightMat);
    c1.position.set(2.65, 0.36, -0.35);
    c1.rotation.z = -0.07;
    const c2 = new THREE.Mesh(coneGeo, headlightMat);
    c2.position.set(2.65, 0.36, 0.35);
    c2.rotation.z = -0.07;
    headlightCones.add(c1, c2);
    headlightCones.visible = false;
    root.add(headlightCones);

    // 4 Spoked Wheels with golden brass hubcaps + grounded contact shadow oval
    const wheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 12));
    wheelGeo.rotateX(Math.PI / 2);
    const hubGeo = this.trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 8));
    hubGeo.rotateX(Math.PI / 2);
    const wheels: THREE.Mesh[] = [];
    for (const [wx, wz] of [
      [-0.72, -0.56],
      [-0.72, 0.56],
      [0.72, -0.56],
      [0.72, 0.56],
    ]) {
      const w = new THREE.Mesh(wheelGeo, tireMat);
      w.position.set(wx, 0.24, wz);
      const hub = new THREE.Mesh(hubGeo, brassMat);
      w.add(hub);
      root.add(w);
      wheels.push(w);
    }

    const shGeo = this.trackGeo(new THREE.CircleGeometry(1.0, 16));
    shGeo.rotateX(-Math.PI / 2);
    const sh = new THREE.Mesh(shGeo, this.gShadowMat);
    sh.scale.set(1.38, 1, 0.72);
    sh.position.set(0, 0.025, 0);
    sh.renderOrder = 2;
    root.add(sh);

    return {
      root,
      wheels,
      headlightCones,
      headlightMat,
      bodyMats: [sideMat, frontMat, backMat],
      hazardFlashers,
      steamPuffs,
      curYaw: 0,
      initedYaw: false,
    };
  }

  private buildCableLines(): void {
    // Merge all 13 elevated catenary steel cable tubes into ONE single BufferGeometry (-12 draw calls!)
    const tubeParts: THREE.BufferGeometry[] = [];
    for (const line of CABLE_LINES) {
      for (let i = 0; i < line.stations.length - 1; i++) {
        const a = line.stations[i]!;
        const b = line.stations[i + 1]!;
        const ax = tileToWorldX(a.x);
        const az = tileToWorldZ(a.y);
        const bx = tileToWorldX(b.x);
        const bz = tileToWorldZ(b.y);
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(ax, CABLE_TOWER_H, az),
          new THREE.Vector3((ax + bx) * 0.5, CABLE_TOWER_H - 0.84, (az + bz) * 0.5),
          new THREE.Vector3(bx, CABLE_TOWER_H, bz)
        );
        tubeParts.push(new THREE.TubeGeometry(curve, 14, 0.013, 4, false));
      }
    }
    const merged = mergeBufferGeometries(tubeParts, false, false);
    for (const g of tubeParts) g.dispose();
    if (merged) {
      const cableMat = this.trackMat(
        new THREE.MeshBasicMaterial({ color: 0xe8e4d8, transparent: true, opacity: 0.5, depthWrite: false })
      );
      this.cableMat = cableMat;
      const mesh = new THREE.Mesh(this.trackGeo(merged), cableMat);
      freezeStaticTransforms(mesh);
      this.cablesGroup.add(mesh);
    }
  }

  private createGondolaVisual(roofHex: number): Gondola3DVisual {
    const root = new THREE.Group();
    const cabinPivot = new THREE.Group();
    root.add(cabinPivot);

    const roofMat = this.trackMat(new THREE.MeshLambertMaterial({ color: roofHex }));
    const sideMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map: this.gondolaTex.map,
        emissive: 0xfde68a,
        emissiveMap: this.gondolaTex.emissiveMap,
        emissiveIntensity: 0.22,
        roughness: 0.65,
      })
    );
    const endMat = sideMat;

    // Merged twin-sheave brass trolley + A-frame hanger yoke
    const trolley = new THREE.Mesh(this.gTrolleyGeo, this.gBrassMat);
    // Flared alpine pagoda roof + copper steam vent chimney + puff
    const roof = new THREE.Mesh(this.gRoofGeo, roofMat);
    roof.scale.set(1.26, 1, 0.96);
    roof.position.set(0, -0.68, 0);
    const chimney = new THREE.Mesh(this.gChimneyGeo, this.gCopperMat);
    chimney.position.set(-0.24, -0.52, 0.14);
    const steamMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.55, depthWrite: false })
    );
    const steamPuff = new THREE.Mesh(this.gSteamGeo, steamMat);
    steamPuff.position.set(-0.24, -0.34, 0.14);

    // Split multi-material cedar cabin (windows ONLY on the 4 vertical faces, solid wood roof/floor!)
    const body = new THREE.Mesh(this.gBodyGeo, [
      endMat,
      endMat,
      this.gFloorMat,
      this.gFloorMat,
      sideMat,
      sideMat,
    ]);
    body.position.set(0, -1.07, 0);
    body.castShadow = true;

    // Protruding brass waist bumper + glowing hanging under-lantern
    const bumper = new THREE.Mesh(this.gBumperGeo, this.gBrassMat);
    bumper.position.set(0, -1.35, 0);
    const underLantern = new THREE.Mesh(this.gLanternGeo, this.gLanternMat);
    underLantern.position.set(0, -1.46, 0);

    cabinPivot.add(trolley, roof, chimney, steamPuff, body, bumper, underLantern);

    // Projected ground shadow gliding over terrain/lake beneath each aerial gondola
    const groundShadow = new THREE.Mesh(this.gShadowGeo, this.gShadowMat);
    groundShadow.renderOrder = 1;

    return { root, cabinPivot, roofMat, sideMat, endMat, steamPuff, groundShadow };
  }

  /** Sculpted Japanese Wasen Lotus Rowboat with recessed cedar hull, prow chōchin lantern & feathering oars! */
  private createBoatVisual() {
    const root = new THREE.Group();
    const plankTex = this.trackTex(createBoatPlankTexture());
    const hullMat = this.trackMat(new THREE.MeshLambertMaterial({ map: plankTex }));
    const darkWoodMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x5c3618 }));
    const cushionMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
    const brassMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 })
    );
    const oarMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0xd4a36a }));
    const lanternPaper = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));

    // Sculpted Wasen skiff hull: recessed floor + flared gunwale side planks + tapered upturned bow & stern!
    const hullParts: THREE.BufferGeometry[] = [];
    const floor = new THREE.BoxGeometry(1.38, 0.08, 0.62);
    floor.translate(0, 0.06, 0);
    const sideL = new THREE.BoxGeometry(1.42, 0.24, 0.08);
    sideL.rotateX(0.18);
    sideL.translate(0, 0.18, -0.34);
    const sideR = new THREE.BoxGeometry(1.42, 0.24, 0.08);
    sideR.rotateX(-0.18);
    sideR.translate(0, 0.18, 0.34);
    const transom = new THREE.BoxGeometry(0.1, 0.24, 0.66);
    transom.rotateZ(0.2);
    transom.translate(-0.72, 0.19, 0);
    const bow = new THREE.ConeGeometry(0.4, 0.56, 4);
    bow.rotateZ(-Math.PI / 2);
    bow.rotateX(Math.PI / 4);
    bow.scale(1, 0.52, 0.94);
    bow.translate(0.92, 0.22, 0);
    hullParts.push(floor, sideL, sideR, transom, bow);

    const hullGeo = this.trackGeo(mergeBufferGeometries(hullParts, false, true)!);
    for (const p of hullParts) p.dispose();
    const hull = new THREE.Mesh(hullGeo, hullMat);
    hull.castShadow = true;

    // Twin cedar thwarts + vermilion zabuton cushion
    const thwart = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.32, 0.06, 0.64)), darkWoodMat);
    thwart.position.set(-0.04, 0.24, 0);
    const frontBench = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.24, 0.06, 0.5)), darkWoodMat);
    frontBench.position.set(0.46, 0.24, 0);
    const zabuton = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.28, 0.06, 0.34)), cushionMat);
    zabuton.position.set(-0.04, 0.29, 0);

    // Curved prow lantern pole + hanging cylindrical paper chōchin lantern
    const poleV = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.022, 0.026, 0.52, 6)), brassMat);
    poleV.position.set(0.84, 0.44, 0);
    const poleArm = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.22, 0.03, 0.03)), brassMat);
    poleArm.position.set(0.94, 0.68, 0);
    const lanBody = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.095, 0.095, 0.18, 10)), lanternPaper);
    lanBody.position.set(1.02, 0.56, 0);
    const lanRimGeo = this.trackGeo(new THREE.CylinderGeometry(0.105, 0.105, 0.03, 10));
    const lanTop = new THREE.Mesh(lanRimGeo, darkWoodMat);
    lanTop.position.set(1.02, 0.66, 0);
    const lanBot = new THREE.Mesh(lanRimGeo, darkWoodMat);
    lanBot.position.set(1.02, 0.46, 0);

    // 2-Piece Hinged Oars pivoted cleanly at gunwale oarlocks!
    const buildOar = (side: -1 | 1): THREE.Group => {
      const pivot = new THREE.Group();
      pivot.position.set(0.06, 0.28, side * 0.36);
      const lock = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 6)), brassMat);
      const shaft = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.022, 0.024, 0.92, 6)), oarMat);
      shaft.rotation.x = Math.PI / 2;
      shaft.position.set(0, -0.02, side * 0.34);
      const blade = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.14, 0.025, 0.36)), oarMat);
      blade.position.set(0, -0.04, side * 0.86);
      pivot.add(lock, shaft, blade);
      return pivot;
    };
    const leftOarPivot = buildOar(-1);
    const rightOarPivot = buildOar(1);

    const riderGeo = this.trackGeo(new THREE.PlaneGeometry(0.96, 0.96));
    const riderMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    const riderMesh = new THREE.Mesh(riderGeo, riderMat);
    riderMesh.position.set(-0.04, 0.72, 0);

    // Layered water-hugging V-wake + ripple ring
    const wakeGroup = new THREE.Group();
    const wakeMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    const wakeRingGeo = this.trackGeo(new THREE.RingGeometry(0.68, 0.86, 20));
    wakeRingGeo.rotateX(-Math.PI / 2);
    const wakeRing = new THREE.Mesh(wakeRingGeo, wakeMat);
    wakeRing.renderOrder = 2;

    const finGeo = this.trackGeo(new THREE.PlaneGeometry(0.95, 0.14));
    finGeo.rotateX(-Math.PI / 2);
    const finL = new THREE.Mesh(finGeo, wakeMat);
    finL.position.set(-1.12, 0, -0.34);
    finL.rotation.y = 0.32;
    finL.renderOrder = 2;
    const finR = new THREE.Mesh(finGeo, wakeMat);
    finR.position.set(-1.12, 0, 0.34);
    finR.rotation.y = -0.32;
    finR.renderOrder = 2;
    wakeGroup.add(wakeRing, finL, finR);

    root.add(
      hull,
      thwart,
      frontBench,
      zabuton,
      poleV,
      poleArm,
      lanBody,
      lanTop,
      lanBot,
      leftOarPivot,
      rightOarPivot,
      riderMesh,
      wakeGroup
    );
    return { root, leftOarPivot, rightOarPivot, riderMesh, riderGeo, wakeGroup };
  }

  private spanYawAndY(lineIdx: number, tx: number, ty: number, segTHint?: number): { yaw: number; y: number } {
    const line = CABLE_LINES[lineIdx];
    if (!line || line.stations.length < 2) return { yaw: 0, y: CABLE_TOWER_H };
    let yaw = 0;
    let tcBest = segTHint ?? 0;
    let found = false;
    for (let i = 0; i < line.stations.length - 1; i++) {
      const a = line.stations[i]!;
      const b = line.stations[i + 1]!;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const lenSq = dx * dx + dy * dy || 1;
      const t = ((tx - a.x) * dx + (ty - a.y) * dy) / lenSq;
      if (t >= -0.03 && t <= 1.03) {
        const tc = Math.max(0, Math.min(1, t));
        const px = a.x + dx * tc;
        const py = a.y + dy * tc;
        if (Math.hypot(tx - px, ty - py) <= 1.2) {
          yaw = Math.atan2(dy, dx);
          tcBest = segTHint !== undefined ? Math.max(0, Math.min(1, segTHint)) : tc;
          found = true;
          break;
        }
      }
    }
    const t = found ? tcBest : (segTHint !== undefined ? Math.max(0, Math.min(1, segTHint)) : 0);
    return { yaw, y: CABLE_TOWER_H - 2 * t * (1 - t) * 0.84 };
  }

  update(
    nowMs: number,
    fxNowMs: number,
    dt: number,
    cameraYawRad: number,
    weather: IncidentWeather,
    tileData: TileMapData | null,
    sprites: SpriteBank,
    mySpritePath: string,
    busSystem: CampusBusSystem | null | undefined,
    transport: TransportController | null | undefined,
    busPassengers: BusPassenger[],
    cablePassengers: CablePassenger[],
    outBubbles: Extra3DBubble[]
  ): void {
    const headlightAlpha = weather === "night" ? 0.34 : weather === "scarlet" ? 0.16 : 0;
    const windowGlow = weather === "night" ? 1.05 : weather === "scarlet" ? 0.55 : 0.22;

    // 1. Update 2 high-craft 3D Campus Loop Buses
    if (busSystem) {
      const hazardBlink = Math.floor(fxNowMs / 360) % 2 === 0;
      for (let i = 0; i < busSystem.buses.length && i < this.busVisuals.length; i++) {
        const bus: LiveBus = busSystem.buses[i]!;
        const bv = this.busVisuals[i]!;
        bv.root.visible = !bus.gone;
        const wx = tileToWorldX(bus.x);
        const wz = tileToWorldZ(bus.y);
        const baseY = smoothBridgeBaseY(bus.x, bus.y, tileData);
        const bob = (bus.speed > 0.2 ? Math.sin(fxNowMs * 0.018 + i) * 0.02 : 0) + joltPx(bus, performance.now()) / 32;

        bv.root.position.set(wx, baseY + bob, wz);
        const targetYaw = dirToBusYaw(bus.dir);
        if (!bv.initedYaw) {
          bv.curYaw = targetYaw;
          bv.initedYaw = true;
        } else {
          bv.curYaw = lerpAngle(bv.curYaw, targetYaw, 1 - Math.exp(-dt * 10));
        }
        bv.root.rotation.y = bv.curYaw;
        bv.headlightCones.visible = headlightAlpha > 0.01;
        bv.headlightMat.opacity = headlightAlpha;
        for (const bm of bv.bodyMats) bm.emissiveIntensity = windowGlow;

        const stopped = bus.speed < 0.15;
        for (const fl of bv.hazardFlashers) fl.visible = stopped && hazardBlink;

        for (const w of bv.wheels) {
          w.rotation.z = -bus.wheelPhase * 1.4;
        }
        // 3-stage drifting & fading Kappa steam puffs
        for (let k = 0; k < bv.steamPuffs.length; k++) {
          const puff = bv.steamPuffs[k]!;
          const pCycle = ((fxNowMs * 0.0018) + k / 3) % 1;
          puff.position.set(-0.62 - pCycle * 0.55, 2.02 + pCycle * 0.72, 0.24);
          puff.scale.setScalar(0.55 + pCycle * 1.05);
          (puff.material as THREE.MeshBasicMaterial).opacity = (1 - pCycle) * 0.62;
        }

        let bStack = 0;
        for (const p of busPassengers) {
          if (p.busIdx === i && p.chat) {
            outBubbles.push({ wx, wy: baseY + 1.92 + bStack * 0.45, wz, speaker: p.name, text: p.chat });
            bStack++;
          }
        }
      }
    }

    const snap = transport ? transport.get3DSnapshot(nowMs) : null;
    const clockSec = snap ? snap.clockSec : fxNowMs * 0.001;

    // 2. Update 8 high-craft 3D Kappa Aerial Gondolas + gliding ground shadows + mini steam puffs
    let gIdx = 0;
    for (let li = 0; li < CABLE_LINES.length; li++) {
      for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
        const gv = this.gondolaVisuals[gIdx++]!;
        const s = sampleCableCabinAt(clockSec, li, ci);
        const wx = tileToWorldX(s.x);
        const wz = tileToWorldZ(s.y);
        const pose = this.spanYawAndY(li, s.x, s.y, s.segT);
        gv.root.position.set(wx, pose.y, wz);
        gv.root.rotation.y = pose.yaw;
        gv.cabinPivot.rotation.x = Math.sin(fxNowMs * 0.0024 + li * 1.9 + ci * 3.1) * 0.055;
        gv.cabinPivot.rotation.z = Math.cos(fxNowMs * 0.0018 + li + ci) * 0.028;
        gv.sideMat.emissiveIntensity = windowGlow;

        const pCycle = ((fxNowMs * 0.002) + li * 0.37 + ci * 0.5) % 1;
        gv.steamPuff.position.set(-0.24 - pCycle * 0.22, -0.34 + pCycle * 0.44, 0.14);
        gv.steamPuff.scale.setScalar(0.5 + pCycle * 0.9);
        (gv.steamPuff.material as THREE.MeshBasicMaterial).opacity = (1 - pCycle) * 0.5;

        const underCode = tileData ? getTileCode(tileData, Math.round(s.x), Math.round(s.y)) : "";
        const shY = underCode === "W" ? WATER_Y + 0.03 : underCode === "B" ? BRIDGE_Y + 0.02 : 0.018;
        gv.groundShadow.position.set(wx, shY, wz);

        let cStack = 0;
        for (const cp of cablePassengers) {
          if (cp.lineIdx === li && cp.cabinIdx === ci && cp.chat) {
            outBubbles.push({ wx, wy: pose.y + 0.25 + cStack * 0.45, wz, speaker: cp.name, text: cp.chat });
            cStack++;
          }
        }
      }
    }

    // Player-boarded aerial gondola
    if (this.cableMat) this.cableMat.opacity = snap?.mode === "cablecar" ? 0.95 : 0.5;
    if (snap && snap.mode === "cablecar") {
      const li = Math.max(0, snap.rideLineIdx);
      this.playerGondola.root.visible = true;
      this.playerGondola.groundShadow.visible = true;
      const wx = tileToWorldX(snap.rideCurX);
      const wz = tileToWorldZ(snap.rideCurY);
      const pose = this.spanYawAndY(li, snap.rideCurX, snap.rideCurY);
      this.playerGondola.root.position.set(wx, pose.y, wz);
      this.playerGondola.root.rotation.y = pose.yaw;
      this.playerGondola.cabinPivot.rotation.x = Math.sin(fxNowMs * 0.0028) * 0.06;
      const lineDef = CABLE_LINES[li];
      if (lineDef) {
        this.playerGondola.roofMat.color.set(lineDef.color).lerp(GONDOLA_TINT, 0.3);
      }
      this.playerGondola.sideMat.emissiveIntensity = Math.max(0.45, windowGlow);
      const pCycle = (fxNowMs * 0.0022) % 1;
      this.playerGondola.steamPuff.position.set(-0.24 - pCycle * 0.22, -0.34 + pCycle * 0.44, 0.14);
      this.playerGondola.steamPuff.scale.setScalar(0.55 + pCycle * 0.9);
      (this.playerGondola.steamPuff.material as THREE.MeshBasicMaterial).opacity = (1 - pCycle) * 0.55;
      const underCode = tileData ? getTileCode(tileData, Math.round(snap.rideCurX), Math.round(snap.rideCurY)) : "";
      this.playerGondola.groundShadow.position.set(
        wx,
        underCode === "W" ? WATER_Y + 0.03 : underCode === "B" ? BRIDGE_Y + 0.02 : 0.018,
        wz
      );
    } else {
      this.playerGondola.root.visible = false;
      this.playerGondola.groundShadow.visible = false;
    }

    // 3. Update sculpted Wasen Lotus Rowboat with hinged feathering oars!
    if (snap && snap.mode === "boat") {
      this.boatRoot.visible = true;
      const wx = tileToWorldX(snap.boatX);
      const wz = tileToWorldZ(snap.boatY);
      const bob = Math.sin(fxNowMs * 0.004) * 0.028;
      this.boatRoot.position.set(wx, WATER_Y + 0.05 + bob, wz);
      this.boatRoot.rotation.y = snap.boatHeading;
      // Forward-back rowing sweep + out-of-water feathering dip!
      const sweep = Math.sin(snap.boatOarPhase) * 0.52;
      const dip = Math.cos(snap.boatOarPhase) * 0.18;
      this.leftOarPivot.rotation.set(-dip, sweep, 0);
      this.rightOarPivot.rotation.set(dip, -sweep, 0);

      this.boatWakeGroup.position.y = -0.015 - bob;
      this.boatWakeGroup.scale.setScalar(snap.boatBoosted ? 1.38 + Math.sin(fxNowMs * 0.02) * 0.12 : 1.0);

      this.boatRiderMesh.rotation.y = cameraYawRad - snap.boatHeading;
      const ref = sprites.get(mySpritePath);
      if (ref) {
        const mat = this.textures.getLitAtlasMaterial(ref.img, "char");
        if (this.boatRiderMesh.material !== mat) this.boatRiderMesh.material = mat;
        const key = `${mySpritePath}:${ref.sx}:${ref.sy}`;
        if (this.boatRiderLastKey !== key) {
          this.textures.applyCharFrameUV(this.boatRiderGeo, ref, 1, Dir.Down);
          this.boatRiderLastKey = key;
        }
      }
    } else {
      this.boatRoot.visible = false;
    }

    // 4. Update 3D Kappa Catapult aiming arc & high-altitude parabolic flight
    if (snap && snap.mode === "catapult_aim") {
      const ox = tileToWorldX(snap.catOriginX);
      const oz = tileToWorldZ(snap.catOriginY);
      const tx = tileToWorldX(snap.targetX);
      const tz = tileToWorldZ(snap.targetY);
      const distTiles = Math.hypot(tx - ox, tz - oz);
      const peakH = Math.max(2.6, Math.min(8.5, distTiles * 0.34));
      this.arcBeadMatA.color.setHex(snap.aimGap ? 0xc084fc : snap.targetValid ? 0xfde047 : 0xf87171);
      this.arcBeadMatB.color.setHex(snap.aimGap ? 0xf43f5e : snap.targetValid ? 0x2dd4bf : 0xef4444);

      for (let i = 0; i < this.arcBeads.length; i++) {
        const t = (i + ((fxNowMs * 0.002) % 1)) / this.arcBeads.length;
        const m = this.arcBeads[i]!;
        m.visible = true;
        m.position.set(ox + (tx - ox) * t, 0.55 + 4 * peakH * t * (1 - t), oz + (tz - oz) * t);
        m.rotation.set(fxNowMs * 0.004 + i, fxNowMs * 0.005, 0);
        m.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.45);
      }

      this.reticleOuter.visible = true;
      this.reticleInner.visible = true;
      this.reticleOuter.position.set(tx, 0.048, tz);
      this.reticleInner.position.set(tx, 0.049, tz);
      this.reticleOuter.scale.setScalar(1 + Math.sin(fxNowMs * 0.01) * 0.12);
      this.reticleOuter.rotation.y = fxNowMs * 0.003;
      this.reticleMat.color.setHex(snap.aimGap ? 0xa855f7 : snap.targetValid ? 0x4ade80 : 0xef4444);
      this.flyRiderMesh.visible = false;
      this.flyShadowMesh.visible = false;
    } else if (snap && snap.mode === "catapult_fly") {
      for (const m of this.arcBeads) m.visible = false;
      this.reticleOuter.visible = false;
      this.reticleInner.visible = false;

      const fx = tileToWorldX(snap.flyCurX);
      const fz = tileToWorldZ(snap.flyCurY);
      const fy = Math.max(0.55, snap.flyCurZ / TILE_PX + 0.55);

      this.flyRiderMesh.visible = !snap.astride;
      this.flyRiderMesh.position.set(fx, fy, fz);
      this.flyRiderMesh.rotation.set(0, cameraYawRad, snap.flySpin);
      const ref = sprites.get(mySpritePath);
      if (ref) {
        const mat = this.textures.getLitAtlasMaterial(ref.img, "char");
        if (this.flyRiderMesh.material !== mat) this.flyRiderMesh.material = mat;
        const key = `${mySpritePath}:${ref.sx}:${ref.sy}`;
        if (this.flyRiderLastKey !== key) {
          if (mySpritePath.startsWith("touhou/")) this.textures.applySpriteRefUV(this.flyRiderGeo, ref);
          else this.textures.applyCharFrameUV(this.flyRiderGeo, ref, 1, Dir.Down);
          this.flyRiderLastKey = key;
        }
      }

      this.flyShadowMesh.visible = true;
      this.flyShadowMesh.position.set(fx, 0.038, fz);
      this.flyShadowMesh.scale.setScalar(Math.max(0.32, 1 - fy * 0.09));
    } else {
      for (const m of this.arcBeads) m.visible = false;
      this.reticleOuter.visible = false;
      this.reticleInner.visible = false;
      this.flyRiderMesh.visible = false;
      this.flyShadowMesh.visible = false;
    }

    // 5. Iconic 128x128 Yukari Boundary Gap dimensional tear!
    if (snap && snap.mode === "gap_warp") {
      this.gapGroup.visible = true;
      const p = snap.gapProgress;
      const gx = p < 0.5 ? snap.gapFromX : snap.gapToX;
      const gy = p < 0.5 ? snap.gapFromY : snap.gapToY;
      this.gapGroup.position.set(tileToWorldX(gx), 1.18, tileToWorldZ(gy));
      this.gapGroup.rotation.y = cameraYawRad;
      const swell = Math.sin(p * Math.PI);
      this.gapGroup.scale.setScalar(0.32 + swell * 1.05);
      this.gapHaloMesh.rotation.z = fxNowMs * 0.008;
    } else {
      this.gapGroup.visible = false;
    }
  }

  dispose(): void {
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
    for (const t of this.ownedTexs) t.dispose();
    this.ownedGeos.length = 0;
    this.ownedMats.length = 0;
    this.ownedTexs.length = 0;
  }
}
