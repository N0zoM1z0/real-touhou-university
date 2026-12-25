import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import { DEEDS } from "../src/client/mischief_text";
import { ENDS, PARSEE, QUEUES } from "../src/shared/after";
import { BENCHES, JIZO } from "../src/shared/strays";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { MIDNIGHT, TUG_UNTIL } from "../src/shared/newyear";
import { Season, seasonOn } from "../src/shared/season";
import { along, ANCHOR, BEAT, COME_SEC, COUNT_SEC, EDGE, END_SEC, LANE, LONGEST, offBeat, OUT_SEC, placeAt, plopAt, ROOM, Rope, shoutAt, type Side, SIGN, slide, Tug, worth } from "../src/shared/tug";
import type { CampusField } from "../src/shared/field";
import { campus, clockAt, grid, open } from "./campus";

const EVE = (day = 1) => clockAt(day, MIDNIGHT) - COME_SEC - 1;
const LOCALS: Array<[string, number, number]> = ["marisa", "alice", "chen", "youmu", "sanae", "reisen", "suwako", "kosuzu", "akyuu", "wriggle", "ran", "sakuya", "cirno"].map((c, i) => [c, i % 5, -20 + Math.floor(i / 5)]);

function set({ day = 1, season = () => true, quiet = () => true, residents = LOCALS, at = along(-4, 0.5), from = EVE(day) } = {}) {
  const c = campus(residents, [[1, at.x, at.y]]), q = new Tug(c.field, season, quiet);
  let now = 1_000_000, clock = from;
  const pass = (sec: number, each?: () => void) => { for (let t = 0; t < sec; t += 0.05) { q.tick((clock += 0.05), (now += 50)); c.arrive(); each?.(); } };
  const ask = (a: Rope, tx?: number, id = 1) => q.ask(c.people.find((p) => p.id === id)!, { k: "rope", x: 0, y: 0, a, tx }, clock, now);
  const until = (what: () => boolean, most = 120) => { for (let t = 0; t < most && !what(); t += 0.05) pass(0.05); return what(); };
  const go = () => c.of(Rope.Come).at(-1)!.tx!;
  return { ...c, q, pass, ask, until, go, sec: () => clock - go(), clock: () => clock };
}

/** How it comes out for somebody on Saki's side who pulls like this, night after night. */
function nights(how: (off: number, since: number) => boolean, count = 24) {
  let won = 0;
  const took: number[] = [];
  for (let day = 1; day <= count; day++) {
    const c = set({ day, residents: [] }), started = c.until(() => c.q.busy);
    c.ask(Rope.Hold);
    let last = -9;
    c.until(() => {
      const sec = c.sec(), off = offBeat(-1, sec);
      if (sec > COUNT_SEC - 0.3 && !c.q.over && how(off, sec - last)) {
        last = sec;
        c.ask(Rope.Pull, off);
      }
      return Boolean(c.q.over);
    });
    expect([started, Boolean(c.q.over)]).toEqual([true, true]);
    if (c.q.over!.won === -1) won++;
    took.push(c.sec());
  }
  return { won: won / count, took };
}

describe("the rope", () => {
  test("a pull counts when it is with the others, and one cannot make up for it by pulling twenty times", () => {
    expect(worth(0, 2)).toBe(1);
    expect(worth(0.25, 2)).toBeLessThan(0.4);
    expect(worth(0, 0.1)).toBeLessThan(0.1);
    // A second of both
    expect(9 * worth(0, 0.11)).toBeLessThan(worth(0, BEAT));
    for (const s of [-1, 1] as const) for (const n of [0, 3, 20]) expect(offBeat(s, shoutAt(s, n))).toBeCloseTo(0, 6);
    expect(Math.abs(offBeat(1, shoutAt(-1, 4)))).toBeCloseTo(BEAT / 2, 6);
    expect(slide(1, 0, 5)).toBe(1);
  });

  test("keeping time beats mashing, and neither is a foregone conclusion", () => {
    const timed = nights((off, since) => Math.abs(off) < 0.03 && since > 0.5), mash = nights((_o, since) => since > 0.14), idle = nights(() => false);
    expect(timed.won).toBeGreaterThan(mash.won);
    expect(timed.won).toBeGreaterThan(0.8);
    expect(mash.won).toBeLessThan(0.85);
    expect(idle.won).toBeGreaterThan(0.2);
    expect(idle.won).toBeLessThan(0.8);
    for (const t of [...timed.took, ...mash.took, ...idle.took]) {
      expect(t).toBeGreaterThan(9);
      expect(t).toBeLessThanOrEqual(LONGEST + 0.2);
    }
  }, 30_000);

  test("they go in one after the other, and the one at the end last", () => {
    for (const n of [0, 1, 5, ROOM]) {
      for (let i = 0; i < n; i++) expect(plopAt(i + 1, n)).toBeGreaterThan(plopAt(i, n));
      expect(plopAt(n, n)).toBeLessThan(OUT_SEC - 2);
    }
  });
});

describe("the two of them", () => {
  test("come once a night, before midnight, and only in the season", () => {
    const c = set();
    c.pass(0.5);
    expect(c.said).toEqual([]);
    c.pass(2);
    expect(c.of(Rope.Come).length).toBe(1);
    expect(c.go()).toBeCloseTo(clockAt(1, MIDNIGHT), 0);
    c.until(() => !c.q.busy);
    c.pass(120);
    expect(c.of(Rope.Come).length).toBe(1);
    const off = set({ season: () => false });
    off.pass(120);
    expect([off.said, off.errands.size, off.lifted.size]).toEqual([[], 0, 0]);
    expect([[12, 30], [12, 31], [1, 3], [1, 4]].map(([m, d]) => seasonOn(m!, d!) === Season.NewYear)).toEqual([false, true, true, false]);
  });

  test("wait for whatever else has hold of the campus, but not all night", () => {
    let quiet = false;
    const c = set({ quiet: () => quiet, residents: [] });
    c.pass(COME_SEC + 6);
    expect(c.said).toEqual([]);
    quiet = true;
    c.pass(1);
    expect(c.of(Rope.Come).length).toBe(1);
    const late = set({ from: clockAt(2, TUG_UNTIL + 1), residents: [] });
    late.pass(60);
    expect(late.said).toEqual([]);
  });

  test("nobody else is needed", () => {
    const c = set({ residents: [] });
    expect(c.until(() => Boolean(c.q.over))).toBe(true);
    expect(c.sec()).toBeLessThanOrEqual(LONGEST + 0.2);
  });

  test("whoever lives here fills both rows, makes room, and is let go again", () => {
    const c = set();
    c.until(() => c.q.busy && c.sec() > 0);
    const count = (s: Side) => [...c.q.crew.values()].filter((h) => h.side === s).length;
    expect(count(-1)).toBeGreaterThanOrEqual(4);
    expect(Math.abs(count(-1) - count(1))).toBeLessThanOrEqual(1);
    c.ask(Rope.Hold);
    expect(c.q.crew.get(1)).toMatchObject({ side: -1, place: 0, real: true });
    const places = [...c.q.crew.values()].map((h) => `${h.side}:${h.place}`);
    expect(new Set(places).size).toBe(places.length);
    c.until(() => !c.q.busy);
    expect([c.lifted.size, c.q.crew.size, c.errands.size]).toEqual([0, 0, 0]);
    for (const n of c.npcs) expect([n.charId, grid.isWalkable(Math.round(n.x), Math.round(n.y))]).toEqual([n.charId, true]);
  });

  test("one can let go, or be gone, and everybody is put back if there is nobody left to see it", () => {
    for (const how of ["let", "left", "emptied"]) {
      const c = set();
      c.until(() => c.q.busy && c.sec() > COUNT_SEC + 3);
      c.ask(Rope.Hold);
      expect(c.q.crew.has(1)).toBe(true);
      if (how === "let") c.ask(Rope.Let);
      else if (how === "left") c.q.left(1, 0);
      else c.q.emptied();
      expect([how, c.q.crew.has(1)]).toEqual([how, false]);
      if (how !== "emptied") continue;
      expect([c.lifted.size, c.errands.size, c.q.busy, c.q.greet()]).toEqual([0, 0, false, []]);
    }
  });

  test("one cannot take hold from the bridge, from a bus, or once it is over", () => {
    const c = set();
    c.until(() => c.q.busy);
    Object.assign(c.people[0]!, { x: 30, y: 9 });
    c.ask(Rope.Hold);
    Object.assign(c.people[0]!, along(-4));
    c.riding.add(1);
    c.ask(Rope.Hold);
    expect(c.q.crew.has(1)).toBe(false);
    c.riding.clear();
    c.until(() => Boolean(c.q.over));
    c.ask(Rope.Hold);
    expect(c.q.crew.has(1)).toBe(false);
  });

  test("it stays the old year only if she has won, and only until the next midnight", () => {
    const seen = new Set<boolean>();
    for (let day = 1; day < 14 && seen.size < 2; day++) {
      const c = set({ day, residents: [] });
      expect(c.q.greet()).toEqual([]);
      c.until(() => Boolean(c.q.over));
      const horse = c.q.over!.won < 0;
      seen.add(horse);
      c.pass(END_SEC + 1);
      expect(c.of(Rope.End).at(-1)!.to).toBe(horse ? 1 : 0);
      expect(c.q.greet().map((e) => e.a)).toEqual(horse ? [Rope.Kept] : []);
      if (!horse) continue;
      c.until(() => c.q.busy, 1000);
      expect(c.q.kept).toBe(false);
      expect(c.q.greet().some((e) => (e.a as number) === Rope.Kept)).toBe(false);
    }
    expect(seen.size).toBe(2);
  });

  test("whoever arrives in the middle of it is told who has hold of what", () => {
    const c = set();
    c.until(() => c.q.busy && c.sec() > COUNT_SEC + 2);
    const said = c.q.greet().map((e) => e.a as number);
    expect(said[0]).toBe(Rope.Come);
    expect(said.filter((a) => a === Rope.Hold).length).toBe(c.q.crew.size);
    expect(said.at(-1)).toBe(Rope.Pull);
  });
});

test("there is ground to stand on at both ends, and nothing else on it", () => {
  for (const p of [...LANE, SIGN]) expect([p, grid.isWalkable(p.x, p.y)]).toEqual([p, true]);
  for (let d = -EDGE + 0.5; d < EDGE; d += 0.5) expect(grid.isWalkable(Math.round(along(d).x), Math.round(along(d).y))).toBe(false);
  expect(placeAt(ROOM - 1)).toBeLessThan(ANCHOR);
  const near: unknown[] = [];
  for (const spots of [INTERIOR_DOORS.map((d) => d.returnDoor), BUS_STOPS, REAL_CONFIG.fixedNpcs, BENCHES, JIZO, ENDS, QUEUES.flat(), [PARSEE]]) {
    for (const p of spots) for (const q of [...LANE, SIGN]) if (Math.hypot(p.x - q.x, p.y - q.y) < 2) near.push([p.x, p.y, q.x, q.y]);
  }
  expect(near).toEqual([]);
});

test("the papers hear of all three ways it can go", () => {
  for (const d of ["sheepyear", "horseyear", "roped"] as const) expect(DEEDS).toContain(d);
});

test("on the real campus everybody with a post is back at it afterwards", () => {
  const c = open(MIDNIGHT - 60), { room } = c;
  room.season = () => Season.NewYear;
  const p = c.join();
  p.put(42, 5);
  const { f, crew } = room.games.tug as unknown as { f: CampusField; crew: Map<number, { real: boolean }> };
  const kept = () => ["cirno", "aya", "nitori", "meiling", "kosuzu", "marisa"].map((id) => f.find(id)).filter((b) => b !== null).map((b) => [b.id, Math.round(b.x), Math.round(b.y)]);
  const before = kept();
  c.pass(38);
  expect(before.map(([id]) => f.charOf(id!))).toContain("cirno");
  expect(crew.size).toBeGreaterThanOrEqual(6);
  c.pass(LONGEST + END_SEC + 20);
  expect(p.heard.some((e) => e.k === "rope" && (e.a as number) === Rope.End)).toBe(true);
  c.pass(20);
  // They potter about a little where they stand
  for (const [id, x, y] of before) expect([id, Math.hypot(f.at(id!)!.x - x!, f.at(id!)!.y - y!) <= 3]).toEqual([id, true]);
  for (const [id] of before) expect([id, f.posted(id!)]).toEqual([id, true]);
  expect(crew.size).toBe(0);
}, 60_000);
