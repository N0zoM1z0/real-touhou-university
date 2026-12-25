/**
 * Aboard the treasure ship (`shared/takarabune.ts`): up the chain, once round over the roofs, and down again without her.
 * Everything she does follows from the server clock; the picture of her is painted in `takarabune_art.ts`.
 */
import { SHIP_ID } from "../shared/carrier";
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { Season, seasonNow } from "../shared/season";
import { ANCHOR, berth, CHAIN_REACH, CLIMB_AT, CREW, FALL_SEC, type Hand, LEAK_AT, SAIL_AT, Ship, shipAt, SINK_SEC, skyIn, unpack, Why } from "../shared/takarabune";
import { lookSprite, type ToyEvent } from "../shared/toys";
import type { Head } from "./convoy";
import { slice } from "./crowd";
import { bearing, type Outing, type OutingLender, type Unit as Going } from "./outings";
import type { Carriage } from "./riding";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import * as art from "./takarabune_art";
import { five, tone } from "./tones";

const MURASA = "characters/murasa.png";
const SEEN = 21;
/** Hand over hand, and a leap at the end. */
const CLIMB_SEC = 1.15;
const HAWSE = -97;
/** How high her keel is: while she waits, and on her way. */
const LOW = 34, CRUISE = 138, SETTLES = 34;
const LINE_SEC = 2.3;

const EBISU = ["I am Ebisu.", "No, I am Ebisu.", "I have the hat.", "We ALL have the hat.", "And the fish.", "Then who is Daikoku?", "Somebody has to be Daikoku.", "Ebisu does not have to be anything."];
const BAILING = ["My ladle has no bottom.", "Mine has none either.", "It is going THROUGH.", "Faster! No. The same.", "There is a cloud in my shoe.", "Who left the sky open?"];
const ALOFT = ["Ballaaaast…", "I was Ebisuuuu…", "Tell them I had the haaaat…"];
const LANDED = ["The best ship I ever sank in.", "Again!", "I still have the fish.", "Happy New Year. Ow."];
/** What the captain says, and when. After `LEAK_AT` it depends on how things are going. */
const ORDERS: ReadonlyArray<readonly [number, string]> = [
  [3.2, "Ahoy! You have kept my anchor warm!"],
  [7, "Seven seats for seven lucky gods! Up the chain!"],
  [13.6, "She is unsinkable! She has told me so."],
  [SAIL_AT, "Anchor aweigh!"],
  [SAIL_AT + 7, "On your left: down."],
  [LEAK_AT + 0.6, "Oh! A leak! LOVELY!"],
  [LEAK_AT + 3.4, "It is only sky. It gets in everywhere."],
  [LEAK_AT + 6.4, "Ladles! A ladle for everybody!"],
  [LEAK_AT + 10, "Bottoms? What would they need bottoms for?"],
  [LEAK_AT + 14, "Or throw out some ballast! Anybody is ballast."],
];

interface Soul extends Hand {
  scoopAt: number;
}

interface Faller {
  skin: number;
  /** Server clock. */
  at: number;
  from: { x: number; y: number; z: number };
  to: { x: number; y: number };
  i: number;
  why: Why;
}

const clamp = (n: number): number => Math.max(0, Math.min(1, n));
const ease = (u: number): number => clamp(u) ** 2 * (3 - 2 * clamp(u));

export class ShipView implements Outing, Carriage {
  readonly solids: Solid[] = [];
  /** Server clock when she was sighted. */
  private at: number | null = null;
  private sink = 0;
  private readonly crew = new Map<number, Soul>();
  private readonly fallers = new Map<number, Faller>();
  private portrait: art.Portrait | null = null;
  private heldAt = 0;
  private pressAt = 0;
  private bailedAt = 0;
  private proudAt = -Infinity;
  private last = 0;
  private noiseAt = 0;
  private heaved = 0;

  constructor(private readonly l: OutingLender) {}

  private get t(): number {
    return this.at === null ? 0 : this.l.host.clockSec(performance.now()) - this.at;
  }

  private get pos(): { x: number; y: number; turn: number } {
    return shipAt(this.t, this.sink);
  }

  /** From us to her, in tiles, however high she is. */
  private get dist(): number {
    const { host } = this.l, p = this.pos;
    return this.at !== null && host.room() === "outside" ? Math.hypot(p.x - host.me.x, p.y - host.me.y) : Infinity;
  }

  private get near(): number {
    return clamp(1.2 - this.dist / 18);
  }

  private get leaks(): boolean {
    return this.at !== null && this.t >= LEAK_AT && this.t < this.sink;
  }

  /** Her keel, in pixels above the ground. */
  private high(t = this.t): number {
    const s = Math.min(t, this.sink), bob = Math.sin(s * 1.1) * 3;
    if (s < CLIMB_AT + 0.5) return LOW + 400 * (1 - ease(s / (CLIMB_AT + 0.5))) + bob;
    return LOW + (CRUISE - LOW) * ease((s - SAIL_AT) / 7) - SETTLES * skyIn(s, this.sink) + bob;
  }

  unit(): Going | null {
    if (this.at === null) return null;
    const full = Math.round(skyIn(this.t, this.sink) * 100);
    return { name: "takarabune", text: `${this.crew.size} aboard, ${this.crew.size} of them Ebisu${full > 0 ? `, ${full}% sky` : ""}` };
  }

  ails(id: number): readonly string[] {
    return this.crew.has(id) ? ["the hat of a lucky god"] : [];
  }

  // ── What we are told ──

  private mine(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.a === Ship.State) return this.state(ev, now);
    if (ev.a === Ship.Bail) {
      const s = this.crew.get(this.mine(ev.id));
      if (s && s.id !== 0) s.scoopAt = now;
      return;
    }
    if (ev.a !== Ship.Down) return;
    const list = ev.list ?? [], p = this.pos, at = ev.at ?? host.clockSec(now), z = this.high() + art.DECK;
    for (let i = 0; i + 2 < list.length; i += 3) {
      const id = this.mine(list[i]!), s = this.crew.get(id), k = s ? berth(s.seat) * p.turn : 0;
      const to = { x: list[i + 1]!, y: list[i + 2]! }, skin = id === 0 ? host.mySkin() : (s?.skin ?? host.entities().get(id)?.skinIdx ?? 0);
      this.fallers.set(id, { skin, at, from: { x: p.x + k, y: p.y, z: ev.to === Why.Sunk ? z - 24 : z }, to, i: i / 3, why: (ev.to ?? 0) as Why });
      this.gone(id);
      if (id !== 0) continue;
      this.l.riding()?.thrown();
      host.elsewhere(to.x, to.y);
      this.off(ev.to ?? 0, this.mine(ev.id));
    }
    if (ev.to === Why.Heaved && this.near > 0) {
      playSfx("boing", this.near);
      const from = this.crew.get(this.mine(ev.id));
      if (from?.id === 0) this.heaved++;
    }
  }

  /** We are on the way down. */
  private off(why: Why, by: number): void {
    const { host } = this.l;
    if (why === Why.Heaved) return host.toast(`${(by && host.nameOf(by)) || "Somebody"} has thrown you overboard. The ship is ever so grateful.`, 4600);
    if (why === Why.Jumped) return host.toast("Off you go. There is always a piece of sail to hold on to.", 3400);
    host.toast("She has gone down, as she does every year. A picture of her under one's pillow is good for the first dream.", 6400);
    host.note("ebisu");
    this.l.celebrate();
  }

  private state(ev: ToyEvent, now: number): void {
    const { host } = this.l, fresh = this.at === null, { sink, crew } = unpack(ev.list ?? []);
    this.at = ev.at ?? host.clockSec(now);
    if (sink > this.sink + 5 && !fresh && this.near > 0) playSfx("coin", this.near);
    this.sink = sink;
    if (this.t > sink + SINK_SEC) return this.end();
    if (fresh) {
      this.last = this.t;
      if (this.t < 3 && host.room() === "outside") {
        host.toast(`The anchor by the bell has begun to pull. The treasure ship! ${bearing(ANCHOR.x - host.me.x, ANCHOR.y - host.me.y)}.`, 6000);
        for (let i = 0; i < 9; i++) tone(1500 - (i % 3) * 260, 700, 0.05, 0.05 + 0.1 * this.near, "square", i * 0.13);
      }
    }
    const here = new Set(crew.map((h) => this.mine(h.id)));
    for (const id of [...this.crew.keys()]) if (!here.has(id)) this.gone(id);
    for (const h of crew) {
      const id = this.mine(h.id), was = this.crew.get(id);
      this.crew.set(id, { ...h, id, scoopAt: was?.scoopAt ?? -Infinity });
      if (was || this.fallers.has(id)) continue;
      if (id > 0) this.l.riding()?.hold(id, SHIP_ID, now);
      else this.aboard(now);
      if (this.near > 0) playSfx("step", this.near);
    }
  }

  private aboard(now: number): void {
    const { host } = this.l;
    host.settle();
    this.l.riding()?.takeHold(SHIP_ID, now);
    this.heldAt = now;
    host.toast("You have been given a hat and a fish. You are Ebisu, god of luck and fishing.", 4600);
  }

  private gone(id: number): void {
    if (!this.crew.delete(id)) return;
    if (id > 0) return this.l.riding()?.release(id);
    if (!this.fallers.has(0) && this.l.riding()?.towed) this.l.riding()?.letGo();
  }

  private end(): void {
    for (const id of [...this.crew.keys()]) this.gone(id);
    this.at = null;
    this.heaved = 0;
  }

  forget(): void {
    this.end();
    this.fallers.clear();
  }

  // ── For Carriage ──

  head(): Head | null {
    const p = this.pos;
    return { x: p.x, y: p.y, dir: p.turn > 0 ? Dir.Left : Dir.Right, ride: Ride.Boat };
  }

  seat(id: number): { x: number; y: number; up: number } {
    const p = this.pos, s = this.crew.get(id);
    return { x: p.x + (s ? berth(s.seat) * p.turn : 0), y: p.y, up: 0 };
  }

  // ── Where people are ──

  /** On the chain, or null once they are on deck. */
  private climbing(s: Soul): { x: number; y: number; z: number } | null {
    const u = (this.t - s.since) / CLIMB_SEC;
    if (u >= 1 || u < 0) return null;
    const p = this.pos, top = this.high() + 58, end = { x: p.x + berth(s.seat) * p.turn, z: this.high() + art.DECK };
    if (u < 0.68) return { x: ANCHOR.x + 0.15, y: ANCHOR.y - 0.1, z: 8 + (top - 8) * (u / 0.68) };
    const v = (u - 0.68) / 0.32, x = p.x + (HAWSE / 32) * p.turn;
    return { x: x + (end.x - x) * v, y: p.y - 0.1, z: top + (end.z - top) * v + 26 * 4 * v * (1 - v) };
  }

  private place(s: Soul): { x: number; y: number; z: number } {
    const p = this.pos;
    // Afloat, for want of a better word
    const deck = art.DECK - 40 * ease((this.t - this.sink - 0.6) / 2);
    return this.climbing(s) ?? { x: p.x + berth(s.seat) * p.turn, y: p.y, z: this.high() + deck };
  }

  private drifts(f: Faller, now: number): { x: number; y: number; z: number; rot: number; open: number } | null {
    const t = this.l.host.clockSec(now) - f.at, u = t / FALL_SEC;
    if (u >= 1) return null;
    const v = clamp(u), hop = f.why === Why.Heaved ? 46 : 16, k = ease(v * 1.05), sway = Math.sin(t * 2.6 + f.i * 1.7) * (1 - v) * clamp(t * 1.5);
    return {
      x: f.from.x + (f.to.x - f.from.x) * k + sway * 0.55,
      y: f.from.y + (f.to.y - f.from.y) * k,
      z: Math.max(0, f.from.z * (1 - v ** 1.25) + hop * Math.sin(clamp(t / 1.1) * Math.PI)),
      rot: t < 0.6 && f.why === Why.Heaved ? t * 10.5 : sway * 0.32,
      open: clamp((t - 0.55) / 0.3),
    };
  }

  inside(id: number): boolean {
    return this.crew.has(id) || this.fallers.has(id);
  }

  occupied(): boolean {
    return this.inside(0);
  }

  holds(): boolean {
    return this.fallers.has(0);
  }

  afloat(): boolean {
    return this.fallers.has(0);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const f = this.fallers.get(id), s = this.crew.get(id);
    return f ? this.drifts(f, now) : s ? this.place(s) : null;
  }

  tall(id: number): number {
    const f = this.fallers.get(id), s = this.crew.get(id);
    if (f) return (this.drifts(f, performance.now())?.z ?? 0) + 30;
    return s ? this.place(s).z + 14 : 0;
  }

  gaze(now: number): { x: number; y: number } | null {
    const p = this.adrift(0, now);
    if (!p) return null;
    // All of her, and not only the plank we are standing on
    const s = this.crew.get(0), more = s ? 34 * ease((this.t - s.since) / 2) * (1 - ease((this.t - this.sink - 0.6) / 2)) : 0;
    return { x: p.x, y: p.y + (p.z + more) / (this.l.host.deep() ? 36 : 32) };
  }

  // ── Us ──

  private ask(a: Ship, to?: number): void {
    const { me, send } = this.l.host;
    send({ k: "ship", x: me.x, y: me.y, a, to });
  }

  /** Whoever sits next to us on the side we are leaning to. */
  private ballast(): Soul | null {
    const me = this.crew.get(0), x = this.l.host.intent().x;
    if (!me || !this.leaks || Math.abs(x) < 0.3) return null;
    const way = Math.sign(x) * (this.pos.turn < 0 ? -1 : 1);
    return [...this.crew.values()].filter((s) => (s.seat - me.seat) * way > 0).sort((a, b) => Math.abs(a.seat - me.seat) - Math.abs(b.seat - me.seat))[0] ?? null;
  }

  label(): string | null {
    if (this.at === null || this.fallers.has(0)) return null;
    const { host } = this.l, { t } = this, me = this.crew.get(0);
    if (me) {
      if (t - me.since < CLIMB_SEC || t >= this.sink) return null;
      return !this.leaks ? "I am Ebisu" : this.ballast() ? "Overboard!" : "Bail";
    }
    const full = [...this.crew.values()].filter((s) => s.real).length >= CREW;
    return t >= CLIMB_AT && t < SAIL_AT - 0.5 && !full && host.free() && host.onFoot() && Math.hypot(host.me.x - ANCHOR.x, host.me.y - ANCHOR.y) < CHAIN_REACH ? "Climb the chain" : null;
  }

  use(now: number): boolean {
    const what = this.label(), me = this.crew.get(0), { host } = this.l;
    if (!what) return false;
    if (now - this.pressAt < 130) return true;
    this.pressAt = now;
    if (!me) this.ask(Ship.Climb);
    else if (!this.leaks) {
      if (now - this.proudAt < 1400) return true;
      this.proudAt = now;
      host.say("I am Ebisu!", 1600);
      for (let i = 0; i < 4; i++) tone(five(i + 3), five(i + 3), 0.14, 0.09, "triangle", i * 0.08);
    } else {
      const over = this.ballast();
      if (over) {
        if (now - this.bailedAt < 500) return true;
        this.bailedAt = now + 700;
        this.ask(Ship.Heave, over.id);
        host.say("Ballast!", 1300);
        return true;
      }
      me.scoopAt = now;
      this.ask(Ship.Bail);
      tone(900, 380, 0.12, 0.08, "sine");
      tone(300, 900, 0.08, 0.06, "sine", 0.16);
    }
    return true;
  }

  drop(): boolean {
    if (!this.crew.has(0)) return false;
    this.ask(Ship.Off);
    return true;
  }

  slip(now: number): string | null {
    const { host } = this.l, { t } = this;
    if (this.at === null || host.room() !== "outside") return null;
    if (this.fallers.has(0)) return null;
    if (this.crew.has(0)) {
      if (t < SAIL_AT) return `Casting off in ${Math.max(1, Math.ceil(SAIL_AT - t))}`;
      if (t >= this.sink) return "Glug.";
      if (!this.leaks) return null;
      const over = this.ballast();
      if (over) return `Ballast: ${host.nameOf(over.id) ?? "somebody"}`;
      const full = `${Math.round(skyIn(t, this.sink) * 100)}% sky`;
      return Math.floor(now / 3400) & 1 && this.heaved === 0 ? `${full}. Hold ← or → for ballast` : full;
    }
    if (t < SAIL_AT && this.dist < 14 && t > CLIMB_AT) return `The treasure ship leaves in ${Math.max(1, Math.ceil(SAIL_AT - t))}. Up the chain`;
    return null;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    if (this.at !== null && seasonNow() !== Season.NewYear) this.forget();
    this.l.riding()?.carriage(SHIP_ID, this.crew.size > 0 ? this : null);
    for (const [id, f] of this.fallers) if (!this.drifts(f, now)) this.landed(id, f, now);
    for (const id of [...this.crew.keys(), ...this.fallers.keys()]) {
      const e = id > 0 ? host.entities().get(id) : null;
      if (e?.isNpc) e.chatUntil = 0;
    }
    if (this.at === null) return;
    const { t } = this;
    if (this.crew.has(0)) {
      if (this.l.riding()?.towed) this.heldAt = now;
      else if (now - this.heldAt > 1200) {
        this.heldAt = now;
        this.ask(Ship.Off);
      }
    }
    if (outdoors && this.near > 0) this.events(t, now);
    this.last = t;
    // The server says who comes down where, and is a moment late
    if (t > this.sink + SINK_SEC + 1.2) this.end();
  }

  private landed(id: number, f: Faller, now: number): void {
    const { host } = this.l;
    this.fallers.delete(id);
    const far = Math.hypot(f.to.x - host.me.x, f.to.y - host.me.y);
    if (far < 14) playSfx("land", clamp(1.2 - far / 14));
    this.l.hop(id, now);
    const e = id > 0 ? host.entities().get(id) : null;
    if (!e?.isNpc) return;
    e.chatText = LANDED[(id + f.i) % LANDED.length]!;
    e.chatUntil = now + 2800;
  }

  /** Whatever begins at a certain second. */
  private events(t: number, now: number): void {
    const { near, last } = this, { host } = this.l, at = (sec: number) => last < sec && t >= sec && t - sec < 1;
    if (at(CLIMB_AT)) {
      playSfx("gong", near * 0.7);
      this.puffs(8, now);
    }
    if (at(SAIL_AT)) {
      // The tune every ship leaves to
      [0, 2, 3, 5, 3, 5, 7].forEach((n, i) => {
        tone(five(n), five(n), 0.3, 0.13 * near, "triangle", i * 0.17);
        tone(five(n - 5), five(n - 5), 0.24, 0.07 * near, "square", i * 0.17);
      });
      for (let i = 0; i < 8; i++) tone(1300, 700, 0.05, 0.08 * near, "square", 1.3 + i * 0.09);
    }
    if (at(SAIL_AT + 6.5) && this.crew.has(0)) host.photo("Seven lucky gods", "All of them Ebisu.", 1.8);
    if (at(LEAK_AT)) {
      playSfx("crunch", near);
      tone(420, 90, 0.5, 0.2 * near, "sawtooth");
      if (this.crew.has(0)) {
        host.shake(4, 300);
        host.toast("She is filling up with sky. Bail!", 3600);
      }
    }
    if (at(this.sink)) {
      playSfx("splash", near);
      tone(190, 38, 2.6, 0.3 * near, "sawtooth");
      host.shake(5 * near, 700);
      if (this.crew.has(0) && this.heaved > 0) host.note("ballast");
    }
    if (t >= this.sink && now > this.noiseAt) {
      this.noiseAt = now + 130 + hash(Math.floor(now), 1) * 170;
      tone(220 + hash(Math.floor(now), 2) * 260, 620, 0.09, 0.09 * near, "sine");
    } else if (this.leaks && now > this.noiseAt) {
      this.noiseAt = now + 420;
      tone(3800, 2100, 0.34, 0.012 * near, "sawtooth");
      // Residents bail as they do everything else: together, and to no purpose
      const crew = [...this.crew.values()].filter((s) => s.id > 0 && !s.real), who = crew[Math.floor(hash(Math.floor(now), 3) * crew.length)];
      if (who) who.scoopAt = now;
    }
  }

  // ── Pictures ──

  private puffs(n: number, now: number): void {
    const p = this.pos, z = this.high(), ref = art.refOf(art.cloud());
    this.l.addFx(1600, now, (u, _s, put) => {
      for (let i = 0; i < n; i++) {
        const k = 1 - u * 0.5;
        put(ref, p.x + (i / (n - 1) - 0.5) * (8 + u * 4), p.y - 0.2, z + 4 - (i % 2) * 8 - u * 14, 60 * k, 21 * k, 0, (1 - u) * 0.95);
      }
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (this.at !== null && this.dist < SEEN) this.ship(now);
    for (const f of this.fallers.values()) this.parachute(f, now);
  }

  private body(skin: number, dir: Dir, step = 1): SpriteRef | null {
    const path = lookSprite(this.l.host.skins, skin);
    return slice(this.l, path, dir, step) ?? this.l.sprite(path);
  }

  private parachute(f: Faller, now: number): void {
    const p = this.drifts(f, now), { l } = this;
    if (!p) return;
    const sheet = lookSprite(l.host.skins, f.skin), { open } = p;
    if (open > 0) l.board(art.refOf(art.chute()), p.x - Math.sin(p.rot) * 1.1, p.y, p.z + 46 + 3 * open, 40 * open, 40 * open, p.rot);
    l.standing(sheet, p.x, p.y, p.z, Dir.Down, 1, true, p.rot);
    l.board(art.refOf(art.eboshi()), p.x + Math.sin(p.rot) * 0.45, p.y - 0.01, p.z + 16 + 18 * Math.cos(p.rot), 16, 13, p.rot);
    const t = l.host.clockSec(now) - f.at;
    if (t > 0.5 && t < 2.4 && (f.why === Why.Heaved || f.i === 0) && f !== this.fallers.get(0)) l.words(ALOFT[f.skin % ALOFT.length]!, p.x, p.y, p.z + 72);
  }

  private ship(now: number): void {
    const { l, t } = this, p = this.pos, z = this.high(), sky = skyIn(t, this.sink), under = t - this.sink, dir = Dir.Down;
    // Her shadow is on the ground long before she is in sight
    const dark = clamp((560 - z) / 300) * clamp(1 - under / 4.6), wide = 0.75 + 0.25 * clamp(1 - z / 400);
    if (dark > 0.15) this.solids.push({ ref: art.refOf(art.shade()), x: p.x, y: p.y, z: 0, w: 232 * wide * Math.max(0.35, Math.abs(p.turn)), h: 54 * wide, rot: 0, flat: true, alpha: 0.42 * dark + 0.12 });
    const souls: art.Soul[] = [], climbers: Array<{ s: Soul; at: { x: number; y: number; z: number } }> = [];
    for (const s of [...this.crew.values()].sort((a, b) => a.seat - b.seat)) {
      const at = this.climbing(s);
      if (at) {
        climbers.push({ s, at });
        continue;
      }
      const skin = s.id === 0 ? l.host.mySkin() : s.skin, since = (now - s.scoopAt) / 1000, busy = this.leaks || this.t < SAIL_AT ? 1.5 : 1;
      const proud = s.id === 0 ? now - this.proudAt < 1300 : this.speaker(t) === s.id;
      souls.push({ who: this.body(skin, dir), x: berth(s.seat) * 32, up: Math.abs(Math.sin(t * 2.2 * busy + s.seat * 1.4)) * (this.leaks ? 3 : 1.4), rot: Math.sin(t * 1.7 + s.seat) * 0.03, scoop: since < 0.7 ? since : -1, proud });
    }
    const pitch = under >= 0 ? 0.13 + 0.85 * ease(under / 2.6) : sky * 0.13 + Math.sin(t * 0.9) * 0.012;
    const ref = (this.portrait ??= new art.Portrait()).paint({ t, turn: p.turn, pitch, sky, leaks: this.leaks, under, crew: souls, captain: slice(l, MURASA, dir, 1), salutes: under >= 0 });
    this.chain(z, now);
    l.board(ref, p.x, p.y, z + art.KEEL - art.H / 2, art.W, art.H);
    if (t < CLIMB_AT + 1.4) {
      const c = art.refOf(art.cloud()), k = clamp((CLIMB_AT + 1.4 - t) / 1.4);
      for (let i = 0; i < 6; i++) l.board(c, p.x + (i - 2.5) * 1.7 + Math.sin(t + i) * 0.2, p.y - 0.02, z + 6 + (i % 3) * 16 - (1 - k) * 20, 96, 34, 0, k * 0.95);
    }
    for (const { s, at } of climbers) {
      l.standing(lookSprite(l.host.skins, s.id === 0 ? l.host.mySkin() : s.skin), at.x, at.y, at.z, Dir.Up, 1, true);
      l.board(art.refOf(art.eboshi()), at.x, at.y - 0.01, at.z + 34, 16, 13);
    }
    this.voices(t, p, z);
  }

  /** Whose turn it is to be Ebisu. */
  private speaker(t: number): number | null {
    if (t < SAIL_AT + 1 || t >= LEAK_AT) return null;
    const all = [...this.crew.values()].filter((s) => s.id > 0 && !s.real).sort((a, b) => a.seat - b.seat);
    return all.length ? all[(Math.floor((t - SAIL_AT - 1) / LINE_SEC) * 3) % all.length]!.id : null;
  }

  private voices(t: number, p: { x: number; y: number; turn: number }, z: number): void {
    const { l } = this;
    const order = ORDERS.filter(([sec]) => t >= sec).at(-1), up = z + art.BRIDGE.up + 36, x = p.x + (art.BRIDGE.x / 32) * p.turn;
    if (t >= this.sink) {
      const one = [...this.crew.values()].find((s) => s.id > 0 && !s.real);
      if (t < this.sink + 1.9) l.words("Going DOWN! Beautiful!", x, p.y, up);
      else if (one && t > this.sink + 3.5) l.words(t < this.sink + 4.5 ? "…" : "This is not water.", p.x + berth(one.seat) * p.turn, p.y, this.place(one).z + 58);
      return;
    }
    if (this.sink - t < 3 && this.leaks) l.words("Here it comes! Hold on to your hats!", x, p.y, up);
    else if (order && t < order[0] + 2.7) l.words(order[1], x, p.y, up);
    const i = Math.floor((t - SAIL_AT - 1) / LINE_SEC), ebisu = this.speaker(t);
    let who = ebisu, text = EBISU[i % EBISU.length]!;
    if (this.leaks && t > LEAK_AT + 8) {
      const all = [...this.crew.values()].filter((s) => s.id > 0 && !s.real), n = Math.floor((t - LEAK_AT - 8) / LINE_SEC);
      who = all.length ? all[(n * 3) % all.length]!.id : null;
      text = BAILING[n % BAILING.length]!;
    }
    const s = who === null ? null : this.crew.get(who);
    if (s && !this.climbing(s)) l.words(text, p.x + berth(s.seat) * p.turn, p.y, z + art.DECK + 48);
  }

  /** As long as she hangs from it. */
  private chain(z: number, now: number): void {
    const { l, t } = this, top = z + 58, up = t < SAIL_AT ? 0 : (t - SAIL_AT) * 90;
    if (up > top) return;
    const taut = Math.sin(now * 0.05) * 0.02 * clamp(1.5 - t / 3);
    for (let h = 34 + up, i = 0; h < Math.min(top, 420); h += 12, i++) l.board(art.refOf(art.link(i)), ANCHOR.x + 0.15 + taut * Math.sin(i), ANCHOR.y, h, 9, 13);
  }
}
