/** The Netherworld, from inside (`shared/nether.ts`): stairs, trays, bodies left on the step, shears, dinner and Myon. */
import {
  BODY_REACH, DOODLES, EDGE, Feast, FOOT, Ghost, GRAB, HEAD, HOUSE, MIDDLE, Myon, PASS_MS, PHANTOMS, PLACES, PLACE_STEP, PLACE_X, POSES, SHEET, STAIRS, STAIR_LOOP, STAIR_PERIOD, STEPS_PER_TILE,
  TABLE_Y, tossZ, TOSSES, TOSS_SEC, Tray, Trim,
} from "../shared/nether";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import type { ToyEvent } from "../shared/toys";
import { topiary } from "./interiorart/nether";
import { mood } from "./interiorart/mood";
import type { RemoteEntity } from "./net";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import type { PartyLender } from "./toys_party";

const T = 32;
/** Each time round. */
const FURTHER = [
  "The stairs go on.",
  "The stairs go on. You are sure you have seen that lantern.",
  "A ghost overtakes you, and nods.",
  "You have now climbed higher than the mountain. The mountain has written to complain.",
  "It would help not to count.",
];
const OUCH = ["Not again.", "Mind the—", "Is there a rail? There is no rail.", "Wheee. Ow. Wheee. Ow."];
const DRIFT = ["Brrr!", "Somebody walked over my grave.", "Was that… you?", "Cold! Cold cold cold."];
const KNOWS = ["“Nine out of ten. The ears are very good.”", "“Who planted this here? It is *excellent*.”", "“It is breathing a little. That is the wind.”", "“Finally, somebody who takes shrubs seriously.”"];
const POSE_KINDS = ["rabbit", "crane", "mushroom", "ghost"] as const;
const POSE_NAMES = ["a rabbit", "a crane", "a mushroom", "Myon"];
const CUT_MS = 50_000;
const FACE_MS = 90_000;

interface Plate {
  kind: number;
  from: number;
  to: number;
  at: number;
}

export class NetherView {
  readonly solids: Solid[] = [];
  private where: "" | typeof STAIRS | typeof HOUSE = "";
  private last = 0;
  /** When we came in. */
  since = 0;

  // The stairs
  private rounds = 0;
  private counting = true;
  private high = 0;
  private sliding = 0;
  private slideFrom = 0;
  private stuckFor = 0;
  private readonly riders = new Map<number, number>();

  // Bodies
  private readonly bodies = new Map<number, { x: number; y: number; skin: number; doodles: number }>();
  private readonly faces = new Map<number, { n: number; until: number }>();
  private brushedAt = 0;
  /** When we may next go straight through somebody who minds. */
  private chillAt = 0;

  // The garden
  private readonly cuts = new Map<number, number>();
  private readonly poses = new Map<number, { kind: number; at: number }>();
  private stillAt = 0;
  private judged = false;
  private askedAt = 0;

  // The sheet
  private toss: { id: number; at: number; hands: number } | null = null;

  // Dinner
  private readonly plates = new Map<number, Plate>();
  private dining = false;
  private eaten = 0;
  private hungry = false;

  // Myon
  private myon = { state: Myon.Home as Myon, by: 0, x: 0, y: 0, vx: 0, vy: 0, at: 0 };
  private told = new Set<string>();

  constructor(private readonly l: PartyLender & { spin(id: number, until: number): void }) {}

  private own(id: number | undefined): number {
    return id === this.l.host.myId() ? 0 : (id ?? -1);
  }

  private once(key: string, text: string, ms = 5200): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  get inside(): boolean {
    return this.where !== "";
  }

  private get ghostly(): boolean {
    return this.bodies.has(0);
  }

  private resident(id: "youmu" | "yuyuko"): RemoteEntity | null {
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && host.skins[e.skinIdx]?.id === id) return e;
    return null;
  }

  private says(e: RemoteEntity | null, text: string, now: number, ms = 3200): void {
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  // ── From the server ──

  on(ev: ToyEvent, now: number): void {
    const id = this.own(ev.id);
    if (ev.k === "ghost") this.onGhost(ev, now);
    else if (ev.k === "tray") {
      if (ev.a) this.riders.set(id, ev.a);
      else this.riders.delete(id);
    } else if (ev.k === "trim") this.onTrim(id, ev, now);
    else if (ev.k === "sheet") {
      this.toss = { id, at: now, hands: Math.max(PHANTOMS, ev.a ?? 0) };
      playSfx("transit");
      if (id === 0) this.l.host.note("sheet");
      for (let i = 0; i < TOSSES; i++) window.setTimeout(() => this.heave(id, i), i * TOSS_SEC * 1000);
    } else if (ev.k === "feast") this.onFeast(ev, now);
    else if (ev.k === "myon") this.onMyon(ev, now);
  }

  private onGhost(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.to);
    if (ev.a === Ghost.Wake) {
      const b = this.bodies.get(id);
      if (!b) return;
      this.bodies.delete(id);
      if (b.doodles > 0) this.faces.set(id, { n: b.doodles, until: now + FACE_MS });
      this.l.hop(id, now);
      if (id !== 0) return;
      playSfx("land");
      const here = this.where === STAIRS && Math.hypot(b.x - host.me.x, b.y - host.me.y) < 3;
      host.toast(b.doodles > 0 ? "You are all in one piece. Why is everybody looking at your face?" : here ? "Back in. It is heavier than you remember." : "Your body catches up with you, out of breath.", 4200);
      if (b.doodles > 0) host.note("doodle");
      return;
    }
    const fresh = !this.bodies.has(id);
    const n = ev.tx ?? 0;
    this.bodies.set(id, { x: ev.x, y: ev.y, skin: ev.skin, doodles: n });
    if (fresh && id === 0) {
      playSfx("gap");
      host.toast("Your body falls asleep on the step. The rest of you gets up. Nobody has told your legs.", 5200);
    } else if (!fresh && ev.a === Ghost.Doodle) {
      playSfx("coin");
      if (id === 0) this.once("tickle", "Something tickles, a long way off. It feels like a brush.", 4200);
    }
  }

  private onTrim(id: number, ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.a === Trim.Pose) this.poses.set(id, { kind: (ev.to ?? 0) % POSES, at: now });
    else if (ev.a === Trim.Move) this.poses.delete(id);
    else if (ev.a === Trim.Praised) this.says(this.resident("youmu"), KNOWS[(ev.to ?? 0) % KNOWS.length]!, now, 4200);
    else if (ev.a === Trim.Cut) {
      this.poses.delete(id);
      this.cuts.set(id, now + CUT_MS);
      const p = this.l.where(id);
      if (p) this.clippings(p.x, p.y, now);
      playSfx("spell");
      this.says(this.resident("youmu"), "There. Much tidier. …It has *shoes*.", now, 3600);
      if (id !== 0) return;
      host.note("trim");
      host.toast("*Snip snip snip.* You held still for too long. You are now a very neat hedge from the ears up.", 4800);
    }
  }

  private clippings(x: number, y: number, now: number): void {
    const leaf = this.leaf;
    this.l.addFx(1100, now, (u, _s, put) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.28 + i;
        put(leaf, x + Math.cos(a) * u * 1.3, y + Math.sin(a) * u * 0.6, 34 + 60 * u * (1 - u) - 34 * u, 6, 4, a + u * 9, 1 - u * u);
      }
    });
  }

  private heave(id: number, i: number): void {
    const now = performance.now();
    const { host } = this.l;
    playSfx(i === TOSSES - 1 ? "catapult" : "boing");
    for (const e of host.entities().values()) if (Math.hypot(e.x - SHEET.x, e.y - SHEET.y) <= EDGE && e.id !== id) this.l.hop(e.id, now);
    if (id !== 0 && Math.hypot(host.me.x - SHEET.x, host.me.y - SHEET.y) <= EDGE) this.l.hop(0, now);
    if (i < TOSSES - 1) return;
    this.l.spin(id, now + TOSS_SEC * 900);
    const petal = this.petal;
    this.l.addFx(2600, now + TOSS_SEC * 500, (u, sec, put) => {
      for (let k = 0; k < 34; k++) {
        const a = k * 2.4;
        put(petal, SHEET.x + Math.cos(a) * (0.6 + u * 3.4), SHEET.y + Math.sin(a) * (0.3 + u * 1.6), 210 * (1 - u) + Math.sin(sec * 3 + k) * 8, 5, 4, a + sec * 3, 1 - u * u);
      }
    });
    if (id === 0) host.toast("For a moment you are up in the blossom, and everybody else is very small and holding a sheet.", 4200);
  }

  private onFeast(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const yuyuko = this.resident("yuyuko");
    const near = Math.abs(host.me.y - TABLE_Y) < 7;
    switch (ev.a) {
      case Feast.Out:
        if (this.own(ev.id) === 0) host.toast("Nobody answers. Yuyuko is out, having dinner, so that she will be hungry for dinner.", 4200);
        return;
      case Feast.Start:
        this.dining = true;
        this.hungry = false;
        this.plates.clear();
        this.eaten = ev.tx ?? 0;
        if (near) {
          playSfx("taiko");
          host.toast("Dinner. The kitchen sends it out at this end and Yuyuko sits at that one. X slides the dish in front of you along. Do not let her wait.", 5600);
          this.says(yuyuko, "Oh! Is that for me?", now);
        }
        return;
      case Feast.Dish:
        this.plates.set(ev.to!, { kind: ev.tx ?? 0, from: ev.id === 0 && ev.x < PLACES ? ev.x : 0, to: ev.id === 0 && ev.x < PLACES ? ev.x : 0, at: now });
        return;
      case Feast.Pass: {
        const p = this.plates.get(ev.to!);
        if (!p) return;
        p.from = p.to;
        p.to = ev.tx ?? p.to;
        p.at = now;
        if (near) playSfx("transit");
        return;
      }
      case Feast.Bite:
        this.plates.delete(ev.to!);
        this.eaten = ev.tx ?? this.eaten + 1;
        this.hungry = false;
        if (near) playSfx("coin");
        if (yuyuko && this.eaten % 5 === 0) this.says(yuyuko, ["Mm!", "Is there more?", "That one was looking at me.", "And another?", "I could do this for ever. I am going to."][(this.eaten / 5) % 5]!, now, 2200);
        return;
      case Feast.Hungry:
        this.hungry = true;
        this.says(yuyuko, "…Is that all?", now, 3000);
        return;
      case Feast.Look:
        this.dining = false;
        this.plates.clear();
        this.bitten(this.own(ev.to), yuyuko, now);
    }
  }

  private bitten(id: number, yuyuko: RemoteEntity | null, now: number): void {
    const { host } = this.l;
    if (id === -1) return;
    const n = this.eaten;
    this.says(yuyuko, "You smell of *spring onions*.", now, 3600);
    window.setTimeout(() => {
      const at = performance.now();
      this.l.hop(id, at);
      this.l.spin(id, at + 700);
      playSfx("boing");
      if (id === 0) host.shake(5, 300);
    }, 900);
    if (id === 0) {
      host.note("dinner");
      host.toast(`She looked round for something else, and you were closest. It was only a nibble. ${n} ${n === 1 ? "dish" : "dishes"} before that.`, 5200);
    } else if (Math.abs(host.me.y - TABLE_Y) < 7) host.toast(`${n} ${n === 1 ? "dish" : "dishes"}, and ${host.nameOf(id) ?? "somebody"}'s sleeve.`, 4200);
  }

  private onMyon(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const m = this.myon;
    const was = m.state;
    const by = ev.to ? this.own(ev.to) : -1;
    const dt = Math.max(0.05, (now - m.at) / 1000);
    if (was !== Myon.Home && dt < 1) {
      m.vx = (ev.x - m.x) / dt;
      m.vy = (ev.y - m.y) / dt;
    } else m.vx = m.vy = 0;
    m.at = now;
    m.x = ev.x;
    m.y = ev.y;
    m.by = by;
    m.state = ev.a === Myon.Slipped ? Myon.Loose : ((ev.a ?? 0) as Myon);
    const youmu = this.resident("youmu");
    if (was === Myon.Home && m.state === Myon.Loose) {
      this.says(youmu, "Myon? …MYON! Somebody catch it! That is HALF OF ME!", now, 5200);
      host.toast("Half of Youmu has got loose in the garden. It is very slippery. X grabs.", 4600);
      playSfx("timestop");
    } else if (ev.a === Myon.Slipped) {
      playSfx("boing");
      if (by === 0) host.say(["It's like soap!", "I had it!"][Math.floor(now) % 2]!, 1600);
      if (youmu) this.says(youmu, "I FELT that!", now, 1600);
    } else if (ev.a === Myon.Held && was !== Myon.Held) {
      playSfx("land");
      if (by === 0) {
        host.note("myon");
        host.toast("Got it! It has got you, too. Hold on.", 3200);
      }
    } else if (m.state === Myon.Home && was !== Myon.Home) {
      this.says(youmu, was === Myon.Held ? "Thank you. It has never done that before. …Today." : "There you are. We do not talk about this.", now, 4200);
      if (by === 0) host.toast("It tows you round the garden and goes home by itself. Youmu bows. So does it, more or less.", 4600);
    }
  }

  // ── X ──

  private nearBody(): number {
    const { me } = this.l.host;
    for (const [id, b] of this.bodies) if (Math.hypot(b.x - me.x, b.y - me.y) <= BODY_REACH) return id;
    return -1;
  }

  private plateHere(): boolean {
    const { me } = this.l.host;
    const now = performance.now();
    if (Math.abs(me.y - TABLE_Y) > 1.6) return false;
    for (const p of this.plates.values()) if (p.to < PLACES - 1 && now - p.at > PASS_MS && Math.abs(PLACE_X + p.to * PLACE_STEP - me.x) <= 1.7) return true;
    return false;
  }

  private act(): { label: string; run: (now: number) => void } | null {
    const { host } = this.l;
    const { me } = host;
    const send = (k: ToyEvent["k"], a: number, to?: number) => host.send({ k, x: me.x, y: me.y, a, ...(to === undefined ? {} : { to }) });
    if (this.where === STAIRS) {
      if (this.sliding) return { label: "Grab the rail", run: () => this.halt("You catch the rail. Your arm is now slightly longer.") };
      const b = this.nearBody();
      if (b === 0) return { label: "Get back in", run: () => send("ghost", Ghost.Wake) };
      if (b > 0) return { label: this.bodies.get(b)!.doodles < DOODLES ? "Draw on their face" : "There is no room left", run: (now) => {
        if (now - this.brushedAt < 500) return;
        this.brushedAt = now;
        send("ghost", Ghost.Doodle, b);
        this.once("brush", "They are fast asleep and you have a brush. It would be rude not to.", 3600);
      } };
      if (me.y >= HEAD) return { label: "Take a tray", run: (now) => this.slide(Tray.Ride, now) };
      if (me.y <= FOOT - 1 && !this.ghostly) return { label: "Lie down on the step", run: () => send("ghost", Ghost.Leave) };
      if (this.counting && this.rounds > 0 && me.y > FOOT) return { label: "Stop counting", run: () => {
        this.counting = false;
        playSfx("coin");
        host.note("stairs");
        host.toast("You stop counting. The stairs, having nobody to impress, come to an end.", 4600);
      } };
      return null;
    }
    if (this.where !== HOUSE) return null;
    if (this.myon.state === Myon.Loose && Math.hypot(this.myon.x - me.x, this.myon.y - me.y) <= GRAB + 0.5) return { label: "Grab it!", run: () => send("myon", 0) };
    if (Math.abs(me.y - TABLE_Y) <= 1.6) {
      if (this.dining) return this.plateHere() ? { label: "Pass it on", run: () => send("feast", 0) } : null;
      if (Math.abs(me.x - PLACE_X) <= 3) return { label: "Serve dinner", run: () => send("feast", 0) };
      return null;
    }
    if (!this.toss && Math.hypot(me.x - SHEET.x, me.y - SHEET.y) <= MIDDLE) return { label: "Up you go", run: () => send("sheet", 0) };
    if (this.poses.has(0)) return { label: "Relax", run: () => {
      this.poses.delete(0);
      send("trim", Trim.Move);
    } };
    if (me.x > 26 && me.y < 23 && this.resident("youmu")) return { label: "Strike a pose", run: (now) => {
      this.judged = false;
      this.stillAt = now;
      send("trim", Trim.Pose, Math.floor(Math.random() * POSES));
    } };
    return null;
  }

  label(): string | null {
    return this.where ? (this.act()?.label ?? null) : null;
  }

  use(now: number): boolean {
    if (!this.where) return false;
    const a = this.act();
    if (!a) return false;
    if (now - this.askedAt < 110) return true;
    this.askedAt = now;
    a.run(now);
    return true;
  }

  slip(now: number): string | null {
    if (!this.where) return null;
    const { me } = this.l.host;
    if (this.where === STAIRS) {
      if (this.sliding) return `${Math.max(0, Math.round((this.slideFrom - me.y) * STEPS_PER_TILE))} steps, most of them with your back`;
      if (me.y < FOOT) return this.ghostly ? "You are over there, asleep" : null;
      if (!this.counting) return "Some steps";
      const n = Math.floor((this.high + this.rounds * STAIR_PERIOD - FOOT) * STEPS_PER_TILE);
      return n > 0 ? `Step ${n.toLocaleString("en")}` : null;
    }
    if (this.toss) return this.toss.hands > PHANTOMS ? `${this.toss.hands} pairs of hands` : "Nobody is holding the other corners. They are holding them anyway.";
    if (this.dining && Math.abs(me.y - TABLE_Y) < 7) return `${this.eaten} ${this.eaten === 1 ? "dish" : "dishes"}${this.hungry ? " · SHE IS LOOKING ROUND" : ""}`;
    if (this.myon.state === Myon.Held && this.myon.by === 0) return "Hold on";
    const p = this.poses.get(0);
    if (p) return `You are ${POSE_NAMES[p.kind]}. Do not breathe.`;
    void now;
    return null;
  }

  // ── Every frame ──

  /** What our feet are doing, if it is not walking. */
  footing(): number {
    return this.sliding || (this.where === HOUSE && this.myon.state === Myon.Held && this.myon.by === 0) ? Ride.Feet : 0;
  }

  private slide(how: Tray, now: number): void {
    const { host } = this.l;
    this.sliding = how;
    this.slideFrom = host.me.y;
    this.stuckFor = 0;
    host.settle();
    host.send({ k: "tray", x: host.me.x, y: host.me.y, a: how });
    playSfx("transit");
    if (how === Tray.Ride) {
      host.note("tray");
      host.toast("You sit down on a tea tray at the top of the longest stairs there are. Left and right, to be polite to people. X to stop.", 4600);
    } else {
      host.toast("Somebody comes down the stairs. You are on the stairs.", 3200);
      host.say(OUCH[Math.floor(now / 100) % OUCH.length]!, 2400);
      host.shake(6, 300);
      this.l.hop(0, now);
    }
  }

  private halt(why: string): void {
    const { host } = this.l;
    if (!this.sliding) return;
    this.sliding = 0;
    host.send({ k: "tray", x: host.me.x, y: host.me.y, a: Tray.Stop });
    host.toast(why, 3600);
    playSfx("land");
    this.l.hop(0, performance.now());
  }

  private arrive(room: "" | typeof STAIRS | typeof HOUSE): void {
    this.where = room;
    this.since = performance.now();
    this.sliding = 0;
    this.riders.clear();
    this.poses.clear();
    this.plates.clear();
    this.dining = false;
    this.toss = null;
    this.myon.state = Myon.Home;
    this.rounds = 0;
    // From above, one can see that they end
    this.counting = this.l.host.me.y < STAIR_LOOP;
    this.high = this.l.host.me.y;
    mood.climbed = 0;
    if (room === "") {
      this.bodies.clear();
      this.solids.length = 0;
    } else if (room === STAIRS && this.high < FOOT) this.once("stairs", "The Netherworld. It is one flight up. (Esc takes you back to campus)", 4600);
    else if (room === HOUSE) this.once("house", "Hakugyokurou. There is a garden, a tree nobody will explain, and dinner.", 4600);
  }

  tick(now: number, here: boolean): void {
    const { host } = this.l;
    const room = here ? (host.room() as typeof STAIRS | typeof HOUSE) : "";
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (room !== this.where) this.arrive(room);
    if (!here) {
      for (const [id, f] of this.faces) if (now > f.until) this.faces.delete(id);
      return;
    }
    if (room === STAIRS) this.tickStairs(now, dt);
    else this.tickHouse(now, dt);
    if (this.ghostly && now > this.chillAt) {
      this.chillAt = now + 900;
      this.l.react(host.me.x, host.me.y, 0.9, 1, DRIFT, now);
      for (const e of host.entities().values()) if (!e.isNpc && Math.hypot(e.x - host.me.x, e.y - host.me.y) < 0.8) this.l.hop(e.id, now);
    }
    if (this.toss && now - this.toss.at > TOSSES * TOSS_SEC * 1000) this.toss = null;
    this.drawFloor(now);
  }

  private tickStairs(now: number, dt: number): void {
    const { host } = this.l;
    const { me } = host;
    if (this.sliding) {
      if (me.y < FOOT + 0.6) return this.halt(this.sliding === Tray.Ride ? "You arrive at the bottom, still holding an imaginary cup of tea." : "You arrive at the bottom, in the order in which you were hit.");
      host.tug(0, -17 * dt, true);
      // Wedged against the rail
      this.stuckFor = host.me.moving ? 0 : this.stuckFor + dt;
      if (this.stuckFor > 1.5) this.halt("You come to rest against the rail.");
      return;
    }
    for (const [id, how] of this.riders) {
      const p = id ? this.l.where(id) : null;
      if (!how || !p || me.y < FOOT || Math.hypot(p.x - me.x, p.y - me.y) > 1.15) continue;
      return this.slide(Tray.Swept, now);
    }
    if (me.y < FOOT) {
      this.counting = true;
      this.rounds = 0;
      this.high = me.y;
    }
    this.high = Math.max(this.high, me.y);
    if (!this.counting || me.y < STAIR_LOOP) return;
    this.rounds++;
    this.high -= STAIR_PERIOD;
    mood.climbed += STAIR_PERIOD * T;
    host.climb(-STAIR_PERIOD);
    const line = FURTHER[this.rounds - 1];
    if (line) host.toast(line, 4200);
  }

  private tickHouse(now: number, dt: number): void {
    const { host } = this.l;
    const { me } = host;
    const m = this.myon;
    if (m.state !== Myon.Home) {
      m.x += m.vx * dt * 0.8;
      m.y += m.vy * dt * 0.8;
      if (m.state === Myon.Held && m.by === 0) {
        const dx = m.x - me.x, dy = m.y - me.y, d = Math.hypot(dx, dy) || 1;
        if (d > 0.7) host.tug((dx / d) * Math.min(46, d * 26) * dt, (dy / d) * Math.min(46, d * 26) * dt, true);
      }
    }
    const youmu = this.resident("youmu");
    if (me.moving) {
      this.stillAt = now;
      if (this.poses.has(0)) {
        this.poses.delete(0);
        host.send({ k: "trim", x: me.x, y: me.y, a: Trim.Move });
      }
    }
    // Yuyuko's guests are not shrubs, and neither is anybody on the sheet
    if (!youmu || this.toss || me.y > 22 || Math.hypot(me.x - SHEET.x, me.y - SHEET.y) < 3 || Math.hypot(youmu.x - me.x, youmu.y - me.y) > 2.6) return;
    const still = now - this.stillAt;
    if (this.poses.has(0)) {
      if (this.judged || still < 1600) return;
      this.judged = true;
      host.send({ k: "trim", x: me.x, y: me.y, a: Trim.Praised, to: Math.floor(Math.random() * POSES) });
      host.note("pose");
      host.toast(`Youmu walks all the way round you, and leaves you exactly as you are.`, 4200);
    } else if (still > 3200 && (this.cuts.get(0) ?? 0) < now) {
      this.stillAt = now;
      host.send({ k: "trim", x: me.x, y: me.y, a: Trim.Cut });
    }
  }

  z(id: number, now: number): number {
    const t = this.toss;
    if (t && t.id === id) return tossZ((now - t.at) / 1000, t.hands);
    if (this.riders.get(id) === Tray.Swept || (id === 0 && this.sliding === Tray.Swept)) return Math.abs(Math.sin(now * 0.011 + id)) * 12;
    return this.bodies.has(id) ? 5 + Math.sin(now * 0.003 + id) * 3 : 0;
  }

  alpha(id: number): number {
    if (this.poses.has(id)) return 0;
    return this.bodies.has(id) ? 0.55 : 1;
  }

  // ── Pictures ──

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<PartyLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }
  private get leaf(): SpriteRef {
    return this.ref("leaf", 6, 4, (box) => {
      box(0, 1, 6, 2, "#2c6a4c");
      box(1, 0, 4, 4, "#5aa06c");
    });
  }
  private get petal(): SpriteRef {
    return this.ref("petal", 6, 5, (box) => {
      box(1, 0, 4, 5, "#eab4cc");
      box(0, 1, 6, 3, "#eab4cc");
      box(1, 1, 3, 2, "#fff0f5");
    });
  }
  private get tray(): SpriteRef {
    return this.ref("tray", 36, 20, (box) => {
      for (let y = 0; y < 20; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 9.5) / 10) ** 2)) * 18;
        box(18 - half, y, half * 2, 1, y > 14 ? "#4a1420" : "#a32c3e");
        if (y > 2 && y < 14) box(18 - half + 4, y, Math.max(0, half * 2 - 8), 1, "#c84a58");
      }
    });
  }
  /** From the ears up. */
  private get hedge(): SpriteRef {
    return this.ref("hedge", 26, 14, (box) => {
      box(0, 0, 26, 14, "#173a34");
      box(1, 1, 24, 12, "#33755a");
      box(1, 1, 24, 3, "#7cb981");
      for (let i = 0; i < 22; i++) box(2 + ((i * 7) % 22), 4 + ((i * 5) % 8), 2, 1, i % 3 ? "#4f9668" : "#22564a");
    });
  }
  private face(n: number): SpriteRef {
    return this.ref(`face${n}`, 20, 16, (box) => {
      const ink = "#1a1420";
      // A moustache, spectacles, whiskers, something on the forehead, and then it gets silly
      if (n >= 1) { box(5, 12, 4, 2, ink); box(11, 12, 4, 2, ink); box(4, 11, 2, 1, ink); box(14, 11, 2, 1, ink); }
      if (n >= 2) for (const x of [3, 11]) { box(x, 5, 6, 1, ink); box(x, 9, 6, 1, ink); box(x, 5, 1, 5, ink); box(x + 5, 5, 1, 5, ink); }
      if (n >= 2) box(8, 7, 4, 1, ink);
      if (n >= 3) for (const y of [9, 11, 13]) { box(0, y, 3, 1, ink); box(17, y, 3, 1, ink); }
      if (n >= 4) { box(9, 0, 2, 4, "#c81e3a"); box(7, 1, 6, 1, "#c81e3a"); }
      if (n >= 5) { box(2, 14, 3, 2, "#e8607a"); box(15, 14, 3, 2, "#e8607a"); box(9, 14, 2, 2, "#c81e3a"); }
    });
  }
  private dish(kind: number): SpriteRef {
    return this.ref(`dish${kind}`, 22, 18, (box) => {
      box(1, 11, 20, 5, "#5c6a86");
      box(0, 10, 22, 3, "#e8eef6");
      box(3, 15, 16, 2, "#3f4a60");
      if (kind === 0) for (const [x, c] of [[4, "#f2a6bc"], [9, "#fbf4e8"], [14, "#9cc47c"]] as const) { box(x, 5, 5, 6, c); box(x + 1, 5, 2, 2, "#ffffff"); }
      else if (kind === 1) { box(3, 7, 16, 4, "#d98a4c"); box(4, 6, 13, 2, "#f0b474"); box(17, 5, 4, 6, "#b8683a"); }
      else if (kind === 2) { box(5, 3, 12, 8, "#fbf4e8"); box(6, 2, 10, 2, "#ffffff"); box(9, 7, 4, 4, "#26402e"); }
      else if (kind === 3) { box(3, 4, 16, 7, "#a83a30"); box(4, 3, 14, 2, "#f6dfb0"); box(6, 5, 3, 2, "#7cb981"); box(12, 5, 3, 2, "#f2c14c"); }
      else if (kind === 4) { box(4, 6, 6, 5, "#e8607a"); box(11, 6, 6, 5, "#e8607a"); box(7, 2, 7, 5, "#f08aa0"); box(8, 3, 2, 1, "#ffffff"); }
      else { box(4, 1, 14, 10, "#f8d878"); box(5, 0, 12, 2, "#fff0b0"); box(6, 5, 3, 2, "#c88a3c"); box(12, 3, 3, 2, "#c88a3c"); }
    });
  }
  private get spirit(): SpriteRef {
    return this.ref("myon", 30, 24, (box) => {
      for (let y = 0; y < 20; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 9.5) / 10) ** 2)) * 10;
        box(11 - half, y, half * 2, 1, "#a8c8e4");
        box(11 - half + 1, y, Math.max(0, half * 2 - 3), 1, "#dff0fc");
        if (y > 2 && y < 11) box(7, y, 6, 1, "#ffffff");
      }
      for (let i = 0; i < 10; i++) box(17 + i, 11 + i * 0.7, 5 - i * 0.35, 5 - i * 0.4, "#dff0fc");
    });
  }
  private readonly shapes = new Map<number, SpriteRef>();
  private shape(kind: number): SpriteRef {
    let r = this.shapes.get(kind);
    if (!r) {
      const img = topiary(POSE_KINDS[kind]!);
      this.shapes.set(kind, (r = { img, sx: 0, sy: 0, w: img.width, h: img.height } as unknown as SpriteRef));
    }
    return r;
  }

  /** Trays, and people who are not in. */
  private drawFloor(now: number): void {
    const { l } = this;
    this.solids.length = 0;
    const rides = (id: number, how: number) => {
      const p = l.where(id);
      if (p && how === Tray.Ride) this.solids.push({ ref: this.tray, x: p.x, y: p.y - 0.25, z: 3, w: 36, h: 20, rot: Math.sin(now * 0.02) * 0.05, flat: true });
    };
    if (this.sliding) rides(0, this.sliding);
    for (const [id, how] of this.riders) if (id) rides(id, how);
    if (this.where === HOUSE) for (const [id, p] of this.poses) {
      const at = l.where(id);
      if (at) this.solids.push({ ref: this.shape(p.kind), x: at.x, y: at.y, z: 38, w: 64, h: 76, rot: 0 });
    }
  }

  collect(now: number): void {
    const { l } = this;
    const { host } = l;
    for (const [id, until] of this.cuts) {
      if (now > until) this.cuts.delete(id);
      const p = l.where(id);
      if (p && !this.poses.has(id)) l.board(this.hedge, p.x, p.y, p.z + this.z(id, now) + 27, 24, 13);
    }
    for (const [id, f] of this.faces) {
      if (now > f.until) this.faces.delete(id);
      const p = l.where(id);
      const dir = id === 0 ? host.me.dir : host.entities().get(id)?.dir;
      if (p && dir !== Dir.Up) l.board(this.face(f.n), p.x + (dir === Dir.Left ? -0.09 : dir === Dir.Right ? 0.09 : 0), p.y, p.z + this.z(id, now) + 15, 14, 11);
    }
    if (!this.where) return;
    // Whoever is only half here has the other half's light with them
    for (const [id, b] of this.bodies) {
      const p = l.where(id);
      if (p) l.board(this.spirit, p.x - 0.55 + Math.sin(now * 0.002) * 0.15, p.y, p.z + 30 + Math.sin(now * 0.004) * 4, 13, 11, 0, 0.8);
      if (this.where !== STAIRS) continue;
      const sheet = host.skins[b.skin % host.skins.length]?.sprite;
      if (!sheet) continue;
      // On its back, with its feet to the left
      l.standing(sheet, b.x - 0.45, b.y, 6, Dir.Down, 1, false, Math.PI / 2);
      if (b.doodles) l.board(this.face(b.doodles), b.x - 0.19, b.y, 18.5, 14, 11, Math.PI / 2);
      const u = (now * 0.0004) % 1;
      l.board(this.zed, b.x + 0.5 + u * 0.4, b.y, 20 + u * 20, 8, 8, 0, 1 - u);
    }
    if (this.where !== HOUSE) return;
    for (const p of this.plates.values()) {
      const u = Math.min(1, (now - p.at) / PASS_MS);
      const at = p.from + (p.to - p.from) * u * (2 - u);
      l.board(this.dish(p.kind), PLACE_X + at * PLACE_STEP, TABLE_Y + 0.1, 20 + (this.hungry ? Math.abs(Math.sin(now * 0.02)) * 2 : 0), 22, 18, Math.sin(u * 9) * 0.1 * (1 - u));
    }
    const m = this.myon;
    const youmu = this.resident("youmu");
    if (m.state !== Myon.Home) {
      const wob = m.state === Myon.Held ? 0.25 : 0.12;
      l.board(this.spirit, m.x, m.y, 26 + Math.sin(now * 0.006) * 5, 34 * (1 + Math.sin(now * 0.013) * wob), 27 * (1 - Math.sin(now * 0.013) * wob));
    } else if (youmu) l.board(this.spirit, youmu.x + 0.8, youmu.y, 30 + Math.sin(now * 0.003) * 4, 30, 24);
    // Hands nobody can see, on corners anybody can
    if (this.toss && this.toss.hands <= PHANTOMS) for (const [dx, dy] of [[-2.4, 1.6], [2.4, 1.6], [-2.4, -1.6], [2.4, -1.6]] as const) l.board(this.spirit, SHEET.x + dx, SHEET.y + dy, 18 + Math.sin(now * 0.012) * 6, 20, 16, 0, 0.7);
  }

  private get zed(): SpriteRef {
    return this.ref("zed", 7, 7, (box) => {
      box(0, 0, 7, 2, "#f4f0ff");
      box(3, 2, 2, 2, "#f4f0ff");
      box(1, 4, 2, 1, "#f4f0ff");
      box(0, 5, 7, 2, "#f4f0ff");
    });
  }
}
