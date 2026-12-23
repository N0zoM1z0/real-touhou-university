import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { TownGrid } from "../src/shared/grid";
import { buildInteriorWorldData, getInteriorById } from "../src/shared/interiors";
import {
  DOODLES, EDGE, Feast, FOOT, Ghost, HEAD, HOUSE, inNether, MIDDLE, Myon, Nether, PLACES, PLACE_STEP, PLACE_X, SHEET, type Soul, STAIR_LOOP, STAIR_PERIOD, stairLoops, STAIRS, TABLE_Y, TOSS_SEC, TOSSES, tossZ,
} from "../src/shared/nether";
import { Dir } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

const gridOf = (id: string) => new TownGrid(buildInteriorWorldData(getInteriorById(id)!) as never);

describe("The stairs", () => {
  const def = getInteriorById(STAIRS)!;
  const row = (y: number) => def.layout[def.height - 1 - y]!;

  test("being put back does not show, from anywhere one can be put back from", () => {
    // Everything that fits on a tall screen, above and below
    for (let y = STAIR_LOOP - 2 - 14; y < STAIR_LOOP + 6 + 14 && y <= HEAD; y++) expect(row(y - STAIR_PERIOD)).toBe(row(y));
    expect(stairLoops(STAIRS, STAIR_LOOP)).toBe(true);
    expect(stairLoops(STAIRS, STAIR_LOOP + 10)).toBe(false);
    expect(stairLoops(HOUSE, STAIR_LOOP)).toBe(false);
  });

  test("the way up and the way back down are both open", () => {
    const g = gridOf(STAIRS);
    expect(g.findPath(def.spawn.x, def.spawn.y, 12, 98, 0, false, 40_000)).not.toBeNull();
    const h = gridOf(HOUSE);
    for (const [x, y] of [[SHEET.x, SHEET.y], [PLACE_X, TABLE_Y - 1], [PLACE_X + PLACE_STEP * PLACES, TABLE_Y - 1], [31, 16]] as const) expect(h.findPath(23, 2, x, y, 0, false, 40_000)).not.toBeNull();
  });
});

describe("Up and down again", () => {
  test("three times, each higher than the last, and higher with friends", () => {
    const top = (n: number, hands: number) => tossZ((n + 0.5) * TOSS_SEC, hands);
    expect(top(0, 4)).toBeLessThan(top(1, 4));
    expect(top(1, 4)).toBeLessThan(top(2, 4));
    expect(top(2, 4)).toBeLessThan(top(2, 8));
    expect(tossZ(TOSSES * TOSS_SEC, 9)).toBe(0);
  });
});

/** A house with whoever we like in it. */
function house() {
  const said: ToyEvent[] = [];
  const souls: Array<Soul & { x: number; y: number }> = [];
  const n = new Nether({
    souls: (room) => souls.filter((s) => s.roomId === room),
    tell: (room, ev) => void (room === HOUSE && said.push(ev)),
    host: (who) => (who === "youmu" ? { x: 31, y: 16 } : { x: 32, y: 25 }),
  });
  let now = 1000;
  return {
    n, said, souls,
    join: (id: number, x: number, y: number, roomId = HOUSE) => {
      const s = { id, skinIdx: 1, roomId, x, y };
      souls.push(s);
      return s;
    },
    ask: (s: Soul, k: ToyAsk["k"], a = 0, to = 0) => n.ask(s, { k, x: 0, y: 0, a, to }, now),
    run: (sec: number, each?: (now: number) => void) => {
      for (let t = 0; t < sec; t += 0.066) {
        now += 66;
        n.tick(0.066, now);
        each?.(now);
      }
    },
  };
}

describe("Dinner", () => {
  test("nobody passes anything: she waits, and then she looks at whoever is closest", () => {
    const h = house();
    const cook = h.join(1, PLACE_X, TABLE_Y - 1);
    const guest = h.join(2, PLACE_X + 14, TABLE_Y - 1);
    h.ask(cook, "feast");
    h.run(14);
    const ends = h.said.filter((e) => e.a === Feast.Look);
    expect(ends).toHaveLength(1);
    expect(ends[0]!.to).toBe(guest.id);
    expect(h.said.some((e) => e.a === Feast.Hungry)).toBe(true);
  });

  test("one person running up and down the table keeps it going for a while, and three do better", () => {
    const play = (people: number) => {
      const h = house();
      const all = Array.from({ length: people }, (_, i) => h.join(i + 1, PLACE_X + i * 6, TABLE_Y - 1));
      h.ask(all[0]!, "feast");
      const dir = all.map(() => 1);
      h.run(240, () => {
        if (h.said.at(-1)?.a === Feast.Look) return;
        all.forEach((s, i) => {
          // Each has a stretch of the table, and walks it
          const lo = PLACE_X + (16 / people) * i, hi = people === 1 ? PLACE_X + 13 : lo + 16 / people;
          s.x += dir[i]! * 4.2 * 0.066;
          if (s.x > hi) dir[i] = -1;
          if (s.x < lo) dir[i] = 1;
          h.ask(s, "feast");
        });
      });
      return h.n.eaten;
    };
    const alone = play(1), three = play(3);
    expect(alone).toBeGreaterThan(6);
    expect(three).toBeGreaterThan(alone);
  });
});

describe("Myon", () => {
  test("gets out, slips twice, is held, tows, and goes home", () => {
    const h = house();
    const s = h.join(7, 30, 12);
    h.run(100);
    const last = () => h.said.filter((e) => e.k === "myon").at(-1)!;
    expect(last().a).toBe(Myon.Loose);
    const heard = new Set<number>();
    h.run(20, () => {
      const at = last();
      heard.add(at.a!);
      if (at.a === Myon.Home) return;
      s.x = at.x;
      s.y = at.y;
      h.ask(s, "myon");
    });
    expect([...heard].sort()).toEqual([Myon.Home, Myon.Loose, Myon.Slipped, Myon.Held]);
    expect(h.said.filter((e) => e.a === Myon.Slipped)).toHaveLength(2);
    for (const e of h.said) if (e.k === "myon") expect(e.x >= 6 && e.x <= 40 && e.y >= 4 && e.y <= 21).toBe(true);
  });

  test("nothing happens in an empty house", () => {
    const h = house();
    h.run(200);
    expect(h.said).toHaveLength(0);
  });
});

describe("In the room", () => {
  /** Minutes past midnight at which the engine wakes up. */
  const setup = (minute: number) => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    now += (((minute - START_MINUTE + DAY_MINUTES) % DAY_MINUTES) / DAY_MINUTES) * CAMPUS_DAY_SEC * 1000;
    const pass = (ms = 300) => { now += ms; room.tick(0.066); };
    const join = () => {
      const heard: ToyEvent[] = [];
      const rooms: string[] = [];
      const sock = {
        sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) { if (m.t === "play") heard.push(m); if (m.t === "room") rooms.push(m.roomId); } },
        sendBinary: (b: Uint8Array) => { for (const m of (require("../src/shared/protocol") as typeof import("../src/shared/protocol")).decodeSnapshot(new Uint8Array(b))?.events ?? []) if ((m as { t: string }).t === "play") heard.push(m as never); return true; },
        close() {},
      } as never;
      const s = room.onOpen(sock);
      const say = (m: object) => { room.onMessage(sock, JSON.stringify(m)); pass(); };
      const stand = (x: number, y: number) => {
        s.x = s.cellX = x;
        s.y = s.cellY = y;
        room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
      };
      return { s, heard, rooms, say, stand, ask: (k: ToyAsk["k"], a = 0, to = 0) => say({ t: "play", k, x: 0, y: 0, a, to }), leave: () => room.onClose(sock) };
    };
    return { room, join, pass };
  };
  const enter = (p: ReturnType<ReturnType<typeof setup>["join"]>) => {
    p.stand(-17, -7);
    // Exactly what the browser sends
    p.say({ t: "enter", buildingId: getInteriorById(STAIRS)!.buildingId, door: "petal_gap" });
  };

  test("in by the gap beside the gazebo, round and round, up to the house, and out again", () => {
    const c = setup(22 * 60);
    const a = c.join();
    c.pass();
    enter(a);
    expect(a.s.roomId).toBe(STAIRS);
    a.stand(12, STAIR_LOOP);
    a.say({ t: "portal", id: "loop" });
    expect([a.s.x, a.s.y]).toEqual([12, STAIR_LOOP - STAIR_PERIOD]);
    // Not from just anywhere
    a.say({ t: "portal", id: "loop" });
    expect(a.s.y).toBe(STAIR_LOOP - STAIR_PERIOD);
    a.stand(12, 98);
    a.say({ t: "portal", id: "up" });
    expect(a.s.roomId).toBe(HOUSE);
    expect(inNether(a.s.roomId)).toBe(true);
  });

  test("a body on the step: friends may draw on it, up to a point, and it is told to whoever comes later", () => {
    const c = setup(22 * 60);
    const a = c.join(), b = c.join();
    c.pass();
    enter(a);
    enter(b);
    a.stand(12, HEAD);
    a.ask("ghost", Ghost.Leave);
    expect(b.heard.filter((e) => e.k === "ghost")).toHaveLength(0);
    a.stand(12, FOOT - 3);
    a.ask("ghost", Ghost.Leave);
    expect(b.heard.at(-1)).toMatchObject({ k: "ghost", a: Ghost.Leave, to: a.s.id, x: 12, y: FOOT - 3 });
    b.stand(13, FOOT - 3);
    for (let i = 0; i < DOODLES + 3; i++) b.ask("ghost", Ghost.Doodle, a.s.id);
    expect(b.heard.at(-1)).toMatchObject({ a: Ghost.Doodle, tx: DOODLES });
    const late = c.join();
    c.pass();
    enter(late);
    expect(late.heard.find((e) => e.k === "ghost")).toMatchObject({ a: Ghost.Leave, to: a.s.id, tx: DOODLES });
    // Leaving altogether wakes it up
    a.say({ t: "exit" });
    expect(b.heard.at(-1)).toMatchObject({ k: "ghost", a: Ghost.Wake, to: a.s.id });
  });

  test("the two who live there are in at ten at night, and dinner needs her", () => {
    const c = setup(22 * 60);
    const a = c.join();
    c.pass();
    enter(a);
    a.stand(12, 98);
    a.say({ t: "portal", id: "up" });
    a.stand(PLACE_X, TABLE_Y - 1);
    a.ask("feast");
    expect(a.heard.some((e) => e.k === "feast" && e.a === Feast.Start)).toBe(true);
    a.stand(SHEET.x, SHEET.y);
    a.ask("sheet");
    expect(a.heard.some((e) => e.k === "sheet")).toBe(true);
    expect(MIDDLE).toBeLessThan(EDGE);

    const noon = setup(19 * 60);
    const b = noon.join();
    noon.pass();
    enter(b);
    b.stand(12, 98);
    b.say({ t: "portal", id: "up" });
    b.stand(PLACE_X, TABLE_Y - 1);
    b.ask("feast");
    expect(b.heard.filter((e) => e.k === "feast").map((e) => e.a)).toEqual([Feast.Out]);
  });
});
