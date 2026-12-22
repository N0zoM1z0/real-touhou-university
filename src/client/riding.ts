/**
 * The local rider (`riding.ts`): what happens when a ride hits something, takes off, blows up or runs out of water to
 * be over. The handling is in `drive.ts`, the pictures in `ride_fx.ts`.
 */
import type { TownGrid } from "../shared/grid";
import type { VehicleKind } from "../shared/protocol";
import { Ride, rideSpec, TRICK_BOOST, TRICK_STALL } from "../shared/rides";
import { Flight, type ToyAsk, type ToyEvent } from "../shared/toys";
import { Convoy, type Head } from "./convoy";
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
  send(ask: ToyAsk): void;
  myId(): number;
  name(): string;
}

const OUCH = ["Hey! Watch it!", "There's a bell for that!", "My tea!", "Keine is going to hear about this.", "This is a footpath!", "…Did that have a licence plate?", "Slow DOWN!", "I felt the wind of that."];
const CHEERS = ["Wheee!", "Faster!", "Again! Again!", "I regret nothing!", "Is this safe? Never mind!", "Choo choo!"];
const PINBALL = ["Ow! I'm not a bumper!", "Boing yourself!", "Do I look like a wall?", "How many points was that?", "TILT!"];

export class Riding {
  readonly fx: RideFx;
  private readonly sound = new RideSound();
  private readonly shouted = new Map<number, number>();
  private readonly hinted = new Set<number>();
  readonly convoy = new Convoy();
  /** While we are holding on to somebody. */
  private joinedAt = 0;
  private joinedFrom = { x: 0, y: 0 };
  private saidAt = 0;
  private saidTo = 0;
  private lostAt = 0;
  private cheeredAt = 0;

  constructor(private readonly host: RidingHost) {
    this.fx = new RideFx(pixelArt, (x, y) => host.grid.isWater(x, y));
    host.player.driveWorld = { land: (x, y) => host.grid.isWalkable(x, y), water: (x, y) => host.grid.isWater(x, y) };
    host.player.onDrive = (events) => this.happened(events);
  }

  /** Flags for the wire. */
  get trick(): number {
    if (this.towed) return 0;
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

  // ── Holding on to somebody ──

  get towed(): boolean {
    return this.host.ride() === Ride.Tow;
  }

  /** Somebody on a ride, close enough to climb on behind. */
  offer(): { id: number; name: string } | null {
    if (this.towed) return null;
    const { player } = this.host;
    let best: { id: number; name: string } | null = null;
    let bestD = 2.2;
    for (const e of this.host.entities().values()) {
      if (e.isNpc || e.vehicle === 0 || this.convoy.root(e.id) === 0) continue;
      const d = Math.hypot(e.x - player.x, e.y - player.y);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  takeHold(id: number, now: number): void {
    const { host } = this;
    if (host.player.drive.overWater) return;
    const root = this.convoy.root(id);
    const to = this.convoy.tail(root);
    host.player.snapTo(host.player.x, host.player.y);
    this.joinedFrom = { x: host.player.x, y: host.player.y };
    this.joinedAt = this.lostAt = now;
    host.setRide(Ride.Tow);
    this.convoy.link(0, to, now);
    this.tell(to, 1, now);
    playSfx("bike");
    host.toast(`On behind ${host.entities().get(root)?.name ?? "them"}. Space to cheer, R to let go.`, 4200);
  }

  private tell(to: number, a: number, now: number): void {
    this.saidAt = now;
    this.saidTo = to;
    this.host.send({ k: "hitch", x: this.host.player.x, y: this.host.player.y, a, to });
  }

  /** Off, wherever that happens to be. */
  letGo(why = ""): void {
    const { player, grid } = this.host;
    this.convoy.unlink(0);
    this.host.send({ k: "hitch", x: player.x, y: player.y, a: 0 });
    if (grid.isWater(player.x, player.y) && !grid.isWalkable(player.x, player.y)) {
      this.overboard(why || "Splash. That was not the place to let go.");
      return;
    }
    const at = grid.isWalkable(player.x, player.y) ? player : (grid.findNearestWalkable(player.x, player.y, 6) ?? player);
    const { x, y } = player;
    player.snapTo(at.x, at.y);
    player.visErrX = x - player.x;
    player.visErrY = y - player.y;
    this.host.setRide(0);
    if (why) this.host.toast(why, 3000);
  }

  cheer(now: number): void {
    if (now - this.cheeredAt < 1200) return;
    this.cheeredAt = now;
    const { player } = this.host;
    player.chatText = CHEERS[Math.floor(now / 1200) % CHEERS.length]!;
    player.chatUntil = now + 1500;
    this.host.hop(0);
    this.host.send({ k: "hop", x: player.x, y: player.y });
    playSfx("boing");
  }

  onHitch(ev: ToyEvent, now: number): void {
    const mine = this.host.myId();
    const to = ev.to === mine ? 0 : (ev.to ?? 0);
    if (!ev.a) {
      this.convoy.unlink(ev.id);
      return;
    }
    const before = this.convoy.train(0).includes(ev.id);
    this.convoy.link(ev.id, to, now);
    if (before || ev.a !== 1 || this.convoy.root(ev.id) !== 0) return;
    const n = this.convoy.train(0).length + 1;
    const name = this.host.entities().get(ev.id)?.name ?? "Somebody";
    this.host.toast(n >= 3 ? `${name} hooks on. That is a train now, with ${n} behind you.` : `${name} is on behind you.`, 3600);
    playSfx("bike");
  }

  /**
   * After everybody has been put where the network says. Passengers go behind whoever they hold on to; if that is us,
   * the answer is where we are.
   */
  follow(now: number, x: number, y: number): { x: number; y: number } | null {
    const { player } = this.host;
    const entities = this.host.entities();
    const mine = this.host.ride();
    const head = (id: number): Head | null => {
      if (id === 0) return { x, y, dir: player.dir, ride: mine };
      const e = entities.get(id);
      return e && !e.sitting ? { x: e.x, y: e.y, dir: e.dir, ride: e.vehicle } : null;
    };
    const riders: number[] = mine !== 0 ? [0] : [];
    for (const e of entities.values()) if (!e.sitting && e.vehicle !== 0) riders.push(e.id);
    this.convoy.update(now, head, riders);
    let me: { x: number; y: number } | null = null;
    for (const p of this.convoy.places) {
      const lead = p.root === 0 ? player : entities.get(p.root);
      const moving = Boolean(lead?.moving);
      if (p.id === 0) {
        const u = Math.min(1, (now - this.joinedAt) / 280);
        me = { x: this.joinedFrom.x + (p.x - this.joinedFrom.x) * u, y: this.joinedFrom.y + (p.y - this.joinedFrom.y) * u };
        player.dir = p.dir;
        player.moving = moving;
        this.seat = p.ride;
        continue;
      }
      const e = entities.get(p.id)!;
      e.x = p.x;
      e.y = p.y;
      e.dir = p.dir;
      e.vehicle = p.ride;
      e.moving = moving;
    }
    if (mine !== Ride.Tow) {
      if (this.convoy.aheadOf(0) !== null) {
        // Something else took us off
        this.convoy.unlink(0);
        this.host.send({ k: "hitch", x: player.x, y: player.y, a: 0 });
      }
      return null;
    }
    player.path.length = 0;
    player.pending = null;
    if (!me) {
      if (now - this.lostAt > 500) this.letGo("End of the line.");
      return null;
    }
    this.lostAt = now;
    player.x = player.prevX = me.x;
    player.y = player.prevY = me.y;
    player.fromX = player.toX = Math.round(me.x);
    player.fromY = player.toY = Math.round(me.y);
    player.visErrX = player.visErrY = 0;
    const to = this.convoy.aheadOf(0)!;
    if (to !== this.saidTo) this.tell(to, 1, now);
    else if (now - this.saidAt > 4000) this.tell(to, 2, now);
    return me;
  }

  /** How we are drawn: behind the rider, or on a cushion. */
  seat: VehicleKind = Ride.Tow;
  get drawnRide(): VehicleKind {
    return this.towed ? this.seat : this.host.ride();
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

  collect(board: Parameters<RideFx["collect"]>[0], myX: number, myY: number): void {
    for (const p of this.convoy.places) if (p.ride === Ride.Tow) this.fx.rope(board, p.fx, p.fy, p.id === 0 ? myX : p.x, p.id === 0 ? myY : p.y);
    this.fx.collect(board);
    this.fx.gauge(board, myX, myY, this.ride, this.charge);
  }

  frame(now: number, dt: number, renderX: number, renderY: number, outdoors: boolean): void {
    const { player } = this.host;
    if (outdoors) {
      const away = this.host.transport.isActive();
      this.fx.track(now, dt, 0, renderX, renderY, player.dir, away ? 0 : this.drawnRide, this.trick);
      for (const e of this.host.entities().values()) if (!e.sitting) this.fx.track(now, dt, e.id, e.x, e.y, e.dir, e.vehicle, e.trick);
    }
    this.fx.tick(now, dt);
    const lead = this.towed ? this.convoy.root(0) : 0;
    this.sound.set(!outdoors ? 0 : lead === 0 ? this.host.ride() : (this.host.entities().get(lead)?.vehicle ?? 0), outdoors ? this.fx.speedOf(0) : 0, now);
  }
}
