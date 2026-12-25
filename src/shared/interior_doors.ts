import type { Vec2 } from "./grid";

export interface InteriorDoorDef {
  id: string;
  buildingId: string;
  title: string;
  doorLabel: string;
  returnDoor: Vec2;
}

/**
 * Lightweight door manifest used by the outdoor cold-start bundle so
 * `interiors.json` and `interior.ts` can be lazy-loaded on first room entry.
 * Verified 1-to-1 against `public/content/world/interiors.json` in `tests/engine.test.ts`.
 */
export const INTERIOR_DOORS: InteriorDoorDef[] = [
  { id: "boundary_hall", buildingId: "bldg_boundary_hall", title: "Boundary Hall — Main Atrium", doorLabel: "Boundary Hall", returnDoor: { x: 8, y: 12 } },
  { id: "misty_lake_library", buildingId: "bldg_library", title: "Misty Lake Library — Voile Grand Reading Hall", doorLabel: "Misty Lake Library", returnDoor: { x: -18, y: 18 } },
  { id: "seven_day_lab", buildingId: "bldg_seven_day", title: "Seven-Day Elemental Laboratory", doorLabel: "Seven-Day Lab", returnDoor: { x: -31, y: 18 } },
  { id: "kappa_workshop", buildingId: "bldg_kappa_workshop", title: "Kappa Engineering Workshop (KPE)", doorLabel: "Kappa Workshop", returnDoor: { x: 23, y: 13 } },
  { id: "tengu_press", buildingId: "bldg_tengu_press", title: "Bunbunmaru Tengu Press & Media School", doorLabel: "Bunbunmaru Press", returnDoor: { x: 38, y: 14 } },
  { id: "eientei_clinic", buildingId: "bldg_eientei", title: "Eientei University Hospital & Lunar Pharmacy", doorLabel: "Eientei Lunar Clinic", returnDoor: { x: 36, y: -10 } },
  { id: "mystia_izakaya", buildingId: "bldg_mystia", title: "Mystia's Night Sparrow Dining Hall", doorLabel: "Night Sparrow Izakaya", returnDoor: { x: -7, y: -13 } },
  { id: "hieda_history_hall", buildingId: "bldg_hieda", title: "Hieda History Hall & Terakoya", doorLabel: "Hieda History Hall", returnDoor: { x: 8, y: -13 } },
  { id: "hakurei_shrine", buildingId: "bldg_hakurei", title: "Hakurei Shrine — Founding Sanctuary", doorLabel: "Hakurei Shrine", returnDoor: { x: -25, y: -12 } },
  { id: "kourindou", buildingId: "bldg_kourindou", title: "Kourindou — Outside-Object Appraisal & Curio Shop", doorLabel: "Kourindou Antiques", returnDoor: { x: -7, y: -22 } },
  { id: "phantasm_hall", buildingId: "bldg_phantasm_gate", title: "Ninth Period — Phantasm Dream Lecture Hall", doorLabel: "Phantasm Dream Gate", returnDoor: { x: -3, y: 20 } },
  { id: "lost_1", buildingId: "bldg_bamboo_mouth", title: "The First Clearing", doorLabel: "Bamboo Forest of the Lost", returnDoor: { x: 29, y: -21 } },
  { id: "sdm_hall", buildingId: "bldg_2", title: "The Scarlet Devil Mansion (紅魔館)", doorLabel: "The Scarlet Devil Mansion", returnDoor: { x: -33, y: 7 } },
  { id: "suzunaan", buildingId: "bldg_16", title: "Suzunaan — Books Lent, Bound and Printed (鈴奈庵)", doorLabel: "Suzunaan Bookshop", returnDoor: { x: 8, y: -21 } },
];

const DOOR_BY_BUILDING = new Map(INTERIOR_DOORS.map((d) => [d.buildingId, d]));

export function getInteriorDoorForBuilding(buildingId: string): InteriorDoorDef | undefined {
  return DOOR_BY_BUILDING.get(buildingId);
}
