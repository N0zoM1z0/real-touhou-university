import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Drive, DriveEvent, STEAM_GREEN, type DriveWorld } from "../src/client/drive";
import { LocalPlayer } from "../src/client/player";
import { TownGrid } from "../src/shared/grid";
import { BinOp, Dir, encodePos, FLAG_MOVING } from "../src/shared/protocol";
import { type RoomSocket, TownRoomEngine } from "../src/shared/room";
import { packDir, Ride, rideOf, RIDES, trickOf, TRICK_BOOST, TRICK_STALL } from "../src/shared/rides";

const DT = 1 / 30;
const OPEN: DriveWorld = { land: () => true, water: () => false };

/** A 9 wide lane of water at x = 10..15, walls at |y| > 4 and x < -4 or x > 40. */
const LAKE: DriveWorld = {
  land: (x, y) => Math.abs(Math.round(y)) <= 4 && Math.round(x) >= -4 && Math.round(x) <= 40 && (Math.round(x) < 10 || Math.round(x) > 15),
  water: (x, y) => Math.abs(Math.round(y)) <= 4 && Math.round(x) >= 10 && Math.round(x) <= 15,
};

function run(d: Drive, sec: number, ride: number, ix: number, iy: number, hold: boolean, world: DriveWorld): DriveEvent[] {
  const all: DriveEvent[] = [];
  for (let t = 0; t < sec; t += DT) {
    d.step(DT, ride, ix, iy, ix || (iy ? 0 : 1), iy, hold, world);
    all.push(...d.events);
  }
  return all;
}

describe("rides", () => {
  test("direction, ride and trick share a byte", () => {
    for (const dir of [Dir.Down, Dir.Left, Dir.Right, Dir.Up]) {
      for (let ride = 0; ride < 16; ride++) {
        const b = packDir(dir, ride, TRICK_BOOST | TRICK_STALL);
        expect([b & 3, rideOf(b), trickOf(b), b < 256]).toEqual([dir, ride, 3, true]);
      }
    }
  });

  test("nothing outruns what the server believes, whatever is held", () => {
    for (let ride = 1; ride < RIDES.length; ride++) {
      const d = new Drive();
      let seed = 7;
      let far = 0;
      for (let i = 0; i < 30 * 120; i++) {
        if (i % 9 === 0) seed = (seed * 48271) % 2147483647;
        const x = d.x;
        const y = d.y;
        d.step(DT, ride, (seed % 3) - 1, ((seed >> 4) % 3) - 1, 1, 0, seed % 5 < 3, LAKE, 1.2);
        far = Math.max(far, Math.hypot(d.x - x, d.y - y) / DT);
        expect(LAKE.land(d.x, d.y) || (RIDES[ride]!.water && LAKE.water(d.x, d.y))).toBe(true);
      }
      expect(far).toBeLessThanOrEqual(RIDES[ride]!.cap);
      expect(far).toBeGreaterThan(8);
    }
  });

  test("the broom drifts where the scooter turns", () => {
    const slide = (ride: number) => {
      const d = new Drive();
      run(d, 1.5, ride, 1, 0, false, OPEN);
      const x = d.x;
      run(d, 1.2, ride, 0, 1, false, OPEN);
      return d.x - x;
    };
    expect(slide(Ride.Broom)).toBeGreaterThan(2);
    expect(slide(Ride.Scooter)).toBeLessThan(1);
  });

  test("a full dash crosses water, a plain ride stops at the bank, and stopping half way sinks", () => {
    const d = new Drive();
    d.start(4, 0);
    run(d, 3, Ride.Broom, 1, 0, false, LAKE);
    expect(d.x).toBeLessThan(10);
    run(d, 0.9, Ride.Broom, 0, 0, true, LAKE);
    const crossing = run(d, 1.6, Ride.Broom, 1, 0, false, LAKE);
    expect(d.x).toBeGreaterThan(15.5);
    expect(crossing).toContain(DriveEvent.OverWater);
    expect(crossing).toContain(DriveEvent.Ashore);
    expect(crossing).not.toContain(DriveEvent.Sink);

    const s = new Drive();
    s.start(9, 0);
    run(s, 0.9, Ride.Broom, 0, 0, true, LAKE);
    run(s, 0.2, Ride.Broom, 1, 0, false, LAKE);
    expect(s.overWater).toBe(true);
    expect(run(s, 5, Ride.Broom, 0, 1, false, { land: () => false, water: (_x, y) => Math.abs(y) < 1 })).toContain(DriveEvent.Sink);
  });

  test("steam let go in the green is a jet, held too long it bursts", () => {
    const d = new Drive();
    while (d.charge < STEAM_GREEN[0] + 0.05) d.step(DT, Ride.Scooter, 0, 0, 1, 0, true, OPEN);
    d.step(DT, Ride.Scooter, 0, 0, 1, 0, false, OPEN);
    expect(d.power).toBe(1);
    expect(d.speed).toBeGreaterThan(12);
    const b = new Drive();
    expect(run(b, 2, Ride.Scooter, 0, 0, true, OPEN)).toContain(DriveEvent.Burst);
    expect(b.stall).toBeGreaterThan(0);
    expect(b.speed).toBe(0);
  });

  test("the orb leaves a wall faster than it arrived, and settles down in the end", () => {
    const d = new Drive();
    const box: DriveWorld = { land: (x, y) => Math.abs(x) < 5 && Math.abs(y) < 3, water: () => false };
    run(d, 0.8, Ride.Orb, 0, 0, true, box);
    const hits = run(d, 3, Ride.Orb, 0, 0, false, box).filter((e) => e === DriveEvent.Bounce).length;
    expect(hits).toBeGreaterThanOrEqual(3);
    run(d, 10, Ride.Orb, 0, 0, false, box);
    expect(d.active).toBe(false);
    // Not even in an alley one tile wide
    const alley = new Drive();
    const lane: DriveWorld = { land: (_x, y) => Math.abs(y) < 0.5, water: () => false };
    run(alley, 0.8, Ride.Orb, 0, 1, true, lane);
    run(alley, 8, Ride.Orb, 0, 0, false, lane);
    expect(alley.active).toBe(false);
  });

  test("being put somewhere else, or walking by click, ends the drive", () => {
    const grid = new TownGrid(REAL_WORLD);
    const p = new LocalPlayer({ x: -20, y: -6 });
    p.driveWorld = { land: (x, y) => grid.isWalkable(x, y), water: (x, y) => grid.isWater(x, y) };
    p.ride = Ride.Scooter;
    p.speed = 7;
    const step = (n: number) => {
      for (let i = 0; i < n; i++) p.stepFixed(DT, grid, 1, false, new Map(), () => {});
    };
    p.onKeyDown("d");
    step(20);
    expect(p.driving).toBe(true);
    expect(p.x).toBeGreaterThan(-18);
    p.snapTo(22, -10);
    p.onKeyUp("d");
    step(3);
    expect([p.x, p.y, p.drive.speed]).toEqual([22, -10, 0]);

    // Rolling to a stop ends in the middle of a tile
    p.snapTo(-20, -6);
    p.onKeyDown("d");
    step(20);
    p.onKeyUp("d");
    step(90);
    expect(p.driving).toBe(false);
    expect([p.x % 1, p.y % 1].map(Math.abs)).toEqual([0, 0]);
    // And locking the controls does the same at once
    p.onKeyDown("d");
    step(9);
    p.stepFixed(DT, grid, 1, true, new Map(), () => {});
    expect(p.driving).toBe(false);
    expect(Number.isInteger(p.x)).toBe(true);
  });

  test("the real map knows its water, and dry land is never water you can walk on by mistake", () => {
    const grid = new TownGrid(REAL_WORLD);
    let wet = 0;
    for (let y = -28; y < 28; y++) for (let x = -40; x < 48; x++) {
      if (!grid.isWater(x, y)) continue;
      wet++;
      expect(grid.isWalkable(x, y)).toBe(false);
    }
    expect(wet).toBeGreaterThan(300);
  });

  test("the server believes a ride across the lake, even in bunched packets, and nobody walking on it", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, { ...REAL_CONFIG, wanderingNpcs: [] } as never, {}, () => now);
    const sent: number[] = [];
    const sock: RoomSocket = {
      sendText: () => {},
      sendBinary: (m) => void sent.push((m instanceof Uint8Array ? m : new Uint8Array(m))[0]!),
      close: () => {},
    };
    const state = room.onOpen(sock);
    room.onMessage(sock, JSON.stringify({ t: "hello", name: "Rider", roomId: "outside", x: -27, y: 2, dir: Dir.Right }));
    sent.length = 0;
    const grid = new TownGrid(REAL_WORLD);
    const world: DriveWorld = { land: (x, y) => grid.isWalkable(x, y), water: (x, y) => grid.isWater(x, y) };
    const d = new Drive();
    d.start(state.x, state.y);
    let held: Array<ReturnType<typeof encodePos>> = [];
    for (let i = 0; i < 30 * 4; i++) {
      now += 1000 / 30;
      d.step(DT, Ride.Broom, i < 25 ? 0 : 1, 0, 1, 0, i < 25, world, 1.2);
      if (i % 2) held.push(encodePos(d.x, d.y, packDir(Dir.Right, Ride.Broom, 1), FLAG_MOVING));
      if (i % 10 === 9) {
        for (const m of held) room.onMessage(sock, m);
        held = [];
      }
    }
    expect(sent.filter((op) => op === BinOp.Correct)).toEqual([]);
    expect(state.x).toBeGreaterThan(-1);

    // The same place on foot is refused
    state.x = state.cellX = -4;
    state.y = state.cellY = 2;
    now += 1000;
    room.onMessage(sock, encodePos(-5, 2, packDir(Dir.Left, Ride.Foot), FLAG_MOVING));
    expect(sent).toContain(BinOp.Correct);
    expect(state.x).toBe(-4);
  });
});
