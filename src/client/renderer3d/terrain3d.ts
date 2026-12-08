import * as THREE from "three";
import type { TileMapData } from "../../shared/tiles";
import type { TileMapRenderer } from "../tilemap";
import type { IncidentWeather } from "../weather";
import { BRIDGE_Y, GROUND_Y, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";
import { fillGeometryColor, freezeStaticTransforms, mergeBufferGeometries } from "./geom_utils";

const WATER_VERT = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uGlintColor;
  uniform float uMoonGlow;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    // Crisp 16-bit inspired elongated horizontal water ripples
    vec2 p = vec2(floor(vWorldPos.x * 5.0) / 5.0, floor(vWorldPos.z * 16.0) / 16.0);
    float w1 = sin(vWorldPos.x * 1.15 + uTime * 1.25 + sin(vWorldPos.z * 0.75) * 1.1);
    float w2 = cos(vWorldPos.z * 1.55 - uTime * 0.95 + vWorldPos.x * 0.55);
    float wave = (w1 + w2) * 0.5;

    float depthMix = clamp(0.48 + wave * 0.14 + sin(vWorldPos.x * 0.12 + vWorldPos.z * 0.1) * 0.12, 0.0, 1.0);
    vec3 col = mix(uDeepColor, uShallowColor, depthMix);

    // Fine 16-bit pixel shimmer dashes attenuated with camera distance (zero distant speckle aliasing)
    float dist = length(cameraPosition - vWorldPos);
    float shimmerFade = smoothstep(38.0, 12.0, dist);
    float dashHash = hash21(p * 1.37);
    float dashPulse = sin(uTime * 1.7 + fract(dashHash * 73.13) * 6.2831);
    float shimmer = step(0.86, dashHash) * smoothstep(0.35, 0.85, dashPulse) * shimmerFade;
    col = mix(col, uGlintColor, shimmer * 0.42);

    // Subtle secondary gentle ripple bands
    float band = smoothstep(0.62, 0.92, sin(vWorldPos.z * 3.8 + sin(vWorldPos.x * 0.9) * 1.5 + uTime * 1.1));
    col = mix(col, uGlintColor, band * 0.08 * shimmerFade);

    // Imperishable Night organic shimmering moonbeam reflection ribbon across Misty Lake center
    if (uMoonGlow > 0.01) {
      float dx = abs(vWorldPos.x + 2.5);
      float moonRibbon = exp(-dx * dx * 0.014) * smoothstep(28.0, -32.0, vWorldPos.z);
      float rowHash = hash21(vec2(floor(vWorldPos.x * 2.2), floor(vWorldPos.z * 14.0)));
      float bandSparkle = smoothstep(0.35, 0.92, sin(vWorldPos.z * 7.5 + uTime * 2.2 + rowHash * 6.2831));
      col += vec3(0.98, 0.94, 0.78) * uMoonGlow * moonRibbon * (0.2 + bandSparkle * 0.56);
    }

    // Match scene FogExp2 smoothly
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

function isWaterOrBridge(code: string): boolean {
  return code === "W" || code === "B" || code === "R";
}

function getCode(data: TileMapData, lx: number, ly: number): string {
  if (lx < 0 || ly < 0 || lx >= data.width || ly >= data.height) return "W";
  return data.rows[ly]?.[lx] ?? "W";
}

/**
 * Builds and updates the extruded 3D Gensokyo campus terrain:
 *  - Crisp baked 16-bit terrain texture mapped onto 3D ground tiles
 *  - Vertical stone embankment quay walls dropping into sunken Misty Lake
 *  - Elevated 3D Vermilion Shrine Bridges with crimson rails, golden finials & pilings
 *  - Animated shader Misty Lake water plane & surrounding Gensokyo mountain horizon
 */
export class Terrain3DLayer {
  readonly group = new THREE.Group();

  private landMesh: THREE.Mesh | null = null;
  private wallMesh: THREE.Mesh | null = null;
  private bridgeMesh: THREE.Mesh | null = null;
  private railGroup = new THREE.Group();
  private horizonGroup = new THREE.Group();
  private waterMesh: THREE.Mesh;
  private waterMat: THREE.ShaderMaterial;

  private terrainCanvas: HTMLCanvasElement;
  private terrainCtx: CanvasRenderingContext2D;
  private terrainTex: THREE.CanvasTexture;
  private builtKey = "";
  private bakedTileRev = -1;
  private curMoonGlow = 0;
  private tmpWaterA = new THREE.Color();
  private tmpWaterB = new THREE.Color();
  private tmpWaterC = new THREE.Color();

  private ownedGeos: THREE.BufferGeometry[] = [];
  private ownedMats: THREE.Material[] = [];
  private railGeos: THREE.BufferGeometry[] = [];
  private railMats: THREE.Material[] = [];

  constructor() {
    this.group.name = "Terrain3D";
    this.terrainCanvas = document.createElement("canvas");
    this.terrainCanvas.width = 256;
    this.terrainCanvas.height = 256;
    this.terrainCtx = this.terrainCanvas.getContext("2d", { alpha: false })!;
    this.terrainTex = new THREE.CanvasTexture(this.terrainCanvas);
    this.terrainTex.colorSpace = THREE.SRGBColorSpace;
    this.terrainTex.magFilter = THREE.NearestFilter;
    this.terrainTex.minFilter = THREE.NearestFilter;
    this.terrainTex.generateMipmaps = false;

    this.waterMat = new THREE.ShaderMaterial({
      vertexShader: WATER_VERT,
      fragmentShader: WATER_FRAG,
      transparent: false,
      uniforms: {
        uTime: { value: 0 },
        uShallowColor: { value: new THREE.Color(0x4ba0d4) },
        uDeepColor: { value: new THREE.Color(0x286796) },
        uGlintColor: { value: new THREE.Color(0xdcf4ff) },
        uMoonGlow: { value: 0 },
        uFogColor: { value: new THREE.Color(0xb8ddf5) },
        uFogDensity: { value: 0.0085 },
      },
    });
    const waterGeo = new THREE.PlaneGeometry(420, 420);
    waterGeo.rotateX(-Math.PI / 2);
    this.waterMesh = new THREE.Mesh(waterGeo, this.waterMat);
    this.waterMesh.position.set(0, WATER_Y, 0);
    this.waterMesh.renderOrder = 1;
    this.group.add(this.waterMesh);
    this.group.add(this.railGroup);
    this.group.add(this.horizonGroup);

    this.buildHorizonMountains();
  }

  private buildHorizonMountains(): void {
    // Merge all 23 distant Gensokyo mountain peaks & snow caps into ONE single vertex-colored mesh (-22 draw calls!)
    const peaks: Array<[number, number, number, number, boolean]> = [
      // North-East: Youkai Mountain range
      [48, -54, 28, 22, true],
      [66, -42, 24, 18, true],
      [26, -60, 26, 17, false],
      // North: Boundary mist peaks
      [0, -64, 30, 16, false],
      [-26, -62, 28, 18, true],
      // North-West: Scarlet Mountain backdrop
      [-58, -50, 28, 21, true],
      [-70, -24, 24, 15, false],
      // West: Forest of Magic hills
      [-72, 6, 26, 12, false],
      [-64, 34, 24, 11, false],
      // South-East: Bamboo Hills behind Eientei
      [68, 26, 26, 13, false],
      [54, 54, 24, 12, false],
      // South: Distant hills past Human Village
      [14, 62, 28, 11, false],
      [-28, 60, 26, 12, false],
      // Fill NE/NW scenic horizon gaps with gentle forested ridges
      [38, -56, 26, 13, false],
      [74, -10, 26, 14, false],
      [-42, -56, 26, 14, false],
      [-48, 52, 24, 11, false],
      [38, 58, 25, 11, false],
    ];

    const parts: THREE.BufferGeometry[] = [];
    for (const [px, pz, radius, height, snowCap] of peaks) {
      const rotY = (px * 0.13 + pz * 0.07) % Math.PI;
      const geo = new THREE.ConeGeometry(radius, height, 6).toNonIndexed();
      geo.rotateY(rotY);
      geo.translate(px, WATER_Y + height * 0.48, pz);
      geo.computeVertexNormals();
      fillGeometryColor(geo, snowCap ? 0x5c7c92 : 0x4b745d);
      parts.push(geo);

      if (snowCap) {
        const capH = height * 0.34;
        const capR = radius * 0.35;
        const capGeo = new THREE.ConeGeometry(capR, capH, 6).toNonIndexed();
        capGeo.rotateY(rotY);
        capGeo.translate(px, WATER_Y + height * 0.82, pz);
        capGeo.computeVertexNormals();
        fillGeometryColor(capGeo, 0xe6eff5);
        parts.push(capGeo);
      }
    }

    const merged = mergeBufferGeometries(parts, true, false);
    for (const p of parts) p.dispose();
    if (merged) {
      const mtnMat = new THREE.MeshLambertMaterial({ vertexColors: true });
      this.ownedGeos.push(merged);
      this.ownedMats.push(mtnMat);
      const mesh = new THREE.Mesh(merged, mtnMat);
      freezeStaticTransforms(mesh);
      this.horizonGroup.add(mesh);
    }
  }

  private clearBuilt(): void {
    if (this.landMesh) {
      this.group.remove(this.landMesh);
      this.landMesh.geometry.dispose();
      (this.landMesh.material as THREE.Material).dispose();
      this.landMesh = null;
    }
    if (this.wallMesh) {
      this.group.remove(this.wallMesh);
      this.wallMesh.geometry.dispose();
      (this.wallMesh.material as THREE.Material).dispose();
      this.wallMesh = null;
    }
    if (this.bridgeMesh) {
      this.group.remove(this.bridgeMesh);
      this.bridgeMesh.geometry.dispose();
      (this.bridgeMesh.material as THREE.Material).dispose();
      this.bridgeMesh = null;
    }
    while (this.railGroup.children.length > 0) {
      const c = this.railGroup.children[0]!;
      this.railGroup.remove(c);
      if (c instanceof THREE.InstancedMesh) c.dispose();
    }
    for (const g of this.railGeos) g.dispose();
    for (const m of this.railMats) m.dispose();
    this.railGeos.length = 0;
    this.railMats.length = 0;
  }

  ensureBuilt(tilemap: TileMapRenderer | null, worldVersion: number): void {
    if (!tilemap) return;
    const data = tilemap.getData();
    const geomKey = `${worldVersion}:${data.width}x${data.height}`;
    const tileRev = tilemap.revision;

    // Rebake crisp 16-bit ground texture whenever tileset finishes loading or F2 editor paints a tile
    if (this.bakedTileRev !== tileRev || this.builtKey !== geomKey) {
      this.bakedTileRev = tileRev;
      const wPx = tilemap.widthPx;
      const hPx = tilemap.heightPx;
      if (this.terrainCanvas.width !== wPx || this.terrainCanvas.height !== hPx) {
        this.terrainCanvas.width = wPx;
        this.terrainCanvas.height = hPx;
      }
      this.terrainCtx.imageSmoothingEnabled = false;
      tilemap.draw(this.terrainCtx, 0, 0, wPx, hPx, 0, true);
      this.terrainTex.needsUpdate = true;
    }

    if (this.builtKey === geomKey) return;
    this.builtKey = geomKey;

    this.clearBuilt();

    const landPos: number[] = [];
    const landNorm: number[] = [];
    const landUv: number[] = [];
    const landIdx: number[] = [];

    const bridgePos: number[] = [];
    const bridgeNorm: number[] = [];
    const bridgeUv: number[] = [];
    const bridgeIdx: number[] = [];

    const wallPos: number[] = [];
    const wallNorm: number[] = [];
    const wallCol: number[] = [];
    const wallIdx: number[] = [];

    const pushTopQuad = (
      pos: number[], norm: number[], uv: number[], idx: number[],
      x0: number, x1: number, z0: number, z1: number,
      yNW: number, yNE: number, ySW: number, ySE: number,
      u0: number, u1: number, vTop: number, vBot: number
    ) => {
      const base = pos.length / 3;
      // NW (x0, z0), NE (x1, z0), SW (x0, z1), SE (x1, z1) where z0 < z1 (z0 is North)
      pos.push(
        x0, yNW, z0,
        x1, yNE, z0,
        x0, ySW, z1,
        x1, ySE, z1
      );
      norm.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
      uv.push(u0, vTop, u1, vTop, u0, vBot, u1, vBot);
      idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    };

    const pushWallQuad = (
      ax: number, az: number, bx: number, bz: number,
      yTop: number, yBot: number,
      nx: number, nz: number,
      topRgb: [number, number, number], botRgb: [number, number, number]
    ) => {
      const base = wallPos.length / 3;
      wallPos.push(
        ax, yTop, az,
        bx, yTop, bz,
        ax, yBot, az,
        bx, yBot, bz
      );
      wallNorm.push(nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz);
      wallCol.push(
        topRgb[0], topRgb[1], topRgb[2],
        topRgb[0], topRgb[1], topRgb[2],
        botRgb[0], botRgb[1], botRgb[2],
        botRgb[0], botRgb[1], botRgb[2]
      );
      wallIdx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    };

    const wallBottomY = WATER_Y - 0.16;
    const stoneTop: [number, number, number] = [0.58, 0.56, 0.51];
    const stoneBot: [number, number, number] = [0.24, 0.28, 0.30];
    const woodTop: [number, number, number] = [0.46, 0.28, 0.18];
    const woodBot: [number, number, number] = [0.24, 0.14, 0.09];

    // Shared vertex corner height across all adjacent `B` and `R` bridge tiles -> 100% eliminates T-junction water cracks!
    // A bridge grid vertex `(vx, vy)` (between tiles [vx-1..vx] and [vy-1..vy]) drops smoothly to GROUND_Y if any of its
    // 4 incident tiles is dry land; otherwise it stays at full BRIDGE_Y.
    const bridgeCornerY = (vx: number, vy: number): number => {
      const c00 = getCode(data, vx - 1, vy - 1);
      const c10 = getCode(data, vx, vy - 1);
      const c01 = getCode(data, vx - 1, vy);
      const c11 = getCode(data, vx, vy);
      if (!isWaterOrBridge(c00) || !isWaterOrBridge(c10) || !isWaterOrBridge(c01) || !isWaterOrBridge(c11)) {
        return GROUND_Y + 0.015;
      }
      return BRIDGE_Y;
    };

    // Collect 3D bridge rail positions for instanced crimson posts & rails
    const railTiles: Array<{ wx: number; wz: number; yBase: number; horiz: boolean; post: boolean }> = [];

    for (let ly = 0; ly < data.height; ly++) {
      const tileY = data.origin.y + ly;
      const pyTile = data.height - 1 - ly;
      const vTop = 1 - pyTile / data.height;
      const vBot = 1 - (pyTile + 1) / data.height;
      const wzCenter = tileToWorldZ(tileY);
      const zNorth = wzCenter - 0.5;
      const zSouth = wzCenter + 0.5;

      for (let lx = 0; lx < data.width; lx++) {
        const code = getCode(data, lx, ly);
        if (code === "W") continue;

        const tileX = data.origin.x + lx;
        const u0 = lx / data.width;
        const u1 = (lx + 1) / data.width;
        const wxCenter = tileToWorldX(tileX);
        const xWest = wxCenter - 0.5;
        const xEast = wxCenter + 0.5;

        const nCode = getCode(data, lx, ly + 1);
        const sCode = getCode(data, lx, ly - 1);
        const wCode = getCode(data, lx - 1, ly);
        const eCode = getCode(data, lx + 1, ly);

        if (code === "B") {
          // Elevated 3D wooden bridge deck using shared corner heights (zero T-junction cracks!)
          const yNW = bridgeCornerY(lx, ly + 1);
          const yNE = bridgeCornerY(lx + 1, ly + 1);
          const ySW = bridgeCornerY(lx, ly);
          const ySE = bridgeCornerY(lx + 1, ly);
          pushTopQuad(
            bridgePos, bridgeNorm, bridgeUv, bridgeIdx,
            xWest, xEast, zNorth, zSouth,
            yNW, yNE, ySW, ySE,
            u0, u1, vTop, vBot
          );
          // Timber edge aprons on sides facing open water or rails (seals oblique edge view)
          const thick = 0.16;
          if (nCode === "W" || nCode === "R") pushWallQuad(xEast, zNorth, xWest, zNorth, yNE, Math.min(yNE, yNW) - thick, 0, -1, woodTop, woodBot);
          if (sCode === "W" || sCode === "R") pushWallQuad(xWest, zSouth, xEast, zSouth, ySW, Math.min(ySW, ySE) - thick, 0, 1, woodTop, woodBot);
          if (wCode === "W" || wCode === "R") pushWallQuad(xWest, zNorth, xWest, zSouth, yNW, Math.min(yNW, ySW) - thick, -1, 0, woodTop, woodBot);
          if (eCode === "W" || eCode === "R") pushWallQuad(xEast, zSouth, xEast, zNorth, ySE, Math.min(ySE, yNE) - thick, 1, 0, woodTop, woodBot);
          continue;
        }

        if (code === "R") {
          // Bridge rail curb flush against the adjacent `B` bridge deck using identical shared vertex heights!
          const horiz = wCode === "R" || eCode === "R";
          const curbHalf = 0.22;
          const cx0 = wCode === "B" ? xWest : wxCenter - curbHalf;
          const cx1 = eCode === "B" ? xEast : wxCenter + curbHalf;
          const cz0 = nCode === "B" ? zNorth : wzCenter - curbHalf;
          const cz1 = sCode === "B" ? zSouth : wzCenter + curbHalf;

          const yNW = bridgeCornerY(lx, ly + 1);
          const yNE = bridgeCornerY(lx + 1, ly + 1);
          const ySW = bridgeCornerY(lx, ly);
          const ySE = bridgeCornerY(lx + 1, ly);
          const yAvg = (yNW + yNE + ySW + ySE) * 0.25;

          const curbCol: [number, number, number] = [0.64, 0.46, 0.30];
          const baseW = wallPos.length / 3;
          wallPos.push(cx0, yNW, cz0, cx1, yNE, cz0, cx0, ySW, cz1, cx1, ySE, cz1);
          wallNorm.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
          wallCol.push(...curbCol, ...curbCol, ...curbCol, ...curbCol);
          wallIdx.push(baseW, baseW + 2, baseW + 1, baseW + 1, baseW + 2, baseW + 3);

          const thick = 0.18;
          pushWallQuad(cx1, cz0, cx0, cz0, yNE, yNE - thick, 0, -1, woodTop, woodBot);
          pushWallQuad(cx0, cz1, cx1, cz1, ySW, ySW - thick, 0, 1, woodTop, woodBot);
          pushWallQuad(cx0, cz0, cx0, cz1, yNW, yNW - thick, -1, 0, woodTop, woodBot);
          pushWallQuad(cx1, cz1, cx1, cz0, ySE, ySE - thick, 1, 0, woodTop, woodBot);

          railTiles.push({
            wx: wxCenter,
            wz: wzCenter,
            yBase: yAvg,
            horiz,
            post: ((lx + ly) & 1) === 0 || yAvg < BRIDGE_Y - 0.02,
          });
          continue;
        }

        // Standard land tile at Y = 0
        pushTopQuad(
          landPos, landNorm, landUv, landIdx,
          xWest, xEast, zNorth, zSouth,
          GROUND_Y, GROUND_Y, GROUND_Y, GROUND_Y,
          u0, u1, vTop, vBot
        );

        // Stone embankment vertical quay walls wherever land borders water or bridges
        if (isWaterOrBridge(nCode)) {
          pushWallQuad(xEast, zNorth, xWest, zNorth, GROUND_Y, wallBottomY, 0, -1, stoneTop, stoneBot);
        }
        if (isWaterOrBridge(sCode)) {
          pushWallQuad(xWest, zSouth, xEast, zSouth, GROUND_Y, wallBottomY, 0, 1, stoneTop, stoneBot);
        }
        if (isWaterOrBridge(wCode)) {
          pushWallQuad(xWest, zNorth, xWest, zSouth, GROUND_Y, wallBottomY, -1, 0, stoneTop, stoneBot);
        }
        if (isWaterOrBridge(eCode)) {
          pushWallQuad(xEast, zSouth, xEast, zNorth, GROUND_Y, wallBottomY, 1, 0, stoneTop, stoneBot);
        }
      }
    }

    // Create Land Mesh (fast Lambert for crisp matte 16-bit pixel terrain)
    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute("position", new THREE.Float32BufferAttribute(landPos, 3));
    landGeo.setAttribute("normal", new THREE.Float32BufferAttribute(landNorm, 3));
    landGeo.setAttribute("uv", new THREE.Float32BufferAttribute(landUv, 2));
    landGeo.setIndex(landIdx);
    const landMat = new THREE.MeshLambertMaterial({ map: this.terrainTex });
    this.landMesh = new THREE.Mesh(landGeo, landMat);
    this.landMesh.receiveShadow = true;
    freezeStaticTransforms(this.landMesh);
    this.group.add(this.landMesh);

    // Create Bridge Deck Mesh
    if (bridgePos.length > 0) {
      const bridgeGeo = new THREE.BufferGeometry();
      bridgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(bridgePos, 3));
      bridgeGeo.setAttribute("normal", new THREE.Float32BufferAttribute(bridgeNorm, 3));
      bridgeGeo.setAttribute("uv", new THREE.Float32BufferAttribute(bridgeUv, 2));
      bridgeGeo.setIndex(bridgeIdx);
      const bridgeMat = new THREE.MeshLambertMaterial({ map: this.terrainTex });
      this.bridgeMesh = new THREE.Mesh(bridgeGeo, bridgeMat);
      this.bridgeMesh.receiveShadow = true;
      this.bridgeMesh.castShadow = true;
      freezeStaticTransforms(this.bridgeMesh);
      this.group.add(this.bridgeMesh);
    }

    // Create Stone Embankment Walls Mesh
    if (wallPos.length > 0) {
      const wallGeo = new THREE.BufferGeometry();
      wallGeo.setAttribute("position", new THREE.Float32BufferAttribute(wallPos, 3));
      wallGeo.setAttribute("normal", new THREE.Float32BufferAttribute(wallNorm, 3));
      wallGeo.setAttribute("color", new THREE.Float32BufferAttribute(wallCol, 3));
      wallGeo.setIndex(wallIdx);
      const wallMat = new THREE.MeshLambertMaterial({ vertexColors: true });
      this.wallMesh = new THREE.Mesh(wallGeo, wallMat);
      this.wallMesh.receiveShadow = true;
      freezeStaticTransforms(this.wallMesh);
      this.group.add(this.wallMesh);
    }

    // Create 3D Vermilion Bridge Balustrades + Golden Giboshi Finials + Support Pilings
    // Exact 1.00-tile bar length eliminates coplanar Z-fighting at every rail tile boundary!
    if (railTiles.length > 0) {
      const vermilionMat = new THREE.MeshLambertMaterial({ color: 0xc9352b });
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf6c945, roughness: 0.35, metalness: 0.6 });
      const pilingMat = new THREE.MeshLambertMaterial({ color: 0x5c3c28 });
      this.railMats.push(vermilionMat, goldMat, pilingMat);

      const postGeo = new THREE.BoxGeometry(0.18, 0.72, 0.18);
      const capGeo = new THREE.SphereGeometry(0.12, 8, 6);
      const railBarGeo = new THREE.BoxGeometry(1.0, 0.11, 0.12);
      const pilingGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.72, 6);
      this.railGeos.push(postGeo, capGeo, railBarGeo, pilingGeo);

      const postInst = new THREE.InstancedMesh(postGeo, vermilionMat, railTiles.length);
      const capInst = new THREE.InstancedMesh(capGeo, goldMat, railTiles.length);
      const topBarInst = new THREE.InstancedMesh(railBarGeo, vermilionMat, railTiles.length);
      const midBarInst = new THREE.InstancedMesh(railBarGeo, vermilionMat, railTiles.length);
      const pilingInst = new THREE.InstancedMesh(pilingGeo, pilingMat, railTiles.length);

      const dummy = new THREE.Object3D();
      for (let i = 0; i < railTiles.length; i++) {
        const r = railTiles[i]!;
        const yb = r.yBase;
        // Post
        dummy.position.set(r.wx, yb + 0.36, r.wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, r.post ? 1.08 : 0.92, 1);
        dummy.updateMatrix();
        postInst.setMatrixAt(i, dummy.matrix);

        // Golden finial cap
        dummy.position.set(r.wx, yb + (r.post ? 0.78 : 0.7), r.wz);
        dummy.scale.setScalar(r.post ? 1.05 : 0.75);
        dummy.updateMatrix();
        capInst.setMatrixAt(i, dummy.matrix);

        // Top & mid horizontal rails
        dummy.rotation.set(0, r.horiz ? 0 : Math.PI / 2, 0);
        dummy.scale.set(1, 1, 1);
        dummy.position.set(r.wx, yb + 0.58, r.wz);
        dummy.updateMatrix();
        topBarInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(r.wx, yb + 0.28, r.wz);
        dummy.updateMatrix();
        midBarInst.setMatrixAt(i, dummy.matrix);

        // Timber bridge support piling dipping cleanly into Misty Lake
        dummy.rotation.set(0, 0, 0);
        dummy.position.set(r.wx, yb - 0.36, r.wz);
        dummy.scale.setScalar(r.post ? 1 : 0.001);
        dummy.updateMatrix();
        pilingInst.setMatrixAt(i, dummy.matrix);
      }

      postInst.castShadow = true;
      topBarInst.castShadow = true;
      freezeStaticTransforms(postInst);
      freezeStaticTransforms(capInst);
      freezeStaticTransforms(topBarInst);
      freezeStaticTransforms(midBarInst);
      freezeStaticTransforms(pilingInst);
      this.railGroup.add(postInst, capInst, topBarInst, midBarInst, pilingInst);
    }
  }

  update(dt: number, fxNowMs: number, weather: IncidentWeather, fogColor: THREE.Color, fogDensity: number): void {
    this.waterMat.uniforms.uTime!.value = fxNowMs * 0.001;
    this.waterMat.uniforms.uFogColor!.value.copy(fogColor);
    this.waterMat.uniforms.uFogDensity!.value = fogDensity;

    const shallow = this.waterMat.uniforms.uShallowColor!.value as THREE.Color;
    const deep = this.waterMat.uniforms.uDeepColor!.value as THREE.Color;
    const glint = this.waterMat.uniforms.uGlintColor!.value as THREE.Color;

    let moonTarget = 0;
    if (weather === "scarlet") {
      this.tmpWaterA.setHex(0x8c475e);
      this.tmpWaterB.setHex(0x4a1d32);
      this.tmpWaterC.setHex(0xffc7d4);
    } else if (weather === "night") {
      this.tmpWaterA.setHex(0x21416b);
      this.tmpWaterB.setHex(0x0f203d);
      this.tmpWaterC.setHex(0xbfdbfe);
      moonTarget = 1.0;
    } else if (weather === "snow") {
      this.tmpWaterA.setHex(0x63a6cc);
      this.tmpWaterB.setHex(0x3a6f96);
      this.tmpWaterC.setHex(0xf8fafc);
    } else {
      this.tmpWaterA.setHex(0x4ba0d4);
      this.tmpWaterB.setHex(0x286796);
      this.tmpWaterC.setHex(0xdcf4ff);
    }
    const alpha = Math.min(1, 1 - Math.exp(-Math.max(0.016, dt) * 3.2));
    shallow.lerp(this.tmpWaterA, alpha);
    deep.lerp(this.tmpWaterB, alpha);
    glint.lerp(this.tmpWaterC, alpha);
    this.curMoonGlow += (moonTarget - this.curMoonGlow) * alpha;
    this.waterMat.uniforms.uMoonGlow!.value = this.curMoonGlow;
  }

  dispose(): void {
    this.clearBuilt();
    this.terrainTex.dispose();
    this.waterMesh.geometry.dispose();
    this.waterMat.dispose();
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
  }
}
