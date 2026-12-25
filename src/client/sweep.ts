/** Orin, her barrow, and who holds whose hand (`shared/sweep.ts`). */
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { ARM, BARROW, barrowAt, CALL_SEC, collects, EACH_SEC, HAND_REACH, HOP_SEC, POST_ID, reached, RING, schedule, Sweep, SWEEP_POST, UP_SEC, VENT } from "../shared/sweep";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";
import { RIDE_H, RIDE_W } from "./vehicles";

const ORIN = "characters/orin.png";
/** Behind Orin's hands, seen from the side: the tray. */
/** Whoever comes past a hand that is held out takes it. */
const REACH_MS = 1600;
const TRAY = { x: 18, z: 13 };
/** Skin, sock, shoe. */
const LEGS = [["#f3cda6", "#ffffff", "#4a3040"], ["#f3cda6", "#f3cda6", "#c4342f"], ["#3b3350", "#3b3350", "#8a5d35"], ["#f3cda6", "#ffffff", "#3d5fa8"]] as const;
const WISPS = 26;
const FLY_SEC = 0.5;
/** Out of the freezing cold, too. */
const COLD = RING + 2.5;
const SEEN = 22;

const CALLS = ["If nobody has got you, I have.", "Bring out your dead! …No? Then hold hands.", "Everybody got somebody? Has anybody got the post?", "I only take what nobody is holding on to.", "It is nothing personal. It is a barrow."];
const HURRY = ["Hands, hands, HANDS!", "Last chance! I have the whistle in my mouth!", "Are you SURE about that hand?"];
const LOADED = ["All aboard! Nobody was using these.", "Unclaimed. The lot of them.", "You can take it up with Lady Satori."];
const EMPTY = ["Nobody? Not ONE? …You are no fun at all.", "Everybody is somebody's. How disgusting."];
const TIPPED = ["Okuu! Delivery!", "Okuuu! More firewood!", "Mind the heat. Bend your knees."];
const LOCALS = ["I have got you. Have you got anybody?", "We have each other. That will do.", "She cannot take BOTH of us.", "Who has got the post? Somebody will have it.", "Is this a dance?", "Your hand is sticky.", "I never let go. Ask anybody."];
const PROUD = ["I knew exactly what I was doing.", "Was that all?", "Where is everybody?"];
const DOWN = ["We were holding HANDS!", "It was quite warm in there.", "Again!", "I want to speak to that cat.", "I had somebody. They had nobody."];

interface Pose {
  x: number;
  y: number;
  dir: Dir;
  step: number;
  look: string;
}

interface Round {
  /** Server clock. */
  at: number;
  kept: Map<number, number>;
  lost: Array<{ id: number; look: string; x: number; y: number }>;
  t: ReturnType<typeof schedule>;
  poses: Map<number, Pose>;
  /** The whistle, on our own clock. */
  now: number;
  mine: "kept" | "lost" | "late" | "away";
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const mix = (a: number, b: number, u: number): number => a + (b - a) * u;

export class SweepView implements Outing {
  readonly solids: Solid[] = [];
  private call: { at: number } | null = null;
  private hands: Array<[number, number]> = [];
  private round: Round | null = null;
  private stopped = false;
  private flung = false;
  private beat = -1;
  private thrown = -1;
  private phase = 0;
  private blame = 0;
  private restUntil = 0;
  private line = { text: "", until: 0, next: 0 };
  private chatAt = 0;
  private pressAt = 0;
  private reachUntil = 0;
  private tickAt = 0;
  private counted = -1;
  private readonly was = new Map<number, { x: number; y: number; still: number }>();
  private readonly sleeves = new Map<string, SpriteRef>();
  private readonly pics = new Map<string, SpriteRef>();
  private readonly dark = document.createElement("div");

  constructor(private readonly l: OutingLender) {
    this.dark.className = "sweep-hush";
    this.dark.setAttribute("aria-hidden", "true");
    document.body.append(this.dark);
  }

  unit(): Going | null {
    return this.round || this.call ? { name: "collection", text: this.round ? "marking whoever can be reached from the post. The rest goes" : "Orin is counting. Hold on to somebody who holds on to somebody" } : null;
  }

  private get mine(): number {
    return this.l.host.myId();
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private get dist(): number {
    return this.far(SWEEP_POST.x, SWEEP_POST.y);
  }

  private send(a: Sweep, to?: number): void {
    const { host } = this.l;
    host.send({ k: "sweep", x: host.me.x, y: host.me.y, a, to });
  }

  private say(lines: readonly string[], now: number, ms = 3000): void {
    this.line = { text: pick(lines), until: now + ms, next: now + ms + 700 };
  }

  private sec(now: number): number {
    return this.round ? this.l.host.clockSec(now) - this.round.at : 0;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = host.clockSec(now), to = ev.to ?? 0;
    switch (ev.a) {
      case Sweep.Call:
        this.end();
        this.call = { at: ev.at ?? clock };
        this.hands = [];
        this.counted = -1;
        this.say(CALLS, now, 3600);
        if (this.dist > SEEN || clock - this.call.at > 3) break;
        playSfx("bike");
        host.toast(this.dist < RING ? "Orin has come with her barrow. Take somebody's hand. Or walk out of the ring." : "Orin has come with her barrow. There is a ring of small blue lights round the post.", 5200);
        break;
      case Sweep.Hold:
        this.hands.push([ev.id, to]);
        if (this.dist < SEEN) tone(five(this.hands.length % 8, 330), five(this.hands.length % 8, 332), 0.12, 0.09);
        if (to === this.mine) host.toast(`${this.name(ev.id)} has got you by the hand.`, 2200);
        break;
      case Sweep.Let: {
        const i = this.hands.findIndex((h) => h.includes(ev.id) && h.includes(to));
        if (i >= 0) this.hands.splice(i, 1);
        if (this.dist < SEEN) tone(300, 190, 0.1, 0.08);
        if (to === this.mine) host.toast(`${this.name(ev.id)} has let go of you.`, 2400);
        break;
      }
      case Sweep.Whistle:
        this.whistle(ev, clock, now);
        break;
      case Sweep.Blame:
        this.blame = to;
        break;
    }
  }

  private name(id: number): string {
    return id === POST_ID ? "the post" : id === this.mine ? "you" : (this.l.host.nameOf(id) ?? "Somebody");
  }

  private whistle(ev: ToyEvent, clock: number, now: number): void {
    const { host } = this.l, list = ev.list ?? [0], n = list[0] ?? 0;
    this.call = null;
    const r: Round = { at: ev.at ?? clock, kept: new Map(), lost: [], t: schedule(0, 0), poses: new Map(), now, mine: "away" };
    for (let i = 0; i < n; i++) r.kept.set(list[1 + i * 2]!, list[2 + i * 2]!);
    for (let i = 1 + n * 2; i + 3 < list.length; i += 4) r.lost.push({ id: list[i]!, look: lookSprite(host.skins, list[i + 1]!), x: list[i + 2]!, y: list[i + 3]! });
    r.t = schedule(Math.max(0, ...r.kept.values()), r.lost.length);
    const fresh = clock - r.at < 2, hollow = this.hands.flat().filter((id) => id !== POST_ID && !r.kept.has(id) && !r.lost.some((o) => o.id === id));
    for (const id of new Set([...r.kept.keys(), ...r.lost.map((o) => o.id), ...hollow])) {
      const me = id === this.mine, e = me ? null : host.entities().get(id), at = me ? host.me : e;
      if (at) r.poses.set(id, { x: at.x, y: at.y, dir: at.dir, step: hash(id, 4) < 0.5 ? 0 : 2, look: me ? lookSprite(host.skins, host.mySkin()) : lookSprite(host.skins, e!.skinIdx) });
    }
    if (fresh && host.room() === "outside") r.mine = r.kept.has(this.mine) ? "kept" : r.lost.some((o) => o.id === this.mine) ? "lost" : this.dist < COLD ? "late" : "away";
    this.round = r;
    this.flung = false;
    this.beat = this.thrown = -1;
    this.phase = 0;
    this.line.until = 0;
    for (const e of host.entities().values()) if (this.was.has(e.id)) e.moving = false;
    this.was.clear();
    if (!fresh || this.dist > SEEN) return;
    if (r.mine !== "away") host.settle();
    this.stop(true);
    // Two notes, and then nothing at all
    tone(1900, 2300, 0.16, 0.2, "square");
    tone(2300, 2250, 0.5, 0.2, "square", 0.15);
  }

  private stop(on: boolean): void {
    if (this.stopped === on) return;
    this.stopped = on;
    this.l.host.still(on);
    this.l.host.hush(on);
    this.dark.classList.toggle("on", on);
  }

  private end(): void {
    this.stop(false);
    this.round = null;
    this.hands = [];
  }

  forget(): void {
    this.end();
    this.call = null;
  }

  // ── Us ──

  private get taken(): number[] {
    return this.hands.filter((h) => h.includes(this.mine)).map((h) => (h[0] === this.mine ? h[1] : h[0]));
  }

  private full(id: number): boolean {
    return this.hands.filter((h) => h.includes(id)).length >= 2;
  }

  /** Whose hand it would be. */
  private reach(): number | null {
    const { host } = this.l, mine = this.taken;
    if (mine.length >= 2) return null;
    let best: number | null = null, near = HAND_REACH;
    // The post is what everybody means, if they stand next to it
    if (!mine.includes(POST_ID) && !this.full(POST_ID) && this.dist < near) {
      best = POST_ID;
      near = this.dist - 0.5;
    }
    for (const e of host.entities().values()) {
      const d = this.far(e.x, e.y);
      if (d >= near || mine.includes(e.id) || e.vehicle !== 0 || Math.hypot(e.x - SWEEP_POST.x, e.y - SWEEP_POST.y) > RING || (!e.isNpc && this.full(e.id))) continue;
      near = d;
      best = e.id;
    }
    return best;
  }

  private get able(): boolean {
    const { host } = this.l;
    return host.free() && host.onFoot();
  }

  label(): string | null {
    const { host } = this.l, now = performance.now();
    if (this.round) return null;
    if (this.call) {
      if (this.dist > RING || !(this.able || this.taken.length)) return null;
      const to = this.reach();
      if (to === POST_ID) return "Hold the post";
      if (to !== null) return `Take ${this.name(to)}'s hand`;
      return this.taken.length ? "Let go" : "Reach out";
    }
    return this.dist < HAND_REACH && this.able && now > this.restUntil && collects(host.clockSec(now)) ? "Blow the whistle" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 320) return true;
    this.pressAt = now;
    if (!this.call) this.send(Sweep.Call);
    else if (what === "Let go") this.send(Sweep.Let, this.taken.at(-1));
    else if (what === "Reach out") this.reachUntil = now + REACH_MS;
    else this.send(Sweep.Hold, this.reach() ?? POST_ID);
    return true;
  }

  drop(): boolean {
    if (!this.call || !this.taken.length) return false;
    this.send(Sweep.Let, -1);
    return true;
  }

  slip(now: number): string | null {
    if (!this.call || this.dist > RING) return null;
    const left = Math.max(0, Math.ceil(CALL_SEC - (this.l.host.clockSec(now) - this.call.at))), mine = this.taken.map((id) => this.name(id));
    return mine.length ? `${left} · You have got ${mine.join(" and ")}` : `${left} · You have got nobody. Take a hand, or walk out of the ring`;
  }

  urgent(): boolean {
    return this.call !== null && this.label() !== null;
  }

  private get gone(): boolean {
    return this.round?.mine === "lost" && !this.flung;
  }

  private get frozen(): boolean {
    return this.stopped && this.round !== null && this.round.mine !== "away";
  }

  occupied(): boolean {
    return this.frozen || this.gone || (this.call !== null && this.dist < RING);
  }

  holds(): boolean {
    return this.frozen || this.gone;
  }

  afloat(): boolean {
    return this.gone;
  }

  pulls(): boolean {
    return this.call !== null && this.taken.length > 0 && this.able;
  }

  /** Drawn by us for as long as nobody can move, and whoever is hers until she is done with them. */
  inside(id: number): boolean {
    const r = this.round, who = id === 0 ? this.mine : id;
    if (!r) return false;
    const i = r.lost.findIndex((o) => o.id === who);
    if (i >= 0) return id === 0 ? this.gone : this.sec(performance.now()) < r.t.up + i * UP_SEC + 0.2;
    return this.stopped && r.kept.has(who) && r.poses.has(who);
  }

  hides(id: number): boolean {
    return this.round?.lost.some((o) => o.id === id) === true && this.inside(id);
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    if (id !== 0 || !this.gone) return null;
    const r = this.round!, t = this.sec(performance.now()), i = r.lost.findIndex((o) => o.id === this.mine);
    if (t < r.t.sweep + i * EACH_SEC) return null;
    const b = this.barrow(t);
    return { x: b.x + (b.way * TRAY.x) / 32, y: b.y, z: 44 + Math.floor((r.lost.length - 1) / 3) * 6 };
  }

  gaze(): { x: number; y: number } | null {
    const { me } = this.l.host;
    // All of the chain, and not only our end of it
    return this.adrift(0) ?? (this.frozen ? { x: mix(me.x, SWEEP_POST.x, 0.7), y: mix(me.y, SWEEP_POST.y + 0.8, 0.7) } : null);
  }

  // ── Where the barrow is ──

  private barrow(t: number): { x: number; y: number; way: number; run: boolean } {
    const r = this.round;
    if (!r || t < (r.lost.length ? r.t.sweep : r.t.off)) return { ...BARROW, way: 1, run: false };
    if (t < r.t.off) {
      const i = Math.min(r.lost.length, Math.floor((t - r.t.sweep) / EACH_SEC)), u = i >= r.lost.length ? Math.min(1, (t - r.t.sweep - i * EACH_SEC) / 0.8) : (t - r.t.sweep) / EACH_SEC - i;
      const stop = (k: number) => (k < 0 || k >= r.lost.length ? BARROW : (r.poses.get(r.lost[k]!.id) ?? BARROW)), a = stop(i - 1), b = stop(i);
      return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), way: b.x < a.x ? -1 : 1, run: u < 1 };
    }
    const u = Math.min(1, (t - r.t.off) / (r.t.tip - r.t.off));
    return { ...barrowAt(u * u * (1.6 - 0.6 * u)), way: -1, run: u < 1 };
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, dt = Math.min(0.1, (now - this.tickAt) / 1000), clock = host.clockSec(now);
    this.tickAt = now;
    if (this.call) this.gather(now, dt, clock, outdoors);
    if (this.round) this.play(now, outdoors);
  }

  private gather(now: number, dt: number, clock: number, outdoors: boolean): void {
    const { host } = this.l, left = CALL_SEC - (clock - this.call!.at);
    if (left < -3) return this.forget();
    if (!outdoors || this.dist > SEEN) return;
    if (now > this.line.next) this.say(left < 4 ? HURRY : CALLS, now, 2600);
    // The last five, out loud
    if (left < 5 && Math.ceil(left) !== this.counted) {
      this.counted = Math.ceil(left);
      tone(five(5 - this.counted, 520), five(5 - this.counted, 520), 0.09, 0.12, "square");
    }
    if (now > this.chatAt) {
      this.chatAt = now + 1900;
      this.l.react(SWEEP_POST.x, SWEEP_POST.y, RING, 1, LOCALS, now);
    }
    // They are being moved, and ought to look as if they walked
    for (const e of host.entities().values()) {
      if (!e.isNpc || Math.hypot(e.x - SWEEP_POST.x, e.y - SWEEP_POST.y) > RING + 1) continue;
      const w = this.was.get(e.id);
      if (!w) {
        this.was.set(e.id, { x: e.x, y: e.y, still: 0 });
        continue;
      }
      const dx = e.x - w.x, dy = e.y - w.y, quick = Math.hypot(dx, dy) > 0.5 * dt;
      w.still = quick ? 0 : w.still + dt;
      e.moving = w.still < 0.14;
      if (quick) e.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down;
      w.x = e.x;
      w.y = e.y;
    }
    const to = now < this.reachUntil ? this.reach() : null;
    if (to !== null) {
      this.reachUntil = 0;
      this.send(Sweep.Hold, to);
    }
    if (!this.pulls()) return;
    for (const id of this.taken) {
      const p = id === POST_ID ? SWEEP_POST : host.entities().get(id);
      if (!p) continue;
      const dx = p.x - host.me.x, dy = p.y - host.me.y, d = Math.hypot(dx, dy), pull = Math.min(46, (d - ARM - 0.15) * 34) * dt;
      if (pull > 0) host.tug((dx / d) * pull, (dy / d) * pull, false);
    }
  }

  private play(now: number, outdoors: boolean): void {
    const { host } = this.l, r = this.round!, { t } = r, sec = this.sec(now), near = this.dist < SEEN && outdoors;
    if (this.stopped && (sec >= t.swept || !near || sec < -1)) this.release(now);
    // Not a word out of anybody who lives here
    if (this.stopped) for (const id of r.poses.keys()) {
      const e = host.entities().get(id);
      if (e?.isNpc) e.chatUntil = 0;
    }
    if (sec < t.dark && this.stopped) {
      const d = Math.floor((sec - t.flame) / HOP_SEC);
      if (d > this.beat && d >= 0) {
        this.beat = d;
        if ([...r.kept.values()].includes(d)) tone(five(d, 587), five(d, 587), 0.5, 0.16, "sine");
      }
    }
    const i = Math.min(r.lost.length - 1, Math.floor((sec - t.sweep) / EACH_SEC));
    if (i > this.thrown && sec >= t.sweep) {
      this.thrown = i;
      if (near && sec < t.off) {
        tone(240, 760, 0.16, 0.16);
        playSfx("land", 0.8);
      }
    }
    if (this.phase === 0 && sec > t.off) {
      this.phase = 1;
      if (sec < t.off + 2) this.say(r.lost.length ? LOADED : EMPTY, now, 2200);
    }
    if (!r.lost.length) {
      if (sec > t.end) this.finish(now);
      return;
    }
    const by = this.gone || (outdoors && this.far(VENT.x, VENT.y) < 20);
    if (this.phase === 1 && sec > t.tip) {
      this.phase = 2;
      this.say(TIPPED, now, 2600);
      if (by) {
        playSfx("mecha");
        tone(700, 120, 0.7, 0.14, "sine", 0.2);
      }
    }
    if (this.phase === 2 && sec > t.up) {
      this.phase = 3;
      if (by) {
        host.shake(6, 900);
        playSfx("splash");
        playSfx("catapult");
      }
    }
    const k = r.lost.findIndex((o) => o.id === this.mine);
    if (this.gone && sec >= t.up + k * UP_SEC) this.fling(r.lost[k]!, now);
    if (sec > t.end) this.finish(now);
  }

  private fling(o: { x: number; y: number }, now: number): void {
    const { host } = this.l;
    this.flung = true;
    host.elsewhere(VENT.x, VENT.y);
    host.transport.throwPlayer(Flight.Geyser, VENT.x, VENT.y, o.x, o.y, host.grid, now, [], "Okuu sends you back.");
  }

  /** Time goes on, and one finds out. */
  private release(now: number): void {
    const { host } = this.l, r = this.round!, mine = this.taken;
    this.stop(false);
    if (r.mine === "kept") {
      const n = r.kept.get(this.mine)!;
      if (r.lost.length && this.blame) {
        host.note("dropped");
        host.toast(`You had let go. ${this.blame === 1 ? "Somebody was" : `${this.blame} people were`} behind that hand.`, 5200);
      } else host.toast(n === 1 ? "You had the post. She tips her ear to you." : `It got to you, ${n} hands from the post.`, 4200);
    } else if (r.mine === "lost") {
      host.note("swept");
      if (this.blame) host.note("dropped");
      host.toast(mine.length ? this.had(mine) : "Nobody had hold of you. You are hers.", 5200);
    } else if (r.mine === "late") host.toast("You had only just come. She lets it pass.", 3600);
    this.blame = 0;
    if (r.mine !== "away") this.l.react(SWEEP_POST.x, SWEEP_POST.y, RING, 1, PROUD, now);
  }

  private had(mine: readonly number[]): string {
    const names = mine.map((id) => this.name(id)).join(" and "), more = this.hands.some((h) => h.some((id) => mine.includes(id)) && !h.includes(this.mine));
    if (mine.length > 1) return `You had ${names}. It never got as far as you.`;
    return more ? `You had ${names}, and ${names} had somebody. It never got as far as you.` : `You had ${names}. ${names} had you. That was all.`;
  }

  private finish(now: number): void {
    const { host } = this.l, r = this.round!;
    if (this.gone) this.fling(r.lost.find((o) => o.id === this.mine)!, now);
    for (const o of r.lost) window.setTimeout(() => {
      const e = host.entities().get(o.id);
      if (!e?.isNpc || hash(o.id, Math.floor(r.at)) > 0.6) return;
      e.chatText = pick(DOWN);
      e.chatUntil = performance.now() + 3400;
    }, 2200);
    this.restUntil = now + 21_000;
    this.end();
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

  private post(): SpriteRef {
    return this.pic("post", 30, 54, (box) => {
      box(9, 2, 12, 52, "#1d130d");
      box(10, 3, 10, 50, "#7c5534");
      box(11, 3, 3, 50, "#9a6d45");
      box(18, 3, 2, 50, "#5c3d24");
      for (const [x, y, h] of [[13, 8, 6], [16, 34, 9], [12, 43, 6]] as const) box(x, y, 1, h, "#5c3d24");
      box(8, 1, 14, 3, "#1d130d");
      box(9, 1, 12, 2, "#a87a50");
      // The rope, and what hangs from it
      box(5, 17, 20, 7, "#1d130d");
      for (let x = 6; x < 24; x++) for (let y = 18; y < 23; y++) box(x, y, 1, 1, (x + y) % 5 < 2 ? "#b9974e" : "#ecd58e");
      for (const x of [6, 13, 20]) {
        box(x - 1, 23, 5, 11, "#1d130d");
        box(x, 23, 3, 3, "#ffffff");
        box(x - 1, 26, 3, 3, "#eef2fa");
        box(x + 1, 29, 3, 4, "#ffffff");
      }
      // The whistle
      box(24, 21, 1, 9, "#d8503f");
      box(21, 29, 8, 6, "#1d130d");
      box(22, 30, 6, 4, "#f2c94c");
      box(23, 31, 2, 2, "#1d130d");
      box(27, 30, 1, 1, "#fff6cf");
    });
  }

  private wisp(): SpriteRef {
    return this.pic("wisp", 11, 15, (box) => {
      for (const [y, x, w] of [[0, 6, 1], [1, 5, 2], [2, 4, 3], [3, 4, 4], [4, 3, 5], [5, 2, 7], [6, 1, 9], [7, 1, 9], [8, 0, 11], [9, 0, 11], [10, 0, 11], [11, 1, 9], [12, 2, 7], [13, 3, 5]] as const) box(x, y, w, 1, "#2f6df0");
      for (const [y, x, w] of [[4, 5, 1], [5, 4, 3], [6, 3, 5], [7, 3, 5], [8, 2, 7], [9, 2, 7], [10, 2, 7], [11, 3, 5]] as const) box(x, y, w, 1, "#7fc0ff");
      box(4, 8, 3, 3, "#f0fbff");
    });
  }

  private halo(): SpriteRef {
    return this.pic("halo", 40, 44, (box) => {
      for (let y = 0; y < 44; y++) for (let x = 0; x < 40; x++) {
        const d = Math.hypot((x - 19.5) / 19, (y - 21.5) / 21);
        if (d < 0.78 || (d < 1 && (x + y) % 2 === 0)) box(x, y, 1, 1, d < 0.7 ? "#a9dcff" : "#5fa5ff");
      }
    });
  }

  private hand(): SpriteRef {
    return this.pic("hand", 10, 9, (box) => {
      box(1, 0, 8, 9, "#1d130d");
      box(0, 2, 10, 5, "#1d130d");
      box(1, 2, 4, 5, "#f7d3ae");
      box(5, 2, 4, 5, "#ffe3c4");
      box(2, 1, 6, 1, "#ffe3c4");
      box(2, 7, 6, 1, "#d9a27c");
      box(4, 3, 1, 3, "#b67a58");
    });
  }

  /** An arm in whatever they have on. */
  private sleeve(look: string): SpriteRef {
    let ref = this.sleeves.get(look);
    if (ref) return ref;
    const cell = slice(this.l, look, Dir.Down, 1, 17, 23);
    if (!cell && look.startsWith("characters/")) return this.sleeve("");
    let c: [number, number, number] = [150, 150, 165];
    if (cell) {
      const k = document.createElement("canvas");
      k.width = 32;
      k.height = 6;
      const g = k.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(cell.img, cell.sx, cell.sy, cell.w, cell.h, 0, 0, 32, 6);
      const seen = new Map<number, number>(), px = g.getImageData(0, 0, 32, 6).data;
      let most = 0;
      for (let i = 0; i < px.length; i += 4) {
        const [r, gr, b] = [px[i]!, px[i + 1]!, px[i + 2]!], hi = Math.max(r, gr, b), lo = Math.min(r, gr, b);
        // Neither outline nor skin
        if (px[i + 3]! < 200 || hi < 60 || (r > 200 && gr > 150 && gr < 225 && b > 110 && r - b > 40)) continue;
        const key = (r >> 4) * 256 + (gr >> 4) * 16 + (b >> 4), n = (seen.get(key) ?? 0) + 1 + (hi - lo) / 160;
        seen.set(key, n);
        if (n > most) {
          most = n;
          c = [r, gr, b];
        }
      }
    }
    const tint = (k: number) => `rgb(${c.map((v) => Math.min(255, Math.round(v * k))).join(",")})`;
    ref = this.l.art(8, 16, (box) => {
      box(0, 0, 8, 16, "#1d130d");
      box(1, 0, 6, 16, tint(1));
      box(1, 0, 2, 16, tint(1.25));
      box(6, 0, 1, 16, tint(0.72));
    });
    this.sleeves.set(look, ref);
    return ref;
  }

  /** The barrow by itself, going either way: the tray, or the handles that go over her hands. */
  private cart(way: number, front: boolean): SpriteRef | null {
    const key = `cart${way}${front}`, had = this.pics.get(key);
    if (had) return had;
    const sheet = this.l.sprite("rides/barrow.png");
    if (!sheet) return null;
    const c = document.createElement("canvas");
    c.width = RIDE_W;
    c.height = RIDE_H;
    const g = c.getContext("2d")!;
    if (way < 0) {
      g.translate(RIDE_W, 0);
      g.scale(-1, 1);
    }
    g.drawImage(sheet.img, sheet.sx + (front ? 2 : 0) * RIDE_W, sheet.sy, RIDE_W, RIDE_H, 0, 0, RIDE_W, RIDE_H);
    const ref: SpriteRef = { img: c, sx: 0, sy: 0, w: RIDE_W, h: RIDE_H };
    this.pics.set(key, ref);
    return ref;
  }

  // ── Hands ──

  private stand(id: number): { x: number; y: number; z: number; look: string } | null {
    if (id === POST_ID) return { ...SWEEP_POST, z: 0, look: "" };
    const p = this.round?.poses.get(id);
    if (p) return { x: p.x, y: p.y, z: 0, look: p.look };
    const { host } = this.l, me = id === this.mine, at = this.l.where(me ? 0 : id);
    return at && { ...at, look: lookSprite(host.skins, me ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? 0)) };
  }

  /** Where two hands meet. One above the other, they are held out to the side. */
  private clasp(a: { x: number; y: number }, b: { x: number; y: number }, i: number): { x: number; y: number; z: number } {
    const dx = Math.abs(a.x - b.x), out = dx < 0.7 ? (0.7 - dx) * 0.95 * (i % 2 ? 1 : -1) : 0;
    return { x: (a.x + b.x) / 2 + out, y: (a.y + b.y) / 2, z: 12 };
  }

  private arm(look: string, from: { x: number; y: number }, to: { x: number; y: number; z: number }): void {
    // Never straight up over one's own face
    const off = to.x - from.x, side = Math.abs(off) < 0.42 ? Math.sign(off || 1) : Math.max(-1, Math.min(1, off * 2.4)), x = from.x + side * 0.24, z = 13;
    const dx = (to.x - x) * 32, up = (to.y - from.y) * 32 + to.z - z;
    this.l.board(this.sleeve(look), (x + to.x) / 2, (from.y + to.y) / 2, (z + to.z) / 2, 8, Math.max(6, Math.hypot(dx, up)), Math.atan2(dx, up));
  }

  private links(t: number): void {
    const r = this.round;
    if (r && t >= r.t.swept) return;
    this.hands.forEach(([a, b], i) => {
      // Taken away, and the hand with them
      if (r && [a, b].some((id) => {
        const k = r.lost.findIndex((o) => o.id === id);
        return k >= 0 && t > r.t.sweep + k * EACH_SEC;
      })) return;
      const p = this.stand(a), q = this.stand(b);
      if (!p || !q) return;
      const dx = a === POST_ID ? q.x - p.x : p.x - q.x;
      const m = a === POST_ID || b === POST_ID ? { x: SWEEP_POST.x + (Math.abs(dx) < 0.3 ? (i % 2 ? 0.2 : -0.2) : Math.max(-1, Math.min(1, dx * 2)) * 0.2), y: SWEEP_POST.y - 0.03, z: 24 } : this.clasp(p, q, i);
      if (a !== POST_ID) this.arm(p.look, p, m);
      if (b !== POST_ID) this.arm(q.look, q, m);
      this.l.board(this.hand(), m.x, m.y - 0.02, m.z, 10, 9);
    });
  }

  // ── Everybody ──

  collect(now: number): void {
    this.solids.length = 0;
    if (this.dist === Infinity) return;
    const close = this.dist < SEEN + 6, r = this.round, t = this.sec(now);
    if (close) this.add(this.post(), SWEEP_POST.x, SWEEP_POST.y, 26, 30, 54, { bare: false });
    if (!this.call && !r) return;
    // Nothing moves, not even the lights
    const breath = this.stopped && r ? r.now : now;
    if (close && (this.call || (r && t < r.t.swept))) for (let i = 0; i < WISPS; i++) {
      const a = (i / WISPS) * Math.PI * 2 + breath * 0.00004;
      this.add(this.wisp(), SWEEP_POST.x + Math.cos(a) * (RING + 0.3), SWEEP_POST.y + Math.sin(a) * (RING + 0.3), 9 + Math.sin(breath * 0.003 + i * 1.7) * 3, 11, 15);
    }
    if (close) this.links(t);
    if (r) {
      if (close && t < r.t.swept) this.crowd(r, t);
      else if (close && t < r.t.swept + 4) for (const id of r.kept.keys()) {
        const p = this.l.where(id === this.mine ? 0 : id), k = Math.min(1, r.t.swept + 4 - t);
        if (p) this.l.board(this.wisp(), p.x + 0.36, p.y, 34 + Math.sin(now * 0.005 + id) * 2, 8 * k, 11 * k);
      }
      this.vent(r, t, now);
    }
    this.her(t, now);
  }

  private crowd(r: Round, t: number): void {
    for (const [id, p] of r.poses) {
      const deep = r.kept.get(id), k = r.lost.findIndex((o) => o.id === id);
      // Somebody else draws those who are not on any list
      if (deep === undefined && k < 0) continue;
      const lit = deep !== undefined && t >= r.t.flame + deep * HOP_SEC;
      const into = k >= 0 ? (t - r.t.sweep - k * EACH_SEC) / FLY_SEC : -1;
      if (into >= 1) continue;
      if (into > 0) {
        const b = this.barrow(r.t.sweep + k * EACH_SEC + FLY_SEC);
        this.l.standing(p.look, mix(p.x, b.x + (b.way * TRAY.x) / 32, into), mix(p.y, b.y, into), 4 * 52 * into * (1 - into) + 20 * into, p.dir, 1, false, into * Math.PI * 4 * (k % 2 ? 1 : -1));
        continue;
      }
      if (this.stopped) {
        const ref = slice(this.l, p.look, p.dir, p.step);
        if (ref) this.add(ref, p.x, p.y, 16, 32, 32, { bare: false });
        else this.l.standing(p.look, p.x, p.y, 0, p.dir, 1, false);
      }
      if (!lit) continue;
      this.add(this.halo(), p.x, p.y + 0.05, 17, 40, 44, { alpha: 0.6 });
      this.l.board(this.wisp(), p.x, p.y, 43 + Math.sin(t * 7 + deep) * 1.5, 11, 15);
    }
    if (t < r.t.flame - 0.5 || t > r.t.dark) return;
    // On the post first, where everybody can see it
    const grow = Math.min(1, (t - r.t.flame + 0.5) / 0.4);
    this.l.board(this.wisp(), SWEEP_POST.x, SWEEP_POST.y, 56 + Math.sin(t * 9) * 1.5, 16 * grow, 22 * grow);
    const d = (t - r.t.flame) / HOP_SEC, held = reached(this.hands);
    if (d < 0) return;
    for (const [id, h] of held) {
      const from = h.from === POST_ID ? 0 : r.kept.get(h.from), to = this.stand(id), at = this.stand(h.from);
      if (from === undefined || !to || !at) continue;
      const u = d - from, hollow = !r.kept.has(id);
      if (u < 0 || u > (hollow ? 1.6 : 1) || (!hollow && r.kept.get(id) !== from + 1)) continue;
      const v = Math.min(1, u), size = u > 1 ? 1 - (u - 1) / 0.6 : 1;
      this.l.board(this.wisp(), mix(at.x, to.x, v), mix(at.y, to.y, v), 20 + Math.sin(v * Math.PI) * 14 + (hollow ? 0 : v * 20), 16 * size, 22 * size);
    }
  }

  private her(t: number, now: number): void {
    const r = this.round, b = this.barrow(t), y = b.y;
    if (this.far(b.x, b.y) > SEEN + 6) return;
    const moving = b.run, way = b.way, held = r && t < r.t.sweep;
    const tip = r && t > r.t.tip ? Math.min(1, (t - r.t.tip) / 0.35) : 0, hop = moving ? Math.abs(Math.sin(now * 0.03)) * 2 : 0;
    const bump = r && this.thrown >= 0 && t < r.t.off ? Math.max(0, 1 - ((t - r.t.sweep) % EACH_SEC) / 0.15) * 2 : 0;
    const step = held ? 1 : stride(now, moving);
    this.add(slice(this.l, ORIN, moving || tip ? (way < 0 ? Dir.Left : Dir.Right) : Dir.Down, step), b.x, y, 16 + hop * 0.5, 32, 32, { bare: false });
    const rot = tip * way * 0.75, lift = tip * 9;
    this.add(this.cart(way, false), b.x, y + 0.02, 14 + hop - bump + lift, RIDE_W, RIDE_H, { rot });
    this.add(this.cart(way, true), b.x, y - 0.02, 14 + hop * 0.5 + lift * 0.5, RIDE_W, RIDE_H, { rot: rot * 0.5 });
    if (r) this.heap(r, t, b, now, hop - bump, tip);
    const x = b.x;
    if (now < this.line.until && !held) this.l.words(this.line.text, x, y, 40);
    if (this.call) this.l.light(x + way * 0.9, y, 20);
  }

  /** The wrong way up, with what is on the end of it. */
  private leg(kind: number): SpriteRef {
    const [skin, sock, shoe] = LEGS[kind]!;
    return this.pic(`leg${kind}`, 6, 14, (box) => {
      box(0, 0, 6, 5, "#1d130d");
      box(1, 4, 5, 10, "#1d130d");
      box(1, 1, 4, 3, shoe);
      box(2, 4, 3, 5, sock);
      box(2, 9, 3, 5, skin);
    });
  }

  /** Whoever is in it, by their legs. */
  private heap(r: Round, t: number, b: { x: number; y: number; way: number }, now: number, up: number, tip: number): void {
    r.lost.forEach((o, k) => {
      if (t < r.t.sweep + k * EACH_SEC + FLY_SEC) return;
      const row = Math.floor(k / 3), across = (k % 3) - 1 + (row % 2) * 0.4, rot = Math.PI + Math.sin(now * 0.012 + k * 2.1) * 0.24 + across * 0.42;
      const x = b.x + (b.way * TRAY.x + across * 9) / 32, z = TRAY.z + 5 + row * 7 - Math.abs(across) * 2 + up;
      if (tip > 0) {
        // Out they go
        const u = Math.min(1, (t - r.t.tip - 0.15 - k * 0.03) / 0.45);
        if (u >= 1) return;
        const v = Math.max(0, u);
        this.l.standing(o.look, mix(x, VENT.x, v), VENT.y - 0.05, z + 60 * v * (1 - v) - 26 * v * v, Dir.Down, 1 - v * 0.5, false, Math.PI + v * 3);
        return;
      }
      this.add(slice(this.l, o.look, Dir.Down, Math.floor(now / 140 + k) & 1 ? 0 : 2, 19, 32, 8), x, b.y + 0.03 + row * 0.01, z, 16, 13, { rot });
      for (const s of [-1, 1]) {
        const kick = across * 0.4 + s * 0.3 + Math.sin(now * 0.017 + k * 1.9 + s) * 0.35;
        this.add(this.leg(k % LEGS.length), x + (s * 3 + across * 2 + Math.sin(kick) * 7) / 32, b.y + 0.024 + row * 0.01, z + 5 + Math.cos(kick) * 7, 6, 14, { rot: kick });
      }
    });
  }

  /** What Okuu does with what she is sent. */
  private vent(r: Round, t: number, now: number): void {
    const s = t - r.t.up + 0.25, last = r.lost.length * UP_SEC + 0.7;
    if (!r.lost.length || s < 0 || s > last || this.far(VENT.x, VENT.y) > 34) return;
    const jet = this.pic("jet", 20, 32, (box) => {
      box(0, 0, 20, 32, "#8fd0ee");
      box(2, 0, 16, 32, "#c5ecfb");
      box(6, 0, 8, 32, "#ffffff");
      for (const [x, y, h] of [[1, 3, 9], [4, 18, 10], [16, 8, 12], [18, 24, 6]] as const) box(x, y, 1, h, "#ffffff");
    });
    const drop = this.pic("drop", 12, 11, (box) => {
      box(2, 0, 8, 11, "#c5ecfb");
      box(0, 2, 12, 7, "#c5ecfb");
      box(3, 1, 5, 5, "#ffffff");
    });
    const top = 170 * Math.min(1, s * 4) * Math.min(1, (last - s) * 2.5) + Math.sin(now * 0.02) * 6;
    for (let z = 0; z < top; z += 30) this.l.board(jet, VENT.x, VENT.y, Math.min(top, z + 16), 22 + Math.sin(now * 0.024 + z) * 3, 32);
    for (let i = 0; i < 10; i++) {
      const u = (now * 0.0016 + i / 10) % 1, a = i * 2.4;
      this.l.board(drop, VENT.x + Math.cos(a) * (0.2 + u * 1.1), VENT.y, Math.max(4, top - u * u * top * 0.8 + 6), 15 - u * 7, 13 - u * 6, 0, 0.95 - u * 0.5);
    }
  }
}
