import { accessoryOf, accessoryOffset, accessorySprite, dozing, PARASOL_HEADROOM, perchOf, type Accessory } from "../habits";
import * as THREE from "three";
import { disguiseOf, lookSprite } from "../../shared/toys";
import { decodeNpcBusSeat } from "../../shared/bus_schedule";
import { decodeNpcCable } from "../../shared/cable_schedule";
import { Dir, VehicleKind } from "../../shared/protocol";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import type { BusPassenger } from "../bus";
import { isUnnoticed } from "../unnoticed";
import type { RenderFrameOpts } from "../render_types";
import type { SpriteRef } from "../sprites";
import type { CablePassenger } from "../transport";
import type { Camera3DController } from "./camera3d";
import { BRIDGE_Y, cameraRelativeDir, GROUND_Y, TILE_PX, tileToWorldX, tileToWorldZ } from "./coords";
import type { TextureBridge3D } from "./textures3d";

interface CharVisualSlot {
  root: THREE.Group;
  spriteMesh: THREE.Mesh;
  spriteGeo: THREE.PlaneGeometry;
  shadowMesh: THREE.Mesh;
  accMesh: THREE.Mesh;
  rideGroup: THREE.Group;
  broomMesh: THREE.Group;
  scooterMesh: THREE.Group;
  orbMesh: THREE.Group;
  lastSprite: string;
  lastCol: number;
  lastRow: number;
  lastSx: number;
  lastSy: number;
}

interface LabelEntry {
  wx: number;
  wy: number;
  wz: number;
  name: string;
  chat: string;
  isLocal: boolean;
  isNpc: boolean;
  talking: boolean;
  thought: boolean;
  distSq: number;
}

const TYPING_FRAMES = ["✎ •", "✎ ••", "✎ •••"];

/** Crisp 64x64 procedural crimson-and-pearl Hakurei Yin-Yang (Taijitu) disc texture! */
function createYinYangTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, 64, 64);

  // Outer golden border ring
  g.fillStyle = "#f59e0b";
  g.beginPath();
  g.arc(32, 32, 30, 0, Math.PI * 2);
  g.fill();

  // Pearl-white base circle
  g.fillStyle = "#fffbeb";
  g.beginPath();
  g.arc(32, 32, 27, 0, Math.PI * 2);
  g.fill();

  // Crimson half-circle (right side)
  g.fillStyle = "#dc2626";
  g.beginPath();
  g.arc(32, 32, 27, -Math.PI / 2, Math.PI / 2);
  g.fill();

  // Upper crimson lobe + lower pearl lobe
  g.fillStyle = "#dc2626";
  g.beginPath();
  g.arc(32, 18.5, 13.5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#fffbeb";
  g.beginPath();
  g.arc(32, 45.5, 13.5, 0, Math.PI * 2);
  g.fill();

  // Contrasting eyes
  g.fillStyle = "#fffbeb";
  g.beginPath();
  g.arc(32, 18.5, 4.5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#dc2626";
  g.beginPath();
  g.arc(32, 45.5, 4.5, 0, Math.PI * 2);
  g.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

interface SharedRideAssets {
  geos: THREE.BufferGeometry[];
  mats: THREE.Material[];
  texs: THREE.Texture[];
  // Marisa's Magic Broom
  broomShaftGeo: THREE.BufferGeometry;
  broomSkirtOuterGeo: THREE.BufferGeometry;
  broomSkirtInnerGeo: THREE.BufferGeometry;
  broomBowGeo: THREE.BufferGeometry;
  broomRibbonGeo: THREE.BufferGeometry;
  broomStarGeo: THREE.BufferGeometry;
  woodMat: THREE.Material;
  strawMat: THREE.Material;
  strawDarkMat: THREE.Material;
  redMat: THREE.Material;
  goldMat: THREE.Material;
  // Nitori's Kappa Steam Scooter (vintage Vespa-steampunk!)
  scDeckGeo: THREE.BufferGeometry;
  scApronGeo: THREE.BufferGeometry;
  scCowlGeo: THREE.BufferGeometry;
  scSaddleGeo: THREE.BufferGeometry;
  scBarGeo: THREE.BufferGeometry;
  scBoilerGeo: THREE.BufferGeometry;
  scPipeGeo: THREE.BufferGeometry;
  scWheelGeo: THREE.BufferGeometry;
  scHubGeo: THREE.BufferGeometry;
  scLampGeo: THREE.BufferGeometry;
  tealMat: THREE.Material;
  leatherMat: THREE.Material;
  brassMat: THREE.Material;
  copperMat: THREE.Material;
  wheelMat: THREE.Material;
  lampMat: THREE.Material;
  tailMat: THREE.Material;
  // Hakurei Yin-Yang Hover-Orb
  orbDiscGeo: THREE.BufferGeometry;
  orbRimGeo: THREE.BufferGeometry;
  orbPearlGeo: THREE.BufferGeometry;
  orbTopMat: THREE.Material;
  orbSideMat: THREE.Material;
  orbPearlMat: THREE.Material;
}

function createSharedRideAssets(): SharedRideAssets {
  const yinYangTex = createYinYangTexture();

  // Marisa's Magic Broom
  const broomShaftGeo = new THREE.CylinderGeometry(0.032, 0.04, 1.38, 7);
  const broomSkirtOuterGeo = new THREE.ConeGeometry(0.17, 0.44, 8);
  const broomSkirtInnerGeo = new THREE.ConeGeometry(0.12, 0.5, 7);
  const broomBowGeo = new THREE.BoxGeometry(0.08, 0.14, 0.22);
  const broomRibbonGeo = new THREE.BoxGeometry(0.24, 0.04, 0.05);
  const broomStarGeo = new THREE.OctahedronGeometry(0.085, 0);
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x7c4a24 });
  const strawMat = new THREE.MeshLambertMaterial({ color: 0xe6bf65 });
  const strawDarkMat = new THREE.MeshLambertMaterial({ color: 0xb88b3b });
  const redMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.65 });

  // Nitori's Vintage Vespa-Steampunk Kappa Scooter
  const scDeckGeo = new THREE.BoxGeometry(0.76, 0.1, 0.34);
  const scApronGeo = new THREE.BoxGeometry(0.16, 0.52, 0.36);
  const scCowlGeo = new THREE.BoxGeometry(0.46, 0.26, 0.36);
  const scSaddleGeo = new THREE.BoxGeometry(0.36, 0.1, 0.26);
  const scBarGeo = new THREE.BoxGeometry(0.06, 0.06, 0.46);
  const scBoilerGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.26, 8);
  const scPipeGeo = new THREE.CylinderGeometry(0.025, 0.03, 0.28, 6);
  const scWheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.12, 10);
  const scHubGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 8);
  const scLampGeo = new THREE.SphereGeometry(0.065, 8, 6);
  const tealMat = new THREE.MeshLambertMaterial({ color: 0x0d9488 });
  const leatherMat = new THREE.MeshLambertMaterial({ color: 0x6b3a1e });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.68 });
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.38, metalness: 0.55 });
  const wheelMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  // Hakurei Yin-Yang Hover-Orb Disc + Orbiting Pearls
  const orbDiscGeo = new THREE.CylinderGeometry(0.38, 0.34, 0.1, 18);
  const orbRimGeo = new THREE.TorusGeometry(0.42, 0.032, 6, 20);
  const orbPearlGeo = new THREE.OctahedronGeometry(0.075, 0);
  const orbTopMat = new THREE.MeshStandardMaterial({
    map: yinYangTex,
    emissive: 0xfff5e0,
    emissiveMap: yinYangTex,
    emissiveIntensity: 0.32,
    roughness: 0.3,
  });
  const orbSideMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.6 });
  const orbPearlMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  return {
    geos: [
      broomShaftGeo, broomSkirtOuterGeo, broomSkirtInnerGeo, broomBowGeo, broomRibbonGeo, broomStarGeo,
      scDeckGeo, scApronGeo, scCowlGeo, scSaddleGeo, scBarGeo, scBoilerGeo, scPipeGeo, scWheelGeo, scHubGeo, scLampGeo,
      orbDiscGeo, orbRimGeo, orbPearlGeo,
    ],
    mats: [
      woodMat, strawMat, strawDarkMat, redMat, goldMat,
      tealMat, leatherMat, brassMat, copperMat, wheelMat, lampMat, tailMat,
      orbTopMat, orbSideMat, orbPearlMat,
    ],
    texs: [yinYangTex],
    broomShaftGeo, broomSkirtOuterGeo, broomSkirtInnerGeo, broomBowGeo, broomRibbonGeo, broomStarGeo,
    woodMat, strawMat, strawDarkMat, redMat, goldMat,
    scDeckGeo, scApronGeo, scCowlGeo, scSaddleGeo, scBarGeo, scBoilerGeo, scPipeGeo, scWheelGeo, scHubGeo, scLampGeo,
    tealMat, leatherMat, brassMat, copperMat, wheelMat, lampMat, tailMat,
    orbDiscGeo, orbRimGeo, orbPearlGeo, orbTopMat, orbSideMat, orbPearlMat,
  };
}

function buildBroomMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(a.broomShaftGeo, a.woodMat);
  shaft.rotation.z = Math.PI / 2;
  shaft.position.set(0.06, 0, 0);
  const skirtOuter = new THREE.Mesh(a.broomSkirtOuterGeo, a.strawMat);
  skirtOuter.rotation.z = Math.PI / 2;
  skirtOuter.position.set(-0.62, 0, 0);
  const skirtInner = new THREE.Mesh(a.broomSkirtInnerGeo, a.strawDarkMat);
  skirtInner.rotation.z = Math.PI / 2;
  skirtInner.position.set(-0.68, 0, 0);
  const bow = new THREE.Mesh(a.broomBowGeo, a.redMat);
  bow.position.set(-0.42, 0.02, 0);
  const ribL = new THREE.Mesh(a.broomRibbonGeo, a.redMat);
  ribL.position.set(-0.54, 0.04, -0.09);
  ribL.rotation.y = 0.28;
  const ribR = new THREE.Mesh(a.broomRibbonGeo, a.redMat);
  ribR.position.set(-0.54, 0.04, 0.09);
  ribR.rotation.y = -0.28;
  const star = new THREE.Mesh(a.broomStarGeo, a.goldMat);
  star.position.set(0.76, -0.04, 0);
  g.add(shaft, skirtOuter, skirtInner, bow, ribL, ribR, star);
  return g;
}

function buildScooterMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(a.scDeckGeo, a.tealMat);
  deck.position.set(0, 0.14, 0);
  const apron = new THREE.Mesh(a.scApronGeo, a.tealMat);
  apron.rotation.z = -0.22;
  apron.position.set(0.36, 0.38, 0);
  const cowl = new THREE.Mesh(a.scCowlGeo, a.tealMat);
  cowl.position.set(-0.22, 0.28, 0);
  const saddle = new THREE.Mesh(a.scSaddleGeo, a.leatherMat);
  saddle.position.set(-0.18, 0.44, 0);
  const bar = new THREE.Mesh(a.scBarGeo, a.brassMat);
  bar.position.set(0.32, 0.65, 0);
  const boiler = new THREE.Mesh(a.scBoilerGeo, a.copperMat);
  boiler.position.set(-0.48, 0.36, 0);
  const pipe = new THREE.Mesh(a.scPipeGeo, a.brassMat);
  pipe.rotation.z = 0.35;
  pipe.position.set(-0.56, 0.54, 0.1);
  const lamp = new THREE.Mesh(a.scLampGeo, a.lampMat);
  lamp.position.set(0.45, 0.52, 0);
  const tail = new THREE.Mesh(a.scLampGeo, a.tailMat);
  tail.scale.setScalar(0.7);
  tail.position.set(-0.56, 0.28, 0);

  const w1 = new THREE.Mesh(a.scWheelGeo, a.wheelMat);
  w1.rotation.x = Math.PI / 2;
  w1.position.set(-0.34, 0.13, 0);
  w1.add(new THREE.Mesh(a.scHubGeo, a.brassMat));
  const w2 = new THREE.Mesh(a.scWheelGeo, a.wheelMat);
  w2.rotation.x = Math.PI / 2;
  w2.position.set(0.36, 0.13, 0);
  w2.add(new THREE.Mesh(a.scHubGeo, a.brassMat));

  g.add(deck, apron, cowl, saddle, bar, boiler, pipe, lamp, tail, w1, w2);
  return g;
}

function buildYinYangOrbMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(a.orbDiscGeo, [a.orbSideMat, a.orbTopMat, a.orbSideMat]);
  const rim = new THREE.Mesh(a.orbRimGeo, a.redMat);
  rim.rotation.x = Math.PI / 2;
  g.add(disc, rim);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const p = new THREE.Mesh(a.orbPearlGeo, a.orbPearlMat);
    p.position.set(Math.cos(ang) * 0.54, 0.06, Math.sin(ang) * 0.54);
    g.add(p);
  }
  return g;
}

function dirToWorldYaw(dir: Dir): number {
  switch (dir) {
    case Dir.Right: return 0;
    case Dir.Left: return Math.PI;
    case Dir.Up: return Math.PI / 2;
    case Dir.Down: return -Math.PI / 2;
    default: return 0;
  }
}

/**
 * Renders all visible characters (local player + remote players + 28 Touhou NPCs) as crisp HD-2D
 * camera-relative 4-direction billboards with high-craft 3D personal rides, anti-Z-fighting depth
 * micro-offsets, and cached-width screen-projected nameplates + chat bubbles on `#game-3d-hud`.
 */
export class Characters3DLayer {
  readonly group = new THREE.Group();
  readonly busPassengers: BusPassenger[] = [];
  readonly cablePassengers: CablePassenger[] = [];

  private pool: CharVisualSlot[] = [];
  private labelPool: LabelEntry[] = [];
  private labelCount = 0;
  private activeCount = 0;
  private textWidthCache = new Map<string, number>();

  private shadowGeo = new THREE.CircleGeometry(0.34, 14);
  private shadowMat = new THREE.MeshBasicMaterial({
    color: 0x090b10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  private fallbackMat = new THREE.MeshBasicMaterial({ color: 0xf5d76e, side: THREE.DoubleSide });
  private rideAssets = createSharedRideAssets();

  constructor(private textures: TextureBridge3D) {
    this.group.name = "Characters3D";
    this.shadowGeo.rotateX(-Math.PI / 2);
  }

  private allocSlot(idx: number): CharVisualSlot {
    let slot = this.pool[idx];
    if (!slot) {
      const root = new THREE.Group();
      const spriteGeo = new THREE.PlaneGeometry(1.06, 1.06);
      const spriteMesh = new THREE.Mesh(spriteGeo, this.fallbackMat);
      spriteMesh.castShadow = true;
      spriteMesh.receiveShadow = false;
      spriteMesh.position.set(0, 0.54, 0);

      // Character ground shadow strictly at Y=0.022 (renderOrder=2, never coplanar with building shadows or doors!)
      const shadowMesh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
      shadowMesh.position.set(0, 0.022, 0);
      shadowMesh.renderOrder = 2;

      const rideGroup = new THREE.Group();
      const broomMesh = buildBroomMesh(this.rideAssets);
      const scooterMesh = buildScooterMesh(this.rideAssets);
      const orbMesh = buildYinYangOrbMesh(this.rideAssets);
      broomMesh.visible = false;
      scooterMesh.visible = false;
      orbMesh.visible = false;
      rideGroup.add(broomMesh, scooterMesh, orbMesh);

      // Parasol or broom, a second card just in front of the first
      const accMesh = new THREE.Mesh(this.accGeo, this.fallbackMat);
      accMesh.visible = false;
      spriteMesh.add(accMesh);

      root.add(shadowMesh, rideGroup, spriteMesh);
      this.group.add(root);
      slot = {
        root,
        spriteMesh,
        spriteGeo,
        shadowMesh,
        accMesh,
        rideGroup,
        broomMesh,
        scooterMesh,
        orbMesh,
        lastSprite: "",
        lastCol: -1,
        lastRow: -1,
        lastSx: -1,
        lastSy: -1,
      };
      this.pool.push(slot);
    }
    slot.root.visible = true;
    return slot;
  }

  private readonly accGeo = new THREE.PlaneGeometry(1, 1);
  private readonly accMats = new Map<Accessory, THREE.MeshBasicMaterial>();

  private accessoryMat(kind: Accessory): THREE.MeshBasicMaterial {
    let m = this.accMats.get(kind);
    if (!m) {
      const map = new THREE.CanvasTexture(accessorySprite(kind));
      map.colorSpace = THREE.SRGBColorSpace;
      map.magFilter = map.minFilter = THREE.NearestFilter;
      map.generateMipmaps = false;
      m = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide });
      this.accMats.set(kind, m);
    }
    return m;
  }

  private pushLabel(
    wx: number,
    wy: number,
    wz: number,
    name: string,
    chat: string,
    isLocal: boolean,
    isNpc: boolean,
    talking: boolean,
    thought: boolean,
    distSq: number
  ): void {
    let entry = this.labelPool[this.labelCount];
    if (!entry) {
      entry = { wx, wy, wz, name, chat, isLocal, isNpc, talking, thought, distSq };
      this.labelPool.push(entry);
    } else {
      entry.wx = wx;
      entry.wy = wy;
      entry.wz = wz;
      entry.name = name;
      entry.chat = chat;
      entry.isLocal = isLocal;
      entry.isNpc = isNpc;
      entry.talking = talking;
      entry.thought = thought;
      entry.distSq = distSq;
    }
    this.labelCount++;
  }

  private groundElevation(tx: number, ty: number, tileData: TileMapData | null): number {
    if (!tileData) return GROUND_Y;
    const rx = Math.round(tx);
    const ry = Math.round(ty);
    const code = getTileCode(tileData, rx, ry);
    if (code !== "B") return GROUND_Y;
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

  update(opts: RenderFrameOpts, cameraYawRad: number, fxNowMs: number, cullRadius = 30): void {
    const { now, skins, sprites, entities, local, renderX, renderY, myName, mySkinIdx, myVehicle, myTyping, mySitting, dialogueOpen, transport, busSystem, easterEggs, tilemap } = opts;
    const tileData = tilemap?.getData() ?? null;
    const sinYaw = Math.sin(cameraYawRad);
    const cosYaw = Math.cos(cameraYawRad);

    const sun = Boolean(opts.weather?.sunlit(now));
    this.activeCount = 0;
    this.labelCount = 0;
    this.busPassengers.length = 0;
    this.cablePassengers.length = 0;

    const placeCharacter = (
      tx: number,
      ty: number,
      spritePath: string,
      worldDir: Dir,
      moving: boolean,
      stepParity: number,
      phase: number,
      vehicle: VehicleKind,
      sitting: boolean,
      scale: number,
      bounceTiles: number,
      name: string,
      chat: string,
      isLocal: boolean,
      isNpc: boolean,
      talking: boolean,
      thought: boolean,
      entitySeed: number
    ) => {
      const slot = this.allocSlot(this.activeCount++);
      // Per-entity tiny camera-axis micro-offset (±0.02 tiles) guarantees ZERO coplanar Z-fighting
      // even when two characters sit side-by-side on the same bench or pass each other horizontally!
      const depthBias = ((entitySeed % 17) - 8) * 0.0026;
      // Seated characters shift cleanly forward (+0.14 South) onto the 3D cedar bench seat slats,
      // clear of the backrest at Z = -0.20!
      const seatZShift = sitting ? 0.14 : 0;
      let wx = tileToWorldX(tx) + sinYaw * depthBias;
      let wz = tileToWorldZ(ty) + seatZShift + cosYaw * depthBias;
      let baseY = this.groundElevation(tx, ty, tileData);
      slot.root.position.set(wx, baseY, wz);
      const perch = perchOf(spritePath, isNpc, moving);
      if (perch) {
        // Sitting on the roof edge, in front of the painted facade
        wx = tileToWorldX(perch.bx) + perch.dx / TILE_PX;
        wz = tileToWorldZ(perch.by) + 0.62;
        baseY += perch.up / TILE_PX - 0.3;
        slot.root.position.set(wx, baseY, wz);
      }
      slot.root.scale.setScalar(scale);

      const relDir = cameraRelativeDir(worldDir, cameraYawRad);
      let col = 1;
      if (!sitting && vehicle === 0 && moving && phase < 0.65) {
        col = stepParity ? 2 : 0;
      }

      const ref: SpriteRef | null = sprites.get(spritePath);
      const thing = spritePath.startsWith("touhou/");
      const extraH = thing && ref ? ref.h / TILE_PX - 1.06 : 0;
      if (ref) {
        const mat = this.textures.getLitAtlasMaterial(ref.img, "char");
        if (slot.spriteMesh.material !== mat) {
          slot.spriteMesh.material = mat;
        }
        if (
          slot.lastSprite !== spritePath ||
          slot.lastCol !== col ||
          slot.lastRow !== relDir ||
          slot.lastSx !== ref.sx ||
          slot.lastSy !== ref.sy
        ) {
          if (thing) this.textures.applySpriteRefUV(slot.spriteGeo, ref);
          else this.textures.applyCharFrameUV(slot.spriteGeo, ref, col, relDir);
          slot.spriteMesh.scale.set(thing ? ref.w / TILE_PX / 1.06 : 1, thing ? ref.h / TILE_PX / 1.06 : 1, 1);
          slot.lastSprite = spritePath;
          slot.lastCol = col;
          slot.lastRow = relDir;
          slot.lastSx = ref.sx;
          slot.lastSy = ref.sy;
        }
      }

      const lean = vehicle !== 0 && !sitting ? (opts.toys?.riding?.fx.leanOf(isLocal ? 0 : entitySeed) ?? 0) : 0;
      slot.spriteMesh.rotation.set(0, cameraYawRad, -lean);
      const acc = accessoryOf(spritePath, isNpc, moving, talking, vehicle !== 0 || sitting, sun);
      slot.accMesh.visible = acc !== null;
      if (acc) {
        const c = accessorySprite(acc);
        const at = accessoryOffset(acc, worldDir, now);
        slot.accMesh.material = this.accessoryMat(acc);
        slot.accMesh.scale.set(c.width / TILE_PX, c.height / TILE_PX, 1);
        slot.accMesh.position.set((at.x + c.width / 2) / TILE_PX, -(at.y + c.height / 2) / TILE_PX, 0.02);
      }

      const hasRide = !sitting && vehicle !== 0;
      const hoverBob = hasRide ? Math.sin(fxNowMs * 0.008 + tx) * 0.045 : 0;
      const rideLift = vehicle === 3 ? 0.34 : vehicle === 1 ? 0.28 : vehicle === 2 ? 0.24 : 0;
      const sitLift = sitting ? 0.18 : 0;

      slot.spriteMesh.position.y = 0.54 + extraH / 2 + bounceTiles + rideLift + hoverBob + sitLift;
      slot.shadowMesh.visible = !sitting && !perch;
      slot.shadowMesh.scale.setScalar(hasRide ? 1.28 : Math.max(0.55, 1 - bounceTiles * 0.35));

      slot.rideGroup.visible = hasRide;
      if (hasRide) {
        slot.rideGroup.rotation.set(0, dirToWorldYaw(worldDir), 0);
        slot.rideGroup.position.y = (opts.toys?.riding?.fx.hopPx(isLocal ? 0 : entitySeed, now) ?? 0) / TILE_PX;
        slot.broomMesh.visible = vehicle === 1;
        slot.scooterMesh.visible = vehicle === 2;
        slot.orbMesh.visible = vehicle === 3;
        if (vehicle === 1) slot.broomMesh.position.y = 0.28 + hoverBob;
        if (vehicle === 2) slot.scooterMesh.position.y = 0.02 + (moving ? Math.abs(Math.sin(fxNowMs * 0.02)) * 0.015 : 0);
        if (vehicle === 3) {
          slot.orbMesh.position.y = 0.24 + hoverBob;
          slot.orbMesh.rotation.y = fxNowMs * 0.0038;
        }
      }

      const ddx = tx - renderX;
      const ddy = ty - renderY;
      this.pushLabel(
        wx,
        baseY + 1.24 * Math.max(0.6, scale > 1 || isLocal ? scale : 1) + Math.max(0, extraH) + bounceTiles + rideLift + sitLift + (acc === "parasol" ? PARASOL_HEADROOM / TILE_PX : 0) + (opts.toys ? opts.toys.headroom(isLocal ? 0 : entitySeed) / TILE_PX : 0),
        wz,
        name,
        chat,
        isLocal,
        isNpc,
        talking,
        thought,
        ddx * ddx + ddy * ddy
      );
    };

    // 1. Remote players & NPCs
    for (const r of entities.values()) {
      if (r.isNpc && r.sitting) {
        const sprite = lookSprite(skins, r.skinIdx);
        const chat = now < r.chatUntil ? r.chatText : "";
        if (r.moving) {
          const cab = decodeNpcCable(r.vehicle, r.stepParity);
          this.cablePassengers.push({
            lineIdx: cab.lineIdx,
            cabinIdx: cab.cabinIdx,
            name: r.name,
            sprite,
            chat,
          });
        } else {
          const seat = decodeNpcBusSeat(r.vehicle, r.stepParity);
          this.busPassengers.push({
            busIdx: seat.busIdx,
            seatIdx: seat.seatIdx,
            name: r.name,
            sprite,
            chat,
          });
        }
        continue;
      }

      if (opts.toys?.isAloft(r.id)) continue;
      if (Math.abs(r.x - renderX) > cullRadius || Math.abs(r.y - renderY) > cullRadius) continue;

      const unnoticed = isUnnoticed(r.name, r.isNpc);
      if (unnoticed && (opts.unnoticedAlpha ?? 1) < 0.4) continue;
      if (opts.toys && opts.toys.alphaOf(r.id, now) < 0.3) continue;
      const age = (now - r.spawnedAt) / 180;
      const scale = age >= 1 ? 1 : 1 - Math.pow(1 - Math.max(0, age), 3);
      const sprite = lookSprite(skins, r.skinIdx);
      placeCharacter(
        r.x,
        r.y,
        sprite,
        opts.toys ? opts.toys.dirOf(r.id, r.dir, now) : r.dir,
        r.moving,
        r.stepParity,
        r.animTime % 1,
        r.vehicle,
        r.sitting,
        opts.toys ? scale * opts.toys.sizeOf(r.id, now) : scale,
        opts.toys ? opts.toys.hopPx(r.id, now) / TILE_PX : 0,
        unnoticed || disguiseOf(r.skinIdx) ? "" : r.name,
        now < r.chatUntil ? r.chatText : dozing(sprite, r.isNpc, r.moving || r.talking),
        false,
        r.isNpc,
        r.talking,
        r.thought && !unnoticed,
        r.id
      );
    }

    // 2. Local player
    const hideLocal = Boolean(transport?.hidesGroundPlayer()) || Boolean(busSystem?.isRiding());
    if (!hideLocal) {
      const bouncePx = (easterEggs ? easterEggs.getPlayerBouncePx(now) : 0) + (opts.toys ? opts.toys.hopPx(0, now) : 0);
      const mySprite = lookSprite(skins, mySkinIdx);
      placeCharacter(
        renderX,
        renderY,
        mySprite,
        opts.toys ? opts.toys.dirOf(0, local.dir, now) : local.dir,
        local.moving,
        local.stepParity,
        local.stepProgress,
        myVehicle,
        mySitting,
        opts.toys ? opts.toys.sizeOf(0, now) : 1,
        bouncePx / TILE_PX,
        myName,
        now < local.chatUntil ? local.chatText : "",
        true,
        false,
        dialogueOpen,
        myTyping,
        0
      );
    }

    for (let i = this.activeCount; i < this.pool.length; i++) {
      this.pool[i]!.root.visible = false;
    }
  }

  private measureCached(ctx: CanvasRenderingContext2D, key: string, text: string): number {
    const hit = this.textWidthCache.get(key);
    if (hit !== undefined) return hit;
    if (this.textWidthCache.size > 400) this.textWidthCache.clear();
    const w = Math.ceil(ctx.measureText(text).width);
    this.textWidthCache.set(key, w);
    return w;
  }

  /** Render crisp screen-projected nameplates & speech bubbles on `#game-3d-hud` (zero per-frame projection allocs). */
  drawHudOverlay(
    ctx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    dpr: number,
    canvasRect: DOMRect,
    camera3d: Camera3DController,
    nowMs: number,
    extraBubbles?: Array<{ wx: number; wy: number; wz: number; speaker: string; text: string }>
  ): void {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    const maxDistSq = this.labelCount > 26 ? 260 : 580;
    // The open dialogue sheet already shows what this pair is saying
    const talkOpen = document.body.classList.contains("talking");

    // Pass 1: Nameplates (cached measureText widths!)
    ctx.font = "700 12px ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < this.labelCount; i++) {
      const l = this.labelPool[i]!;
      if (!l.name) continue;
      if (!l.isLocal && !l.chat && l.distSq > maxDistSq) continue;
      const pt = camera3d.projectWorldToClientScratch(l.wx, l.wy, l.wz, canvasRect);
      if (!pt.visible) continue;
      const sx = pt.x - canvasRect.left;
      const sy = pt.y - canvasRect.top;
      if (sx < -80 || sx > vw + 80 || sy < 46 || sy > vh + 20) continue;

      ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#2b2020";
      ctx.strokeText(l.name, sx, sy + 0.5);
      ctx.fillStyle = l.isLocal ? "#fde68a" : l.isNpc ? "#fffaf0" : "#c9ecff";
      ctx.fillText(l.name, sx, sy + 0.5);
    }

    // Pass 2: Speech & typing bubbles
    ctx.font = "600 11.5px system-ui, -apple-system, sans-serif";
    const drawBubbleBox = (sx: number, sy: number, text: string) => {
      const trimmed = text.length > 52 ? `${text.slice(0, 51)}…` : text;
      const tw = this.measureCached(ctx, `b:${trimmed}`, trimmed);
      const bw = Math.min(270, tw + 16);
      const bh = 22;
      const bx = Math.round(sx - bw / 2);
      const by = Math.round(sy - bh - 12);

      ctx.fillStyle = "#f7efdc";
      ctx.strokeStyle = "#2b2020";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(sx - 4, by + bh);
      ctx.lineTo(sx + 4, by + bh);
      ctx.lineTo(sx, by + bh + 5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1c1917";
      ctx.fillText(trimmed, sx, by + bh / 2 + 0.5, bw - 10);
    };

    for (let i = 0; i < this.labelCount; i++) {
      const l = this.labelPool[i]!;
      const text = l.chat
        ? l.chat
        : l.thought
          ? TYPING_FRAMES[Math.floor(nowMs / 350) % 3]!
          : l.talking && !(talkOpen && (l.isLocal || (l.isNpc && l.distSq < 12)))
            ? "•••"
            : "";
      if (!text) continue;
      const pt = camera3d.projectWorldToClientScratch(l.wx, l.wy + 0.12, l.wz, canvasRect);
      if (!pt.visible) continue;
      const sx = pt.x - canvasRect.left;
      const sy = pt.y - canvasRect.top;
      if (sx < -120 || sx > vw + 120 || sy < 52 || sy > vh) continue;
      drawBubbleBox(sx, sy, text);
    }

    if (extraBubbles) {
      for (let i = 0; i < extraBubbles.length; i++) {
        const b = extraBubbles[i]!;
        const pt = camera3d.projectWorldToClientScratch(b.wx, b.wy, b.wz, canvasRect);
        if (!pt.visible) continue;
        const sx = pt.x - canvasRect.left;
        const sy = pt.y - canvasRect.top;
        if (sx < -120 || sx > vw + 120 || sy < 52 || sy > vh) continue;
        drawBubbleBox(sx, sy, `${b.speaker}: ${b.text}`);
      }
    }
  }

  dispose(): void {
    for (const s of this.pool) {
      s.spriteGeo.dispose();
    }
    this.pool.length = 0;
    this.shadowGeo.dispose();
    this.accGeo.dispose();
    for (const m of this.accMats.values()) {
      m.map?.dispose();
      m.dispose();
    }
    this.shadowMat.dispose();
    this.fallbackMat.dispose();
    for (const g of this.rideAssets.geos) g.dispose();
    for (const m of this.rideAssets.mats) m.dispose();
    for (const t of this.rideAssets.texs) t.dispose();
  }
}
