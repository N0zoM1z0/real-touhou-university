import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Drive } from "../src/client/drive";
import { BUS_COUNT, BUS_CRUISE_SPEED } from "../src/shared/bus_schedule";
import { anchorBus, busAnchor, busPlace, flingTiles, Mochi, MORTARS, pullAt, SLACK, SNAPS } from "../src/shared/mochi";
import { BinOp, decodeSnapshot, Dir, type ServerJsonMsg } from "../src/shared/protocol";
import { Ride } from "../src/shared/rides";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

describe("How it stretches", () => {
  const field = { land: () => true, water: () => false };
  /** Where somebody ends up after `sec` seconds on a strand whose far end is at `far(t)`. */
  const walk = (ix: number, sec: number, far: (t: number) => number, towed: boolean) => {
    const d = new Drive();
    d.start(far(0) - 1, 0);
    let most = 0, last = 1;
    for (let t = 0; t < sec; t += 1 / 60) {
      const gap = far(t) - d.x;
      const pull = pullAt(Math.abs(gap), (Math.abs(gap) - last) * 60) * Math.sign(gap);
      if (towed && Math.abs(gap) > SLACK) d.boost = Math.max(d.boost, 0.05);
      last = Math.abs(gap);
      d.vx += pull / 60;
      d.step(1 / 60, Ride.Feet, ix, 0, 1, 0, false, field);
      most = Math.max(most, Math.abs(far(t) - d.x));
    }
    return { gap: Math.abs(far(sec) - d.x), most };
  };

  test("legs alone stretch it a good way and never break it", () => {
    const { gap, most } = walk(-1, 8, () => 0, false);
    expect(gap).toBeGreaterThan(6);
    expect(most).toBeLessThan(SNAPS);
    expect(flingTiles(gap)).toBeGreaterThan(gap + 2);
    expect(flingTiles(SLACK)).toBe(0);
  });

  test("a bus takes somebody who stands still along with it", () => {
    const { gap, most } = walk(0, 12, (t) => Math.min(t * 3, 1) * t * BUS_CRUISE_SPEED, true);
    expect(gap).toBeLessThan(SNAPS);
    expect(most).toBeLessThan(SNAPS);
  });

  test("buses have numbers of their own", () => {
    for (let i = 0; i < BUS_COUNT; i++) expect(anchorBus(busAnchor(i))).toBe(i);
    expect([0, 7, -99, -1 - BUS_COUNT].map(anchorBus)).toEqual([-1, -1, -1, -1]);
  });
});

describe("Who may be stuck to what", () => {
  const setup = () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const pass = () => { now += 700; room.tick(0.066); };
    const join = (x: number, y: number) => {
      const heard: ToyEvent[] = [];
      const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
        for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play" && e.k === "mochi") heard.push(e);
      };
      const sock = {
        sendText: (t: string) => take(JSON.parse(t)),
        sendBinary: (b: Uint8Array | ArrayBuffer) => {
          const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
          if (u8[0] === BinOp.Snapshot) take(decodeSnapshot(u8)?.events ?? []);
          return true;
        },
        close() {},
      } as never;
      const s = room.onOpen(sock);
      const stand = (px: number, py: number) => {
        s.x = s.cellX = px;
        s.y = s.cellY = py;
        room.aoi.update(s.id, px, py);
        room.store.setPose(s.id, px, py, Dir.Down, 0, s.skinIdx);
      };
      stand(x, y);
      const ask = (a: number, more: Partial<ToyAsk> = {}) => {
        room.onMessage(sock, JSON.stringify({ t: "play", k: "mochi", x: 0, y: 0, a, ...more }));
        pass();
        return heard.splice(0).map((e) => [e.id, e.a, e.to]);
      };
      return { id: s.id, heard, ask, stand, leave: () => room.onClose(sock) };
    };
    return { join, clock: () => (now - 50_000) / 1000, room, pass };
  };
  const M = MORTARS[0]!;

  test("a friend is only ever on the other end by choice, and either of them may let go", () => {
    const c = setup();
    const a = c.join(M.x, M.y + 2), b = c.join(M.x + 1, M.y + 2);
    c.pass();
    expect(b.ask(Mochi.Stuck, { to: a.id })).toEqual([]);
    expect(a.ask(Mochi.Lump)).toEqual([[a.id, Mochi.Lump, undefined]]);
    // Holding one is an offer, not a weapon
    expect(a.ask(Mochi.Stuck, { to: b.id })).toEqual([]);
    b.heard.length = 0;
    expect(b.ask(Mochi.Stuck, { to: a.id })).toEqual([[b.id, Mochi.Stuck, a.id]]);
    expect(a.heard.splice(0)).toHaveLength(1);
    // One each
    expect(a.ask(Mochi.Lump)).toEqual([]);
    expect(a.ask(Mochi.Off)).toEqual([[a.id, Mochi.Off, undefined]]);
    expect(b.heard.splice(0)).toHaveLength(1);
    expect(b.ask(Mochi.Off)).toEqual([]);
  });

  test("posts, residents and buses within reach, and nothing without a lump", () => {
    const c = setup();
    const a = c.join(M.x, M.y + 2);
    c.pass();
    expect(a.ask(Mochi.Stuck, { tx: M.x, ty: M.y })).toEqual([]);
    a.ask(Mochi.Lump);
    expect(a.ask(Mochi.Stuck, { tx: M.x + 20, ty: M.y })).toEqual([]);
    expect(a.ask(Mochi.Stuck, { tx: M.x, ty: M.y })).toEqual([[a.id, Mochi.Stuck, undefined]]);
    a.ask(Mochi.Snapped);
    expect(a.ask(Mochi.Lump)).toHaveLength(1);
    expect(a.ask(Mochi.Stuck, { to: busAnchor(0) })).toEqual([]);
    const bus = busPlace(c.clock(), 0);
    a.stand(Math.round(bus.x), Math.round(bus.y) + 1);
    expect(a.ask(Mochi.Stuck, { to: busAnchor(0) })).toEqual([[a.id, Mochi.Stuck, busAnchor(0)]]);
    a.ask(Mochi.Off);
    // Nobody takes a lump from the far side of the campus
    expect(a.ask(Mochi.Lump)).toEqual([]);
  });

  test("somebody who leaves lets go", () => {
    const c = setup();
    const a = c.join(M.x, M.y + 2), b = c.join(M.x + 1, M.y + 2);
    a.ask(Mochi.Lump);
    b.ask(Mochi.Stuck, { to: a.id });
    a.heard.length = 0;
    b.leave();
    c.pass();
    expect(a.heard.splice(0).map((e) => [e.id, e.a])).toEqual([[b.id, Mochi.Off]]);
    expect(a.ask(Mochi.Lump)).toHaveLength(1);
  });
});
