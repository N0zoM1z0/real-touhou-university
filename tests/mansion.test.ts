import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Bat, EYE, LATE_SEC, LEG_SEC } from "../src/shared/bats";
import { Dish, HATCH_DOWN, HATCH_UP, SLIDE_SEC } from "../src/shared/dinner";
import { Doom, FORETOLD_SEC, How, MARCH_TILES, SUITS, TEA } from "../src/shared/fate";
import type { Body, CampusField } from "../src/shared/field";
import { Folded, foldSize, LEAST } from "../src/shared/fold";
import { TownGrid } from "../src/shared/grid";
import type { Tenant } from "../src/shared/household";
import { buildInteriorWorldData, getInteriorById, interiorPortalAt } from "../src/shared/interiors";
import { MAIDS, maidAt, maidsIn } from "../src/shared/maids";
import { LONGEST, Word } from "../src/shared/letters";
import { BALLROOM, CELLAR, CRACK, DINING, GALLERY, HALL, KITCHEN, Mansion, type MansionField, OVER, PANE, SALON, SHORE, STACKS, VAULT } from "../src/shared/mansion";
import { FRAME, Glass, moveAt, moveOf, MOVES, SLIPS } from "../src/shared/mirror";
import { CAKE, EVERY_SEC, FRAME_Y, FRAMES, guestAt, GUESTS, None } from "../src/shared/nobody";
import { CORNER_SEC, DRIFT, HANDS, inOrb, Orb, ORB_R, orbAt } from "../src/shared/orb";
import { draughtAt, GRIMOIRE, Leaf } from "../src/shared/paper";
import { decodeSnapshot, Dir } from "../src/shared/protocol";
import { FUSE_SEC, LatePalm, Qi } from "../src/shared/qi";
import { TownRoomEngine } from "../src/shared/room";
import { Flight, type ToyAsk, type ToyEvent } from "../src/shared/toys";
import { Return, shelfX, trolleyAt } from "../src/shared/trolley";
import { beatAt, beatOf, BROKEN_SEC, CLOCK, GATHER_SEC, HOT_SEC, HOUSE, housemate, MAX_SEC, order, OUT_SEC, RING, ringAt, turned, Waltz, whirl, WINDOW } from "../src/shared/waltz";

const ROOMS = [HALL, GALLERY, DINING, KITCHEN];
const grids = new Map<string, TownGrid>();
function gridOf(id: string): TownGrid {
  let g = grids.get(id);
  if (!g) grids.set(id, (g = new TownGrid(buildInteriorWorldData(getInteriorById(id)!) as never)));
  return g;
}
type Soul = { -readonly [K in keyof Tenant]: Tenant[K] };

function house() {
  const said: Array<ToyEvent & { room: string }> = [];
  const souls: Soul[] = [];
  const family = new Set<string>([`${HALL}/remilia`, `${DINING}/remilia`]);
  const f: MansionField = { souls: (room) => souls.filter((s) => s.roomId === room), tell: (room, ev) => void said.push({ ...ev, room }), host: (room, who) => (family.has(`${room}/${who}`) ? { x: 6, y: 6 } : null), open: (room, x, y) => gridOf(room).isWalkable(x, y), rooms: [...ROOMS, STACKS, VAULT, SALON, CELLAR, BALLROOM, OVER] };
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

describe("Words have weight", () => {
  const say = (h: ReturnType<typeof house>, s: Soul, text: string) => h.m.said(s, text, h.clock());
  const falls = (h: ReturnType<typeof house>) => h.of("word", Word.Fall);
  const where = (h: ReturnType<typeof house>, i: number) => ({ x: falls(h)[i]!.x, y: falls(h)[i]!.y });

  test("only what is said in the stacks, letter by letter, in a line that can be read", () => {
    const h = house();
    const s = h.join(1, STACKS, 18, 9), o = h.join(2, HALL, 14, 5);
    say(h, o, "nothing");
    expect(falls(h)).toHaveLength(0);
    s.dir = Dir.Right;
    say(h, s, "so it is");
    expect(falls(h).map((e) => String.fromCodePoint(e.tx!)).join("")).toBe("soitis");
    const xs = falls(h).map((e) => e.x);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    expect(xs[0]).toBeGreaterThan(s.x);
    say(h, s, "x".repeat(200));
    expect(falls(h)).toHaveLength(6 + LONGEST);
  });

  test("every letter lands where one can stand, whichever way it was said", () => {
    const g = gridOf(STACKS);
    for (const [x, y] of [[2, 1], [33, 19], [5, 15], [12, 12], [18, 9]] as const) for (const dir of [0, 1, 2, 3]) {
      const h = house();
      const s = h.join(1, STACKS, x, y);
      s.dir = dir as Dir;
      say(h, s, "THE QUICK BROWN FOX, ----- and so on.");
      for (const e of falls(h)) expect([e.x, e.y, g.isWalkable(Math.round(e.x), Math.round(e.y))]).toEqual([e.x, e.y, true]);
    }
  });

  test("said to a person it lands on them; said to a bookcase it comes back", () => {
    const h = house();
    const s = h.join(1, STACKS, 14, 9), o = h.join(2, STACKS, 16, 9);
    s.dir = Dir.Right;
    say(h, s, "listen to me");
    for (const e of falls(h)) expect(Math.hypot(e.x - o.x, e.y - o.y)).toBeLessThan(1.4);
    const k = house(), t = k.join(1, STACKS, 5, 13);
    t.dir = Dir.Up;
    say(k, t, "listen to me");
    for (const e of falls(k)) expect(Math.hypot(e.x - 5, e.y - 13)).toBeLessThan(1.4);
  });

  test("an O rolls when it is walked into, and an I takes the next I with it", () => {
    const h = house();
    const s = h.join(1, STACKS, 12, 9);
    s.dir = Dir.Right;
    say(h, s, "O");
    h.run(1);
    const o = where(h, 0);
    s.x = o.x - 0.6;
    h.run(0.1);
    s.x = o.x - 0.3;
    h.run(0.1);
    expect(h.of("word", Word.Move)).toHaveLength(1);
    expect(h.of("word", Word.Move)[0]!.tx).toBeGreaterThan(o.x + 5);
    const k = house(), t = k.join(1, STACKS, 12, 9);
    t.dir = Dir.Right;
    say(k, t, "iiiiii");
    k.run(1.2);
    t.x = where(k, 0).x - 0.5;
    t.y = where(k, 0).y;
    k.run(0.1);
    t.x += 0.2;
    k.run(2);
    expect(k.of("word", Word.Topple).map((e) => e.tx)).toEqual([1, 1, 1, 1, 1, 1]);
  });

  test("dashes are one plank, and whatever lands on one end sends off the other", () => {
    const h = house();
    const s = h.join(1, STACKS, 12, 9);
    s.dir = Dir.Right;
    say(h, s, "------");
    expect(falls(h)).toMatchObject([{ ty: 6 }]);
    h.run(1);
    s.x = where(h, 0).x - 1.2;
    s.y = where(h, 0).y;
    say(h, s, "HEY");
    h.run(1.2);
    expect(h.of("word", Word.Fling)).toMatchObject([{ id: 1, tx: -1 }]);
  });

  test("too much of it, and it is all coughed away under the door", () => {
    const h = house();
    const s = h.join(1, STACKS, 18, 9);
    for (let i = 0; i < 4; i++) {
      say(h, s, "abcdefghjkmnpqruvwxyabcd");
      h.run(0.7);
    }
    expect(h.of("word", Word.Cough)).toHaveLength(0);
    h.run(3);
    expect(h.of("word", Word.Cough)).toMatchObject([{ room: STACKS, to: 4 * LONGEST }]);
    expect(h.m.greet(STACKS).filter((e) => e.k === "word")).toMatchObject([{ a: Word.Fresh }]);
    const kept = h.m.greet(VAULT).filter((e) => e.a === Word.Fall);
    expect(kept.length).toBeGreaterThan(40);
    expect(kept.length).toBeLessThanOrEqual(70);
    const g = gridOf(VAULT);
    expect(kept.every((e) => g.isWalkable(Math.round(e.x), Math.round(e.y)))).toBe(true);
  });
});

describe("Pressed", () => {
  test("the door is only for people who fit under it, and one is paper on the other side as well", () => {
    const h = house();
    const s = h.join(1, STACKS, GRIMOIRE.x, GRIMOIRE.y);
    expect(h.m.bars(1, CRACK)).toBe(true);
    h.ask(s, "page", Leaf.In);
    expect(h.m.bars(1, CRACK)).toBe(false);
    h.move(s, VAULT, 3, 5);
    expect(h.of("page", Leaf.In).map((e) => e.room)).toEqual([STACKS, VAULT]);
    h.move(s, "outside", 0, 0);
    expect(h.m.paper.is(1)).toBe(false);
  });

  test("folded by a friend, one flies the way they are facing, and lands on the floor", () => {
    const h = house();
    const s = h.join(1, STACKS, GRIMOIRE.x, GRIMOIRE.y), o = h.join(2, STACKS, GRIMOIRE.x + 1, GRIMOIRE.y);
    o.dir = Dir.Left;
    h.ask(o, "page", Leaf.Fold, 1);
    expect(h.of("page", Leaf.Fold)).toHaveLength(0);
    h.ask(s, "page", Leaf.In);
    h.ask(o, "page", Leaf.Fold, 1);
    h.ask(o, "page", Leaf.Fold, 1);
    const [e, again] = h.of("page", Leaf.Fold);
    expect(again).toBeUndefined();
    expect(e).toMatchObject({ id: 2, to: 1, ty: GRIMOIRE.y });
    expect(e!.tx).toBeLessThan(GRIMOIRE.x - 5);
    expect(gridOf(STACKS).isWalkable(e!.tx!, e!.ty!)).toBe(true);
  });

  test("the draught blows now and then, and both ways", () => {
    const all = Array.from({ length: 640 }, (_, i) => draughtAt(i * 0.1));
    expect(Math.max(...all)).toBeGreaterThan(0.9);
    expect(Math.min(...all)).toBeLessThan(-0.9);
    expect(all.filter((v) => v === 0).length).toBeGreaterThan(400);
  });
});

describe("The returns trolley", () => {
  test("round and round, over the floor, without a jump", () => {
    const g = gridOf(STACKS);
    for (let t = 0; t < 160; t += 0.1) {
      const a = trolleyAt(t), b = trolleyAt(t + 0.1);
      expect([t, g.isWalkable(Math.round(a.x), Math.round(a.y))]).toEqual([t, true]);
      expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.3);
    }
  });

  test("whoever stands about in the way is put on a shelf, and can be borrowed", () => {
    const h = house();
    const s = h.join(1, STACKS, 8, 18), o = h.join(2, STACKS, 20, 5);
    for (let i = 0; i < 400 && h.of("shelf", Return.On).length === 0; i++) {
      o.x = 20 + (i % 2) * 0.1;
      h.run(0.3);
    }
    expect(h.of("shelf", Return.On)).toMatchObject([{ id: 1 }]);
    h.run(12);
    const [e] = h.of("shelf", Return.Shelved);
    expect(e).toMatchObject({ id: 1 });
    h.ask(o, "shelf", Return.Off, 1);
    expect(h.of("shelf", Return.Off)).toHaveLength(0);
    Object.assign(o, { x: shelfX(e!.to!, e!.tx!), y: 18 });
    h.ask(o, "shelf", Return.Off, 1);
    expect(h.of("shelf", Return.Off)).toMatchObject([{ id: 1, to: 2 }]);
  });
});

describe("Fate", () => {
  const tell = (h: ReturnType<typeof house>, id = 1) => {
    const s = h.join(id, SALON, TEA.x, TEA.y - 1);
    h.ask(s, "doom", Doom.Told);
    return s;
  };
  const how = (h: ReturnType<typeof house>) => h.of("doom", Doom.Fell).map((e) => [e.id, e.to]);

  test("stand still, and there is the chandelier, for anybody standing close as well", () => {
    const h = house();
    const s = tell(h);
    h.join(2, SALON, s.x + 1, s.y);
    h.join(3, SALON, s.x + 4, s.y);
    h.run(FORETOLD_SEC - 0.2);
    expect(how(h)).toEqual([]);
    h.run(0.4);
    expect(how(h)).toEqual([[1, How.Chandelier], [2, How.Too]]);
    h.run(20);
    expect(how(h)).toHaveLength(2);
  });

  test("run, and there is the rug, a moment after one has been allowed to hope", () => {
    const h = house();
    const s = tell(h);
    h.run(FORETOLD_SEC + 0.2, () => void (s.x = 8 + (h.clock() % 6)));
    const [e] = h.of("doom", Doom.Fell);
    expect(e).toMatchObject({ to: How.Rug });
    expect(e!.at! - 110).toBeGreaterThan(0.6);
  });

  test("hide in the armour, and it walks off, over floor that is there", () => {
    const h = house();
    const s = tell(h);
    Object.assign(s, { x: SUITS[1].x, y: SUITS[1].y - 1 });
    h.ask(s, "doom", Doom.In, 1);
    h.run(FORETOLD_SEC + 0.2);
    expect(h.of("doom", Doom.March)).toMatchObject([{ id: 1, to: 1 }]);
    expect(how(h)).toEqual([[1, How.Armour]]);
    expect(h.of("doom", Doom.Out)).toHaveLength(1);
    const g = gridOf(SALON);
    for (const p of SUITS) {
      expect(g.isWalkable(p.x, p.y)).toBe(false);
      for (let y = 1; y <= 1 + MARCH_TILES; y++) expect(g.isWalkable(p.x, p.y - y)).toBe(true);
    }
  });

  test("one suit holds one person, and can be knocked on", () => {
    const h = house();
    const s = h.join(1, SALON, 7, 11), o = h.join(2, SALON, 8, 11);
    h.ask(s, "doom", Doom.In, 0);
    h.ask(o, "doom", Doom.In, 0);
    expect(h.of("doom", Doom.In).map((e) => e.id)).toEqual([1]);
    h.ask(o, "doom", Doom.Knock, 0);
    expect(h.of("doom", Doom.Knock)).toMatchObject([{ id: 2, to: 0 }]);
    h.move(s, HALL, 4, 2);
    expect(h.of("doom", Doom.Out)).toHaveLength(1);
  });

  test("it comes along to any other room, and waits for people who leave the house", () => {
    const h = house();
    const s = tell(h);
    h.move(s, HALL, 4, 2);
    h.run(FORETOLD_SEC + 0.2);
    expect(h.of("doom", Doom.Fell)).toMatchObject([{ room: HALL }]);
    const k = house(), t = tell(k);
    k.move(t, "outside", 0, 0);
    k.run(60);
    expect(how(k)).toEqual([]);
    k.move(t, HALL, 14, 2);
    k.run(1.5);
    expect(how(k)).toEqual([]);
    k.run(2);
    expect(how(k)).toEqual([[1, How.Chandelier]]);
  });

  test("not in the middle of somebody else's joke: it waits until they are out of the picture", () => {
    const h = house();
    const s = tell(h);
    h.move(s, HALL, FRAME.x, FRAME.y);
    h.ask(s, "mirror", Glass.In);
    h.run(60);
    // She takes them out by the nose, sooner or later
    const out = h.said.findIndex((e) => e.k === "mirror" && e.a === Glass.Caught), fell = h.said.findIndex((e) => e.k === "doom" && e.a === Doom.Fell);
    expect(h.said[out]!.id).toBe(1);
    expect(fell).toBeGreaterThan(out);
  });
});

describe("And then there were none", () => {
  const party = (n: number) => {
    const h = house();
    const all = Array.from({ length: n }, (_, i) => h.join(i + 1, CELLAR, CAKE.x - 2 + i * 0.4, CAKE.y - 1));
    h.ask(all[0]!, "none", None.Start);
    return { h, all };
  };

  test("the guests go round on floor, and never far from a picture for long", () => {
    const g = gridOf(CELLAR);
    for (let k = 0; k < GUESTS; k++) for (let t = 0; t < 60; t += 0.2) {
      const p = guestAt(k, t);
      expect([k, t, g.isWalkable(Math.round(p.x), Math.round(p.y))]).toEqual([k, t, true]);
    }
    for (const x of FRAMES) {
      expect(g.isWalkable(Math.round(x), FRAME_Y)).toBe(true);
      expect(Array.from({ length: 200 }, (_, t) => guestAt(0, t * 0.1)).some((p) => Math.hypot(p.x - x, p.y - FRAME_Y) < 2.9)).toBe(true);
    }
  });

  test("one fewer each time, until there is one, and then everybody is painted", () => {
    const { h } = party(1);
    h.run(4 + EVERY_SEC * 5);
    const dark = h.of("none", None.Dark);
    expect(dark).toHaveLength(4);
    expect(new Set(dark.map((e) => e.to)).size).toBe(4);
    expect(new Set(dark.map((e) => `${e.id}/${e.tx}`)).size).toBe(4);
    expect(h.of("none", None.End)).toHaveLength(1);
    expect(h.of("none", None.Group)).toHaveLength(5);
    expect(h.m.greet(CELLAR).filter((e) => e.a === None.Group && e.k === "none")).toHaveLength(5);
  });

  test("six pictures are enough for any party", () => {
    const { h } = party(8);
    h.run(4 + EVERY_SEC * 8);
    expect(h.of("none", None.Dark)).toHaveLength(FRAMES.length);
    expect(h.of("none", None.End)).toHaveLength(1);
  });

  test("whoever is hung can reach out for a passer-by, who takes the place, or simply climb out", () => {
    const { h, all } = party(6);
    h.run(4 + EVERY_SEC * 5 + 0.2);
    const hung = h.of("none", None.Dark).filter((e) => e.id !== 0);
    expect(hung.length).toBeGreaterThan(0);
    const e = hung[0]!, me = all[e.id - 1]!, other = all.find((s) => !hung.some((x) => x.id === s.id))!;
    Object.assign(other, { x: FRAMES[e.to!], y: FRAME_Y });
    h.ask(me, "none", None.Reach);
    expect(h.of("none", None.Reach)).toMatchObject([{ id: me.id, to: e.to, ty: other.id }]);
    h.ask(other, "none", None.Out);
    expect(h.of("none", None.Out)).toMatchObject([{ id: other.id, to: e.to }]);
  });
});

describe("Nine bats", () => {
  const burst = () => {
    const h = house();
    const s = h.join(1, CELLAR, EYE.x - 1, EYE.y);
    h.ask(s, "bats", Bat.Burst);
    return { h, s };
  };

  test("together again when they like, or after a while, and the leg comes after", () => {
    const { h, s } = burst();
    h.run(1);
    h.ask(s, "bats", Bat.Join);
    expect(h.of("bats", Bat.Join)).toHaveLength(1);
    h.run(LEG_SEC - 0.2);
    expect(h.of("bats", Bat.Whole)).toHaveLength(0);
    h.run(0.5);
    expect(h.of("bats", Bat.Whole)).toHaveLength(1);
    const k = burst().h;
    k.run(30);
    expect(k.of("bats", Bat.Whole)).toHaveLength(1);
  });

  test("the slow one can be caught where it is, not where the rest are, and kept for a while", () => {
    const { h, s } = burst();
    const o = h.join(2, CELLAR, EYE.x - 1, EYE.y - 1);
    s.x = 10;
    h.run(LATE_SEC - 0.4);
    const far = h.join(3, CELLAR, 10, EYE.y);
    h.ask(far, "bats", Bat.Catch, 1);
    expect(h.of("bats", Bat.Catch)).toHaveLength(0);
    h.ask(o, "bats", Bat.Catch, 1);
    expect(h.of("bats", Bat.Catch)).toMatchObject([{ id: 2, to: 1 }]);
    h.ask(s, "bats", Bat.Join);
    h.run(LEG_SEC + 2);
    expect(h.of("bats", Bat.Whole)).toHaveLength(0);
    h.ask(o, "bats", Bat.Let);
    h.run(LEG_SEC + 0.2);
    expect(h.of("bats", Bat.Whole)).toHaveLength(1);
  });

  test("they go through doors, but not out of the house, and one ninth of them can fall over", () => {
    const { h, s } = burst();
    h.move(s, SALON, TEA.x, TEA.y - 1);
    expect(h.of("bats", Bat.Burst).map((e) => e.room)).toEqual([CELLAR, SALON]);
    h.ask(s, "doom", Doom.Told);
    h.ask(s, "doom", Doom.In, 2);
    expect(h.of("doom", Doom.In)).toHaveLength(0);
    h.run(FORETOLD_SEC + 0.2);
    expect(h.of("doom", Doom.Fell)).toMatchObject([{ to: How.Bat }]);
    h.move(s, "outside", 0, 0);
    expect(h.of("bats", Bat.Whole)).toHaveLength(1);
  });
});

describe("The ball of darkness", () => {
  test("it keeps to the floor, and goes exactly into a corner every couple of minutes", () => {
    const g = gridOf(BALLROOM);
    for (let t = 0; t < CORNER_SEC * 2; t += 0.3) {
      const o = orbAt(t);
      expect(g.isWalkable(Math.round(o.x), Math.round(o.y))).toBe(true);
      expect(Math.hypot(orbAt(t + 0.1).x - o.x, orbAt(t + 0.1).y - o.y)).toBeLessThan(0.3);
    }
    let corners = 0;
    for (let k = 0; k <= CORNER_SEC * 2; k++) {
      const o = orbAt(k);
      if ([DRIFT.x0, DRIFT.x1].some((x) => Math.abs(o.x - x) < 0.01) && [DRIFT.y0, DRIFT.y1].some((y) => Math.abs(o.y - y) < 0.01)) corners++;
    }
    expect(corners).toBe(3);
  });

  const within = (h: ReturnType<typeof house>, id: number, dx = 0) => {
    const o = orbAt(h.clock());
    return h.join(id, BALLROOM, o.x + dx, o.y);
  };

  test("everybody in it says a number, and then she does, and then somebody else does", () => {
    const h = house();
    const s = within(h, 4), o = within(h, 2, 1);
    h.join(9, BALLROOM, orbAt(h.clock()).x + ORB_R + 1, orbAt(h.clock()).y);
    h.ask(s, "orb", Orb.Count);
    h.ask(o, "orb", Orb.Count);
    expect(h.of("orb", Orb.Number).map((e) => [e.id, e.to, e.tx])).toEqual([[2, 1, 0], [4, 2, 0], [0, 3, 0], [0, 4, 1]]);
    expect(h.of("orb", Orb.Number).every((e, i, all) => !i || e.at! > all[i - 1]!.at!)).toBe(true);
  });

  test("a hand is something's, or a friend's if they were feeling about as well, and only in the dark", () => {
    const h = house();
    const s = within(h, 1), o = within(h, 2, 1), out = h.join(3, BALLROOM, orbAt(h.clock()).x + 5, 8);
    h.ask(out, "orb", Orb.Hold);
    expect(h.of("orb", Orb.Hold)).toHaveLength(0);
    h.ask(s, "orb", Orb.Hold);
    const [e] = h.of("orb", Orb.Hold);
    expect(e!.ty).toBe(0);
    expect(e!.to).toBeLessThan(HANDS);
    h.ask(o, "orb", Orb.Hold);
    expect(h.of("orb", Orb.Hold).slice(1).map((x) => [x.id, x.ty])).toEqual([[2, 1], [1, 2]]);
    expect(inOrb(out.x, out.y, h.clock())).toBe(false);
  });
});

describe("The waltz that gets faster", () => {
  const strike = (...ids: number[]) => {
    const h = house();
    const all = ids.map((id) => h.join(id, BALLROOM, CLOCK.x, CLOCK.y - 1));
    h.ask(all[0]!, "waltz", Waltz.Strike);
    h.run(0.4);
    for (const s of all) {
      Object.assign(s, { x: RING.x + 3, y: RING.y });
      h.ask(s, "waltz", Waltz.Join);
    }
    return { h, all };
  };

  test("beats and turns come faster and faster, and one can be told from the other", () => {
    for (let n = 1; n < 150; n++) {
      expect(beatOf(beatAt(n))).toBeCloseTo(n, 5);
      expect(beatAt(n + 1) - beatAt(n)).toBeLessThan(beatAt(n) - beatAt(n - 1));
    }
    expect(whirl(MAX_SEC) / whirl(0.01)).toBeGreaterThan(8);
    expect((turned(10.01) - turned(9.99)) / 0.02).toBeCloseTo(whirl(10), 2);
  });

  test("everybody has a place, with the guests spread out, and the ring stays on the floor", () => {
    const o = order([5, 9, 7]);
    expect(new Set(o).size).toBe(HOUSE + 3);
    expect(o.filter((id) => id >= 0)).toEqual([5, 9, 7]);
    for (let k = 0; k < HOUSE; k++) expect(o).toContain(housemate(k));
    for (let i = 0; i < o.length; i++) expect(o[i]! >= 0 && o[(i + 1) % o.length]! >= 0).toBe(false);
    const g = gridOf(BALLROOM);
    for (let i = 0; i < 100; i++) {
      const p = ringAt(i / 100, 1, 30);
      expect(g.isWalkable(Math.round(p.x), Math.round(p.y))).toBe(true);
    }
  });

  test("the whole house hears it strike, and nobody can have it strike twice at once", () => {
    const { h, all } = strike(1);
    const rooms = h.of("waltz", Waltz.Strike).map((e) => e.room);
    expect(rooms).toContain(CELLAR);
    expect(new Set(rooms).size).toBe(rooms.length);
    Object.assign(all[0]!, { x: CLOCK.x, y: CLOCK.y - 1 });
    h.ask(all[0]!, "waltz", Waltz.Strike);
    expect(h.of("waltz", Waltz.Strike)).toHaveLength(rooms.length);
  });

  test("let go early and one is out; let go late and everybody is", () => {
    const { h, all } = strike(1, 2, 3);
    h.run(GATHER_SEC + 2);
    h.ask(all[2]!, "waltz", Waltz.Leave);
    expect(h.of("waltz", Waltz.Leave).map((e) => e.id)).toEqual([3]);
    expect(h.m.bars(1, PANE)).toBe(true);
    h.run(HOT_SEC);
    h.ask(all[1]!, "waltz", Waltz.Leave);
    h.ask(all[0]!, "waltz", Waltz.Leave);
    expect(h.of("waltz", Waltz.Break).map((e) => e.id)).toEqual([2]);
    expect([h.m.bars(1, PANE), h.m.anywhere(1, PANE)]).toEqual([false, true]);
    expect([h.m.bars(3, PANE), h.m.anywhere(3, PANE)]).toEqual([true, false]);
    h.move(all[0]!, OVER, 20, 12);
    expect(h.m.anywhere(1, SHORE)).toBe(true);
    // The window is a way out for anybody, until somebody has seen to it
    h.run(OUT_SEC + 0.5);
    expect(h.m.bars(3, PANE)).toBe(false);
    expect(h.m.greet(BALLROOM).filter((e) => e.k === "waltz").map((e) => e.a)).toEqual([Waltz.Fresh, Waltz.Strike, Waltz.Join, Waltz.Join, Waltz.Break]);
    h.run(BROKEN_SEC);
    expect(h.m.bars(3, PANE)).toBe(true);
    expect(h.m.greet(BALLROOM).filter((e) => e.k === "waltz").map((e) => e.a)).toEqual([Waltz.Fresh]);
  });

  test("if nobody lets go, the cello does, and there can be another one afterwards", () => {
    const { h, all } = strike(1);
    h.run(GATHER_SEC + MAX_SEC + 0.5);
    expect(h.of("waltz", Waltz.Break).map((e) => e.id)).toEqual([0]);
    h.run(OUT_SEC + 14);
    Object.assign(all[0]!, { x: CLOCK.x, y: CLOCK.y - 1 });
    const before = h.of("waltz", Waltz.Strike).length;
    h.ask(all[0]!, "waltz", Waltz.Strike);
    expect(h.of("waltz", Waltz.Strike).length).toBeGreaterThan(before);
  });

  test("at midnight it strikes by itself, whoever is there", () => {
    const h = house();
    h.run(960);
    expect(h.of("waltz", Waltz.Strike).filter((e) => e.room === HALL)).toHaveLength(1);
    expect(h.of("waltz", Waltz.Break)).toHaveLength(1);
  });

  test("the window is on the way to the lake, and the lake on the way to the other side of it", () => {
    const way = getInteriorById(BALLROOM)!.portals!.find((p) => p.id === PANE)!;
    expect(way).toMatchObject({ to: OVER, shut: true });
    expect(way.tiles.every((t) => t.y === WINDOW.y && Math.abs(t.x - WINDOW.x) <= WINDOW.half)).toBe(true);
    expect(getInteriorById(OVER)!.portals).toMatchObject([{ id: SHORE, to: "outside", shut: true }]);
  });
});
