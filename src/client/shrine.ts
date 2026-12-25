/** The hall of the Hakurei Shrine with people in it (rules in `shared/shrine.ts`). */
import { HouseView, type HouseLender } from "./parts";
import { PrayerView } from "./prayer";

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new PrayerView(kit)]);
