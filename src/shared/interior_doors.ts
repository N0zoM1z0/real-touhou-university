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
  { id: "boundary_hall", buildingId: "bldg_boundary_hall", title: "Boundary Hall — Main Atrium", doorLabel: "Boundary Hall", returnDoor: { x: 12, y: 14 } },
  { id: "misty_lake_library", buildingId: "bldg_library", title: "Misty Lake Library — Scarlet Annex", doorLabel: "Misty Lake Library", returnDoor: { x: -16, y: 13 } },
  { id: "seven_day_lab", buildingId: "bldg_seven_day", title: "Seven-Day Elemental Laboratory", doorLabel: "Seven-Day Lab", returnDoor: { x: -29, y: 13 } },
  { id: "kappa_workshop", buildingId: "bldg_kappa_workshop", title: "Kappa Engineering Workshop (KPE)", doorLabel: "Kappa Workshop", returnDoor: { x: 27, y: 13 } },
  { id: "tengu_press", buildingId: "bldg_tengu_press", title: "Bunbunmaru Tengu Press & Media School", doorLabel: "Bunbunmaru Press", returnDoor: { x: 39, y: 13 } },
  { id: "eientei_clinic", buildingId: "bldg_eientei", title: "Eientei Campus Clinic & Lunar Pharmacy", doorLabel: "Eientei Clinic", returnDoor: { x: -24, y: -12 } },
  { id: "mystia_izakaya", buildingId: "bldg_mystia", title: "Mystia's Night Sparrow Dining Hall", doorLabel: "Night Sparrow Izakaya", returnDoor: { x: -9, y: -12 } },
  { id: "hieda_history_hall", buildingId: "bldg_hieda", title: "Hieda History Hall & Terakoya", doorLabel: "Hieda History Hall", returnDoor: { x: 11, y: -12 } },
  { id: "hakurei_shrine", buildingId: "bldg_hakurei", title: "Hakurei Shrine — Founding Sanctuary", doorLabel: "Hakurei Shrine", returnDoor: { x: 28, y: -11 } },
];

const DOOR_BY_BUILDING = new Map(INTERIOR_DOORS.map((d) => [d.buildingId, d]));

export function getInteriorDoorForBuilding(buildingId: string): InteriorDoorDef | undefined {
  return DOOR_BY_BUILDING.get(buildingId);
}
