import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Drive } from "../src/client/drive";
import { buildInteriorWorldData, getInteriorById } from "../src/shared/interiors";
import { TownGrid } from "../src/shared/grid";
import { CORRIDOR, DOOR, LEAP_SEC, leapZ, LOOP_X, mayLoop, MOON, moonIsIn, PERIOD } from "../src/shared/moon";
import { packRam } from "../src/shared/ram";
import { Ride, rideSpec } from "../src/shared/rides";
import { TownRoomEngine } from "../src/shared/room";

function town() {
  let t = 50_000;
  const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => t);
  const join = (roomId: string, x: number, y: number) => {
    const sock = { sendText: () => {}, sendBinary: () => true, close() {} } as never;
    const s = room.onOpen(sock);
    room.onMessage(sock, JSON.stringify({ t: "hello", name: "T", roomId, x, y }));
    s.x = s.cellX = x;
    s.y = s.cellY = y;
    return { s, say: (m: object) => room.onMessage(sock, JSON.stringify(m)) };
  };
  return { room, join, later: (ms: number) => void (t += ms) };
}

describe("The corridor of Eientei", () => {
  test("being put back does not show: doors line up, and there is a screen of corridor on both sides", () => {
    const def = getInteriorById(CORRIDOR)!;
    expect(PERIOD % DOOR).toBe(0);
    expect(LOOP_X - PERIOD).toBeGreaterThan(32);
    expect(def.width - LOOP_X).toBeGreaterThan(20);
    const grid = new TownGrid(buildInteriorWorldData(def));
    for (let x = LOOP_X - PERIOD - 1; x < LOOP_X + 4; x++) for (const y of [4, 5, 6]) expect(grid.isWalkable(x, y)).toBe(true);
  });

  test("the server puts people back too, only there, and lets them out from anywhere", () => {
    const { join, later } = town();
    const p = join(CORRIDOR, 72, 5);
    expect(p.s.roomId).toBe(CORRIDOR);
    later(1000);
    p.say({ t: "portal", id: "loop" });
    expect([p.s.roomId, p.s.x, p.s.y]).toEqual([CORRIDOR, 72 - PERIOD, 5]);
    p.say({ t: "portal", id: "loop" });
    expect(p.s.x).toBe(72 - PERIOD);
    later(1000);
    p.say({ t: "portal", id: "out" });
    expect(p.s.roomId).toBe("eientei_garden");
    expect(mayLoop(MOON, 80)).toBe(false);
  });
});

describe("The moon", () => {
  test("it is in the pond at night only", () => {
    const at = (min: number) => ((min - 470) / 1440) * 960;
    expect([moonIsIn(at(12 * 60)), moonIsIn(at(23 * 60))]).toEqual([false, true]);
  });

  test("a leap takes its time and comes down", () => {
    expect([leapZ(0), leapZ(LEAP_SEC)]).toEqual([0, 0]);
    expect(leapZ(LEAP_SEC / 2)).toBeGreaterThan(90);
  });

  test("feet drift up there, and never faster than the server lets anybody walk", () => {
    const far = (light: boolean) => {
      const d = new Drive();
      const world = { land: () => true, water: () => false, light };
      d.start(0, 0);
      let top = 0;
      for (let i = 0; i < 90; i++) {
        d.step(1 / 60, Ride.Feet, 1, 0, 1, 0, false, world);
        top = Math.max(top, d.speed);
      }
      const x = d.x;
      for (let i = 0; i < 60; i++) d.step(1 / 60, Ride.Feet, 0, 0, 1, 0, false, world);
      expect(top).toBeLessThan(rideSpec(0).cap);
      return d.x - x;
    };
    expect(far(true)).toBeGreaterThan(3 * far(false));
  });

  test("people can run into each other there, and still not in other rooms", () => {
    for (const [roomId, heard] of [[MOON, 1], ["eientei_garden", 0]] as const) {
      const { join, later } = town();
      const a = join(roomId, 18, 11), b = join(roomId, 19, 11);
      later(2000);
      a.say({ t: "play", k: "ram", x: 18, y: 11, to: b.s.id, a: packRam(6, 0) });
      expect(b.s.events.filter((e) => e.includes('"ram"')).length).toBe(heard);
    }
  });
});
