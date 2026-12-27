import { describe, expect, test } from "bun:test";
import { EDGES, fit, LEAST, pull } from "../src/client/tty/box";

const view = { w: 1000, h: 700 }, box = { x: 100, y: 200, w: 500, h: 300 };

describe("the terminal's box, moved and pulled at", () => {
  test("moved, it stays the size it was and does not leave the window", () => {
    expect(pull(box, "move", 50, -20, view)).toEqual({ x: 150, y: 180, w: 500, h: 300 });
    expect(pull(box, "move", 5000, 5000, view)).toEqual({ x: 500, y: 400, w: 500, h: 300 });
    expect(pull(box, "move", -5000, -5000, view)).toEqual({ x: 0, y: 0, w: 500, h: 300 });
  });

  test("an edge takes its own side with it and leaves the one across alone", () => {
    expect(pull(box, "e", 40, 99, view)).toEqual({ ...box, w: 540 });
    expect(pull(box, "s", 99, 40, view)).toEqual({ ...box, h: 340 });
    expect(pull(box, "w", -40, 99, view)).toEqual({ ...box, x: 60, w: 540 });
    expect(pull(box, "n", 99, -40, view)).toEqual({ ...box, y: 160, h: 340 });
    expect(pull(box, "nw", 10, 20, view)).toEqual({ x: 110, y: 220, w: 490, h: 280 });
    expect(pull(box, "se", 10, 20, view)).toEqual({ ...box, w: 510, h: 320 });
  });

  test("pulled however far, it is neither lost nor too small to read", () => {
    for (const e of EDGES) {
      for (const [dx, dy] of [[9999, 9999], [-9999, -9999], [9999, -9999], [-9999, 9999]] as const) {
        const b = pull(box, e, dx, dy, view);
        expect(b.w).toBeGreaterThanOrEqual(LEAST.w);
        expect(b.h).toBeGreaterThanOrEqual(LEAST.h);
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.y).toBeGreaterThanOrEqual(0);
        expect(b.x + b.w).toBeLessThanOrEqual(view.w);
        expect(b.y + b.h).toBeLessThanOrEqual(view.h);
        // The side across from the one that is held has not moved
        if (e === "w") expect(b.x + b.w).toBe(box.x + box.w);
        if (e === "n") expect(b.y + b.h).toBe(box.y + box.h);
      }
    }
  });

  test("a window smaller than what was kept shows all of it anyway", () => {
    expect(fit({ x: 600, y: 500, w: 900, h: 600 }, { w: 390, h: 600 })).toEqual({ x: 0, y: 0, w: 390, h: 600 });
    expect(fit(box, { w: 200, h: 100 })).toEqual({ x: 0, y: 0, w: 200, h: 100 });
  });
});
