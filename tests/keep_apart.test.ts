import { expect, test } from "bun:test";
import { ENDS, PARSEE, QUEUES } from "../src/shared/after";
import { ANT_PATH } from "../src/shared/ants";
import { SEATS } from "../src/shared/band";
import { BELL } from "../src/shared/bell";
import { CIRCLE } from "../src/shared/bodies";
import { BOX } from "../src/shared/borrow";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { COAT_HOOK } from "../src/shared/coat";
import { CANDLES } from "../src/shared/courage";
import { POST } from "../src/shared/duo";
import { BANKS } from "../src/shared/ferry";
import { CAPE } from "../src/shared/heads";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { DRUM } from "../src/shared/bon";
import { TUB } from "../src/shared/fish";
import { ANCHOR } from "../src/shared/flood";
import { FROM, LANE_Y, PADS } from "../src/shared/vault";
import { HAUNTS } from "../src/shared/legs";
import { RODS } from "../src/shared/lure";
import { STAND } from "../src/shared/parasol";
import { TALL } from "../src/shared/seeds";
import { POT, THEIRS } from "../src/shared/noodle";
import { FEAST } from "../src/shared/parade";
import { YARD } from "../src/shared/project";
import { PATCH } from "../src/shared/puffball";
import { HEAD, placeOf } from "../src/shared/queue";
import { ROOT } from "../src/shared/rhizome";
import { KEINE } from "../src/shared/rollcall";
import { SATORI } from "../src/shared/satori";
import { BEAN_STAND } from "../src/shared/setsubun";
import { GRILLS } from "../src/shared/smells";
import { HEAP } from "../src/shared/snowball";
import { RACK } from "../src/shared/stilts";
import { BENCHES, JIZO } from "../src/shared/strays";
import { BARROW, RING, SWEEP_POST } from "../src/shared/sweep";
import { TOAD_HOME } from "../src/shared/toad";
import { TV_SET } from "../src/shared/tv";
import { CRANE_TABLE } from "../src/shared/toys";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";

const OTHERS: Record<string, ReadonlyArray<{ x: number; y: number }>> = {
  doors: INTERIOR_DOORS.map((d) => d.returnDoor), stops: BUS_STOPS, posts: REAL_CONFIG.fixedNpcs,
  benches: BENCHES, jizo: JIZO, ants: ANT_PATH, candles: CANDLES, grills: GRILLS, banks: BANKS.map((b) => ({ x: b.x, y: b.y })), haunts: HAUNTS,
  toys: [BELL, CIRCLE, BOX, COAT_HOOK, POST, HEAP, CAPE, FEAST, YARD, PATCH, ROOT, KEINE, SATORI, BEAN_STAND, RACK, TOAD_HOME, CRANE_TABLE, TV_SET],
};

/** X does one thing at a time. */
test("the post, the barrow and the plank are in nobody's way", () => {
  const near: unknown[] = [];
  for (const [name, spots] of Object.entries(OTHERS)) for (const p of spots) for (const q of [SWEEP_POST, BARROW, ...ENDS, ...QUEUES.flat(), PARSEE, RODS]) {
    if (Math.hypot(p.x - q.x, p.y - q.y) < 2.6) near.push([name, p.x, p.y, q.x, q.y]);
  }
  expect(near).toEqual([]);
});

test("the parasols, the seeds, the stage and the plug are in nobody's way", () => {
  const near: unknown[] = [];
  for (const [name, spots] of Object.entries(OTHERS)) for (const p of spots) for (const q of [STAND, TALL, ...SEATS, ANCHOR, TUB, DRUM, { x: FROM, y: LANE_Y }, ...PADS.map((x) => ({ x, y: LANE_Y }))]) {
    if (Math.hypot(p.x - q.x, p.y - q.y) < 2.6) near.push([name, p.x, p.y, q.x, q.y]);
  }
  expect(near).toEqual([]);
});

test("the pot and the line are in nobody's way either", () => {
  const near: unknown[] = [], line = Array.from({ length: 9 }, (_, i) => ({ x: HEAD.x, y: placeOf(i).y }));
  // The line stands at the door of the shrine, where else. Doors, people and statues have another key
  const E = ["doors", "posts", "jizo"];
  for (const [name, spots] of Object.entries(OTHERS)) for (const p of spots) for (const q of [POT, ...THEIRS.map((w) => w.at(-1)!), ...(E.includes(name) ? [] : line)]) {
    if (Math.hypot(p.x - q.x, p.y - q.y) < 2.6) near.push([name, p.x, p.y, q.x, q.y]);
  }
  expect(near).toEqual([]);
});

test("nobody arrives on the campus in the middle of a call", () => {
  const { x, y } = REAL_WORLD.spawn;
  for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 4; dy++) expect(Math.hypot(x + dx - SWEEP_POST.x, y + dy - SWEEP_POST.y)).toBeGreaterThan(RING + 0.5);
});
