import { describe, expect, test } from "bun:test";
import { readVow, spell, writeVow } from "../src/client/daruma";
import { kept } from "../src/client/diary";
import { AFTER, sashOf, SEEN, SIGH, SWEARS, vowOf, WAYS, WITNESS } from "../src/client/daruma_lines";
import { DEEDS } from "../src/client/mischief_text";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { PHYSICAL_CABLE_TOWERS } from "../src/shared/cable_schedule";
import { BOOKS, GIANT, KEEPS_MS, LAKE_WAY, NOTHING, Resolutions, SIZES, STAND, Vow, WAY_LEN, wayAt } from "../src/shared/daruma";
import { CAPE } from "../src/shared/heads";
import { LOOSE_MAT } from "../src/shared/mats";
import { Season } from "../src/shared/season";
import { TOY_KINDS } from "../src/shared/toys";
import { campus, grid, open } from "./campus";

function set(residents: Array<[string, number, number]> = [], players: Array<[number, number, number]> = [[1, STAND.x, STAND.y - 1], [2, STAND.x + 2, STAND.y - 1]]) {
  const c = campus(residents, players), season = { on: true }, d = new Resolutions(c.field, () => season.on);
  let now = 50_000;
  const pass = (sec: number, step?: () => void) => { for (let t = 0; t < sec; t += 0.1) { d.tick((now += 100)); step?.(); } };
  const ask = (id: number, a: Vow, to?: number, tx?: number, ty?: number) => d.ask(c.people.find((p) => p.id === id)!, { k: "daruma", x: 0, y: 0, a, to, tx, ty }, now);
  return { ...c, d, season, pass, ask };
}

describe("a promise", () => {
  test("is kept by whoever made it, and grows every time it is not", () => {
    const c = set();
    c.ask(1, Vow.Is, 4, 0, 0);
    for (let i = 0; i < 9; i++) {
      c.ask(1, Vow.Butt);
      c.pass(3);
    }
    expect(c.of(Vow.Butt)).toHaveLength(9);
    expect(c.d.dolls.get(1)).toMatchObject({ vow: 4, size: SIZES - 1, state: 1 });
    expect(c.d.dolls.has(2)).toBe(false);
  });

  test("hits nobody for nothing, nor twice in one breath, nor without a doll", () => {
    const c = set();
    c.ask(2, Vow.Butt);
    c.ask(1, Vow.Is, NOTHING, 0, 0);
    c.ask(1, Vow.Butt);
    expect(c.of(Vow.Butt)).toHaveLength(0);
    c.ask(1, Vow.Is, 5, 0, 0);
    c.ask(1, Vow.Butt);
    c.ask(1, Vow.Butt);
    expect(c.of(Vow.Butt)).toHaveLength(1);
  });

  test("that is broken gets no second eye", () => {
    const c = set();
    c.ask(1, Vow.Is, 5, 0, 1);
    c.ask(2, Vow.Is, 5, 0, 0);
    c.ask(1, Vow.Eye);
    c.ask(2, Vow.Eye);
    expect(c.of(Vow.Eye).map((e) => e.id)).toEqual([2]);
  });

  test("of impossible size is not a promise", () => {
    const c = set();
    for (const [to, tx] of [[4, GIANT], [-1, 0], [9999, 0], [4, -1]] as const) c.ask(1, Vow.Is, to, tx, 0);
    expect(c.d.dolls.size).toBe(0);
  });

  test("goes with whoever leaves, and newcomers hear of the rest", () => {
    const c = set();
    c.ask(1, Vow.Is, 4, 2, 1);
    c.ask(2, Vow.Is, 5, 0, 0);
    c.d.left(1);
    expect(c.d.greet().map((e) => [e.id, e.to, e.tx, e.ty])).toEqual([[2, 5, 0, 0]]);
    c.season.on = false;
    c.pass(0.2);
    expect(c.d.greet()).toEqual([]);
    c.ask(1, Vow.Is, 4, 0, 0);
    expect(c.d.greet()).toEqual([]);
  });

  test("is read back as it was written, in its own year only", () => {
    const m = { year: 2030, vow: 4, since: 1234, size: 2, broken: true, eye: false, over: false };
    expect(readVow(writeVow(m), 2030)).toEqual(m);
    for (const s of [writeVow(m).replace("2030", "2029"), "", "2030|4", "2030|999|1|0|0|0|0", "2030|4|1|9|0|0|0", "2030|x|1|0|0|0|0"]) expect(readVow(s, 2030)).toBeNull();
  });

  test("lasts as long as it lasts", () => {
    expect([400, 12_000, 180_000, 7_200_000, 2 * 86_400_000].map(spell)).toEqual(["1 second", "12 seconds", "3 minutes", "2 hours", "2 days"]);
  });
});

describe("Marisa", () => {
  test("swears, lasts forty seconds, is flattened, and goes home", () => {
    const c = set([["marisa", -31, 18]]);
    c.field.posted = () => true;
    c.pass(10, c.arrive);
    expect(c.said).toHaveLength(0);
    c.pass(10, c.arrive);
    expect(c.of(Vow.Is)[0]).toMatchObject({ id: 100, to: BOOKS, tx: GIANT, ty: 0 });
    expect(c.of(Vow.Swear)).toHaveLength(1);
    c.pass(KEEPS_MS / 1000 + 5, c.arrive);
    expect(c.of(Vow.Butt)).toHaveLength(1);
    c.pass(12, c.arrive);
    expect([c.npcs[0]!.x, c.npcs[0]!.y, c.errands.size, c.d.dolls.size]).toEqual([-31, 18, 0, 0]);
    c.pass(60, c.arrive);
    expect(c.of(Vow.Swear)).toHaveLength(1);
  });

  test("who cannot come is let go, and so is one whose season ends", () => {
    const c = set([["marisa", -31, 18]]);
    c.pass(200);
    expect([c.of(Vow.Swear).length, c.errands.size, c.d.dolls.size]).toEqual([0, 0, 0]);
    const s = set([["marisa", -31, 18]]);
    s.pass(30, s.arrive);
    s.season.on = false;
    s.pass(0.2);
    expect([s.errands.size, s.d.dolls.size]).toEqual([0, 0]);
  });

  test("does not come for nobody", () => {
    const c = set([["marisa", -31, 18]], [[1, 40, 0]]);
    c.pass(60, c.arrive);
    expect(c.said).toHaveLength(0);
  });

  test("is back at her post in the real place", () => {
    const { room, join, pass } = open(12 * 60);
    room.season = () => Season.YearEnd;
    const p = join();
    p.put(STAND.x, STAND.y - 1);
    pass(130);
    const acts = p.heard.filter((e) => e.k === "daruma").map((e) => e.a);
    expect(acts).toEqual([Vow.Is, Vow.Swear, Vow.Butt, Vow.Gone]);
  }, 30_000);
});

describe("in the real place", () => {
  test("there is a season for it", () => {
    const { room, join, pass } = open(9 * 60);
    room.season = () => Season.None;
    const p = join();
    p.put(STAND.x, STAND.y - 1);
    const take = () => p.say({ k: "daruma", a: Vow.Is, to: 4, tx: 0, ty: 0 });
    take();
    pass(1);
    expect(p.heard.filter((e) => e.k === "daruma")).toEqual([]);
    room.season = () => Season.YearEnd;
    take();
    pass(1);
    expect(p.heard.filter((e) => e.k === "daruma").map((e) => [e.a, e.to])).toEqual([[Vow.Is, 4]]);
  });

  test("the shelf stands on open ground, clear of posts, stops and the toys round about", () => {
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, -1], [1, -1], [-1, -1]] as const) expect(grid.isWalkable(STAND.x + dx, STAND.y + dy)).toBe(true);
    for (const p of [...BUS_STOPS, ...REAL_CONFIG.fixedNpcs, REAL_WORLD.spawn, CAPE, LOOSE_MAT, ...PHYSICAL_CABLE_TOWERS]) expect(Math.hypot(p.x - STAND.x, p.y - STAND.y)).toBeGreaterThan(2.6);
  });

  test("the way to the lake is dry until it is wet", () => {
    const at = (s: number) => { const p = wayAt(s); return [Math.round(p.x), Math.round(p.y)] as const; };
    for (let s = 0; s < WAY_LEN - 4; s += 0.5) expect([s, grid.isWalkable(...at(s))]).toEqual([s, true]);
    expect(grid.isWater(...at(WAY_LEN))).toBe(true);
    expect(wayAt(0)).toMatchObject(LAKE_WAY[0]!);
  });
});

describe("what is given up", () => {
  test("everything in the diary has a sash, and something in particular if it can", () => {
    for (const d of DEEDS) expect([d, sashOf(vowOf(d)).startsWith("No more ")]).toEqual([d, true]);
    for (const d of ["talk", "bump", "show", "idle", "headbutt", "mochi", "beard"]) expect([d, sashOf(vowOf(d))]).not.toEqual([d, "No more of THAT."]);
    expect(new Set(Array.from({ length: WAYS }, (_, i) => sashOf(i))).size).toBe(WAYS);
  });

  test("and any of it can go on the stamp card", () => {
    for (let i = BOOKS; i < WAYS; i++) expect(kept(`2030:${sashOf(i)}`)).toEqual([{ year: 2030, sash: sashOf(i) }]);
    expect(kept("2030:<b>|x|")).toEqual([]);
  });

  test("short enough to be sworn", () => {
    for (let i = 0; i < WAYS; i++) expect(sashOf(i).length).toBeLessThan(42);
    for (const s of [...SWEARS, ...AFTER, ...WITNESS, ...SEEN, ...SIGH]) expect(s.length).toBeLessThan(64);
    expect(TOY_KINDS).toContain("daruma");
  });
});
