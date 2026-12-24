/** The Scarlet Devil Mansion with people in it (`mansion.ts`, rules in `shared/mansion.ts`). */
import { Banister } from "./banister";
import { Hatch, Table } from "./dinner";
import { FoldView } from "./fold";
import { Maids } from "./maids";
import { MirrorView } from "./mirror";
import { HouseView, type HouseLender } from "./parts";

export const open = (l: HouseLender): HouseView =>
  new HouseView(l, (kit) => {
    const maids = new Maids(kit);
    return [maids, new FoldView(kit, maids), new Hatch(kit), new Table(kit, maids), new MirrorView(kit), new Banister(kit)];
  });
