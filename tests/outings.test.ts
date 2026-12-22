import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { STALKS } from "../src/shared/grove";
import { TownRoomEngine } from "../src/shared/room";
import { beside, BUNDLES, FLUME, GAP_SEC, Lunch, LUNCH_FROM, LUNCH_SEC, lunchAt, noodleX, YUYUKO_X, yuyukoTakes } from "../src/shared/somen";
import { bendAt, landing, stalkBy, throwTiles } from "../src/shared/whip";

const grid = new TownGrid(REAL_WORLD as never);
const free = (x: number, y: number) => grid.isWalkable(x, y);
const at = (min: number) => ((min - 470) / 1440) * 960;

/** A real room, a clock to turn, and people in it. */
function campus() {
  const clock = { t: 50_000 };
  const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => clock.t);
  return {
    clock,
    /** Campus minutes since the first midnight. */
    set: (min: number) => void (clock.t = 50_000 + at(min) * 1000),
    join: (x: number, y: number) => {
      const said: string[] = [];
      const sock = { sendText: (m: string) => void said.push(m), sendBinary: () => true, close() {} } as never;
      const s = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: "T", roomId: "outside", x, y }));
      return { s, play: (k: string, a = 0) => room.onMessage(sock, JSON.stringify({ t: "play", k, x: s.x, y: s.y, a })), heard: (k: string) => [...said, ...s.events].filter((m) => m.includes(`"k":"${k}"`)).length };
    },
  };
}

describe("Bending bamboo", () => {
  test("every stalk can be reached, and throws people somewhere they can walk home from", () => {
    STALKS.forEach((s, i) => {
      let flights = 0;
      for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
        const x = s.x + dx, y = s.y + dy;
        if (!free(x, y) || stalkBy(x, y) !== i) continue;
        for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
          const to = landing(x, y, ax, ay, throwTiles(3, 9), free);
          if (!to) continue;
          flights++;
          expect(free(to.x, to.y)).toBe(true);
          expect(Math.hypot(to.x - x, to.y - y)).toBeLessThan(18);
        }
      }
      expect(flights).toBeGreaterThan(3);
    });
  });

  test("more people and more patience throw further, up to a point", () => {
    expect([bendAt(0), bendAt(99)]).toEqual([0, 1]);
    expect(throwTiles(1, 9)).toBeGreaterThan(throwTiles(1, 0.5));
    expect(throwTiles(3, 9)).toBeGreaterThan(throwTiles(1, 9));
    expect(throwTiles(90, 9)).toBe(throwTiles(5, 9));
  });

  test("friends hear it, in the forest only", () => {
    const c = campus();
    const a = c.join(28, -23), b = c.join(29, -24), out = c.join(0, 0), far = c.join(1, 0);
    c.clock.t += 2000;
    a.play("bend", 1);
    out.play("bend", 1);
    expect([b.heard("bend"), far.heard("bend")]).toEqual([1, 0]);
  });
});

describe("Nagashi somen", () => {
  test("both banks can be stood on, and everything served comes out at the other end", () => {
    for (let x = FLUME.x1; x <= FLUME.x0; x++) for (const y of [-23, -24]) {
      expect(free(x, y)).toBe(true);
      expect(beside(x, y)).toBe(true);
    }
    expect(BUNDLES).toBeGreaterThan(20);
    expect(noodleX(BUNDLES - 1, LUNCH_SEC - 0.1)).toBeNull();
    expect([lunchAt(at(690 - 1)), lunchAt(at(810 + 1))]).toEqual([null, null]);
  });

  test("upstream eats first, and nobody eats the same one twice", () => {
    const n = Array.from({ length: BUNDLES }, (_, i) => i).find((i) => !yuyukoTakes(0, i))!;
    const when = (x: number) => at(LUNCH_FROM) + n * GAP_SEC + (FLUME.x0 - x) / 1.7;
    const l = new Lunch();
    expect(l.claim(when(39), 39, -23)).toBe(n);
    expect(l.claim(when(36), 36, -24)).toBe(-1);
    expect(new Lunch().claim(when(36), 36, -24)).toBe(n);
    expect(new Lunch().claim(when(36), 36, -19)).toBe(-1);
  });

  test("Yuyuko's are gone below Yuyuko, and up for grabs above her", () => {
    const n = Array.from({ length: BUNDLES }, (_, i) => i).find((i) => yuyukoTakes(0, i))!;
    const when = (x: number) => at(LUNCH_FROM) + n * GAP_SEC + (FLUME.x0 - x) / 1.7;
    expect(new Lunch().claim(when(YUYUKO_X - 3), YUYUKO_X - 3, -23)).toBe(-1);
    expect(new Lunch().claim(when(YUYUKO_X + 1), YUYUKO_X + 1, -23)).toBe(n);
  });

  test("on a real server the whole table sees who got it", () => {
    const c = campus();
    const a = c.join(41, -23), b = c.join(36, -24);
    c.set(LUNCH_FROM + 1);
    for (let i = 0; i < 24; i++) {
      c.clock.t += 300;
      a.play("somen");
    }
    expect(a.heard("somen")).toBeGreaterThan(1);
    expect(b.heard("somen")).toBe(a.heard("somen"));
  });
});
