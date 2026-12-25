/** From outside (`shared/roof.ts`): how often the roof of the shrine has been mended, and what with. */
import { PATCHES } from "../shared/roof";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** The shrine, and the places on its roof: across, up (in pixels), and how crooked. */
const AT = { x: -25, y: -10 } as const;
const SPOTS = [[-38, 142, 0.1], [34, 150, -0.12], [-6, 172, 0.05], [62, 136, 0.16], [-64, 138, -0.1], [12, 146, 0.12], [-34, 168, -0.16], [46, 170, 0.2], [-14, 154, 0.02]] as const;
/** In front of the whole house. */
const FRONT = 0.7;
/** Straw, a board, a page of somebody's manuscript, and a thing of Cirno's. */
const STUFF = [["#c9a552", "#e2c478", "#8a6a2c"], ["#a86c3a", "#c48a52", "#6a3f20"], ["#f1ead8", "#ffffff", "#b9ad92"], ["#9fd3ea", "#dff4fd", "#5a9cc0"]] as const;

export class ThatchView implements Outing {
  readonly solids: Solid[] = [];
  private n = 0;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent): void {
    this.n = Math.min(PATCHES, ev.to ?? 0);
  }

  forget(): void {
    this.n = 0;
  }

  tick(): void {}

  private readonly art: SpriteRef[] = [];

  private patch(i: number): SpriteRef {
    return (this.art[i] ??= this.l.art(20, 13, (box) => {
      const [main, lit, dark] = STUFF[i]!;
      box(0, 0, 20, 13, "#2c1d14");
      box(1, 1, 18, 11, main);
      box(1, 1, 18, 2, lit);
      for (let x = 3; x < 18; x += 4) box(x, 4, i === 2 ? 3 : 1, i === 2 ? 1 : 7, dark);
      for (const [x, y] of [[2, 2], [16, 2], [2, 9], [16, 9]] as const) box(x, y, 2, 2, "#2c1d14");
    }));
  }

  collect(): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (!this.n || host.room() !== "outside" || Math.abs(host.me.x - AT.x) > 24 || Math.abs(host.me.y - AT.y) > 20) return;
    for (let i = 0; i < this.n; i++) {
      const [x, z, rot] = SPOTS[i]!;
      this.solids.push({ ref: this.patch(i % STUFF.length), x: AT.x + x / 32, y: AT.y - FRONT, z: z - FRONT * 32, w: 20, h: 13, rot, bare: true });
    }
  }
}
