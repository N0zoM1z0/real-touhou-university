import * as THREE from "three";
import type { IncidentWeather } from "../weather";
import type { LanternLightAnchor } from "./entities3d";

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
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

    // Subtle twinkling Gensokyo starfield during Imperishable Night (visible even at low horizon angles!)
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
    lanternGlow: 0.14,
    particleColorA: 0xffb7d5, // Sakura petals
    particleColorB: 0xfde68a, // Sunlit pollen / spores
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
    particleColorA: 0xfef08a, // Golden fireflies
    particleColorB: 0x86efac, // Bamboo forest glow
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
    particleColorA: 0xffffff, // Spring snow
    particleColorB: 0xfbcfe8, // Cherry petals
    particleSize: 0.26,
  },
};

const PARTICLE_COUNT = 340;
const POINT_LIGHT_POOL = 6;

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
 * Orchestrates all 4 Gensokyo Incident Weather modes in 3D:
 *  - Custom shader 3D sky dome with twinkling stars
 *  - Luminous Imperishable Full Moon with additive halo
 *  - Smooth cross-fading sun/moon lighting & FogExp2
 *  - Dynamic nearest-6 campus lantern PointLights + additive glow halos across all light anchors
 *  - 340 depth-sorted 3D biome & weather particles with Sakuya Time Stop freeze parity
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

  // Dynamic lantern lights & additive halos (zero per-frame scratch allocations)
  private pointLights: THREE.PointLight[] = [];
  private bestIdxScratch = new Int32Array(POINT_LIGHT_POOL);
  private bestD2Scratch = new Float64Array(POINT_LIGHT_POOL);
  private haloGroup = new THREE.Group();
  private haloSprites: Array<{ sprite: THREE.Sprite; anchor: LanternLightAnchor }> = [];
  private builtAnchorVer = -1;

  // 3D Particles
  private particles: THREE.Points;
  private partPos: Float32Array;
  private partCol: Float32Array;
  private partSeeds: Float32Array;
  private partMat: THREE.PointsMaterial;

  // Smoothly interpolated weather colors & scalars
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
  private lastParticleWeather: IncidentWeather | null = null;
  private lastFxNow = 0;

  private tmpColor = new THREE.Color();

  constructor() {
    this.group.name = "Weather3D";
    this.glowTex = createSoftGlowTexture();
    // Crisp soft diamond/petal texture for NormalBlending sakura petals & spring snow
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

    // 1. 3D Sky Dome centered on camera
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: this.curSkyTop.clone() },
        uHorizonColor: { value: this.curSkyHorizon.clone() },
        uBottomColor: { value: this.curSkyBottom.clone() },
        uStarAmount: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(185, 24, 16), this.skyMat);
    this.skyMesh.renderOrder = -2;
    this.group.add(this.skyMesh);

    // 2. Giant Imperishable Full Moon in the northern Gensokyo sky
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

    // 3. Pooled dynamic PointLights for nearest campus lanterns/bonfires at night
    for (let i = 0; i < POINT_LIGHT_POOL; i++) {
      const pl = new THREE.PointLight(0xffc66d, 0, 11, 1.8);
      this.pointLights.push(pl);
      this.group.add(pl);
    }
    this.group.add(this.haloGroup);

    // 4. 3D Biome & Incident Weather particles
    this.partPos = new Float32Array(PARTICLE_COUNT * 3);
    this.partCol = new Float32Array(PARTICLE_COUNT * 3);
    this.partSeeds = new Float32Array(PARTICLE_COUNT * 4);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.partPos[i * 3] = (Math.random() - 0.5) * 34;
      this.partPos[i * 3 + 1] = 0.4 + Math.random() * 9.5;
      this.partPos[i * 3 + 2] = (Math.random() - 0.5) * 34;
      this.partSeeds[i * 4] = Math.random() * Math.PI * 2;
      this.partSeeds[i * 4 + 1] = 0.6 + Math.random() * 0.9;
      this.partSeeds[i * 4 + 2] = Math.random();
      this.partSeeds[i * 4 + 3] = (Math.random() - 0.5) * 2;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute("position", new THREE.BufferAttribute(this.partPos, 3));
    partGeo.setAttribute("color", new THREE.BufferAttribute(this.partCol, 3));
    this.partMat = new THREE.PointsMaterial({
      size: 0.25,
      map: this.glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.particles = new THREE.Points(partGeo, this.partMat);
    this.particles.frustumCulled = false;
    this.group.add(this.particles);
  }

  private syncHalos(anchors: LanternLightAnchor[], buildVersion: number): void {
    if (this.builtAnchorVer === buildVersion) return;
    this.builtAnchorVer = buildVersion;
    while (this.haloGroup.children.length > 0) {
      const c = this.haloGroup.children[0]!;
      this.haloGroup.remove(c);
      if (c instanceof THREE.Sprite) (c.material as THREE.Material).dispose();
    }
    this.haloSprites.length = 0;

    for (const a of anchors) {
      const mat = new THREE.SpriteMaterial({
        map: this.glowTex,
        color: a.color,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(a.x, a.y, a.z);
      const baseScale = a.kind === "bonfire" ? 2.6 : a.kind === "stall" ? 2.2 : 1.75;
      sp.scale.set(baseScale, baseScale, 1);
      this.haloGroup.add(sp);
      this.haloSprites.push({ sprite: sp, anchor: a });
    }
  }

  private recolorParticles(weather: IncidentWeather): void {
    if (this.lastParticleWeather === weather) return;
    this.lastParticleWeather = weather;
    const pal = PALETTES[weather];
    const cA = new THREE.Color(pal.particleColorA);
    const cB = new THREE.Color(pal.particleColorB);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const mixT = this.partSeeds[i * 4 + 2]!;
      this.tmpColor.copy(cA).lerp(cB, mixT);
      this.partCol[i * 3] = this.tmpColor.r;
      this.partCol[i * 3 + 1] = this.tmpColor.g;
      this.partCol[i * 3 + 2] = this.tmpColor.b;
    }
    (this.particles.geometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    this.partMat.size = pal.particleSize;
    const useNormal = weather === "clear" || weather === "snow";
    this.partMat.map = useNormal ? this.petalTex : this.glowTex;
    this.partMat.blending = useNormal ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.partMat.opacity = useNormal ? 0.8 : 0.94;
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
    entitiesBuildVer = 0
  ): void {
    const pal = PALETTES[weather];
    const alpha = Math.min(1, 1 - Math.exp(-dt * 3.2));

    // 1. Smoothly cross-fade sky, fog & lighting palettes
    this.curSkyTop.lerp(this.tmpColor.setHex(pal.skyTop), alpha);
    this.curSkyHorizon.lerp(this.tmpColor.setHex(pal.skyHorizon), alpha);
    this.curSkyBottom.lerp(this.tmpColor.setHex(pal.skyBottom), alpha);
    this.curFog.lerp(this.tmpColor.setHex(pal.fogHex), alpha);
    this.curSun.lerp(this.tmpColor.setHex(pal.sunHex), alpha);
    this.curHemiSky.lerp(this.tmpColor.setHex(pal.hemiSky), alpha);
    this.curHemiGround.lerp(this.tmpColor.setHex(pal.hemiGround), alpha);

    this.curFogDensity += (pal.fogDensity - this.curFogDensity) * alpha;
    this.curSunIntensity += (pal.sunIntensity - this.curSunIntensity) * alpha;
    this.curHemiIntensity += (pal.hemiIntensity - this.curHemiIntensity) * alpha;
    this.curStar += (pal.starAmount - this.curStar) * alpha;
    this.curMoon += (pal.moonOpacity - this.curMoon) * alpha;
    this.curLanternGlow += (pal.lanternGlow - this.curLanternGlow) * alpha;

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

    // 2. Sky dome & Full Moon track camera position seamlessly
    this.skyMesh.position.copy(camPos);
    (this.skyMat.uniforms.uTopColor!.value as THREE.Color).copy(this.curSkyTop);
    (this.skyMat.uniforms.uHorizonColor!.value as THREE.Color).copy(this.curSkyHorizon);
    (this.skyMat.uniforms.uBottomColor!.value as THREE.Color).copy(this.curSkyBottom);
    this.skyMat.uniforms.uStarAmount!.value = this.curStar;
    this.skyMat.uniforms.uTime!.value = fxNowMs * 0.001;

    this.moonGroup.visible = this.curMoon > 0.02;
    if (this.moonGroup.visible) {
      // Hover dramatically just above the northern Youkai Mountain peaks so Scenic views frame the Full Moon!
      this.moonGroup.position.set(camPos.x - 10, camPos.y + 10, camPos.z - 132);
      this.moonDiscMat.opacity = this.curMoon;
      this.moonHaloMat.opacity = this.curMoon * 0.65;
    }

    // 3. Campus lantern halos & nearest-6 PointLights
    this.syncHalos(lightAnchors, entitiesBuildVer);
    const flickerT = fxNowMs * 0.006;
    for (let i = 0; i < this.haloSprites.length; i++) {
      const h = this.haloSprites[i]!;
      const flick = h.anchor.kind === "bonfire" ? 0.85 + 0.25 * Math.sin(flickerT * 2.1 + i) : 0.92 + 0.08 * Math.sin(flickerT + i * 1.7);
      const mat = h.sprite.material as THREE.SpriteMaterial;
      mat.opacity = Math.min(0.95, this.curLanternGlow * h.anchor.intensity * 0.72 * flick);
      h.sprite.visible = mat.opacity > 0.04;
    }

    if (this.curLanternGlow > 0.22 && lightAnchors.length > 0) {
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
          pl.intensity = this.curLanternGlow * 3.8 * a.intensity * flick;
        } else {
          pl.intensity = 0;
        }
      }
    } else {
      for (let k = 0; k < POINT_LIGHT_POOL; k++) this.pointLights[k]!.intensity = 0;
    }

    // 4. 3D Biome & Weather Particles (respecting Sakuya Time Stop via fxNowMs delta!)
    this.recolorParticles(weather);
    const fxDt = this.lastFxNow > 0 ? Math.max(0, Math.min(0.08, (fxNowMs - this.lastFxNow) * 0.001)) : dt;
    this.lastFxNow = fxNowMs;

    const span = 34;
    const halfSpan = span * 0.5;
    const isNight = weather === "night";
    const isSnow = weather === "snow";
    const fallSpeed = isNight ? 0.0 : isSnow ? 1.85 : weather === "scarlet" ? 0.35 : 0.72;
    const windX = isNight ? 0.32 : isSnow ? -0.95 : weather === "scarlet" ? 0.75 : 0.45;
    const tSec = fxNowMs * 0.001;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const seed = this.partSeeds[i * 4]!;
      const spd = this.partSeeds[i * 4 + 1]!;
      const drift = this.partSeeds[i * 4 + 3]!;

      let x = this.partPos[i3]!;
      let y = this.partPos[i3 + 1]!;
      let z = this.partPos[i3 + 2]!;

      if (fxDt > 0) {
        if (isNight) {
          // Gentle bobbing fireflies near ground & shrubs
          x += Math.sin(tSec * 1.1 + seed) * 0.55 * fxDt;
          y += Math.cos(tSec * 1.6 + seed * 1.3) * 0.42 * fxDt;
          z += Math.cos(tSec * 0.95 + seed * 0.7) * 0.55 * fxDt;
          if (y < 0.45) y = 0.45 + Math.random() * 2.2;
          if (y > 4.2) y = 1.2 + Math.random() * 2.0;
        } else {
          x += (windX * spd + Math.sin(tSec * 1.4 + seed) * 0.45) * fxDt;
          y -= fallSpeed * spd * fxDt;
          z += (drift * 0.35 + Math.cos(tSec * 1.2 + seed) * 0.35) * fxDt;
          if (y < 0.1) y = 8.5 + Math.random() * 2.5;
        }
      }

      // True modulo wrap around camera target (survives Yukari Gap warps & Catapult launches!)
      x = camTarget.x + ((((x - camTarget.x + halfSpan) % span) + span) % span) - halfSpan;
      z = camTarget.z + ((((z - camTarget.z + halfSpan) % span) + span) % span) - halfSpan;

      this.partPos[i3] = x;
      this.partPos[i3 + 1] = y;
      this.partPos[i3 + 2] = z;
    }
    (this.particles.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }

  dispose(): void {
    this.skyMesh.geometry.dispose();
    this.skyMat.dispose();
    this.moonDiscGeo.dispose();
    this.moonDiscMat.dispose();
    this.moonHaloMat.dispose();
    this.glowTex.dispose();
    this.petalTex.dispose();
    this.particles.geometry.dispose();
    this.partMat.dispose();
    for (const h of this.haloSprites) (h.sprite.material as THREE.Material).dispose();
  }
}
