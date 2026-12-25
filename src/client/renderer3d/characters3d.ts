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
import { RIDE_H, RIDE_MID, RIDE_W, rideCell, rideArt, rideLook, seen } from "../vehicles";
import type { TextureBridge3D } from "./textures3d";

interface CharVisualSlot {
  root: THREE.Group;
  spriteMesh: THREE.Mesh;
  spriteGeo: THREE.PlaneGeometry;
  shadowMesh: THREE.Mesh;
  accMesh: THREE.Mesh;
  /** Behind the rider, and in front. */
  rideBack: THREE.Mesh;
  rideFront: THREE.Mesh;
  rideKey: number;
  lastSprite: string;
  lastCol: number;
  lastRow: number;
  lastSx: number;
  lastSy: number;
  lastCrop: number;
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

/**
 * Everybody outdoors (us, other players and residents) as camera-facing cards, with their rides behind and in front of
 * them, and name plates and bubbles on `#game-3d-hud`.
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

      const rideBack = new THREE.Mesh(new THREE.PlaneGeometry(RIDE_W / TILE_PX, RIDE_H / TILE_PX), this.fallbackMat);
      const rideFront = new THREE.Mesh(new THREE.PlaneGeometry(RIDE_W / TILE_PX, RIDE_H / TILE_PX), this.fallbackMat);
      rideBack.castShadow = true;

      // Parasol or broom, a second card just in front of the first
      const accMesh = new THREE.Mesh(this.accGeo, this.fallbackMat);
      accMesh.visible = false;
      spriteMesh.add(accMesh);

      root.add(shadowMesh, rideBack, rideFront, spriteMesh);
      this.group.add(root);
      slot = {
        root,
        spriteMesh,
        spriteGeo,
        shadowMesh,
        accMesh,
        rideBack,
        rideFront,
        rideKey: -1,
        lastSprite: "",
        lastCol: -1,
        lastRow: -1,
        lastSx: -1,
        lastSy: -1,
        lastCrop: 0,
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
      const riding = opts.toys?.riding;
      const up = riding?.upOf(isLocal ? 0 : entitySeed) ?? 0;
      const plinth = riding?.giant?.riders.has(isLocal ? 0 : entitySeed) ? Math.max(0, Math.min(16, riding.giant.at().z / 2)) : 0;
      bounceTiles += (up - plinth) / TILE_PX;
      slot.root.scale.y *= opts.toys?.flat(isLocal ? 0 : entitySeed, now) ?? 1;

      const relDir = cameraRelativeDir(worldDir, cameraYawRad);
      let col = 1;
      const look = rideLook(vehicle);
      const crop = sitting ? 0 : look.crop;
      if (!sitting && (vehicle === 0 || look.walks) && moving && phase < 0.65) {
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
          slot.lastSy !== ref.sy ||
          slot.lastCrop !== crop
        ) {
          if (thing) this.textures.applySpriteRefUV(slot.spriteGeo, ref);
          else this.textures.applyCharFrameUV(slot.spriteGeo, ref, col, relDir, crop);
          slot.spriteMesh.scale.set(thing ? ref.w / TILE_PX / 1.06 : 1, thing ? ref.h / TILE_PX / 1.06 : 1 - crop / 32, 1);
          slot.lastSprite = spritePath;
          slot.lastCol = col;
          slot.lastRow = relDir;
          slot.lastSx = ref.sx;
          slot.lastSy = ref.sy;
          slot.lastCrop = crop;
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
      const hoverBob = hasRide && look.hover ? Math.sin(fxNowMs * 0.004 + tx) * 0.045 : 0;
      const rideLift = hasRide ? (look.lift + crop / 2) / TILE_PX : 0;
      const sitLift = sitting ? 0.18 : 0;

      slot.spriteMesh.position.y = 0.54 + extraH / 2 + bounceTiles + rideLift + hoverBob + sitLift;
      slot.shadowMesh.visible = !sitting && !perch;
      slot.shadowMesh.scale.setScalar(hasRide ? 1.28 : Math.max(0.55, 1 - bounceTiles * 0.35));

      const seat = !hasRide ? 0 : relDir === Dir.Right ? look.seat : relDir === Dir.Left ? -look.seat : 0;
      slot.spriteMesh.position.x = (cosYaw * seat) / TILE_PX;
      slot.spriteMesh.position.z = (-sinYaw * seat) / TILE_PX;
      const rideRef = hasRide ? rideArt((path) => sprites.get(path), vehicle) : null;
      slot.rideBack.visible = slot.rideFront.visible = rideRef !== null;
      if (rideRef) {
        const frame = moving && phase >= 0.5 ? 1 : 0;
        const key = vehicle * 16 + relDir * 2 + frame;
        for (const front of [false, true]) {
          const mesh = front ? slot.rideFront : slot.rideBack;
          if (slot.rideKey !== key) {
            mesh.material = this.textures.getLitAtlasMaterial(rideRef.img, "char");
            this.textures.applySpriteRefUV(mesh.geometry as THREE.PlaneGeometry, rideCell(rideRef, relDir, frame, front), relDir === Dir.Left);
          }
          const k = front ? 0.024 : -0.024;
          mesh.position.set(sinYaw * k, RIDE_MID / TILE_PX + bounceTiles + hoverBob, cosYaw * k);
          mesh.rotation.set(0, cameraYawRad, -lean);
        }
        slot.rideKey = key;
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
        const sprite = lookSprite(skins, opts.toys?.skinOf(r.id, r.skinIdx) ?? r.skinIdx);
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
      const look = lookSprite(skins, opts.toys?.skinOf(r.id, r.skinIdx) ?? r.skinIdx), sprite = opts.toys?.tanned(r.id, look) ?? look;
      placeCharacter(
        r.x,
        r.y,
        sprite,
        opts.toys ? opts.toys.dirOf(r.id, r.dir, now) : r.dir,
        r.moving,
        r.stepParity,
        r.animTime % 1,
        r.sitting ? r.vehicle : seen(r.vehicle, r.id, now, r.kit),
        r.sitting,
        opts.toys ? scale * opts.toys.sizeOf(r.id, now) : scale,
        opts.toys ? (opts.toys.hopPx(r.id, now) + (opts.toys.riding?.fx.hopPx(r.id, now) ?? 0)) / TILE_PX : 0,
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
    const hideLocal = Boolean(transport?.hidesGroundPlayer()) || Boolean(busSystem?.isRiding()) || opts.toys?.alphaOf(0, now) === 0;
    if (!hideLocal) {
      const bouncePx = (easterEggs ? easterEggs.getPlayerBouncePx(now) : 0) + (opts.toys ? opts.toys.hopPx(0, now) + (opts.toys.riding?.fx.hopPx(0, now) ?? 0) : 0);
      const mySprite = opts.toys?.tanned(0, lookSprite(skins, mySkinIdx)) ?? lookSprite(skins, mySkinIdx);
      placeCharacter(
        renderX,
        renderY,
        mySprite,
        opts.toys ? opts.toys.dirOf(0, local.dir, now) : local.dir,
        local.moving,
        local.stepParity,
        local.stepProgress,
        seen(myVehicle, 0, now),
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
    for (const s of this.pool) {
      s.rideBack.geometry.dispose();
      s.rideFront.geometry.dispose();
    }
  }
}
