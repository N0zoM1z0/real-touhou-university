import * as THREE from "three";
import { drawDoll } from "../dolls";
import type { TownGrid } from "../../shared/grid";
import type { AmbientCrittersController } from "../critters";
import type { PassportController } from "../passport";
import { SPELL_STYLES, type SpellFireworksController } from "../spell_fx";
import { GROUND_Y, px2DToWorld3D, tileToWorldX, tileToWorldZ, WATER_Y } from "./coords";

const FLANDRE_COLORS = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0x6366f1, 0xd946ef];
const MAX_SPELL_RINGS = 8;
const MAX_SPELL_ORBS = 180;
const MAX_TRAIL_ORBS = 48;

interface RabbitVisual {
  root: THREE.Group;
}

interface KoiVisual {
  root: THREE.Group;
  bodyMat: THREE.MeshLambertMaterial;
}

interface DollVisual {
  root: THREE.Mesh;
  tex: THREE.Texture;
}

const DOLL_CELL = 28;

interface CrowVisual {
  root: THREE.Group;
  wingL: THREE.Mesh;
  wingR: THREE.Mesh;
}

/**
 * Renders Phase 3 3D effects & living Gensokyo micro-life:
 *  - 3D Spell-Card Fireworks (expanding glowing rings + soaring 3D danmaku bursts)
 *  - 3D Passport unlockable cosmetic player trails + Flandre's Seven-Color Crystal Wings
 *  - 3D Living Ambient Critters (Lunar Rabbits, Misty Lake Koi, Wakasagihime/Kappa Periscope cameo,
 *    Shanghai & Hourai Dolls, luminous Myon spirits, and high-altitude flapping Tengu Crows)
 */
export class Fx3DLayer {
  readonly group = new THREE.Group();

  private spellRings: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }> = [];
  private spellOrbs: THREE.InstancedMesh;
  private trailOrbs: THREE.InstancedMesh;
  private flandreWings: THREE.Group;

  // Living critters
  private rabbits: RabbitVisual[] = [];
  private kois: KoiVisual[] = [];
  private dolls: DollVisual[] = [];
  private myons: THREE.Object3D[] = [];
  private crows: CrowVisual[] = [];
  private periscopeGroup: THREE.Group;
  private wakasagiRing: THREE.Mesh;

  private dummy = new THREE.Object3D();
  private tmpColor = new THREE.Color();
  private ownedGeos: THREE.BufferGeometry[] = [];
  private ownedMats: THREE.Material[] = [];

  constructor() {
    this.group.name = "Fx3D";

    // 1. Spell-Card Firework Rings
    const ringGeo = this.trackGeo(new THREE.TorusGeometry(1.0, 0.055, 8, 28));
    ringGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < MAX_SPELL_RINGS; i++) {
      const mat = this.trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xf43f5e,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.spellRings.push({ mesh, mat });
    }

    // 2. Spell-Card Firework Danmaku Orbs (single GPU instanced draw call!)
    const orbGeo = this.trackGeo(new THREE.OctahedronGeometry(0.16, 0));
    const orbMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.spellOrbs = new THREE.InstancedMesh(orbGeo, orbMat, MAX_SPELL_ORBS);
    this.spellOrbs.frustumCulled = false;
    this.spellOrbs.count = 0;
    this.group.add(this.spellOrbs);

    // 3. Passport Trail Orbs + Flandre's Seven-Color Crystal Wings
    const trailGeo = this.trackGeo(new THREE.OctahedronGeometry(0.11, 0));
    const trailMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.trailOrbs = new THREE.InstancedMesh(trailGeo, trailMat, MAX_TRAIL_ORBS);
    this.trailOrbs.frustumCulled = false;
    this.trailOrbs.count = 0;
    this.group.add(this.trailOrbs);

    this.flandreWings = new THREE.Group();
    const crystalGeo = this.trackGeo(new THREE.OctahedronGeometry(0.11, 0));
    const barMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0x1e1b4b }));
    const barGeo = this.trackGeo(new THREE.BoxGeometry(1.5, 0.035, 0.035));
    const wingBar = new THREE.Mesh(barGeo, barMat);
    wingBar.position.set(0, 0.72, -0.18);
    this.flandreWings.add(wingBar);
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 7; i++) {
        const cMat = this.trackMat(
          new THREE.MeshBasicMaterial({
            color: FLANDRE_COLORS[i]!,
            transparent: true,
            opacity: 0.92,
          })
        );
        const gem = new THREE.Mesh(crystalGeo, cMat);
        gem.position.set(side * (0.28 + i * 0.14), 0.56 + Math.sin((i / 6) * Math.PI) * 0.28, -0.2);
        gem.scale.set(0.75, 1.35, 0.75);
        this.flandreWings.add(gem);
      }
    }
    this.flandreWings.visible = false;
    this.group.add(this.flandreWings);

    // 4. Lake Cameo visuals (Kappa Submarine Periscope + Wakasagihime Mermaid Ripple)
    this.periscopeGroup = new THREE.Group();
    const brassMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 }));
    const lensMat = this.trackMat(new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    const tube = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.08, 0.09, 0.85, 8)), brassMat);
    tube.position.set(0, 0.4, 0);
    const head = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.24, 0.18, 0.18)), brassMat);
    head.position.set(0.06, 0.82, 0);
    const lens = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.075, 8, 6)), lensMat);
    lens.position.set(0.18, 0.82, 0);
    this.periscopeGroup.add(tube, head, lens);
    this.periscopeGroup.visible = false;
    this.group.add(this.periscopeGroup);

    const wakaGeo = this.trackGeo(new THREE.RingGeometry(0.46, 0.58, 22));
    wakaGeo.rotateX(-Math.PI / 2);
    const wakaMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    this.wakasagiRing = new THREE.Mesh(wakaGeo, wakaMat);
    this.wakasagiRing.visible = false;
    this.wakasagiRing.renderOrder = 2;
    this.group.add(this.wakasagiRing);
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.ownedGeos.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.ownedMats.push(m);
    return m;
  }

  private ensureRabbitPool(count: number): void {
    if (this.rabbits.length >= count) return;
    const whiteMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0xf8fafc }));
    const pinkMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0xf9a8d4 }));
    const bodyGeo = this.trackGeo(new THREE.SphereGeometry(0.18, 8, 6));
    const headGeo = this.trackGeo(new THREE.SphereGeometry(0.13, 8, 6));
    const earGeo = this.trackGeo(new THREE.BoxGeometry(0.05, 0.22, 0.05));
    const tailGeo = this.trackGeo(new THREE.SphereGeometry(0.07, 6, 5));

    while (this.rabbits.length < count) {
      const root = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, whiteMat);
      body.scale.set(1.15, 0.9, 0.95);
      body.position.set(0, 0.16, 0);
      const head = new THREE.Mesh(headGeo, whiteMat);
      head.position.set(0.14, 0.28, 0);
      const earL = new THREE.Mesh(earGeo, pinkMat);
      earL.position.set(0.12, 0.44, -0.05);
      const earR = new THREE.Mesh(earGeo, pinkMat);
      earR.position.set(0.12, 0.44, 0.05);
      const tail = new THREE.Mesh(tailGeo, whiteMat);
      tail.position.set(-0.2, 0.16, 0);
      root.add(body, head, earL, earR, tail);
      this.group.add(root);
      this.rabbits.push({ root });
    }
  }

  private ensureKoiPool(count: number, colors?: ReadonlyArray<{ color: string }>): void {
    if (this.kois.length >= count) return;
    const bodyGeo = this.trackGeo(new THREE.ConeGeometry(0.11, 0.42, 6));
    bodyGeo.rotateZ(-Math.PI / 2);
    const tailGeo = this.trackGeo(new THREE.ConeGeometry(0.09, 0.18, 4));
    tailGeo.rotateZ(Math.PI / 2);

    while (this.kois.length < count) {
      const idx = this.kois.length;
      const root = new THREE.Group();
      const bodyMat = this.trackMat(
        new THREE.MeshLambertMaterial({ color: colors?.[idx]?.color ?? 0xf97316 })
      );
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      const tail = new THREE.Mesh(tailGeo, bodyMat);
      tail.position.set(-0.24, 0, 0);
      root.add(body, tail);
      this.group.add(root);
      this.kois.push({ root, bodyMat });
    }
  }

  private ensureDollPool(count: number): void {
    while (this.dolls.length < count) {
      const i = this.dolls.length;
      // From the front, going left, and a curtsey: the same pictures as in the flat view
      const c = document.createElement("canvas");
      c.width = DOLL_CELL * 3;
      c.height = DOLL_CELL;
      const g = c.getContext("2d")!;
      [0, -1, 0].forEach((vx, k) => {
        g.save();
        g.beginPath();
        g.rect(k * DOLL_CELL, 0, DOLL_CELL, DOLL_CELL);
        g.clip();
        drawDoll(g, i, k * DOLL_CELL + DOLL_CELL / 2, DOLL_CELL - 1, vx, k === 2, 0);
        g.restore();
      });
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.repeat.x = 1 / 3;
      const mat = this.trackMat(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.42, side: THREE.DoubleSide }));
      const root = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(DOLL_CELL / 32, DOLL_CELL / 32)), mat);
      this.group.add(root);
      this.dolls.push({ root, tex });
    }
  }

  private ensureMyonPool(count: number): void {
    if (this.myons.length >= count) return;
    const geo = this.trackGeo(new THREE.SphereGeometry(0.16, 10, 8));
    const mat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xeef8ff,
        transparent: true,
        opacity: 0.88,
      })
    );
    while (this.myons.length < count) {
      // A half-phantom is mostly tail: beads that shrink behind the head
      const m = new THREE.Group();
      m.rotation.order = "YXZ";
      for (const [z, y, r] of [[0, 0, 1], [0.15, 0.03, 0.78], [0.29, 0.08, 0.55], [0.41, 0.15, 0.36], [0.5, 0.24, 0.2]] as const) {
        const bead = new THREE.Mesh(geo, mat);
        bead.position.set(0, y, z);
        bead.scale.setScalar(r);
        m.add(bead);
      }
      this.group.add(m);
      this.myons.push(m);
    }
  }

  private ensureCrowPool(count: number): void {
    if (this.crows.length >= count) return;
    const crowMat = this.trackMat(new THREE.MeshLambertMaterial({ color: 0x18181b }));
    const bodyGeo = this.trackGeo(new THREE.BoxGeometry(0.42, 0.12, 0.18));
    const wingGeo = this.trackGeo(new THREE.BoxGeometry(0.22, 0.04, 0.46));

    while (this.crows.length < count) {
      const root = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, crowMat);
      const wingL = new THREE.Mesh(wingGeo, crowMat);
      wingL.position.set(0, 0.02, -0.26);
      const wingR = new THREE.Mesh(wingGeo, crowMat);
      wingR.position.set(0, 0.02, 0.26);
      root.add(body, wingL, wingR);
      this.group.add(root);
      this.crows.push({ root, wingL, wingR });
    }
  }

  update(
    fxNowMs: number,
    cameraYawRad: number,
    grid: TownGrid,
    renderX: number,
    renderY: number,
    hideLocal: boolean,
    spellFx: SpellFireworksController | null | undefined,
    passport: PassportController | null | undefined,
    critters: AmbientCrittersController | null | undefined
  ): void {
    // 1. 3D Spell-Card Fireworks (blooming rings + soaring 3D danmaku orbs!)
    if (spellFx) {
      const st = spellFx.get3DState();
      for (let i = 0; i < this.spellRings.length; i++) {
        const slot = this.spellRings[i]!;
        const r = st.rings[i];
        if (!r || !r.active) {
          slot.mesh.visible = false;
          continue;
        }
        const t = Math.min(1, r.age / Math.max(0.01, r.maxAge));
        const w = px2DToWorld3D(r.px, r.py, grid);
        const style = SPELL_STYLES[r.styleIdx] ?? SPELL_STYLES[0]!;
        slot.mesh.visible = true;
        slot.mesh.position.set(w.x, 0.35 + t * 1.4, w.z);
        slot.mesh.scale.setScalar(0.35 + t * 2.8);
        slot.mat.color.set(style.ringColor);
        slot.mat.opacity = (1 - t) * 0.88;
      }

      let orbCount = 0;
      for (let i = 0; i < st.particles.length && orbCount < MAX_SPELL_ORBS; i++) {
        const p = st.particles[i]!;
        if (!p.active) continue;
        const t = Math.min(1, p.age / Math.max(0.01, p.maxAge));
        const w = px2DToWorld3D(p.px, p.py, grid);
        const arcY = 0.65 + Math.sin(t * Math.PI) * 2.35 + (i % 5) * 0.14;
        this.dummy.position.set(w.x, arcY, w.z);
        this.dummy.rotation.set(t * 4, t * 5 + i, 0);
        const sc = Math.max(0.1, (1 - t * 0.75) * (0.75 + p.size * 0.08));
        this.dummy.scale.setScalar(sc);
        this.dummy.updateMatrix();
        this.spellOrbs.setMatrixAt(orbCount, this.dummy.matrix);
        this.tmpColor.set(p.color);
        this.spellOrbs.setColorAt(orbCount, this.tmpColor);
        orbCount++;
      }
      this.spellOrbs.count = orbCount;
      if (orbCount > 0) {
        this.spellOrbs.instanceMatrix.needsUpdate = true;
        if (this.spellOrbs.instanceColor) this.spellOrbs.instanceColor.needsUpdate = true;
      }
    } else {
      for (const r of this.spellRings) r.mesh.visible = false;
      this.spellOrbs.count = 0;
    }

    // 2. 3D Passport Cosmetic Aura Trails + Flandre's Seven-Color Crystal Wings
    if (passport) {
      const trail = passport.getTrail();
      const tParts = passport.get3DTrailParticles();
      let tCount = 0;
      for (let i = 0; i < tParts.length && tCount < MAX_TRAIL_ORBS; i++) {
        const p = tParts[i]!;
        if (!p.active) continue;
        const t = Math.min(1, p.age / Math.max(0.01, p.maxAge));
        const w = px2DToWorld3D(p.px, p.py, grid);
        this.dummy.position.set(w.x, 0.32 + t * 0.95, w.z);
        this.dummy.rotation.set(0, fxNowMs * 0.005 + i, t * 2);
        this.dummy.scale.setScalar(Math.max(0.15, (1 - t) * 1.15));
        this.dummy.updateMatrix();
        this.trailOrbs.setMatrixAt(tCount, this.dummy.matrix);
        this.tmpColor.set(p.color);
        this.trailOrbs.setColorAt(tCount, this.tmpColor);
        tCount++;
      }
      this.trailOrbs.count = tCount;
      if (tCount > 0) {
        this.trailOrbs.instanceMatrix.needsUpdate = true;
        if (this.trailOrbs.instanceColor) this.trailOrbs.instanceColor.needsUpdate = true;
      }

      if (trail === "flandre" && !hideLocal) {
        this.flandreWings.visible = true;
        this.flandreWings.position.set(
          tileToWorldX(renderX),
          GROUND_Y + Math.sin(fxNowMs * 0.005) * 0.06,
          tileToWorldZ(renderY)
        );
        this.flandreWings.rotation.y = cameraYawRad;
      } else {
        this.flandreWings.visible = false;
      }
    } else {
      this.trailOrbs.count = 0;
      this.flandreWings.visible = false;
    }

    // 3. 3D Living Micro-Life Critters (distance-culled ±32 tiles around player!)
    if (critters) {
      const c = critters.get3DState();
      const cullR = 32;

      // Bamboo Forest Lunar Rabbits
      this.ensureRabbitPool(c.rabbits.length);
      for (let i = 0; i < c.rabbits.length; i++) {
        const rb = c.rabbits[i]!;
        const vis = this.rabbits[i]!;
        if (Math.abs(rb.x - renderX) > cullR || Math.abs(rb.y - renderY) > cullR) {
          vis.root.visible = false;
          continue;
        }
        vis.root.visible = true;
        const hopFrac = rb.hopping ? Math.min(1, rb.hopAge / Math.max(0.05, rb.hopDur)) : 0;
        const hopY = rb.hopping ? Math.sin(hopFrac * Math.PI) * 0.42 : 0;
        vis.root.position.set(tileToWorldX(rb.x), GROUND_Y + hopY, tileToWorldZ(rb.y));
        vis.root.rotation.y = rb.facingX >= 0 ? 0 : Math.PI;
      }

      // Misty Lake Tricolor Koi (static color set once at pool creation!)
      this.ensureKoiPool(c.kois.length, c.kois);
      for (let i = 0; i < c.kois.length; i++) {
        const k = c.kois[i]!;
        const vis = this.kois[i]!;
        if (Math.abs(k.x - renderX) > cullR || Math.abs(k.y - renderY) > cullR) {
          vis.root.visible = false;
          continue;
        }
        vis.root.visible = true;
        vis.root.position.set(tileToWorldX(k.x), WATER_Y + 0.035, tileToWorldZ(k.y));
        vis.root.rotation.y = -k.heading;
      }

      // Rare Lake Cameos (Kappa Submarine Periscope & Wakasagihime Mermaid Ripple)
      if (c.periscope.active) {
        const cx = tileToWorldX(c.periscope.x);
        const cz = tileToWorldZ(c.periscope.y);
        const p = Math.min(1, c.periscope.age / Math.max(0.1, c.periscope.dur));
        const emerge = Math.sin(p * Math.PI);
        this.periscopeGroup.visible = true;
        this.periscopeGroup.position.set(cx, WATER_Y - 0.35 + emerge * 0.65, cz);
        this.periscopeGroup.rotation.y = Math.sin(fxNowMs * 0.003) * 1.4;
      } else {
        this.periscopeGroup.visible = false;
      }
      if (c.wakasagi.active) {
        const cx = tileToWorldX(c.wakasagi.x);
        const cz = tileToWorldZ(c.wakasagi.y);
        const p = Math.min(1, c.wakasagi.age / Math.max(0.1, c.wakasagi.dur));
        const emerge = Math.sin(p * Math.PI);
        this.wakasagiRing.visible = true;
        this.wakasagiRing.position.set(cx, WATER_Y + 0.045, cz);
        this.wakasagiRing.scale.setScalar(0.65 + emerge * 1.45);
      } else {
        this.wakasagiRing.visible = false;
      }

      // Shanghai & Hourai Mini Dolls orbiting Alice's Dollhouse
      this.ensureDollPool(c.dolls.length);
      for (let i = 0; i < c.dolls.length; i++) {
        const d = c.dolls[i]!;
        const vis = this.dolls[i]!;
        if (Math.abs(d.x - renderX) > cullR || Math.abs(d.y - renderY) > cullR) {
          vis.root.visible = false;
          continue;
        }
        vis.root.visible = true;
        vis.root.position.set(tileToWorldX(d.x), DOLL_CELL / 64 + d.bobZ / 32, tileToWorldZ(d.y));
        // Which way that is on the screen
        const across = d.vx * Math.cos(cameraYawRad);
        const side = !d.saluting && Math.abs(across) > 0.35;
        vis.root.rotation.y = cameraYawRad;
        vis.root.scale.x = side && across > 0 ? -1 : 1;
        vis.tex.offset.x = d.saluting ? 2 / 3 : side ? 1 / 3 : 0;
      }

      // Myon Half-Phantom Spirits orbiting Saigyou Sakura Gazebo
      this.ensureMyonPool(c.myons.length);
      for (let i = 0; i < c.myons.length; i++) {
        const m = c.myons[i]!;
        const vis = this.myons[i]!;
        if (Math.abs(m.x - renderX) > cullR || Math.abs(m.y - renderY) > cullR) {
          vis.visible = false;
          continue;
        }
        vis.visible = true;
        vis.position.set(
          tileToWorldX(m.x),
          0.95 + Math.sin(fxNowMs * 0.003 + m.phase) * 0.32,
          tileToWorldZ(m.y)
        );
        // World z runs south, so the heading is (-sin, -cos) of the orbit angle; local +z trails behind
        const way = m.speed >= 0 ? 1 : -1;
        vis.rotation.y = Math.atan2(Math.sin(m.angle) * way, Math.cos(m.angle) * way);
        vis.scale.setScalar(0.92 + 0.12 * Math.sin(fxNowMs * 0.005 + m.phase));
      }

      // High-altitude flapping Tengu Crows gliding over Youkai Mountain
      this.ensureCrowPool(c.crows.length);
      for (let i = 0; i < c.crows.length; i++) {
        const cr = c.crows[i]!;
        const vis = this.crows[i]!;
        if (Math.abs(cr.x - renderX) > cullR + 10 || Math.abs(cr.y - renderY) > cullR + 10) {
          vis.root.visible = false;
          continue;
        }
        vis.root.visible = true;
        vis.root.position.set(tileToWorldX(cr.x), 6.2 + Math.sin(fxNowMs * 0.002 + i) * 0.45, tileToWorldZ(cr.y));
        vis.root.rotation.y = Math.atan2(cr.vy, cr.vx);
        const flap = Math.sin(cr.flapPhase * 2.2) * 0.55;
        vis.wingL.rotation.x = flap;
        vis.wingR.rotation.x = -flap;
      }
    }
  }

  dispose(): void {
    this.spellOrbs.dispose();
    this.trailOrbs.dispose();
    for (const d of this.dolls) d.tex.dispose();
    for (const g of this.ownedGeos) g.dispose();
    for (const m of this.ownedMats) m.dispose();
    this.ownedGeos.length = 0;
    this.ownedMats.length = 0;
  }
}
