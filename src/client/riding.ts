/**
 * The local rider (`riding.ts`): what happens when a ride hits something, takes off, blows up or runs out of water to
 * be over. The handling is in `drive.ts`, the pictures in `ride_fx.ts`.
 */
import type { TownGrid } from "../shared/grid";
import { Dir, type VehicleKind } from "../shared/protocol";
import { Giant, GIANT_AT, GIANT_ID } from "../shared/giant";
import type { Colossus } from "./giant";
import { onTrain, TRAIN_FROM, TRAIN_ID, TRAIN_TO, TRAIN_Y, trainAt } from "../shared/train";
import { LOAD_MAX, Ride, RIDES, rideSpec, TRICK_BOOST, TRICK_STALL } from "../shared/rides";
import { Flight, type ToyAsk, type ToyEvent } from "../shared/toys";
import { isCarrier, SLED_ID } from "../shared/carrier";
import { benchOf } from "../shared/strays";
import type { Strays } from "./strays";
import { Convoy, type Head } from "./convoy";
import { Circuit, clockText, type CircuitHost } from "./circuit";
import { handOver, linkTo } from "./link";
import { DriveEvent, TILT } from "./drive";
import type { RemoteEntity } from "./net";
import type { LocalPlayer } from "./player";
import { hornOf } from "../shared/kit";
import { honk } from "./horns";
import { FACE, RideFx } from "./ride_fx";
import type { SpriteRef } from "./sprites";
import { RideSound } from "./ride_sound";
import { Scrum } from "./scrum";
import { playSfx } from "./sfx";
import { pixelArt } from "./toys";
import type { TransportController } from "./transport";

/** Something with places on it that somebody else is looking after. */
export interface Carriage {
  head(): Head | null;
  seat(id: number): { x: number; y: number; up: number };
}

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
  /** Hisoutensoku stepped on them. */
  trodden(id: number): void;
  send(ask: ToyAsk): void;
  myId(): number;
  /** Out loud. */
  hail(text: string): void;
  /** Paint, charm and horn, ours. */
  kit(): number;
  garage(): void;
  lapSlip(text: string | null): void;
  photo(title: string, line: string): void;
  me(): { name: string; skin: number; kit: number };
  shade: CircuitHost["shade"];
  note(deed: "rival"): void;
  sprite(path: string): SpriteRef | null;
  /** Under the mallet's spell, and which way. */
  size(): number;
  clockSec(now: number): number;
  /** Which way the keys point. */
  intent(): { x: number; y: number };
  /** The visor lights up and steam comes out of the pipes. */
  salute(x: number, y: number): void;
  person(sheet: string, x: number, y: number, z: number): void;
  /** Outdoors with both feet on the ground, and nothing open. */
  loose(): boolean;
  /** In Suika's ring with them. */
  engaged(id: number): boolean;
  /** Water that will hold us up, just now. */
  ice(x: number, y: number): boolean;
  /** The slippery part of it. */
  /** Hardly any weight on our feet. */
  light(): boolean;
  slick(x: number, y: number): boolean;
}

const CHEERS = ["Wheee!", "Faster!", "Again! Again!", "I regret nothing!", "Is this safe? Never mind!", "Choo choo!"];
const SCOOPED = ["I was only resting my eyes.", "…Is this the bus?", "I am not dead, you know.", "Oh. Comfortable, actually.", "Mind the hat!"];

const HONKED = ["All right, all right!", "I heard you the first time.", "There is no need for that.", "Eep!", "Go round!", "Was that a crow?"];
const SERMON = [
  "To brake is to doubt.",
  "All things pass. Mostly on the left.",
  "The wheel turns. That is the whole of the teaching, and also the vehicle.",
  "Attachment to the kerb is suffering.",
  "Namusan! Mind the pedestrians!",
  "Speed is an illusion. So is the limit.",
];
const STORIES = [
  "The shrine maiden rode me before she could fly. She steered with her heels.",
  "In my day a lake had one fairy, and she said good morning.",
  "I had this beard before it was fashionable, and also after.",
  "Everybody is in such a hurry. Where is it all going? The pond is right here.",
  "I once raced a rabbit. I will not say who won. It was me.",
  "They used to be five screens long, the old days.",
  "Do not mention my speed. Mention it in the water.",
  "She said she would be back to fetch me. That was some reincarnations ago.",
];

let ice: SpriteRef | null = null;
function icicle(): SpriteRef {
  return (ice ??= pixelArt(7, 21, (box) => {
    box(0, 0, 7, 9, "#0ea5e9");
    box(1, 0, 5, 14, "#0ea5e9");
    box(2, 0, 3, 18, "#0ea5e9");
    box(3, 0, 1, 21, "#0ea5e9");
    box(1, 1, 5, 8, "#7dd3fc");
    box(2, 1, 3, 13, "#7dd3fc");
    box(3, 1, 1, 17, "#e0f7ff");
    box(2, 1, 1, 9, "#ffffff");
  }));
}

export class Riding {
  readonly fx: RideFx;
  private readonly sound = new RideSound();
  readonly scrum: Scrum;
  private readonly hinted = new Set<number>();
  readonly convoy = new Convoy();
  /** While we are holding on to somebody. */
  private joinedAt = 0;
  private joinedFrom = { x: 0, y: 0 };
  private saidAt = 0;
  private saidTo = 0;
  private lostAt = 0;
  private cheeredAt = 0;

  readonly circuit: Circuit;

  /** Hisoutensoku, once somebody has been near it or has woken it. */
  giant: Colossus | null = null;
  /** Benches on the run, if there have been any. */
  strays: Strays | null = null;
  private readonly onBench = new Map<number, number>();
  private fetching = false;
  private missed: ToyEvent | null = null;
  /** Coming down from its shoulder. */
  private drop = { px: 0, at: -Infinity };

  private fetchGiant(): void {
    if (this.fetching) return;
    this.fetching = true;
    void import("./giant").then(({ Colossus }) => {
      const { host, fx } = this;
      this.giant = new Colossus({
        me: () => host.player,
        entities: () => host.entities(),
        toast: (text, ms) => host.toast(text, ms),
        shake: (px, ms) => host.shake(px, ms),
        hop: (id) => host.hop(id),
        trodden: (id) => host.trodden(id),
        sprite: (path) => host.sprite(path),
        puff: (x, y, n, spread, up) => fx.ring("steam", x, y, 6, n, spread / 10, up),
        salute: (x, y) => host.salute(x, y),
        aboard: () => this.convoy.root(0) === GIANT_ID,
      });
      if (this.missed) this.giant.onEvent(this.missed, this.now);
      this.missed = null;
    }).catch(() => (this.fetching = false));
  }

  onGiant(ev: ToyEvent, now: number): void {
    if (this.giant) this.giant.onEvent(ev, now);
    else {
      this.missed = ev;
      this.fetchGiant();
    }
  }

  /** On a bench, and the bench is on its way somewhere. */
  benched(id: number): boolean {
    return this.onBench.has(id);
  }

  /** How far above the ground somebody is because of it. */
  upOf(id: number): number {
    const up = this.giant?.riders.get(id) ?? this.onBench.get(id);
    if (up !== undefined) return up;
    const u = id === 0 ? (this.now - this.drop.at) / 420 : 1;
    return u < 1 ? this.drop.px * (1 - u * u) : 0;
  }

  /** The other fist goes off, with us on it. */
  private punch(now: number): void {
    const { host, giant } = this;
    const { player, grid } = host;
    if (!giant?.carries()) return;
    const hand = giant.punch(now);
    if (hand === null) {
      host.toast("Both fists are still on their way back.", 2200);
      return;
    }
    const want = host.intent();
    const n = Math.hypot(want.x, want.y);
    const [dx, dy] = n > 0.1 ? [want.x / n, want.y / n] : FACE[giant.pose!.side ? Dir.Left : Dir.Down]!;
    let to: { x: number; y: number } | null = null;
    for (let far = 14; far >= 8 && !to; far -= 2) to = grid.findNearestWalkable(player.x + dx * far, player.y + dy * far, 3);
    to ??= grid.findNearestWalkable(player.x + dx * 8, player.y + dy * 8, 12);
    if (!to) return;
    const { x, y } = player;
    this.convoy.unlink(0);
    host.send({ k: "hitch", x, y, a: 0 });
    host.setRide(0);
    playSfx("catapult");
    host.shake(5, 240);
    player.chatText = "ROCKET PUNCH!!";
    player.chatUntil = now + 1700;
    host.transport.throwPlayer(Flight.Fist, x, y, to.x, to.y, grid, now);
  }

  constructor(private readonly host: RidingHost) {
    this.circuit = new Circuit(pixelArt, {
      slip: (text) => host.lapSlip(text),
      say: (text) => host.hail(text),
      sound: (kind) => playSfx(kind === "start" ? "classbell" : kind === "finish" ? "shutter" : kind === "gate" ? "coin" : "step"),
      photo: (title, line) => host.photo(title, line),
      me: () => host.me(),
      shade: (...a) => host.shade(...a),
      won: () => host.note("rival"),
    });
    this.fx = new RideFx(pixelArt, (x, y) => host.grid.isWater(x, y) && !host.ice(x, y));
    host.player.driveWorld = { land: (x, y) => host.grid.isWalkable(x, y) || host.ice(x, y), water: (x, y) => host.grid.isWater(x, y), ice: (x, y) => host.slick(x, y) && !host.grid.isWalkable(x, y), get light() { return host.light(); } };
    host.player.onDrive = (events) => this.happened(events);
    this.scrum = new Scrum(host, this.fx, (id) => this.convoy.root(id) === 0 || Boolean(this.giant?.riders.has(id)), (id) => this.scoop(id), (n) => this.count(n));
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

  /** Nothing is said about the ones passed over on the way to the one that was wanted. */
  mounted(ride: VehicleKind, announce: boolean): void {
    window.clearTimeout(this.settling);
    if (ride === 0) return;
    this.settling = window.setTimeout(() => {
      if (this.host.ride() !== ride) return;
      if (announce) this.host.hail(rideSpec(ride).hail);
      if (this.hinted.has(ride)) return;
      this.hinted.add(ride);
      this.host.toast(rideSpec(ride).hint, 5200);
    }, 800);
  }

  private settling = 0;

  /** The sign at the line. */
  interact(preset: string | undefined, open: (title: string, text: string, options: Array<{ prompt: string; answer: string; onSelect?: () => void }>) => void): boolean {
    if (preset === "nitori_garage") {
      this.host.garage();
      return true;
    }
    if (preset !== "circuit_sign") return false;
    const rows = RIDES.map((r, i) => ({ r, best: i > 0 ? this.circuit.bestOf(i) : null })).filter((o) => o.best);
    const list = rows.sort((a, b) => a.best!.ms - b.best!.ms).map((o) => `${o.r.name} ${clockText(o.best!.ms)}`).join(", ");
    open("Campus Circuit", rows.length ? `Your best times: ${list}.` : "Once round Misty Lake, either way about, on anything that moves. No times yet. The board looks hopeful.", [
      ...rows.slice(0, 2).flatMap((o) => {
        const ride = RIDES.indexOf(o.r);
        const code = this.circuit.parcel(ride);
        return code ? [{ prompt: `Send my ghost to somebody (${o.r.name}, ${clockText(o.best!.ms)})`, answer: "", onSelect: () => this.send(code) }] : [];
      }),
      ...(this.circuit.guest ? [{ prompt: `Send ${this.circuit.guest.name}'s ghost home`, answer: "", onSelect: () => this.circuit.dismiss() }] : []),
      { prompt: "Where does it go?", answer: "Over the line in front of this sign on any ride and the clock starts. Then the Shrine Bridge, the north shore and the west bridge, in that order or the other, and back here. *Short cuts over water are allowed*, says the notice. It was written by a witch." },
      { prompt: "Who is the ghost?", answer: "You, on your best lap so far on that ride. It never gets tired and it never looks back." },
      { prompt: "Who takes the picture?", answer: "Aya. She will not say where she stands." },
    ]);
    return true;
  }

  private send(code: string): void {
    void handOver(linkTo("lap", code));
    this.host.toast("Your ghost is folded up small and in your clipboard. Paste it to somebody. It will be waiting for them at the line.", 5600);
  }

  /** Somebody's best, out of a link. */
  challenged(code: string): void {
    const r = this.circuit.meet(code);
    this.host.toast(r ? `${r.name}'s ghost is waiting at the line by the lake: ${rideSpec(r.ride).name}, ${clockText(r.ms)}. Go round on anything you like.` : "There was a ghost in that link, but it has got out. Ask for another.", 7200);
  }

  // ── Horns ──

  horn(now: number): void {
    if (this.host.ride() === 0 || now - this.honkedAt < 700) return;
    this.honkedAt = now;
    const { x, y } = this.host.player;
    honk(hornOf(this.host.kit()));
    this.scatter(x, y, now);
    this.host.send({ k: "horn", x, y });
  }

  onHorn(ev: ToyEvent, now: number): void {
    const { x, y } = this.host.player;
    honk(ev.a ?? 0, Math.max(0, 1 - Math.hypot(ev.x - x, ev.y - y) / 18));
    this.scatter(ev.x, ev.y, now);
  }

  /** Residents in the way jump. */
  private scatter(x: number, y: number, now: number): void {
    let said = false;
    for (const e of this.host.entities().values()) {
      if (!e.isNpc || e.sitting || Math.hypot(e.x - x, e.y - y) > 3.2) continue;
      this.host.hop(e.id);
      if (said || now < e.chatUntil) continue;
      said = true;
      e.chatText = HONKED[(e.id + Math.floor(now / 1000)) % HONKED.length]!;
      e.chatUntil = now + 2600;
    }
  }

  private honkedAt = -Infinity;

  /** A resident has arrived, into something. */
  onCrash(ev: ToyEvent): void {
    this.fx.ring("green", ev.x, ev.y, 16, 16, 3.4, 40);
    this.fx.ring("petal", ev.x, ev.y, 10, 22, 2.4, 30);
    this.host.hop(ev.id);
    const d = Math.hypot(ev.x - this.host.player.x, ev.y - this.host.player.y);
    if (d > 14) return;
    playSfx("headbutt");
    if (d < 7) this.host.shake(3, 200);
  }

  // ── Holding on to somebody ──

  private readonly carriages = new Map<number, Carriage>();

  /** The group project, a coat, a toad: for as long as somebody is in it. */
  carriage(id: number, c: Carriage | null): void {
    if (c) this.carriages.set(id, c);
    else this.carriages.delete(id);
  }

  hold(id: number, on: number, now: number): void {
    this.convoy.link(id, on, now);
  }

  release(id: number): void {
    this.convoy.unlink(id);
  }

  get towed(): boolean {
    return this.host.ride() === Ride.Tow;
  }

  /** Somebody on a ride, close enough to climb on behind. */
  offer(): { id: number; label: string } | null {
    if (this.towed) return null;
    const at = this.host.player;
    if (this.giant?.offers(at.x, at.y)) return { id: GIANT_ID, label: "Climb up Hisoutensoku" };
    // Not in the last few tiles, where it would only put them off again
    if (at.x < TRAIN_TO - 6 && onTrain(this.host.clockSec(this.now), at.x, at.y, 0.6)) return { id: TRAIN_ID, label: "Climb on the roof" };
    if (this.host.ride() === Ride.Barrow) return this.cargo();
    const { player } = this.host;
    let best: RemoteEntity | null = null;
    let bestD = 2.2;
    for (const e of this.host.entities().values()) {
      // On the sled one sits down, in a seat
      if (e.isNpc || e.vehicle === 0 || [0, SLED_ID].includes(this.convoy.root(e.id))) continue;
      const d = Math.hypot(e.x - player.x, e.y - player.y);
      if (d < bestD || (e.vehicle === Ride.Boat && !best && d < 4.5)) {
        bestD = d;
        best = e;
      }
    }
    if (best?.vehicle === Ride.Boat) return { id: best.id, label: `Water-ski behind ${best.name}` };
    return best && { id: best.id, label: `${best.vehicle === Ride.Barrow ? "Climb in with" : "Get on behind"} ${best.name}` };
  }

  /** With the barrow in our hands: somebody to collect, or a load to tip out (id 0). */
  private cargo(): { id: number; label: string } | null {
    const { player } = this.host;
    const load = this.convoy.train(0).filter((id) => this.host.entities().get(id)?.isNpc).length;
    let best: RemoteEntity | null = null;
    let bestD = 1.9;
    if (load < LOAD_MAX) {
      for (const e of this.host.entities().values()) {
        if (!e.isNpc || e.sitting || e.vehicle !== 0 || e.talking) continue;
        const d = Math.hypot(e.x - player.x, e.y - player.y);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
    }
    if (best) return { id: best.id, label: `Collect ${best.name}` };
    return load > 0 ? { id: 0, label: load === 1 ? "Tip them out" : `Tip out all ${load}` } : null;
  }

  /** `E`: whatever was offered. */
  accept(id: number, now: number): void {
    const { host } = this;
    if (host.ride() !== Ride.Barrow || id < 0) {
      this.takeHold(id, now);
      return;
    }
    if (now - this.askedAt < 350) return;
    this.askedAt = now;
    host.send({ k: "hitch", x: host.player.x, y: host.player.y, a: 3, to: id });
    if (id === 0) {
      const names = this.convoy.train(0).filter((n) => host.entities().get(n)?.isNpc);
      const bath = Math.hypot(host.player.x + 34, host.player.y + 19.5) < 5;
      host.toast(bath ? `${names.length} delivered to the hot spring, warm and only slightly surprised.` : names.length >= 3 ? `${names.length} tipped out. Orin counts them twice: all alive. Pity.` : "Tipped out, gently, more or less.", 3600);
      playSfx("land");
      return;
    }
    window.setTimeout(() => {
      if (host.ride() === Ride.Barrow && !this.convoy.train(0).includes(id)) host.toast(`${host.entities().get(id)?.name ?? "They"} is not going anywhere.`, 2400);
    }, 1400);
  }

  private askedAt = 0;

  takeHold(id: number, now: number): void {
    const { host } = this;
    if (host.player.drive.overWater) return;
    const root = this.convoy.root(id);
    // The engine keeps its own list of who sits where
    const to = id < 0 ? id : this.convoy.tail(root);
    host.player.snapTo(host.player.x, host.player.y);
    this.joinedFrom = { x: host.player.x, y: host.player.y };
    this.joinedAt = this.lostAt = now;
    host.setRide(Ride.Tow);
    this.convoy.link(0, to, now);
    this.tell(to, 1, now);
    playSfx("bike");
    if (benchOf(id) >= 0 || isCarrier(id)) return;
    if (id === GIANT_ID) host.toast("Up on its shoulders. Hold a direction and press Space for the rocket punch. R to jump off.", 5200);
    else if (id === TRAIN_ID) host.toast("All aboard, or at least on top. Space to cheer, R to jump off.", 4200);
    else host.toast(`${host.entities().get(root)?.vehicle === Ride.Barrow ? "In with" : "On behind"} ${host.entities().get(root)?.name ?? "them"}. Space to cheer, R to let go.`, 4200);
  }

  private tell(to: number, a: number, now: number): void {
    this.saidAt = now;
    this.saidTo = to;
    this.host.send({ k: "hitch", x: this.host.player.x, y: this.host.player.y, a, to });
  }

  /** Let go of, in mid-air. Somebody else says where we come down. */
  thrown(): void {
    this.convoy.unlink(0);
    this.host.send({ k: "hitch", x: this.host.player.x, y: this.host.player.y, a: 0 });
    this.host.setRide(0);
  }

  /** Off, wherever that happens to be. */
  letGo(why = ""): void {
    const { player, grid } = this.host;
    if (this.convoy.root(0) === GIANT_ID) this.drop = { px: this.upOf(0), at: this.now };
    this.convoy.unlink(0);
    this.host.send({ k: "hitch", x: player.x, y: player.y, a: 0 });
    if (grid.isWater(player.x, player.y) && !grid.isWalkable(player.x, player.y) && !this.host.ice(player.x, player.y)) {
      this.overboard(why || "Splash. That was not the place to let go.");
      return;
    }
    const at = grid.isWalkable(player.x, player.y) || this.host.ice(player.x, player.y) ? player : (grid.findNearestWalkable(player.x, player.y, 6) ?? player);
    const { x, y } = player;
    player.snapTo(at.x, at.y);
    player.visErrX = x - player.x;
    player.visErrY = y - player.y;
    this.host.setRide(0);
    if (why) this.host.toast(why, 3000);
  }

  cheer(now: number): void {
    if (this.convoy.root(0) === GIANT_ID) {
      this.punch(now);
      return;
    }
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
    const who = this.host.entities().get(ev.id);
    const name = who?.name ?? "Somebody";
    if (who?.isNpc) {
      who.chatText = SCOOPED[ev.id % SCOOPED.length]!;
      who.chatUntil = now + 2600;
      playSfx("land");
      return;
    }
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
    const boat = this.host.transport.boatPose();
    const mine = boat ? Ride.Boat : this.host.ride();
    const train = trainAt(this.host.clockSec(now));
    const giant = this.giant?.pose ?? null;
    const head = (id: number): Head | null => {
      if (id === GIANT_ID) return giant && giant.phase <= Giant.Leak ? { x: giant.x, y: giant.y, dir: giant.side ? Dir.Left : Dir.Down, ride: Ride.Boat } : null;
      if (id === TRAIN_ID) return train && { x: train.x, y: TRAIN_Y, dir: Dir.Right, ride: Ride.Boat };
      if (isCarrier(id)) return this.carriages.get(id)?.head() ?? null;
      if (benchOf(id) >= 0) {
        const at = this.strays?.head(id);
        return at ? { ...at, ride: Ride.Boat } : null;
      }
      if (id === 0 && boat) return { x: boat.x, y: boat.y, dir: boat.dir, ride: mine };
      if (id === 0) return { x, y, dir: player.dir, ride: mine };
      const e = entities.get(id);
      return e && !e.sitting ? { x: e.x, y: e.y, dir: e.dir, ride: e.vehicle } : null;
    };
    const riders: number[] = mine !== 0 ? [0] : [];
    if (train) riders.push(TRAIN_ID);
    if (giant) riders.push(GIANT_ID);
    riders.push(...this.carriages.keys());
    this.giant?.riders.clear();
    this.onBench.clear();
    if (this.strays) {
      this.strays.clearSeats();
      riders.push(...this.strays.heads());
    }
    for (const e of entities.values()) if (!e.sitting && e.vehicle !== 0) riders.push(e.id);
    this.convoy.update(now, head, riders, (wx, wy) => this.host.grid.isWater(wx, wy) && !this.host.grid.isWalkable(wx, wy) && !this.host.ice(wx, wy));
    let me: { x: number; y: number } | null = null;
    let seat = 0;
    for (const p of this.convoy.places) {
      if (p.root === GIANT_ID) {
        const at = this.giant!.seat(seat++);
        p.x = at.x;
        p.y = at.y;
        this.giant!.riders.set(p.id, at.up);
      }
      const inside = isCarrier(p.root);
      const bench = benchOf(p.root) >= 0 || inside;
      if (bench) {
        const at = inside ? this.carriages.get(p.root)!.seat(p.id) : this.strays!.seat(p.root, p.id);
        p.x = at.x;
        p.y = at.y;
        this.onBench.set(p.id, at.up);
      }
      const lead = p.root === 0 ? player : entities.get(p.root);
      const moving = bench || p.root === GIANT_ID ? false : p.root === TRAIN_ID ? Boolean(train?.moving) : p.root === 0 && boat ? boat.moving : Boolean(lead?.moving);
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
      if (e.isNpc && !inside && now > e.chatUntil + 1500) {
        e.chatText = "z z z";
        e.chatUntil = now + 1700;
      }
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
      if (now - this.lostAt > 500) this.letGo(benchOf(this.saidTo) >= 0 ? "It trots back to its place, folds its legs in and pretends that nothing has happened." : "End of the line.");
      return null;
    }
    this.lostAt = now;
    player.x = player.prevX = me.x;
    player.y = player.prevY = me.y;
    player.fromX = player.toX = Math.round(me.x);
    player.fromY = player.toY = Math.round(me.y);
    player.visErrX = player.visErrY = 0;
    if (this.convoy.root(0) === TRAIN_ID && me.x > TRAIN_TO - 1.2) {
      this.letGo("All change. The train goes on without you, and does not say where.");
      return null;
    }
    if (giant?.phase === Giant.Leak && giant.u > 0.6 && this.convoy.root(0) === GIANT_ID) {
      this.bailOut(now);
      return null;
    }
    const to = this.convoy.aheadOf(0)!;
    if (to !== this.saidTo) this.tell(to, 1, now);
    else if (now - this.saidAt > 4000) this.tell(to, 2, now);
    return me;
  }

  /** It is about to go, and not anywhere anybody should come along. */
  private bailOut(now: number): void {
    const { player, grid, transport } = this.host;
    const { x, y } = player;
    // One bank or another, not all the same one
    const a = this.host.myId() * 2.4;
    const bank = grid.findNearestWalkable(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 16) ?? { x: GIANT_AT.x, y: GIANT_AT.y - 4 };
    this.convoy.unlink(0);
    this.host.send({ k: "hitch", x, y, a: 0 });
    this.host.setRide(0);
    playSfx("boing");
    transport.throwPlayer(Flight.Fist, x, y, bank.x, bank.y, grid, now);
    this.host.toast("It threw its passengers clear. With a fist, but kindly.", 3600);
  }

  /** How we are drawn: behind the rider, or on a cushion. */
  private seat: VehicleKind = Ride.Tow;
  get drawnRide(): VehicleKind {
    return this.towed ? this.seat : this.host.ride();
  }

  private story = Math.floor(Math.random() * 8);

  private happened(events: readonly DriveEvent[]): void {
    const { host } = this;
    const { player } = host;
    const d = player.drive;
    const ride = host.ride();
    for (const e of events) {
      switch (e) {
        case DriveEvent.Launch:
          playSfx(ride === Ride.Broom ? "spell" : ride === Ride.Scooter && d.power >= 1 ? "catapult" : ride === Ride.Orb ? "boing" : ride === Ride.Genjii ? "splash" : ride === Ride.Ufo ? "gap" : "transit");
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
        case DriveEvent.Story:
          player.chatText = `Genjii: “${STORIES[this.story++ % STORIES.length]!}”`;
          player.chatUntil = performance.now() + 5200;
          break;
        case DriveEvent.Punch: {
          const [dx, dy] = FACE[player.dir]!;
          const far = 5 + d.power * 9;
          const to = this.host.grid.findNearestWalkable(player.x + dx * far, player.y + dy * far, 8);
          if (!to) break;
          playSfx("headbutt");
          host.shake(5, 220);
          this.fx.ring("steam", player.x, player.y, 14, 14, 3.2, 30);
          player.chatText = d.power >= 1 ? "UNZAAAAAN!" : "Unzan!";
          player.chatUntil = performance.now() + 1500;
          host.transport.throwPlayer(Flight.Kick, player.x, player.y, to.x, to.y, host.grid, performance.now(), [], "Unzan was being gentle.");
          return;
        }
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

  /** The barrow at a run: whoever it meets goes in, if there is room and they have nothing on. */
  private scoop(id: number): boolean {
    const { host } = this;
    if (this.convoy.train(0).filter((n) => host.entities().get(n)?.isNpc).length >= LOAD_MAX) return false;
    host.send({ k: "hitch", x: host.player.x, y: host.player.y, a: 3, to: id });
    host.hop(id);
    playSfx("land");
    return true;
  }

  /** Out of a gap, and only as much of it as is out. */
  private drawTrain(board: Parameters<RideFx["collect"]>[0], myX: number, myY: number): void {
    const t = trainAt(this.host.clockSec(this.now));
    if (!t || Math.abs(myY - TRAIN_Y) > 20) return;
    const sheet = this.host.sprite("rides/train.png");
    const open = Math.min(1, t.into / 0.6);
    if (t.into < 26) this.fx.rift(board, TRAIN_FROM, TRAIN_Y, open);
    if (t.x > TRAIN_TO - 16) this.fx.rift(board, TRAIN_TO, TRAIN_Y, 1);
    if (!sheet) return;
    for (let k = 1; k >= 0; k--) {
      const right = t.x - k * 3.3;
      const a = Math.max(TRAIN_FROM, right - 3.25);
      const b = Math.min(TRAIN_TO, right);
      if (b - a < 0.05 || Math.abs((a + b) / 2 - myX) > 34) continue;
      const ref = this.cars[k]!;
      ref.img = sheet.img;
      ref.sx = sheet.sx + k * 104 + Math.round((a - right + 3.25) * 32);
      ref.sy = sheet.sy;
      ref.w = Math.max(1, Math.round((b - a) * 32));
      ref.h = 62;
      board(ref, (a + b) / 2, TRAIN_Y, 29 + (t.moving ? Math.round(Math.sin(this.now * 0.03 + k * 2)) * 0.5 : 0) - 14, ref.w, 62);
    }
  }

  private readonly cars: [SpriteRef, SpriteRef] = [0, 1].map(() => ({ img: null as unknown as SpriteRef["img"], sx: 0, sy: 0, w: 1, h: 62 })) as [SpriteRef, SpriteRef];
  private trainSaid = 0;
  private sermonAt = 0;

  private happenings(now: number): void {
    const { player } = this.host;
    const t = trainAt(this.host.clockSec(now));
    if (t && t.into < 14 && now - this.trainSaid > 60_000 && Math.hypot(player.x + 30, player.y - TRAIN_Y) < 24) {
      this.trainSaid = now;
      playSfx("transit");
      this.host.toast("An abandoned train has come out of a gap on the south road. There are no rails there.", 4600);
    }
    const ride = this.host.ride();
    if (ride === Ride.Motorcycle && player.drive.speed > 7 && now > this.sermonAt) {
      this.sermonAt = now + 9000;
      player.chatText = SERMON[Math.floor(now / 9000) % SERMON.length]!;
      player.chatUntil = now + 4200;
    }
    if (ride === Ride.Bowl && this.host.size() >= 1) {
      if (player.drive.overWater) this.overboard("Full size again. The bowl is now a hat.");
      else {
        player.drive.stop();
        this.host.setRide(0);
        this.host.toast("Full size again. The bowl is just a bowl.", 3000);
      }
    }
  }

  collect(board: Parameters<RideFx["collect"]>[0], myX: number, myY: number): void {
    this.drawTrain(board, myX, myY);
    this.giant?.collect(board, icicle);
    for (const p of this.convoy.places) if (p.ride === Ride.Tow || p.ride === Ride.Ski) this.fx.rope(board, p.fx, p.fy, p.id === 0 ? myX : p.x, p.id === 0 ? myY : p.y);
    this.fx.collect(board);
    this.fx.gauge(board, myX, myY, this.ride, this.charge);
    this.circuit.collect(board, (sheet, x, y, z) => this.host.person(sheet, x, y, z), this.now, myX, myY);
  }

  private now = 0;

  frame(now: number, dt: number, renderX: number, renderY: number, outdoors: boolean): void {
    const { player } = this.host;
    this.now = now;
    if (outdoors && !this.giant && Math.hypot(player.x - GIANT_AT.x, player.y - GIANT_AT.y) < 26) this.fetchGiant();
    this.giant?.frame(now, this.host.clockSec(now), outdoors);
    this.circuit.update(now, player.x, player.y, outdoors && !this.towed && !this.host.transport.isActive() ? this.host.ride() : 0);
    if (outdoors) {
      this.happenings(now);
      const away = this.host.transport.isActive();
      this.fx.track(now, dt, 0, renderX, renderY, player.dir, away ? 0 : this.drawnRide, this.trick);
      for (const e of this.host.entities().values()) if (!e.sitting) this.fx.track(now, dt, e.id, e.x, e.y, e.dir, e.vehicle, e.trick);
    }
    this.fx.tick(now, dt);
    const lead = this.towed ? this.convoy.root(0) : 0;
    this.sound.set(!outdoors ? 0 : lead === 0 ? this.host.ride() : (lead === GIANT_ID ? 0 : lead === TRAIN_ID ? Ride.Motorcycle : (this.host.entities().get(lead)?.vehicle ?? 0)), outdoors ? this.fx.speedOf(0) : 0, now);
  }
}
