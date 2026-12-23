/**
 * Where wandering characters like to be, by time of day (`routines.ts`).
 * Values are POI names from `config.json`; unknown names are ignored at runtime and caught by tests.
 * Keys are character ids, i.e. the dialogue file name without its extension.
 */
import { isAfterDark, isSchoolHours } from "./campus_clock";

export interface Routine {
  /** 08:30-15:00 */
  classes: ReadonlyArray<string>;
  /** Mornings, lunch overflow and clubs */
  free: ReadonlyArray<string>;
  /** After dark */
  night: ReadonlyArray<string>;
}

const MYSTIA = "Mystia's Night Sparrow";
const HIEDA = "Hieda History Hall";
const LIBRARY = "Misty Lake Library";
const LAB = "Seven-Day Magic Lab";
const KAPPA = "Kappa Joint Workshop";
const CLINIC = "Eientei Lunar Clinic";
const CLOCK = "Scarlet Clock Tower";
const SHRINE = "Hakurei Shrine & Main Gate";
const MORIYA = "Moriya Shrine Sanctuary";
const PLAZA = "Boundary Hall Grand Plaza";
const BOOKS = "Suzunaan Bookshop";
const SAKURA = "Saigyou Sakura Gazebo";
const DOLLS = "Alice's Dollhouse";
const BAMBOO = "False Clearing (Bamboo Forest)";
const YAGURA = "Human Village Festival Yagura";
const ONSEN = "Hakurei Rear Hot Spring";
const GATE = "Phantasm Dream Gate";
const PRESS = "Bunbunmaru Tengu Press";
const DRAGON = "Dragon God Square";

export const ROUTINES: Readonly<Record<string, Routine>> = {
  sakuya: { classes: [LIBRARY, CLOCK], free: [CLOCK, LIBRARY, DRAGON], night: [CLOCK, MYSTIA] },
  // Vampires keep to the lake while the sun is up
  remilia: { classes: [CLOCK, LIBRARY], free: [CLOCK, LIBRARY], night: [SHRINE, PLAZA, MYSTIA, CLOCK] },
  flandre: { classes: [LIBRARY, CLOCK], free: [CLOCK, LIBRARY], night: [GATE, LAB, SHRINE] },
  alice: { classes: [LAB, LIBRARY], free: [DOLLS, BOOKS], night: [DOLLS, LAB] },
  youmu: { classes: [HIEDA, PLAZA], free: [SAKURA, MYSTIA], night: [MYSTIA, SAKURA] },
  yuyuko: { classes: [SAKURA, MYSTIA], free: [MYSTIA, YAGURA], night: [MYSTIA, SAKURA] },
  reisen: { classes: [CLINIC, HIEDA], free: [CLINIC, DRAGON], night: [CLINIC, BAMBOO] },
  kaguya: { classes: [CLINIC, BAMBOO], free: [BAMBOO, KAPPA], night: [BAMBOO, MYSTIA] },
  sanae: { classes: [KAPPA, HIEDA], free: [MORIYA, SHRINE, PRESS], night: [MORIYA, MYSTIA] },
  suwako: { classes: [MORIYA, KAPPA], free: [MORIYA, KAPPA], night: [MORIYA, ONSEN] },
  akyuu: { classes: [HIEDA, BOOKS], free: [BOOKS, HIEDA], night: [HIEDA] },
  ran: { classes: [PLAZA, HIEDA], free: [PLAZA, DRAGON], night: [PLAZA, MYSTIA] },
  chen: { classes: [HIEDA, PLAZA], free: [PLAZA, YAGURA], night: [PLAZA, SHRINE] },
  koishi: { classes: [PLAZA, HIEDA, LIBRARY], free: [YAGURA, SHRINE, PRESS], night: [GATE, MYSTIA] },
};

/** Residents who do not go about the campus at all, but potter within `r` tiles of one spot. */
export const LOCALS: Readonly<Record<string, { x: number; y: number; r: number }>> = {
  // There is an office. It is under a leaf
  wriggle: { x: 29, y: -23, r: 4 },
};

export function routineStops(charId: string, minute: number): ReadonlyArray<string> | null {
  const r = ROUTINES[charId];
  if (!r) return null;
  if (isAfterDark(minute)) return r.night;
  if (minute >= 12 * 60 && minute < 13 * 60 + 15) return [MYSTIA, ...r.free];
  return isSchoolHours(minute) ? r.classes : r.free;
}
