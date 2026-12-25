import { describe, expect, test } from "bun:test";
import { ALTAR, God, Kami, KAMI_SEC, MOST } from "../src/shared/kami";
import { hall } from "./hall";

const clap = (h: ReturnType<typeof hall>, id: number, properly = 1) => h.ask(id, { k: "kami", a: Kami.Clap, to: properly });
/** As often as it takes until that one comes, with everybody else out of the way. */
const until = (h: ReturnType<typeof hall>, god: God) => {
  for (let i = 0; i < 40; i++) {
    clap(h, 1);
    if (h.s.kami.up.get(1)?.god === god) return;
    h.ask(1, { k: "kami", a: Kami.Home, to: 1 });
  }
  throw new Error("nobody came");
};
const AT: [number, number, number] = [1, ALTAR.x, ALTAR.y];

describe("Clapping at the altar", () => {
  test("somebody comes, everybody is told, and it goes home by itself", () => {
    const h = hall([AT, [2, 2, 2]]);
    clap(h, 1);
    const [came] = h.of("kami", Kami.In);
    expect(came).toMatchObject({ id: 1, at: KAMI_SEC });
    expect(came!.to).not.toBe(God.Shion);
    h.pass(KAMI_SEC + 1);
    expect(h.of("kami", Kami.Out)).toMatchObject([{ id: 1, to: 0 }]);
    expect(h.s.kami.busy).toBe(false);
  });

  test("never the same one twice in a row, and all of them sooner or later", () => {
    const h = hall([AT]);
    const seen: number[] = [];
    for (let i = 0; i < 60; i++) {
      clap(h, 1);
      seen.push(h.s.kami.up.get(1)!.god);
      h.ask(1, { k: "kami", a: Kami.Home, to: 1 });
    }
    expect(seen.some((g, i) => i > 0 && g === seen[i - 1])).toBe(false);
    expect([...new Set(seen)].sort()).toEqual([God.Uzume, God.Kanayama, God.Sumiyoshi, God.Thunder, God.Suwako]);
  });

  test("done badly it is always the same one, and people near her slip", () => {
    const h = hall([AT, [2, ALTAR.x + 1.5, ALTAR.y], [3, 2, 2]]);
    clap(h, 1, 0);
    expect(h.of("kami", Kami.In)).toMatchObject([{ to: God.Shion }]);
    h.pass(4);
    const trips = h.of("kami", Kami.Trip);
    expect(trips.length).toBeGreaterThan(0);
    expect(trips.every((e) => e.id === 2)).toBe(true);
  });

  test("dancing is catching, but only from close by", () => {
    const h = hall([AT, [2, ALTAR.x + 1, ALTAR.y], [3, 2, 2]]);
    until(h, God.Uzume);
    h.pass(2);
    expect(h.of("kami", Kami.Caught)).toMatchObject([{ id: 2 }]);
  });

  test("thunder goes off when touched, and needs a moment", () => {
    const h = hall([AT, [2, ALTAR.x + 0.8, ALTAR.y]]);
    until(h, God.Thunder);
    h.pass(1);
    expect(h.of("kami", Kami.Zap)).toMatchObject([{ id: 2, to: 1, tx: 1, ty: 0 }]);
    h.pass(1);
    expect(h.of("kami", Kami.Zap)).toHaveLength(2);
  });

  test("a friend can see it out, from close by; so can Reimu", () => {
    const h = hall([AT, [2, 2, 2]]);
    clap(h, 1);
    h.ask(2, { k: "kami", a: Kami.Home, to: 1 });
    expect(h.of("kami", Kami.Out)).toHaveLength(0);
    Object.assign(h.souls[1]!, { x: ALTAR.x + 1, y: ALTAR.y });
    h.ask(2, { k: "kami", a: Kami.Home, to: 1 });
    expect(h.of("kami", Kami.Out)).toMatchObject([{ id: 1, to: 1, tx: 2 }]);
    clap(h, 1);
    h.her.at = { x: ALTAR.x, y: ALTAR.y - 1 };
    h.pass(4);
    expect(h.of("kami", Kami.Out)[1]).toMatchObject({ id: 1, to: 2 });
  });

  test("by oneself, only in front of the altar", () => {
    const h = hall([AT]);
    clap(h, 1);
    Object.assign(h.souls[0]!, { x: 3, y: 2 });
    h.ask(1, { k: "kami", a: Kami.Home, to: 1 });
    expect(h.s.kami.busy).toBe(true);
    Object.assign(h.souls[0]!, { x: ALTAR.x, y: ALTAR.y });
    h.ask(1, { k: "kami", a: Kami.Home, to: 1 });
    expect(h.s.kami.busy).toBe(false);
  });

  test("a few at once, all different, and nobody stays when they leave", () => {
    const h = hall([1, 2, 3, 4].map((id) => [id, ALTAR.x, ALTAR.y]));
    for (const id of [1, 2, 3, 4]) clap(h, id);
    expect(h.s.kami.up.size).toBe(MOST);
    expect(new Set([...h.s.kami.up.values()].map((v) => v.god)).size).toBe(MOST);
    expect(h.s.greet(h.now()).filter((e) => e.k === "kami")).toHaveLength(MOST);
    h.s.left(2, h.now());
    expect(h.s.kami.up.has(2)).toBe(false);
  });
});
