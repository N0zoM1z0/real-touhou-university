/** The Scarlet Devil Mansion with people in it (`mansion.ts`, rules in `shared/mansion.ts`). */
import { Banister } from "./banister";
import { BatsView } from "./bats";
import { Hatch, Table } from "./dinner";
import { FateView } from "./fate";
import { FoldView } from "./fold";
import { LettersView } from "./letters";
import { Maids } from "./maids";
import { MirrorView } from "./mirror";
import { NobodyView } from "./nobody";
import { OrbView } from "./orb";
import { OverView } from "./over";
import { HouseView, type HouseLender } from "./parts";
import { PaperView } from "./paper";
import { TrolleyView } from "./trolley";
import { WaltzView } from "./waltz";

export const open = (l: HouseLender): HouseView =>
  new HouseView(l, (kit) => {
    const maids = new Maids(kit), waltz = new WaltzView(kit);
    return [maids, new FoldView(kit, maids), new Hatch(kit), new Table(kit, maids), new MirrorView(kit), new Banister(kit), new LettersView(kit), new PaperView(kit), new TrolleyView(kit), new FateView(kit), new NobodyView(kit), new BatsView(kit), waltz, new OrbView(kit, waltz), new OverView(kit, waltz)];
  });
