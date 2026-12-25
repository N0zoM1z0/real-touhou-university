import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import REAL_CONFIG from "../public/content/config.json";
import WORLD from "../public/content/world/entities.json";
import { BANKS, FERRY_REACH } from "../src/shared/ferry";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { awaySec, Guard, lastOf, NOSE, POP_MS, REACH, Sled, Sledge, unpack } from "../src/shared/sled";
import { gone, HEAP, HOME, homeOf, HOMES, onRoad, rideSec, seatAt, SEATS, SIGN, SLED, SNOW, Way, wayTo } from "../src/shared/sled_way";
import { DISGUISES, DISGUISE_BASE } from "../src/shared/toys";
import { campus, clockAt, grid, open } from "./campus";

const looks = REAL_CONFIG.playableSkins.map((s) => s.id);
const free = (x: number, y: number) => grid.isWalkable(x, y) || grid.isWater(x, y);
const CROWD: Array<[string, number, number]> = [["reimu", -24, -15], ["remilia", -20, -9], ["nitori", -19, -9], ["mokou", -18, -9], ["yuyuko", -17, -9], ["alice", -16, -9], ["youmu", -15, -9], ["sanae", -14, -9], ["mystia", -7, -13], ["cirno", -18, 5]];

/** One visitor with the look of `me`, and a second one with that of `you`. */
function set({ me = "marisa", you = "aya", residents = CROWD }: { me?: string; you?: string; residents?: typeof CROWD } = {}) {
  const c = campus(residents, [[1, -20, -5], [2, -19, -5]]);
  c.people[0]!.skinIdx = looks.indexOf(me);
  c.people[1]!.skinIdx = looks.indexOf(you);
  const q = new Sledge({ ...c.field, fetch: (who) => c.field.find(who) });
  let now = 90_000, clock = 500;
  const row = () => { const l = c.of(Sled.State).at(-1)?.list; return unpack(l ?? [1, 1, 0, 0, 0, 0]); };
  const pass = (sec: number) => {
    for (let t = 0; t < sec; t += 0.066) {
      c.arrive();
      // Whoever is aboard is carried by their own browser
      const all = c.of(Sled.Go).at(-1), r = row();
      for (const p of c.people) {
        const u = r.units.find((n) => n.id === p.id);
        if (!u) continue;
        const go = all && clock - all.at! < awaySec(all.to!, 20) ? all : null;
        const at = go && !c.of(Sled.Land).some((e) => c.said.indexOf(e) > c.said.indexOf(go)) ? new Way(go.list!) : null;
        if (at) Object.assign(p, at.at(seatAt(u.place) + gone(clock - go!.at!, at.long - seatAt(lastOf(r.chapter)) - 0.4)));
        else if (!go) Object.assign(p, { x: SLED.x + seatAt(u.place), y: SLED.y });
      }
      q.tick((clock += 0.066), (now += 66));
    }
  };
  const ask = (id: number, a: Sled, to?: number) => { q.ask(c.people.find((p) => p.id === id)!, { k: "sled", x: 0, y: 0, a, to }, (now += 200)); };
  const snow = (seats: number) => { for (let n = 0; n < seats;) { ask(2, Sled.Snow); if (row().next === n) throw new Error(`stuck at ${n}`); n = row().next; } };
  const who = (char: string) => c.npcs.find((n) => n.charId === char)!.id;
  const stand = (id: number) => void Object.assign(c.people.find((p) => p.id === id)!, { x: -20, y: -5 });
  /** Until it stands there again, and everybody has been let go of. */
  const back = () => { pass(32); stand(1); stand(2); };
  /** Nine on a sled for eight, once. */
  const wrong = () => { snow(8); ask(1, Sled.Sit); pass(8); back(); pass(6); };
  return { ...c, q, row, pass, ask, snow, who, stand, back, wrong };
}

describe("where it stands", () => {
  test("one can stand all along it, clear of the road, of doors and of every other toy", () => {
    for (let x = Math.floor(SLED.x); x <= Math.ceil(NOSE.x + 1); x++) {
      expect(grid.isWalkable(x, -5)).toBe(true);
      expect(onRoad(x, -5)).toBe(false);
    }
    // It lies on the water, so it is in nobody's way
    for (let s = 1.5; s < seatAt(SEATS + 1); s += 0.3) expect(grid.isWalkable(Math.round(SLED.x + s), -4)).toBe(false);
    for (const p of [SNOW, SIGN]) expect(INTERIOR_DOORS.every((d) => Math.hypot(d.returnDoor.x - p.x, d.returnDoor.y - p.y) > 5)).toBe(true);
    expect(BANKS[0].sx - NOSE.x).toBeGreaterThan(FERRY_REACH);
  });
});

describe("the way there", () => {
  test("everybody one can be belongs somewhere, and so does everything one can be mistaken for", () => {
    for (const id of looks) if (id !== "koishi") expect([id, HOMES[homeOf(id, 1)]!.who]).toEqual([id, id]);
    for (const d of DISGUISES) expect([d.id, HOMES[homeOf(d.id, 1)]!.who]).toEqual([d.id, d.id === "jizo" ? "home" : d.id]);
    for (let i = 0; i < 40; i++) expect(homeOf("koishi", i)).toBeGreaterThan(HEAP);
  });

  for (const [i, h] of HOMES.entries()) test(`to ${h.who}`, () => {
    const list = wayTo(i, free), way = new Way(list), a = way.at(0), z = way.at(way.long);
    expect(Math.hypot(a.x - SLED.x, a.y - SLED.y)).toBeLessThan(0.3);
    if (i === HEAP) return;
    expect(Math.hypot(z.x - h.x, z.y - h.y)).toBeLessThan(0.6);
    // It gets going from where it lies, all of it
    for (let s = 0; s < seatAt(SEATS); s += 0.4) expect(Math.abs(way.at(s).y - SLED.y)).toBeLessThan(0.55);
    // And past the ferry, which has right of way
    for (let s = 0; s < 14; s += 0.2) expect(Math.hypot(way.at(s).x - BANKS[0].x, (way.at(s).y - BANKS[0].y) / 2)).toBeGreaterThan(0.75);
    let onto = 0, longest = 0, solid = 0;
    for (let s = 0; s < way.long; s += 0.1) {
      const p = way.at(s);
      onto = onRoad(p.x, p.y) ? onto + 0.1 : 0;
      longest = Math.max(longest, onto);
      if (!free(Math.round(p.x), Math.round(p.y))) solid += 0.1;
    }
    expect(longest).toBeLessThan(6);
    expect(solid).toBeLessThan(4);
    const sec = rideSec(way.long - seatAt(SEATS));
    expect(sec).toBeGreaterThan(5);
    expect(sec).toBeLessThan(9);
    // Faster than this and the server stops believing it
    for (let t = 0; t < sec; t += 0.1) expect((gone(t + 0.1, way.long) - gone(t, way.long)) / 0.1).toBeLessThan(15);
    // Room for nine to come down, off the road
    let room = 0;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = Math.round(h.x) + dx, y = Math.round(h.y) + dy;
      if (Math.hypot(dx, dy) <= 4 && grid.isWalkable(x, y) && !onRoad(x, y)) room++;
    }
    if (i !== HOME && h.top?.kind !== "floe" && h.who !== "ran") expect(room).toBeGreaterThan(9);
    if (h.top?.kind === "roof") expect((WORLD as Array<{ kind: string; x: number; y: number }>).some((e) => e.kind === "building" && e.x === h.top!.x && e.y === h.top!.y)).toBe(true);
    if (h.top && h.top.kind !== "roof") expect(grid.isWater(h.top.x, h.top.y)).toBe(true);
  });
});

describe("eight seats", () => {
  test("nobody hears about it until somebody sits down", () => {
    const c = set();
    c.pass(3);
    expect(c.q.greet()).toEqual([]);
    expect(c.said).toEqual([]);
  });

  test("each one sits beside the last, and when one gets off the others move up", () => {
    const c = set();
    c.ask(1, Sled.Sit);
    // Not from in there
    c.ask(1, Sled.Snow);
    c.ask(2, Sled.Snow);
    c.ask(2, Sled.Snow);
    c.ask(2, Sled.Sit);
    expect(c.row().units.map((u) => [u.id > 0 ? u.id : 0, u.place, u.size])).toEqual([[1, 0, 1], [0, 1, 1], [0, 2, 2], [2, 4, 1]]);
    c.ask(1, Sled.Off);
    expect(c.row().units.map((u) => u.place)).toEqual([0, 1, 3]);
    expect(c.row().next).toBe(4);
  });

  test("with eight or fewer it goes round the lake and back to where it started", () => {
    const c = set();
    c.ask(1, Sled.Sit);
    c.snow(8);
    expect(c.row().jizo).toBe(true);
    c.ask(1, Sled.Leave);
    c.pass(1);
    const go = c.of(Sled.Go)[0]!;
    expect([go.to, go.id]).toEqual([HOME, 0]);
    c.pass(10);
    const l = c.of(Sled.Land)[0]!.list!;
    expect(l[0]).toBe(1);
    expect(grid.isWalkable(l[1]!, l[2]!)).toBe(true);
    expect(Math.hypot(l[1]! + 18, l[2]! + 4)).toBeLessThan(4);
  });

  test("leaves by itself some time after the last one sat down, and not without somebody who is on the way", () => {
    const c = set({ residents: [] });
    c.ask(1, Sled.Sit);
    c.pass(11);
    expect(c.of(Sled.Go).length).toBe(0);
    c.pass(3);
    expect(c.of(Sled.Go).length).toBe(1);
  });

  test("off we go means now, whoever is still running", () => {
    const c = set();
    c.ask(1, Sled.Sit);
    c.ask(2, Sled.Call, c.who("mokou"));
    expect(c.errands.size).toBe(1);
    c.ask(1, Sled.Leave);
    expect(c.errands.size).toBe(0);
    c.pass(0.8);
    expect(c.of(Sled.Go).length).toBe(1);
    expect(c.lifted.size).toBe(0);
  });

  test("somebody who sits there alone gets company, and not from Cirno", () => {
    const c = set();
    c.ask(1, Sled.Sit);
    c.pass(12);
    const all = c.row().units.filter((u) => u.id >= 100).map((u) => c.npcs.find((n) => n.id === u.id)!.charId);
    expect(all.length).toBe(2);
    expect(all).not.toContain("cirno");
    expect([...c.lifted].length).toBe(2);
  });
});

describe("one more than it holds", () => {
  test("the ninth pushes the jizo out, and it goes where the ninth belongs", () => {
    for (const me of ["marisa", "cirno", "wriggle"]) {
      const c = set({ me });
      c.snow(8);
      expect(c.row().jizo).toBe(true);
      c.ask(1, Sled.Sit);
      expect(c.row().jizo).toBe(false);
      expect(c.row().units.at(-1)).toMatchObject({ id: 1, place: SEATS });
      // Nobody is hurried through the best part
      c.ask(1, Sled.Leave);
      c.pass(POP_MS / 1000 - 0.6);
      expect(c.of(Sled.Go).length).toBe(0);
      c.pass(1);
      expect(HOMES[c.of(Sled.Go)[0]!.to!]!.who).toBe(me);
      c.pass(12);
      expect(c.of(Sled.Land).length).toBe(1);
    }
  });

  test("it is about who sits there, not about who asked", () => {
    const c = set();
    c.snow(7);
    c.ask(1, Sled.Call, c.who("reimu"));
    c.pass(2);
    // There is one seat left, and she can see that somebody is still standing
    expect(c.row().units.length).toBeLessThan(8);
    expect(c.row().units.some((u) => u.id === c.who("reimu"))).toBe(false);
    c.ask(1, Sled.Sit);
    c.pass(1);
    expect(c.row().units.at(-1)).toMatchObject({ id: c.who("reimu"), place: SEATS });
    c.pass(6);
    expect(HOMES[c.of(Sled.Go)[0]!.to!]!.who).toBe("reimu");
  });

  test("nine is enough; and if the ninth thinks better of it, he comes back", () => {
    const c = set();
    c.snow(8);
    c.ask(1, Sled.Sit);
    c.ask(2, Sled.Sit);
    expect(c.row().units.some((u) => u.id === 2)).toBe(false);
    c.ask(1, Sled.Off);
    expect(c.row().jizo).toBe(true);
    c.pass(8);
    expect(c.of(Sled.Go).length).toBe(0);
  });

  test("a snowman belongs in the heap", () => {
    const c = set();
    c.ask(1, Sled.Sit);
    c.snow(9);
    c.pass(6);
    expect(c.of(Sled.Go)[0]!.to).toBe(HEAP);
    c.pass(2);
    expect(c.of(Sled.Land)[0]!.list!.length).toBe(3);
  });

  test("a jizo is a jizo, whoever it is", () => {
    const c = set();
    c.people[0]!.skinIdx = DISGUISE_BASE + DISGUISES.findIndex((d) => d.id === "jizo");
    c.snow(8);
    c.ask(1, Sled.Sit);
    c.pass(6);
    expect(c.of(Sled.Go)[0]!.to).toBe(HOME);
  });
});

describe("nobody is left anywhere", () => {
  test("up on a roof one can climb down, and is fetched down in the end", () => {
    const c = set({ me: "reimu" });
    c.snow(7);
    c.ask(1, Sled.Call, c.who("remilia"));
    c.ask(2, Sled.Sit);
    c.pass(20);
    expect(HOMES[c.of(Sled.Go)[0]!.to!]!.who).toBe("remilia");
    c.pass(3);
    expect(c.of(Sled.Down).some((e) => e.id === 2)).toBe(false);
    c.ask(2, Sled.Down);
    expect(c.of(Sled.Down).filter((e) => e.id === 2).length).toBe(1);
    c.pass(20);
    expect(c.of(Sled.Down).some((e) => e.id === c.who("remilia"))).toBe(true);
    expect(c.lifted.size).toBe(1 - (c.row().chapter === 2 ? 0 : 1));
  });

  test("residents who were borrowed get off again if nobody comes, and when the last visitor has left", () => {
    const c = set();
    c.ask(1, Sled.Call, c.who("alice"));
    c.pass(2);
    expect(c.lifted.size).toBe(1);
    c.pass(45);
    expect(c.lifted.size).toBe(0);
    expect(c.q.greet()).toEqual([]);
    c.ask(1, Sled.Call, c.who("nitori"));
    c.pass(2);
    c.ask(1, Sled.Sit);
    c.q.left(1);
    expect(c.row().units.some((u) => u.id === 1)).toBe(false);
    c.q.emptied();
    expect([c.lifted.size, c.errands.size]).toEqual([0, 0]);
    expect(c.q.greet()).toEqual([]);
  });

  test("leaving in the middle of a ride", () => {
    const c = set();
    c.snow(8);
    c.ask(1, Sled.Sit);
    c.pass(7);
    c.q.hold.left(1);
    c.people.splice(0, 1);
    c.q.left(1);
    c.pass(30);
    expect(c.of(Sled.Land)[0]!.list).toEqual([]);
    c.q.emptied();
    expect(c.lifted.size).toBe(0);
  });
});

describe("the second time", () => {
  test("somebody sits in front of the jizo, and screams if she is squashed", () => {
    const c = set();
    c.wrong();
    expect(c.row()).toMatchObject({ chapter: 2, guard: Guard.Sits });
    c.snow(8);
    c.ask(1, Sled.Sit);
    expect(c.row().jizo).toBe(true);
    c.ask(1, Sled.Leave);
    c.pass(1);
    expect(c.of(Sled.Scream).length).toBe(1);
    expect(c.of(Sled.Go).length).toBe(1);
    // And with somebody on top of that it is no better
    c.pass(7);
    c.stand(1);
    c.snow(9);
    c.ask(1, Sled.Sit);
    expect(c.row().jizo).toBe(false);
    c.pass(8);
    expect(c.of(Sled.Scream).length).toBe(2);
    expect(c.of(Sled.Go).length).toBe(1);
  });

  test("eight are as welcome as ever", () => {
    const c = set();
    c.wrong();
    c.ask(1, Sled.Sit);
    c.snow(8);
    c.ask(1, Sled.Leave);
    c.pass(1);
    expect(c.of(Sled.Go).at(-1)!.to).toBe(HOME);
  });

  test("she is back in her seat before the last one sits down", () => {
    const c = set();
    c.wrong();
    c.snow(8);
    c.ask(1, Sled.Order);
    expect(c.row().guard).toBe(Guard.Away);
    c.pass(4);
    expect(c.row().units.at(-1)).toMatchObject({ id: c.who("mystia"), place: SEATS });
    c.ask(1, Sled.Sit);
    expect(c.row().jizo).toBe(false);
    c.pass(6);
    expect(c.of(Sled.Scream).length).toBe(0);
    expect(HOMES[c.of(Sled.Go).at(-1)!.to!]!.who).toBe("marisa");
  });

  test("but it has to be her seat", () => {
    const c = set();
    c.wrong();
    c.snow(3);
    c.ask(1, Sled.Order);
    c.pass(4);
    expect(c.row().units.at(-1)).toMatchObject({ id: c.who("mystia"), place: 3 });
    c.ask(1, Sled.Sit);
    c.ask(1, Sled.Leave);
    c.pass(1);
    expect(c.of(Sled.Scream).length).toBe(1);
  });

  test("it does not go while she is with a customer", () => {
    const c = set();
    c.wrong();
    c.ask(1, Sled.Sit);
    c.ask(2, Sled.Order);
    c.ask(1, Sled.Leave);
    c.pass(1.5);
    expect(c.of(Sled.Go).length + c.of(Sled.Scream).length).toBe(1);
  });

  test("somebody who looks just like her will do", () => {
    const c = set({ me: "mystia", you: "aya" });
    c.wrong();
    c.snow(8);
    c.ask(1, Sled.Sit);
    expect(c.row().guard).toBe(Guard.None);
    c.ask(2, Sled.Sit);
    c.pass(6);
    expect(HOMES[c.of(Sled.Go).at(-1)!.to!]!.who).toBe("aya");
  });

  test("and there is the other end, for somebody in a hurry", () => {
    const c = set();
    c.wrong();
    Object.assign(c.people[0]!, { x: NOSE.x + 1, y: -5 });
    c.ask(1, Sled.Ram);
    expect(c.row().jizo).toBe(true);
    c.riding.add(1);
    c.ask(1, Sled.Ram);
    expect(c.row().jizo).toBe(false);
    c.riding.clear();
    c.pass(8);
    expect(c.of(Sled.Scream).length).toBe(0);
    expect(HOMES[c.of(Sled.Go).at(-1)!.to!]!.who).toBe("marisa");
  });

  test("the first time he sits too firmly for that", () => {
    const c = set();
    Object.assign(c.people[0]!, { x: NOSE.x + 1, y: -5 });
    c.riding.add(1);
    c.ask(1, Sled.Ram);
    expect(c.said).toEqual([]);
  });

  test("some minutes later it is all as it was, and she is at home", () => {
    const c = set();
    c.wrong();
    c.pass(8 * 60);
    expect(c.row()).toMatchObject({ chapter: 1, guard: Guard.None });
    expect(c.lifted.size).toBe(0);
    expect(c.q.greet()).toEqual([]);
  });
});

describe("on the real campus", () => {
  test("somebody sits down, somebody is called, and all of them get home", () => {
    const o = open(13 * 60), a = o.join();
    a.put(-20, -5);
    o.pass(0.5);
    const heard = (k: Sled) => a.heard.filter((e) => e.k === "sled" && e.a === k);
    a.say({ k: "sled", a: Sled.Guests });
    o.pass(0.5);
    const list = heard(Sled.Guests)[0]!.list!;
    expect(list.length).toBeGreaterThan(8);
    a.say({ k: "sled", a: Sled.Call, to: list[0] });
    o.pass(18);
    const r = unpack(heard(Sled.State).at(-1)!.list!);
    expect(r.units.map((u) => u.id)).toEqual([list[0]!]);
    o.pass(60);
    const { sled } = (o.room as unknown as { games: { sled: Sledge } }).games;
    expect(sled.greet()).toEqual([]);
    const npcs = (o.room as unknown as { npcSystem: { carried: Map<number, number>; errands: Map<number, unknown> } }).npcSystem;
    expect(npcs.carried.has(list[0]!)).toBe(false);
  });
});

test("the paper has words for it", () => {
  for (const d of ["sled", "safe"] as const) expect(DEEDS).toContain(d);
  expect(REACH).toBeLessThan(3);
  expect(clockAt(0, 0)).toBeLessThan(0);
});
