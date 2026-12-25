import { describe, expect, test } from "bun:test";
import { Bookshop, SHOP } from "../src/shared/bookshop";
import { FACED_SEC, STAMPS, Wet, WetInk } from "../src/shared/ink";
import { gradeOf, Ink, MARK, outBy, pack, Print, TUBS, unpack, WET_SEC } from "../src/shared/print";
import { Library, LOAN_MS, NOVELS, SENTENCES, Tale, TALE_SEC, TWISTS } from "../src/shared/tale";
import { ALL, SAYS, START, TWISTS as WHAT } from "../src/client/tale_lines";
import { campus, open } from "./campus";
import { inside, standsIn } from "./hall";

function reading(people: Array<[number, number, number]>) {
  const h = campus([["cirno", 1, 1]], people), g = new Library(h.field);
  let now = 10_000;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.1) g.tick((now += 100)); };
  return {
    h, g, pass, borrow: (i: number) => g.borrow({ ...h.people[i]!, ...NOVELS }, now),
    ask: (i: number, a: number, to = 0, more = {}) => g.ask(h.people[i]!, { k: "tale", x: 0, y: 0, a, to, ...more }, now),
  };
}

describe("The narrator", () => {
  test("the sentences are where the numbers say, and every turn of the plot has one", () => {
    expect(ALL).toHaveLength(SENTENCES);
    expect(WHAT).toHaveLength(TWISTS);
    for (const s of Object.keys(SAYS) as Array<keyof typeof SAYS>) expect(ALL[START[s]]).toBe(SAYS[s][0]);
    // Nobody is anything but “they”, whoever they are
    for (const s of [...ALL, ...WHAT.map((w) => w.line)]) expect(s).not.toMatch(/\b(he|she|him|her|his|hers)\b/i);
  });

  test("one needs the book, and gives it back", () => {
    const r = reading([[1, 0, 0]]);
    r.ask(0, Tale.Open);
    expect(r.h.said).toHaveLength(0);
    r.borrow(0);
    expect(r.h.answers).toMatchObject([{ a: Tale.Borrow, id: 1 }]);
    r.ask(0, Tale.Open);
    expect(r.h.of(Tale.Open)).toMatchObject([{ id: 1, to: 0, at: TALE_SEC }]);
    r.pass(TALE_SEC + 1);
    expect(r.h.of(Tale.Shut)).toMatchObject([{ id: 1, to: 1 }]);
    r.ask(0, Tale.Open);
    expect(r.h.of(Tale.Open)).toHaveLength(1);
  });

  test("a friend reads: only they say what happens, both may say what is", () => {
    const r = reading([[1, 0, 0], [2, 2, 0], [3, 3, 0]]);
    r.borrow(0);
    r.ask(0, Tale.Open, 2);
    expect(r.h.of(Tale.Open)).toMatchObject([{ id: 2, to: 1 }]);
    r.ask(1, Tale.Twist, 3);
    r.ask(2, Tale.Twist, 3);
    r.ask(2, Tale.Say, 3);
    expect(r.h.of(Tale.Twist)).toHaveLength(0);
    r.ask(0, Tale.Twist, 3, { tx: 90, ty: Number.NaN });
    expect(r.h.of(Tale.Twist)).toMatchObject([{ id: 2, to: 3, tx: 1, ty: 0 }]);
    r.ask(0, Tale.Twist, 4);
    expect(r.h.of(Tale.Twist)).toHaveLength(1);
    r.ask(1, Tale.Say, 5, { tx: 7 });
    expect(r.h.of(Tale.Say)).toMatchObject([{ id: 2, to: 5, tx: 7 }]);
    r.pass(1);
    r.ask(0, Tale.Say, SENTENCES);
    r.ask(0, Tale.Say, -1);
    r.pass(4);
    r.ask(0, Tale.Twist, TWISTS);
    expect(r.h.said).toHaveLength(3);
    // Whoever it is about may close it
    r.ask(1, Tale.Shut);
    expect(r.h.of(Tale.Shut)).toMatchObject([{ id: 2, to: 0 }]);
  });

  test("not about residents, nor from the other end of the campus, nor about two at once", () => {
    const r = reading([[1, 0, 0], [2, 20, 0]]);
    r.borrow(0);
    r.ask(0, Tale.Open, 100);
    r.ask(0, Tale.Open, 2);
    expect(r.h.said).toHaveLength(0);
    r.ask(0, Tale.Open);
    r.borrow(0);
    r.ask(0, Tale.Open);
    expect(r.h.of(Tale.Open)).toHaveLength(1);
  });

  test("it ends when either of them goes, and a book is due back", () => {
    const r = reading([[1, 0, 0], [2, 2, 0]]);
    r.borrow(0);
    r.ask(0, Tale.Open, 2);
    r.g.left(1);
    expect(r.h.of(Tale.Shut)).toHaveLength(1);
    r.borrow(1);
    r.pass(LOAN_MS / 1000 + 1);
    expect(r.g.out.size).toBe(0);
  });
});

function shop(people: Array<[number, number, number]>) {
  const hung: number[][] = [], wet: number[] = [];
  const h = inside(SHOP, people, (f) => new Bookshop({ ...f, wet: (_s, ink) => void wet.push(ink), hang: (l) => void hung.push(l) }));
  const at = (id: number, x: number, y: number) => Object.assign(h.souls.find((s) => s.id === id)!, { x, y });
  const dip = (id: number, ink: number) => {
    at(id, TUBS[ink]!.x, TUBS[ink]!.y);
    h.ask(id, { k: "print", a: Print.Dip });
  };
  const flop = (id: number, dx = 0, dy = 0, tilt = 0) => {
    at(id, MARK.x + dx, MARK.y + dy);
    h.pass(0.7);
    h.ask(id, { k: "print", a: Print.Flop, tx: tilt });
  };
  return { ...h, hung, wet, dip, flop };
}

describe("A print in four colours", () => {
  test("one can stand at every tub, and on the mark", () => {
    const free = standsIn(SHOP);
    for (const p of [...TUBS, MARK]) expect(free(p.x, p.y)).toBe(true);
  });

  test("four on the same spot are a picture of the first, and it hangs outside", () => {
    const h = shop([[3, 9, 9], [4, 9, 9]]);
    h.dip(3, Ink.Blue);
    h.flop(3, 0.5);
    h.dip(4, Ink.Black);
    h.flop(4, 0.5);
    for (const ink of [Ink.Yellow, Ink.Red]) {
      h.dip(3, ink);
      h.flop(3, 0.5);
    }
    // All of them half a tile out, so none of them is
    expect(h.of("print", Print.Done)).toMatchObject([{ to: 0, tx: 0 }]);
    expect(unpack(h.hung[0]!)).toMatchObject({ skin: 3, plates: [{ dx: 16, dy: 0 }, { dx: 16 }, { dx: 16 }, { dx: 16 }] });
    expect(h.wet).toEqual([Ink.Blue, Ink.Black, Ink.Yellow, Ink.Red]);
    h.pass(7);
    expect(h.of("print", Print.Clean)).toHaveLength(1);
    expect(h.s.press.skin).toBe(-1);
  });

  test("dry people print nothing, nor does anybody beside the sheet; twice is allowed", () => {
    const h = shop([[1, 9, 9]]);
    h.flop(1);
    expect(h.of("print", Print.Flop)).toHaveLength(0);
    h.dip(1, Ink.Red);
    h.flop(1, 6);
    expect(h.of("print", Print.Flop)).toHaveLength(0);
    h.flop(1, 2);
    h.flop(1, 0.1);
    expect(h.of("print", Print.Flop)).toHaveLength(2);
    expect(h.s.press.plates.filter(Boolean)).toHaveLength(1);
    h.pass(WET_SEC);
    h.flop(1);
    expect(h.of("print", Print.Flop)).toHaveLength(2);
  });

  test("one comes down between the tiles, and near where one is", () => {
    const h = shop([[1, 9, 9]]);
    h.dip(1, Ink.Red);
    h.flop(1);
    h.pass(0.7);
    h.ask(1, { k: "print", a: Print.Flop, x: MARK.x + 0.4, y: MARK.y - 0.2 });
    h.pass(0.7);
    h.ask(1, { k: "print", a: Print.Flop, x: MARK.x + 3, y: MARK.y });
    expect(h.of("print", Print.Flop).map((e) => [e.tx, e.ty])).toEqual([[0, 0], [13, 6], [0, 0]]);
  });

  test("how good it is", () => {
    const p = (dx: number, tilt = 0) => ({ dx, dy: 0, tilt });
    expect(gradeOf(outBy([p(0), p(1), p(0), p(1)]))).toBe(0);
    expect(gradeOf(outBy([p(0), p(60), p(-60), p(0, 0.3)]))).toBe(3);
    const l = pack(5, [p(-12, -0.2), null, p(4), null]);
    expect(l.every((n) => n >= 0)).toBe(true);
    expect(unpack(l)).toEqual({ skin: 5, plates: [{ dx: -12, dy: 0, tilt: -0.2 }, null, { dx: 4, dy: 0, tilt: 0 }, null] });
  });
});

describe("Not dry yet", () => {
  const wall = { x: 8, y: -11 };
  function dripping() {
    const h = campus([["cirno", 8.6, -13]], [[1, 8, -12.2]]), g = new WetInk(h.field);
    let now = 10_000;
    return { h, g, dip: () => g.dip(h.people[0]!, Ink.Red, now), pass: (sec: number) => g.tick((now += sec * 1000)), ask: (a: number, more = {}) => g.ask(h.people[0]!, { k: "ink", x: 0, y: 0, a, ...more }, now) };
  }

  test("a face on a wall, a face on a face, and nothing where there is no wall", () => {
    const d = dripping();
    expect(d.h.field.open(wall.x, wall.y)).toBe(false);
    d.ask(Wet.Wall, wall);
    expect(d.h.said).toHaveLength(0);
    d.dip();
    d.pass(0.1);
    expect(d.h.of(Wet.Is)).toMatchObject([{ id: 1, to: Ink.Red }]);
    d.ask(Wet.Wall, wall);
    d.pass(1);
    d.ask(Wet.Wall, { x: 8, y: -13 });
    d.ask(Wet.Wall, { x: 30, y: 30 });
    expect(d.h.of(Wet.Wall)).toMatchObject([{ ...wall, to: Ink.Red }]);
    d.ask(Wet.Face, { to: 100 });
    d.pass(1);
    d.ask(Wet.Face, { to: 100 });
    expect(d.h.of(Wet.Face)).toMatchObject([{ id: 1, to: 100, tx: Ink.Red, at: FACED_SEC }]);
  });

  test("it dries, and walls do not remember everybody", () => {
    const d = dripping();
    for (let i = 0; i < STAMPS + 8; i++) {
      d.dip();
      d.ask(Wet.Wall, wall);
    }
    expect(d.g.walls).toHaveLength(STAMPS);
    d.pass(WET_SEC + 1);
    d.pass(1);
    d.ask(Wet.Wall, wall);
    expect(d.g.walls).toHaveLength(STAMPS);
    d.pass(400);
    expect(d.g.walls).toHaveLength(0);
  });
});

test("in the real shop, the book is on its table", () => {
  const h = open(720), me = h.join();
  me.send({ t: "hello", name: "Hana", roomId: SHOP, x: NOVELS.x, y: NOVELS.y - 1, vw: 20, vh: 20 });
  h.pass(0.2);
  expect(me.s.roomId).toBe(SHOP);
  me.say({ k: "tale", a: Tale.Borrow });
  h.pass(0.2);
  expect(me.heard.filter((e) => e.k === "tale")).toHaveLength(1);
});
