import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { judgeHomeroom } from "../src/client/campus_life";
import { LOOKALIKE, lookalikeLine } from "../src/client/lookalike";
import { CAMPUS_DAY_SEC, campusMinute, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { INTERIORS } from "../src/shared/interiors";
import { INDOOR_HOURS, isIndoors, onDutyIndoors } from "../src/shared/presence";
import { TownRoomEngine } from "../src/shared/room";

const CONTENT = path.resolve(import.meta.dir, "../public/content");
const json = (p: string) => JSON.parse(readFileSync(path.join(CONTENT, p), "utf8"));
const WORLD = json("world/walkable.json");
const CONFIG = json("config.json");
const secUntil = (minute: number) => (((minute - START_MINUTE + DAY_MINUTES) % DAY_MINUTES) / DAY_MINUTES) * CAMPUS_DAY_SEC;
const sock = () => ({ sendText() {}, sendBinary() { return true; }, close() {} });

/** Every copy of a character that is somewhere right now. */
function copies(room: TownRoomEngine, charId: string): string[] {
  const out = room.npcSystem.byChar(charId).filter((n) => !n.absent).map(() => "outside");
  const inside = room.indoorNpcs.list.filter((n) => !n.absent && n.def.dialogue === `${charId}.json`).map((n) => n.roomId);
  return [...out, ...inside];
}

describe("Residents are in one place at a time", () => {
  const posted = [...new Set(Object.keys(INDOOR_HOURS).map((k) => k.split("/")[1]!))];

  test("the roster names real posts, covers them all, and never books anybody twice", () => {
    const posts = INTERIORS.flatMap((r) => (r.npcs ?? []).map((n) => `${r.id}/${(n.dialogue ?? "").replace(/\.json$/, "")}`));
    expect(Object.keys(INDOOR_HOURS).sort()).toEqual([...posts].sort());
    for (const charId of posted) {
      const rooms = Object.keys(INDOOR_HOURS).filter((k) => k.endsWith(`/${charId}`)).map((k) => k.split("/")[0]!);
      for (let m = 0; m < DAY_MINUTES; m += 5) expect(rooms.filter((r) => onDutyIndoors(r, charId, m)).length).toBeLessThanOrEqual(1);
    }
  });

  test("a whole campus day: exactly one of everybody, and the absent are really gone", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(WORLD, CONFIG, {}, () => now);
    // Somewhere quiet: people do not leave while you are looking at them
    const me = room.onOpen(sock());
    room.onMessage(me.sock, JSON.stringify({ t: "hello", name: "Quiet", vw: 8, vh: 8 }));
    const corner = room.grid.walkableList.reduce((a, b) => (b.x + b.y > a.x + a.y ? b : a));
    me.x = me.cellX = corner.x;
    me.y = me.cellY = corner.y;
    const everybody = new Set([...posted, ...[...room.npcSystem.npcs.values()].map((n) => n.charId)]);
    const seen = new Map<string, Set<string>>();
    for (let t = 0; t < CAMPUS_DAY_SEC * 5; t++) {
      now += 200;
      room.tick(0.2, now);
      if (t % 25 !== 0) continue;
      for (const id of everybody) {
        const at = copies(room, id);
        expect(`${id}:${at.length}`).toBe(`${id}:1`);
        (seen.get(id) ?? seen.set(id, new Set()).get(id)!).add(at[0]!);
      }
      for (const n of room.npcSystem.npcs.values()) {
        if (n.absent) expect(room.grid.getOccupant(n.fromX, n.fromY)).not.toBe(n.id);
        else if (n.busState !== "riding" && n.cableState !== "riding") expect(room.grid.isWalkable(n.fromX, n.fromY)).toBe(true);
      }
    }
    // They do change places over the day
    for (const id of ["reimu", "keine", "marisa", "sakuya", "koishi", "patchouli"]) expect(seen.get(id)!.size).toBeGreaterThan(1);
  });

  test("nobody vanishes while a player is in the room", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(WORLD, CONFIG, {}, () => now);
    const me = room.onOpen(sock());
    now += secUntil(12 * 60) * 1000;
    for (let t = 0; t < 3; t++) room.tick(0.066, (now += 1100));
    expect(copies(room, "keine")).toEqual(["hieda_history_hall"]);
    const hall = INTERIORS.find((r) => r.id === "hieda_history_hall")!;
    me.x = me.cellX = hall.returnDoor.x;
    me.y = me.cellY = hall.returnDoor.y;
    room.onMessage(me.sock, JSON.stringify({ t: "enter", buildingId: hall.buildingId }));
    expect(me.roomId).toBe("hieda_history_hall");
    now += (2 * 60 / DAY_MINUTES) * CAMPUS_DAY_SEC * 1000;
    for (let t = 0; t < 3; t++) room.tick(0.066, (now += 1100));
    expect(isIndoors("keine", campusMinute((now - 1_000_000) / 1000))).toBe(false);
    expect(copies(room, "keine")).toEqual(["hieda_history_hall"]);
  });

  test("Keine is outside for the whole of homeroom", () => {
    for (let m = 0; m < DAY_MINUTES; m++) {
      if (judgeHomeroom(m, 0, false)) expect(isIndoors("keine", m)).toBe(false);
    }
  });
});

describe("Meeting your own face", () => {
  test("every playable look has a line, said once", () => {
    const skins: string[] = CONFIG.playableSkins.map((s: { id: string }) => s.id);
    expect(skins.filter((id) => !LOOKALIKE[id])).toEqual([]);
    expect(lookalikeLine("cirno", "reimu")).toBeNull();
    expect(lookalikeLine("cirno", "cirno")).toBe(LOOKALIKE.cirno!);
    expect(lookalikeLine("cirno", "cirno")).toBeNull();
  });
});
