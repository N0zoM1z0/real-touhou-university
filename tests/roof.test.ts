import { describe, expect, test } from "bun:test";
import { CREAK_MS, MIDDLE, PILLAR, Roof, ROOF_SEC, STUCK_MS, PATCHES } from "../src/shared/roof";
import { hall } from "./hall";
import { open } from "./campus";
import { CUSHION, Pray } from "../src/shared/prayer";

const start = (n = 1) => {
  const h = hall([[1, PILLAR.x - 1, PILLAR.y], ...Array.from({ length: n - 1 }, (_, i) => [i + 2, 8, 4] as [number, number, number])]);
  h.ask(1, { k: "roof", a: Roof.Go });
  return h;
};
const WALK = 4.2 * 0.72;
/** Goes under whoever is dancing, and a bit further to where it comes down. */
const minds = (h: ReturnType<typeof hall>, id: number) => {
  const s = h.souls.find((q) => q.id === id)!, { on, tilt } = h.s.roof;
  const x = Math.max(1, Math.min(16, on.x + tilt.x * 9)), y = Math.max(1, Math.min(9, on.y + tilt.y * 6)), d = Math.hypot(x - s.x, y - s.y), go = Math.min(d, WALK * 0.066);
  if (d > 0.01) Object.assign(s, { x: s.x + ((x - s.x) / d) * go, y: s.y + ((y - s.y) / d) * go });
};

describe("The ceiling of the shrine", () => {
  test("comes down if nobody holds it, and everybody is told", () => {
    const h = start();
    h.pass(CREAK_MS / 1000 + 5);
    expect(h.of("roof", Roof.Over)).toMatchObject([{ to: 0, tx: 2 }]);
    expect(h.patched).toEqual([2]);
    // Not again while they are looking out of it
    h.ask(1, { k: "roof", a: Roof.Go });
    expect(h.of("roof", Roof.Go)).toHaveLength(1);
    h.pass(STUCK_MS / 1000 + 0.2);
    h.ask(1, { k: "roof", a: Roof.Go });
    expect(h.of("roof", Roof.Go)).toHaveLength(2);
  });

  test("one person who pays attention can do it", () => {
    const h = start();
    Object.assign(h.souls[0]!, { x: 8, y: 5 });
    h.ask(1, { k: "roof", a: Roof.Hold });
    h.pass(ROOF_SEC + CREAK_MS / 1000 + 0.5, () => {
      minds(h, 1);
      h.ask(1, { k: "roof", a: Roof.Hold });
    });
    expect(h.of("roof", Roof.Over)).toMatchObject([{ to: 1, tx: 1 }]);
  });

  test("standing still does not do it", () => {
    const h = start();
    Object.assign(h.souls[0]!, { x: 13, y: 5 });
    h.pass(ROOF_SEC + CREAK_MS / 1000 + 1, () => h.ask(1, { k: "roof", a: Roof.Hold }));
    expect(h.of("roof", Roof.Over)[0]).toMatchObject({ to: 0 });
  });

  test("it does not like shouting", () => {
    const lean = (text: string) => {
      const h = start();
      Object.assign(h.souls[0]!, { x: 4, y: 5 });
      h.ask(1, { k: "roof", a: Roof.Hold });
      h.pass(CREAK_MS / 1000 + 0.2);
      h.s.said(h.souls[0]!, text, h.now());
      h.pass(0.8);
      return h.s.roof.tilt.x;
    };
    expect(lean("STOP dancing!")).toBeGreaterThan(lean("please stop") + 0.12);
  });

  test("whoever lets go before the sneeze sneezes at the floor", () => {
    const sneeze = (letGo: boolean) => {
      const h = start();
      Object.assign(h.souls[0]!, { x: 8, y: 5 });
      let warned = false;
      h.pass(20, () => {
        if (h.of("roof", Roof.Choo).length) return;
        minds(h, 1);
        warned ||= h.of("roof", Roof.Ah).length > 0;
        h.ask(1, { k: "roof", a: letGo && warned ? Roof.Let : Roof.Hold });
      });
      return h.of("roof", Roof.Choo)[0]!;
    };
    expect(sneeze(false)).toMatchObject({ id: 1, to: 1 });
    expect(sneeze(true)).toMatchObject({ id: 1, to: 0 });
  });

  test("one thing at a time, from close by, and there is only so much room for patches", () => {
    const h = hall([[1, PILLAR.x - 1, PILLAR.y], [2, CUSHION.x, CUSHION.y - 1], [3, 3, 3]]);
    h.ask(3, { k: "roof", a: Roof.Go });
    h.ask(2, { k: "prayer", a: Pray.In });
    h.ask(1, { k: "roof", a: Roof.Go });
    expect(h.of("roof", Roof.Go)).toHaveLength(0);
    h.ask(2, { k: "prayer", a: Pray.Out });
    for (let i = 0; i < 6; i++) {
      h.ask(1, { k: "roof", a: Roof.Go });
      h.pass(14);
    }
    expect(h.s.roof.patches).toBe(PATCHES);
  });

  test("whoever comes in is told, and whoever goes lets go", () => {
    const h = start(2);
    h.ask(1, { k: "roof", a: Roof.Hold });
    expect(h.s.greet(h.now()).filter((e) => e.k === "roof").map((e) => e.a)).toEqual([Roof.Go, Roof.Pose, Roof.Hold]);
    h.s.left(1, h.now());
    expect(h.of("roof", Roof.Let)).toMatchObject([{ id: 1 }]);
    expect(Math.abs(h.s.roof.on.x - MIDDLE.x)).toBeLessThan(MIDDLE.w);
  });

  test("it can be seen from outside, also by those who come later", () => {
    const c = open(9 * 60), p = c.join();
    p.put(-25, -12);
    c.pass(0.5);
    p.send({ t: "enter", buildingId: "bldg_hakurei" });
    c.pass(0.5);
    Object.assign(p.s, { x: 15, y: 2 });
    p.say({ k: "roof", a: Roof.Go });
    c.pass(CREAK_MS / 1000 + 12);
    expect(p.heard.some((e) => e.k === "roof" && e.a === Roof.Over)).toBe(true);
    const late = c.join();
    c.pass(0.2);
    expect(late.heard.filter((e) => e.k === "thatch")).toMatchObject([{ to: 2 }]);
  });
});
