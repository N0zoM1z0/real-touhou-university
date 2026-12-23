import { describe, expect, test } from "bun:test";
import ENTITIES from "../public/content/world/entities.json";
import { sampleBusAt } from "../src/shared/bus_schedule";
import { Appetite, BITE_REACH, BUSY_FROM, Eat, GONE_SEC, hungry, MOUTHFULS, moonNight, preyNear, What } from "../src/shared/eaten";
import { DESK_REACH, EVERY_SEC, Grade, hornsAt, Mark, Marking, PUT_REACH, THINGS, untilPut } from "../src/shared/hakutaku";
import { fakeMoonOn } from "../src/shared/imperishable";
import { isIndoors } from "../src/shared/presence";
import { KEINE } from "../src/shared/rollcall";
import { BENCHES } from "../src/shared/strays";
import { DISGUISE_BASE, HORNED, lookSprite, type ToyKind } from "../src/shared/toys";
import { ANSWERS, Doors, HOUSE_AT, HOUSES, inVillage, KNOCK_REACH, villageGone } from "../src/shared/village";
import { campus, clockAt, grid, open } from "./campus";

const ask = (k: ToyKind, a = 0, to = 0) => ({ k, x: 0, y: 0, a, to });
const LUNCH = clockAt(1, 14 * 60);
const FULL = clockAt(1, BUSY_FROM);

describe("Her calendar", () => {
  test("one night in three is false, and the next is full", () => {
    const nights = [0, 1, 2, 3, 4, 5].map((d) => moonNight(clockAt(d, 22 * 60)));
    expect(nights).toEqual(["fake", "full", "plain", "fake", "full", "plain"]);
    // Past midnight it is still the same night
    expect(moonNight(clockAt(1, 2 * 60))).toBe("fake");
    expect(moonNight(clockAt(2, 2 * 60))).toBe("full");
  });

  test("she never eats, marks and guards at the same time", () => {
    for (let d = 0; d < 6; d++) for (let m = 0; m < 1440; m += 10) {
      const c = clockAt(d, m);
      expect([d, m, Number(hungry(c)) + Number(hornsAt(c) !== null) + Number(villageGone(c)) <= 1]).toEqual([d, m, true]);
      if (hungry(c) || hornsAt(c) !== null) expect([d, m, isIndoors("keine", m)]).toEqual([d, m, false]);
      if (villageGone(c)) expect(fakeMoonOn(c)).toBe(true);
    }
  });
});

describe("Keine is hungry", () => {
  const outing = () => {
    const h = campus([["keine", KEINE.x, KEINE.y]], [[1, KEINE.x + 1, KEINE.y], [2, KEINE.x + 1, KEINE.y + 1]]);
    return { h, a: new Appetite(h.field), k: h.npcs[0]!, me: h.people[0]!, other: h.people[1]! };
  };

  test("comes along when asked, from nearby, and not in the morning", () => {
    const { h, a, me } = outing();
    a.ask(me, ask("eat", Eat.Point), clockAt(1, 9 * 60), 0);
    expect(h.said).toEqual([]);
    a.ask({ ...me, x: KEINE.x + 6 }, ask("eat", Eat.Point), LUNCH, 0);
    expect(h.said).toEqual([]);
    a.ask(me, ask("eat", Eat.Point), LUNCH, 0);
    expect(h.of(Eat.Point)).toHaveLength(1);
    me.x += 6;
    a.tick(LUNCH, 1000);
    expect(h.errands.get(100)).toEqual({ x: Math.round(me.x), y: me.y });
  });

  test("eats a bench under somebody, once, and gives it back", () => {
    const { h, a, k, me } = outing();
    a.ask(me, ask("eat", Eat.Point), LUNCH, 0);
    const b = BENCHES[0]!;
    Object.assign(k, { x: b.x + 1, y: b.y });
    Object.assign(me, { x: b.x + 2, y: b.y });
    for (const t of [2000, 4000, 6000]) a.ask(me, ask("eat", Eat.Point), LUNCH, t);
    expect(h.of(Eat.Bite).filter((e) => e.to === What.Bench && e.tx === 0)).toHaveLength(1);
    expect(a.greet().some((e) => e.a === Eat.Bite && e.to === What.Bench)).toBe(true);
    a.tick(LUNCH + GONE_SEC + 0.1, 6100);
    expect(a.eaten).toEqual([]);
    expect(h.of(Eat.Back).length).toBeGreaterThan(0);
  });

  test("cannot resist a bus going by", () => {
    const { h, a, k, me } = outing();
    a.ask(me, ask("eat", Eat.Point), LUNCH, 0);
    const p = sampleBusAt(LUNCH, 0);
    Object.assign(k, { x: p.x + 1, y: p.y });
    Object.assign(me, { x: p.x + 2, y: p.y });
    a.tick(LUNCH, 5000);
    expect(h.of(Eat.Bite)[0]).toMatchObject({ to: What.Bus, tx: 0 });
  });

  test("takes a barrow from under its rider, who has it back on getting off", () => {
    const { h, a, k, me, other } = outing();
    a.ask(me, ask("eat", Eat.Point), LUNCH, 0);
    Object.assign(k, { x: 0, y: 5 });
    Object.assign(me, { x: 1, y: 5 });
    Object.assign(other, { x: 2, y: 5 });
    h.riding.add(2);
    a.ask(me, ask("eat", Eat.Point), LUNCH, 2000);
    expect(h.of(Eat.Bite)[0]).toMatchObject({ to: What.Ride, tx: 2 });
    h.riding.delete(2);
    a.tick(LUNCH, 2100);
    expect(a.eaten).toEqual([]);
  });

  test("nothing is within reach of an empty field, and nothing twice", () => {
    expect(preyNear(-60, 60, LUNCH, [], () => false)).toBeNull();
    const b = BENCHES[1]!;
    expect(preyNear(b.x, b.y, LUNCH, [], () => true)).toBeNull();
    expect(BITE_REACH).toBeLessThan(8);
  });

  test("goes home full, and is let go at her desk", () => {
    const { h, a, k, me } = outing();
    a.ask(me, ask("eat", Eat.Point), LUNCH, 0);
    Object.assign(k, { x: 0, y: 5 });
    Object.assign(me, { x: 1, y: 5 });
    a.tick(LUNCH, 81_000);
    expect(h.of(Eat.Home)).toHaveLength(1);
    a.tick(LUNCH, 82_500);
    expect(h.errands.get(100)).toEqual({ x: KEINE.x, y: KEINE.y });
    // Not to be asked again on the way
    a.ask(me, ask("eat", Eat.Point), LUNCH, 82_600);
    expect(h.of(Eat.Point)).toHaveLength(1);
    h.arrive();
    a.tick(LUNCH, 84_000);
    expect(h.errands.size).toBe(0);
    expect(MOUTHFULS).toBeGreaterThan(1);
  });

  test("the real one leaves her desk, and is back at it", () => {
    const o = open(14 * 60);
    const p = o.join();
    p.put(KEINE.x + 1, KEINE.y);
    o.pass(1);
    p.say({ k: "eat", a: Eat.Point });
    o.pass(0.2);
    expect(p.heard.filter((e) => e.k === "eat" && e.a === Eat.Point)).toHaveLength(1);
    p.put(13, -7);
    o.pass(6);
    const keine = [...o.room.npcSystem.npcs.values()].find((n) => n.name === "Dean Keine")!;
    expect(Math.hypot(keine.x - KEINE.x, keine.y - KEINE.y)).toBeGreaterThan(3);
    // Left alone by whoever asked
    p.put(-28, -7);
    o.pass(12);
    expect([keine.x, keine.y]).toEqual([KEINE.x, KEINE.y]);
    expect(o.room.npcSystem.errands.has(keine.id)).toBe(false);
  });
});

describe("The village that was never there", () => {
  const NIGHT = clockAt(0, 22 * 60);

  test("only under the wrong moon, and all three houses of it", () => {
    expect([villageGone(NIGHT), villageGone(clockAt(0, 19 * 60)), villageGone(clockAt(1, 22 * 60)), villageGone(clockAt(1, 3 * 60)), villageGone(clockAt(1, 8 * 60))]).toEqual([true, false, false, true, false]);
    for (const [i, id] of HOUSES.entries()) {
      const e = ENTITIES.find((x) => x.id === id)!;
      expect([id, inVillage(e.x, e.y)]).toEqual([id, true]);
      expect(Math.hypot(e.x - HOUSE_AT[i]!.x, e.y - HOUSE_AT[i]!.y)).toBeLessThan(1);
      // One can stand near enough to knock
      const p = grid.findNearestWalkable(HOUSE_AT[i]!.x, HOUSE_AT[i]!.y - 2, 3)!;
      expect(Math.hypot(p.x - HOUSE_AT[i]!.x, p.y - HOUSE_AT[i]!.y)).toBeLessThan(KNOCK_REACH);
    }
  });

  test("nobody is at home, in five different ways", () => {
    const h = campus([], [[1, HOUSE_AT[0]!.x, HOUSE_AT[0]!.y - 2]]);
    const d = new Doors(h.field), me = h.people[0]!;
    d.ask(me, ask("knock"), clockAt(0, 12 * 60), 0);
    d.ask(me, ask("knock", 0, 1), NIGHT, 0);
    d.ask(me, ask("knock", 0, 9), NIGHT, 0);
    expect(h.said).toEqual([]);
    for (let i = 0; i < ANSWERS + 1; i++) {
      d.ask(me, ask("knock"), NIGHT, i * 1000);
      d.ask(me, ask("knock"), NIGHT, i * 1000 + 100);
    }
    expect(h.said.map((e) => e.k === "knock" && e.a)).toEqual([0, 1, 2, 3, 4, 0]);
    d.ask(me, ask("knock"), NIGHT, 200_000);
    expect(h.said.at(-1)).toMatchObject({ a: 0 });
  });
});

describe("Full moon", () => {
  const night = () => {
    const h = campus([["keine", KEINE.x, KEINE.y], ["reimu", KEINE.x + 3, KEINE.y]], [[1, KEINE.x + 2, KEINE.y], [2, KEINE.x + 40, KEINE.y], [3, KEINE.x - 2, KEINE.y]]);
    return { h, m: new Marking(h.field), me: h.people[0]! };
  };

  test("horns are not for sale", () => {
    expect(HORNED).toBeLessThan(DISGUISE_BASE);
    expect(lookSprite([], HORNED)).toBe("characters/keine_moon.png");
    expect(untilPut(clockAt(2, BUSY_FROM + 30))).toBeNull();
    expect(untilPut(FULL + 1)).toBeCloseTo(EVERY_SEC - 1, 3);
  });

  test("everything goes back under whoever is standing about, and lets them down", () => {
    const { h, m } = night();
    h.riding.add(3);
    m.tick(FULL + EVERY_SEC - 1, 0);
    expect(h.said).toEqual([]);
    m.tick(FULL + EVERY_SEC + 0.1, 1000);
    // Not her, not somebody at the other end of the campus, not somebody on a bicycle
    expect([...m.up.keys()].sort()).toEqual([1, 101]);
    for (const e of h.of(Mark.Under)) expect(THINGS[e.k === "mark" ? e.to! : -1]).toBeDefined();
    expect(h.lifted.has(101)).toBe(true);
    m.tick(FULL + EVERY_SEC + 0.2, 1100);
    expect(h.of(Mark.Under)).toHaveLength(2);
    m.tick(FULL + EVERY_SEC + 10, 11_000);
    expect([m.up.size, h.lifted.size, h.of(Mark.Down).length]).toEqual([0, 0, 2]);
  });

  test("one can climb down, and leaving counts", () => {
    const { h, m, me } = night();
    m.tick(FULL + 1, 0);
    m.tick(FULL + EVERY_SEC + 0.1, 1000);
    m.ask(me, ask("mark", Mark.Down), FULL + EVERY_SEC + 1, 1500);
    expect(m.up.has(1)).toBe(false);
    expect(m.up.has(3)).toBe(true);
    m.left(3);
    expect(m.up.has(3)).toBe(false);
    expect(h.of(Mark.Down)).toHaveLength(2);
  });

  test("never more than one bookshop", () => {
    const h = campus([["keine", KEINE.x, KEINE.y]], Array.from({ length: 13 }, (_, i) => [i + 1, KEINE.x + 1, KEINE.y] as [number, number, number]));
    for (let round = 1; round < 6; round++) {
      const m = new Marking(h.field);
      h.said.length = 0;
      m.tick(FULL + EVERY_SEC * round - 1, 0);
      m.tick(FULL + EVERY_SEC * round + 0.1, 0);
      expect(m.up.size).toBe(13);
      expect([...m.up.values()].filter((u) => u.thing === THINGS.length - 1).length).toBeLessThan(2);
    }
    expect(PUT_REACH).toBeLessThan(20);
  });

  test("homework is marked twice, and then there are the horns", () => {
    const { h, m, me } = night();
    for (const t of [0, 100, 3000, 6000]) m.ask(me, ask("mark", Mark.Hand), FULL + 1, t);
    expect(h.of(Mark.Hand)).toHaveLength(2);
    for (const e of h.of(Mark.Hand)) expect([Grade.Flower, Grade.Triangle, Grade.Tick]).toContain((e as { to: number }).to);
    expect(h.of(Mark.Horns)).toHaveLength(1);
    m.ask({ ...me, x: KEINE.x + DESK_REACH + 1 }, ask("mark", Mark.Hand), FULL + 1, 60_000);
    m.ask(me, ask("mark", Mark.Hand), clockAt(2, BUSY_FROM + 10), 60_000);
    expect(h.said).toHaveLength(3);
  });
});
