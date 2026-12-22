import * as THREE from "three";
import type { SortedPlacement } from "../renderer";
import type { SpriteRef } from "../sprites";
import { TILE_PX } from "./coords";
import type { TextureBridge3D } from "./textures3d";

/**
 * Bespoke procedural 3D architectural showcases for 8 iconic Real Touhou University landmarks:
 *  1. Misty Lake Floating Torii (full 3D vermilion lake arch + shimenawa + water foam rings)
 *  2. Scarlet Clock Tower (tall crimson gothic spire + 4 glowing clock faces)
 *  3. Myouren Temple Bronze Bell Pavilion (open 4-pillar shōrō + suspended 3D bronze bonshō bell)
 *  4. Hisoutensoku Monument (towering retro-mecha automaton + glowing visor eyes)
 *  5. Human Village Festival Yagura (elevated 4-leg taiko drum tower + corner festival lanterns)
 *  6. Kappa Aerial Cable Towers (13 full-height timber-and-brass pylons physically meeting the 4.35-tile steel cables!)
 *  7. Hakurei Shrine (16-bit facade + custom layered irimoya timber sanctuary & golden chigi ridge)
 *  8. Boundary Hall (16-bit palace facade + monumental 2-tier hall & octagonal central cupola spire)
 */
export class Landmarks3DBuilder {
  private geos: THREE.BufferGeometry[] = [];
  private mats: THREE.Material[] = [];
  private texs: THREE.Texture[] = [];
  private sharedMats: Record<string, THREE.Material> = {};
  private clockFaceTex: THREE.CanvasTexture | null = null;
  private buntingTex: THREE.CanvasTexture | null = null;

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.geos.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.mats.push(m);
    return m;
  }

  private mat(key: string, factory: () => THREE.Material): THREE.Material {
    let m = this.sharedMats[key];
    if (!m) {
      m = this.trackMat(factory());
      this.sharedMats[key] = m;
    }
    return m;
  }

  private getClockFaceTexture(): THREE.CanvasTexture {
    if (this.clockFaceTex) return this.clockFaceTex;
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fef3c7";
    g.beginPath();
    g.arc(32, 32, 30, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#78350f";
    g.lineWidth = 4;
    g.stroke();
    // 12 Roman tick marks
    g.fillStyle = "#1c1917";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.fillRect(30 + Math.cos(a) * 22, 30 + Math.sin(a) * 22, 4, 4);
    }
    // Clock hands (Sakuya's elegant 10:10 pose)
    g.strokeStyle = "#1c1917";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(32, 32);
    g.lineTo(20, 22);
    g.moveTo(32, 32);
    g.lineTo(46, 20);
    g.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    this.texs.push(tex);
    this.clockFaceTex = tex;
    return tex;
  }

  private getBuntingTexture(): THREE.CanvasTexture {
    if (this.buntingTex) return this.buntingTex;
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 32;
    const g = c.getContext("2d")!;
    for (let x = 0; x < 64; x += 8) {
      g.fillStyle = (x / 8) % 2 === 0 ? "#dc2626" : "#fafaf9";
      g.fillRect(x, 0, 8, 32);
    }
    g.fillStyle = "#991b1b";
    g.fillRect(0, 0, 64, 3);
    g.fillRect(0, 29, 64, 3);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    this.texs.push(tex);
    this.buntingTex = tex;
    return tex;
  }

  build(
    ent: SortedPlacement,
    wx: number,
    baseY: number,
    wzSouthTile: number,
    ref: SpriteRef | null,
    textures: TextureBridge3D
  ): THREE.Object3D | null {
    const sp = ent.sprite;
    if (!sp) return null;

    if (sp.endsWith("floating_torii.png")) return this.buildFloatingTorii(wx, baseY, wzSouthTile);
    if (sp.endsWith("scarlet_clock_tower.png")) return this.buildScarletClockTower(wx, baseY, wzSouthTile);
    if (sp.endsWith("myouren_bell_pavilion.png")) return this.buildBellPavilion(wx, baseY, wzSouthTile);
    if (sp.endsWith("hisoutensoku_statue.png")) return this.buildHisoutensoku(wx, baseY, wzSouthTile);
    if (sp.endsWith("festival_yagura.png")) return this.buildFestivalYagura(wx, baseY, wzSouthTile);
    if (sp.endsWith("kappa_catapult.png")) return this.buildKappaCatapult(wx, baseY, wzSouthTile);
    if (sp.endsWith("hakurei_shrine.png") && ref) return this.buildHakureiShrine(wx, baseY, wzSouthTile, ref, textures);
    if (sp.endsWith("boundary_hall.png") && ref) return this.buildBoundaryHall(wx, baseY, wzSouthTile, ref, textures);
    return null;
  }

  private buildFloatingTorii(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz);

    const vermilion = this.mat("vermilion", () => new THREE.MeshStandardMaterial({ color: 0xcc2b24, roughness: 0.55 }));
    const darkRoof = this.mat("toriiCap", () => new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.75 }));
    const stone = this.mat("stone", () => new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.92 }));
    const gold = this.mat("gold", () => new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.35, metalness: 0.65 }));
    const rope = this.mat("rope", () => new THREE.MeshStandardMaterial({ color: 0xd6b06b, roughness: 0.9 }));
    const white = this.mat("paper", () => new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 }));
    const foamMat = this.mat(
      "foam",
      () =>
        new THREE.MeshBasicMaterial({
          color: 0xe0f2fe,
          transparent: true,
          opacity: 0.58,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
    );

    const pillarGeo = this.trackGeo(new THREE.CylinderGeometry(0.19, 0.23, 3.35, 10));
    const baseGeo = this.trackGeo(new THREE.CylinderGeometry(0.32, 0.38, 0.65, 8));
    const foamGeo = this.trackGeo(new THREE.RingGeometry(0.36, 0.56, 16));
    foamGeo.rotateX(-Math.PI / 2);

    for (const sx of [-1.05, 1.05]) {
      const ped = new THREE.Mesh(baseGeo, stone);
      ped.position.set(sx, 0.3, 0);
      const pil = new THREE.Mesh(pillarGeo, vermilion);
      pil.position.set(sx, 1.95, 0);
      pil.castShadow = true;
      const foam = new THREE.Mesh(foamGeo, foamMat);
      foam.position.set(sx, 0.04, 0);
      foam.renderOrder = 2;
      g.add(ped, pil, foam);
    }

    // Lower nuki crossbeam
    const nuki = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(3.15, 0.24, 0.24)), vermilion);
    nuki.position.set(0, 2.75, 0);
    nuki.castShadow = true;

    // Upper curved kasagi lintel + upturned black cap ends
    const kasagi = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(3.65, 0.28, 0.36)), vermilion);
    kasagi.position.set(0, 3.48, 0);
    kasagi.castShadow = true;
    const cap = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(3.82, 0.14, 0.42)), darkRoof);
    cap.position.set(0, 3.68, 0);

    for (const sx of [-1.88, 1.88]) {
      const wing = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.45, 0.16, 0.4)), darkRoof);
      wing.position.set(sx, 3.74, 0);
      wing.rotation.z = sx < 0 ? -0.28 : 0.28;
      g.add(wing);
    }

    // Central golden framed shrine tablet
    const plaqueFrame = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.48, 0.64, 0.14)), gold);
    plaqueFrame.position.set(0, 3.12, 0);
    const plaqueInner = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.36, 0.5, 0.16)), darkRoof);
    plaqueInner.position.set(0, 3.12, 0);

    // Braided shimenawa rope + 4 white shide paper talismans
    const shime = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.08, 0.11, 1.95, 8)), rope);
    shime.rotation.z = Math.PI / 2;
    shime.position.set(0, 2.52, 0.12);
    const shideGeo = this.trackGeo(new THREE.BoxGeometry(0.11, 0.26, 0.04));
    for (const sx of [-0.55, -0.18, 0.18, 0.55]) {
      const sh = new THREE.Mesh(shideGeo, white);
      sh.position.set(sx, 2.32, 0.14);
      sh.rotation.z = sx < 0 ? 0.12 : -0.12;
      g.add(sh);
    }

    g.add(nuki, kasagi, cap, plaqueFrame, plaqueInner, shime);
    return g;
  }

  private buildScarletClockTower(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz - 0.5);

    const crimsonBrick = this.mat("scarletBrick", () => new THREE.MeshStandardMaterial({ color: 0x8f2432, roughness: 0.82 }));
    const stoneTrim = this.mat("scarletTrim", () => new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.88 }));
    const slateRoof = this.mat("scarletSlate", () => new THREE.MeshStandardMaterial({ color: 0x262c3b, roughness: 0.68 }));
    const gold = this.mat("gold", () => new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.35, metalness: 0.65 }));
    const clockMat = this.mat(
      "clockFace",
      () =>
        new THREE.MeshStandardMaterial({
          map: this.getClockFaceTexture(),
          emissive: 0xfef3c7,
          emissiveMap: this.getClockFaceTexture(),
          emissiveIntensity: 0.45,
          roughness: 0.4,
        })
    );

    const base = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.35, 1.0, 2.05)), stoneTrim);
    base.position.set(0, 0.5, 0);
    base.castShadow = true;
    base.receiveShadow = true;

    const shaft = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.92, 3.6, 1.72)), crimsonBrick);
    shaft.position.set(0, 2.75, 0);
    shaft.castShadow = true;
    shaft.receiveShadow = true;

    const cornice = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.24, 0.24, 2.02)), stoneTrim);
    cornice.position.set(0, 4.58, 0);

    const spire = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(1.45, 2.25, 4)), slateRoof);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(0, 5.8, 0);
    spire.castShadow = true;

    const finial = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.03, 0.08, 0.85, 6)), gold);
    finial.position.set(0, 7.1, 0);

    // 4 Illuminated Clock Faces
    const faceGeo = this.trackGeo(new THREE.CircleGeometry(0.56, 18));
    const fSouth = new THREE.Mesh(faceGeo, clockMat);
    fSouth.position.set(0, 3.72, 0.88);
    const fNorth = new THREE.Mesh(faceGeo, clockMat);
    fNorth.position.set(0, 3.72, -0.88);
    fNorth.rotation.y = Math.PI;
    const fEast = new THREE.Mesh(faceGeo, clockMat);
    fEast.position.set(0.98, 3.72, 0);
    fEast.rotation.y = Math.PI / 2;
    const fWest = new THREE.Mesh(faceGeo, clockMat);
    fWest.position.set(-0.98, 3.72, 0);
    fWest.rotation.y = -Math.PI / 2;

    g.add(base, shaft, cornice, spire, finial, fSouth, fNorth, fEast, fWest);
    return g;
  }

  private buildBellPavilion(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz - 0.45);

    const stone = this.mat("bellStone", () => new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.92 }));
    const cedar = this.mat("bellCedar", () => new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.85 }));
    const slate = this.mat("bellSlate", () => new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 }));
    const bronze = this.mat("bronze", () => new THREE.MeshStandardMaterial({ color: 0x4b7766, roughness: 0.42, metalness: 0.58 }));

    const plinth = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.7, 0.36, 2.3)), stone);
    plinth.position.set(0, 0.18, 0);
    plinth.receiveShadow = true;
    plinth.castShadow = true;

    const colGeo = this.trackGeo(new THREE.CylinderGeometry(0.12, 0.14, 2.2, 8));
    for (const [cx, cz] of [
      [-0.95, -0.78],
      [0.95, -0.78],
      [-0.95, 0.78],
      [0.95, 0.78],
    ]) {
      const col = new THREE.Mesh(colGeo, cedar);
      col.position.set(cx, 1.42, cz);
      col.castShadow = true;
      g.add(col);
    }

    const roofGeo = this.trackGeo(new THREE.CylinderGeometry(0.45, 2.2, 1.15, 4));
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, slate);
    roof.scale.set(1.08, 1, 0.92);
    roof.position.set(0, 2.98, 0);
    roof.castShadow = true;

    // Suspended 3D Bronze Bonshō Bell hanging in the center!
    const bellTop = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.46, 12, 8)), bronze);
    bellTop.position.set(0, 1.98, 0);
    const bellBody = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.46, 0.58, 1.02, 14)), bronze);
    bellBody.position.set(0, 1.48, 0);
    bellBody.castShadow = true;
    const hanger = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.55, 6)), cedar);
    hanger.position.set(0, 2.35, 0);

    g.add(plinth, roof, bellTop, bellBody, hanger);
    return g;
  }

  /** All of Hisoutensoku but the plinth. `toys3d.ts` hides it when it has got up. */
  giant: THREE.Group | null = null;

  private buildHisoutensoku(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz - 0.35);

    const granite = this.mat("hisouStone", () => new THREE.MeshStandardMaterial({ color: 0x6b7280, roughness: 0.9 }));
    const iron = this.mat("hisouIron", () => new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.45 }));
    const armor = this.mat("hisouArmor", () => new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5, metalness: 0.4 }));
    const crimson = this.mat("vermilion", () => new THREE.MeshStandardMaterial({ color: 0xcc2b24, roughness: 0.55 }));
    const visor = this.mat("hisouVisor", () => new THREE.MeshBasicMaterial({ color: 0xfef08a }));

    const base = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.3, 0.5, 1.9)), granite);
    base.position.set(0, 0.25, 0);
    base.receiveShadow = true;

    const legGeo = this.trackGeo(new THREE.BoxGeometry(0.54, 1.35, 0.6));
    const legL = new THREE.Mesh(legGeo, iron);
    legL.position.set(-0.46, 1.15, 0);
    legL.castShadow = true;
    const legR = new THREE.Mesh(legGeo, iron);
    legR.position.set(0.46, 1.15, 0);
    legR.castShadow = true;

    const torso = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.65, 1.55, 1.05)), armor);
    torso.position.set(0, 2.55, 0);
    torso.castShadow = true;

    const chest = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.85, 0.52, 1.12)), crimson);
    chest.position.set(0, 2.75, 0);

    const armGeo = this.trackGeo(new THREE.BoxGeometry(0.45, 1.45, 0.52));
    const armL = new THREE.Mesh(armGeo, iron);
    armL.position.set(-1.1, 2.42, 0);
    armL.castShadow = true;
    const armR = new THREE.Mesh(armGeo, iron);
    armR.position.set(1.1, 2.42, 0);
    armR.castShadow = true;

    const head = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.9, 0.78, 0.85)), armor);
    head.position.set(0, 3.72, 0);
    head.castShadow = true;

    const crest = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.16, 0.52, 0.92)), crimson);
    crest.position.set(0, 4.12, 0);

    const eyes = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.68, 0.16, 0.08)), visor);
    eyes.position.set(0, 3.74, 0.44);

    const body = new THREE.Group();
    body.add(legL, legR, torso, chest, armL, armR, head, crest, eyes);
    g.add(base, body);
    this.giant = body;
    return g;
  }

  private buildFestivalYagura(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz - 0.45);

    const cedar = this.mat("yaguraWood", () => new THREE.MeshStandardMaterial({ color: 0x854d1e, roughness: 0.85 }));
    const vermilion = this.mat("vermilion", () => new THREE.MeshStandardMaterial({ color: 0xcc2b24, roughness: 0.55 }));
    const bunting = this.mat("bunting", () => new THREE.MeshStandardMaterial({ map: this.getBuntingTexture(), roughness: 0.85 }));
    const taikoSkin = this.mat("taikoSkin", () => new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 }));
    const lanternMat = this.mat("festLantern", () => new THREE.MeshBasicMaterial({ color: 0xfdba74 }));

    const legGeo = this.trackGeo(new THREE.BoxGeometry(0.18, 3.45, 0.18));
    for (const [lx, lz] of [
      [-0.95, -0.82],
      [0.95, -0.82],
      [-0.95, 0.82],
      [0.95, 0.82],
    ]) {
      const leg = new THREE.Mesh(legGeo, cedar);
      leg.position.set(lx, 1.72, lz);
      leg.castShadow = true;
      g.add(leg);
    }

    // Elevated drum deck wrapped in red-and-white kohaku bunting!
    const deck = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.25, 0.72, 1.98)), bunting);
    deck.position.set(0, 1.85, 0);
    deck.castShadow = true;

    // 3D Festival Taiko Drum on top
    const drum = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.65, 12)), cedar);
    drum.rotation.x = Math.PI / 2;
    drum.position.set(0, 2.58, 0);
    const drumFace = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.36, 0.36, 0.68, 12)), taikoSkin);
    drumFace.rotation.x = Math.PI / 2;
    drumFace.position.set(0, 2.58, 0);

    // Overhead crimson-trimmed eaves + 4 glowing hanging corner lanterns
    const roof = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.35, 1.95, 0.88, 4)), vermilion);
    roof.rotation.y = Math.PI / 4;
    roof.position.set(0, 3.82, 0);
    roof.castShadow = true;

    const lGeo = this.trackGeo(new THREE.SphereGeometry(0.16, 8, 6));
    for (const [lx, lz] of [
      [-1.12, -0.96],
      [1.12, -0.96],
      [-1.12, 0.96],
      [1.12, 0.96],
    ]) {
      const lan = new THREE.Mesh(lGeo, lanternMat);
      lan.position.set(lx, 3.24, lz);
      g.add(lan);
    }

    g.add(deck, drum, drumFace, roof);
    return g;
  }

  /**
   * Bespoke miniature 3D Kappa Human-Launcher Torsion Catapult:
   * wheeled cedar timber carriage, coiled brass torsion spring, tilted throwing arm & cushioned crimson launch cup!
   */
  private buildKappaCatapult(wx: number, baseY: number, wz: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(wx, baseY, wz);

    const cedar = this.mat("catWood", () => new THREE.MeshLambertMaterial({ color: 0x7c4a24 }));
    const teal = this.mat("catTeal", () => new THREE.MeshLambertMaterial({ color: 0x0f766e }));
    const brass = this.mat("catBrass", () => new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 }));
    const crimson = this.mat("catCushion", () => new THREE.MeshLambertMaterial({ color: 0xc8282b }));
    const wheelMat = this.mat("catWheel", () => new THREE.MeshLambertMaterial({ color: 0x3b2616 }));

    // Wheeled cedar timber chassis
    const frameL = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.38, 0.14, 0.14)), cedar);
    frameL.position.set(0, 0.24, -0.34);
    const frameR = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.38, 0.14, 0.14)), cedar);
    frameR.position.set(0, 0.24, 0.34);
    const deck = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.15, 0.08, 0.62)), teal);
    deck.position.set(0, 0.24, 0);
    deck.castShadow = true;

    // 4 wooden spoke wheels with brass hubs
    const wGeo = this.trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10));
    wGeo.rotateX(Math.PI / 2);
    const hubGeo = this.trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 8));
    hubGeo.rotateX(Math.PI / 2);
    for (const [cx, cz] of [
      [-0.45, -0.42],
      [-0.45, 0.42],
      [0.45, -0.42],
      [0.45, 0.42],
    ]) {
      const w = new THREE.Mesh(wGeo, wheelMat);
      w.position.set(cx, 0.2, cz);
      const hub = new THREE.Mesh(hubGeo, brass);
      hub.position.set(cx, 0.2, cz);
      g.add(w, hub);
    }

    // Upright A-frame stop bar + coiled brass torsion drum
    const postGeo = this.trackGeo(new THREE.BoxGeometry(0.11, 0.85, 0.11));
    const pL = new THREE.Mesh(postGeo, cedar);
    pL.position.set(0.28, 0.65, -0.32);
    const pR = new THREE.Mesh(postGeo, cedar);
    pR.position.set(0.28, 0.65, 0.32);
    const stopBar = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.14, 0.12, 0.78)), brass);
    stopBar.position.set(0.28, 1.02, 0);

    const drum = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.66, 10)), brass);
    drum.rotation.x = Math.PI / 2;
    drum.position.set(-0.18, 0.38, 0);

    // Tilted throwing arm & crimson cushioned launch spoon!
    const armGroup = new THREE.Group();
    armGroup.position.set(-0.18, 0.38, 0);
    armGroup.rotation.z = 0.62;
    const arm = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(1.18, 0.1, 0.12)), cedar);
    arm.position.set(-0.48, 0.08, 0);
    arm.castShadow = true;
    const cupOuter = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.28, 0.2, 0.18, 10)), brass);
    cupOuter.position.set(-0.98, 0.16, 0);
    const cupCushion = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.22, 10, 8)), crimson);
    cupCushion.scale.set(1, 0.55, 1);
    cupCushion.position.set(-0.98, 0.22, 0);
    armGroup.add(arm, cupOuter, cupCushion);

    g.add(frameL, frameR, deck, pL, pR, stopBar, drum, armGroup);
    return g;
  }

  private buildHakureiShrine(
    wx: number,
    baseY: number,
    wzSouthTile: number,
    ref: SpriteRef,
    textures: TextureBridge3D
  ): THREE.Group {
    const g = new THREE.Group();
    const frontZ = wzSouthTile + 0.42;
    const centerZ = frontZ - 1.05;
    const spriteW = ref.w / TILE_PX;
    const spriteH = ref.h / TILE_PX;

    // 1. Preserve crisp hand-crafted 16-bit Hakurei Shrine facade up front
    const facadeGeo = this.trackGeo(new THREE.PlaneGeometry(spriteW, spriteH));
    textures.applySpriteRefUV(facadeGeo, ref, false);
    const facade = new THREE.Mesh(facadeGeo, textures.getLitAtlasMaterial(ref.img, "bldg"));
    facade.position.set(wx, baseY + spriteH * 0.5, frontZ + 0.04);
    facade.castShadow = false;
    facade.receiveShadow = false;
    g.add(facade);

    // 2. Bespoke 3D Shinto Sanctuary behind the facade (vermilion hall + sweeping layered cedar irimoya roof + gold ridge)
    const vermilion = this.mat("vermilion", () => new THREE.MeshStandardMaterial({ color: 0xcc2b24, roughness: 0.55 }));
    const barkRoof = this.mat("hakureiRoof", () => new THREE.MeshStandardMaterial({ color: 0x4f3626, roughness: 0.84 }));
    const gold = this.mat("gold", () => new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.35, metalness: 0.65 }));
    const deckMat = this.mat("hakureiDeck", () => new THREE.MeshStandardMaterial({ color: 0x8a5d3b, roughness: 0.88 }));

    const veranda = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(5.1, 0.36, 1.9)), deckMat);
    veranda.position.set(wx, baseY + 0.18, frontZ - 1.0);
    veranda.receiveShadow = true;

    const hall = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(4.5, 2.2, 1.8)), vermilion);
    hall.position.set(wx, baseY + 1.45, frontZ - 1.02);
    hall.castShadow = true;

    // Keep 3D hip roof strictly behind facade (`frontZ + 0.04`): rotate geometry before non-uniform scale so front edge stays flat!
    // halfZ = 3.6 * SQRT1_2 * 0.38 = 0.967 -> front edge at frontZ - 0.133
    const roofGeo = this.trackGeo(new THREE.CylinderGeometry(1.1, 3.6, 1.45, 4));
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, barkRoof);
    roof.scale.set(1.08, 1, 0.38);
    roof.position.set(wx, baseY + 3.22, frontZ - 1.1);
    roof.castShadow = true;

    // Iconic golden ridge beam + ornamental end finials
    const ridge = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(3.4, 0.18, 0.24)), gold);
    ridge.position.set(wx, baseY + 3.98, frontZ - 1.1);

    g.add(veranda, hall, roof, ridge);
    return g;
  }

  private buildBoundaryHall(
    wx: number,
    baseY: number,
    wzSouthTile: number,
    ref: SpriteRef,
    textures: TextureBridge3D
  ): THREE.Group {
    const g = new THREE.Group();
    const frontZ = wzSouthTile + 0.42;
    const spriteW = ref.w / TILE_PX;
    const spriteH = ref.h / TILE_PX;

    // 1. Preserve grand 16-bit Boundary Hall palace facade
    const facadeGeo = this.trackGeo(new THREE.PlaneGeometry(spriteW, spriteH));
    textures.applySpriteRefUV(facadeGeo, ref, false);
    const facade = new THREE.Mesh(facadeGeo, textures.getLitAtlasMaterial(ref.img, "bldg"));
    facade.position.set(wx, baseY + spriteH * 0.5, frontZ + 0.04);
    facade.castShadow = false;
    facade.receiveShadow = false;
    g.add(facade);

    // 2. Monumental 2-tier 3D University Hall + Octagonal Central Cupola Spire (strictly behind facade!)
    const plaster = this.mat("bhWall", () => new THREE.MeshStandardMaterial({ color: 0xe6dac5, roughness: 0.85 }));
    const vermilion = this.mat("vermilion", () => new THREE.MeshStandardMaterial({ color: 0xcc2b24, roughness: 0.55 }));
    const navyRoof = this.mat("bhRoof", () => new THREE.MeshStandardMaterial({ color: 0x24344c, roughness: 0.68, metalness: 0.12 }));
    const gold = this.mat("gold", () => new THREE.MeshStandardMaterial({ color: 0xf5c542, roughness: 0.35, metalness: 0.65 }));

    const plinth = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(5.6, 0.3, 2.0)), plaster);
    plinth.position.set(wx, baseY + 0.15, frontZ - 1.04);
    plinth.receiveShadow = true;

    const lowerHall = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(5.2, 2.3, 1.92)), plaster);
    lowerHall.position.set(wx, baseY + 1.45, frontZ - 1.06);
    lowerHall.castShadow = true;

    // Rotate geometry BEFORE non-uniform scale so the hip roof stays axis-aligned and strictly behind the facade!
    // halfZ = 4.1 * SQRT1_2 * 0.36 = 1.044 -> positioned at frontZ - 1.15 -> front edge at frontZ - 0.106
    const lowerRoofGeo = this.trackGeo(new THREE.CylinderGeometry(1.8, 4.1, 1.05, 4));
    lowerRoofGeo.rotateY(Math.PI / 4);
    const lowerRoof = new THREE.Mesh(lowerRoofGeo, navyRoof);
    lowerRoof.scale.set(1.04, 1, 0.36);
    lowerRoof.position.set(wx, baseY + 3.05, frontZ - 1.15);
    lowerRoof.castShadow = true;

    // Octagonal central cupola tower + golden orb finial
    const cupolaDrum = new THREE.Mesh(this.trackGeo(new THREE.CylinderGeometry(0.92, 1.02, 1.1, 8)), vermilion);
    cupolaDrum.position.set(wx, baseY + 3.95, frontZ - 1.15);
    cupolaDrum.castShadow = true;

    const cupolaRoof = new THREE.Mesh(this.trackGeo(new THREE.ConeGeometry(1.26, 1.05, 8)), navyRoof);
    cupolaRoof.position.set(wx, baseY + 4.95, frontZ - 1.15);
    cupolaRoof.castShadow = true;

    const spireOrb = new THREE.Mesh(this.trackGeo(new THREE.SphereGeometry(0.18, 10, 8)), gold);
    spireOrb.position.set(wx, baseY + 5.56, frontZ - 1.15);

    g.add(plinth, lowerHall, lowerRoof, cupolaDrum, cupolaRoof, spireOrb);
    return g;
  }

  /** Dispose per-build geometries before Entities3DLayer rebuilds (preserves shared materials & textures). */
  clearGeometries(): void {
    for (const g of this.geos) g.dispose();
    this.geos.length = 0;
  }

  dispose(): void {
    this.clearGeometries();
    for (const m of this.mats) m.dispose();
    for (const t of this.texs) t.dispose();
    this.mats.length = 0;
    this.texs.length = 0;
    this.sharedMats = {};
    this.clockFaceTex = null;
    this.buntingTex = null;
  }
}
