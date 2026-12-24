import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Dish, HATCH_DOWN, HATCH_UP, SLIDE_SEC } from "../src/shared/dinner";
import type { Body, CampusField } from "../src/shared/field";
import { Folded, foldSize, LEAST } from "../src/shared/fold";
import { TownGrid } from "../src/shared/grid";
import type { Tenant } from "../src/shared/household";
import { buildInteriorWorldData, getInteriorById, interiorPortalAt } from "../src/shared/interiors";
import { MAIDS, maidAt, maidsIn } from "../src/shared/maids";
import { DINING, GALLERY, HALL, KITCHEN, Mansion, type MansionField } from "../src/shared/mansion";
import { FRAME, Glass, moveAt, moveOf, MOVES, SLIPS } from "../src/shared/mirror";
import { decodeSnapshot, Dir } from "../src/shared/protocol";
import { FUSE_SEC, LatePalm, Qi } from "../src/shared/qi";
import { TownRoomEngine } from "../src/shared/room";
import { Flight, type ToyAsk, type ToyEvent } from "../src/shared/toys";

const ROOMS = [HALL, GALLERY, DINING, KITCHEN];
const gridOf = (id: string) => new TownGrid(buildInteriorWorldData(getInteriorById(id)!) as never);
type Soul = { -readonly [K in keyof Tenant]: Tenant[K] };

function house() {
  const said: Array<ToyEvent & { room: string }> = [];
  const souls: Soul[] = [];
  const family = new Set<string>([`${HALL}/remilia`, `${DINING}/remilia`]);
  const f: MansionField = { souls: (room) => souls.filter((s) => s.roomId === room), tell: (room, ev) => void said.push({ ...ev, room }), host: (room, who) => (family.has(`${room}/${who}`) ? { x: 6, y: 6 } : null) };
  const m = new Mansion(f);
  let clock = 100;
  return {
    m, said, family,
    clock: () => clock,
    join(id: number, roomId: string, x: number, y: number): Soul {
      const s = { id, skinIdx: id, roomId, x, y, dir: Dir.Up };
      souls.push(s);
      m.came(s, clock);
      return s;
    },
    move(s: Soul, roomId: string, x: number, y: number) {
      const from = s.roomId;
      Object.assign(s, { roomId, x, y });
      m.left(s.id, from, roomId);
      m.came(s, clock);
    },
    ask: (s: Soul, k: ToyAsk["k"], a = 0, to = 0) => m.ask(s, { k, x: s.x, y: s.y, a, to }, clock, clock * 1000),
    run(sec: number, each?: () => void) {
      for (let t = 0; t < sec; t += 0.05) {
        clock += 0.05;
        each?.();
        m.tick(clock);
      }
    },
    of: (k: string, a: number) => said.filter((e) => e.k === k && e.a === a),
  };
}

describe("The maids", () => {
  test("there are ten, each in one room, and wherever they go one can stand there too", () => {
    expect(ROOMS.flatMap(maidsIn).sort((a, b) => a - b)).toEqual(Array.from({ length: MAIDS }, (_, k) => k));
    for (const room of ROOMS) {
      const g = gridOf(room);
      for (const k of maidsIn(room)) for (let t = 0; t < 400; t += 0.5) {
        const m = maidAt(k, t);
        expect([k, t, g.isWalkable(Math.round(m.x), Math.round(m.y))]).toEqual([k, t, true]);
      }
    }
  });

  test("they do not jump about, and anybody with plates drops them", () => {
    for (let k = 0; k < MAIDS; k++) for (let t = 0; t < 200; t += 0.1) {
      const a = maidAt(k, t), b = maidAt(k, t + 0.1);
      expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.25);
    }
    for (const k of [2, 6, 9]) expect(Array.from({ length: 1000 }, (_, i) => maidAt(k, i * 0.1).fell).some((s) => s >= 0)).toBe(true);
  });
});

describe("The folded gallery", () => {
  test("whole at one's own door, a teaspoon at the other, and the same in the middle", () => {
    expect(foldSize(3, 0)).toBe(1);
    expect(foldSize(40, 0)).toBeCloseTo(LEAST);
    expect(foldSize(40, 1)).toBe(1);
    expect(foldSize(21.5, 0)).toBeCloseTo(foldSize(21.5, 1));
  });

  test("it depends on the door, and comes undone only behind the far one", () => {
    const h = house();
    const a = h.join(1, GALLERY, 3, 5), b = h.join(2, GALLERY, 40, 5);
    expect(h.of("fold", Folded.Side).map((e) => e.to)).toEqual([0, 1]);
    h.ask(a, "fold", Folded.Shake, 2);
    expect(h.of("fold", Folded.Shake)).toHaveLength(0);
    a.x = b.x = 21;
    h.ask(a, "fold", Folded.Shake, 2);
    h.ask(a, "fold", Folded.Shake, 2);
    expect(h.of("fold", Folded.Shake)).toHaveLength(1);
    h.move(a, HALL, 4, 14);
    expect(h.of("fold", Folded.Out)).toHaveLength(0);
    h.move(b, HALL, 4, 14);
    expect(h.of("fold", Folded.Out)).toMatchObject([{ id: 2, room: HALL, to: 26 }]);
  });
});

describe("Dinner", () => {
  test("up in the hatch, along the table, and Remilia lifts the lid", () => {
    const h = house();
    const s = h.join(1, KITCHEN, HATCH_DOWN.x, HATCH_DOWN.y);
    h.ask(s, "dinner", Dish.In);
    h.run(0.9);
    h.move(s, DINING, 11, 4);
    expect(h.of("dinner", Dish.Serve)).toHaveLength(1);
    h.run(3);
    h.ask(s, "dinner", Dish.Off);
    expect(h.of("dinner", Dish.Off)).toHaveLength(0);
    h.run(4);
    expect(h.of("dinner", Dish.Lift)).toMatchObject([{ id: 1, to: -1 }]);
    h.ask(s, "dinner", Dish.Off);
    expect(h.of("dinner", Dish.Off)).toHaveLength(1);
    expect(h.m.dinner.greet()).toHaveLength(0);
  });

  test("a friend can get there first, a maid does it when she is out, and there is room for three", () => {
    const h = house();
    h.family.clear();
    const all = [1, 2, 3, 4].map((id) => h.join(id, KITCHEN, HATCH_DOWN.x, HATCH_DOWN.y));
    for (const s of all) h.ask(s, "dinner", Dish.In);
    expect(h.of("dinner", Dish.In).map((e) => e.to)).toEqual([0, 1, 2]);
    h.move(all[0]!, DINING, 11, 4);
    h.move(all[1]!, DINING, 11, 4);
    h.move(all[3]!, DINING, 10, 5);
    h.ask(all[3]!, "dinner", Dish.Lift, 1);
    expect(h.of("dinner", Dish.Lift)).toHaveLength(0);
    h.run(SLIDE_SEC + 0.6);
    h.ask(all[3]!, "dinner", Dish.Lift, 1);
    expect(h.of("dinner", Dish.Lift)).toMatchObject([{ id: 1, to: 4 }]);
    h.run(4);
    expect(h.of("dinner", Dish.Lift)[1]).toMatchObject({ id: 2, to: -2 });
    // The third never arrived
    h.run(12);
    h.move(all[2]!, DINING, 11, 4);
    expect(h.of("dinner", Dish.Serve)).toHaveLength(2);
  });
});

describe("The mirror", () => {
  const play = (h: ReturnType<typeof house>, who: Soul[], good: (n: number) => boolean) => {
    let n = 0;
    return () => {
      const start = h.of("mirror", Glass.Start)[0];
      if (!start || n >= MOVES || h.clock() < start.at! + moveAt(n) + 0.3) return;
      const want = moveOf(start.tx!, n);
      for (const s of who) h.ask(s, "mirror", Glass.Pose, good(n) ? want : (want + 1) % 4);
      n++;
    };
  };

  test("do as she does and she is delighted", () => {
    const h = house();
    const a = h.join(1, HALL, FRAME.x, FRAME.y), b = h.join(2, HALL, FRAME.x, FRAME.y), c = h.join(3, HALL, FRAME.x, FRAME.y);
    for (const s of [a, b, c]) h.ask(s, "mirror", Glass.In);
    expect(h.of("mirror", Glass.In).map((e) => e.to)).toEqual([0, 1]);
    h.run(moveAt(MOVES) + 3, play(h, [a, b], () => true));
    expect(h.of("mirror", Glass.Slip)).toHaveLength(0);
    expect(h.of("mirror", Glass.Over)).toMatchObject([{ to: 1 }]);
  });

  test("the third mistake is a stranger", () => {
    const h = house();
    const a = h.join(1, HALL, FRAME.x, FRAME.y);
    h.ask(a, "mirror", Glass.In);
    h.run(moveAt(MOVES) + 3, play(h, [a], (n) => n % 2 === 0));
    expect(h.of("mirror", Glass.Slip)).toHaveLength(SLIPS);
    expect(h.of("mirror", Glass.Caught)).toHaveLength(1);
    expect(h.of("mirror", Glass.Over)).toMatchObject([{ to: 0 }]);
    expect(h.m.mirror.greet()).toHaveLength(0);
  });
});

describe("One finger", () => {
  const field = (bodies: Body[], free: number[] = []) => {
    const said: ToyEvent[] = [];
    const f = {
      at: (id: number) => bodies.find((b) => b.id === id) ?? null,
      find: () => bodies[0]!,
      charOf: (id: number) => (id === bodies[0]!.id ? "meiling" : ""),
      near: (x: number, y: number, r: number) => bodies.filter((b) => Math.hypot(b.x - x, b.y - y) <= r),
      free: () => bodies.filter((b) => free.includes(b.id)),
      open: () => true,
      place: (id: number, x: number, y: number) => void Object.assign(bodies.find((b) => b.id === id)!, { x, y }),
      tell: (ev: ToyEvent) => void said.push(ev),
    };
    return { f: f as unknown as CampusField, said };
  };
  const body = (id: number, x: number, y: number) => ({ id, skinIdx: id, x, y }) as Body;

  test("nothing happens, and then it does", () => {
    const me = body(2, 1, 0);
    const { f, said } = field([body(1, 0, 0), me]);
    const p = new LatePalm(f);
    p.ask(me, { k: "qi", x: 1, y: 0, a: Qi.Touch }, 10);
    p.tick(10 + FUSE_SEC - 0.1);
    expect(said.map((e) => e.a)).toEqual([Qi.Touch]);
    p.tick(10 + FUSE_SEC);
    expect(said[1]).toMatchObject({ a: Qi.Go, id: 2 });
    expect(Math.hypot(said[1]!.tx! - 1, said[1]!.ty!)).toBeGreaterThan(3);
  });

  test("it belongs to whoever was touched last", () => {
    const me = body(2, 5, 0), them = body(3, 5.5, 0);
    const { f, said } = field([body(1, 4, 0), me, them], [3]);
    const p = new LatePalm(f);
    p.ask(me, { k: "qi", x: 5, y: 0, a: Qi.Touch }, 10);
    p.tick(10.2);
    p.tick(10.7);
    // Not straight back
    p.tick(11.4);
    p.tick(10 + FUSE_SEC);
    expect(said.filter((e) => e.k === "qi").map((e) => [e.a, e.id])).toEqual([[Qi.Touch, 2], [Qi.Pass, 2], [Qi.Go, 3]]);
    expect(said.at(-1)).toMatchObject({ k: "fly", id: 3, a: Flight.Kick });
  });
});

describe("The doors of it", () => {
  test("nobody walks into the dumbwaiter by accident", () => {
    expect(interiorPortalAt(getInteriorById(KITCHEN)!, HATCH_DOWN.x, HATCH_DOWN.y)).toBeUndefined();
    expect(interiorPortalAt(getInteriorById(DINING)!, HATCH_UP.x, HATCH_UP.y)).toBeUndefined();
  });
});

describe("In the house itself", () => {
  test("past Meiling, through the gallery to the kitchen, and up to dinner", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const heard: ToyEvent[] = [];
    const sock = {
      sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) if (m.t === "play") heard.push(m); },
      sendBinary: (b: Uint8Array) => { for (const m of decodeSnapshot(new Uint8Array(b))?.events ?? []) if ((m as { t: string }).t === "play") heard.push(m as never); return true; },
      close() {},
    } as never;
    const s = room.onOpen(sock);
    const pass = (ms = 66) => { now += ms; room.tick(0.066); };
    const say = (m: object) => { room.onMessage(sock, JSON.stringify(m)); pass(300); };
    const stand = (x: number, y: number) => {
      s.x = s.cellX = x;
      s.y = s.cellY = y;
      room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
    };
    const hall = getInteriorById(HALL)!;
    stand(hall.returnDoor.x, hall.returnDoor.y);
    say({ t: "enter", buildingId: hall.buildingId });
    expect(s.roomId).toBe(HALL);
    for (const [x, y, id, to] of [[3, 16, "gallery", GALLERY], [40, 7, "kitchen", KITCHEN]] as const) {
      stand(x, y);
      say({ t: "portal", id });
      expect(s.roomId).toBe(to);
    }
    expect(heard.filter((e) => e.k === "fold").map((e) => e.a)).toContain(Folded.Out);
    stand(HATCH_DOWN.x, HATCH_DOWN.y);
    say({ t: "play", k: "dinner", x: 9, y: 9, a: Dish.In });
    say({ t: "portal", id: "hatch" });
    expect(s.roomId).toBe(DINING);
    for (let i = 0; i < 120; i++) pass();
    expect(heard.find((e) => e.k === "dinner" && e.a === Dish.Lift)?.id).toBe(s.id);
    room.onClose(sock);
  });
});
