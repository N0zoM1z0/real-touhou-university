import { describe, expect, test } from "bun:test";
import { cardAt, CARDS, DECK, DIVE, Karuta, LECTERN, LINES } from "../src/shared/karuta";
import { WEAPONS as WITH, HOURS as AT, MOTIVES as WHY } from "../src/client/novel_lines";
import { CAST, caseOf, CONFESS_MS, COUNT, DARK_MS, DESK, HOURS, MOTIVES, Novel, NOVEL_SEC, TRIES, WEAPONS } from "../src/shared/novel";
import { CLASSROOM, LONG_ONE, Terakoya } from "../src/shared/terakoya";
import { CARDS as SAID, NAMES } from "../src/client/karuta_lines";
import { inside, standsIn } from "./hall";

type People = Array<[number, number, number]>;
const free = standsIn(CLASSROOM);

function school(people: People) {
  const flung: number[] = [];
  const h = inside(CLASSROOM, people, (f) => new Terakoya({ ...f, fling: (by) => void flung.push(by.id) }));
  const at = (id: number, x: number, y: number) => Object.assign(h.souls.find((s) => s.id === id)!, { x, y });
  return { ...h, flung, at };
}

function table(people: People) {
  const h = school(people);
  h.at(people[0]![0], LECTERN.x, LECTERN.y);
  h.ask(people[0]![0], { k: "karuta", a: Karuta.Deal });
  const { cards } = h.s;
  /** From just south of a card, onto it. */
  const onto = (id: number, slot: number) => {
    const p = cardAt(slot);
    h.at(id, p.x, p.y - 1.4);
    h.pass(0.8);
    h.ask(id, { k: "karuta", a: Karuta.Dive, tx: p.x, ty: p.y + 9 });
  };
  /** Until a line is read that is (or is not) on the floor. */
  const until = (here: boolean) => {
    for (let i = 0; i < 4000 && !(cards.read && cards.floor.includes(cards.read.who) === here); i++) h.pass(0.07);
    return cards.floor.indexOf(cards.read?.who ?? -2);
  };
  return { ...h, cards, onto, until };
}

describe("Karuta", () => {
  test("every card is where one can stand, and out of reach of the next", () => {
    for (let i = 0; i < CARDS; i++) {
      const p = cardAt(i);
      expect(free(Math.round(p.x), Math.round(p.y))).toBe(true);
      for (let j = 0; j < i; j++) expect(Math.hypot(p.x - cardAt(j).x, p.y - cardAt(j).y)).toBeGreaterThan(1.8);
    }
    expect(new Set(DECK).size).toBe(DECK.length);
    // Everybody has three lines, nobody says anybody else's, and nobody gives themselves away
    expect([SAID.length, NAMES.length]).toEqual([DECK.length, DECK.length]);
    expect(new Set(SAID.flat()).size).toBe(DECK.length * LINES);
    SAID.forEach((said, i) => said.forEach((s) => expect(s).not.toContain(NAMES[i]!)));
  });

  test("the right card is theirs, and goes out through the door", () => {
    const h = table([[1, 0, 0], [2, 3, 9]]);
    expect(h.of("karuta", Karuta.Deal)[0]!.list).toHaveLength(CARDS);
    const slot = h.until(true);
    expect(h.cards.read!.line).toBeLessThan(LINES);
    h.onto(1, slot);
    expect(h.of("karuta", Karuta.Took)).toMatchObject([{ id: 1, to: slot }]);
    expect(h.flung).toEqual([1]);
    expect(h.cards.won.get(1)).toBe(1);
    const dive = h.of("karuta", Karuta.Dive)[0]!;
    expect(Math.hypot(dive.tx! - dive.x, dive.ty! - dive.y)).toBeLessThan(DIVE + 0.15);
  });

  test("the wrong one, and one sits out the rest of the line", () => {
    const h = table([[1, 0, 0]]);
    const slot = h.until(true);
    h.onto(1, (slot + 5) % CARDS);
    expect(h.of("karuta", Karuta.Foul)).toMatchObject([{ id: 1, to: (slot + 5) % CARDS }]);
    h.onto(1, slot);
    expect(h.of("karuta", Karuta.Took)).toHaveLength(0);
  });

  test("some lines are nobody's on the floor", () => {
    const h = table([[1, 0, 0]]);
    expect(h.until(false)).toBe(-1);
    h.onto(1, h.cards.floor.findIndex((c) => c >= 0));
    expect(h.of("karuta", Karuta.Foul)).toHaveLength(1);
    h.pass(8);
    expect(h.of("karuta", Karuta.Dead)).toHaveLength(1);
  });

  test("whoever is in the way is bowled over", () => {
    const h = table([[1, 0, 0], [2, 8, 6], [3, 8, 9]]);
    h.at(1, 6, 6);
    h.ask(1, { k: "karuta", a: Karuta.Dive, tx: 12, ty: 6 });
    expect(h.of("karuta", Karuta.Bowled).map((e) => e.id)).toEqual([2]);
  });

  test("somebody with a pointer is quicker in the end, and it is over by itself", () => {
    const h = table([[1, 0, 0]]);
    h.in.akyuu = { x: 17, y: 6 };
    h.pass(200);
    expect(h.of("karuta", Karuta.Took).length).toBe(CARDS);
    expect(h.of("karuta", Karuta.Took).every((e) => e.id === 0 && e.at === 1)).toBe(true);
    expect(h.of("karuta", Karuta.Over)).toMatchObject([{ list: [] }]);
    expect(h.cards.busy).toBe(false);
  });

  test("late arrivals see what is left; an empty hall puts it all away", () => {
    const h = table([[1, 0, 0]]);
    h.until(true);
    expect(h.s.greet(h.now()).map((e) => e.a)).toEqual([Karuta.Deal, Karuta.Read]);
    h.souls.length = 0;
    h.pass(0.2);
    expect(h.cards.busy).toBe(false);
  });
});

function evening(people: People) {
  const h = school(people);
  h.at(people[0]![0], DESK.x, DESK.y);
  h.ask(people[0]![0], { k: "novel", a: Novel.Dark });
  h.pass(DARK_MS / 1000 + 0.2);
  const { novel } = h.s;
  const seat = (to: number) => {
    const id = novel.suspects[to]!;
    return id < 0 ? CAST[-1 - id]! : h.souls.find((s) => s.id === id)!;
  };
  const go = (id: number, a: Novel, to: number) => {
    const p = seat(to);
    h.at(id, p.x, p.y - 1);
    h.ask(id, { k: "novel", a, to });
  };
  return { ...h, novel, go, culprit: () => caseOf(novel.seed, novel.suspects.length).culprit };
}

describe("Whoever is pointed at confesses", () => {
  test("there is room for all of them, and for the desk", () => {
    for (const p of [...CAST, COUNT, DESK, LONG_ONE]) if (p !== LONG_ONE) expect(free(Math.round(p.x), Math.round(p.y))).toBe(true);
  });

  test("exactly one of them has it right", () => {
    expect([WITH.length, AT.length, WHY.length]).toEqual([WEAPONS, HOURS, MOTIVES]);
    for (let seed = 0; seed < 400; seed++) for (const n of [4, 7]) {
      const c = caseOf(seed, n), right = c.said.map((s) => s.weapon === c.truth.weapon && s.hour === c.truth.hour);
      expect(right.filter(Boolean)).toHaveLength(1);
      expect(right[c.culprit]).toBe(true);
    }
  });

  test("alone, it is the Count; in company it is somebody else than whoever reads", () => {
    const alone = evening([[1, 0, 0]]);
    expect(alone.of("novel", Novel.Body)).toMatchObject([{ id: 0, list: [-1, -2, -3, -4] }]);
    const two = evening([[1, 0, 0], [2, 9, 3]]);
    expect(two.of("novel", Novel.Body)).toMatchObject([{ id: 2, list: [-1, -2, -3, -4] }]);
    // The dead do not point
    two.go(2, Novel.Point, 0);
    expect(two.of("novel", Novel.Point)).toHaveLength(0);
    two.ask(2, { k: "novel", a: Novel.Up });
    expect(two.of("novel", Novel.Over)).toMatchObject([{ to: 4 }]);
  });

  test("with three, the living two are suspects as well, and neither can point at themselves", () => {
    const h = evening([[1, 0, 0], [2, 9, 3], [3, 4, 3]]), dead = h.novel.body, other = [2, 3].find((i) => i !== dead)!;
    expect(h.novel.suspects).toEqual([-1, -2, -3, -4, 1, other]);
    h.go(1, Novel.Point, 4);
    expect(h.of("novel", Novel.Point)).toHaveLength(0);
    h.go(1, Novel.Point, 5);
    expect(h.of("novel", Novel.Point)).toMatchObject([{ id: 1, to: 5 }]);
  });

  test("first the confession, one at a time, and then the arrest", () => {
    const h = evening([[1, 0, 0]]), who = h.culprit();
    h.go(1, Novel.Arrest, who);
    expect(h.of("novel", Novel.Arrest)).toHaveLength(0);
    h.go(1, Novel.Point, who);
    h.go(1, Novel.Point, (who + 1) % 4);
    expect(h.of("novel", Novel.Point)).toMatchObject([{ id: 1, to: who }]);
    h.pass(CONFESS_MS / 1000 + 0.1);
    h.go(1, Novel.Arrest, who);
    expect(h.of("novel", Novel.Arrest)).toMatchObject([{ to: who, tx: 1 }]);
    expect(h.of("novel", Novel.Over)).toMatchObject([{ to: 1, tx: who }]);
    expect(h.novel.busy).toBe(false);
  });

  test("wrong twice, and the book is shut; left alone, it ends as well", () => {
    const h = evening([[1, 0, 0]]), wrong = [0, 1, 2, 3].filter((i) => i !== h.culprit());
    for (const i of wrong.slice(0, TRIES)) {
      h.go(1, Novel.Point, i);
      h.pass(CONFESS_MS / 1000 + 0.1);
      h.go(1, Novel.Arrest, i);
    }
    expect(h.of("novel", Novel.Over)).toMatchObject([{ to: 2 }]);
    const idle = evening([[1, 0, 0]]);
    idle.pass(NOVEL_SEC + 1);
    expect(idle.of("novel", Novel.Over)).toMatchObject([{ to: 3 }]);
  });

  test("not in the middle of a game of karuta", () => {
    const h = table([[1, 0, 0]]);
    h.at(1, DESK.x, DESK.y);
    h.ask(1, { k: "novel", a: Novel.Dark });
    expect(h.of("novel", Novel.Dark)).toHaveLength(0);
  });
});
