/** Suzunaan with people in it (rules in `shared/bookshop.ts`). */
import { SHOP } from "../shared/bookshop";
import { NOVELS, NOVELS_REACH, Tale } from "../shared/tale";
import { mood } from "./interiorart/mood";
import { type Act, HouseView, type HouseLender, type Kit, type Part } from "./parts";
import { PressView } from "./press";

/** The one on the little table. What it does, it does outside (`tale.ts`). */
class Novels implements Part {
  readonly room = SHOP;
  readonly kinds = [];

  constructor(private readonly kit: Kit) {}

  reset(): void {}
  on(): void {}
  tick(): void {}
  draw(): void {}

  act(): Act | null {
    const { host } = this.kit.l;
    if (mood.lent || Math.hypot(NOVELS.x - host.me.x, NOVELS.y - host.me.y) > NOVELS_REACH) return null;
    return { rank: 5, label: "Borrow the novel", run: () => host.send({ k: "tale", x: host.me.x, y: host.me.y, a: Tale.Borrow }) };
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new Novels(kit), new PressView(kit)]);
