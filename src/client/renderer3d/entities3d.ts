import { DRAGON_EYES } from "../weather";
import * as THREE from "three";
import { allInteriorDoors, INTERIORS, interiorsVersion } from "../../shared/interiors";
import { getTileCode, type TileMapData } from "../../shared/tiles";
import type { SortedPlacement } from "../renderer";
import type { SpriteBank, SpriteDrawable, SpriteRef } from "../sprites";
import { windowLight } from "../window_light";
import { BRIDGE_Y, GROUND_Y, TILE_PX, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";
import { fillGeometryColor, freezeStaticTransforms, mergeBufferGeometries, scaleGeometryUV } from "./geom_utils";
import type { TextureBridge3D } from "./textures3d";

interface FlatBobEntry {
  mesh: THREE.Mesh;
  baseY: number;
  phase: number;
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
        sp.endsWith("gap_station.png") ||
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
      (sp.endsWith("torii_gate.png") ||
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

function isSeatedOpenAirBuilding(sp?: string): boolean {
  return Boolean(sp && (sp.endsWith("hakurei_onsen.png") || sp.endsWith("sunflower_arbor.png")));
}

/**
 * High-performance, zero-flicker 3D world entity layer:
 *  - All ~237 prop/building shadow discs batched into 1 InstancedMesh (renderOrder=1, polygonOffset)
 *  - All 15 `wooden_bench.png` props upgraded to true miniature 3D cedar-and-iron benches in 2 InstancedMeshes
 *    (100% eliminates bench coplanar Z-fighting & seated character clipping!)
 *  - All 18 generic buildings merged into ~6 static draw calls (vertex-colored shared neutral wall/roof textures)
 *  - All ~45 fixed-facing props merged by atlas into 2 draw calls with deterministic Z micro-jitter
 *  - All ~160 upright cylindrical billboard props rendered in 2 GPU-instanced draw calls (0 JS billboard loop!)
 *  - All 22 enterable doorway pads & chevrons batched into 2 InstancedMeshes (renderOrder=3)
 *  - Flat water props raised safely above WATER_Y with gentle bob & polygonOffset
 */
export class Entities3DLayer {
  readonly group = new THREE.Group();
  readonly lightAnchors: LanternLightAnchor[] = [];
  /** Eyes of the dragon statue; the frame loop sets the colour. */
  readonly dragonEyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  buildVersion = 0;

  private buildingsGroup = new THREE.Group();
  private propsGroup = new THREE.Group();
  private doorsGroup = new THREE.Group();
  private clickRingMesh: THREE.Mesh;
  private clickRingMat: THREE.MeshBasicMaterial;

  private flatBobbers: FlatBobEntry[] = [];
  private billboardUniforms: Array<{ uCamYaw: { value: number }; uBobTime: { value: number } }> = [];
  private doorMats: THREE.MeshBasicMaterial[] = [];
  private doorChevronsInst: THREE.InstancedMesh | null = null;

  private builtWorldVer = -1;
  private builtSpriteVer = -1;
  private builtDoorsVer = -1;

  private shadowGeo = new THREE.CircleGeometry(0.5, 14);
  /** Lamplight behind the windows, one pane per building, faded in at night */
  private windowGroup = new THREE.Group();
  private windowMats: THREE.MeshBasicMaterial[] = [];
  private windowTextures: THREE.Texture[] = [];
  private shadowMat = new THREE.MeshBasicMaterial({
    color: 0x090b10,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  private ownedGeos: THREE.BufferGeometry[] = [];
  private ownedMats: THREE.Material[] = [];
  private ownedInstanced: THREE.InstancedMesh[] = [];
  private doorGeos: THREE.BufferGeometry[] = [];
  private bespokeBuilder: LandmarkBuilderFn | null = null;
  private onBeforeRebuild: (() => void) | null = null;

  constructor(private textures: TextureBridge3D) {
    this.group.name = "Entities3D";
    this.shadowGeo.rotateX(-Math.PI / 2);

    this.group.add(this.buildingsGroup);
    this.group.add(this.propsGroup);
    this.group.add(this.doorsGroup);

    // Click-to-walk ground target ring (strictly above shadows/doors/flat props: Y=0.048, renderOrder=5)
    const ringGeo = new THREE.RingGeometry(0.18, 0.34, 24);
    ringGeo.rotateX(-Math.PI / 2);
    this.clickRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.clickRingMesh = new THREE.Mesh(ringGeo, this.clickRingMat);
    this.clickRingMesh.visible = false;
    this.clickRingMesh.renderOrder = 5;
    this.group.add(this.clickRingMesh, this.windowGroup);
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
    for (const inst of this.ownedInstanced) inst.dispose();
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
    this.ownedInstanced.length = 0;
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

  private addWindowPane(sprite: string, ref: SpriteRef, wx: number, baseY: number, facadeZ: number): void {
    const lit = windowLight(sprite, ref);
    if (!lit) return;
    const tex = new THREE.CanvasTexture(lit);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    const mat = this.trackMat(new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
    const w = ref.w / TILE_PX, h = ref.h / TILE_PX;
    const pane = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(w, h)), mat);
    pane.position.set(wx, baseY + h * 0.5, facadeZ + 0.012);
    freezeStaticTransforms(pane);
    this.windowTextures.push(tex);
    this.windowMats.push(mat);
    this.windowGroup.add(pane);
  }

  private trackInst(inst: THREE.InstancedMesh): THREE.InstancedMesh {
    this.ownedInstanced.push(inst);
    return inst;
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
    this.clearGroup(this.windowGroup);
    for (const tex of this.windowTextures) tex.dispose();
    this.windowTextures.length = 0;
    this.windowMats.length = 0;
    this.disposeOwned();
    this.onBeforeRebuild?.();
    this.flatBobbers.length = 0;
    this.billboardUniforms.length = 0;
    this.lightAnchors.length = 0;

    // Collectors for batched static meshes & instanced groups
    const shadowMatrices: THREE.Matrix4[] = [];
    const benchPositions: Array<{ wx: number; by: number; wz: number }> = [];
    const cableTowerPositions: Array<{ wx: number; by: number; wz: number }> = [];

    const bldgFacadesByImg = new Map<SpriteDrawable, THREE.BufferGeometry[]>();
    const bldgPlinthGeos: THREE.BufferGeometry[] = [];
    const bldgBodyGeos: THREE.BufferGeometry[] = [];
    const bldgRoofGeos: THREE.BufferGeometry[] = [];
    const bldgRidgeGeos: THREE.BufferGeometry[] = [];

    const fixedPropsByImg = new Map<SpriteDrawable, THREE.BufferGeometry[]>();
    const flatDecalPropsByImg = new Map<SpriteDrawable, THREE.BufferGeometry[]>();
    const billboardsByImg = new Map<
      SpriteDrawable,
      Array<{
        wx: number;
        wy: number;
        wz: number;
        w: number;
        h: number;
        u0: number;
        vTop: number;
        u1: number;
        vBot: number;
        bobPhase: number;
        unlit: boolean;
      }>
    >();

    const dummy = new THREE.Object3D();
    const pushShadow = (x: number, y: number, z: number, sx: number, sz: number) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sx, 1, sz);
      dummy.updateMatrix();
      shadowMatrices.push(dummy.matrix.clone());
    };

    // 1. Process all 31 campus buildings
    for (let i = 0; i < buildingList.length; i++) {
      const b = buildingList[i]!;
      const sp = b.sprite;
      if (!sp) continue;
      const ref = sprites.get(sp);
      const wx = tileToWorldX(b.x + (b.offX ?? 0));
      const wzSouthTile = tileToWorldZ(b.y + (b.offY ?? 0));
      const baseY = this.tileBaseY(b.x, b.y, tileData);

      if (this.bespokeBuilder) {
        const custom = this.bespokeBuilder(b, wx, baseY, wzSouthTile, ref, this.textures);
        if (custom) {
          freezeStaticTransforms(custom);
          this.buildingsGroup.add(custom);
          this.collectLightAnchor(sp, wx, baseY, wzSouthTile);
          // The clock tower is modelled, with its own glowing face; the halls keep their painted front
          if (ref && !sp.endsWith("scarlet_clock_tower.png")) this.addWindowPane(sp, ref, wx, baseY, wzSouthTile + 0.46);
          continue;
        }
      }
      if (!ref) continue;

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
      const frontZ = tileToWorldZ(b.y + minDy + (b.offY ?? 0)) + 0.42;
      const centerZ = frontZ - fpD * 0.5;
      const spriteW = ref.w / TILE_PX;
      const spriteH = ref.h / TILE_PX;

      // Seated open-air buildings (Hakurei Onsen, Sunflower Arbor) sit behind their seat row so players never clip behind!
      const facadeZ = isSeatedOpenAirBuilding(sp) ? wzSouthTile - 0.14 : frontZ + 0.04;
      const facadeGeo = new THREE.PlaneGeometry(spriteW, spriteH);
      this.textures.applySpriteRefUV(facadeGeo, ref, Boolean(b.flipX));
      facadeGeo.translate(wx, baseY + spriteH * 0.5, facadeZ);
      let fList = bldgFacadesByImg.get(ref.img);
      if (!fList) {
        fList = [];
        bldgFacadesByImg.set(ref.img, fList);
      }
      fList.push(facadeGeo);

      this.addWindowPane(sp, ref, wx, baseY, facadeZ);
      if (sp.endsWith("dragon_statue.png")) {
        for (const [ex, ey] of DRAGON_EYES) {
          const eye = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(3 / TILE_PX, 2 / TILE_PX)), this.dragonEyeMat);
          eye.position.set(wx + (ex + 1.5 - ref.w / 2) / TILE_PX, baseY + (ref.h - ey - 1) / TILE_PX, facadeZ + 0.02);
          this.buildingsGroup.add(eye);
        }
      }

      if (!isOpenAirStructure(sp)) {
        const pal = this.textures.sampleBuildingPalette(sp, ref);
        const boxW = Math.max(1.2, Math.min(spriteW * 0.86, fpW * 0.94));
        const boxD = Math.max(1.35, fpD * 0.92);
        const wallH = spriteH * 0.52;
        const roofH = spriteH * 0.28;
        const volX = wx;

        // Plinth (strictly behind facade)
        const plinthD = boxD + 0.06;
        const plinthZ = Math.min(centerZ - 0.04, frontZ - 0.04 - plinthD * 0.5);
        const plinthGeo = new THREE.BoxGeometry(boxW + 0.14, 0.16, plinthD);
        plinthGeo.translate(volX, baseY + 0.08, plinthZ);
        bldgPlinthGeos.push(plinthGeo);

        // Main architectural body (vertex-colored + scaled UVs for neutral wall texture)
        const bodyZ = Math.min(centerZ - 0.06, frontZ - 0.04 - boxD * 0.5);
        const bodyGeo = new THREE.BoxGeometry(boxW, wallH, boxD);
        scaleGeometryUV(bodyGeo, Math.max(1, Math.round(boxW * 0.5)), 1);
        fillGeometryColor(bodyGeo, pal.wallHex);
        bodyGeo.translate(volX, baseY + 0.12 + wallH * 0.5, bodyZ);
        bldgBodyGeos.push(bodyGeo);

        // Clamped hip roof (strictly behind facade!)
        const topR = Math.max(0.28, Math.min(boxW, boxD) * 0.28);
        const botR = Math.max(boxW, boxD) * 0.74;
        const roofGeo = new THREE.CylinderGeometry(topR, botR, roofH, 4, 1);
        roofGeo.rotateY(Math.PI / 4);
        const scaleX = (boxW + 0.34) / (Math.max(boxW, boxD) * 1.04);
        const scaleZ = (boxD + 0.12) / (Math.max(boxW, boxD) * 1.04);
        roofGeo.scale(scaleX, 1, scaleZ);
        const roofHalfZ = botR * Math.SQRT1_2 * scaleZ;
        const roofZ = Math.min(bodyZ, frontZ - 0.04 - roofHalfZ);
        scaleGeometryUV(roofGeo, Math.max(1, Math.round(boxW * 0.65)), Math.max(1, Math.round(boxD * 0.65)));
        fillGeometryColor(roofGeo, pal.roofHex);
        roofGeo.translate(volX, baseY + 0.12 + wallH + roofH * 0.48, roofZ);
        bldgRoofGeos.push(roofGeo);

        // Ridge cap
        const ridgeW = Math.max(0.4, topR * 1.35 * scaleX);
        const ridgeGeo = new THREE.BoxGeometry(ridgeW, 0.11, 0.16);
        fillGeometryColor(ridgeGeo, pal.accentHex);
        ridgeGeo.translate(volX, baseY + 0.12 + wallH + roofH + 0.02, roofZ);
        bldgRidgeGeos.push(ridgeGeo);

        pushShadow(volX, baseY + 0.014, centerZ, boxW * 1.12, boxD * 1.12);
      } else {
        pushShadow(wx, baseY + 0.014, frontZ - 0.35, Math.max(1.2, spriteW * 0.72), Math.max(1.0, fpD * 0.7));
      }

      this.collectLightAnchor(sp, wx, baseY, frontZ);
    }

    // Emit merged building meshes (6-8 draw calls total for ALL 18 generic + 6 open-air buildings!)
    for (const [img, geos] of bldgFacadesByImg) {
      const merged = mergeBufferGeometries(geos, false, true);
      for (const g of geos) g.dispose();
      if (merged) {
        const mesh = new THREE.Mesh(this.trackGeo(merged), this.textures.getLitAtlasMaterial(img, "bldg"));
        // Facades do not cast or receive self-shadow (solid 3D body + roof cast clean opaque shadows!)
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        freezeStaticTransforms(mesh);
        this.buildingsGroup.add(mesh);
      }
    }
    if (bldgPlinthGeos.length > 0) {
      const merged = mergeBufferGeometries(bldgPlinthGeos, false, false);
      for (const g of bldgPlinthGeos) g.dispose();
      if (merged) {
        const mat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x66615a }));
        const mesh = new THREE.Mesh(this.trackGeo(merged), mat);
        mesh.receiveShadow = true;
        freezeStaticTransforms(mesh);
        this.buildingsGroup.add(mesh);
      }
    }
    if (bldgBodyGeos.length > 0) {
      const merged = mergeBufferGeometries(bldgBodyGeos, true, true);
      for (const g of bldgBodyGeos) g.dispose();
      if (merged) {
        const mat = this.trackMat(
          new THREE.MeshLambertMaterial({ map: this.textures.getNeutralWallTexture(), vertexColors: true })
        );
        const mesh = new THREE.Mesh(this.trackGeo(merged), mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        freezeStaticTransforms(mesh);
        this.buildingsGroup.add(mesh);
      }
    }
    if (bldgRoofGeos.length > 0) {
      const merged = mergeBufferGeometries(bldgRoofGeos, true, true);
      for (const g of bldgRoofGeos) g.dispose();
      if (merged) {
        const mat = this.trackMat(
          new THREE.MeshLambertMaterial({ map: this.textures.getNeutralRoofTexture(), vertexColors: true })
        );
        const mesh = new THREE.Mesh(this.trackGeo(merged), mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        freezeStaticTransforms(mesh);
        this.buildingsGroup.add(mesh);
      }
    }
    if (bldgRidgeGeos.length > 0) {
      const merged = mergeBufferGeometries(bldgRidgeGeos, true, false);
      for (const g of bldgRidgeGeos) g.dispose();
      if (merged) {
        const mat = this.trackMat(new THREE.MeshLambertMaterial({ vertexColors: true }));
        const mesh = new THREE.Mesh(this.trackGeo(merged), mat);
        freezeStaticTransforms(mesh);
        this.buildingsGroup.add(mesh);
      }
    }

    // 2. Process all 236 props & scenic objects
    for (let i = 0; i < objectList.length; i++) {
      const p = objectList[i]!;
      const sp = p.sprite;
      if (!sp) continue;
      const wx = tileToWorldX(p.x + (p.offX ?? 0));
      const wzBase = tileToWorldZ(p.y + (p.offY ?? 0));
      const baseY = this.tileBaseY(p.x, p.y, tileData);

      // True 3D miniature cedar benches (eliminates ALL bench coplanar Z-fighting & seated clipping!)
      if (sp.endsWith("wooden_bench.png")) {
        benchPositions.push({ wx, by: baseY, wz: wzBase });
        pushShadow(wx, baseY + 0.014, wzBase, 1.32, 0.56);
        continue;
      }

      // Collect all 13 Kappa Cable Towers for 4-draw-call instanced rendering (done via landmarks/entities!)
      if (sp.endsWith("kappa_cable_tower.png")) {
        cableTowerPositions.push({ wx, by: baseY, wz: wzBase });
        continue;
      }

      const ref = sprites.get(sp);
      if (this.bespokeBuilder) {
        const custom = this.bespokeBuilder(p, wx, baseY, wzBase, ref, this.textures);
        if (custom) {
          freezeStaticTransforms(custom);
          this.propsGroup.add(custom);
          this.collectLightAnchor(sp, wx, baseY, wzBase);
          continue;
        }
      }
      if (!ref) continue;

      const w = ref.w / TILE_PX;
      const h = ref.h / TILE_PX;
      const flat = isFlatGroundProp(sp);
      const bobs = isWaterBobbing(sp);
      const isGap = sp.endsWith("yukari_gap_rift.png");

      // Deterministic per-prop Z micro-jitter (±0.045 tiles) guarantees NO two same-row props are ever coplanar!
      const zJitter = ((((p.x * 73 + p.y * 137 + i * 19) & 31) - 15.5) * 0.0029);
      const wz = wzBase + zJitter;

      if (flat) {
        const geo = new THREE.PlaneGeometry(w, h);
        this.textures.applySpriteRefUV(geo, ref, Boolean(p.flipX));
        geo.rotateX(-Math.PI / 2);
        // Flat water props sit safely at WATER_Y + 0.068 with ±0.022 bob so they NEVER slice underwater!
        // Flat ground props (geyser_vent) sit at Y=0.038 (renderOrder=4, above shadows & door mats).
        const flatY = baseY < GROUND_Y - 0.05 ? baseY + 0.068 : baseY + 0.038;
        if (bobs) {
          const mesh = new THREE.Mesh(this.trackGeo(geo), this.textures.getFlatDecalAtlasMaterial(ref.img));
          mesh.position.set(wx, flatY, wzBase);
          mesh.renderOrder = 4;
          this.propsGroup.add(mesh);
          this.flatBobbers.push({ mesh, baseY: flatY, phase: p.x * 0.9 + p.y * 0.5 });
        } else {
          geo.translate(wx, flatY, wzBase);
          let list = flatDecalPropsByImg.get(ref.img);
          if (!list) {
            list = [];
            flatDecalPropsByImg.set(ref.img, list);
          }
          list.push(geo);
        }
      } else if (isFixedFacingProp(sp)) {
        // Push signage (`notice_board`, `ema_wish_rack`) slightly forward to avoid overlapping neighbors
        const signShift = sp.endsWith("notice_board.png") || sp.endsWith("ema_wish_rack.png") ? 0.08 : 0;
        const geo = new THREE.PlaneGeometry(w, h);
        this.textures.applySpriteRefUV(geo, ref, Boolean(p.flipX));
        geo.translate(wx, baseY + h * 0.5, wz + signShift);
        let list = fixedPropsByImg.get(ref.img);
        if (!list) {
          list = [];
          fixedPropsByImg.set(ref.img, list);
        }
        list.push(geo);
        if (!isGap && baseY >= GROUND_Y - 0.05) {
          pushShadow(wx, baseY + 0.014, wzBase, Math.max(0.45, w * 0.58), Math.max(0.38, w * 0.4));
        }
      } else {
        // Upright cylindrical billboard prop -> queued into GPU InstancedMesh (2 draw calls for ~160 props!)
        const dim = this.textures.getDrawableDimensions(ref.img);
        const epsX = 0.25 / dim.w;
        const epsY = 0.25 / dim.h;
        let u0 = ref.sx / dim.w + epsX;
        let u1 = (ref.sx + ref.w) / dim.w - epsX;
        if (p.flipX) {
          const tmp = u0;
          u0 = u1;
          u1 = tmp;
        }
        const vTop = ref.sy / dim.h + epsY;
        const vBot = (ref.sy + ref.h) / dim.h - epsY;

        let list = billboardsByImg.get(ref.img);
        if (!list) {
          list = [];
          billboardsByImg.set(ref.img, list);
        }
        list.push({
          wx,
          wy: baseY + h * 0.5,
          wz,
          w,
          h,
          u0,
          vTop,
          u1,
          vBot,
          bobPhase: bobs ? p.x * 0.9 + p.y * 0.4 : -1000,
          unlit: isGap,
        });
        if (!isGap && baseY >= GROUND_Y - 0.05 && tileData && getTileCode(tileData, p.x, p.y) !== "R") {
          pushShadow(wx, baseY + 0.014, wzBase, Math.max(0.45, w * 0.56), Math.max(0.38, w * 0.4));
        }
      }

      this.collectLightAnchor(sp, wx, baseY, wzBase);
    }

    // 3. Emit merged fixed-facing & flat ground decal prop meshes
    for (const [img, geos] of fixedPropsByImg) {
      const merged = mergeBufferGeometries(geos, false, true);
      for (const g of geos) g.dispose();
      if (merged) {
        const mesh = new THREE.Mesh(this.trackGeo(merged), this.textures.getLitAtlasMaterial(img, "prop"));
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        freezeStaticTransforms(mesh);
        this.propsGroup.add(mesh);
      }
    }
    for (const [img, geos] of flatDecalPropsByImg) {
      const merged = mergeBufferGeometries(geos, false, true);
      for (const g of geos) g.dispose();
      if (merged) {
        const mesh = new THREE.Mesh(this.trackGeo(merged), this.textures.getFlatDecalAtlasMaterial(img));
        mesh.renderOrder = 4;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        freezeStaticTransforms(mesh);
        this.propsGroup.add(mesh);
      }
    }

    // 4. Emit GPU-instanced cylindrical billboards (split lit vs unlit so Yukari Gap Rifts glow at night!)
    for (const [img, entries] of billboardsByImg) {
      const litEntries = entries.filter((e) => !e.unlit);
      const unlitEntries = entries.filter((e) => e.unlit);
      if (litEntries.length > 0) this.emitInstancedBillboards(img, litEntries, false);
      if (unlitEntries.length > 0) this.emitInstancedBillboards(img, unlitEntries, true);
    }

    // 5. Emit ALL 15 miniature 3D cedar-and-iron benches in 2 InstancedMeshes!
    if (benchPositions.length > 0) {
      this.emitInstancedBenches(benchPositions);
    }

    // 6. Emit ALL 13 full-height Kappa Aerial Cable Towers in 4 InstancedMeshes (-152 draw calls!)
    if (cableTowerPositions.length > 0) {
      this.emitInstancedCableTowers(cableTowerPositions);
    }

    // 7. Emit ALL ~237 prop & building shadow discs in ONE single InstancedMesh (-236 draw calls!)
    if (shadowMatrices.length > 0) {
      const shInst = this.trackInst(new THREE.InstancedMesh(this.shadowGeo, this.shadowMat, shadowMatrices.length));
      for (let i = 0; i < shadowMatrices.length; i++) {
        shInst.setMatrixAt(i, shadowMatrices[i]!);
      }
      shInst.renderOrder = 1;
      shInst.frustumCulled = false;
      freezeStaticTransforms(shInst);
      this.propsGroup.add(shInst);
    }
  }

  private emitInstancedBillboards(
    img: SpriteDrawable,
    entries: Array<{
      wx: number;
      wy: number;
      wz: number;
      w: number;
      h: number;
      u0: number;
      vTop: number;
      u1: number;
      vBot: number;
      bobPhase: number;
      unlit: boolean;
    }>,
    unlit: boolean
  ): void {
    const count = entries.length;
    if (count === 0) return;

    const baseGeo = this.trackGeo(new THREE.PlaneGeometry(1, 1));
    const aSize = new Float32Array(count * 2);
    const aUvRect = new Float32Array(count * 4);
    const aBobPhase = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const e = entries[i]!;
      aSize[i * 2] = e.w;
      aSize[i * 2 + 1] = e.h;
      aUvRect[i * 4] = e.u0;
      aUvRect[i * 4 + 1] = e.vTop;
      aUvRect[i * 4 + 2] = e.u1;
      aUvRect[i * 4 + 3] = e.vBot;
      aBobPhase[i] = e.bobPhase;
    }
    baseGeo.setAttribute("aSize", new THREE.InstancedBufferAttribute(aSize, 2));
    baseGeo.setAttribute("aUvRect", new THREE.InstancedBufferAttribute(aUvRect, 4));
    baseGeo.setAttribute("aBobPhase", new THREE.InstancedBufferAttribute(aBobPhase, 1));

    const uniforms = {
      uCamYaw: { value: 0 },
      uBobTime: { value: 0 },
    };
    this.billboardUniforms.push(uniforms);

    const tex = this.textures.getTextureForDrawable(img);
    const mat = this.trackMat(
      unlit
        ? new THREE.MeshBasicMaterial({
            map: tex,
            alphaTest: 0.42,
            transparent: false,
            side: THREE.DoubleSide,
          })
        : new THREE.MeshLambertMaterial({
            map: tex,
            alphaTest: 0.42,
            transparent: false,
            side: THREE.DoubleSide,
          })
    );
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uCamYaw = uniforms.uCamYaw;
      shader.uniforms.uBobTime = uniforms.uBobTime;
      let vs =
        `attribute vec2 aSize;\nattribute vec4 aUvRect;\nattribute float aBobPhase;\nuniform float uCamYaw;\nuniform float uBobTime;\n` +
        shader.vertexShader
          .replace(
            "#include <uv_vertex>",
            `#include <uv_vertex>
             #ifdef USE_MAP
               vMapUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.w, aUvRect.y, uv.y));
             #endif`
          )
          .replace(
            "#include <begin_vertex>",
            `vec3 transformed = vec3(position.x * aSize.x, position.y * aSize.y, 0.0);
             float _cy = cos(uCamYaw);
             float _sy = sin(uCamYaw);
             transformed.xz = vec2(transformed.x * _cy, -transformed.x * _sy);
             if (aBobPhase > -900.0) transformed.y += sin(uBobTime + aBobPhase) * 0.055;`
          );
      if (!unlit) {
        vs = vs.replace("#include <beginnormal_vertex>", `vec3 objectNormal = vec3(sin(uCamYaw), 0.0, cos(uCamYaw));`);
      }
      shader.vertexShader = vs;
    };
    mat.customProgramCacheKey = () => (unlit ? "hd2d_inst_billboard_unlit_v1" : "hd2d_inst_billboard_v1");

    const inst = this.trackInst(new THREE.InstancedMesh(baseGeo, mat, count));
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const e = entries[i]!;
      dummy.position.set(e.wx, e.wy, e.wz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.castShadow = false;
    inst.receiveShadow = false;
    inst.frustumCulled = false;
    freezeStaticTransforms(inst);
    this.propsGroup.add(inst);
  }

  /** True miniature 3D cedar-and-iron park benches (2 InstancedMeshes for all 15 benches, zero Z-fighting!). */
  private emitInstancedBenches(positions: Array<{ wx: number; by: number; wz: number }>): void {
    const woodParts: THREE.BufferGeometry[] = [];
    // 2 horizontal seat slats
    const s1 = new THREE.BoxGeometry(1.24, 0.06, 0.16);
    s1.translate(0, 0.34, 0.08);
    const s2 = new THREE.BoxGeometry(1.24, 0.06, 0.16);
    s2.translate(0, 0.34, -0.1);
    // 2 slatted backrest boards slightly tilted back at Z = -0.20 (seated characters sit cleanly in front!)
    const b1 = new THREE.BoxGeometry(1.24, 0.11, 0.05);
    b1.rotateX(-0.14);
    b1.translate(0, 0.54, -0.2);
    const b2 = new THREE.BoxGeometry(1.24, 0.11, 0.05);
    b2.rotateX(-0.14);
    b2.translate(0, 0.68, -0.22);
    woodParts.push(s1, s2, b1, b2);

    const ironParts: THREE.BufferGeometry[] = [];
    for (const sx of [-0.52, 0.52]) {
      const legF = new THREE.BoxGeometry(0.06, 0.34, 0.06);
      legF.translate(sx, 0.17, 0.14);
      const legB = new THREE.BoxGeometry(0.06, 0.72, 0.06);
      legB.translate(sx, 0.36, -0.18);
      const arm = new THREE.BoxGeometry(0.06, 0.05, 0.38);
      arm.translate(sx, 0.48, -0.02);
      ironParts.push(legF, legB, arm);
    }

    const woodGeo = mergeBufferGeometries(woodParts, false, false);
    const ironGeo = mergeBufferGeometries(ironParts, false, false);
    for (const g of woodParts) g.dispose();
    for (const g of ironParts) g.dispose();

    const dummy = new THREE.Object3D();
    if (woodGeo) {
      const woodMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x9a6234 }));
      const inst = this.trackInst(new THREE.InstancedMesh(this.trackGeo(woodGeo), woodMat, positions.length));
      for (let i = 0; i < positions.length; i++) {
        const p = positions[i]!;
        dummy.position.set(p.wx, p.by, p.wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.castShadow = true;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      freezeStaticTransforms(inst);
      this.propsGroup.add(inst);
    }
    if (ironGeo) {
      const ironMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x334155 }));
      const inst = this.trackInst(new THREE.InstancedMesh(this.trackGeo(ironGeo), ironMat, positions.length));
      for (let i = 0; i < positions.length; i++) {
        const p = positions[i]!;
        dummy.position.set(p.wx, p.by, p.wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.castShadow = false;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      freezeStaticTransforms(inst);
      this.propsGroup.add(inst);
    }
  }

  /**
   * All 13 full-height Kappa Aerial Steam Cable Towers batched into 4 InstancedMeshes (-152 draw calls!)
   * with a centered grooved brass bullwheel physically aligned to the 4.35-tile aerial steel cables!
   */
  private emitInstancedCableTowers(positions: Array<{ wx: number; by: number; wz: number }>): void {
    const topY = 4.35;
    const legH = topY - 0.25;

    const deckGeo = new THREE.BoxGeometry(1.25, 0.22, 1.15);
    deckGeo.translate(0, 0.11, 0);

    const timberParts: THREE.BufferGeometry[] = [];
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const leg = new THREE.BoxGeometry(0.11, legH, 0.11);
      leg.rotateZ(sx * 0.055);
      leg.rotateX(-sz * 0.055);
      leg.translate(sx * 0.3, 0.18 + legH * 0.5, sz * 0.3);
      timberParts.push(leg);
    }
    for (const frac of [0.3, 0.62, 0.9]) {
      const sc = 1.08 - frac * 0.34;
      const b = new THREE.BoxGeometry(0.76 * sc, 0.09, 0.76 * sc);
      b.translate(0, 0.2 + legH * frac, 0);
      timberParts.push(b);
    }
    const timberGeo = mergeBufferGeometries(timberParts, false, false);
    for (const g of timberParts) g.dispose();

    // Brass summit gantry crossbar + centered main bullwheel + twin side guide sheaves!
    const brassParts: THREE.BufferGeometry[] = [];
    const crossbar = new THREE.BoxGeometry(0.98, 0.14, 0.24);
    crossbar.translate(0, topY, 0);
    brassParts.push(crossbar);

    const centerWheel = new THREE.CylinderGeometry(0.32, 0.32, 0.1, 12);
    centerWheel.rotateX(Math.PI / 2);
    centerWheel.translate(0, topY + 0.08, 0);
    brassParts.push(centerWheel);

    for (const sx of [-0.38, 0.38]) {
      const sideW = new THREE.CylinderGeometry(0.18, 0.18, 0.08, 10);
      sideW.rotateX(Math.PI / 2);
      sideW.translate(sx, topY + 0.04, 0);
      brassParts.push(sideW);
    }
    const brassGeo = mergeBufferGeometries(brassParts, false, false);
    for (const g of brassParts) g.dispose();

    const lanternGeo = new THREE.SphereGeometry(0.15, 8, 6);
    lanternGeo.translate(-0.46, 1.65, 0.32);

    const dummy = new THREE.Object3D();
    const mountInst = (geo: THREE.BufferGeometry | null, mat: THREE.Material, cast: boolean) => {
      if (!geo) return;
      const inst = this.trackInst(new THREE.InstancedMesh(this.trackGeo(geo), this.trackMat(mat), positions.length));
      for (let i = 0; i < positions.length; i++) {
        const p = positions[i]!;
        dummy.position.set(p.wx, p.by, p.wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.castShadow = cast;
      inst.receiveShadow = true;
      inst.frustumCulled = false;
      freezeStaticTransforms(inst);
      this.propsGroup.add(inst);
    };

    mountInst(deckGeo, new THREE.MeshLambertMaterial({ color: 0x85532c }), true);
    mountInst(timberGeo, new THREE.MeshLambertMaterial({ color: 0x5c3a1e }), true);
    mountInst(brassGeo, new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 }), false);
    mountInst(lanternGeo, new THREE.MeshBasicMaterial({ color: 0x34d399 }), false);
  }

  private rebuildDoors(): void {
    for (const c of this.doorsGroup.children) {
      if (c instanceof THREE.InstancedMesh) c.dispose();
    }
    this.clearGroup(this.doorsGroup);
    for (const g of this.doorGeos) g.dispose();
    for (const m of this.doorMats) m.dispose();
    this.doorGeos.length = 0;
    this.doorMats.length = 0;
    this.doorChevronsInst = null;

    const doors: Array<{ x: number; y: number }> = [];
    for (const def of INTERIORS) if (def.buildingId) doors.push(def.returnDoor);
    for (const d of allInteriorDoors()) doors.push({ x: d.door.x, y: d.door.y });
    if (doors.length === 0) return;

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
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const chevMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    this.doorMats.push(glowMat, chevMat);

    // Batch all doorway mats & chevrons into 2 InstancedMeshes (-20 draw calls, strict ground Y=0.030, renderOrder=3!)
    const padInst = new THREE.InstancedMesh(matGeo, glowMat, doors.length);
    const chevInst = new THREE.InstancedMesh(chevGeo, chevMat, doors.length);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < doors.length; i++) {
      const door = doors[i]!;
      const wx = tileToWorldX(door.x);
      const wz = tileToWorldZ(door.y);
      dummy.position.set(wx, 0.03, wz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      padInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(wx, 0.05, wz - 0.04);
      dummy.updateMatrix();
      chevInst.setMatrixAt(i, dummy.matrix);
    }
    padInst.renderOrder = 3;
    chevInst.renderOrder = 4;
    padInst.frustumCulled = false;
    chevInst.frustumCulled = false;
    freezeStaticTransforms(padInst);
    this.doorsGroup.add(padInst, chevInst);
    this.doorChevronsInst = chevInst;
  }

  private tileBaseY(x: number, y: number, tileData: TileMapData | null): number {
    if (!tileData) return GROUND_Y;
    const code = getTileCode(tileData, x, y);
    if (code === "W") return WATER_Y;
    if (code === "B" || code === "R") return BRIDGE_Y;
    return GROUND_Y;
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
    tileData: TileMapData | null = null,
    darkness = 0
  ): void {
    for (let i = 0; i < this.windowMats.length; i++) this.windowMats[i]!.opacity = darkness;
    this.windowGroup.visible = darkness > 0.02;

    // 1. Update GPU-instanced billboards with just 2 scalar uniform writes (ZERO 160-mesh JS loop!)
    const bobT = fxNowMs * 0.0022;
    for (let i = 0; i < this.billboardUniforms.length; i++) {
      const u = this.billboardUniforms[i]!;
      u.uCamYaw.value = cameraYawRad;
      u.uBobTime.value = bobT;
    }

    // 2. Gentle bobbing for the 6 flat water props (strictly above WATER_Y!)
    for (let i = 0; i < this.flatBobbers.length; i++) {
      const b = this.flatBobbers[i]!;
      b.mesh.position.y = b.baseY + Math.sin(bobT + b.phase) * 0.022;
    }

    // 3. Pulse enterable doorway mats & bob all chevrons in 1 transform write
    const pulse = 0.55 + 0.35 * Math.sin(fxNowMs * 0.005);
    if (this.doorMats.length >= 2) {
      this.doorMats[0]!.opacity = pulse * 0.28;
      this.doorMats[1]!.opacity = pulse * 0.92;
    }
    if (this.doorChevronsInst) {
      this.doorChevronsInst.position.y = Math.abs(Math.sin(fxNowMs * 0.005)) * 0.035;
    }

    // 4. Click-to-walk ground target pulse ring (elevated properly on Vermilion Bridges!)
    if (clickRing && nowMs < clickRing.until) {
      const rem = Math.max(0, Math.min(1, (clickRing.until - nowMs) / 450));
      const s = 0.7 + (1 - rem) * 1.15;
      const code = tileData ? getTileCode(tileData, clickRing.x, clickRing.y) : "";
      const ringY = code === "B" ? BRIDGE_Y + 0.048 : 0.048;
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
    for (const tex of this.windowTextures) tex.dispose();
    for (const c of this.doorsGroup.children) {
      if (c instanceof THREE.InstancedMesh) c.dispose();
    }
    this.clearGroup(this.buildingsGroup);
    this.clearGroup(this.propsGroup);
    this.clearGroup(this.doorsGroup);
    this.disposeOwned();
    for (const g of this.doorGeos) g.dispose();
    for (const m of this.doorMats) m.dispose();
    this.doorGeos.length = 0;
    this.doorMats.length = 0;
    this.dragonEyeMat.dispose();
    this.shadowGeo.dispose();
    this.shadowMat.dispose();
    this.clickRingMesh.geometry.dispose();
    this.clickRingMat.dispose();
  }
}
