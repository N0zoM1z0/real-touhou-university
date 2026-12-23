import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { BOO, NOTICED } from "../src/client/toy_lines";
import { SIGNATURES, type SelfMoves } from "../src/client/signatures";
import { isBehind, ToyBox, type ToyHost } from "../src/client/toys";
import { LOG_ROUTE, RoughToys } from "../src/client/toys_rough";
import { exitGap, YUKARI_GAPS } from "../src/client/transport";
import { TownGrid } from "../src/shared/grid";
import { BinOp, decodeSnapshot, Dir, type ServerJsonMsg } from "../src/shared/protocol";
import { COUNT_MS, HideSeek, Seek, SEEK_MS, type Hider } from "../src/shared/hideseek";
import { FEAST, FEAST_END, FEAST_START, inParade, isFeast, paradeAt, PARADE_GAP, PARADE_LENGTH, PARADE_START, paradePoint } from "../src/shared/parade";
import { TownRoomEngine } from "../src/shared/room";
import {
  DISGUISE_BASE, DISGUISES, disguiseOf, flightShape, flightZ, FROM_GAP, GAP_Z, GEYSER_PERIOD, geyserAt, lookSprite, napAt, TO_GAP, type ToyEvent,
} from "../src/shared/toys";

const CONTENT = path.resolve(import.meta.dir, "../public/content");
const json = (p: string) => JSON.parse(readFileSync(path.join(CONTENT, p), "utf8"));
const WORLD = json("world/walkable.json");
const CONFIG = json("config.json");

function ear() {
  const heard: ToyEvent[] = [];
  const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
    for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play") heard.push(e);
  };
  return {
    heard,
    sock: {
      sendText: (t: string) => take(JSON.parse(t)),
      sendBinary: (b: Uint8Array | ArrayBuffer) => {
        const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
        if (u8[0] === BinOp.Snapshot) take(decodeSnapshot(u8)?.events ?? []);
        return true;
      },
      close() {},
    },
  };
}

function campus() {
  let now = 50_000;
  const room = new TownRoomEngine(WORLD, { ...CONFIG, wanderingNpcs: [] }, {}, () => now);
  const put = (s: { id: number; x: number; y: number; cellX: number; cellY: number; dir: Dir; skinIdx: number }, x: number, y: number) => {
    s.x = s.cellX = x;
    s.y = s.cellY = y;
    room.aoi.update(s.id, x, y);
    room.store.setPose(s.id, x, y, s.dir, 0, s.skinIdx);
  };
  const [a, b] = [ear(), ear()];
  const [sa, sb] = [room.onOpen(a.sock), room.onOpen(b.sock)];
  const step = (ms = 300) => {
    now += ms;
    room.tick();
  };
  const play = (from: typeof a, msg: object) => {
    room.onMessage(from.sock, JSON.stringify({ t: "play", ...msg }));
    room.tick();
  };
  return { room, a, b, sa, sb, put, step, play };
}

describe("Toys on the wire", () => {
  test("a flight is seen from either end once, never by the flyer, and moves nobody", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, 24, 8);
    c.step();
    const before = [c.sa.x, c.sa.y];
    c.play(c.a, { k: "fly", x: -25, y: -15, tx: 24, ty: 6, a: 0, text: "hello" });
    expect(c.b.heard).toEqual([{ t: "play", k: "fly", id: c.sa.id, skin: c.sa.skinIdx, x: -25, y: -15, a: 0, tx: 24, ty: 6 } as never]);
    expect(c.a.heard).toHaveLength(0);
    expect([c.sa.x, c.sa.y]).toEqual(before);
    // Standing where both ends are in view still means one flight
    c.put(c.sb, -24, -14);
    c.step();
    c.play(c.a, { k: "fly", x: -25, y: -15, tx: -22, ty: -15 });
    expect(c.b.heard).toHaveLength(2);
  });

  test("nonsense, floods and unknown toys stop at the server", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -24, -14);
    c.step();
    for (const bad of [{ k: "nuke", x: 0, y: 0 }, { k: "fly", x: 0, y: 0 }, { k: "fly", x: 0, y: 0, tx: 1e9, ty: 0 }, { k: "hop", x: "a", y: null }, { x: 1, y: 1 }]) c.play(c.a, bad);
    expect(c.b.heard).toHaveLength(0);
    for (let i = 0; i < 20; i++) c.play(c.a, { k: "hop", x: 0, y: 0 });
    expect(c.b.heard).toHaveLength(1);
    // Whatever the client claims, a hop happens where the hopper is
    expect([c.b.heard[0]!.x, c.b.heard[0]!.y]).toEqual([-25, -15]);
  });

  test("a fright needs somebody within reach, and leaves them alone for a while", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -25, -22);
    c.step();
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard).toHaveLength(0);
    c.put(c.sb, -25, -16);
    c.step();
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard.at(-1)?.to).toBe(c.sb.id);
    c.step(1000);
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard).toHaveLength(1);
    // An umbrella opened at nobody is still an umbrella
    c.step(1000);
    c.play(c.a, { k: "boo", x: 0, y: 0 });
    expect(c.b.heard.at(-1)?.to).toBeUndefined();
    c.step(5000);
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard.at(-1)?.to).toBe(c.sb.id);
    expect([c.sb.x, c.sb.y]).toEqual([-25, -16]);
  });

  test("a disguise survives the trip, and is not a person", () => {
    const c = campus();
    c.room.onMessage(c.a.sock, JSON.stringify({ t: "meta", name: "Leaf", skinIdx: DISGUISE_BASE + 2 }));
    c.step(2000);
    expect(c.sa.skinIdx).toBe(DISGUISE_BASE + 2);
    expect(disguiseOf(c.sa.skinIdx)?.id).toBe("vending");
    expect(disguiseOf(27)).toBeNull();
    expect(lookSprite(CONFIG.playableSkins, 0)).toBe(CONFIG.playableSkins[0].sprite);
    const atlas = json("world/touhou_atlas.json");
    const spawn = json("world/spawn_atlas.json");
    for (const d of DISGUISES) {
      expect(atlas[d.sprite] ?? spawn[d.sprite]).toBeDefined();
      expect(NOTICED[d.id]!.length).toBeGreaterThan(1);
    }
  });
});

describe("One key, one nature", () => {
  const grid = new TownGrid(WORLD);
  const skins = CONFIG.playableSkins as Array<{ id: string; sprite: string }>;

  /** A toy box with nothing real around it: where it throws people is all that is recorded. */
  function box(me: { x: number; y: number; dir: Dir; moving: boolean }) {
    const flights: Array<{ x: number; y: number }> = [];
    const person = { id: 7, name: "Mystia", isNpc: true, sitting: false, talking: false, x: me.x + 2, y: me.y, dir: 0, skinIdx: 23, chatText: "", chatUntil: 0 };
    const host = {
      grid, me, skins, minute: () => 700, day: () => 1,
      transport: {
        isActive: () => false,
        getCameraTarget: () => null,
        throwPlayer: (_s: number, _x: number, _y: number, x: number, y: number) => flights.push({ x, y }),
        startGapWarp: (_x: number, _y: number, d: { dropX: number; dropY: number }) => flights.push({ x: d.dropX, y: d.dropY }),
      },
      entities: () => new Map([[7, person]]),
      clockSec: () => 0,
      isFree: (x: number, y: number) => grid.isWalkable(x, y),
      thing: () => "Lamp",
      clockText: () => "08:00",
      stopTime() {}, hurry() {}, toast() {}, settle() {},
    } as unknown as ToyHost;
    return { toys: new ToyBox(host), flights, person };
  }

  test("everybody has one, with a name of their own and a pause after it", () => {
    expect(Object.keys(SIGNATURES).sort()).toEqual(skins.map((s) => s.id).sort());
    expect(new Set(Object.values(SIGNATURES).map((s) => s.name)).size).toBe(skins.length);
    for (const s of Object.values(SIGNATURES)) expect(s.cooldown).toBeGreaterThanOrEqual(2500);
  });

  test("every show runs from start to finish without leaving its canvas or filling the screen", () => {
    let outside = 0;
    const g = globalThis as { document?: unknown };
    const before = g.document;
    g.document = {
      createElement: () => {
        const c = { width: 0, height: 0, getContext: () => ({ fillStyle: "", fillRect: (x: number, y: number) => void (x >= c.width || y >= c.height ? outside++ : 0) }) };
        return c;
      },
    };
    try {
      const sprites = { get: () => ({ img: null, sx: 0, sy: 0, w: 40, h: 40 }) } as never;
      skins.forEach((s, skin) => {
        for (const dir of [0, 1, 2, 3]) {
          const { toys } = box({ x: -25, y: -15, dir, moving: false });
          toys.collect(0, -25, -15, sprites);
          SIGNATURES[s.id]!.show(toys["stage"](0, s.sprite, -25, -15, dir as Dir, dir * 13, 0));
          let most = 0;
          for (let t = 0; t < 9000; t += 90) {
            const { list, count } = toys.collect(t, -25 + t / 3000, -15, sprites);
            most = Math.max(most, count);
            for (let i = 0; i < count; i++) expect(Number.isFinite(list[i]!.x + list[i]!.y + list[i]!.z + list[i]!.w + list[i]!.rot)).toBe(true);
          }
          expect(most, s.id).toBeLessThanOrEqual(130);
          expect(most + toys["fades"].size + toys["spins"].size, s.id).toBeGreaterThan(0);
        }
      });
    } finally {
      g.document = before;
    }
    expect(outside).toBe(0);
  });

  test("no power ever puts anybody where the campus does not let them stand", () => {
    let moved = 0;
    for (let x = -38; x <= 46; x += 3) {
      for (let y = -26; y <= 26; y += 3) {
        if (!grid.isWalkable(x, y)) continue;
        for (const s of skins) {
          const { toys, flights } = box({ x, y, dir: ((x * 7 + y) & 3) as Dir, moving: false });
          SIGNATURES[s.id]!.act?.(toys["moves"](0) as SelfMoves, 5);
          for (const f of flights) {
            moved++;
            expect(grid.isWalkable(Math.round(f.x), Math.round(f.y)), `${s.id} ${x},${y}`).toBe(true);
            expect(Math.hypot(f.x - x, f.y - y)).toBeLessThanOrEqual(9);
          }
        }
      }
    }
    expect(moved).toBeGreaterThan(1000);
  });

  test("on the wire: often enough to be fun, not often enough to be weather", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -24, -14);
    c.step();
    for (let i = 0; i < 10; i++) {
      c.play(c.a, { k: "sig", x: 0, y: 0, a: 9 });
      c.play(c.a, { k: "fly", x: -25, y: -15, tx: -25, ty: -12, a: 4 });
      c.step(300);
    }
    const kinds = c.b.heard.map((e) => e.k);
    expect(kinds.filter((k) => k === "sig")).toHaveLength(2);
    // The dash that goes with it is not swallowed
    expect(kinds.slice(0, 2)).toEqual(["sig", "fly"]);
  });
});

describe("Heavier toys", () => {
  const grid = new TownGrid(WORLD);

  test("one pitfall each, never on a doorstep, and the digger hears who found it from anywhere", () => {
    const c = campus();
    const dig = (x: number, y: number) => {
      c.put(c.sa, x, y);
      c.step(1000);
      c.play(c.a, { k: "dig", x: 0, y: 0 });
      return c.a.heard.at(-1)!;
    };
    // Spawn, the Boundary Hall door, a bus stop
    expect(dig(-25, -22).a).toBe(0);
    expect(dig(8, 12).a).toBe(0);
    const spot = { x: -34, y: -17 };
    expect(grid.isWalkable(spot.x, spot.y)).toBe(true);
    expect(dig(spot.x, spot.y).a).toBe(1);
    // Nobody else is told
    expect(c.b.heard.filter((e) => e.k === "dig")).toHaveLength(0);
    // Standing in one's own is safe
    c.step();
    expect(c.a.heard.filter((e) => e.k === "fell")).toHaveLength(0);
    c.put(c.sa, 30, 18);
    c.step();
    c.put(c.sb, spot.x, spot.y);
    c.step();
    c.step();
    const told = c.a.heard.filter((e) => e.k === "fell");
    expect(told).toHaveLength(1);
    expect([told[0]!.id, told[0]!.to]).toEqual([c.sb.id, c.sa.id]);
    expect(c.b.heard.filter((e) => e.k === "fell")).toHaveLength(1);
    expect([c.sb.x, c.sb.y]).toEqual([spot.x, spot.y]);
    // It is used up
    c.put(c.sb, spot.x + 1, spot.y);
    c.step();
    c.put(c.sb, spot.x, spot.y);
    c.step();
    expect(c.a.heard.filter((e) => e.k === "fell")).toHaveLength(1);
  });

  test("nobody can claim that somebody fell, or bump a block across the campus", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -25, -8);
    c.step();
    c.play(c.a, { k: "fell", x: 0, y: 0, to: c.sb.id });
    c.play(c.a, { k: "bump", x: 0, y: 0, to: c.sb.id, a: 1 });
    expect(c.b.heard).toHaveLength(0);
    c.put(c.sb, -24, -15);
    c.step();
    c.play(c.a, { k: "bump", x: 0, y: 0, to: c.sb.id, a: 2 });
    expect(c.b.heard.at(-1)).toMatchObject({ k: "bump", to: c.sb.id, a: 2 });
  });

  test("a block slides until something stops it, on free tiles only, and passes the push on", () => {
    const me = { x: -34, y: -22, dir: Dir.Down, moving: false };
    const flights: number[][] = [];
    const sent: Array<{ k: string; to?: number; a?: number }> = [];
    let push = { x: 0, y: 0 };
    const other = { id: 9, isNpc: false, sitting: false, tx: 0, ty: 0, x: 0, y: 0, chatUntil: 0 };
    const people = new Map([[9, other]]);
    const host = {
      grid, me, entities: () => people, intent: () => push, free: () => true, onFoot: () => true, settle() {}, toast() {}, shake() {}, minute: () => 700, day: () => 1,
      send: (m: never) => sent.push(m),
      transport: { isActive: () => false, throwPlayer: (_s: number, _x: number, _y: number, x: number, y: number) => { flights.push([x, y]); me.x = x; me.y = y; } },
    };
    const rough = new RoughToys({ host, hop() {}, react() {}, addFx() {}, art: () => ({}), ice: () => false } as never);
    rough.freeze(0);
    let now = 1000;
    const shove = (x: number, y: number) => {
      push = { x, y };
      rough.tick(now, true);
      push = { x: 0, y: 0 };
      rough.landed({ style: 9, tiles: 0 } as never, now + 10);
      now += 1000;
    };
    for (const [x, y] of [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 0], [0, 1]] as const) {
      const from = [me.x, me.y];
      shove(x, y);
      expect(grid.isWalkable(me.x, me.y)).toBe(true);
      expect(grid.isWalkable(me.x + x, me.y + y), `${from} -> ${me.x},${me.y}`).toBe(false);
    }
    expect(flights.length).toBeGreaterThan(3);
    // Somebody else in a block, two tiles along
    me.x = -34;
    me.y = -22;
    other.x = other.tx = -31;
    other.y = other.ty = -22;
    rough.onIce(9, true, -31, -22, now);
    shove(1, 0);
    expect(me.x).toBe(-32);
    expect(sent.at(-1)).toMatchObject({ k: "bump", to: 9, a: Dir.Right });
  });

  test("a block goes on across a frozen lake, and Mokou melts it from close by", () => {
    const me = { x: 0, y: 0, dir: Dir.Down, moving: false };
    // Somewhere with dry land on the left and water on the right
    outer: for (let x = -40; x < 40; x++) for (let y = -26; y < 26; y++) if (grid.isWalkable(x, y) && [1, 2, 3].every((d) => grid.isWater(x + d, y) && !grid.isWalkable(x + d, y))) {
      me.x = x;
      me.y = y;
      break outer;
    }
    const start = me.x;
    let frozen = false;
    const said: string[] = [];
    const host = {
      grid, me, entities: () => new Map(), intent: () => ({ x: 1, y: 0 }), free: () => true, onFoot: () => true, settle() {}, toast: (t: string) => said.push(t), shake() {}, minute: () => 700, day: () => 1, send() {},
      transport: { isActive: () => false, throwPlayer: (_s: number, _x: number, _y: number, x: number, y: number) => { me.x = x; me.y = y; } },
    };
    const rough = new RoughToys({ host, hop() {}, react() {}, addFx() {}, art: () => ({}), where: () => me, ice: (x: number, y: number) => frozen && grid.isWater(x, y) } as never);
    rough.freeze(0);
    rough.tick(1000, true);
    expect(me.x).toBe(start);
    frozen = true;
    rough.tick(3000, true);
    expect(me.x).toBeGreaterThan(start + 2);
    rough.melt(3500, "Mokou");
    expect(rough.frozen.has(0)).toBe(false);
    expect(said.at(-1)).toContain("Mokou is very warm");
  });

  test("the pillar starts on dry land and ends in the stream", () => {
    const tiles = json("world/tiles.json");
    const code = (p: { x: number; y: number }) => tiles.rows[p.y - tiles.origin.y][p.x - tiles.origin.x];
    expect(grid.isWalkable(LOG_ROUTE[0]!.x, LOG_ROUTE[0]!.y)).toBe(true);
    expect(code(LOG_ROUTE.at(-1)!)).toBe("W");
    for (let i = 1; i < LOG_ROUTE.length; i++) expect(LOG_ROUTE[i]!.y).toBeLessThan(LOG_ROUTE[i - 1]!.y);
  });
});

describe("Hide and seek", () => {
  function field(people: Hider[]) {
    const told: Seek[] = [];
    const tagged: number[] = [];
    const seeker = { x: 0, y: 0 };
    const sent: Array<{ x: number; y: number }> = [];
    const game = new HideSeek(
      { players: () => people, seekerAt: () => seeker, send: (_id, x, y) => sent.push({ x, y }), dismiss() {}, tell: (p) => told.push(p), tag: (_s, v) => tagged.push(v) },
      () => 0.5
    );
    return { game, told, tagged, seeker, sent };
  }
  const hider = (id: number, x: number, y: number, disguised = true): Hider => ({ id, x, y, disguised, movedAt: -1e9 });

  test("Chen sees people, sees anything move, and sniffs what she passes, but not a lantern that keeps still", () => {
    const f = field([hider(1, 5, 0), hider(2, 0, 5), hider(3, 30, 0)]);
    expect(f.game.start(9, true, 0, 0, 0)).toBe(true);
    expect(f.game.start(9, true, 0, 0, 0)).toBe(false);
    f.game.tick(COUNT_MS - 1);
    expect(f.game.phase).toBe(Seek.Count);
    f.game.tick(COUNT_MS);
    // The third is out of range and is not playing
    expect([...f.game.hiding]).toEqual([1, 2]);
    f.game.tick(COUNT_MS + 100);
    expect(f.tagged).toEqual([]);
    // She heads for somewhere near one of them
    expect(f.sent.length).toBeGreaterThan(1);
    const people = (f.game as unknown as { field: { players(): Hider[] } }).field.players();
    people[0]!.movedAt = COUNT_MS + 200;
    f.game.tick(COUNT_MS + 210);
    expect(f.tagged).toEqual([1]);
    f.seeker.y = 4;
    f.game.tick(COUNT_MS + 5000);
    expect(f.tagged).toEqual([1, 2]);
    expect(f.told).toEqual([Seek.Count, Seek.Go, Seek.AllFound]);
    expect(f.game.busy).toBe(false);
  });

  test("lasting a minute wins, and a game with nobody hiding is over at once", () => {
    const f = field([hider(1, 5, 0)]);
    f.game.start(9, true, 0, 0, 0);
    f.game.tick(COUNT_MS);
    f.game.tick(COUNT_MS + SEEK_MS);
    expect(f.told).toEqual([Seek.Count, Seek.Go, Seek.Hidden]);
    const g = field([hider(1, 5, 0, false)]);
    g.game.start(9, true, 0, 0, 0);
    g.game.tick(COUNT_MS);
    expect(g.told).toEqual([Seek.Count, Seek.Off]);
  });

  test("a friend can seek: only they can point, only close by, and only at somebody hiding", () => {
    const c = campus();
    c.put(c.sa, -30, -20);
    c.sb.skinIdx = DISGUISE_BASE;
    c.put(c.sb, -33, -22);
    c.step();
    c.play(c.a, { k: "seek", x: 0, y: 0, a: 2 });
    c.step();
    expect(c.b.heard.at(-1)).toMatchObject({ k: "seek", id: c.sa.id, a: Seek.Count });
    c.step(COUNT_MS);
    expect(c.a.heard.at(-1)).toMatchObject({ k: "seek", a: Seek.Go });
    c.play(c.a, { k: "tag", x: 0, y: 0, to: c.sb.id });
    c.play(c.b, { k: "tag", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard.filter((e) => e.k === "tag")).toHaveLength(0);
    c.put(c.sa, -32, -22);
    c.step();
    c.play(c.a, { k: "tag", x: 0, y: 0, to: c.sb.id });
    c.step();
    expect(c.b.heard.filter((e) => e.k === "tag")).toHaveLength(1);
    expect(c.a.heard.at(-1)).toMatchObject({ k: "seek", a: Seek.AllFound });
    // Found is found: nobody was moved, and nobody's leaf was taken off by the server
    expect([c.sb.x, c.sb.y, c.sb.skinIdx]).toEqual([-33, -22, DISGUISE_BASE]);
  });

  test("alone, a resident comes looking", () => {
    let now = 50_000;
    const me = ear();
    const room = new TownRoomEngine(WORLD, CONFIG, {}, () => now);
    const s = room.onOpen(me.sock);
    s.x = s.cellX = -30;
    s.y = s.cellY = -20;
    s.skinIdx = DISGUISE_BASE;
    const ask = () => room.onMessage(me.sock, JSON.stringify({ t: "play", k: "seek", x: 0, y: 0, a: 1 }));
    ask();
    let ended: ToyEvent | undefined;
    let closest = Infinity;
    let sought = 0;
    for (let i = 0; i < 1300 && !ended; i++) {
      now += 66;
      room.tick(0.066);
      // Now and then everybody has something on, and says so
      if (me.heard.at(-1)?.id === 0) {
        me.heard.length = 0;
        now += 2000;
        ask();
        i = 0;
        continue;
      }
      const go = me.heard.find((e) => e.k === "seek");
      const seeker = go && room.npcSystem.npcs.get(go.id);
      if (seeker) sought = seeker.id;
      if (seeker) closest = Math.min(closest, Math.hypot(seeker.x - s.x, seeker.y - s.y));
      ended = me.heard.find((e) => e.k === "seek" && e.a! >= Seek.Hidden);
    }
    expect([Seek.Hidden, Seek.AllFound]).toContain(ended!.a!);
    expect(closest).toBeLessThan(10);
    // Somebody else may have set out on an errand of their own by now
    expect(sought).toBeGreaterThan(0);
    expect(room.npcSystem.errands.has(sought)).toBe(false);
  });
});

describe("The tiny night parade", () => {
  const grid = new TownGrid(WORLD);

  test("walks from the shrine to Mystia's on ground that can be walked on, a little at a time", () => {
    let last = paradePoint(0);
    for (let d = 0; d <= PARADE_LENGTH; d += 0.25) {
      const p = paradePoint(d);
      expect(grid.isWalkable(Math.round(p.x), Math.round(p.y)), `${p.x},${p.y}`).toBe(true);
      expect(Math.hypot(p.x - last.x, p.y - last.y)).toBeLessThan(0.3);
      last = p;
    }
    expect({ x: last.x, y: last.y }).toEqual(FEAST);
    expect(paradeAt(PARADE_START - 1)).toBe(-1);
    expect(paradeAt(PARADE_START)).toBe(0);
    expect(isFeast(FEAST_START + 1)).toBe(true);
    expect(paradeAt(FEAST_END)).toBe(-1);
    // Over before the campus goes to bed
    expect(FEAST_END).toBeLessThan(22 * 60);
  });

  test("a lantern goes to whoever is in the line, not to whoever is ahead of it", () => {
    const m = PARADE_START + 30;
    const d = paradeAt(m);
    const tail = paradePoint(d - 3);
    const ahead = paradePoint(d + 5);
    expect(inParade(tail.x, tail.y, m)).toBe(true);
    expect(inParade(ahead.x, ahead.y, m)).toBe(false);
    expect(inParade(tail.x, tail.y, PARADE_START - 5)).toBe(false);
  });

  test("residents fall in behind her, keep up, sit down to eat, and then go home", () => {
    // 18:35 on the campus clock
    const start = ((PARADE_START - 5 - (7 * 60 + 50)) / 1440) * 960_000;
    let now = 0;
    const room = new TownRoomEngine(WORLD, CONFIG, {}, () => now);
    // An empty campus does not bother
    room.onOpen(ear().sock);
    now = start;
    const run = (sec: number) => {
      for (let i = 0; i < sec * 15; i++) {
        now += 1000 / 15;
        room.tick(1 / 15);
      }
    };
    run(3);
    const errands = room.npcSystem.errands;
    run(34);
    expect(errands.size).toBeGreaterThan(2);
    const minute = 7 * 60 + 50 + (now / 960_000) * 1440;
    const inLine = [...errands.keys()].filter((id) => {
      const n = room.npcSystem.npcs.get(id)!;
      return inParade(n.x, n.y, minute);
    });
    expect(inLine.length).toBeGreaterThan(1);
    run(20);
    const seated = [...errands.keys()].map((id) => room.npcSystem.npcs.get(id)!).filter((n) => Math.hypot(n.x - FEAST.x, n.y - FEAST.y) < 6);
    expect(seated.length).toBeGreaterThan(1);
    run(60);
    expect(errands.size).toBe(0);
    expect(PARADE_GAP).toBeGreaterThan(1);
  }, 30_000);
});

describe("Toys on the ground", () => {
  const grid = new TownGrid(WORLD);

  test("flights start and end where they should, and go up in between", () => {
    for (let style = 0; style < 4; style++) {
      const s = flightShape(style, 12);
      expect(flightZ(s, 0)).toBe(0);
      expect(flightZ(s, 1)).toBeCloseTo(0);
      expect(flightZ(s, 0.5)).toBeGreaterThan(60);
    }
    const gap = flightShape(FROM_GAP | TO_GAP, 12);
    expect([flightZ(gap, 0), flightZ(gap, 1)]).toEqual([GAP_Z, GAP_Z]);
  });

  test("a gap throws you out of another gap, the same way every time, inside the campus, three at most", () => {
    for (let deg = 0; deg < 360; deg += 5) {
      const [dx, dy] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
      for (let first = 0; first < YUKARI_GAPS.length; first++) {
        const used = [first];
        let out = exitGap(used, dx, dy, 24, grid);
        expect(out).toEqual(exitGap([first], dx, dy, 24, grid));
        expect(out.gap).not.toBe(first);
        while (out.into >= 0) {
          expect(used).not.toContain(out.into);
          used.push(out.into);
          out = exitGap(used, dx, dy, 24, grid);
        }
        expect(used.length).toBeLessThanOrEqual(3);
        expect(out.x).toBeGreaterThanOrEqual(grid.originX);
        expect(out.x).toBeLessThan(grid.originX + grid.width);
        expect(out.y).toBeGreaterThanOrEqual(grid.originY);
        expect(out.y).toBeLessThan(grid.originY + grid.height);
      }
    }
  });

  test("Meiling's nap: the same for everybody, uneven, never too short to cross and never endless", () => {
    const naps: number[] = [];
    let run = 0;
    for (let t = 0; t < 960; t += 0.05) {
      if (napAt(t).asleep) run += 0.05;
      else if (run > 0) {
        naps.push(run);
        run = 0;
      }
    }
    expect(Math.min(...naps)).toBeGreaterThan(1);
    expect(Math.max(...naps)).toBeLessThan(3);
    expect(Math.max(...naps) - Math.min(...naps)).toBeGreaterThan(1);
  });

  test("the creeping course and the vent can be stood on, and there is a way from the line to the gate", () => {
    expect(grid.isWalkable(-35, -24)).toBe(true);
    const route = grid.findPath(-32, -3, -33, 7, 0, true);
    expect(route).not.toBeNull();
    expect(route!.length).toBeLessThan(18);
    expect(geyserAt(GEYSER_PERIOD * 3 + 1)).toEqual({ until: GEYSER_PERIOD - 1, since: 1, n: 3 });
  });

  test("behind is behind", () => {
    expect(isBehind(0, 1, Dir.Down)).toBe(true);
    expect(isBehind(0, -1, Dir.Down)).toBe(false);
    expect(isBehind(1, 0, Dir.Left)).toBe(true);
    expect(isBehind(1, 0, Dir.Right)).toBe(false);
    expect(isBehind(1, 0, Dir.Up)).toBe(false);
  });

  test("everybody has their own way of being startled", () => {
    const ids = CONFIG.playableSkins.map((s: { id: string }) => s.id);
    expect(Object.keys(BOO).sort()).toEqual([...ids].sort());
    expect(new Set(Object.values(BOO)).size).toBe(ids.length);
  });
});
