/** One mat that belongs to no floor (`shared/mats.ts`), out on the grass. There is a draught from under it. */
import { LOOSE_MAT } from "../shared/mats";
import type { Outing, OutingLender } from "./outings";
import type { SpriteRef } from "./sprites";

export class LooseMat implements Outing {
  private pic: SpriteRef | null = null;
  private dark: SpriteRef | null = null;

  constructor(private readonly l: OutingLender) {}

  on(): void {}
  tick(): void {}

  talk(): void {
    this.l.host.dialogue("Prof. Yukari (八雲 紫)", "“Under a mat, on the grass north of Boundary Hall. One hundred rooms. Ran keeps the floor in order.” She thinks about it. “Most of the floor.”", []);
  }

  collect(now: number): void {
    const { host } = this.l;
    if (Math.hypot(host.me.x - LOOSE_MAT.x, host.me.y - LOOSE_MAT.y) > 26) return;
    // Now and then somebody underneath has a look
    const t = (now * 0.0004) % 5, up = t < 1 ? Math.sin(t * Math.PI) : 0;
    this.l.board((this.dark ??= this.l.art(58, 24, (box) => {
      box(2, 0, 54, 24, "#150a24");
      box(0, 2, 58, 20, "#150a24");
      for (const x of [12, 38]) {
        box(x, 15, 9, 5, "#e9dcf2");
        box(x + 3, 15, 3, 5, "#a3182f");
      }
    })), LOOSE_MAT.x, LOOSE_MAT.y + 0.32, 1, 58, 24, 0);
    this.l.board((this.pic ??= this.l.art(64, 30, (box) => {
      box(0, 0, 64, 30, "#3a3a20");
      box(0, 0, 64, 26, "#9da65c");
      for (let y = 1; y < 26; y += 3) box(0, y, 64, 1, "#87914e");
      for (const x of [0, 58]) {
        box(x, 0, 6, 27, "#4a2f52");
        for (let y = 3; y < 24; y += 7) box(x + 2, y, 2, 3, "#c8a85a");
      }
      box(0, 26, 64, 3, "#6f7a42");
    })), LOOSE_MAT.x, LOOSE_MAT.y + 0.3, 3 + up * 9, 64, 30, up * 0.06);
  }
}
