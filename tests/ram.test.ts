import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { LocalPlayer } from "../src/client/player";
import { packRam, RAM_REACH, RAM_REST_MS, ramOf, ramSpec, shareRam, tumble } from "../src/shared/ram";
import { BinOp, decodeSnapshot, type ServerJsonMsg } from "../src/shared/protocol";
import { Ride, RIDES, rideSpec } from "../src/shared/rides";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyEvent } from "../src/shared/toys";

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

describe("running into each other", () => {
  test("a bump survives the wire", () => {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = ramOf(packRam(Math.cos(a) * 10, Math.sin(a) * 10));
      expect(r.dx).toBeCloseTo(Math.cos(a), 5);
      expect(r.dy).toBeCloseTo(Math.sin(a), 5);
      expect(r.speed).toBeCloseTo(10, 5);
    }
    expect(packRam(-300, 0)).toBeLessThan(256);
  });

  test("momentum is kept, whoever hits whom, and Genjii does not notice", () => {
    for (let a = 1; a <= Ride.Boat; a++) {
      for (let b = 1; b <= Ride.Boat; b++) {
        const { back, push } = shareRam(8, a, b);
        expect(back * ramSpec(a).mass).toBeCloseTo(push * ramSpec(b).mass, 6);
        // They part: whoever was hit now leaves faster than whoever hit them
        expect(push).toBeGreaterThan(8 - back);
      }
    }
    expect(shareRam(12, Ride.Motorcycle, Ride.Genjii).push).toBeLessThan(1.3);
    expect(shareRam(12, Ride.Motorcycle, Ride.Bowl).push).toBeGreaterThan(12);
  });

  test("a shove is never more than the server will believe, and people on foot stay where they are", () => {
    for (let ride = 1; ride < RIDES.length; ride++) {
      const p = new LocalPlayer({ x: 0, y: 0 });
      p.ride = ride;
      p.shove(60, 40);
      expect(p.drive.speed).toBeLessThanOrEqual(rideSpec(ride).cap - 2 + 1e-9);
      expect(p.driving).toBe(true);
    }
    const p = new LocalPlayer({ x: 0, y: 0 });
    p.shove(9, 9);
    expect(p.driving).toBe(false);
  });

  test("nobody is knocked through a wall or into the lake", () => {
    const free = (x: number) => x < 4;
    expect(tumble(0, 0, 1, 0, 6, free)).toEqual({ x: 3, y: 0 });
    expect(tumble(3, 0, 1, 0, 6, free)).toBeNull();
    // Not even over a wall to the free ground behind it
    expect(tumble(0, 0, 1, 0, 6, (x) => x !== 2)).toEqual({ x: 1, y: 0 });
  });

  test("the server passes it on to whoever was hit, checks it was possible, and moves nobody", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const [a, b] = [ear(), ear()];
    const rider = room.onOpen(a.sock);
    const other = room.onOpen(b.sock);
    rider.x = rider.cellX = -20;
    rider.y = rider.cellY = other.y = other.cellY = -6;
    other.x = other.cellX = -19;
    const hits = () => {
      room.tick(0.066);
      return b.heard.filter((e) => e.k === "ram");
    };
    room.tick(0.066);
    const ram = (to = other.id) => room.onMessage(a.sock, JSON.stringify({ t: "play", k: "ram", x: 0, y: 0, to, a: packRam(8, 0) }));
    ram();
    expect(hits()).toHaveLength(0);
    rider.ride = Ride.Scooter;
    ram();
    ram();
    const [hit] = hits();
    expect(hits()).toHaveLength(1);
    expect([hit!.id, hit!.to, hit!.ride]).toEqual([rider.id, other.id, Ride.Scooter]);
    expect([other.x, other.y]).toEqual([-19, -6]);
    now += RAM_REST_MS;
    ram(rider.id);
    ram(99_999);
    expect(hits()).toHaveLength(1);
    ram();
    expect(hits()).toHaveLength(2);
    now += RAM_REST_MS;
    other.x = rider.x + RAM_REACH + 1;
    ram();
    expect(hits()).toHaveLength(2);
  });
});
