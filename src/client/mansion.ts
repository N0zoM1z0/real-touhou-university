/** The Scarlet Devil Mansion with people in it (`mansion.ts`, rules in `shared/mansion.ts`). */
import { Banister } from "./banister";
import { Hatch, Table } from "./dinner";
import { FoldView } from "./fold";
import { LettersView } from "./letters";
import { Maids } from "./maids";
import { MirrorView } from "./mirror";
import { HouseView, type HouseLender } from "./parts";
import { PaperView } from "./paper";
import { TrolleyView } from "./trolley";

export const open = (l: HouseLender): HouseView =>
  new HouseView(l, (kit) => {
    const maids = new Maids(kit);
    return [maids, new FoldView(kit, maids), new Hatch(kit), new Table(kit, maids), new MirrorView(kit), new Banister(kit), new LettersView(kit), new PaperView(kit), new TrolleyView(kit)];
  });
