/**
 * Running into people, and being run into (`scrum.ts`). The numbers are in `shared/ram.ts`. Whoever does the riding
 * says so, and whoever is hit moves themselves: nobody is ever moved from outside.
 */
import type { TownGrid } from "../shared/grid";
import { packRam, RAM_MIN, RAM_REST_MS, ramOf, ramSpec, shareRam, TOUCH, tumble } from "../shared/ram";
import { Ride } from "../shared/rides";
import { Flight, type ToyAsk, type ToyEvent } from "../shared/toys";
import type { RemoteEntity } from "./net";
import type { LocalPlayer } from "./player";
import type { RideFx } from "./ride_fx";
import { playSfx } from "./sfx";
import type { TransportController } from "./transport";

export interface ScrumHost {
  readonly grid: TownGrid;
  readonly player: LocalPlayer;
  readonly transport: TransportController;
  entities(): Map<number, RemoteEntity>;
  ride(): number;
  myId(): number;
  send(ask: ToyAsk): void;
  hop(id: number): void;
  shake(px: number, ms: number): void;
  /** Outdoors with both feet on the ground, and nothing open. */
  loose(): boolean;
  /** In Suika's ring with them. */
  engaged(id: number): boolean;
  /** Water that will hold us up, just now. */
  ice(x: number, y: number): boolean;
}

const OUCH = ["Hey! Watch it!", "There's a bell for that!", "My tea!", "Keine is going to hear about this.", "This is a footpath!", "…Did that have a licence plate?", "Slow DOWN!", "I felt the wind of that."];
/** By what they were hit with. */
const HIT_BY: Partial<Record<number, readonly string[]>> = {
  [Ride.Broom]: ["That was Marisa! …That was not Marisa?", "Swept off my feet. Literally.", "Mind the bristles!"],
  [Ride.Scooter]: ["The world is going round.", "Two of you? Three?", "Steam. In my hat."],
  [Ride.Orb]: ["Ow! I'm not a bumper!", "Boing yourself!", "Do I look like a wall?", "How many points was that?", "TILT!"],
  [Ride.Ufo]: ["They took me! They brought me back!", "Was that a weather balloon?", "I have seen things. For one second."],
  [Ride.Genjii]: ["Oh! Pardon me, sir.", "I have been run over by a pensioner.", "Take your time, grandfather."],
  [Ride.Barrow]: ["I am not dead!", "Not today, Orin.", "There is a queue, surely."],
  [Ride.Bowl]: ["Something bit my ankle.", "Aw. It has a needle."],
  [Ride.Unzan]: ["Flicked! By a cloud!", "He said sorry. Very loudly.", "I have been told off by the weather."],
  [Ride.Motorcycle]: ["I have seen the next life. It has traffic.", "Is she ALLOWED on the road?", "That sermon had a front wheel."],
  [Ride.Boat]: ["Right of way! RIGHT OF WAY!", "You row like a fairy."],
};
/** Said by the ride, or by whoever is on it. */
const SAYS: Partial<Record<number, readonly string[]>> = {
  [Ride.Genjii]: ["Genjii: “Terribly sorry. My brakes are in my other shell.”", "Genjii: “Pardon me. I was thinking of 1997.”", "Genjii: “Was somebody there? I do apologise.”"],
  [Ride.Motorcycle]: ["All things pass. You, just now.", "Consider it a sermon with a front wheel!", "Namusan! You were in the way of the Way!"],
  [Ride.Unzan]: ["Unzan is being gentle. That was ONE finger.", "Unzan says he is sorry. LOUDLY."],
};
const UNMOVED = ["Genjii: “Pardon me. Was I in the way?”", "Genjii: “Did you feel something, dear? I did not.”", "Genjii: “Young people. Always arriving.”"];
/** After being knocked about, a moment in which nobody can do it again. */
const GRACE_MS = 2400;

const pick = (pool: readonly string[], n: number): string => pool[Math.abs(Math.floor(n)) % pool.length]!;

export class Scrum {
  private readonly rested = new Map<number, number>();
  private safeUntil = 0;
  private saidAt = -Infinity;

  constructor(
    private readonly host: ScrumHost,
    private readonly fx: RideFx,
    /** Holding on to us, or not there to be hit. */
    private readonly spared: (id: number) => boolean,
    /** The barrow is running: do they go in? */
    private readonly scoop: (id: number) => boolean,
    private readonly bounced: (n: number) => void
  ) {}

  /** After each fixed step: anybody in the way? */
  step(now: number): void {
    const { player, transport } = this.host;
    const d = player.drive;
    const boat = transport.boatPose();
    if (boat) {
      const v = transport.boatSpeed();
      if (Math.hypot(v.x, v.y) >= 1.6) this.meet(now, boat.x, boat.y, v.x, v.y, Ride.Boat);
    } else if (player.driving && d.speed >= RAM_MIN) this.meet(now, d.x, d.y, d.vx, d.vy, player.ride);
  }

  private meet(now: number, x: number, y: number, vx: number, vy: number, ride: number): void {
    const { player, transport } = this.host;
    const d = player.drive;
    const reach = ride === Ride.Boat ? 1.3 : TOUCH;
    for (const e of this.host.entities().values()) {
      if (e.sitting || Math.abs(e.x - x) > reach || Math.abs(e.y - y) > reach) continue;
      let nx = e.x - x;
      let ny = e.y - y;
      const dist = Math.hypot(nx, ny);
      if (dist > reach || nx * vx + ny * vy < 0 || this.spared(e.id) || (ride === Ride.Feet && !this.host.engaged(e.id))) continue;
      const v = Math.hypot(vx, vy);
      nx = dist > 0.05 ? nx / dist : vx / v;
      ny = dist > 0.05 ? ny / dist : vy / v;
      const orb = ride === Ride.Orb;
      const fresh = now - (this.rested.get(e.id) ?? -Infinity) >= RAM_REST_MS;
      // The orb bounces every time; everybody else once, and after that they can squeeze past
      if (!fresh && !orb) continue;
      const into = vx * nx + vy * ny;
      if (orb) {
        d.vx -= 2.05 * into * nx;
        d.vy -= 2.05 * into * ny;
        d.boost = Math.max(d.boost, 0.16);
        this.bounced(++d.combo);
        playSfx("boing");
      } else {
        const { back } = shareRam(into, ride, e.vehicle);
        // People give way; rides do not
        const k = e.vehicle === 0 && ride !== Ride.Feet ? Math.min(back * 0.35, into * 0.5) : back;
        if (ride === Ride.Boat) transport.shoveBoat(-nx * k, -ny * k);
        else {
          d.vx -= nx * k;
          d.vy -= ny * k;
          if (e.vehicle !== 0 || ride === Ride.Feet) d.boost = Math.max(d.boost, 0.2);
        }
      }
      if (!fresh) return;
      this.rested.set(e.id, now);
      if (this.rested.size > 60) this.rested.clear();
      if (ride === Ride.Barrow && e.isNpc && d.boost > 0 && e.vehicle === 0 && this.scoop(e.id)) return;
      this.host.send({ k: "ram", x, y, to: e.id, a: packRam(nx * into, ny * into) });
      this.show(now, e.id, e.x, e.y, ride, into, 1);
      const says = SAYS[ride];
      if (says && now - this.saidAt > 6000) {
        this.saidAt = now;
        player.chatText = pick(says, now / 6000);
        player.chatUntil = now + 3400;
      }
      return;
    }
  }

  /** What anybody watching sees and hears. `near`: 0 to 1. */
  private show(now: number, id: number, x: number, y: number, ride: number, speed: number, near: number): void {
    const e = this.host.entities().get(id);
    this.host.hop(id === this.host.myId() ? 0 : id);
    if (ride === Ride.Boat) this.fx.ring("drop", x, y, 2, 12, 2.4, 60);
    else {
      this.fx.ring("star", x, y, 16, Math.min(9, 4 + Math.floor(speed / 2)), 2.6, 46);
      this.fx.ring(ride === Ride.Unzan || ride === Ride.Scooter ? "steam" : "dust", x, y, 4, 6, 1.8, 16);
    }
    if (near > 0.35 && ride !== Ride.Orb) playSfx(speed > 7 ? "headbutt" : "step");
    if (!e?.isNpc || now < e.chatUntil) return;
    const pool = HIT_BY[ride];
    e.chatText = pick(pool && (id + now / 2600) % 3 > 0.8 ? pool : OUCH, id + now / 2600);
    e.chatUntil = now + 2600;
  }

  onRam(ev: ToyEvent, now: number): void {
    const { host } = this;
    const { player, transport } = host;
    const by = ev.ride ?? 0;
    const hit = ramOf(ev.a ?? 0);
    const mine = ev.to === host.myId();
    const e = mine ? null : host.entities().get(ev.to ?? 0);
    const at = mine ? (transport.boatPose() ?? player) : e;
    if (!at) return;
    this.show(now, ev.to!, at.x, at.y, by, hit.speed, 1 - Math.hypot(at.x - player.x, at.y - player.y) / 16);
    if (!mine) return;
    if (transport.boatPose()) {
      const { push } = shareRam(hit.speed, by, Ride.Boat);
      transport.shoveBoat(hit.dx * push, hit.dy * push);
      return;
    }
    if (transport.isActive()) return;
    const ride = player.ride || host.ride();
    if (ride === Ride.Feet || (ride !== 0 && ride < Ride.Ski)) {
      if (ride === Ride.Genjii) {
        player.chatText = pick(UNMOVED, now / 3000);
        player.chatUntil = now + 3400;
      }
      const { push } = shareRam(hit.speed, by, ride);
      player.shove(hit.dx * push, hit.dy * push);
      host.shake(Math.min(6, push * 0.6), 160);
      return;
    }
    if (ride !== 0 || now < this.safeUntil || !host.loose()) return;
    this.safeUntil = now + GRACE_MS;
    const spec = ramSpec(by);
    const free = (x: number, y: number) => (host.grid.isWalkable(x, y) || host.ice(x, y)) && !host.grid.isTaken(x, y, host.myId());
    const to = spec.style === Flight.Rise ? { x: Math.round(player.x), y: Math.round(player.y) } : tumble(player.x, player.y, hit.dx, hit.dy, Math.max(1, spec.tiles * Math.min(1, hit.speed / 9)), free);
    host.shake(4, 200);
    if (to) transport.throwPlayer(spec.style, player.x, player.y, to.x, to.y, host.grid, now, [], "One finger. He was being gentle.");
  }
}
