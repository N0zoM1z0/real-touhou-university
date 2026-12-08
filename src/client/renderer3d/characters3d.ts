import * as THREE from "three";
import { decodeNpcBusSeat } from "../../shared/bus_schedule";
import { decodeNpcCable } from "../../shared/cable_schedule";
import { Dir, VehicleKind } from "../../shared/protocol";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import type { BusPassenger } from "../bus";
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
  rideGroup: THREE.Group;
  broomMesh: THREE.Group;
  scooterMesh: THREE.Group;
  orbMesh: THREE.Group;
  lastKey: string;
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

interface SharedRideAssets {
  geos: THREE.BufferGeometry[];
  mats: THREE.Material[];
  broomShaftGeo: THREE.BufferGeometry;
  broomTailGeo: THREE.BufferGeometry;
  broomTieGeo: THREE.BufferGeometry;
  woodMat: THREE.Material;
  strawMat: THREE.Material;
  redMat: THREE.Material;
  scooterDeckGeo: THREE.BufferGeometry;
  scooterStemGeo: THREE.BufferGeometry;
  scooterBarGeo: THREE.BufferGeometry;
  scooterWheelGeo: THREE.BufferGeometry;
  tealMat: THREE.Material;
  brassMat: THREE.Material;
  wheelMat: THREE.Material;
  orbCoreGeo: THREE.BufferGeometry;
  orbRingGeo: THREE.BufferGeometry;
  orbWhiteMat: THREE.Material;
  orbRedMat: THREE.Material;
}

function createSharedRideAssets(): SharedRideAssets {
  const broomShaftGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.25, 6);
  const broomTailGeo = new THREE.ConeGeometry(0.14, 0.42, 7);
  const broomTieGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.08, 6);
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a24, roughness: 0.8 });
  const strawMat = new THREE.MeshStandardMaterial({ color: 0xe3b85b, roughness: 0.9 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.6 });

  const scooterDeckGeo = new THREE.BoxGeometry(0.85, 0.14, 0.32);
  const scooterStemGeo = new THREE.CylinderGeometry(0.035, 0.04, 0.56, 6);
  const scooterBarGeo = new THREE.BoxGeometry(0.06, 0.06, 0.42);
  const scooterWheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 8);
  const tealMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.45, metalness: 0.3 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.65 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });

  const orbCoreGeo = new THREE.SphereGeometry(0.24, 12, 10);
  const orbRingGeo = new THREE.TorusGeometry(0.34, 0.045, 6, 18);
  const orbWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfef3c7,
    emissiveIntensity: 0.55,
    roughness: 0.2,
  });
  const orbRedMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0xef4444,
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });

  return {
    geos: [broomShaftGeo, broomTailGeo, broomTieGeo, scooterDeckGeo, scooterStemGeo, scooterBarGeo, scooterWheelGeo, orbCoreGeo, orbRingGeo],
    mats: [woodMat, strawMat, redMat, tealMat, brassMat, wheelMat, orbWhiteMat, orbRedMat],
    broomShaftGeo, broomTailGeo, broomTieGeo, woodMat, strawMat, redMat,
    scooterDeckGeo, scooterStemGeo, scooterBarGeo, scooterWheelGeo, tealMat, brassMat, wheelMat,
    orbCoreGeo, orbRingGeo, orbWhiteMat, orbRedMat,
  };
}

function buildBroomMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(a.broomShaftGeo, a.woodMat);
  shaft.rotation.z = Math.PI / 2;
  const tail = new THREE.Mesh(a.broomTailGeo, a.strawMat);
  tail.rotation.z = Math.PI / 2;
  tail.position.set(-0.62, 0, 0);
  const tie = new THREE.Mesh(a.broomTieGeo, a.redMat);
  tie.rotation.z = Math.PI / 2;
  tie.position.set(-0.42, 0, 0);
  g.add(shaft, tail, tie);
  return g;
}

function buildScooterMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const deck = new THREE.Mesh(a.scooterDeckGeo, a.tealMat);
  deck.position.set(0, 0.14, 0);
  const stem = new THREE.Mesh(a.scooterStemGeo, a.brassMat);
  stem.position.set(0.32, 0.42, 0);
  const bar = new THREE.Mesh(a.scooterBarGeo, a.brassMat);
  bar.position.set(0.32, 0.68, 0);
  const w1 = new THREE.Mesh(a.scooterWheelGeo, a.wheelMat);
  w1.rotation.x = Math.PI / 2;
  w1.position.set(-0.32, 0.11, 0);
  const w2 = new THREE.Mesh(a.scooterWheelGeo, a.wheelMat);
  w2.rotation.x = Math.PI / 2;
  w2.position.set(0.32, 0.11, 0);
  g.add(deck, stem, bar, w1, w2);
  return g;
}

function buildYinYangOrbMesh(a: SharedRideAssets): THREE.Group {
  const g = new THREE.Group();
  const core = new THREE.Mesh(a.orbCoreGeo, a.orbWhiteMat);
  const ring = new THREE.Mesh(a.orbRingGeo, a.orbRedMat);
  ring.rotation.x = Math.PI / 2;
  g.add(core, ring);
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
 * camera-relative 4-direction billboards with 3D personal rides, shadows, and razor-sharp
 * screen-projected nameplates + chat bubbles on `#game-3d-hud`.
 */
export class Characters3DLayer {
  readonly group = new THREE.Group();
  readonly busPassengers: BusPassenger[] = [];
  readonly cablePassengers: CablePassenger[] = [];

  private pool: CharVisualSlot[] = [];
  private labels: LabelEntry[] = [];
  private activeCount = 0;

  private shadowGeo = new THREE.CircleGeometry(0.34, 14);
  private shadowMat = new THREE.MeshBasicMaterial({
    color: 0x090b10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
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
      spriteMesh.position.set(0, 0.54, 0);

      const shadowMesh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
      shadowMesh.position.set(0, 0.02, 0);

      const rideGroup = new THREE.Group();
      const broomMesh = buildBroomMesh(this.rideAssets);
      const scooterMesh = buildScooterMesh(this.rideAssets);
      const orbMesh = buildYinYangOrbMesh(this.rideAssets);
      broomMesh.visible = false;
      scooterMesh.visible = false;
      orbMesh.visible = false;
      rideGroup.add(broomMesh, scooterMesh, orbMesh);

      root.add(shadowMesh, rideGroup, spriteMesh);
      this.group.add(root);
      slot = {
        root,
        spriteMesh,
        spriteGeo,
        shadowMesh,
        rideGroup,
        broomMesh,
        scooterMesh,
        orbMesh,
        lastKey: "",
      };
      this.pool.push(slot);
    }
    slot.root.visible = true;
    return slot;
  }

  private groundElevation(tx: number, ty: number, tileData: TileMapData | null): number {
    if (!tileData) return GROUND_Y;
    const rx = Math.round(tx);
    const ry = Math.round(ty);
    const code = getTileCode(tileData, rx, ry);
    if (code !== "B") return GROUND_Y;
    // Smooth ramp interpolation on bridge approach tiles bordering dry land
    const isLand = (c: string) => c !== "W" && c !== "B" && c !== "R";
    const fx = tx - rx + 0.5; // 0=west edge, 1=east edge
    const fy = ty - ry + 0.5; // 0=south edge, 1=north edge
    const nLand = isLand(getTileCode(tileData, rx, ry + 1));
    const sLand = isLand(getTileCode(tileData, rx, ry - 1));
    const wLand = isLand(getTileCode(tileData, rx - 1, ry));
    const eLand = isLand(getTileCode(tileData, rx + 1, ry));
    let factor = 1;
    if (nLand) factor = Math.min(factor, Math.max(0.08, 1 - fy));
    if (sLand) factor = Math.min(factor, Math.max(0.08, fy));
    if (wLand) factor = Math.min(factor, Math.max(0.08, fx));
    if (eLand) factor = Math.min(factor, Math.max(0.08, 1 - fx));
    return GROUND_Y + BRIDGE_Y * factor;
  }

  update(opts: RenderFrameOpts, cameraYawRad: number, fxNowMs: number): void {
    const { now, skins, sprites, entities, local, renderX, renderY, myName, mySkinIdx, myVehicle, myTyping, mySitting, dialogueOpen, transport, busSystem, easterEggs, tilemap } = opts;
    const tileData = tilemap?.getData() ?? null;
    const skinCount = Math.max(1, skins.length);

    this.activeCount = 0;
    this.labels.length = 0;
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
      thought: boolean
    ) => {
      const slot = this.allocSlot(this.activeCount++);
      const wx = tileToWorldX(tx);
      const wz = tileToWorldZ(ty);
      const baseY = this.groundElevation(tx, ty, tileData);
      slot.root.position.set(wx, baseY, wz);
      slot.root.scale.setScalar(scale);

      // Camera-relative 4-dir sprite row selection
      const relDir = cameraRelativeDir(worldDir, cameraYawRad);
      let col = 1;
      if (!sitting && vehicle === 0 && moving && phase < 0.65) {
        col = stepParity ? 2 : 0;
      }

      const ref: SpriteRef | null = sprites.get(spritePath);
      if (ref) {
        const mat = this.textures.getLitAtlasMaterial(ref.img, "char");
        if (slot.spriteMesh.material !== mat) {
          slot.spriteMesh.material = mat;
        }
        const uvKey = `${spritePath}:${col}:${relDir}:${ref.sx}:${ref.sy}`;
        if (slot.lastKey !== uvKey) {
          this.textures.applyCharFrameUV(slot.spriteGeo, ref, col, relDir);
          slot.lastKey = uvKey;
        }
      }

      // Cylindrical billboard faces camera yaw
      slot.spriteMesh.rotation.y = cameraYawRad;

      // Ride overlays & hover offsets
      const hasRide = !sitting && vehicle !== 0;
      const hoverBob = hasRide ? Math.sin(fxNowMs * 0.008 + tx) * 0.05 : 0;
      const rideLift = vehicle === 3 ? 0.34 : vehicle === 1 ? 0.28 : vehicle === 2 ? 0.2 : 0;
      const sitLift = sitting ? 0.16 : 0;

      slot.spriteMesh.position.y = 0.54 + bounceTiles + rideLift + hoverBob + sitLift;
      slot.shadowMesh.visible = !sitting;
      slot.shadowMesh.scale.setScalar(hasRide ? 1.28 : Math.max(0.55, 1 - bounceTiles * 0.35));

      slot.rideGroup.visible = hasRide;
      if (hasRide) {
        slot.rideGroup.rotation.y = dirToWorldYaw(worldDir);
        slot.broomMesh.visible = vehicle === 1;
        slot.scooterMesh.visible = vehicle === 2;
        slot.orbMesh.visible = vehicle === 3;
        if (vehicle === 1) slot.broomMesh.position.y = 0.26 + hoverBob;
        if (vehicle === 2) slot.scooterMesh.position.y = 0.04;
        if (vehicle === 3) {
          slot.orbMesh.position.y = 0.24 + hoverBob;
          slot.orbMesh.rotation.y = fxNowMs * 0.004;
        }
      }

      const ddx = tx - renderX;
      const ddy = ty - renderY;
      this.labels.push({
        wx,
        wy: baseY + 1.24 + bounceTiles + rideLift + sitLift,
        wz,
        name,
        chat,
        isLocal,
        isNpc,
        talking,
        thought,
        distSq: ddx * ddx + ddy * ddy,
      });
    };

    // 1. Remote players & NPCs (collect bus/cable-car passengers for transit3d)
    for (const r of entities.values()) {
      if (r.isNpc && r.sitting) {
        const sprite = skins[r.skinIdx % skinCount]?.sprite ?? "characters/player.png";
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

      // Frustum distance cull beyond 36 tiles from player (keeps GPU count lean)
      if (Math.abs(r.x - renderX) > 36 || Math.abs(r.y - renderY) > 36) continue;

      const age = (now - r.spawnedAt) / 180;
      const scale = age >= 1 ? 1 : 1 - Math.pow(1 - Math.max(0, age), 3);
      const sprite = skins[r.skinIdx % skinCount]?.sprite ?? "characters/player.png";
      placeCharacter(
        r.x,
        r.y,
        sprite,
        r.dir,
        r.moving,
        r.stepParity,
        r.animTime % 1,
        r.vehicle,
        r.sitting,
        scale,
        0,
        r.name,
        now < r.chatUntil ? r.chatText : "",
        false,
        r.isNpc,
        r.talking,
        r.thought
      );
    }

    // 2. Local player (hidden when inside bus / cablecar / boat / catapult flight)
    const hideLocal = Boolean(transport?.hidesGroundPlayer()) || Boolean(busSystem?.isRiding());
    if (!hideLocal) {
      const bouncePx = easterEggs ? easterEggs.getPlayerBouncePx(now) : 0;
      const mySprite = skins[mySkinIdx % skinCount]?.sprite ?? "characters/player.png";
      placeCharacter(
        renderX,
        renderY,
        mySprite,
        local.dir,
        local.moving,
        local.stepParity,
        local.stepProgress,
        myVehicle,
        mySitting,
        1,
        bouncePx / TILE_PX,
        myName,
        now < local.chatUntil ? local.chatText : "",
        true,
        false,
        dialogueOpen,
        myTyping
      );
    }

    // Hide unused pooled slots
    for (let i = this.activeCount; i < this.pool.length; i++) {
      this.pool[i]!.root.visible = false;
    }
  }

  /** Render razor-sharp screen-projected nameplates & speech bubbles on `#game-3d-hud`. */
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

    // Crowd LOD: show nameplates for local, chatting, or closest ~26 characters
    const maxDistSq = this.labels.length > 26 ? 260 : 580;

    // Pass 1: Nameplates
    ctx.font = "600 11px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < this.labels.length; i++) {
      const l = this.labels[i]!;
      if (!l.isLocal && !l.chat && l.distSq > maxDistSq) continue;
      const pt = camera3d.projectWorldToClient(l.wx, l.wy, l.wz, canvasRect);
      if (!pt.visible) continue;
      const sx = pt.x - canvasRect.left;
      const sy = pt.y - canvasRect.top;
      if (sx < -80 || sx > vw + 80 || sy < 46 || sy > vh + 20) continue;

      const tw = Math.ceil(ctx.measureText(l.name).width);
      const pw = tw + 10;
      const ph = 16;
      const bx = Math.round(sx - pw / 2);
      const by = Math.round(sy - ph / 2);

      ctx.fillStyle = l.isLocal ? "rgba(15, 23, 42, 0.82)" : "rgba(15, 23, 42, 0.68)";
      ctx.beginPath();
      ctx.roundRect(bx, by, pw, ph, 4);
      ctx.fill();
      if (l.isLocal) {
        ctx.strokeStyle = "rgba(250, 204, 21, 0.6)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = l.isLocal ? "#fef08a" : l.isNpc ? "#e0f2fe" : "#bbf7d0";
      ctx.fillText(l.name, sx, sy + 0.5);
    }

    // Pass 2: Speech & typing bubbles
    ctx.font = "600 11.5px system-ui, -apple-system, sans-serif";
    const drawBubbleBox = (sx: number, sy: number, text: string, warm = false) => {
      const trimmed = text.length > 52 ? `${text.slice(0, 51)}…` : text;
      const tw = Math.ceil(ctx.measureText(trimmed).width);
      const bw = Math.min(270, tw + 16);
      const bh = 22;
      const bx = Math.round(sx - bw / 2);
      const by = Math.round(sy - bh - 12);

      ctx.fillStyle = warm ? "rgba(255, 251, 235, 0.96)" : "rgba(255, 255, 255, 0.95)";
      ctx.strokeStyle = warm ? "#78350f" : "rgba(15, 23, 42, 0.45)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 6);
      ctx.fill();
      ctx.stroke();

      // Pointer triangle
      ctx.beginPath();
      ctx.moveTo(sx - 4, by + bh);
      ctx.lineTo(sx + 4, by + bh);
      ctx.lineTo(sx, by + bh + 5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#1c1917";
      ctx.fillText(trimmed, sx, by + bh / 2 + 0.5, bw - 10);
    };

    for (let i = 0; i < this.labels.length; i++) {
      const l = this.labels[i]!;
      const text = l.chat
        ? l.chat
        : l.thought
          ? TYPING_FRAMES[Math.floor(nowMs / 350) % 3]!
          : l.talking
            ? "💬 …"
            : "";
      if (!text) continue;
      const pt = camera3d.projectWorldToClient(l.wx, l.wy + 0.12, l.wz, canvasRect);
      if (!pt.visible) continue;
      const sx = pt.x - canvasRect.left;
      const sy = pt.y - canvasRect.top;
      if (sx < -120 || sx > vw + 120 || sy < 52 || sy > vh) continue;
      drawBubbleBox(sx, sy, text, false);
    }

    if (extraBubbles) {
      for (const b of extraBubbles) {
        const pt = camera3d.projectWorldToClient(b.wx, b.wy, b.wz, canvasRect);
        if (!pt.visible) continue;
        const sx = pt.x - canvasRect.left;
        const sy = pt.y - canvasRect.top;
        if (sx < -120 || sx > vw + 120 || sy < 52 || sy > vh) continue;
        drawBubbleBox(sx, sy, `${b.speaker}: ${b.text}`, true);
      }
    }
  }

  dispose(): void {
    for (const s of this.pool) {
      s.spriteGeo.dispose();
    }
    this.pool.length = 0;
    this.shadowGeo.dispose();
    this.shadowMat.dispose();
    this.fallbackMat.dispose();
    for (const g of this.rideAssets.geos) g.dispose();
    for (const m of this.rideAssets.mats) m.dispose();
  }
}
