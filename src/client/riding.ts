/**
 * The local rider (`riding.ts`): what happens when a ride hits something, takes off, blows up or runs out of water to
 * be over. The handling is in `drive.ts`, the pictures in `ride_fx.ts`.
 */
import type { TownGrid } from "../shared/grid";
import type { VehicleKind } from "../shared/protocol";
import { Ride, rideSpec, TRICK_BOOST, TRICK_STALL } from "../shared/rides";
import { Flight } from "../shared/toys";
import { DriveEvent, TILT } from "./drive";
import type { RemoteEntity } from "./net";
import type { LocalPlayer } from "./player";
import { RideFx } from "./ride_fx";
import { RideSound } from "./ride_sound";
import { playSfx } from "./sfx";
import { pixelArt } from "./toys";
import type { TransportController } from "./transport";

export interface RidingHost {
  readonly grid: TownGrid;
  readonly player: LocalPlayer;
  readonly transport: TransportController;
  entities(): Map<number, RemoteEntity>;
  ride(): VehicleKind;
  setRide(ride: VehicleKind): void;
  toast(text: string, ms?: number): void;
  shake(px: number, ms: number): void;
  hop(id: number): void;
}

const OUCH = ["Hey! Watch it!", "There's a bell for that!", "My tea!", "Keine is going to hear about this.", "This is a footpath!", "…Did that have a licence plate?", "Slow DOWN!", "I felt the wind of that."];
const PINBALL = ["Ow! I'm not a bumper!", "Boing yourself!", "Do I look like a wall?", "How many points was that?", "TILT!"];

export class Riding {
  readonly fx: RideFx;
  private readonly sound = new RideSound();
  private readonly shouted = new Map<number, number>();
  private readonly hinted = new Set<number>();

  constructor(private readonly host: RidingHost) {
    this.fx = new RideFx(pixelArt, (x, y) => host.grid.isWater(x, y));
    host.player.driveWorld = { land: (x, y) => host.grid.isWalkable(x, y), water: (x, y) => host.grid.isWater(x, y) };
    host.player.onDrive = (events) => this.happened(events);
  }

  /** Flags for the wire. */
  get trick(): number {
    const d = this.host.player.drive;
    return (d.boost > 0.05 && d.speed > 5 ? TRICK_BOOST : 0) | (d.stall > 0 ? TRICK_STALL : 0);
  }

  get ride(): VehicleKind {
    return this.host.ride();
  }

  get charge(): number {
    return this.host.player.drive.charge;
  }

  mounted(ride: VehicleKind): void {
    if (ride === 0 || this.hinted.has(ride)) return;
    this.hinted.add(ride);
    this.host.toast(rideSpec(ride).hint, 5200);
  }

  private happened(events: readonly DriveEvent[]): void {
    const { host } = this;
    const { player } = host;
    const d = player.drive;
    const ride = host.ride();
    for (const e of events) {
      switch (e) {
        case DriveEvent.Launch:
          playSfx(ride === Ride.Broom ? "spell" : ride === Ride.Scooter && d.power >= 1 ? "catapult" : ride === Ride.Orb ? "boing" : "transit");
          if (d.power >= 1) host.shake(3, 160);
          break;
        case DriveEvent.Burst:
          playSfx("headbutt");
          host.shake(6, 300);
          player.chatText = "…cough.";
          player.chatUntil = performance.now() + 1600;
          break;
        case DriveEvent.Bounce:
          playSfx("boing");
          host.shake(1 + d.power * 3, 90);
          this.fx.ring("petal", player.x, player.y, 6, 5, 2, 26);
          this.count(d.combo);
          break;
        case DriveEvent.Bump:
          playSfx(d.power > 0.55 ? "headbutt" : "step");
          host.shake(2 + d.power * 4, 140);
          this.fx.ring("dust", player.x, player.y, 3, 7, 2, 18);
          break;
        case DriveEvent.OverWater:
          playSfx("splash");
          this.fx.ring("drop", player.x, player.y, 0, 10, 2.4, 70);
          break;
        case DriveEvent.Ashore:
          this.fx.ring("drop", player.x, player.y, 0, 6, 1.6, 50);
          break;
        case DriveEvent.Sink:
          this.overboard("Splash. A broom over water has to be going somewhere.");
          return;
      }
    }
  }

  private count(n: number): void {
    if (n < 3) return;
    const { player } = this.host;
    player.chatText = n >= TILT ? `×${TILT}! TILT!` : `×${n}`;
    player.chatUntil = performance.now() + 1100;
  }

  /** Into the water and out on the nearest bank, on foot. */
  overboard(why: string): void {
    const { player, grid, transport } = this.host;
    const { x, y } = player;
    const bank = grid.findNearestWalkable(x, y, 14) ?? { x: Math.round(x), y: Math.round(y) };
    this.fx.ring("drop", x, y, 0, 18, 3, 110);
    playSfx("splash");
    player.drive.stop();
    this.host.setRide(0);
    transport.throwPlayer(Flight.Toss, x, y, bank.x, bank.y, grid, performance.now());
    this.host.toast(why, 3600);
  }

  /** After each fixed step: anybody in the way? */
  bumpInto(now: number): void {
    const { player } = this.host;
    const d = player.drive;
    if (!player.driving || d.speed < 2.6) return;
    const orb = this.host.ride() === Ride.Orb;
    for (const e of this.host.entities().values()) {
      if (e.sitting) continue;
      const dx = d.x - e.x;
      const dy = d.y - e.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.72 || dx * d.vx + dy * d.vy > 0) continue;
      if (orb) {
        const nx = dist > 0.01 ? dx / dist : 1;
        const ny = dist > 0.01 ? dy / dist : 0;
        const into = d.vx * nx + d.vy * ny;
        d.vx -= 2.05 * into * nx;
        d.vy -= 2.05 * into * ny;
        d.boost = Math.max(d.boost, 0.16);
        d.combo++;
        playSfx("boing");
        this.count(d.combo);
      }
      if (now - (this.shouted.get(e.id) ?? -Infinity) < 2600) continue;
      this.shouted.set(e.id, now);
      this.host.hop(e.id);
      if (!orb) playSfx("step");
      if (!e.isNpc || now < e.chatUntil) continue;
      const pool = orb ? PINBALL : OUCH;
      e.chatText = pool[(e.id + this.shouted.size) % pool.length]!;
      e.chatUntil = now + 2600;
    }
    if (this.shouted.size > 40) this.shouted.clear();
  }

  frame(now: number, dt: number, renderX: number, renderY: number, outdoors: boolean): void {
    const { player } = this.host;
    if (outdoors) {
      const away = this.host.transport.isActive();
      this.fx.track(now, dt, 0, renderX, renderY, player.dir, away ? 0 : this.host.ride(), this.trick);
      for (const e of this.host.entities().values()) if (!e.sitting) this.fx.track(now, dt, e.id, e.x, e.y, e.dir, e.vehicle, e.trick);
    }
    this.fx.tick(now, dt);
    this.sound.set(outdoors ? this.host.ride() : 0, outdoors ? this.fx.speedOf(0) : 0, now);
  }
}
