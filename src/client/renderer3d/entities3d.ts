import * as THREE from "three";
import { allInteriorDoors, INTERIORS, interiorsVersion } from "../../shared/interiors";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import type { SortedPlacement } from "../renderer";
import type { SpriteBank, SpriteRef } from "../sprites";
import { GROUND_Y, TILE_PX, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";
import type { TextureBridge3D } from "./textures3d";

interface BillboardPropEntry {
  mesh: THREE.Mesh;
  baseY: number;
  bobs: boolean;
  phase: number;
  flat: boolean;
}

export interface LanternLightAnchor {
  x: number;
  y: number;
  z: number;
  color: number;
  intensity: number;
  kind: "lantern" | "bonfire" | "cauldron" | "vending" | "stall";
}

export type LandmarkBuilderFn = (
  ent: SortedPlacement,
  wx: number,
  baseY: number,
  wz: number,
  spriteRef: SpriteRef | null,
  textures: TextureBridge3D
) => THREE.Object3D | null;

function isWaterBobbing(sp?: string): boolean {
  return Boolean(
    sp && (sp.endsWith("lotus_boat.png") || sp.endsWith("ice_floe.png") || sp.endsWith("yukari_gap_rift.png"))
  );
}

function isFlatGroundProp(sp?: string): boolean {
  return Boolean(
    sp &&
      (sp.endsWith("ice_floe.png") ||
        sp.endsWith("lotus_boat.png") ||
        sp.endsWith("geyser_vent.png"))
  );
}

function isOpenAirStructure(sp?: string): boolean {
  return Boolean(
    sp &&
      (sp.endsWith("floating_torii.png") ||
        sp.endsWith("palanquin_anchor.png") ||
        sp.endsWith("dragon_statue.png") ||
        sp.endsWith("hisoutensoku_statue.png") ||
        sp.endsWith("hakurei_onsen.png") ||
        sp.endsWith("sunflower_arbor.png") ||
        sp.endsWith("festival_yagura.png") ||
        sp.endsWith("saigyou_gazebo.png") ||
        sp.endsWith("myouren_bell_pavilion.png") ||
        sp.endsWith("scarlet_gatehouse.png"))
  );
}

function isFixedFacingProp(sp?: string): boolean {
  return Boolean(
    sp &&
      (sp.endsWith("wooden_bench.png") ||
        sp.endsWith("torii_gate.png") ||
        sp.endsWith("garden_fence.png") ||
        sp.endsWith("festival_dango_stall.png") ||
        sp.endsWith("kingyo_stall.png") ||
        sp.endsWith("suzunaan_bookstall.png") ||
        sp.endsWith("terakoya_desk.png") ||
        sp.endsWith("outside_vending.png") ||
        sp.endsWith("ema_wish_rack.png") ||
        sp.endsWith("notice_board.png") ||
        sp.endsWith("kappa_waterwheel.png") ||
        sp.endsWith("boat_pier.png") ||
        sp.endsWith("fishing_deck.png"))
  );
}

/**
 * Renders all 31 campus buildings (HD-2D pixel facades backed by color-matched 3D architectural volumes
 * & pitched roofs, plus optional Phase 3 bespoke procedural landmarks), all 236 props (cylindrical
 * billboards, fixed standees, flat water/ground decals, and shadow discs), enterable doorway glow mats,
 * and the click-to-walk ground pulse ring.
 */
export class Entities3DLayer {
  readonly group = new THREE.Group();
  readonly lightAnchors: LanternLightAnchor[] = [];
  buildVersion = 0;

  private buildingsGroup = new THREE.Group();
  private propsGroup = new THREE.Group();
  private doorsGroup = new THREE.Group();
  private clickRingMesh: THREE.Mesh;
  private clickRingMat: THREE.MeshBasicMaterial;

  private billboards: BillboardPropEntry[] = [];
  private doorMats: THREE.MeshBasicMaterial[] = [];
  private doorChevrons: THREE.Mesh[] = [];

  private builtWorldVer = -1;
  private builtSpriteVer = -1;
  private builtDoorsVer = -1;

  private shadowGeo = new THREE.CircleGeometry(0.5, 16);
  private shadowMat = new THREE.MeshBasicMaterial({
    color: 0x090b10,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  private ownedGeos: THREE.BufferGeometry[] = [];
  private ownedMats: THREE.Material[] = [];
  private doorGeos: THREE.BufferGeometry[] = [];
  private bespokeBuilder: LandmarkBuilderFn | null = null;
  private onBeforeRebuild: (() => void) | null = null;

  constructor(private textures: TextureBridge3D) {
    this.group.name = "Entities3D";
    this.shadowGeo.rotateX(-Math.PI / 2);

    this.group.add(this.buildingsGroup);
    this.group.add(this.propsGroup);
    this.group.add(this.doorsGroup);

    // Click-to-walk ground target ring
    const ringGeo = new THREE.RingGeometry(0.18, 0.34, 24);
    ringGeo.rotateX(-Math.PI / 2);
    this.clickRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.clickRingMesh = new THREE.Mesh(ringGeo, this.clickRingMat);
    this.clickRingMesh.visible = false;
    this.clickRingMesh.renderOrder = 3;
    this.group.add(this.clickRingMesh);
  }

  setBespokeLandmarkBuilder(fn: LandmarkBuilderFn | null, onBeforeRebuild?: () => void): void {
    this.bespokeBuilder = fn;
    this.onBeforeRebuild = onBeforeRebuild ?? null;
    this.builtWorldVer = -1;
  }

  private clearGroup(g: THREE.Group): void {
    while (g.children.length > 0) {
      g.remove(g.children[0]!);
    }
  }

  private disposeOwned(): void {
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
    this.ownedGeos.length = 0;
    this.ownedMats.length = 0;
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.ownedGeos.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.ownedMats.push(m);
    return m;
  }

  ensureBuilt(
    buildingList: SortedPlacement[],
    objectList: SortedPlacement[],
    sprites: SpriteBank,
    tileData: TileMapData | null,
    worldVersion: number
  ): void {
    const spriteVer = sprites.loadedVersion;
    const doorsVer = interiorsVersion();

    if (this.builtDoorsVer !== doorsVer) {
      this.builtDoorsVer = doorsVer;
      this.rebuildDoors();
    }

    if (this.builtWorldVer === worldVersion && this.builtSpriteVer === spriteVer) return;
    this.builtWorldVer = worldVersion;
    this.builtSpriteVer = spriteVer;
    this.buildVersion++;

    this.clearGroup(this.buildingsGroup);
    this.clearGroup(this.propsGroup);
    this.disposeOwned();
    this.onBeforeRebuild?.();
    this.billboards.length = 0;
    this.lightAnchors.length = 0;

    // 1. Build all 31 campus buildings
    for (let i = 0; i < buildingList.length; i++) {
      const b = buildingList[i]!;
      this.buildBuilding(b, sprites, tileData);
    }

    // 2. Build all 236 props & scenic objects
    for (let i = 0; i < objectList.length; i++) {
      const p = objectList[i]!;
      this.buildProp(p, sprites, tileData);
    }
  }

  private rebuildDoors(): void {
    this.clearGroup(this.doorsGroup);
    for (const g of this.doorGeos) g.dispose();
    for (const m of this.doorMats) m.dispose();
    this.doorGeos.length = 0;
    this.doorMats.length = 0;
    this.doorChevrons.length = 0;

    const doors: Array<{ x: number; y: number }> = [];
    for (const def of INTERIORS) if (def.buildingId) doors.push(def.returnDoor);
    for (const d of allInteriorDoors()) doors.push({ x: d.door.x, y: d.door.y });

    const matGeo = new THREE.PlaneGeometry(0.76, 0.5);
    matGeo.rotateX(-Math.PI / 2);
    const chevGeo = new THREE.ConeGeometry(0.16, 0.28, 4);
    chevGeo.rotateX(-Math.PI / 2);
    this.doorGeos.push(matGeo, chevGeo);

    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    const chevMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    this.doorMats.push(glowMat, chevMat);

    for (const door of doors) {
      const wx = tileToWorldX(door.x);
      const wz = tileToWorldZ(door.y);
      const pad = new THREE.Mesh(matGeo, glowMat);
      pad.position.set(wx, 0.02, wz);
      pad.renderOrder = 2;
      this.doorsGroup.add(pad);

      const chev = new THREE.Mesh(chevGeo, chevMat);
      chev.position.set(wx, 0.06, wz - 0.04);
      chev.renderOrder = 3;
      this.doorsGroup.add(chev);
      this.doorChevrons.push(chev);
    }
  }

  private tileBaseY(x: number, y: number, tileData: TileMapData | null): number {
    if (!tileData) return GROUND_Y;
    const code = getTileCode(tileData, x, y);
    if (code === "W") return WATER_Y;
    return GROUND_Y;
  }

  private buildBuilding(b: SortedPlacement, sprites: SpriteBank, tileData: TileMapData | null): void {
    const sp = b.sprite;
    if (!sp) return;
    const ref = sprites.get(sp);
    const wx = tileToWorldX(b.x + (b.offX ?? 0));
    const wzSouthTile = tileToWorldZ(b.y + (b.offY ?? 0));
    const baseY = this.tileBaseY(b.x, b.y, tileData);

    // Phase 3 bespoke procedural 3D landmark hook
    if (this.bespokeBuilder) {
      const custom = this.bespokeBuilder(b, wx, baseY, wzSouthTile, ref, this.textures);
      if (custom) {
        this.buildingsGroup.add(custom);
        this.collectLightAnchor(sp, wx, baseY, wzSouthTile);
        return;
      }
    }

    if (!ref) return;

    // Compute footprint span in tiles
    const fp = b.footprint ?? [[0, 0]];
    let minDx = 0, maxDx = 0, minDy = 0, maxDy = 0;
    for (const [dx, dy] of fp) {
      if (dx < minDx) minDx = dx;
      if (dx > maxDx) maxDx = dx;
      if (dy < minDy) minDy = dy;
      if (dy > maxDy) maxDy = dy;
    }
    const fpW = Math.max(1, maxDx - minDx + 1);
    const fpD = Math.max(1.4, maxDy - minDy + 1);
    const centerX = tileToWorldX(b.x + (minDx + maxDx) * 0.5 + (b.offX ?? 0));
    const frontZ = tileToWorldZ(b.y + minDy + (b.offY ?? 0)) + 0.42;
    const centerZ = frontZ - fpD * 0.5;

    const spriteW = ref.w / TILE_PX;
    const spriteH = ref.h / TILE_PX;

    const holder = new THREE.Group();
    this.buildingsGroup.add(holder);

    // 1. Crisp 16-bit Pixel-Art Front Facade standing cleanly at South edge of footprint
    const facadeGeo = this.trackGeo(new THREE.PlaneGeometry(spriteW, spriteH));
    this.textures.applySpriteRefUV(facadeGeo, ref, Boolean(b.flipX));
    const facadeMat = this.textures.getLitAtlasMaterial(ref.img, "bldg");
    const facade = new THREE.Mesh(facadeGeo, facadeMat);
    facade.position.set(wx, baseY + spriteH * 0.5, frontZ + 0.04);
    facade.castShadow = true;
    facade.receiveShadow = true;
    holder.add(facade);

    // 2. Architectural 3D Backing Volume + Pitched Hip Roof behind enclosed buildings
    if (!isOpenAirStructure(sp)) {
      const pal = this.textures.sampleBuildingPalette(sp, ref);
      const boxW = Math.max(1.2, Math.min(spriteW * 0.86, fpW * 0.94));
      const boxD = Math.max(1.35, fpD * 0.92);
      const wallH = spriteH * 0.52;
      const roofH = spriteH * 0.28;
      // Align backing X with facade X (`wx`) so asymmetric footprints never misalign from their 16-bit facade!
      const volX = wx;

      const wallTex = this.textures.createBuildingSideTexture(pal.wallHex, false, Math.max(1, Math.round(boxW * 0.5)), 1);
      const roofTex = this.textures.createBuildingSideTexture(
        pal.roofHex,
        true,
        Math.max(1, Math.round(boxW * 0.65)),
        Math.max(1, Math.round(boxD * 0.65))
      );

      const wallMat = this.trackMat(
        new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9, metalness: 0.03 })
      );
      const roofMat = this.trackMat(
        new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.78, metalness: 0.08 })
      );

      // Stone foundation plinth (front edge strictly behind facade plane!)
      const plinthD = boxD + 0.06;
      const plinthZ = Math.min(centerZ - 0.04, frontZ - 0.04 - plinthD * 0.5);
      const plinthGeo = this.trackGeo(new THREE.BoxGeometry(boxW + 0.14, 0.16, plinthD));
      const plinthMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x66615a, roughness: 0.95 }));
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.position.set(volX, baseY + 0.08, plinthZ);
      plinth.receiveShadow = true;
      holder.add(plinth);

      // Main 3D architectural body (strictly behind facade so front stays 100% pure pixel art)
      const bodyZ = Math.min(centerZ - 0.06, frontZ - 0.04 - boxD * 0.5);
      const bodyGeo = this.trackGeo(new THREE.BoxGeometry(boxW, wallH, boxD));
      const body = new THREE.Mesh(bodyGeo, wallMat);
      body.position.set(volX, baseY + 0.12 + wallH * 0.5, bodyZ);
      body.castShadow = true;
      body.receiveShadow = true;
      holder.add(body);

      // True truncated trapezoidal hip roof clamped strictly behind facade plane!
      const topR = Math.max(0.28, Math.min(boxW, boxD) * 0.28);
      const botR = Math.max(boxW, boxD) * 0.74;
      const roofGeo = this.trackGeo(new THREE.CylinderGeometry(topR, botR, roofH, 4, 1));
      roofGeo.rotateY(Math.PI / 4);
      const roof = new THREE.Mesh(roofGeo, roofMat);
      const scaleX = (boxW + 0.34) / (Math.max(boxW, boxD) * 1.04);
      const scaleZ = (boxD + 0.12) / (Math.max(boxW, boxD) * 1.04);
      const roofHalfZ = botR * Math.SQRT1_2 * scaleZ;
      const roofZ = Math.min(bodyZ, frontZ - 0.04 - roofHalfZ);
      roof.scale.set(scaleX, 1, scaleZ);
      roof.position.set(volX, baseY + 0.12 + wallH + roofH * 0.48, roofZ);
      roof.castShadow = true;
      roof.receiveShadow = true;
      holder.add(roof);

      // Neat tiled ridge cap fitted cleanly onto the truncated roof top
      const ridgeW = Math.max(0.4, (topR * 1.35) * scaleX);
      const ridgeGeo = this.trackGeo(new THREE.BoxGeometry(ridgeW, 0.11, 0.16));
      const ridgeMat = this.trackMat(new THREE.MeshStandardMaterial({ color: pal.accentHex, roughness: 0.65 }));
      const ridge = new THREE.Mesh(ridgeGeo, ridgeMat);
      ridge.position.set(volX, baseY + 0.12 + wallH + roofH + 0.02, roofZ);
      holder.add(ridge);

      // Ground contact shadow
      const sh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
      sh.scale.set(boxW * 1.12, 1, boxD * 1.12);
      sh.position.set(volX, baseY + 0.014, centerZ);
      holder.add(sh);
    } else {
      // Open-air scenic landmark: add subtle back standee / cross-depth & contact shadow
      const sh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
      sh.scale.set(Math.max(1.2, spriteW * 0.72), 1, Math.max(1.0, fpD * 0.7));
      sh.position.set(wx, baseY + 0.018, frontZ - 0.35);
      holder.add(sh);
    }

    this.collectLightAnchor(sp, wx, baseY, frontZ);
  }

  private buildProp(p: SortedPlacement, sprites: SpriteBank, tileData: TileMapData | null): void {
    const sp = p.sprite;
    if (!sp) return;
    const ref = sprites.get(sp);
    const wx = tileToWorldX(p.x + (p.offX ?? 0));
    const wz = tileToWorldZ(p.y + (p.offY ?? 0));
    const baseY = this.tileBaseY(p.x, p.y, tileData);

    // Optional bespoke landmark builder for iconic props (e.g. Kappa Cable Towers in Phase 3)
    if (this.bespokeBuilder) {
      const custom = this.bespokeBuilder(p, wx, baseY, wz, ref, this.textures);
      if (custom) {
        this.propsGroup.add(custom);
        this.collectLightAnchor(sp, wx, baseY, wz);
        return;
      }
    }

    if (!ref) return;

    const w = ref.w / TILE_PX;
    const h = ref.h / TILE_PX;
    const flat = isFlatGroundProp(sp);
    const bobs = isWaterBobbing(sp);
    const isGap = sp.endsWith("yukari_gap_rift.png");

    const geo = this.trackGeo(new THREE.PlaneGeometry(w, h));
    this.textures.applySpriteRefUV(geo, ref, Boolean(p.flipX));
    const mat = isGap
      ? this.textures.getUnlitAtlasMaterial(ref.img, false)
      : this.textures.getLitAtlasMaterial(ref.img, "prop");

    const mesh = new THREE.Mesh(geo, mat);
    if (flat) {
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(wx, baseY + 0.035, wz);
      mesh.receiveShadow = true;
      this.propsGroup.add(mesh);
      if (bobs) {
        this.billboards.push({ mesh, baseY: baseY + 0.035, bobs: true, phase: p.x * 0.9 + p.y * 0.5, flat: true });
      }
    } else {
      const fixedFacing = isFixedFacingProp(sp);
      const yCenter = baseY + h * 0.5;
      mesh.position.set(wx, yCenter, wz);
      mesh.castShadow = !isGap;
      mesh.receiveShadow = true;
      this.propsGroup.add(mesh);

      // Soft ground shadow disc under upright props
      if (!isGap && baseY >= GROUND_Y - 0.05) {
        const sh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
        sh.scale.set(Math.max(0.45, w * 0.58), 1, Math.max(0.38, w * 0.42));
        sh.position.set(wx, baseY + 0.015, wz);
        this.propsGroup.add(sh);
      }

      if (!fixedFacing || bobs) {
        this.billboards.push({
          mesh,
          baseY: yCenter,
          bobs,
          phase: p.x * 0.9 + p.y * 0.4,
          flat: false,
        });
      }
    }

    this.collectLightAnchor(sp, wx, baseY, wz);
  }

  private collectLightAnchor(sp: string, wx: number, baseY: number, wz: number): void {
    if (sp.endsWith("paper_lantern_post.png")) {
      this.lightAnchors.push({ x: wx, y: baseY + 1.35, z: wz, color: 0xffc66d, intensity: 1.0, kind: "lantern" });
    } else if (sp.endsWith("stone_lantern.png")) {
      this.lightAnchors.push({ x: wx, y: baseY + 0.85, z: wz, color: 0xffd584, intensity: 0.78, kind: "lantern" });
    } else if (sp.endsWith("autumn_bonfire.png")) {
      this.lightAnchors.push({ x: wx, y: baseY + 0.7, z: wz, color: 0xff7b29, intensity: 1.5, kind: "bonfire" });
    } else if (sp.endsWith("witch_cauldron.png")) {
      this.lightAnchors.push({ x: wx, y: baseY + 0.65, z: wz, color: 0xc084fc, intensity: 1.1, kind: "cauldron" });
    } else if (sp.endsWith("outside_vending.png")) {
      this.lightAnchors.push({ x: wx, y: baseY + 1.0, z: wz + 0.25, color: 0x7dd3fc, intensity: 1.15, kind: "vending" });
    } else if (sp.endsWith("kappa_cable_tower.png")) {
      this.lightAnchors.push({ x: wx - 0.35, y: baseY + 1.55, z: wz + 0.15, color: 0x34d399, intensity: 0.9, kind: "lantern" });
    } else if (
      sp.endsWith("festival_dango_stall.png") ||
      sp.endsWith("kingyo_stall.png") ||
      sp.endsWith("festival_yagura.png") ||
      sp.endsWith("mystia_izakaya.png")
    ) {
      this.lightAnchors.push({ x: wx, y: baseY + 1.5, z: wz + 0.2, color: 0xfdba74, intensity: 1.25, kind: "stall" });
    }
  }

  update(
    nowMs: number,
    fxNowMs: number,
    cameraYawRad: number,
    clickRing: { x: number; y: number; ok: boolean; until: number } | null,
    tileData: TileMapData | null = null
  ): void {
    // Rotate cylindrical billboards smoothly to face camera yaw + gentle water bobbing
    const bobT = fxNowMs * 0.0022;
    for (let i = 0; i < this.billboards.length; i++) {
      const b = this.billboards[i]!;
      if (!b.flat) {
        b.mesh.rotation.y = cameraYawRad;
      }
      if (b.bobs) {
        b.mesh.position.y = b.baseY + Math.sin(bobT + b.phase) * 0.055;
      }
    }

    // Pulse enterable doorway mats & chevrons
    const pulse = 0.55 + 0.35 * Math.sin(fxNowMs * 0.005);
    if (this.doorMats.length >= 2) {
      this.doorMats[0]!.opacity = pulse * 0.28;
      this.doorMats[1]!.opacity = pulse * 0.92;
    }
    const bobZ = Math.sin(fxNowMs * 0.005) * 0.06;
    for (let i = 0; i < this.doorChevrons.length; i++) {
      this.doorChevrons[i]!.position.y = 0.05 + Math.abs(bobZ) * 0.4;
    }

    // Click-to-walk ground target pulse ring (elevated properly on Vermilion Bridges!)
    if (clickRing && nowMs < clickRing.until) {
      const rem = Math.max(0, Math.min(1, (clickRing.until - nowMs) / 450));
      const s = 0.7 + (1 - rem) * 1.15;
      const code = tileData ? getTileCode(tileData, clickRing.x, clickRing.y) : "";
      const ringY = code === "B" ? 0.27 : 0.035;
      this.clickRingMesh.visible = true;
      this.clickRingMesh.position.set(tileToWorldX(clickRing.x), ringY, tileToWorldZ(clickRing.y));
      this.clickRingMesh.scale.setScalar(s);
      this.clickRingMat.color.setHex(clickRing.ok ? 0xffffff : 0xef4444);
      this.clickRingMat.opacity = rem * 0.9;
    } else {
      this.clickRingMesh.visible = false;
    }
  }

  dispose(): void {
    this.clearGroup(this.buildingsGroup);
    this.clearGroup(this.propsGroup);
    this.clearGroup(this.doorsGroup);
    this.disposeOwned();
    for (const g of this.doorGeos) g.dispose();
    for (const m of this.doorMats) m.dispose();
    this.doorGeos.length = 0;
    this.doorMats.length = 0;
    this.shadowGeo.dispose();
    this.shadowMat.dispose();
    this.clickRingMesh.geometry.dispose();
    this.clickRingMat.dispose();
  }
}
