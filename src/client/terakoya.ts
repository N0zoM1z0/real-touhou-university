/** The Hieda hall with people in it (rules in `shared/terakoya.ts`). */
import { Crowd } from "../shared/carrier";
import { CLASSROOM, LONG_ONE, LONG_REACH } from "../shared/terakoya";
import { KarutaView } from "./karuta";
import { NovelView } from "./novel";
import { type Act, HouseView, type HouseLender, type Kit, type Part } from "./parts";

/** One does not simply take it out of the rack. What happens then happens outside (`scroll.ts`). */
class Rack implements Part {
  readonly room = CLASSROOM;
  readonly kinds = [];
  private askedAt = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {}
  on(): void {}
  tick(): void {}
  draw(): void {}

  act(): Act | null {
    const { host } = this.kit.l;
    if (Math.hypot(LONG_ONE.x - host.me.x, LONG_ONE.y - host.me.y) > LONG_REACH) return null;
    return {
      rank: 7, label: "Take out the Long One", run: (now) => {
        if (now - this.askedAt < 900) return;
        this.askedAt = now;
        host.send({ k: "scroll", x: host.me.x, y: host.me.y, a: Crowd.Act });
        // It says so itself when it does
        window.setTimeout(() => this.kit.once("scroll", "If it does not budge, it is out already, or still being dusted from the last time.", 4200), 1500);
      },
    };
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => {
  // One thing at a time
  const cards: KarutaView = new KarutaView(kit, () => novel.playing), novel: NovelView = new NovelView(kit, () => cards.playing);
  return [cards, novel, new Rack(kit)];
});
