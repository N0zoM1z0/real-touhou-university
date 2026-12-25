/** Last year's you: what is kept, for how long, and who else gets to see it. */
import { describe, expect, test } from "bun:test";
import { encodeLetter } from "../src/shared/keepsake";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { ASLEEP, due, JAR, type Left, Leftovers, packed, Past, recall, unpacked } from "../src/shared/past";
import { Season } from "../src/shared/season";
import { campus, grid, open } from "./campus";

const code = encodeLetter({ name: "Renko", skin: 3, path: [0, 0, 0, 5, 0, 0, 10, 0, 0], acts: [] });
const left = (o: Partial<Left> = {}): Left => ({ year: 2026, x: 3, y: 4, code, jar: true, looked: 14, word: 1, beside: "Cirno", ...o });

describe("last year's you", () => {
  test("is there again after a reload, and nonsense is not", () => {
    expect(recall(JSON.stringify([left()]))).toEqual([left()]);
    expect(recall(JSON.stringify([left({ code: "" })])).length).toBe(1);
    expect(recall(JSON.stringify([left({ code: "nonsense" }), { year: "soon" }, null, left({ looked: -1 })]))).toEqual([]);
    expect(recall("{")).toEqual([]);
  });

  test("fits on a lid, without whoever was standing next to them", () => {
    expect(packed(left())).not.toContain("Cirno");
    expect(unpacked(packed(left()))).toEqual(left({ ...JAR, beside: "" }));
    expect(["", "2026", "2026.9.1.x", `99.1.1.${code}`, "2026.1.1.<b>"].map(unpacked)).toEqual([null, null, null, null, null]);
  });

  test("keeps until the next 31 December, and no longer", () => {
    const on = (year: number, month: number, day: number) => due(left(), { year, month, day });
    expect([on(2026, 12, 31), on(2027, 1, 1), on(2027, 4, 9), on(2027, 12, 30), on(2027, 12, 31), on(2028, 1, 2)]).toEqual([false, false, false, false, true, true]);
  });

  test("can be seen by others, and led away by whoever is close", () => {
    const c = campus([], [[1, 0, 0], [2, 2, 0], [3, 30, 0]]), l = new Leftovers(c.field, () => Season.NewYear);
    l.ask(c.field.at(1)!, { k: "past", x: 0, y: 0, a: Past.At, tx: 1, ty: 0, to: 0 }, 1000);
    expect(c.said.at(-1)).toMatchObject({ id: 1, x: 1, a: Past.At });
    for (const id of [3, 1, 2]) l.ask(c.field.at(id)!, { k: "past", x: 0, y: 0, a: Past.Take, to: 1 }, 1000);
    expect(c.answers).toMatchObject([{ id: 2, a: Past.Take, to: 1 }]);
    l.ask(c.field.at(1)!, { k: "past", x: 0, y: 0, a: Past.At, tx: 300, ty: 0 }, 5000);
    expect(l.greet()[0]!.x).toBe(1);
    l.left(1);
    expect(l.greet()).toEqual([]);
    expect(c.said.at(-1)).toMatchObject({ a: Past.Gone });
  });

  test("stands where there is room, and so does the jar", () => {
    const { posts } = (open(600).room as unknown as { games: { legs: { f: { posts(): Array<{ x: number; y: number }> } } } }).games.legs.f;
    for (const p of [JAR, ASLEEP]) {
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) expect(grid.isWalkable(p.x + a, p.y + b)).toBe(true);
      for (const d of [...INTERIOR_DOORS.map((i) => i.returnDoor), ...posts()]) expect(Math.hypot(d.x - p.x, d.y - p.y)).toBeGreaterThan(2);
    }
  });
});
