/** The queue at the box, what goes through it, and where that ends (`shared/queue.ts`). */
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { DONATIONS, DUNK_SEC, HEAD, MORIYA, Off, OUT_OF_BOX, PLACES, placeOf, Queue, SLEEVES_MS, STEP_SEC, TEETER_SEC, WELCOME } from "../shared/queue";
import { Flight, flightShape, lookSprite, type ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { Outing, OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import { knock, thud } from "./sled_sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const REIMU = "characters/reimu.png";
const SANAE = "characters/sanae.png";
const SEEN = 26;
const LURCH_MS = 270;
/** Of the dunking, in seconds: in, found, pulled out, upside down, let go. */
const IN = 0.42, COMES = 0.75, LOOKS = 1.25, PULLS = 2.25, SHAKES = 2.6, LETS_GO = 4.05;
/** The slats, in pixels off the ground, for somebody just in front of it. */
const SLATS = 24;
/** Where she holds them, and where she does it from. */
const HELD = { x: -24.55, y: -13.35 }, HOVER = { x: -23.95, y: -13.3 };

const WAITING = ["What are we queueing for?", "I do not know. But it must be good.", "I have been here since last year.", "Reimu has a QUEUE. Reimu!", "Is this the one for the toilet?", "No pushing, please.", "I only stopped to tie my shoe.", "It moved! …No.", "Somebody behind me is breathing.", "Are you going to pay? I was going to look.", "They say there is a god at the end of it."];
const ENOUGH = ["Right.", "Excuse ME.", "Is this thing on?", "We could be here all year.", "One small push.", "After you. Quickly."];
const GUILTY = ["It came from behind.", "That was not me.", "I was pushed.", "Oops."];
const NOT_MONEY = ["That is not money.", "That is not money either.", "You again. Still not money.", "Coins. COINS. Is it so hard?", "Who keeps putting these in here?"];
const MONEY = ["THAT is.", "That is more like it.", "And this? Mine now.", "Eleven yen and a button. Thank you."];
const TILES = ["Mind the TILES!", "That was my roof!", "They cost MONEY!"];
const HELLO = ["Welcome! First visit?", "Welcome! It is quieter over here, isn't it?", "Welcome! No queue at all, as you can see."];
const TAKEN = ["It is occupied!", "There are legs in it!"];
const STOOD = ["No.", "I am NEXT."];

interface Wave {
  /** Who stood in it, first in line first; it set out from place `from`, on the server clock, and `back` it goes the other way. */
  order: number[];
  from: number;
  at: number;
  back: boolean;
  passed: number;
}

interface Dunk {
  id: number;
  look: string;
  x: number;
  y: number;
  now: number;
  line: string;
  done: Set<string>;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const mix = (a: number, b: number, u: number): number => a + (b - a) * Math.max(0, Math.min(1, u));
const ease = (u: number): number => 1 - (1 - Math.max(0, Math.min(1, u))) ** 3;

export class QueueView implements Outing {
  readonly solids: Solid[] = [];
  /** First in line first. We are our own number. */
  private ids: number[] = [];
  private waves: Wave[] = [];
  private readonly cross = new Map<number, number>();
  private readonly planted = new Map<number, number>();
  /** Somebody on tiptoe in front, since. */
  private teeter: { id: number; at: number } | null = null;
  private dunk: Dunk | null = null;
  private dunks = 0;
  private hello: { at: number; id: number; us: boolean; told: boolean } | null = null;
  private busyUntil = 0;
  private chatAt = 0;
  private pressAt = 0;
  private strayAt = 0;
  private stillAt = 0;
  private outAt = 0;
  private tickAt = 0;
  private told = false;
  private readonly was = { x: 0, y: 0, vx: 0, vy: 0 };
  private words: Array<{ text: string; x: number; y: number; z: number; from: number; until: number }> = [];
  private bits: Array<{ kind: number; x: number; y: number; z: number; vx: number; vz: number; at: number }> = [];
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Unit | null {
    return this.ids.length ? { name: "hatsumode", text: `first in, first out, ${this.ids.length} waiting${this.dunk ? ". Head of line blocking" : ""}` } : null;
  }

  ails(id: number): readonly string[] {
    const i = this.ids.indexOf(id || this.me);
    return i < 0 ? [] : [i === 0 ? "first in line, and knows it" : `number ${i + 1} in line. For what, nobody can say`];
  }

  private get me(): number {
    return this.l.host.myId();
  }

  private get place(): number {
    return this.ids.indexOf(this.me);
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private get near(): boolean {
    return this.far(HEAD.x, HEAD.y - 3) < SEEN;
  }

  private loud(y: number): number {
    return Math.max(0, 1 - this.far(HEAD.x, y) / 17);
  }

  private send(a: Queue): void {
    const { host } = this.l;
    host.send({ k: "queue", x: host.me.x, y: host.me.y, a });
  }

  private at(id: number): { x: number; y: number; z: number } | null {
    return this.l.where(id === this.me ? 0 : id);
  }

  private speak(id: number, lines: readonly string[], now: number, ms = 2600): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = pick(lines);
    e.chatUntil = now + ms;
  }

  private entity(sheet: string) {
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && lookSprite(host.skins, e.skinIdx) === sheet) return e;
    return null;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = host.clockSec(now), ours = ev.id === this.me;
    switch (ev.a) {
      case Queue.Line: {
        const was = this.place;
        this.ids = ev.list ?? [];
        if (this.place >= 0 && now - this.outAt < 900) this.ids = this.ids.filter((id) => id !== this.me);
        if (was < 0 && this.place >= 0) {
          host.settle();
          playSfx("stamp", 0.5);
          if (!this.told) host.toast("You are in line. X shoves whoever is in front of you.", 3800);
          this.told = true;
        }
        break;
      }
      case Queue.Sleeves:
        this.cross.set(ev.id, now);
        this.speak(ev.id, ENOUGH, now, 1700);
        if (this.near) for (let i = 0; i < 4; i++) tone(170 + i * 45, 205 + i * 50, 0.09, 0.06 * this.loud(HEAD.y - 4), "triangle", i * 0.3);
        break;
      case Queue.Shove:
        this.cross.delete(ev.id);
        this.waves.push({ order: [...this.ids], from: ev.to ?? 0, at: Math.max(ev.at ?? clock, clock - 0.15), back: false, passed: (ev.to ?? 0) + 1 });
        break;
      case Queue.Back:
        this.teeter = null;
        this.speak(ev.id, STOOD, now, 1800);
        this.waves.push({ order: [...this.ids], from: ev.to ?? 0, at: clock, back: true, passed: -1 });
        if (this.near) playSfx("headbutt", this.loud(HEAD.y));
        break;
      case Queue.Brace:
        this.planted.set(ev.id, now);
        if (this.near) tone(150, 118, 0.16, 0.16, "square");
        break;
      case Queue.Full:
        this.teeter = null;
        if (this.near) this.say(pick(TAKEN), HEAD.x, HEAD.y, 40, now, 1500);
        break;
      case Queue.Pay:
        if (!this.near) break;
        playSfx("coin", 0.6 * this.loud(HEAD.y));
        this.bits.push({ kind: 0, x: HEAD.x, y: DONATIONS.y - 0.12, z: 26, vx: 0, vz: 60, at: now });
        break;
      case Queue.Off:
        this.off(ev, now, ours);
        break;
    }
  }

  private off(ev: ToyEvent, now: number, ours: boolean): void {
    const { host } = this.l, how = ev.to ?? Off.Box, to = { x: ev.tx ?? ev.x, y: ev.ty ?? ev.y }, [, sanae] = ev.list ?? [];
    this.teeter = null;
    this.busyUntil = now + 1300;
    this.ids = this.ids.filter((id) => id !== ev.id);
    if (ours && !host.free()) return;
    if (ours) host.settle();
    if (how === Off.Box) {
      this.dunk = { id: ev.id, look: lookSprite(host.skins, ours ? host.mySkin() : ev.skin), x: ev.x, y: ev.y, now, line: NOT_MONEY[this.dunks < NOT_MONEY.length ? this.dunks : 1 + Math.floor(Math.random() * 4)]!, done: new Set() };
      this.dunks++;
      if (this.near) playSfx("boing", this.loud(HEAD.y));
      if (ours) host.note("notmoney");
      return;
    }
    const ms = flightShape(Flight.Kick, Math.hypot(to.x - ev.x, to.y - ev.y)).durMs;
    if (this.near) {
      playSfx("catapult", this.loud(ev.y));
      host.shake(how === Off.Moriya ? 9 : 5, 320);
    }
    if (ours) {
      host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, to.x, to.y, host.grid, now, [], how === Off.Moriya ? "Straight to the other shrine." : how === Off.Roof ? "Over the shrine. Mind the tiles." : "It all comes back.");
      if (how !== Off.Backwards) host.note(how === Off.Moriya ? "firstvisit" : "overroof");
    }
    if (how === Off.Roof) this.tiles(now);
    if (how === Off.Moriya) this.hello = { at: now + ms + 450, id: sanae ?? 0, us: ours, told: false };
  }

  /** A few come down on the other side. She has heard it. */
  private tiles(now: number): void {
    const r = this.entity(REIMU);
    if (r) {
      r.chatText = pick(TILES);
      r.chatUntil = now + 3000;
    }
    for (let i = 0; i < 6; i++) this.bits.push({ kind: 3, x: HEAD.x - 1.6 + i * 0.6, y: -10.9, z: 74 + (i % 2) * 10, vx: (hash(i, 4) - 0.5) * 1.6, vz: 40 + hash(i, 9) * 60, at: now + 330 + i * 60 });
  }

  forget(): void {
    this.ids = [];
    this.waves = [];
    this.teeter = this.dunk = null;
  }

  private say(text: string, x: number, y: number, z: number, now: number, ms: number, after = 0): void {
    this.words.push({ text, x, y, z, from: now + after, until: now + after + ms });
  }

  // ── Us ──

  private get ourTurn(): boolean {
    return this.place === 0 && (this.teeter !== null || this.cross.size > 0 || this.waves.some((w) => !w.back));
  }

  urgent(): boolean {
    return this.ourTurn;
  }

  /** In the box, or on tiptoe in front of it. */
  inside(id: number): boolean {
    const who = id || this.me;
    return (this.dunk?.id === who && this.solidly) || (this.teeter?.id === who && this.solidly);
  }

  private get solidly(): boolean {
    return this.near;
  }

  hides(id: number): boolean {
    const d = this.dunk;
    if (!d || !this.near) return false;
    const t = (performance.now() - d.now) / 1000;
    return t > COMES && t < DUNK_SEC + 0.5 && this.entity(REIMU)?.id === id;
  }

  holds(): boolean {
    return this.dunk?.id === this.me || this.teeter?.id === this.me;
  }

  occupied(): boolean {
    return this.place >= 0 || this.holds();
  }

  /** Up one, when the others go up one. */
  pulls(): boolean {
    const i = this.place, { me } = this.l.host;
    if (i < 0 || this.holds()) return false;
    const p = placeOf(i + this.gap);
    return Math.hypot(p.x - me.x, p.y - me.y) > 0.07;
  }

  /** Nobody stands too near the box while there is somebody in it. */
  private get gap(): number {
    return this.dunk && performance.now() - this.dunk.now < DUNK_SEC * 1000 ? 1 : 0;
  }

  /** Behind the last of them, near enough. */
  private get atBack(): boolean {
    const { me } = this.l.host, i = HEAD.y - me.y - this.gap;
    return this.ids.length > 0 && this.ids.length < PLACES && Math.abs(me.x - HEAD.x) < 0.6 && i > this.ids.length - 0.5 && i < this.ids.length + 1.5;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.dunk?.id === this.me || !host.free() || !host.onFoot()) return null;
    if (this.place === 0) return "Brace";
    return this.place > 0 || (this.atBack && !host.me.moving) ? "Shove" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 250) return true;
    this.pressAt = now;
    if (what === "Brace") {
      this.planted.set(this.me, now);
      this.send(Queue.Brace);
    } else this.send(Queue.Shove);
    return true;
  }

  drop(): boolean {
    if (this.dunk?.id === this.me) {
      this.climbOut(performance.now());
      return true;
    }
    if (this.place < 0) return false;
    this.step(performance.now());
    return true;
  }

  /** Out of it. */
  private step(now: number): void {
    this.outAt = now;
    this.ids = this.ids.filter((id) => id !== this.me);
    this.send(Queue.Out);
  }

  slip(): string | null {
    const i = this.place;
    if (i < 0 || this.l.host.transport.isActive()) return null;
    return i === 0 ? "First in line" : `${i + 1}${i === 1 ? "nd" : i === 2 ? "rd" : "th"} in line`;
  }

  gaze(now: number): { x: number; y: number } | null {
    const { host } = this.l, { me } = host, i = this.place, d = this.dunk;
    if (!this.near || host.transport.isActive()) return null;
    const mine = d?.id === this.me, watching = i >= 0 || (Math.abs(me.x - HEAD.x) < 5 && me.y < HEAD.y + 2 && now - this.stillAt > 900);
    if (!watching && !mine) return null;
    if (d && (now - d.now) / 1000 < DUNK_SEC) return { x: DONATIONS.x + 0.2, y: Math.max(me.y + 0.5, DONATIONS.y - 1.4) };
    const w = this.waves[this.waves.length - 1];
    if (w || this.teeter || now < this.busyUntil) return { x: HEAD.x, y: Math.min(HEAD.y - 0.8, Math.max(me.y, HEAD.y - 1.6)) };
    // Oneself, and as much of what is in front as will fit
    return i > 0 ? { x: me.x, y: me.y + Math.min(3.2, i / 2) } : null;
  }

  z(id: number, now: number): number {
    const who = id || this.me, clock = this.l.host.clockSec(now);
    let px = 0;
    for (const w of this.waves) {
      const k = w.order.indexOf(who);
      if (k < 0 || k > w.from) continue;
      const u = ((clock - w.at - (w.back ? k : w.from - k) * STEP_SEC) * 1000) / LURCH_MS;
      if (u > 0 && u < 1) px += Math.sin(u * Math.PI) * (k === w.from && !w.back ? 13 : 8) * (w.back ? -0.6 : 1);
    }
    const c = this.cross.get(who);
    if (c !== undefined && now - c < SLEEVES_MS + 200) px += Math.abs(Math.sin(now * 0.02)) * 2.5 - ((now - c) / SLEEVES_MS) * 4;
    return px;
  }

  // ── All the time ──

  private climbOut(now: number): void {
    const { host } = this.l;
    this.dunk = null;
    host.elsewhere(OUT_OF_BOX.x, OUT_OF_BOX.y);
    this.l.hop(0, now);
  }

  /** The wave has got to somebody. */
  private feel(id: number, n: number, first: boolean, now: number): void {
    const p = this.at(id), loud = p ? this.loud(p.y) : 0;
    this.l.strike(id === this.me ? 0 : id, first ? 0.86 : 0.7, "the queue");
    if (!p || loud <= 0) return;
    knock(n, loud * 0.8);
    if (first) return;
    const hz = 190 * 2 ** (n / 6);
    tone(hz * 1.12, hz * 0.72, 0.15, 0.13 * loud, "sawtooth", 0.015);
    this.say("oof", p.x + (n % 2 ? 0.75 : -0.75), p.y, 24, now, 420);
    if (id === this.me) this.l.host.shake(3, 140);
  }

  private flow(now: number, clock: number): void {
    for (const w of [...this.waves]) {
      const t = clock - w.at;
      if (w.back) {
        while (w.passed < w.from && t >= (w.passed + 1) * STEP_SEC) {
          w.passed++;
          if (w.order[w.passed] !== undefined) this.feel(w.order[w.passed]!, w.from - w.passed, w.passed === 0, now);
        }
        if (t > w.from * STEP_SEC + 0.35) this.waves.splice(this.waves.indexOf(w), 1);
        continue;
      }
      while (w.passed > 0 && t >= (w.from - w.passed + 1) * STEP_SEC) {
        w.passed--;
        const id = w.order[w.passed];
        if (id !== undefined) this.feel(id, w.from - w.passed, w.passed === w.from, now);
        if (w.passed === 0 && id !== undefined && !this.teeter) {
          this.teeter = { id, at: now };
          if (this.near) for (let i = 0; i < 5; i++) tone(620 + (i % 2) * 170, 700 + (i % 2) * 150, 0.07, 0.07 * this.loud(HEAD.y), "sine", 0.06 + i * 0.09);
        }
      }
      if (t > w.from * STEP_SEC + 0.35) this.waves.splice(this.waves.indexOf(w), 1);
    }
    if (this.teeter && now - this.teeter.at > (TEETER_SEC + 0.7) * 1000) this.teeter = null;
  }

  /** To our place, by whatever is pulling everybody else along. */
  private keepUp(dt: number, now: number): void {
    const { host } = this.l, { me, transport } = host, i = this.place, w = this.was;
    if (dt > 0) {
      w.vx += ((me.x - w.x) / dt - w.vx) * Math.min(1, dt * 14);
      w.vy += ((me.y - w.y) / dt - w.vy) * Math.min(1, dt * 14);
    }
    if (Math.hypot(me.x - w.x, me.y - w.y) > 0.01) this.stillAt = now;
    w.x = me.x;
    w.y = me.y;
    if (i < 0 || this.holds()) {
      this.strayAt = 0;
      return;
    }
    const want = host.intent(), away = want.x !== 0 || want.y !== 0 || !host.free() || transport.isActive();
    this.strayAt = away ? this.strayAt || now : 0;
    if (this.strayAt && now - this.strayAt > 110) return this.step(now);
    if (!this.pulls() || away) return;
    const p = placeOf(i + this.gap), dx = p.x - me.x, dy = p.y - me.y, d = Math.hypot(dx, dy), v = Math.min(3.6, d * 7), k = Math.min(1, dt * 16);
    host.tug(((dx / d) * v - w.vx) * k, ((dy / d) * v - w.vy) * k, true);
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.tickAt) / 1000), { host } = this.l, d = this.dunk;
    this.tickAt = now;
    this.flow(now, host.clockSec(now));
    for (const m of [this.cross, this.planted]) for (const [id, at] of m) if (now - at > 2600) m.delete(id);
    if (d) {
      const t = (now - d.now) / 1000, mine = d.id === this.me;
      if (mine && (!outdoors || host.transport.isActive())) this.dunk = null;
      else if (mine && t >= DUNK_SEC) {
        this.climbOut(now);
        host.toast("She keeps what fell out.", 3000);
      } else if (t >= DUNK_SEC + 0.6) this.dunk = null;
      else if (this.near) this.beats(d, t, now);
    }
    if (this.hello && now >= this.hello.at) this.greeted(now);
    if (!outdoors) return;
    this.keepUp(dt, now);
    if (now < this.chatAt || this.ids.length < 2 || !this.near || this.busy(now)) return;
    this.chatAt = now + 4200 + Math.random() * 4200;
    this.speak(this.ids[Math.floor(Math.random() * this.ids.length)]!, WAITING, now, 3000);
  }

  private busy(now: number): boolean {
    return this.dunk !== null || this.teeter !== null || this.waves.length > 0 || now < this.busyUntil;
  }

  private once(d: Dunk, what: string): boolean {
    if (d.done.has(what)) return false;
    d.done.add(what);
    return true;
  }

  /** What is heard of it, and what falls out. */
  private beats(d: Dunk, t: number, now: number): void {
    const loud = this.loud(HEAD.y);
    // Nobody says a word in front of a picture like that
    if (t < DUNK_SEC) for (const e of this.l.host.entities().values()) if (Math.abs(e.x - HEAD.x) < 4 && e.y > HEAD.y - 4 && e.y < HEAD.y + 3) e.chatUntil = 0;
    if (t > IN && this.once(d, "in")) {
      thud(loud);
      this.l.host.shake(4, 180);
    }
    if (t > LOOKS && this.once(d, "look")) {
      this.say(d.line, HOVER.x + 0.5, HOVER.y, 50, now, 1350);
      playSfx("talk", loud);
    }
    if (t > PULLS && this.once(d, "pull")) playSfx("catch", 0.5 * loud);
    for (let i = 0; i < 5; i++) if (t > SHAKES + 0.12 + i * 0.27 && this.once(d, `shake${i}`)) {
      const kind = [0, 1, 0, 2, 0][i]!;
      if (kind === 0) playSfx("coin", loud);
      else tone(kind === 1 ? 900 : 1500, 500, 0.05, 0.1 * loud, "square");
      for (const k of [0, 1]) this.bits.push({ kind: k ? 0 : kind, x: HELD.x, y: HELD.y - 0.12, z: 15, vx: (hash(i, k + 2) - 0.5) * 1.9, vz: 30, at: now + k * 60 });
    }
    if (t > SHAKES + 0.75 && this.once(d, "money")) this.say(pick(MONEY), HOVER.x + 0.5, HOVER.y, 50, now, 1300);
    if (t > LETS_GO + 0.13 && this.once(d, "down")) playSfx("headbutt", loud * 0.8);
    if (t > DUNK_SEC && this.once(d, "guilty") && this.ids[0] !== undefined) this.speak(this.ids[0], GUILTY, now, 2200);
  }

  private greeted(now: number): void {
    const h = this.hello!;
    if (!h.told) {
      h.told = true;
      h.at = now + 4000;
      if (this.far(MORIYA.x, MORIYA.y) > 18) return;
      const e = this.l.host.entities().get(h.id) ?? this.entity(SANAE), there = e && Math.hypot(e.x - WELCOME.x, e.y - WELCOME.y) < 5 ? e : null;
      const text = h.us ? HELLO[0]! : pick(HELLO);
      // If she is out, the shrine says it
      if (there) {
        there.chatText = text;
        there.chatUntil = now + 5200;
      } else this.say(text, MORIYA.x, MORIYA.y + 4, 44, now, 5000);
      playSfx("schoolbell", 0.25);
    } else this.hello = null;
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  /** What people have on them: five yen, a button, a key, a tile. */
  private bit(kind: number): SpriteRef {
    if (kind === 0) return this.pic("coin", 8, 8, (box) => {
      box(2, 0, 4, 8, "#6b4a10");
      box(0, 2, 8, 4, "#6b4a10");
      box(1, 1, 6, 6, "#6b4a10");
      box(2, 1, 4, 6, "#f2c84b");
      box(1, 2, 6, 4, "#f2c84b");
      box(2, 2, 2, 2, "#fff0a8");
      box(3, 3, 2, 2, "#6b4a10");
    });
    if (kind === 1) return this.pic("button", 7, 7, (box) => {
      box(1, 0, 5, 7, "#23304a");
      box(0, 1, 7, 5, "#23304a");
      box(1, 1, 5, 5, "#6f9ad8");
      box(2, 2, 1, 1, "#23304a");
      box(4, 4, 1, 1, "#23304a");
    });
    if (kind === 2) return this.pic("key", 12, 6, (box) => {
      box(0, 0, 6, 6, "#3b3550");
      box(1, 1, 4, 4, "#c9d2dc");
      box(2, 2, 2, 2, "#3b3550");
      box(5, 2, 7, 3, "#3b3550");
      box(5, 2, 6, 2, "#c9d2dc");
      box(9, 4, 2, 2, "#c9d2dc");
    });
    return this.pic("tile", 10, 7, (box) => {
      box(0, 0, 10, 7, "#241c22");
      box(1, 1, 8, 5, "#5b4a55");
      box(1, 1, 8, 1, "#86707e");
      box(4, 2, 1, 4, "#3a2f38");
    });
  }

  /** Rolled up, and meant. `up`: the elbow is bent. */
  private flex(left: boolean, up: boolean): SpriteRef {
    return this.pic(`flex${left}${up}`, 13, 13, (box) => {
      const at = (x: number, y: number, w: number, h: number, c: string) => box(left ? 13 - x - w : x, y, w, h, c);
      const ink = "#2a1712", skin = "#f6cfa8", shade = "#d99f78";
      at(0, 6, 9, 6, ink);
      at(up ? 6 : 7, up ? 0 : 3, 6, up ? 10 : 8, ink);
      at(1, 7, 4, 4, "#ffffff");
      at(4, 7, 1, 4, "#c3cbdc");
      at(5, 7, 3, 4, skin);
      at(up ? 7 : 8, up ? 1 : 4, 4, up ? 8 : 6, skin);
      at(up ? 7 : 8, up ? 1 : 4, 4, 3, "#ffe3c6");
      at(5, up ? 5 : 6, 3, 2, skin);
      at(5, 10, 5, 1, shade);
    });
  }

  private sleeve(): SpriteRef {
    return this.pic("sleeve", 18, 9, (box) => {
      box(0, 1, 18, 7, "#4b2a35");
      box(4, 0, 12, 9, "#4b2a35");
      box(5, 1, 11, 7, "#ffffff");
      box(5, 6, 11, 2, "#cfd6e6");
      box(12, 1, 2, 7, "#d8303c");
      box(1, 2, 5, 4, "#f6cfa8");
    });
  }

  private steam(): SpriteRef {
    return this.pic("steam", 9, 8, (box) => {
      box(2, 0, 5, 8, "#e9edf5");
      box(0, 2, 9, 4, "#e9edf5");
      box(2, 1, 4, 3, "#ffffff");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    this.words = this.words.filter((w) => now < w.until);
    this.bits = this.bits.filter((b) => now - b.at < 1500);
    if (this.l.host.room() !== "outside") return;
    for (const w of this.words) if (now >= w.from && this.far(w.x, w.y) < SEEN) this.l.words(w.text, w.x, w.y, w.z + (w.text === "oof" ? ((now - w.from) / (w.until - w.from)) * 7 : 0));
    if (!this.near) return;
    this.tiptoe(now);
    for (const [id, at] of this.cross) this.angry(id, at, now);
    for (const [id, at] of this.planted) {
      const p = now - at < 700 ? this.at(id) : null;
      if (p) for (const s of [-1, 1]) this.add(this.steam(), p.x + s * (0.3 + (now - at) / 2400), p.y - 0.05, 3, 8, 7);
    }
    if (this.dunk) this.inBox(this.dunk, (now - this.dunk.now) / 1000, now);
    for (const b of this.bits) {
      const t = (now - b.at) / 1000;
      if (t < 0) continue;
      const fall = b.z + b.vz * t - 230 * t * t, floor = b.kind === 3 ? 0 : 3, lies = fall <= floor;
      const ref = this.bit(b.kind);
      // Whatever goes into the box has gone into the box
      if (lies && b.vz === 60) continue;
      this.add(ref, b.x + b.vx * Math.min(t, 0.5), b.y - 0.02, Math.max(floor, fall), ref.w, ref.h, { rot: lies ? 0 : t * 9 });
    }
  }

  private angry(id: number, at: number, now: number): void {
    const t = (now - at) / SLEEVES_MS, p = t < 1.05 ? this.at(id) : null;
    if (!p) return;
    const up = Math.floor(now / 190) % 2 === 0, z = 17 + this.z(id === this.me ? 0 : id, now);
    for (const left of [true, false]) this.add(this.flex(left, up), p.x + (left ? -0.52 : 0.52), p.y - 0.06, z + (up ? 3 : 0), 13, 13);
    for (let i = 0; i < 2; i++) {
      const u = ((now / 520 + i * 0.5) % 1);
      this.add(this.steam(), p.x + (i ? 1 : -1) * (0.2 + u * 0.35), p.y - 0.03, 33 + u * 16 + z - 17, 9 * (1 - u * 0.5), 8 * (1 - u * 0.5));
    }
  }

  /** In front, with nothing to hold on to. */
  private tiptoe(now: number): void {
    const t = this.teeter, p = t && this.at(t.id);
    if (!t || !p) return;
    const u = (now - t.at) / (TEETER_SEC * 1000), look = this.lookOf(t.id), lean = Math.sin(u * Math.PI * 5) * 0.3 * (0.5 + u);
    this.add(slice(this.l, look, Dir.Up, Math.floor(now / 70) % 2 ? 0 : 2), p.x + Math.sin(lean) * 0.4, p.y + 0.16 * u, 18 + u * 6, 32, 32, { rot: lean, bare: false });
  }

  private lookOf(id: number): string {
    const { host } = this.l;
    return lookSprite(host.skins, id === this.me ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? 0));
  }

  private inBox(d: Dunk, t: number, now: number): void {
    const front = DONATIONS.y - 0.1;
    if (t < IN) {
      const u = t / IN;
      this.add(slice(this.l, d.look, Dir.Up, 1), mix(d.x, DONATIONS.x, u), mix(d.y, front, u), mix(16, SLATS + 2, u) + Math.sin(u * Math.PI) * 34, 32, 32, { rot: Math.PI * ease(u) });
    } else if (t < PULLS + 0.12) {
      // Fast at first, and then as if they were thinking about it
      const mad = t < 1.2 ? 1 : 0.35, kick = Math.sin(now * 0.028 * (mad + 0.2)) * 0.34 * mad, tug = t > PULLS - 0.25 ? Math.sin(now * 0.06) * 3 : 0;
      this.add(slice(this.l, d.look, Dir.Down, Math.floor(now / (mad === 1 ? 75 : 210)) % 2 ? 0 : 2, 19, 32, 6), DONATIONS.x, front, SLATS + 5 + tug, 20, 13, { rot: Math.PI + kick });
    } else if (t < LETS_GO) {
      const u = ease((t - PULLS - 0.12) / 0.3), s = t > SHAKES ? Math.abs(Math.sin(((t - SHAKES) / 0.27) * Math.PI)) : 0;
      const x = mix(DONATIONS.x, HELD.x, u), z = mix(SLATS, 21, u) + Math.sin(u * Math.PI) * 16 + s * 9;
      this.add(slice(this.l, d.look, Dir.Down, Math.floor(now / 110) % 2 ? 0 : 2), x, HELD.y, z, 32, 32, { rot: Math.PI + (t > SHAKES ? Math.sin(((t - SHAKES) / 0.27) * Math.PI) * 0.12 : 0) });
      this.add(this.sleeve(), x + 0.3, HELD.y - 0.03, z + 12, 18, 9, { rot: s * 0.15 });
    } else if (t < DUNK_SEC) {
      const u = (t - LETS_GO) / 0.13, v = ease((t - LETS_GO - 0.2) / 0.3);
      this.add(slice(this.l, d.look, Dir.Down, 1), mix(HELD.x, OUT_OF_BOX.x, v), mix(HELD.y, OUT_OF_BOX.y, v), u < 1 ? mix(21, 15, u) : 16 + Math.sin(v * Math.PI) * 9, 32, 32, { rot: Math.PI * (1 + v), bare: false });
    }
    this.her(d, t, now);
  }

  /** Reimu, who can hear a coin fall from the other end of the campus. And this. */
  private her(d: Dunk, t: number, now: number): void {
    if (t < COMES || t > DUNK_SEC + 0.5) return;
    const e = this.entity(REIMU), home = e ?? { x: DONATIONS.x, y: -11.6 };
    const come = ease((t - COMES) / 0.45), go = t > DUNK_SEC - 0.1 ? ease((t - DUNK_SEC + 0.1) / 0.55) : 0, k = come * (1 - go);
    const lift = Math.max(0, Math.min(1, (t - PULLS + 0.3) / 0.25)) * (t > LETS_GO + 0.2 ? Math.max(0, 1 - (t - LETS_GO - 0.2) / 0.2) : 1);
    const pull = t > SHAKES && t < LETS_GO ? Math.abs(Math.sin(((t - SHAKES) / 0.27) * Math.PI)) * 5 : 0;
    const x = mix(home.x, HOVER.x, k), y = mix(home.y, HOVER.y, k), runs = k > 0.02 && k < 0.98;
    const looks = t > LOOKS - 0.1 && t < PULLS - 0.2 && d.done.has("look");
    this.add(slice(this.l, REIMU, runs || !looks || t > PULLS ? Dir.Left : Dir.Up, stride(now, runs)), x - (looks ? 0.32 : 0), y, 16 + lift * 13 + pull + Math.sin(k * Math.PI) * 10, 32, 32, { bare: false, rot: looks ? -0.18 : 0 });
  }
}
