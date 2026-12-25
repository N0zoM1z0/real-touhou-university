import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Outings } from "../src/client/outings";
import { TownGrid } from "../src/shared/grid";
import { STALKS } from "../src/shared/grove";
import { behind, CANDLES, darkEnough, NERVE, onTheWay } from "../src/shared/courage";
import { inGrove } from "../src/shared/grove";
import { Dir } from "../src/shared/protocol";
import { FIVE } from "../src/shared/treasures";
import { AFLOAT, crocAt, crocOn, CROCS, crocsOut, crocX, mayTell, ROW_Y } from "../src/shared/wani";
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
    clock, room,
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
    // A resident may be standing there already, and joining puts one down next to them
    Object.assign(a.s, { x: 41, y: -23 });
    c.set(LUNCH_FROM + 1);
    for (let i = 0; i < 24; i++) {
      c.clock.t += 300;
      a.play("somen");
    }
    expect(a.heard("somen")).toBeGreaterThan(1);
    expect(b.heard("somen")).toBe(a.heard("somen"));
  });
});

const walk = (a: { x: number; y: number }, b: { x: number; y: number }) => grid.findPath(a.x, a.y, b.x, b.y, 0, false, grid.width * grid.height);

describe("Five impossible requests", () => {
  test("every answer lies somewhere one can walk to from Eientei, and no two together", () => {
    FIVE.forEach((t, i) => {
      expect(free(t.x, t.y)).toBe(true);
      expect(walk({ x: 29, y: -23 }, t)).not.toBeNull();
      for (const o of FIVE.slice(0, i)) expect(Math.hypot(o.x - t.x, o.y - t.y)).toBeGreaterThan(5);
    });
  });
  test("people about see what is on somebody's head", () => {
    const c = campus();
    const a = c.join(8, -6), b = c.join(9, -7);
    c.clock.t += 2000;
    a.play("gift", 8);
    expect(b.heard("gift")).toBe(1);
  });
});

describe("Crocodiles", () => {
  test("they lie in the water, from one bank to the other", () => {
    for (let i = 0; i < CROCS; i++) {
      const x = crocX(i);
      expect([grid.isWater(x, ROW_Y), free(x, ROW_Y), crocOn(x, ROW_Y)]).toEqual([true, false, i]);
    }
    const [east, west] = [{ x: crocX(0) + 1, y: ROW_Y }, { x: crocX(CROCS - 1) - 1, y: ROW_Y }];
    expect([free(east.x, east.y), free(west.x, west.y)]).toEqual([true, true]);
    // Worth the trouble
    expect(walk(east, west)!.length).toBeGreaterThan(CROCS + 3);
  });

  test("bubbles come before every dive, and there is always a way across", () => {
    for (let i = 1; i < CROCS - 1; i++) {
      let warned = false;
      for (let t = 0; t < 60; t += 0.05) {
        const c = crocAt(i, t);
        if (c.up < AFLOAT && t > 2) expect(warned).toBe(true);
        if (c.warn) warned = true;
        else if (c.up === 1) warned = false;
      }
    }
    // Somebody who walks at four tiles a second and waits when the next one is down
    for (let start = 0; start < 60; start += 1.7) {
      let t = start, at = 0;
      while (at < CROCS - 1 && t < start + 40) {
        const next = crocAt(at + 1, t + 0.25);
        const go = next.up >= AFLOAT && !next.warn;
        t += 0.25;
        if (go) at++;
        // Back onto the last one, if this one goes
        else if (crocAt(at, t).warn && crocAt(at - 1, t + 0.25).up >= AFLOAT) at--;
      }
      expect(at).toBe(CROCS - 1);
    }
  });

  test("the server lets people stand on them by day, and only there", () => {
    const c = campus();
    const a = c.join(-8, ROW_Y);
    const stands = (x: number, y: number) => (c.room as unknown as { stands(x: number, y: number, now: number): boolean }).stands(x, y, c.clock.t);
    c.set(12 * 60);
    expect([stands(-12, ROW_Y), stands(-12, ROW_Y - 1), crocsOut(at(12 * 60))]).toEqual([true, false, true]);
    c.set(22 * 60);
    expect([stands(-12, ROW_Y), crocsOut(at(22 * 60))]).toEqual([false, false]);
    const b = c.join(-8, 12), far = c.join(0, 0);
    c.set(12 * 60);
    a.play("wani");
    far.play("wani");
    expect([b.heard("wani"), mayTell(-12, ROW_Y), mayTell(0, 0)]).toEqual([1, true, false]);
  });
});

describe("The test of courage", () => {
  test("eight candles, all in the bamboo, one after another", () => {
    let from = { x: 27, y: -23 };
    for (const k of CANDLES) {
      expect([free(k.x, k.y), inGrove(k.x, k.y)]).toEqual([true, true]);
      const way = walk(from, k)!;
      expect(way.length).toBeLessThan(20);
      expect(way.every((p) => onTheWay(p.x, p.y))).toBe(true);
      from = k;
    }
  });
  test("it is a thing for the night, and never comes from where one is looking", () => {
    expect([12, 20, 22.5, 23.5, 27].map((h) => darkEnough(at(h * 60)))).toEqual([false, true, false, true, true]);
    for (const d of [Dir.Down, Dir.Up, Dir.Left, Dir.Right]) for (let s = 0; s < 9; s++) expect(behind(d, s)).not.toBe(d);
  });
  test("whoever hides in the bamboo can be heard in the bamboo", () => {
    const c = campus();
    const a = c.join(24, -22), b = c.join(22, -22), out = c.join(8, -20), out2 = c.join(9, -20);
    c.clock.t += 2000;
    a.play("nerve", NERVE);
    out.play("nerve", NERVE);
    expect([b.heard("nerve"), out2.heard("nerve")]).toEqual([1, 0]);
  });
});

describe("Who offers what, and where", () => {
  test("nobody offers anything indoors that is parked, tied up or perched outside", () => {
    const at = (room: string) => new Outings({ host: { room: () => room, clockSec: () => 0 } } as never);
    for (const who of ["aya", "rinnosuke", "sakuya", "remilia", "reimu"]) {
      expect(at("outside").ask(who, 0)).not.toBeNull();
      expect(at("tengu_press").ask(who, 0)).toBeNull();
    }
  });
});
