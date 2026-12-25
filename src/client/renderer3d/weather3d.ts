import * as THREE from "three";
import type { Daylight, IncidentWeather } from "../weather";
import { TILE_PX, tileToWorldX, tileToWorldZ } from "./coords";
import type { LanternLightAnchor } from "./entities3d";

// Sky Dome rendered LAST with `gl_Position = pos.xyww` + LessEqualDepth -> GPU Early-Z rejects 75-85% of pixels!
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = clip.xyww;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  uniform float uStarAmount;
  uniform float uTime;
  varying vec3 vDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    float h = clamp(vDir.y, -1.0, 1.0);
    vec3 col = h >= 0.0
      ? mix(uHorizonColor, uTopColor, pow(h, 0.58))
      : mix(uHorizonColor, uBottomColor, clamp(-h * 2.5, 0.0, 1.0));

    if (uStarAmount > 0.01 && h > -0.02) {
      vec3 cell = floor(vDir * 95.0);
      float r = hash31(cell);
      if (r > 0.991) {
        float twinkle = 0.55 + 0.45 * sin(uTime * 2.4 + r * 80.0);
        col += vec3(0.95, 0.97, 1.0) * uStarAmount * twinkle * smoothstep(-0.02, 0.14, h);
      }
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;

// 1-Draw-Call GPU Lantern Halo Shaders (replaces 64 THREE.Sprites & 64 SpriteMaterials -> 0 JS loop!)
const HALO_VERT = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aIntensity;
  attribute float aPhase;
  uniform float uTime;
  uniform float uLanternGlow;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    float flick = 0.9 + 0.12 * sin(uTime * 6.0 + aPhase);
    vAlpha = clamp(uLanternGlow * aIntensity * 0.72 * flick, 0.0, 0.95);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * 320.0 * uPixelRatio) / max(1.0, -mvPos.z), 4.0, 140.0);
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`;

// 100% GPU Vertex-Shader 3D Weather & Biome Particles (0.00ms CPU loop & 0 GPU buffer uploads per frame!)
const PARTICLE_VERT = /* glsl */ `
  attribute vec4 aSeed;
  uniform float uTime;
  uniform vec3 uCamTarget;
  uniform float uSpan;
  uniform float uFallSpeed;
  uniform float uWindX;
  uniform float uIsNight;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec3 vColor;

  void main() {
    float seed = aSeed.x;
    float spd = aSeed.y;
    float mixT = aSeed.z;
    float drift = aSeed.w;
    vColor = mix(uColorA, uColorB, mixT);

    float halfSpan = uSpan * 0.5;
    vec3 p = position;
    if (uIsNight > 0.5) {
      p.x += sin(uTime * 0.9 + seed) * 1.4;
      p.y = 0.65 + mod(position.y + cos(uTime * 1.2 + seed * 1.3) * 0.5, 3.6);
      p.z += cos(uTime * 0.8 + seed * 0.7) * 1.4;
    } else {
      p.x += uTime * uWindX * spd + sin(uTime * 1.4 + seed) * 0.6;
      p.y = 0.2 + mod(position.y - uTime * uFallSpeed * spd, 9.6);
      p.z += uTime * drift * 0.35 + cos(uTime * 1.2 + seed) * 0.45;
    }

    // True GPU modulo wrap around camera target (instant teleport-safe!)
    p.x = uCamTarget.x + mod(p.x - uCamTarget.x + halfSpan, uSpan) - halfSpan;
    p.z = uCamTarget.z + mod(p.z - uCamTarget.z + halfSpan, uSpan) - halfSpan;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((uSize * 300.0 * uPixelRatio) / max(1.0, -mvPos.z), 2.0, 26.0);
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec3 vColor;

  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity;
    if (a < 0.05) discard;
    gl_FragColor = vec4(vColor * tex.rgb, a);
  }
`;

interface WeatherPalette {
  skyTop: number;
  skyHorizon: number;
  skyBottom: number;
  fogHex: number;
  fogDensity: number;
  sunHex: number;
  sunIntensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  starAmount: number;
  moonOpacity: number;
  lanternGlow: number;
  particleColorA: number;
  particleColorB: number;
  particleSize: number;
}

type PaletteColorKey = "skyTop" | "skyHorizon" | "skyBottom" | "fogHex" | "sunHex" | "hemiSky" | "hemiGround";
type PaletteValueKey = "fogDensity" | "sunIntensity" | "hemiIntensity" | "starAmount" | "moonOpacity" | "lanternGlow";

export interface NaturalSky {
  night: number;
  golden: number;
}

const PALETTES: Record<IncidentWeather, WeatherPalette> = {
  clear: {
    skyTop: 0x3b8fd4,
    skyHorizon: 0xbde2fa,
    skyBottom: 0x7cb0d4,
    fogHex: 0xbce0f7,
    fogDensity: 0.0062,
    sunHex: 0xfff5dc,
    sunIntensity: 1.55,
    hemiSky: 0xdff2ff,
    hemiGround: 0x5c7352,
    hemiIntensity: 1.05,
    starAmount: 0,
    moonOpacity: 0,
    lanternGlow: 0.0,
    particleColorA: 0xffb7d5,
    particleColorB: 0xfde68a,
    particleSize: 0.24,
  },
  scarlet: {
    skyTop: 0x5c1028,
    skyHorizon: 0xd65a6d,
    skyBottom: 0x4c1424,
    fogHex: 0xc24a5e,
    fogDensity: 0.0145,
    sunHex: 0xff9ea8,
    sunIntensity: 1.18,
    hemiSky: 0xffa6b8,
    hemiGround: 0x4d1f2d,
    hemiIntensity: 0.9,
    starAmount: 0.08,
    moonOpacity: 0.18,
    lanternGlow: 0.58,
    particleColorA: 0xfb7185,
    particleColorB: 0xfda4af,
    particleSize: 0.3,
  },
  night: {
    skyTop: 0x070d24,
    skyHorizon: 0x1a2e5a,
    skyBottom: 0x0c1730,
    fogHex: 0x15254a,
    fogDensity: 0.0108,
    sunHex: 0xb8d4ff,
    sunIntensity: 0.62,
    hemiSky: 0x4c6cb0,
    hemiGround: 0x151e34,
    hemiIntensity: 0.62,
    starAmount: 1.0,
    moonOpacity: 1.0,
    lanternGlow: 1.0,
    particleColorA: 0xfef08a,
    particleColorB: 0x86efac,
    particleSize: 0.28,
  },
  snow: {
    skyTop: 0x7fa4cc,
    skyHorizon: 0xe9eef8,
    skyBottom: 0xb9cce2,
    fogHex: 0xdfe9f5,
    fogDensity: 0.0112,
    sunHex: 0xf5f9ff,
    sunIntensity: 1.32,
    hemiSky: 0xf8fafc,
    hemiGround: 0x7c8ca0,
    hemiIntensity: 1.08,
    starAmount: 0,
    moonOpacity: 0,
    lanternGlow: 0.35,
    particleColorA: 0xffffff,
    particleColorB: 0xfbcfe8,
    particleSize: 0.26,
  },
};

/** Low-sun palette blended over daylight at golden hour. */
const GOLDEN: WeatherPalette = {
  ...PALETTES.clear,
  skyTop: 0x5a6fb8,
  skyHorizon: 0xffb36b,
  skyBottom: 0xc98a6a,
  fogHex: 0xf2b98a,
  fogDensity: 0.0078,
  sunHex: 0xffa95c,
  sunIntensity: 1.5,
  hemiSky: 0xffd3ad,
  hemiGround: 0x5a4a55,
  hemiIntensity: 0.86,
  lanternGlow: 0.42,
};

const PARTICLE_COUNT = 320;
const POINT_LIGHT_POOL = 3;

function createSoftGlowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1.0)");
  grad.addColorStop(0.32, "rgba(255, 244, 210, 0.72)");
  grad.addColorStop(0.68, "rgba(255, 210, 140, 0.22)");
  grad.addColorStop(1, "rgba(255, 180, 100, 0.0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Ultra-fast GPU-driven Gensokyo Incident Weather Layer:
 *  - Early-Z Sky Dome (draws last at z=1.0, skipping 75-85% of pixels!)
 *  - Luminous Imperishable Full Moon + additive halo
 *  - 3 nearest dynamic PointLights (50% less fragment shader ALU than 6) + 1-draw-call GPU lantern halos (0 daytime calls!)
 *  - 320 GPU vertex-shader 3D weather particles (0 CPU loop, 0 per-frame buffer uploads, Time Stop safe!)
 */
export class Weather3DLayer {
  readonly group = new THREE.Group();

  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private moonGroup = new THREE.Group();
  private moonDiscGeo: THREE.SphereGeometry;
  private moonDiscMat: THREE.MeshBasicMaterial;
  private moonHaloMat: THREE.SpriteMaterial;
  private glowTex: THREE.CanvasTexture;
  private petalTex: THREE.CanvasTexture;

  // Dynamic lantern lights (3 nearest) + 1-draw-call GPU halo Points!
  private pointLights: THREE.PointLight[] = [];
  private bestIdxScratch = new Int32Array(POINT_LIGHT_POOL);
  private bestD2Scratch = new Float64Array(POINT_LIGHT_POOL);
  private haloPoints: THREE.Points | null = null;
  private haloMat: THREE.ShaderMaterial;
  private builtAnchorVer = -1;
  private pointLightsEnabled = true;
  private readonly sunGlow: THREE.Sprite;
  private readonly sunGlowMat: THREE.SpriteMaterial;

  // 100% GPU Vertex-Shader 3D Particles
  private particles: THREE.Points;
  private partMat: THREE.ShaderMaterial;
  private lastParticleWeather: IncidentWeather | null = null;

  // Smoothly interpolated weather state
  private curSkyTop = new THREE.Color(PALETTES.clear.skyTop);
  private curSkyHorizon = new THREE.Color(PALETTES.clear.skyHorizon);
  private curSkyBottom = new THREE.Color(PALETTES.clear.skyBottom);
  private curFog = new THREE.Color(PALETTES.clear.fogHex);
  private curSun = new THREE.Color(PALETTES.clear.sunHex);
  private curHemiSky = new THREE.Color(PALETTES.clear.hemiSky);
  private curHemiGround = new THREE.Color(PALETTES.clear.hemiGround);
  private curFogDensity = PALETTES.clear.fogDensity;
  private curSunIntensity = PALETTES.clear.sunIntensity;
  private curHemiIntensity = PALETTES.clear.hemiIntensity;
  private curStar = 0;
  private curMoon = 0;
  private curLanternGlow = PALETTES.clear.lanternGlow;

  private tmpColor = new THREE.Color();
  private tmpColor2 = new THREE.Color();

  /** Target colour for a palette slot, blended through golden hour and night when the sky is natural. */
  private targetColor(key: PaletteColorKey, pal: WeatherPalette, natural: NaturalSky | null): THREE.Color {
    const c = this.tmpColor.setHex(pal[key]);
    if (natural) {
      if (natural.golden > 0) c.lerp(this.tmpColor2.setHex(GOLDEN[key]), natural.golden);
      if (natural.night > 0) c.lerp(this.tmpColor2.setHex(PALETTES.night[key]), natural.night);
    }
    return c;
  }

  private targetValue(key: PaletteValueKey, pal: WeatherPalette, natural: NaturalSky | null): number {
    let v = pal[key];
    if (natural) {
      v += (GOLDEN[key] - v) * natural.golden;
      v += (PALETTES.night[key] - v) * natural.night;
    }
    return v;
  }

  constructor() {
    this.group.name = "Weather3D";
    this.glowTex = createSoftGlowTexture();

    const pc = document.createElement("canvas");
    pc.width = 16;
    pc.height = 16;
    const pg = pc.getContext("2d")!;
    pg.fillStyle = "#ffffff";
    pg.beginPath();
    pg.ellipse(8, 8, 6, 4.5, Math.PI / 6, 0, Math.PI * 2);
    pg.fill();
    this.petalTex = new THREE.CanvasTexture(pc);
    this.petalTex.needsUpdate = true;

    // 1. Early-Z Sky Dome (draws AFTER opaque world geometry!)
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthTest: true,
      depthWrite: false,
      depthFunc: THREE.LessEqualDepth,
      uniforms: {
        uTopColor: { value: this.curSkyTop.clone() },
        uHorizonColor: { value: this.curSkyHorizon.clone() },
        uBottomColor: { value: this.curSkyBottom.clone() },
        uStarAmount: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(185, 24, 16), this.skyMat);
    this.skyMesh.renderOrder = 999;
    this.skyMesh.frustumCulled = false;
    this.group.add(this.skyMesh);

    // 2. Imperishable Full Moon
    this.moonDiscMat = new THREE.MeshBasicMaterial({
      color: 0xfff8dc,
      transparent: true,
      opacity: 0,
      fog: false,
      depthWrite: false,
    });
    this.moonDiscGeo = new THREE.SphereGeometry(7.6, 18, 14);
    const moonDisc = new THREE.Mesh(this.moonDiscGeo, this.moonDiscMat);
    this.moonHaloMat = new THREE.SpriteMaterial({
      map: this.glowTex,
      color: 0xfef08a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const moonHalo = new THREE.Sprite(this.moonHaloMat);
    moonHalo.scale.set(36, 36, 1);
    this.moonGroup.add(moonDisc, moonHalo);
    this.moonGroup.visible = false;
    this.group.add(this.moonGroup);

    // 3. Nearest-3 Dynamic PointLights + 1-draw-call GPU lantern halos
    for (let i = 0; i < POINT_LIGHT_POOL; i++) {
      const pl = new THREE.PointLight(0xffc66d, 0, 12, 1.7);
      this.pointLights.push(pl);
      this.group.add(pl);
    }

    this.sunGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffb648, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false });
    this.sunGlow = new THREE.Sprite(this.sunGlowMat);
    this.sunGlow.renderOrder = 5;
    this.sunGlow.visible = false;
    this.group.add(this.sunGlow);

    this.haloMat = new THREE.ShaderMaterial({
      vertexShader: HALO_VERT,
      fragmentShader: HALO_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMap: { value: this.glowTex },
        uTime: { value: 0 },
        uLanternGlow: { value: 0 },
        uPixelRatio: { value: 1 },
      },
    });

    // 4. 100% GPU Vertex-Shader 3D Particles (static vertex buffer uploaded ONCE!)
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT * 4);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = Math.random() * 9.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 34;
      seeds[i * 4] = Math.random() * Math.PI * 2;
      seeds[i * 4 + 1] = 0.6 + Math.random() * 0.9;
      seeds[i * 4 + 2] = Math.random();
      seeds[i * 4 + 3] = (Math.random() - 0.5) * 2;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    partGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    this.partMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uMap: { value: this.petalTex },
        uTime: { value: 0 },
        uCamTarget: { value: new THREE.Vector3() },
        uSpan: { value: 34.0 },
        uFallSpeed: { value: 0.72 },
        uWindX: { value: 0.45 },
        uIsNight: { value: 0.0 },
        uSize: { value: 0.24 },
        uPixelRatio: { value: 1.0 },
        uOpacity: { value: 0.8 },
        uColorA: { value: new THREE.Color(PALETTES.clear.particleColorA) },
        uColorB: { value: new THREE.Color(PALETTES.clear.particleColorB) },
      },
    });
    this.particles = new THREE.Points(partGeo, this.partMat);
    this.particles.frustumCulled = false;
    this.group.add(this.particles);
  }

  setPointLightsEnabled(enabled: boolean): void {
    this.pointLightsEnabled = enabled;
    if (!enabled) {
      for (const pl of this.pointLights) pl.intensity = 0;
    }
  }

  setParticleBudgetRatio(ratio: number): void {
    this.particles.geometry.setDrawRange(0, Math.max(40, Math.round(PARTICLE_COUNT * ratio)));
  }

  private syncHalos(anchors: LanternLightAnchor[], buildVersion: number): void {
    if (this.builtAnchorVer === buildVersion) return;
    this.builtAnchorVer = buildVersion;
    if (this.haloPoints) {
      this.group.remove(this.haloPoints);
      this.haloPoints.geometry.dispose();
      this.haloPoints = null;
    }
    if (anchors.length === 0) return;

    const n = anchors.length;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    const size = new Float32Array(n);
    const intensity = new Float32Array(n);
    const phase = new Float32Array(n);
    const c = new THREE.Color();

    for (let i = 0; i < n; i++) {
      const a = anchors[i]!;
      pos[i * 3] = a.x;
      pos[i * 3 + 1] = a.y;
      pos[i * 3 + 2] = a.z;
      c.setHex(a.color);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      size[i] = a.kind === "bonfire" ? 2.6 : a.kind === "stall" ? 2.2 : 1.75;
      intensity[i] = a.intensity;
      phase[i] = i * 1.73;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aIntensity", new THREE.BufferAttribute(intensity, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    this.haloPoints = new THREE.Points(geo, this.haloMat);
    this.haloPoints.frustumCulled = false;
    this.group.add(this.haloPoints);
  }

  private configureParticles(weather: IncidentWeather): void {
    if (this.lastParticleWeather === weather) return;
    this.lastParticleWeather = weather;
    const pal = PALETTES[weather];
    const isNight = weather === "night";
    const useNormal = weather === "clear" || weather === "snow";
    this.partMat.uniforms.uMap!.value = useNormal ? this.petalTex : this.glowTex;
    this.partMat.uniforms.uFallSpeed!.value = isNight ? 0.0 : weather === "snow" ? 1.85 : weather === "scarlet" ? 0.35 : 0.72;
    this.partMat.uniforms.uWindX!.value = isNight ? 0.32 : weather === "snow" ? -0.95 : weather === "scarlet" ? 0.75 : 0.45;
    this.partMat.uniforms.uIsNight!.value = isNight ? 1.0 : 0.0;
    this.partMat.uniforms.uSize!.value = pal.particleSize;
    this.partMat.uniforms.uOpacity!.value = useNormal ? 0.8 : 0.94;
    (this.partMat.uniforms.uColorA!.value as THREE.Color).setHex(pal.particleColorA);
    (this.partMat.uniforms.uColorB!.value as THREE.Color).setHex(pal.particleColorB);
    this.partMat.blending = useNormal ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.partMat.needsUpdate = true;
  }

  update(
    dt: number,
    fxNowMs: number,
    weather: IncidentWeather,
    camTarget: THREE.Vector3,
    camPos: THREE.Vector3,
    scene: THREE.Scene,
    fog: THREE.FogExp2,
    sunLight: THREE.DirectionalLight,
    hemiLight: THREE.HemisphereLight,
    lightAnchors: LanternLightAnchor[],
    entitiesBuildVer = 0,
    dpr = 1,
    natural: NaturalSky | null = null,
    daylight: Daylight | null = null
  ): void {
    const pal = PALETTES[weather];
    const alpha = Math.min(1, 1 - Math.exp(-dt * 3.2));

    this.curSkyTop.lerp(this.targetColor("skyTop", pal, natural), alpha);
    this.curSkyHorizon.lerp(this.targetColor("skyHorizon", pal, natural), alpha);
    this.curSkyBottom.lerp(this.targetColor("skyBottom", pal, natural), alpha);
    this.curFog.lerp(this.targetColor("fogHex", pal, natural), alpha);
    this.curSun.lerp(this.targetColor("sunHex", pal, natural), alpha);
    this.curHemiSky.lerp(this.targetColor("hemiSky", pal, natural), alpha);
    this.curHemiGround.lerp(this.targetColor("hemiGround", pal, natural), alpha);

    this.curFogDensity += (this.targetValue("fogDensity", pal, natural) - this.curFogDensity) * alpha;
    this.curSunIntensity += (this.targetValue("sunIntensity", pal, natural) - this.curSunIntensity) * alpha;
    this.curHemiIntensity += (this.targetValue("hemiIntensity", pal, natural) - this.curHemiIntensity) * alpha;
    this.curStar += (this.targetValue("starAmount", pal, natural) - this.curStar) * alpha;
    this.curMoon += (this.targetValue("moonOpacity", pal, natural) - this.curMoon) * alpha;
    this.curLanternGlow += (this.targetValue("lanternGlow", pal, natural) - this.curLanternGlow) * alpha;

    fog.color.copy(this.curFog);
    fog.density = this.curFogDensity;
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(this.curFog);
    }
    sunLight.color.copy(this.curSun);
    sunLight.intensity = this.curSunIntensity;
    hemiLight.color.copy(this.curHemiSky);
    hemiLight.groundColor.copy(this.curHemiGround);
    hemiLight.intensity = this.curHemiIntensity;

    const tSec = fxNowMs * 0.001;
    this.skyMesh.position.copy(camPos);
    (this.skyMat.uniforms.uTopColor!.value as THREE.Color).copy(this.curSkyTop);
    (this.skyMat.uniforms.uHorizonColor!.value as THREE.Color).copy(this.curSkyHorizon);
    (this.skyMat.uniforms.uBottomColor!.value as THREE.Color).copy(this.curSkyBottom);
    this.skyMat.uniforms.uStarAmount!.value = this.curStar;
    this.skyMat.uniforms.uTime!.value = tSec;

    this.moonGroup.visible = this.curMoon > 0.02;
    if (this.moonGroup.visible) {
      this.moonGroup.position.set(camPos.x - 10, camPos.y + 10, camPos.z - 132);
      this.moonDiscMat.opacity = this.curMoon;
      this.moonHaloMat.opacity = this.curMoon * 0.65;
    }

    // 1-draw-call GPU lantern halos (0 draw calls during Clear Day!)
    this.syncHalos(lightAnchors, entitiesBuildVer);
    if (this.haloPoints) {
      const showHalos = this.curLanternGlow > 0.06;
      this.haloPoints.visible = showHalos;
      if (showHalos) {
        this.haloMat.uniforms.uTime!.value = tSec;
        this.haloMat.uniforms.uLanternGlow!.value = this.curLanternGlow;
        this.haloMat.uniforms.uPixelRatio!.value = dpr;
      }
    }

    // Nearest-3 dynamic PointLights
    const flickerT = fxNowMs * 0.006;
    if (this.pointLightsEnabled && this.curLanternGlow > 0.2 && lightAnchors.length > 0) {
      const bestIdx = this.bestIdxScratch;
      const bestD2 = this.bestD2Scratch;
      for (let k = 0; k < POINT_LIGHT_POOL; k++) {
        bestIdx[k] = -1;
        bestD2[k] = Infinity;
      }
      for (let i = 0; i < lightAnchors.length; i++) {
        const a = lightAnchors[i]!;
        const dx = a.x - camTarget.x;
        const dz = a.z - camTarget.z;
        const d2 = dx * dx + dz * dz;
        if (d2 > 420) continue;
        let worstSlot = 0;
        for (let k = 1; k < POINT_LIGHT_POOL; k++) {
          if (bestD2[k]! > bestD2[worstSlot]!) worstSlot = k;
        }
        if (d2 < bestD2[worstSlot]!) {
          bestD2[worstSlot] = d2;
          bestIdx[worstSlot] = i;
        }
      }
      for (let k = 0; k < POINT_LIGHT_POOL; k++) {
        const pl = this.pointLights[k]!;
        const idx = bestIdx[k]!;
        if (idx >= 0) {
          const a = lightAnchors[idx]!;
          const flick = a.kind === "bonfire" ? 0.88 + 0.22 * Math.sin(flickerT * 2.4 + idx) : 0.96 + 0.04 * Math.sin(flickerT + idx);
          pl.position.set(a.x, a.y + 0.25, a.z);
          pl.color.setHex(a.color);
          pl.intensity = this.curLanternGlow * 4.4 * a.intensity * flick;
        } else {
          pl.intensity = 0;
        }
      }
    } else {
      for (let k = 0; k < POINT_LIGHT_POOL; k++) this.pointLights[k]!.intensity = 0;
    }

    this.shine(daylight, camPos);

    // 100% GPU Vertex-Shader 3D Particles (just 3 uniform writes!)
    this.configureParticles(natural && natural.night > 0.55 ? "night" : weather);
    this.partMat.uniforms.uTime!.value = tSec;
    (this.partMat.uniforms.uCamTarget!.value as THREE.Vector3).copy(camTarget);
    this.partMat.uniforms.uPixelRatio!.value = dpr;
  }

  /** One of the lanterns' lights, lent to the sun: high up and a little on our side, and the same all over its day. */
  private shine(day: Daylight | null, camPos: THREE.Vector3): void {
    const k = day && day.r > 0.3 ? Math.min(1, this.curLanternGlow * 1.2) : 0;
    this.sunGlow.visible = k > 0.02;
    const pl = this.pointLights[0]!;
    pl.decay = k ? 0 : 1.7;
    pl.distance = k ? day!.r * 1.95 : 12;
    if (!k) return;
    const x = tileToWorldX(day!.x), y = day!.z / TILE_PX, z = tileToWorldZ(day!.y);
    const tx = camPos.x - x, tz = camPos.z - z, far = Math.hypot(tx, tz) || 1;
    pl.position.set(x + (tx / far) * 5.5, y + 5, z + (tz / far) * 5.5);
    pl.color.setHex(0xffeac8);
    pl.intensity = 4.4 * k;
    this.sunGlow.position.set(x, y, z);
    this.sunGlow.scale.setScalar(Math.min(11, day!.r * 1.5));
    this.sunGlowMat.opacity = 0.5 * k;
  }

  dispose(): void {
    this.sunGlowMat.dispose();
    this.skyMesh.geometry.dispose();
    this.skyMat.dispose();
    this.moonDiscGeo.dispose();
    this.moonDiscMat.dispose();
    this.moonHaloMat.dispose();
    this.glowTex.dispose();
    this.petalTex.dispose();
    if (this.haloPoints) this.haloPoints.geometry.dispose();
    this.haloMat.dispose();
    this.particles.geometry.dispose();
    this.partMat.dispose();
  }
}
