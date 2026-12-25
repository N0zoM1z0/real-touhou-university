/** The hall of the Hakurei Shrine with people in it (rules in `shared/shrine.ts`). */
import { HouseView, type HouseLender } from "./parts";
import { DishesView } from "./dishes";
import { KamiView } from "./kami";
import { PrayerView } from "./prayer";
import { RoofView } from "./roof";

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new PrayerView(kit), new RoofView(kit), new KamiView(kit), new DishesView(kit)]);
