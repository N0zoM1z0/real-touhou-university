import * as THREE from "three";
import {
  CABINS_PER_LINE,
  CABLE_LINES,
  sampleCableCabinAt,
} from "../../shared/cable_schedule";
import { Dir } from "../../shared/protocol";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import type { BusPassenger, CampusBusSystem, LiveBus } from "../bus";
import type { SpriteBank } from "../sprites";
import type { CablePassenger, TransportController } from "../transport";
import type { IncidentWeather } from "../weather";
import { BRIDGE_Y, CABLE_TOWER_H, GROUND_Y, TILE_PX, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";
import type { Extra3DBubble } from "./index";
import type { TextureBridge3D } from "./textures3d";

interface Bus3DVisual {
  root: THREE.Group;
  wheels: THREE.Mesh[];
  headlightCones: THREE.Group;
  headlightMat: THREE.MeshBasicMaterial;
  winMat: THREE.MeshStandardMaterial;
  steamPuff: THREE.Mesh | null;
  curYaw: number;
  initedYaw: boolean;
}

interface Gondola3DVisual {
  root: THREE.Group;
  cabinPivot: THREE.Group;
  roofMat: THREE.MeshStandardMaterial;
  windowMat: THREE.MeshStandardMaterial;
}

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

/** Crisp 16-bit cedar & mullioned window texture for miniature aerial gondolas. */
function createGondolaSideTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 48;
  c.height = 32;
  const g = c.getContext("2d")!;
  // Cedar timber frame
  g.fillStyle = "#5c3317";
  g.fillRect(0, 0, 48, 32);
  // Lower cedar plank panels
  g.fillStyle = "#854d1e";
  g.fillRect(2, 17, 44, 13);
  g.fillStyle = "#6b3b16";
  for (let x = 6; x < 46; x += 6) g.fillRect(x, 17, 1, 13);
  // Brass waistline trim
  g.fillStyle = "#d97706";
  g.fillRect(1, 15, 46, 2);
  // 3 warm panoramic window panes separated by dark mullions
  g.fillStyle = "#fef3c7";
  g.fillRect(4, 3, 11, 10);
  g.fillRect(18, 3, 12, 10);
  g.fillRect(33, 3, 11, 10);
  // Subtle glass reflection highlight
  g.fillStyle = "#ffffff";
  g.fillRect(5, 4, 3, 4);
  g.fillRect(19, 4, 3, 4);
  g.fillRect(34, 4, 3, 4);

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
 * Renders all Gensokyo Sea-Land-Air 3D Transport systems:
 *  - 2 Vintage 3D Japanese Commuter Buses (`Hakurei #1` & `Kappa #2`) + soft gradient Night headlights
 *  - 4 Elevated 3D Kappa Aerial Steam Cable Car Lines (3D steel tube cables + 8 miniature cedar-and-brass gondolas)
 *  - 3D Misty Lake Lotus Rowboat with animated oars & water-hugging wake (gliding under Vermilion Bridges!)
 *  - 3D Kappa Catapult parabolic aiming arc, target reticle & high-altitude spinning flight
 *  - 3D Yukari Boundary Gap Warp swirl ring
 */
export class Transit3DLayer {
  readonly group = new THREE.Group();

  private busesGroup = new THREE.Group();
  private cablesGroup = new THREE.Group();
  private gondolasGroup = new THREE.Group();
  private boatGroup = new THREE.Group();
  private catapultGroup = new THREE.Group();
  private gapGroup = new THREE.Group();

  private busVisuals: Bus3DVisual[] = [];
  private gondolaVisuals: Gondola3DVisual[] = [];
  private playerGondola: Gondola3DVisual;

  // Shared gondola geometries & textures (zero per-cabin duplication!)
  private gondolaSideTex: THREE.CanvasTexture;
  private headlightFadeTex: THREE.CanvasTexture;
  private gPulleyGeo: THREE.BufferGeometry;
  private gWheelGeo: THREE.BufferGeometry;
  private gHangerGeo: THREE.BufferGeometry;
  private gRoofGeo: THREE.BufferGeometry;
  private gBodyGeo: THREE.BufferGeometry;
  private gBrassMat: THREE.MeshStandardMaterial;

  // Rowboat meshes
  private boatRoot: THREE.Group;
  private leftOar: THREE.Mesh;
  private rightOar: THREE.Mesh;
  private boatRiderMesh: THREE.Mesh;
  private boatRiderGeo: THREE.PlaneGeometry;
  private boatWakeRing: THREE.Mesh;
  private boatRiderLastKey = "";

  // Catapult aim arc & flying rider
  private arcBeads: THREE.Mesh[] = [];
  private arcBeadMat: THREE.MeshBasicMaterial;
  private reticleRing: THREE.Mesh;
  private reticleMat: THREE.MeshBasicMaterial;
  private flyRiderMesh: THREE.Mesh;
  private flyRiderGeo: THREE.PlaneGeometry;
  private flyShadowMesh: THREE.Mesh;
  private flyRiderLastKey = "";

  // Yukari Gap warp ring
  private gapRingOuter: THREE.Mesh;
  private gapRingInner: THREE.Mesh;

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

    this.gondolaSideTex = this.trackTex(createGondolaSideTexture());
    this.headlightFadeTex = this.trackTex(createHeadlightFadeTexture());

    // Shared miniature gondola parts (compact 0.84 x 0.64 footprint so Scenic views stay diorama-proportioned!)
    this.gPulleyGeo = this.trackGeo(new THREE.BoxGeometry(0.28, 0.1, 0.12));
    this.gWheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 8));
    this.gWheelGeo.rotateX(Math.PI / 2);
    this.gHangerGeo = this.trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 6));
    this.gRoofGeo = this.trackGeo(new THREE.CylinderGeometry(0.32, 0.56, 0.18, 4));
    this.gRoofGeo.rotateY(Math.PI / 4);
    this.gBodyGeo = this.trackGeo(new THREE.BoxGeometry(0.84, 0.62, 0.62));
    this.gBrassMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 })
    );

    // 1. Build 2 stylized 3D retro Japanese commuter buses
    this.busVisuals.push(this.createBusVisual("hakurei"));
    this.busVisuals.push(this.createBusVisual("kappa"));
    for (const bv of this.busVisuals) this.busesGroup.add(bv.root);

    // 2. Build all 4 elevated 3D catenary steel cable spans across the 13 towers
    this.buildCableLines();

    // 3. Build 8 continuously running aerial gondolas + 1 player-boarded gondola
    const totalCabins = CABLE_LINES.length * CABINS_PER_LINE;
    for (let i = 0; i < totalCabins; i++) {
      // Soften bright line colors into vintage painted cedar-roof hues
      const raw = new THREE.Color(CABLE_LINES[Math.floor(i / CABINS_PER_LINE)]!.color);
      raw.lerp(new THREE.Color(0x4a3525), 0.35);
      const gv = this.createGondolaVisual(raw.getHex());
      this.gondolaVisuals.push(gv);
      this.gondolasGroup.add(gv.root);
    }
    this.playerGondola = this.createGondolaVisual(0xb45309);
    this.playerGondola.root.visible = false;
    this.gondolasGroup.add(this.playerGondola.root);

    // 4. Build 3D Misty Lake Lotus Rowboat
    const boatBuilt = this.createBoatVisual();
    this.boatRoot = boatBuilt.root;
    this.leftOar = boatBuilt.leftOar;
    this.rightOar = boatBuilt.rightOar;
    this.boatRiderMesh = boatBuilt.riderMesh;
    this.boatRiderGeo = boatBuilt.riderGeo;
    this.boatWakeRing = boatBuilt.wakeRing;
    this.boatRoot.visible = false;
    this.boatGroup.add(this.boatRoot);

    // 5. Build 3D Catapult parabolic arc beads, landing reticle & flying player sprite
    const beadGeo = this.trackGeo(new THREE.SphereGeometry(0.13, 8, 6));
    this.arcBeadMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfde047 }));
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(beadGeo, this.arcBeadMat);
      m.visible = false;
      this.arcBeads.push(m);
      this.catapultGroup.add(m);
    }
    const retGeo = this.trackGeo(new THREE.RingGeometry(0.42, 0.65, 24));
    retGeo.rotateX(-Math.PI / 2);
    this.reticleMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0x4ade80, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.reticleRing = new THREE.Mesh(retGeo, this.reticleMat);
    this.reticleRing.visible = false;
    this.catapultGroup.add(this.reticleRing);

    this.flyRiderGeo = this.trackGeo(new THREE.PlaneGeometry(1.15, 1.15));
    const flyFallback = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide }));
    this.flyRiderMesh = new THREE.Mesh(this.flyRiderGeo, flyFallback);
    this.flyRiderMesh.visible = false;
    this.catapultGroup.add(this.flyRiderMesh);

    const shGeo = this.trackGeo(new THREE.CircleGeometry(0.45, 16));
    shGeo.rotateX(-Math.PI / 2);
    const shMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0x090b10, transparent: true, opacity: 0.35, depthWrite: false })
    );
    this.flyShadowMesh = new THREE.Mesh(shGeo, shMat);
    this.flyShadowMesh.visible = false;
    this.catapultGroup.add(this.flyShadowMesh);

    // 6. Yukari Gap swirl rings
    const gOuterGeo = this.trackGeo(new THREE.TorusGeometry(0.85, 0.14, 10, 24));
    const gOuterMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0x7e22ce, transparent: true, opacity: 0.88 })
    );
    this.gapRingOuter = new THREE.Mesh(gOuterGeo, gOuterMat);
    const gInnerGeo = this.trackGeo(new THREE.TorusGeometry(0.55, 0.08, 8, 20));
    const gInnerMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.92 })
    );
    this.gapRingInner = new THREE.Mesh(gInnerGeo, gInnerMat);
    this.gapGroup.add(this.gapRingOuter, this.gapRingInner);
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
    const isHakurei = livery === "hakurei";

    const lowerMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: isHakurei ? 0xc8282b : 0x0f766e, roughness: 0.52, metalness: 0.15 })
    );
    const upperMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: isHakurei ? 0xfaf3e0 : 0xe2e8f0, roughness: 0.65 })
    );
    const roofMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: isHakurei ? 0x991b1b : 0x115e59, roughness: 0.55 })
    );
    const winMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.35,
        roughness: 0.2,
      })
    );
    const mullionMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x3f2e21, roughness: 0.75 }));
    const wheelMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 }));
    const brassMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 })
    );

    const lower = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.3, 0.58, 1.14)), lowerMat);
    lower.position.set(0, 0.52, 0);
    lower.castShadow = true;
    lower.receiveShadow = true;
    root.add(lower);

    const upper = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.22, 0.54, 1.08)), upperMat);
    upper.position.set(-0.02, 1.06, 0);
    upper.castShadow = true;
    root.add(upper);

    // Panoramic warm-glowing windows + dark window mullions
    const winBand = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.98, 0.34, 1.11)), winMat);
    winBand.position.set(0.02, 1.08, 0);
    root.add(winBand);

    const mullionGeo = this.trackGeo(new THREE.BoxGeometry(0.06, 0.36, 1.13));
    for (const mx of [-0.52, 0.02, 0.56]) {
      const mul = new THREE.Mesh(mullionGeo, mullionMat);
      mul.position.set(mx, 1.08, 0);
      root.add(mul);
    }

    const frontWin = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.08, 0.38, 0.9)), winMat);
    frontWin.position.set(1.1, 1.08, 0);
    root.add(frontWin);

    const roof = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.24, 0.14, 1.12)), roofMat);
    roof.position.set(-0.02, 1.4, 0);
    roof.castShadow = true;
    root.add(roof);

    const crest = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 10)), brassMat);
    crest.rotation.z = Math.PI / 2;
    crest.position.set(1.16, 0.58, 0);
    root.add(crest);

    const lampMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    const lampGeo = this.trackGeo(new THREE.SphereGeometry(0.085, 8, 6));
    const l1 = new THREE.Mesh(lampGeo, lampMat);
    l1.position.set(1.15, 0.45, -0.36);
    const l2 = new THREE.Mesh(lampGeo, lampMat);
    l2.position.set(1.15, 0.45, 0.36);
    root.add(l1, l2);

    // Soft longitudinal-gradient headlight cones (no hard paper cutoff!)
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
    c1.position.set(2.62, 0.36, -0.34);
    c1.rotation.z = -0.07;
    const c2 = new THREE.Mesh(coneGeo, headlightMat);
    c2.position.set(2.62, 0.36, 0.34);
    c2.rotation.z = -0.07;
    headlightCones.add(c1, c2);
    headlightCones.visible = false;
    root.add(headlightCones);

    let steamPuff: THREE.Mesh | null = null;
    if (!isHakurei) {
      const stack = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.08, 0.1, 0.44, 8)), brassMat);
      stack.position.set(-0.62, 1.65, 0.24);
      root.add(stack);
      const puffMat = this.trackMat(
        new THREE.MeshBasicMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.68 })
      );
      steamPuff = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.16, 8, 6)), puffMat);
      steamPuff.position.set(-0.62, 1.98, 0.24);
      root.add(steamPuff);
    }

    const wheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 10));
    wheelGeo.rotateX(Math.PI / 2);
    const wheels: THREE.Mesh[] = [];
    for (const [wx, wz] of [
      [-0.7, -0.54],
      [-0.7, 0.54],
      [0.7, -0.54],
      [0.7, 0.54],
    ]) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.22, wz);
      root.add(w);
      wheels.push(w);
    }

    return { root, wheels, headlightCones, headlightMat, winMat, steamPuff, curYaw: 0, initedYaw: false };
  }

  private buildCableLines(): void {
    const cableMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.65 })
    );
    for (const line of CABLE_LINES) {
      for (let i = 0; i < line.stations.length - 1; i++) {
        const a = line.stations[i]!;
        const b = line.stations[i + 1]!;
        const ax = tileToWorldX(a.x);
        const az = tileToWorldZ(a.y);
        const bx = tileToWorldX(b.x);
        const bz = tileToWorldZ(b.y);
        const midX = (ax + bx) * 0.5;
        const midZ = (az + bz) * 0.5;
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(ax, CABLE_TOWER_H, az),
          new THREE.Vector3(midX, CABLE_TOWER_H - 0.84, midZ),
          new THREE.Vector3(bx, CABLE_TOWER_H, bz)
        );
        const tubeGeo = this.trackGeo(new THREE.TubeGeometry(curve, 14, 0.022, 4, false));
        this.cablesGroup.add(new THREE.Mesh(tubeGeo, cableMat));
      }
    }
  }

  private createGondolaVisual(roofHex: number): Gondola3DVisual {
    const root = new THREE.Group();
    const cabinPivot = new THREE.Group();
    root.add(cabinPivot);

    const roofMat = this.trackMat(new THREE.MeshStandardMaterial({ color: roofHex, roughness: 0.65 }));
    const windowMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        map: this.gondolaSideTex,
        emissive: 0xfbbf24,
        emissiveMap: this.gondolaSideTex,
        emissiveIntensity: 0.22,
        roughness: 0.65,
      })
    );

    const pulley = new THREE.Mesh(this.gPulleyGeo, this.gBrassMat);
    pulley.position.set(0, 0.03, 0);
    const wheel = new THREE.Mesh(this.gWheelGeo, this.gBrassMat);
    wheel.position.set(0, 0.07, 0);
    const hanger = new THREE.Mesh(this.gHangerGeo, this.gBrassMat);
    hanger.position.set(0, -0.32, 0);

    // Pitched vintage roof + pixel-textured cedar & mullioned window cabin
    const roof = new THREE.Mesh(this.gRoofGeo, roofMat);
    roof.scale.set(1.25, 1, 0.96);
    roof.position.set(0, -0.68, 0);
    const body = new THREE.Mesh(this.gBodyGeo, windowMat);
    body.position.set(0, -1.06, 0);
    body.castShadow = true;

    cabinPivot.add(pulley, wheel, hanger, roof, body);
    return { root, cabinPivot, roofMat, windowMat };
  }

  private createBoatVisual() {
    const root = new THREE.Group();
    const woodMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.82 }));
    const darkWoodMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x5c3a1e, roughness: 0.88 }));
    const oarMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0xc89b60, roughness: 0.75 }));
    const lanternMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xfef08a }));

    const hull = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.45, 0.24, 0.72)), woodMat);
    hull.position.set(0, 0.12, 0);
    hull.castShadow = true;
    const bow = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(0.38, 0.48, 4)), woodMat);
    bow.rotation.z = -Math.PI / 2;
    bow.rotation.x = Math.PI / 4;
    bow.position.set(0.95, 0.14, 0);
    const bench = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.32, 0.08, 0.64)), darkWoodMat);
    bench.position.set(0, 0.25, 0);
    const bowLantern = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.11, 8, 6)), lanternMat);
    bowLantern.position.set(0.92, 0.42, 0);

    const oarGeo = this.trackGeo(new THREE.BoxGeometry(0.08, 0.05, 1.05));
    const leftOar = new THREE.Mesh(oarGeo, oarMat);
    leftOar.position.set(0.05, 0.22, -0.58);
    const rightOar = new THREE.Mesh(oarGeo, oarMat);
    rightOar.position.set(0.05, 0.22, 0.58);

    const riderGeo = this.trackGeo(new THREE.PlaneGeometry(0.96, 0.96));
    const riderMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    const riderMesh = new THREE.Mesh(riderGeo, riderMat);
    riderMesh.position.set(0, 0.68, 0);

    const wakeGeo = this.trackGeo(new THREE.RingGeometry(0.68, 0.92, 20));
    wakeGeo.rotateX(-Math.PI / 2);
    const wakeMat = this.trackMat(
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.45, depthWrite: false })
    );
    const wakeRing = new THREE.Mesh(wakeGeo, wakeMat);
    wakeRing.position.set(0, -0.02, 0);

    root.add(hull, bow, bench, bowLantern, leftOar, rightOar, riderMesh, wakeRing);
    return { root, leftOar, rightOar, riderMesh, riderGeo, wakeRing };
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
    const headlightAlpha = weather === "night" ? 0.32 : weather === "scarlet" ? 0.16 : 0;

    // 1. Update 2 live 3D Campus Loop Buses (with smooth bridge ramp interpolation!)
    if (busSystem) {
      for (let i = 0; i < busSystem.buses.length && i < this.busVisuals.length; i++) {
        const bus: LiveBus = busSystem.buses[i]!;
        const bv = this.busVisuals[i]!;
        const wx = tileToWorldX(bus.x);
        const wz = tileToWorldZ(bus.y);
        const baseY = smoothBridgeBaseY(bus.x, bus.y, tileData);
        const bob = bus.speed > 0.2 ? Math.sin(fxNowMs * 0.018 + i) * 0.02 : 0;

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
        bv.winMat.emissiveIntensity = weather === "night" ? 0.95 : weather === "scarlet" ? 0.55 : 0.25;

        for (const w of bv.wheels) {
          w.rotation.z = -bus.wheelPhase * 1.4;
        }
        if (bv.steamPuff) {
          const pCycle = (fxNowMs * 0.0028) % 1;
          bv.steamPuff.position.y = 1.92 + pCycle * 0.56;
          bv.steamPuff.scale.setScalar(0.6 + pCycle * 0.85);
          (bv.steamPuff.material as THREE.MeshBasicMaterial).opacity = (1 - pCycle) * 0.68;
        }

        // Stack multiple onboard passenger speech bubbles cleanly above the bus roof
        let bStack = 0;
        for (const p of busPassengers) {
          if (p.busIdx === i && p.chat) {
            outBubbles.push({ wx, wy: baseY + 1.85 + bStack * 0.45, wz, speaker: p.name, text: p.chat });
            bStack++;
          }
        }
      }
    }

    const snap = transport ? transport.get3DSnapshot(nowMs) : null;
    const clockSec = snap ? snap.clockSec : fxNowMs * 0.001;

    // 2. Update 8 continuously running 3D Kappa Aerial Cable Car Gondolas aligned with cable span tangent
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
        gv.cabinPivot.rotation.x = Math.sin(fxNowMs * 0.0024 + li * 1.9 + ci * 3.1) * 0.06;
        gv.cabinPivot.rotation.z = Math.cos(fxNowMs * 0.0018 + li + ci) * 0.03;
        gv.windowMat.emissiveIntensity = weather === "night" ? 0.95 : weather === "scarlet" ? 0.45 : 0.18;

        let cStack = 0;
        for (const cp of cablePassengers) {
          if (cp.lineIdx === li && cp.cabinIdx === ci && cp.chat) {
            outBubbles.push({ wx, wy: pose.y + 0.25 + cStack * 0.45, wz, speaker: cp.name, text: cp.chat });
            cStack++;
          }
        }
      }
    }

    // Player-boarded aerial gondola (tinted to match the boarded cable line!)
    if (snap && snap.mode === "cablecar") {
      const li = Math.max(0, snap.rideLineIdx);
      this.playerGondola.root.visible = true;
      const wx = tileToWorldX(snap.rideCurX);
      const wz = tileToWorldZ(snap.rideCurY);
      const pose = this.spanYawAndY(li, snap.rideCurX, snap.rideCurY);
      this.playerGondola.root.position.set(wx, pose.y, wz);
      this.playerGondola.root.rotation.y = pose.yaw;
      this.playerGondola.cabinPivot.rotation.x = Math.sin(fxNowMs * 0.0028) * 0.065;
      const lineDef = CABLE_LINES[li];
      if (lineDef) {
        this.playerGondola.roofMat.color.set(lineDef.color).lerp(new THREE.Color(0x4a3525), 0.3);
      }
      this.playerGondola.windowMat.emissiveIntensity = weather === "night" ? 1.1 : 0.45;
    } else {
      this.playerGondola.root.visible = false;
    }

    // 3. Update 3D Misty Lake Lotus Rowboat (wake pinned cleanly to water surface!)
    if (snap && snap.mode === "boat") {
      this.boatRoot.visible = true;
      const wx = tileToWorldX(snap.boatX);
      const wz = tileToWorldZ(snap.boatY);
      const bob = Math.sin(fxNowMs * 0.004) * 0.03;
      this.boatRoot.position.set(wx, WATER_Y + 0.05 + bob, wz);
      this.boatRoot.rotation.y = snap.boatHeading;
      const oarSwing = Math.sin(snap.boatOarPhase) * 0.52;
      this.leftOar.rotation.y = oarSwing;
      this.rightOar.rotation.y = -oarSwing;
      this.boatWakeRing.position.y = -0.03 - bob;
      this.boatWakeRing.scale.setScalar(snap.boatBoosted ? 1.45 + Math.sin(fxNowMs * 0.02) * 0.15 : 1.05);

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
      this.arcBeadMat.color.setHex(snap.targetValid ? 0xfde047 : 0xf87171);

      for (let i = 0; i < this.arcBeads.length; i++) {
        const t = (i + ((fxNowMs * 0.002) % 1)) / this.arcBeads.length;
        const m = this.arcBeads[i]!;
        m.visible = true;
        m.position.set(ox + (tx - ox) * t, 0.55 + 4 * peakH * t * (1 - t), oz + (tz - oz) * t);
        m.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.45);
      }

      this.reticleRing.visible = true;
      this.reticleRing.position.set(tx, 0.06, tz);
      this.reticleRing.scale.setScalar(1 + Math.sin(fxNowMs * 0.01) * 0.12);
      this.reticleMat.color.setHex(snap.targetValid ? 0x4ade80 : 0xef4444);
      this.flyRiderMesh.visible = false;
      this.flyShadowMesh.visible = false;
    } else if (snap && snap.mode === "catapult_fly") {
      for (const m of this.arcBeads) m.visible = false;
      this.reticleRing.visible = false;

      const fx = tileToWorldX(snap.flyCurX);
      const fz = tileToWorldZ(snap.flyCurY);
      const fy = Math.max(0.55, snap.flyCurZ / TILE_PX + 0.55);

      this.flyRiderMesh.visible = true;
      this.flyRiderMesh.position.set(fx, fy, fz);
      this.flyRiderMesh.rotation.set(0, cameraYawRad, snap.flySpin);
      const ref = sprites.get(mySpritePath);
      if (ref) {
        const mat = this.textures.getLitAtlasMaterial(ref.img, "char");
        if (this.flyRiderMesh.material !== mat) this.flyRiderMesh.material = mat;
        const key = `${mySpritePath}:${ref.sx}:${ref.sy}`;
        if (this.flyRiderLastKey !== key) {
          this.textures.applyCharFrameUV(this.flyRiderGeo, ref, 1, Dir.Down);
          this.flyRiderLastKey = key;
        }
      }

      this.flyShadowMesh.visible = true;
      this.flyShadowMesh.position.set(fx, 0.03, fz);
      this.flyShadowMesh.scale.setScalar(Math.max(0.32, 1 - fy * 0.09));
    } else {
      for (const m of this.arcBeads) m.visible = false;
      this.reticleRing.visible = false;
      this.flyRiderMesh.visible = false;
      this.flyShadowMesh.visible = false;
    }

    // 5. Yukari Boundary Gap Warp swirl ring
    if (snap && snap.mode === "gap_warp") {
      this.gapGroup.visible = true;
      const p = snap.gapProgress;
      const gx = p < 0.5 ? snap.gapFromX : snap.gapToX;
      const gy = p < 0.5 ? snap.gapFromY : snap.gapToY;
      this.gapGroup.position.set(tileToWorldX(gx), 1.15, tileToWorldZ(gy));
      this.gapGroup.rotation.y = cameraYawRad;
      const swell = Math.sin(p * Math.PI);
      this.gapGroup.scale.setScalar(0.35 + swell * 1.15);
      this.gapRingOuter.rotation.z = fxNowMs * 0.008;
      this.gapRingInner.rotation.z = -fxNowMs * 0.013;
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
