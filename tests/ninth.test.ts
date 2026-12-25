/** The middle of the north: the press, and the hall above the stairs. */
import { describe, expect, test } from "bun:test";
import INTERIORS from "../public/content/world/interiors.json";
import { CATCH, GAP, GAP_R, goes, Half, Halves, HALVES_SEC, MEZZANINE } from "../src/shared/halves";
import { Composing, FORME, Lead, LEVER, PICK, PRESSROOM, reads, Verb, WORDS } from "../src/shared/lead";
import { OneRite } from "../src/shared/onerite";
import type { Rite, RoomField } from "../src/shared/oldhall";
import type { ToyKind } from "../src/shared/toys";
import { inside, standsIn } from "./hall";

/** A hall with one thing to do in it, and the thing. */
function only<R extends Rite>(room: string, kind: ToyKind, people: Array<[number, number, number]>, make: (f: RoomField) => R) {
  let rite!: R;
  const h = inside(room, people, (f) => new OneRite(room, kind, (rite = make(f))));
  return { ...h, rite, put: (id: number, p: { x: number; y: number }) => Object.assign(h.souls.find((s) => s.id === id)!, { x: p.x, y: p.y }) };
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
