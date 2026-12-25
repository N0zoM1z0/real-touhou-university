/** The toys' pictures as camera-facing planes: people in the air, umbrellas, smoke and hot water. */
import * as THREE from "three";
import { Dir } from "../../shared/protocol";
import type { SpriteBank } from "../sprites";
import { STANDING, type ToyBox } from "../toys";
import { cameraRelativeDir, TILE_PX, tileToWorldX, tileToWorldZ } from "./coords";
import type { Colossus } from "../giant";
import type { TextureBridge3D } from "./textures3d";

interface Slot {
  mesh: THREE.Mesh;
  geo: THREE.PlaneGeometry;
  key: string;
}

const MAX_SKIDS = 260;

export class Toys3DLayer {
  readonly group = new THREE.Group();
  private readonly skids = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.1, 0.07).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x2a2430, transparent: true, opacity: 0.32, depthWrite: false }),
    MAX_SKIDS
  );
  private readonly at = new THREE.Matrix4();
  private readonly slots: Slot[] = [];

  constructor(private readonly textures: TextureBridge3D) {
    this.skids.count = 0;
    this.skids.frustumCulled = false;
    this.skids.renderOrder = 1;
    this.group.add(this.skids);
  }

  /** They shrink where the flat view lets them fade. */
  private drawSkids(now: number, toys: ToyBox | null | undefined): void {
    const fx = toys?.riding?.fx;
    let n = 0;
    if (fx) {
      for (const m of fx.marks) {
        const a = fx.markAlpha(m, now);
        if (a <= 0 || n >= MAX_SKIDS) continue;
        const k = a / 0.34;
        this.at.makeScale(k, 1, k).setPosition(tileToWorldX(m.x), 0.021, tileToWorldZ(m.y));
        this.skids.setMatrixAt(n++, this.at);
      }
    }
    if (n > 0 || this.skids.count > 0) this.skids.instanceMatrix.needsUpdate = true;
    this.skids.count = n;
  }

  update(now: number, yaw: number, myX: number, myY: number, sprites: SpriteBank, toys: ToyBox | null | undefined): void {
    this.drawSkids(now, toys);
    let used = 0;
    if (toys) {
      const { list, count } = toys.collect(now, myX, myY, sprites);
      for (let i = 0; i < count; i++) {
        const b = list[i]!;
        const ref = b.ref ?? sprites.get(b.sheet);
        // Cut-out sprites have no half-transparency here: faint smoke is simply gone
        if (!ref || b.alpha < 0.25) continue;
        const person = b.sheet.startsWith("characters/");
        const slot = (this.slots[used] ??= this.make());
        used++;
        slot.mesh.visible = true;
        slot.mesh.material = this.textures.getLitAtlasMaterial(ref.img, "char");
        this.textures.redraw(ref);
        const pose = person && b.heading === STANDING ? cameraRelativeDir(b.dir, yaw) : Dir.Down;
        const key = `${pose}:${b.sheet}:${ref.sx}:${ref.sy}:${ref.w}:${ref.h}`;
        if (slot.key !== key) {
          slot.key = key;
          if (person) this.textures.applyCharFrameUV(slot.geo, ref, 1, pose);
          else this.textures.applySpriteRefUV(slot.geo, ref);
        }
        slot.mesh.position.set(tileToWorldX(b.x), 0.1 + b.z / TILE_PX, tileToWorldZ(b.y) + 0.05 + i * 0.002);
        slot.mesh.rotation.set(0, yaw, -b.rot);
        slot.mesh.scale.set(b.w / TILE_PX, b.h / TILE_PX, 1);
      }
    }
    for (const b of toys?.solids ?? []) {
      if ((b.alpha ?? 1) < 0.4) continue;
      const slot = (this.slots[used] ??= this.make());
      used++;
      slot.mesh.visible = true;
      slot.mesh.material = this.textures.getLitAtlasMaterial(b.ref.img, "char");
      this.textures.redraw(b.ref);
      const key = `solid:${b.ref.sx}:${b.ref.sy}:${b.ref.w}:${b.ref.h}`;
      if (slot.key !== key) {
        slot.key = key;
        this.textures.applySpriteRefUV(slot.geo, b.ref);
      }
      if (b.flat) {
        slot.mesh.position.set(tileToWorldX(b.x), 0.06 + Math.max(0, b.z) / TILE_PX / 4, tileToWorldZ(b.y));
        slot.mesh.rotation.set(-Math.PI / 2, 0, -b.rot);
      } else {
        slot.mesh.position.set(tileToWorldX(b.x), 0.02 + b.z / TILE_PX, tileToWorldZ(b.y) - 0.05);
        slot.mesh.rotation.set(0, yaw, -b.rot);
      }
      slot.mesh.scale.set(b.w / TILE_PX, b.h / TILE_PX, 1);
    }
    for (let i = used; i < this.slots.length; i++) this.slots[i]!.mesh.visible = false;
  }

  private giant: { mesh: THREE.Mesh; tex: THREE.CanvasTexture; version: number; picture: { w: number; h: number; sole: number } } | null = null;

  /** Hisoutensoku is the same picture as in the flat view, on a plane of its own. */
  drawGiant(yaw: number, giant: Colossus | null, statue: THREE.Object3D | null): void {
    const canvas = giant?.compose() ?? null;
    if (statue) statue.visible = canvas === null;
    if (!giant || !canvas) {
      if (this.giant) this.giant.mesh.visible = false;
      return;
    }
    if (!this.giant) {
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.magFilter = tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.42, side: THREE.DoubleSide }));
      mesh.rotation.order = "YXZ";
      mesh.castShadow = true;
      this.group.add(mesh);
      this.giant = { mesh, tex, version: giant.version, picture: { w: canvas.width, h: canvas.height, sole: giant.sole } };
    }
    const { mesh, tex, picture } = this.giant;
    if (this.giant.version !== giant.version) {
      this.giant.version = giant.version;
      tex.needsUpdate = true;
    }
    const at = giant.at();
    const { w, h, rot } = giant.shape();
    const [pw, ph] = [picture.w / TILE_PX, picture.h / TILE_PX];
    // The plinth is only half a tile high here
    const feet = at.z > 32 ? (at.z - 16) / TILE_PX : at.z / 2 / TILE_PX;
    // Its boots are at the foot of the picture, or it turns about its middle
    const up = (picture.sole / TILE_PX - ph / 2) * h;
    const mid = rot !== 0 ? 1.75 * h : 0;
    const off = up - mid;
    mesh.visible = true;
    mesh.position.set(tileToWorldX(at.x) - Math.cos(yaw) * Math.sin(rot) * off, feet * (at.z < 0 ? 2.4 : 1) + mid + Math.cos(rot) * off, tileToWorldZ(at.y) + 0.3 + Math.sin(yaw) * Math.sin(rot) * off);
    mesh.rotation.set(0, yaw, -rot);
    mesh.scale.set(pw * w, ph * h, 1);
  }

  private make(): Slot {
    const geo = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geo);
    mesh.rotation.order = "YXZ";
    this.group.add(mesh);
    return { mesh, geo, key: "" };
  }

  dispose(): void {
    if (this.giant) {
      this.giant.tex.dispose();
      this.giant.mesh.geometry.dispose();
      (this.giant.mesh.material as THREE.Material).dispose();
    }
    for (const s of this.slots) s.geo.dispose();
    this.skids.geometry.dispose();
    (this.skids.material as THREE.Material).dispose();
    this.skids.dispose();
  }
}
