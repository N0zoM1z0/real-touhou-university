import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { buildInteriorWorldData, getInteriorById } from "../src/shared/interiors";
import { CLEARINGS, GARDEN, GATES, LOST_H, LOST_W, opposite, type Side, stray, wayBack, wayOn } from "../src/shared/lost";
import { TownRoomEngine } from "../src/shared/room";
import { campusDay } from "../src/shared/campus_clock";

const SIDES: Side[] = ["n", "e", "s", "w"];

describe("The Bamboo Forest of the Lost", () => {
  test("every day has one way in, one way back and two that go round", () => {
    const seen = new Set<string>();
    for (let day = 0; day < 200; day++) {
      seen.add(CLEARINGS.map((_, k) => wayOn(day, k)).join(""));
      for (let k = 0; k < 4; k++) {
        const room = CLEARINGS[k]!;
        const steps = SIDES.map((s) => stray(room, s, day));
        expect(wayOn(day, k)).not.toBe(wayBack(day, k));
        expect(steps.filter((s) => s?.to === "on")).toHaveLength(1);
        expect(steps.filter((s) => s?.to === "round" && s.room === room)).toHaveLength(2);
        expect(steps.filter((s) => s === null || s.to === "back")).toHaveLength(1);
        // Going on and then straight back comes out where one left
        const on = stray(room, wayOn(day, k), day)!;
        const back = stray(on.room, on.room === GARDEN ? "s" : on.side, day)!;
        expect([back.room, back.side]).toEqual([room, wayOn(day, k)]);
      }
    }
    expect(seen.size).toBeGreaterThan(30);
    expect(stray("lost_1", "s", 3)).toBeNull();
    expect(stray("eientei_clinic", "n", 3)).toBeNull();
    expect(stray("lost_2", "constructor", 3)).toBeNull();
  });

  test("the clearings are as big as the rules say, and all four gates can be walked to from every arrival", () => {
    for (const id of CLEARINGS) {
      const def = getInteriorById(id)!;
      expect([def.width, def.height]).toEqual([LOST_W, LOST_H]);
      const grid = new TownGrid(buildInteriorWorldData(def));
      for (const s of SIDES) {
        const from = stray(id, opposite(s), 0)?.to === "round" ? stray(id, opposite(s), 0)! : null;
        if (from) expect(grid.isWalkable(from.x, from.y)).toBe(true);
        for (const to of SIDES) {
          const a = GATES[s], b = GATES[to];
          if (s !== to) expect(grid.findPath(a.x, a.y, b.x, b.y, 0, false, grid.width * grid.height)).not.toBeNull();
        }
      }
    }
  });

  test("the server sends people where the day says, whatever their browser thinks", () => {
    const now = 50_000;
    let t = now;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => t);
    const sock = { sendText: () => {}, sendBinary: () => true, close() {} } as never;
    const s = room.onOpen(sock);
    const say = (m: object) => room.onMessage(sock, JSON.stringify(m));
    s.x = s.cellX = 29;
    s.y = s.cellY = -21;
    t += 1000;
    say({ t: "enter", buildingId: "bldg_bamboo_mouth" });
    expect(s.roomId).toBe("lost_1");
    const day = campusDay((t - now) / 1000);
    for (let k = 0; k < 4; k++) {
      const way = wayOn(day, k);
      const wrong = SIDES.find((q) => q !== way && q !== wayBack(day, k))!;
      for (const side of [wrong, way]) {
        t += 1000;
        // Not from the other end of the clearing
        s.x = s.cellX = 17;
        s.y = s.cellY = 12;
        say({ t: "portal", id: side });
        expect(s.roomId).toBe(CLEARINGS[k]!);
        s.x = s.cellX = GATES[side].x;
        s.y = s.cellY = GATES[side].y;
        say({ t: "portal", id: side });
        const at = stray(CLEARINGS[k]!, side, day)!;
        expect([s.roomId, Math.hypot(s.x - at.x, s.y - at.y) < 2]).toEqual([side === way ? (CLEARINGS[k + 1] ?? GARDEN) : CLEARINGS[k]!, true]);
      }
    }
    t += 1000;
    say({ t: "exit" });
    expect([s.roomId, s.x, s.y]).toEqual(["outside", 29, -21]);
  });
});
