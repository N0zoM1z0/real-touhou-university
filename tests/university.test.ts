import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Bodies, CHANT_MS, CIRCLE, Swap, SWAP_SEC } from "../src/shared/bodies";
import { Borrow, BorrowingRace, BOX, RACE_SEC, SLIPS } from "../src/shared/borrow";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { Cheer, Cheers } from "../src/shared/cheer";
import type { CampusField, Resident } from "../src/shared/field";
import { clubsOpen, inGauntlet, LEAFLET_SEC, leaflets, STALLS } from "../src/shared/freshers";
import { TownGrid } from "../src/shared/grid";
import { TOSS_SEC, TOSSES } from "../src/shared/nether";
import { Dir } from "../src/shared/protocol";
import { compass, DEADLINE_SEC, ENGINE_ID, GroupProject, HAND_IN, headingOf, PIECES, Project, YARD } from "../src/shared/project";
import { TownRoomEngine } from "../src/shared/room";
import { atBoard, CALL_SEC, KEINE, Register, Roll, ROLL_FROM, rollAt, ROW_Y, SEATS, seatOf, seatX, truantsOn } from "../src/shared/rollcall";
import type { ToyEvent } from "../src/shared/toys";

const clockAt = (day: number, minute: number) => ((day * DAY_MINUTES + minute - START_MINUTE) / DAY_MINUTES) * CAMPUS_DAY_SEC;
const grid = new TownGrid(REAL_WORLD as never);

/** A campus with obliging residents, who are wherever they were asked to be a moment later. */
function campus(residents: Array<[string, number, number]>, players: Array<[number, number, number]>) {
  const said: ToyEvent[] = [];
  const looks = REAL_CONFIG.playableSkins.map((s) => s.id);
  const npcs: Array<Resident & { x: number; y: number }> = residents.map(([charId, x, y], i) => ({ id: 100 + i, charId, skinIdx: looks.indexOf(charId), x, y }));
  const people = players.map(([id, x, y]) => ({ id, x, y, skinIdx: 0 }));
  const errands = new Map<number, { x: number; y: number }>();
  const lifted = new Set<number>();
  const all = () => [...people, ...npcs];
  const field: CampusField = {
    players: () => people,
    free: () => npcs.filter((n) => !errands.has(n.id) && !lifted.has(n.id)),
    near: (x, y, r) => all().filter((b) => Math.hypot(b.x - x, b.y - y) <= r),
    find: (c) => npcs.find((n) => n.charId === c) ?? null,
    at: (id) => all().find((b) => b.id === id) ?? null,
    charOf: (id, skin) => looks[skin ?? all().find((b) => b.id === id)?.skinIdx ?? -1] ?? "",
    send: (id, x, y) => void errands.set(id, { x, y }),
    dismiss: (id) => void errands.delete(id),
    open: (x, y) => grid.isWalkable(x, y),
    place: (id, x, y) => void Object.assign(npcs.find((n) => n.id === id) ?? {}, { x, y }),
    lift: (id) => Boolean(lifted.add(id)),
    carry: (id, x, y) => void Object.assign(npcs.find((n) => n.id === id)!, { x, y }),
    drop: (id) => void lifted.delete(id),
    tell: (ev) => void said.push(ev),
  };
  const arrive = () => { for (const [id, e] of errands) Object.assign(npcs.find((n) => n.id === id)!, e); };
  return { field, said, npcs, people, errands, lifted, arrive, of: (a: number) => said.filter((e) => e.a === a) };
}

describe("Where it all happens", () => {
  test("is somewhere one can stand", () => {
    for (const p of [BOX, CIRCLE, YARD, HAND_IN, ...Array.from({ length: SEATS }, (_, i) => ({ x: seatX(i), y: ROW_Y }))]) expect([p, grid.isWalkable(p.x, p.y)]).toEqual([p, true]);
    for (let y = 5; y <= 14; y++) for (let x = -1; x <= 1; x++) expect(grid.isWalkable(x, y) && inGauntlet(x, y)).toBe(true);
    const ids = new Set(REAL_CONFIG.playableSkins.map((s) => s.id));
    for (const s of SLIPS) for (const c of s.who) expect(ids.has(c)).toBe(true);
  });
});

describe("The borrowing race", () => {
  test("a slip for somebody who is about, by the sleeve, and home", () => {
    const h = campus([["alice", 30, 0]], [[1, BOX.x, BOX.y]]);
    const race = new BorrowingRace(h.field, () => 0.5);
    const me = h.people[0]!;
    race.ask(me, { k: "borrow", x: 0, y: 0, a: Borrow.Slip }, 50, 1000);
    const slip = h.of(Borrow.Slip)[0]!;
    expect(SLIPS[slip.to!]!.who).toContain("alice");
    expect([slip.tx, slip.ty, slip.at]).toEqual([30, 0, 50 + RACE_SEC]);
    // Empty-handed
    race.ask(me, { k: "borrow", x: 0, y: 0, a: Borrow.Good }, 51, 3000);
    expect(h.of(Borrow.Bad)[0]!.to).toBe(0);
    // From over there
    race.ask(me, { k: "borrow", x: 0, y: 0, a: Borrow.Sleeve, to: 100 }, 52, 3100);
    expect(h.of(Borrow.Sleeve).at(-1)!.to).toBe(0);
    Object.assign(me, { x: 29, y: 0 });
    race.ask(me, { k: "borrow", x: 0, y: 0, a: Borrow.Sleeve, to: 100 }, 53, 4000);
    expect(h.of(Borrow.Sleeve).at(-1)!.to).toBe(100);
    Object.assign(me, BOX);
    race.tick(5000);
    h.arrive();
    race.ask(me, { k: "borrow", x: 0, y: 0, a: Borrow.Good }, 55, 6000);
    expect(h.of(Borrow.Good)[0]).toMatchObject({ id: 1, to: 100, tx: 1 });
    expect(h.of(Borrow.Over)).toHaveLength(1);
    expect(h.errands.size).toBe(0);
  });

  test("two runners never get the same slip while there is another, and time runs out", () => {
    const h = campus([["alice", 30, 0], ["akyuu", 28, 0]], [[1, BOX.x, BOX.y], [2, BOX.x, BOX.y]]);
    const race = new BorrowingRace(h.field, () => 0);
    for (const p of h.people) race.ask(p, { k: "borrow", x: 0, y: 0, a: Borrow.Slip }, 0, 1000);
    const [a, b] = h.of(Borrow.Slip);
    expect(a!.to).not.toBe(b!.to);
    Object.assign(h.people[1]!, { x: 28, y: 1 });
    race.ask(h.people[1]!, { k: "borrow", x: 0, y: 0, a: Borrow.Sleeve, to: 101 }, 0, 2000);
    race.tick(1000 + RACE_SEC * 1000);
    expect(h.of(Borrow.Over)[0]!.tx).toBe(0);
    expect(h.errands.size).toBe(0);
  });
});

describe("Answering for the absent", () => {
  test("every cushion is called once, and there is always time to write", () => {
    for (let day = 0; day < 40; day++) {
      expect(new Set(Array.from({ length: SEATS }, (_, c) => seatOf(day, c))).size).toBe(SEATS);
      expect(new Set(truantsOn(day)).size).toBe(SEATS);
      for (let c = 0; c < SEATS; c++) {
        let sec = 0;
        for (let t = 0; t < CALL_SEC; t += 0.05) if (atBoard(day, c, t)) sec += 0.05;
        expect(sec).toBeGreaterThan(1.5);
        expect(atBoard(day, c, 0.5) || atBoard(day, c, CALL_SEC - 0.2)).toBe(false);
      }
    }
    expect(rollAt(clockAt(1, ROLL_FROM - 1))).toBeNull();
    expect(rollAt(clockAt(1, ROLL_FROM + 1))).toMatchObject({ day: 1, call: 0 });
  });

  test("the right cushion behind her back; the wrong moment for everybody", () => {
    const h = campus([], [[1, 0, ROW_Y]]);
    const reg = new Register(h.field);
    const me = h.people[0]!;
    const at = (call: number, writing: boolean) => {
      for (let t = 0.1; t < CALL_SEC; t += 0.05) if (atBoard(1, call, t) === writing && atBoard(1, call, t - 0.45) === writing) return clockAt(1, ROLL_FROM) + call * CALL_SEC + t;
      throw new Error("never");
    };
    // Not on a cushion of theirs
    me.x = seatX(seatOf(1, 1));
    reg.here(me, at(0, true), 1000);
    expect(h.said).toHaveLength(0);
    me.x = seatX(seatOf(1, 0));
    reg.here(me, at(0, true), 3000);
    expect(h.of(Roll.Here)[0]).toMatchObject({ id: 1, to: seatOf(1, 0), tx: 1 });
    // Once is enough
    reg.here(me, at(0, true), 5000);
    expect(h.of(Roll.Here)).toHaveLength(1);
    reg.here(me, at(1, false), 9000);
    expect(h.of(Roll.Caught)).toHaveLength(1);
    reg.tick(clockAt(1, ROLL_FROM) + CALL_SEC * SEATS + 1);
    reg.tick(clockAt(1, ROLL_FROM) + CALL_SEC * SEATS + 2);
    expect(h.of(Roll.Tally)).toHaveLength(1);
    expect(h.of(Roll.Tally)[0]).toMatchObject({ tx: 1, x: KEINE.x });
  });
});

describe("Three cheers", () => {
  test("everybody comes, three times up, and then they may go", () => {
    const h = campus([["alice", 9, 0], ["youmu", 0, 12], ["ran", 60, 0]], [[1, 0, 0], [2, 1, 0], [3, 9, 9]]);
    const c = new Cheers(h.field);
    c.ask(h.people[0]!, Cheer.Gather, 1000);
    expect(h.errands.size).toBe(2);
    c.tick(2000);
    expect(h.of(Cheer.Toss)).toHaveLength(0);
    h.arrive();
    c.tick(4000);
    // Two residents and whoever was standing there
    expect(h.of(Cheer.Toss)[0]!.to).toBe(3);
    c.tick(4000 + TOSSES * TOSS_SEC * 1000 + 10);
    expect(h.of(Cheer.Down)).toHaveLength(1);
    expect(h.errands.size).toBe(0);
    // Not again straight away
    c.ask(h.people[0]!, Cheer.Gather, 12_000);
    expect(h.of(Cheer.Gather)).toHaveLength(1);
  });

  test("nobody about, and it happens all the same; and one may always change one's mind", () => {
    const h = campus([], [[1, 0, 0]]);
    const c = new Cheers(h.field);
    c.ask(h.people[0]!, Cheer.Gather, 1000);
    c.tick(1000 + 8100);
    expect(h.of(Cheer.Toss)[0]!.to).toBe(0);
    const g = campus([["alice", 9, 0]], [[1, 0, 0]]);
    const d = new Cheers(g.field);
    d.ask(g.people[0]!, Cheer.Gather, 1000);
    d.ask(g.people[0]!, Cheer.Down, 1500);
    expect(g.errands.size).toBe(0);
  });
});

describe("The group project", () => {
  test("a direction and back", () => {
    for (let d = 1; d <= 8; d++) expect(headingOf(compass(d).x, compass(d).y)).toBe(d);
    expect(headingOf(0, 0)).toBe(0);
  });

  /** Somebody who holds the lever the right way, near enough. */
  const run = (help: number) => {
    const h = campus([["alice", 22, 11], ["ran", 18, 11], ["youmu", 20, 9]], [[1, YARD.x, YARD.y]]);
    const p = new GroupProject(h.field);
    const me = h.people[0]!;
    let now = 1000;
    p.ask(me, { k: "project", x: 0, y: 0, a: Project.Seat }, now);
    h.arrive();
    const way = [{ x: 16, y: 10 }, { x: 0, y: 10 }, { x: 0, y: 16 }, HAND_IN];
    // It knows the corners, and nothing about lamp posts
    let leg = 0;
    for (; now < 1000 + (DEADLINE_SEC + 8) * 1000 && p.running; now += 50) {
      p.tick(0.05, now);
      Object.assign(me, { x: p.x, y: p.y });
      while (leg < 3 && Math.hypot(way[leg]!.x - p.x, way[leg]!.y - p.y) < 1.2) leg++;
      if (help) p.ask(me, { k: "project", x: 0, y: 0, a: Project.Opinion, to: headingOf(way[leg]!.x - p.x, way[leg]!.y - p.y) }, now);
    }
    return { h, p, sec: (now - 1000) / 1000 };
  };

  test("with a hand on the lever it gets there, mostly whole", () => {
    const { h, sec } = run(1);
    expect(h.of(Project.Done)).toHaveLength(1);
    expect(h.of(Project.Done)[0]!.to!).toBeGreaterThan(1);
    expect(sec).toBeGreaterThan(12);
    expect(h.lifted.size).toBe(0);
    expect(h.of(Project.Seat).filter((e) => e.id >= 100).length).toBeGreaterThanOrEqual(3);
  });

  test("never through a wall, and never without a person on it", () => {
    const { h } = run(0);
    for (const e of h.of(Project.Pose)) expect(grid.isWalkable(Math.round(e.x), Math.round(e.y))).toBe(true);
    const g = campus([], [[1, YARD.x, YARD.y]]);
    const p = new GroupProject(g.field);
    p.ask(g.people[0]!, { k: "project", x: 0, y: 0, a: Project.Seat }, 1000);
    p.tick(0.05, 1100);
    p.left(1);
    p.tick(0.05, 1200);
    expect(g.of(Project.Off)).toHaveLength(1);
    expect(p.running).toBe(false);
    expect(p.pieces).toBe(PIECES);
  });
});

describe("Practical magic", () => {
  test("once round, in each other's shoes, and back again", () => {
    const h = campus([], [[1, CIRCLE.x, CIRCLE.y], [2, CIRCLE.x + 1, CIRCLE.y], [3, CIRCLE.x, CIRCLE.y + 1], [4, 0, 0]]);
    h.people.forEach((p, i) => (p.skinIdx = i + 5));
    const b = new Bodies(h.field, () => 0.4);
    b.ask(h.people[0]!, { k: "swap", x: 0, y: 0, a: Swap.Chant }, 1000);
    b.tick(1000 + CHANT_MS);
    const bang = h.of(Swap.Bang);
    expect(bang.map((e) => e.id).sort()).toEqual([1, 2, 3]);
    expect(bang.map((e) => e.to!).sort()).toEqual([1, 2, 3]);
    for (const e of bang) expect([e.to !== e.id, e.skin]).toEqual([true, e.to! + 4]);
    b.ask(h.people[0]!, { k: "swap", x: 0, y: 0, a: Swap.Own }, 9000);
    expect(b.worn.has(1)).toBe(false);
    b.tick(1000 + CHANT_MS + SWAP_SEC * 1000 + 1);
    expect(b.worn.size).toBe(0);
    expect(h.of(Swap.Own)).toHaveLength(3);
  });

  test("alone there is always Marisa, and without her there is only a noise", () => {
    const h = campus([["marisa", -31, 18]], [[1, CIRCLE.x, CIRCLE.y]]);
    h.field.free = () => [];
    const b = new Bodies(h.field);
    b.ask(h.people[0]!, { k: "swap", x: 0, y: 0, a: Swap.Chant }, 1000);
    b.tick(1000 + CHANT_MS);
    expect(h.of(Swap.Bang).map((e) => [e.id, e.ty]).sort()).toEqual([[1, 0], [100, 0]]);
    const g = campus([], [[1, CIRCLE.x, CIRCLE.y]]);
    const c = new Bodies(g.field);
    c.ask(g.people[0]!, { k: "swap", x: 0, y: 0, a: Swap.Chant }, 1000);
    c.tick(1000 + CHANT_MS);
    expect(g.of(Swap.Fizzle)).toHaveLength(1);
  });
});

describe("Freshers", () => {
  test("in the afternoon, from both sides, and it is possible to get through", () => {
    expect([14 * 60, 15 * 60, 17 * 60 + 50, 18 * 60].map((m) => clubsOpen(clockAt(0, m)))).toEqual([false, true, true, false]);
    const t0 = clockAt(0, 16 * 60);
    expect(leaflets(t0).some((p) => p.x < 0) && leaflets(t0).some((p) => p.x > 0)).toBe(true);
    expect(new Set(leaflets(t0).map((p) => p.id)).size).toBe(leaflets(t0).length);
    // The same leaflet, a moment later, a little further on
    const p = leaflets(t0).find((q) => q.u < 0.5)!;
    const q = leaflets(t0 + 0.1).find((r) => r.id === p.id)!;
    expect(q.u - p.u).toBeCloseTo(0.1 / LEAFLET_SEC, 5);
    expect(Math.sign(q.x - p.x)).toBe(STALLS[p.club]!.side);
    // Walking straight down the middle is another matter
    let stuck = 0;
    for (let run = 0; run < 20; run++) {
      const hit = new Set<number>();
      for (let t = 0; t < 2.4; t += 0.03) for (const l of leaflets(t0 + run * 3.1 + t)) if (Math.abs(l.x) < 0.55 && Math.abs(l.y - (14.4 - t * 4)) < 0.55) hit.add(l.id);
      stuck += hit.size;
    }
    expect(stuck / 20).toBeGreaterThan(1);
    expect(stuck / 20).toBeLessThan(9);
  });
});

describe("In the engine", () => {
  const open = (minute: number) => {
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    now += clockAt(0, minute) * 1000;
    const join = () => {
      const heard: ToyEvent[] = [];
      const sock = { sendText: (t: string) => { for (const m of [JSON.parse(t)].flat()) if (m.t === "play") heard.push(m); }, sendBinary: () => false, close() {} } as never;
      const s = room.onOpen(sock)!;
      const put = (x: number, y: number) => {
        s.x = s.cellX = x;
        s.y = s.cellY = y;
        room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
        (room as unknown as { hashUpdate(id: number, room: number, x: number, y: number): void }).hashUpdate(s.id, s.roomIdx, x, y);
      };
      return { heard, s, put, say: (m: object) => room.onMessage(sock, JSON.stringify({ t: "play", x: 0, y: 0, ...m })) };
    };
    const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) { now += 66; room.tick(0.066); } };
    return { room, join, pass };
  };

  test("a swap is heard by everybody, and by whoever comes in late", () => {
    const { join, pass } = open(12 * 60);
    const a = join(), b = join();
    pass(1);
    a.put(CIRCLE.x, CIRCLE.y);
    b.put(CIRCLE.x + 1, CIRCLE.y);
    a.say({ k: "swap", a: Swap.Chant });
    pass(11);
    const bangs = (p: { heard: ToyEvent[] }) => p.heard.filter((e) => e.k === "swap" && e.a === Swap.Bang);
    expect(bangs(a).length).toBeGreaterThanOrEqual(2);
    expect(bangs(b)).toHaveLength(bangs(a).length);
    const c = join();
    expect(bangs(c).length).toBe(bangs(a).length);
  });

  test("the engine carries residents, and puts them down when nobody is left to blame", () => {
    const { room, join, pass } = open(12 * 60);
    const a = join();
    pass(1);
    a.put(YARD.x, YARD.y);
    a.say({ k: "project", a: Project.Seat });
    a.say({ k: "hitch", a: 1, to: ENGINE_ID });
    expect(a.s.hitch).toBe(ENGINE_ID);
    // Until it is about to leave: nobody here is walking along with it
    for (let i = 0; i < 90 && !a.heard.some((e) => e.k === "project" && e.a === Project.Pose && e.at); i++) pass(0.06);
    const seats = new Set(a.heard.filter((e) => e.k === "project" && e.a === Project.Seat).map((e) => e.id));
    expect(seats.has(a.s.id)).toBe(true);
    const aboard = [...room.npcSystem.carried.keys()];
    expect(seats.size).toBe(1 + aboard.length);
    a.say({ k: "hitch", a: 0 });
    pass(0.4);
    expect(a.heard.some((e) => e.k === "project" && e.a === Project.Off)).toBe(true);
    expect(room.npcSystem.carried.size).toBe(0);
    expect(room.npcSystem.errands.size).toBe(0);
  });

  test("cheers, a slip and an answer, all by asking", () => {
    const { room, join, pass } = open(ROLL_FROM + 1);
    const a = join();
    pass(1);
    a.put(BOX.x, BOX.y);
    a.say({ k: "borrow", a: Borrow.Slip });
    a.say({ k: "cheer", a: Cheer.Gather });
    pass(9);
    expect(a.heard.some((e) => e.k === "borrow" && e.a === Borrow.Slip && e.id === a.s.id)).toBe(true);
    expect(a.heard.some((e) => e.k === "cheer" && e.a === Cheer.Toss)).toBe(true);
    pass(6);
    expect(room.npcSystem.errands.size).toBe(0);
    a.put(seatX(0), ROW_Y);
    for (let i = 0; i < 6; i++) { a.say({ k: "roll" }); pass(1.4); }
    expect(a.heard.some((e) => e.k === "roll")).toBe(true);
  });
});
