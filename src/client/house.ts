/** Eientei with people in it (`house.ts`, rules in `shared/household.ts`). */
import { Accidents } from "./accidents";
import { Again } from "./again";
import { Floors } from "./floors";
import { HareRow } from "./hare_row";
import { HouseView, type HouseLender } from "./parts";
import { PillowFight } from "./pillow_fight";
import { Ward } from "./ward";

export const open = (l: HouseLender): HouseView =>
  new HouseView(l, (kit) => {
    const hares = new HareRow(kit);
    const accidents = new Accidents(kit, (id, oops) => hares.copy(id, oops));
    const ward = new Ward(kit, hares, accidents);
    return [accidents, ward, new Again(kit, accidents, ward), hares, new Floors(kit), new PillowFight(kit)];
  });
