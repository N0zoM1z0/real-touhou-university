/** The toys' pictures as camera-facing planes: people in the air, umbrellas, smoke and hot water. */
import * as THREE from "three";
import { Dir } from "../../shared/protocol";
import type { SpriteBank } from "../sprites";
import { STANDING, type ToyBox } from "../toys";
import { cameraRelativeDir, TILE_PX, tileToWorldX, tileToWorldZ } from "./coords";
import type { TextureBridge3D } from "./textures3d";

interface Slot {
  mesh: THREE.Mesh;
  geo: THREE.PlaneGeometry;
  key: string;
}

export class Toys3DLayer {
  readonly group = new THREE.Group();
  private readonly slots: Slot[] = [];

  constructor(private readonly textures: TextureBridge3D) {}

  update(now: number, yaw: number, myX: number, myY: number, sprites: SpriteBank, toys: ToyBox | null | undefined): void {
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
    for (let i = used; i < this.slots.length; i++) this.slots[i]!.mesh.visible = false;
  }

  private make(): Slot {
    const geo = new THREE.PlaneGeometry(1, 1);
    const mesh = new THREE.Mesh(geo);
    mesh.rotation.order = "YXZ";
    this.group.add(mesh);
    return { mesh, geo, key: "" };
  }

  dispose(): void {
    for (const s of this.slots) s.geo.dispose();
  }
}
