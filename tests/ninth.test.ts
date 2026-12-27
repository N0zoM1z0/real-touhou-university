/** The middle of the north: the press, and the hall above the stairs. */
import { describe, expect, test } from "bun:test";
import INTERIORS from "../public/content/world/interiors.json";
import { CATCH, GAP, GAP_R, goes, Half, Halves, HALVES_SEC, MEZZANINE } from "../src/shared/halves";
import { Composing, FORME, Lead, LEVER, PICK, PRESSROOM, reads, Verb, WORDS } from "../src/shared/lead";
import { OneRite } from "../src/shared/onerite";
import type { Rite, RoomField } from "../src/shared/oldhall";
import type { ToyEvent, ToyKind } from "../src/shared/toys";
import { ANCHOR, Flood, HIGH_MS, Ladle, RISE_MS } from "../src/shared/flood";
import { DESK_REACH, Late, LATE_SEC, Lecture, LECTURE, steps, Way, WAYS } from "../src/shared/late";
import { LINES, ROOFTOP, Shout, Shouts, STEPS } from "../src/shared/shout";
import { letters } from "../src/client/shout_art";
import { SAID } from "../src/client/shout_lines";
import { campus, clockAt, grid, open as real } from "./campus";
import { inside, standsIn } from "./hall";

/** A hall with one thing to do in it, and the thing. */
function only<R extends Rite>(room: string, kind: ToyKind, people: Array<[number, number, number]>, make: (f: RoomField) => R) {
  let rite!: R;
  const h = inside(room, people, (f) => new OneRite(room, kind, (rite = make(f))));
  return { ...h, rite, put: (id: number, p: { x: number; y: number }) => Object.assign(h.souls.find((s) => s.id === id)!, { x: p.x, y: p.y }) };
}

/** Out of doors, with nobody there but them. */
function yard(people: Array<[number, number, number]>) {
  const c = campus([], people), body = (id: number) => c.people.find((p) => p.id === id)!;
  return { ...c, body, move: (id: number, x: number, y: number) => void Object.assign(body(id), { x, y }) };
}

describe("whatever is printed is true", () => {
  const press = (...ids: number[]) => only(PRESSROOM, "lead", ids.map((i) => [i, 9, 2]), (f) => new Composing(f));
  const open = standsIn(PRESSROOM);
  /** Carried there and let go of, in that order. */
  const set = (h: ReturnType<typeof press>, id: number, words: number[]) => words.forEach((w, i) => {
    h.put(id, h.rite.words[w]!);
    h.ask(id, { k: "lead", a: Lead.Lift, to: w });
    h.pass(0.3);
    h.put(id, FORME[i]!);
    h.ask(id, { k: "lead", a: Lead.Down });
    h.pass(0.3);
  });

  test("every word lies where one can stand, and not on top of anything", () => {
    const { rite } = press(1);
    expect(rite.words.length).toBe(WORDS.length);
    const spots = [...rite.words, ...FORME, LEVER];
    spots.forEach((p, i) => {
      expect([i, open(p.x, p.y)]).toEqual([i, true]);
      spots.slice(0, i).forEach((q) => expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(1.1));
    });
    for (const n of INTERIORS.find((d) => d.id === PRESSROOM)!.npcs) for (const p of spots) expect(Math.hypot(n.x - p.x, n.y - p.y)).toBeGreaterThan(0.9);
  });

  test("somebody, does something, to somebody", () => {
    const h = press(1);
    set(h, 1, [2, Verb.Eats, 5]);
    h.put(1, LEVER);
    h.ask(1, { k: "lead", a: Lead.Pull });
    expect(h.of("lead", Lead.Pull).length).toBe(1);
    h.pass(2);
    expect(h.of("lead", Lead.True).at(-1)).toMatchObject({ id: 1, list: [2, Verb.Eats, 5] });
    // And then the words are all over the floor again, and none of them in a tray
    expect(h.rite.words.every((w) => w.slot === -1 && open(w.x, w.y))).toBe(true);
  });

  test("the other way round it is only ink", () => {
    expect(reads([Verb.Eats, 1, 2])).toBe(false);
    expect(reads([1, Verb.Eats, Verb.Marries])).toBe(false);
    const h = press(1);
    set(h, 1, [Verb.Eats, 2, 5]);
    h.put(1, LEVER);
    h.ask(1, { k: "lead", a: Lead.Pull });
    h.pass(2);
    expect(h.of("lead", Lead.True)).toEqual([]);
    expect(h.of("lead", Lead.Pie).length).toBe(1);
  });

  test("one word at a time, one carrier for each, and nothing from across the room", () => {
    const h = press(1, 2);
    h.ask(1, { k: "lead", a: Lead.Lift, to: 0 });
    expect(h.rite.words[0]!.by).toBe(0);
    h.pass(0.3);
    h.put(1, h.rite.words[0]!);
    h.put(2, h.rite.words[0]!);
    h.ask(1, { k: "lead", a: Lead.Lift, to: 0 });
    h.ask(2, { k: "lead", a: Lead.Lift, to: 0 });
    h.pass(0.3);
    h.ask(1, { k: "lead", a: Lead.Lift, to: 1 });
    expect(h.rite.words.filter((w) => w.by)).toEqual([expect.objectContaining({ by: 1 })]);
    // Nobody walks off with it
    h.s.left(1, h.now());
    expect(h.rite.words[0]!.by).toBe(0);
    expect(h.rite.greet().length).toBe(WORDS.length);
  });

  test("two words do not fit into one tray, and an empty tray prints nothing", () => {
    const h = press(1);
    set(h, 1, [0]);
    h.put(1, h.rite.words[1]!);
    h.ask(1, { k: "lead", a: Lead.Lift, to: 1 });
    h.pass(0.3);
    h.put(1, FORME[0]!);
    h.ask(1, { k: "lead", a: Lead.Down });
    expect(h.rite.words[1]!.slot).toBe(-1);
    h.pass(0.3);
    h.put(1, LEVER);
    h.ask(1, { k: "lead", a: Lead.Pull });
    expect(h.rite.busy).toBe(false);
    expect(PICK).toBeLessThan(2);
  });
});

describe("the lower half", () => {
  const gap = (...ids: number[]) => only(MEZZANINE, "half", ids.map((i) => [i, GAP.x + (i - 1) * 0.5 - 0.5, GAP.y]), (f) => new Halves(f));
  const shut = (h: ReturnType<typeof gap>) => {
    h.ask(1, { k: "half", a: Half.In });
    h.pass(2.8);
  };

  test("everybody has the next one's, and nobody their own", () => {
    const h = gap(1, 2, 3);
    shut(h);
    const { torsos } = h.rite;
    expect(torsos.map((t) => t.id).sort()).toEqual([1, 2, 3]);
    expect(torsos.map((t) => t.legs).sort()).toEqual([1, 2, 3]);
    expect(torsos.every((t) => t.id !== t.legs)).toBe(true);
  });

  test("whoever is not on it keeps theirs", () => {
    const h = gap(1, 2, 3);
    h.put(3, { x: 3, y: 2 });
    shut(h);
    expect(h.rite.torsos.map((t) => t.id)).toEqual([1, 2]);
  });

  test("both back on the gap, and they change over; the last pair ends it", () => {
    const h = gap(1, 2, 3);
    shut(h);
    // They have only just been cut, and are all still standing on it
    h.pass(0.5);
    expect(h.rite.busy).toBe(true);
    for (const i of [1, 2, 3]) h.put(i, { x: 2 + i * 3, y: 2 });
    h.pass(0.5);
    // The third is late
    for (const i of [1, 2]) h.put(i, GAP);
    h.pass(0.5);
    expect(h.rite.torsos.filter((t) => t.id === t.legs).length).toBe(1);
    h.put(3, GAP);
    h.pass(0.5);
    expect(h.of("half", Half.Over).at(-1)).toMatchObject({ to: 1 });
    expect(h.rite.busy).toBe(false);
  });

  test("somebody alone has to catch them, and they can be caught", () => {
    const h = gap(1);
    shut(h);
    expect(h.rite.torsos).toMatchObject([{ id: 1, legs: 0 }]);
    const open = standsIn(MEZZANINE);
    let caught = false;
    for (let t = 0; t < HALVES_SEC && !caught; t += 0.2) {
      const l = h.rite.loose, me = h.souls[0]!, d = Math.hypot(l.x - me.x, l.y - me.y);
      expect(open(Math.round(l.x), Math.round(l.y))).toBe(true);
      const step = 1.5 * 0.2, to = { x: me.x + ((l.x - me.x) / (d || 1)) * step, y: me.y + ((l.y - me.y) / (d || 1)) * step };
      if (open(Math.round(to.x), Math.round(to.y))) h.put(1, to);
      if (d < CATCH && t > 1) h.ask(1, { k: "half", a: Half.Catch });
      caught = h.of("half", Half.Over).length > 0;
      h.pass(0.2);
    }
    expect(h.of("half", Half.Over)[0]).toMatchObject({ to: 1 });
  });

  test("in the end the gap thinks better of it, and whoever leaves has theirs back", () => {
    const h = gap(1, 2);
    shut(h);
    h.put(1, { x: 3, y: 2 });
    h.put(2, { x: 16, y: 2 });
    h.pass(HALVES_SEC);
    expect(h.of("half", Half.Over).at(-1)).toMatchObject({ to: 0 });
    const g = gap(1, 2);
    g.ask(1, { k: "half", a: Half.In });
    g.put(2, { x: GAP.x + GAP_R - 0.1, y: GAP.y });
    g.pass(2.62);
    g.s.left(2, g.now());
    expect(g.rite.torsos).toEqual([]);
  });

  test("legs go where they are told, and stand still when they are not", () => {
    expect(goes(0)).toEqual({ x: 0, y: 0 });
    expect(goes(1).y).toBeGreaterThan(2);
    const h = gap(1, 2);
    h.ask(1, { k: "half", a: Half.Want, to: 3 });
    expect(h.of("half", Half.Want)).toEqual([]);
  });
});

describe("late for ninth period", () => {
  const late = (...at: Array<[number, number]>) => only(LECTURE, "late", at.map(([x, y], i) => [i + 1, x, y]), (f) => new Lecture(f));
  const begin = (h: ReturnType<typeof late>) => {
    h.put(1, { x: 8, y: 6 });
    h.ask(1, { k: "late", a: Late.Begin });
  };

  test("four ways of walking come round, and every one of them gets there", () => {
    const h = late([8, 6]), open = standsIn(LECTURE), seen = new Set<number>();
    for (let n = 0; n < WAYS; n++) {
      begin(h);
      const way = h.rite.way, me = h.souls[0]!;
      seen.add(way);
      expect(open(h.rite.desk.x, h.rite.desk.y)).toBe(true);
      expect(Math.hypot(h.rite.desk.x - me.x, h.rite.desk.y - me.y)).toBeGreaterThan(4);
      // Whoever has understood it presses whatever takes them towards the desk
      let held = 0;
      for (let t = 0; t < LATE_SEC && h.rite.busy; t += 0.066) {
        held = way === Way.Tap && held > 200 ? 0 : held + 66;
        const want = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: Math.cos((i * Math.PI) / 4), y: Math.sin((i * Math.PI) / 4) })).map((k) => steps(way, k.x, k.y, held))
          .filter((v) => open(Math.round(me.x + v.x * 0.2), Math.round(me.y + v.y * 0.2)))
          .map((v) => ({ v, d: Math.hypot(h.rite.desk.x - me.x - v.x * 0.2, h.rite.desk.y - me.y - v.y * 0.2) })).sort((p, q) => p.d - q.d)[0]!.v;
        if (way !== Way.Still) for (const k of ["x", "y"] as const) {
          const to = { x: me.x, y: me.y, [k]: me[k] + want[k] * 0.066 };
          if (open(Math.round(to.x), Math.round(to.y))) me[k] = to[k];
        }
        if (Math.hypot(h.rite.desk.x - me.x, h.rite.desk.y - me.y) < DESK_REACH) h.ask(1, { k: "late", a: Late.Sit });
        h.pass(0.066);
      }
      expect([way, h.of("late", Late.Bell).at(-1)?.list]).toEqual([way, [1]]);
      h.pass(8);
    }
    expect(seen.size).toBe(WAYS);
  });

  test("the shy desk goes away from people who come for it", () => {
    const h = late([8, 6]);
    while (h.rite.way !== Way.Still) {
      begin(h);
      if (h.rite.way !== Way.Still) h.pass(LATE_SEC + 8);
    }
    h.pass(0.2);
    h.put(1, { x: h.rite.desk.x + 1.5, y: h.rite.desk.y });
    h.pass(0.2);
    expect(h.of("late", Late.Desk).at(-1)).toMatchObject({ to: 1 });
    expect(Math.hypot(h.rite.desk.x - h.souls[0]!.x, h.rite.desk.y - h.souls[0]!.y)).toBeGreaterThan(4);
  });

  test("nobody sits from across the room, and the bell goes anyway", () => {
    const h = late([8, 6], [3, 6]);
    begin(h);
    h.ask(2, { k: "late", a: Late.Sit });
    expect(h.rite.seated).toEqual([]);
    h.pass(LATE_SEC + 0.2);
    expect(h.of("late", Late.Bell)).toMatchObject([{ list: [] }]);
    expect(steps(Way.Tap, 1, 0, 400)).toEqual({ x: 0, y: 0 });
    expect(steps(Way.Back, 0, 1, 0).y).toBeLessThan(0);
  });
});

describe("from the roof", () => {
  const roof = (...ids: number[]) => {
    const heard: ToyEvent[] = [], c = yard(ids.map((i) => [i, STEPS.x + i, STEPS.y])), s = new Shouts(c.field, (ev) => void heard.push(ev));
    const up = { id: 90, skinIdx: 3, roomId: ROOFTOP, x: 10, y: 1, dir: 0 };
    let now = 10_000;
    return { c, s, heard, up, say: (a: Shout) => s.roof.ask(up, { k: "ahem", x: up.x, y: up.y, a }, now), pass: (ms: number) => { for (let t = 0; t < ms; t += 100) s.tick((now += 100)); } };
  };

  test("one says so, they ask, one says it, and then it turns out what was meant", () => {
    const h = roof(1, 2);
    h.say(Shout.Say);
    expect(h.heard).toEqual([]);
    h.say(Shout.Ahem);
    h.say(Shout.Say);
    expect(h.heard.map((e) => e.a)).toEqual([Shout.Ahem]);
    h.s.ask(h.c.body(1), { k: "shout", x: 0, y: 0, a: Shout.What });
    h.s.ask(h.c.body(1), { k: "shout", x: 0, y: 0, a: Shout.What });
    h.s.ask(h.c.body(2), { k: "shout", x: 0, y: 0, a: Shout.What });
    h.say(Shout.Say);
    h.pass(5000);
    expect(h.heard.map((e) => e.a)).toEqual([Shout.Ahem, Shout.What, Shout.What, Shout.Say, Shout.Meant]);
    expect(h.heard.every((e) => e.k === "ahem")).toBe(true);
    expect(h.c.said.map((e) => e.k)).toEqual(h.heard.map(() => "shout"));
    expect(h.heard[3]).toMatchObject({ tx: 2 });
    expect(h.heard[4]!.to).toBe(h.heard[3]!.to);
  });

  test("somebody always asks, in the end, and not everybody goes through with it", () => {
    const h = roof();
    h.say(Shout.Ahem);
    h.pass(4000);
    expect(h.heard.at(-1)).toMatchObject({ a: Shout.What, to: 1 });
    h.pass(12_000);
    expect(h.heard.at(-1)).toMatchObject({ a: Shout.Never });
    h.up.y = 6;
    h.pass(3000);
    h.say(Shout.Ahem);
    expect(h.heard.at(-1)).toMatchObject({ a: Shout.Never });
  });

  test("there is something to say for every number, and all of it fits in front of the steps", () => {
    expect(SAID.length).toBe(LINES);
    for (const [i, [text, meant]] of SAID.entries()) {
      expect(meant.length).toBeGreaterThan(0);
      const all = letters(text, i);
      expect(all.length).toBe(text.replaceAll(" ", "").length);
      for (const c of all) {
        expect(Math.abs(c.x - STEPS.x)).toBeLessThan(5);
        expect(c.y).toBeGreaterThan(4);
        expect(c.y).toBeLessThan(12);
      }
    }
  });
});

describe("do not give her a ladle", () => {
  const deep = (ids: number[], quiet = true) => {
    const c = yard(ids.map((i) => [i, ANCHOR.x - 1 + i * 0.3, ANCHOR.y - 1])), s = new Ladle(c.field, () => quiet);
    let now = 10_000;
    return { c, s, ask: (id: number, a: Flood) => s.ask(c.body(id), { k: "flood", x: 0, y: 0, a }, now), pass: (ms: number, each = () => {}) => { for (let t = 0; t < ms; t += 100) { now += 100; each(); s.tick(now); } }, of: (a: Flood) => c.said.filter((e) => e.k === "flood" && e.a === a) };
  };

  test("it rises, and one of us alone can pull the plug, with a ladleful on the way", () => {
    const h = deep([1]);
    h.ask(1, Flood.Ladle);
    h.ask(1, Flood.Tug);
    expect(h.of(Flood.Tug)).toEqual([]);
    h.pass(RISE_MS + 100);
    let sec = 0;
    while (h.s.busy && h.of(Flood.Plug).length === 0 && sec++ < 40) h.pass(1000, () => h.ask(1, Flood.Tug));
    expect(h.of(Flood.Plug).length).toBe(1);
    expect(h.of(Flood.Dunk).length).toBeGreaterThan(0);
    expect(sec).toBeLessThan(20);
    const [id, x, y] = h.of(Flood.Plug)[0]!.list!;
    expect(id).toBe(1);
    expect(Math.hypot(x! - 64 - ANCHOR.x, y! - 64 - ANCHOR.y)).toBeGreaterThan(1);
  });

  test("nobody pulls it from across the campus, or while there is something else", () => {
    const h = deep([1]);
    h.c.move(1, 20, 0);
    h.ask(1, Flood.Ladle);
    expect(h.s.busy).toBe(false);
    const g = deep([1], false);
    g.ask(1, Flood.Ladle);
    expect(g.s.busy).toBe(false);
  });

  test("left alone it runs off by itself, and she has to wait for the next ladle", () => {
    const h = deep([1]);
    h.ask(1, Flood.Ladle);
    expect(h.s.greet(0).length).toBe(2);
    h.pass(RISE_MS + HIGH_MS + 500);
    expect(h.of(Flood.Ebb).length).toBe(1);
    expect(h.s.busy).toBe(false);
    h.ask(1, Flood.Ladle);
    expect(h.s.busy).toBe(false);
  });
});

describe("on the real campus", () => {
  test("whoever is on the roof is heard below, and whoever is below is heard on the roof", () => {
    const { join, pass } = real(12 * 60), a = join(), b = join();
    a.send({ t: "hello", name: "Hana", roomId: ROOFTOP, x: 10, y: 1, vw: 20, vh: 20 });
    b.send({ t: "hello", name: "Mari", roomId: "outside", x: STEPS.x, y: STEPS.y, vw: 20, vh: 20 });
    pass(0.2);
    a.say({ k: "ahem", x: 10, y: 1, a: Shout.Ahem });
    pass(0.2);
    expect(b.heard.filter((e) => e.k === "shout").map((e) => e.a)).toEqual([Shout.Ahem]);
    b.say({ k: "shout", x: STEPS.x, y: STEPS.y, a: Shout.What });
    pass(0.2);
    expect(a.heard.filter((e) => e.k === "ahem").at(-1)).toMatchObject({ a: Shout.What });
    a.say({ k: "ahem", x: 10, y: 1, a: Shout.Say });
    pass(5);
    expect(b.heard.filter((e) => e.k === "shout").at(-1)).toMatchObject({ a: Shout.Meant });
    expect(a.heard.some((e) => e.k === "shout")).toBe(false);
  });

  test("a ladle is everybody's business, wherever they are", () => {
    const { room, join, pass } = real(12 * 60), a = join(), b = join();
    a.send({ t: "hello", name: "Hana", roomId: "outside", x: ANCHOR.x, y: ANCHOR.y - 1, vw: 20, vh: 20 });
    b.send({ t: "hello", name: "Mari", roomId: "outside", x: 28, y: -20, vw: 20, vh: 20 });
    pass(0.2);
    a.say({ k: "flood", x: ANCHOR.x, y: ANCHOR.y - 1, a: Flood.Ladle });
    pass(0.2);
    expect(b.heard.some((e) => e.k === "flood" && e.a === Flood.Ladle)).toBe(true);
    // And then there is nowhere one cannot go, for a while
    const stands = (x: number, y: number) => (room as unknown as { stands(x: number, y: number, now: number): boolean }).stands(x, y, 1_000_000 + clockAt(0, 720) * 1000 + passed);
    let passed = 400;
    const wet = Array.from({ length: 12 }, (_, i) => ({ x: -4 - i, y: 8 })).find((p) => grid.isWater(p.x, p.y) && !grid.isWalkable(p.x, p.y))!;

    expect(stands(wet.x, wet.y)).toBe(false);
    pass(RISE_MS / 1000);
    passed += RISE_MS;
    expect(stands(wet.x, wet.y)).toBe(true);
  });
});
