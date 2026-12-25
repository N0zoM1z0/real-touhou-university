/** The noodle everybody is eating, and who comes along on the other end of it (`shared/noodle.ts`). */
import { campusMinute } from "../shared/campus_clock";
import { hash } from "../shared/field";
import { DAZED_MS, DIP_MS, follow, lengthOf, LONGEST, Noodle, POT, POT_REACH, TASTE_MS } from "../shared/noodle";
import { NOODLE_FROM } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { Season, seasonNow } from "../shared/season";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import { slurp, twang } from "./slurps";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const YUYUKO = "characters/yuyuko.png";
const MYSTIA = "characters/mystia.png";
const SEEN = 26;
const LOST_MS = 7000;
/** Tiles a second: what one slurp is worth, how fast it goes at most, and how soon it is over. */
const FULL_MS = 1500;
const GULP = 2.7, FASTEST = 7.4, FADES = 4.4;
const MOUTH = 11;
const ONION_MS = 9000;
const LIMP_MS = 1700;

const CALLS = ["Year-end noodle! ONE bowl! ONE noodle!", "It has to be finished before midnight!", "Everybody gets an end. There are only two.", "Long noodle, long life. This one goes on for ever.", "Please do not cut it. It is bad luck. Please."];
const HUNGRY = ["Oh! Is there somebody on this?", "It is coming to me by itself.", "I can taste somebody walking."];
const VERDICT = ["Needs spring onion.", "A little chewy.", "Needs spring onion. More of it."];
const BUMPED = ["That was my forehead.", "You are not a noodle.", "Same again?", "I had it first.", "Your head is VERY hard."];
const BITTEN = ["Somebody bit my noodle.", "It has an end NOW.", "Oh. That was all?"];
const LATE = ["That was LAST year's noodle.", "Too late. It is next year.", "Nobody finished it. Again."];

interface P {
  x: number;
  y: number;
}

interface Strand {
  a: number;
  /** 0: in the pot. */
  b: number;
  pts: P[];
  heard: number;
  /** From lying about to pulled tight, 0 to 1. */
  taut: number;
}

interface Half {
  pts: P[];
  at: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const clamp = (v: number): number => Math.max(0, Math.min(1, v));

export class NoodleView implements Outing {
  readonly solids: Solid[] = [];
  private readonly strands = new Map<number, Strand>();
  private readonly eats = new Map<number, number>();
  private readonly gulpAt = new Map<number, number>();
  private halves: Half[] = [];
  private bumps: Array<{ x: number; y: number; ids: [number, number]; at: number }> = [];
  private meal: { her: number; them: number; look: string; x: number; y: number; to: P; at: number; line: string; spat: boolean; said: boolean } | null = null;
  private dip: { id: number; look: string; at: number } | null = null;
  private readonly onions = new Map<number, number>();
  private readonly pics = new Map<string, SpriteRef>();
  private speed = 0;
  private sentAt = 0;
  private stuckAt = 0;
  private tickAt = 0;
  private askedAt = 0;
  private callAt = 0;
  private told = false;
  private readonly was = { x: 0, y: 0, vx: 0, vy: 0 };
  private endAt = 0;
  /** Whoever slurps with all their might does not stop at once, and it is the same key. */
  private fullUntil = 0;
  private meals = 0;

  constructor(private readonly l: OutingLender) {}

  unit(now: number): Unit | null {
    if (!this.served(now)) return null;
    const all = [...this.strands.values()].reduce((n, s) => n + this.length(s), 0);
    return { name: "toshikoshi-soba", text: `one noodle, ${Math.round(all)} m of it out, ${this.strands.size * 2} ends` };
  }

  ails(id: number): readonly string[] {
    const who = id || this.me, s = [...this.strands.values()].find((q) => q.a === who || q.b === who), out: string[] = [];
    if (s) out.push(`has one end of a noodle, ${Math.round(this.length(s))} m from the other`);
    if (this.onions.has(who)) out.push("tastes of spring onion");
    return out;
  }

  private get me(): number {
    return this.l.host.myId();
  }

  private get mine(): Strand | undefined {
    for (const s of this.strands.values()) if (s.a === this.me || s.b === this.me) return s;
    return undefined;
  }

  private served(now: number): boolean {
    return seasonNow() === Season.NewYear && campusMinute(this.l.host.clockSec(now)) >= NOODLE_FROM;
  }

  private at(id: number): { x: number; y: number; z: number } | null {
    return this.l.where(id === this.me ? 0 : id);
  }

  private far(p: P): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(p.x - host.me.x, p.y - host.me.y) : Infinity;
  }

  private loud(p: P): number {
    return clamp(1 - this.far(p) / 15);
  }

  private length(s: Strand): number {
    const a = this.at(s.a) ?? s.pts[0] ?? POT, b = (s.b && this.at(s.b)) || (s.b ? s.pts[s.pts.length - 1] : POT) || POT;
    return lengthOf(s.pts, a, b);
  }

  private entity(sheet: string) {
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && lookSprite(host.skins, e.skinIdx) === sheet) return e;
    return null;
  }

  private speak(id: number, lines: readonly string[], now: number, ms = 2600): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = pick(lines);
    e.chatUntil = now + ms;
  }

  private send(a: Noodle): void {
    const { host } = this.l;
    host.send({ k: "noodle", x: host.me.x, y: host.me.y, a });
  }

  private lookOf(id: number, skin?: number): string {
    const { host } = this.l;
    return lookSprite(host.skins, id === this.me ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? skin ?? 0));
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, to = ev.to ?? 0;
    switch (ev.a) {
      case Noodle.Lies: {
        const pts: P[] = [], list = ev.list ?? [], was = this.strands.get(ev.tx!), had = this.mine;
        for (let i = 0; i + 1 < list.length; i += 2) pts.push({ x: list[i]!, y: list[i + 1]! });
        this.strands.set(ev.tx!, { a: ev.id, b: to, pts, heard: now, taut: was?.taut ?? 0 });
        if (!had && this.mine) this.taken();
        break;
      }
      case Noodle.Slurp:
        if (!this.eats.has(ev.id) && this.lookOf(ev.id) === YUYUKO) this.speak(ev.id, HUNGRY, now, 3000);
        this.eats.set(ev.id, now + to);
        break;
      case Noodle.Gone:
        this.strands.delete(ev.tx!);
        if (!this.mine) this.speed = 0;
        break;
      case Noodle.Bite:
        this.snap(ev, now);
        break;
      case Noodle.Bonk:
        this.stop(ev.id, to);
        if ([ev.id, to].includes(this.me)) this.fullUntil += DAZED_MS;
        this.bumps.push({ x: ev.x, y: ev.y, ids: [ev.id, to], at: now });
        if (this.far(ev) < SEEN) {
          playSfx("headbutt", this.loud(ev));
          tone(1150, 1500, 0.35, 0.1 * this.loud(ev), "sine", 0.09);
          tone(1450, 1050, 0.5, 0.07 * this.loud(ev), "sine", 0.22);
        }
        if ([ev.id, to].includes(this.me)) {
          host.settle();
          host.shake(8, 300);
          host.note("bonked");
        }
        break;
      case Noodle.Taste:
        this.stop(ev.id, to);
        if (to === this.me) this.fullUntil += TASTE_MS;
        this.meal = { her: ev.id, them: to, look: this.lookOf(to), x: ev.x, y: ev.y, to: { x: ev.tx!, y: ev.ty! }, at: now, line: this.meals++ ? pick(VERDICT) : VERDICT[0]!, spat: false, said: false };
        playSfx("boing", this.loud(ev));
        if (to === this.me) {
          host.settle();
          host.shake(6, 260);
          host.note("tasted");
        }
        break;
      case Noodle.Pot:
        this.stop(ev.id);
        this.dip = { id: ev.id, look: this.lookOf(ev.id, ev.skin), at: now };
        playSfx("splash", this.loud(POT));
        if (ev.id === this.me) {
          host.settle();
          this.fullUntil += DIP_MS;
        }
        break;
    }
  }

  private stop(...ids: number[]): void {
    for (const id of ids) this.eats.delete(id);
    if (!ids.includes(this.me)) return;
    this.speed = 0;
    this.fullUntil = performance.now() + FULL_MS;
  }

  private taken(): void {
    const { host } = this.l;
    playSfx("catch", 0.6);
    this.speed = 0;
    if (!this.told) host.toast(matchMedia("(pointer: coarse)").matches ? "You have one end. Walk off with it. Tap to slurp, hold the button to bite it through." : "You have one end. Walk off with it. X slurps, Shift+X bites it through.", 5200);
    this.told = true;
  }

  /** In two, and both halves go home. */
  private snap(ev: ToyEvent, now: number): void {
    const { host } = this.l, to = ev.to ?? 0, list = ev.list ?? [], by = ev.tx ?? 0;
    const s = [...this.strands.values()].find((q) => q.a === ev.id && q.b === to), mine = [ev.id, to].indexOf(this.me);
    this.stop(ev.id, to);
    if (s) {
      const mid = by === s.a ? 2 : by === s.b ? s.pts.length - 2 : s.pts.length >> 1;
      this.halves.push({ pts: s.pts.slice(0, Math.max(1, mid)).reverse(), at: now }, { pts: s.pts.slice(Math.max(1, mid)), at: now });
      const p = s.pts[mid] ?? ev;
      if (this.far(p) < SEEN) {
        if (by) playSfx("crunch", this.loud(p));
        twang(this.loud(p));
      }
    }
    for (const id of [ev.id, to]) this.speak(id, by ? BITTEN : LATE, now + 900, 3000);
    if (mine < 0 || !host.free()) return;
    host.settle();
    host.shake(6, 240);
    host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, list[mine * 2]!, list[mine * 2 + 1]!, host.grid, now, [], by === this.me ? "Bitten through." : by ? "Somebody let go. With their teeth." : "That was last year's.");
  }

  forget(): void {
    this.strands.clear();
    this.eats.clear();
    this.speed = 0;
    this.fullUntil = 0;
  }

  // ── Us ──

  label(): string | null {
    const { host } = this.l, now = performance.now();
    if (this.holds()) return null;
    if (now < this.fullUntil) return "Full";
    if (!host.free()) return null;
    if (this.mine) return "Slurp";
    return host.onFoot() && this.served(now) && this.far(POT) < POT_REACH ? "Take an end" : null;
  }

  use(now: number): boolean {
    if (!this.label()) return false;
    if (now < this.fullUntil) {
      this.fullUntil = Math.max(this.fullUntil, now + 450);
      return true;
    }
    if (!this.mine) {
      if (now - this.askedAt > 500) this.send(Noodle.Take);
      this.askedAt = now;
      return true;
    }
    this.gulp(now);
    return true;
  }

  private gulp(now: number): void {
    this.speed = Math.min(FASTEST, this.speed + GULP);
    this.gulpAt.set(this.me, now);
    slurp(1, this.speed / FASTEST);
    if (now - this.sentAt < 260) return;
    this.sentAt = now;
    this.eats.set(this.me, now + 900);
    this.send(Noodle.Slurp);
  }

  drop(): boolean {
    if (!this.mine) return false;
    this.send(Noodle.Bite);
    return true;
  }

  occupied(): boolean {
    return this.mine !== undefined || this.holds();
  }

  urgent(): boolean {
    return this.mine !== undefined || performance.now() < this.fullUntil;
  }

  pulls(): boolean {
    return this.mine !== undefined && this.speed > 0.2;
  }

  holds(): boolean {
    const now = performance.now();
    return this.bumps.some((b) => b.ids.includes(this.me) && now - b.at < DAZED_MS) || (this.meal?.them === this.me && !this.meal.spat) || (this.dip?.id === this.me && now - this.dip.at < DIP_MS);
  }

  inside(id: number): boolean {
    const who = id || this.me, now = performance.now();
    return this.bumps.some((b) => b.ids.includes(who) && now - b.at <= DAZED_MS && this.far(b) < SEEN) || (this.meal !== null && (this.meal.them === who || this.meal.her === who) && !(this.meal.spat && who !== this.meal.her) && this.far(this.meal) < SEEN) || (this.dip?.id === who && now - this.dip.at < DIP_MS);
  }

  slip(): string | null {
    const s = this.mine;
    if (!s) return null;
    const { host } = this.l, id = s.a === this.me ? s.b : s.a, n = Math.round(this.length(s)), e = host.entities().get(id);
    const who = id === 0 ? "The pot" : (host.nameOf(id) ?? host.skins[e?.skinIdx ?? -1]?.name ?? "Somebody");
    return `${who}: ${n} ${n === 1 ? "step" : "steps"} of noodle away`;
  }

  z(id: number, now: number): number {
    const who = id || this.me, g = this.gulpAt.get(who) ?? -Infinity;
    return now - g < 240 ? Math.sin(((now - g) / 240) * Math.PI) * 4 : 0;
  }

  // ── All the time ──

  private reel(s: Strand, dt: number, now: number): void {
    const { host } = this.l, { me } = host, w = this.was, front = s.a === this.me;
    if (dt > 0) {
      w.vx += ((me.x - w.x) / dt - w.vx) * Math.min(1, dt * 14);
      w.vy += ((me.y - w.y) / dt - w.vy) * Math.min(1, dt * 14);
    }
    w.x = me.x;
    w.y = me.y;
    // That was all of it, and it knows only one way
    if (this.length(s) > LONGEST && this.speed < 1.5) {
      this.speed = 3;
      this.eats.set(this.me, now + 700);
      this.send(Noodle.Slurp);
      if (now - this.endAt > 9000) host.toast("That was all of it.", 2200);
      this.endAt = now;
    }
    this.speed = Math.max(0, this.speed - FADES * dt);
    if (this.speed <= 0.2 || !host.free()) {
      this.stuckAt = 0;
      return;
    }
    this.eats.set(this.me, Math.max(this.eats.get(this.me) ?? 0, now + 250));
    if (now - this.sentAt > 600) {
      this.sentAt = now;
      this.send(Noodle.Slurp);
    }
    const q = (front ? s.pts[0] : s.pts[s.pts.length - 1]) ?? this.at(front ? s.b : s.a) ?? POT, d = Math.hypot(q.x - me.x, q.y - me.y);
    if (d < 0.05) return;
    const k = Math.min(1, dt * 14);
    host.tug((((q.x - me.x) / d) * this.speed - w.vx) * k, (((q.y - me.y) / d) * this.speed - w.vy) * k, true);
    // Something has been put down on it since
    this.stuckAt = Math.hypot(w.vx, w.vy) > 0.4 ? 0 : this.stuckAt || now;
    if (this.stuckAt && now - this.stuckAt > 1300) {
      this.stuckAt = 0;
      const p = s.pts[front ? Math.min(3, s.pts.length - 1) : Math.max(0, s.pts.length - 4)];
      if (p) host.elsewhere(Math.round(p.x), Math.round(p.y));
    }
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.tickAt) / 1000);
    this.tickAt = now;
    for (const [n, s] of this.strands) {
      if (now - s.heard > LOST_MS) {
        this.strands.delete(n);
        continue;
      }
      let tight = false;
      for (const id of [s.a, s.b]) {
        const p = id ? this.at(id) : null, eats = (this.eats.get(id) ?? 0) > now;
        tight ||= eats;
        if (p) follow(s.pts, p, eats, id === s.a);
        if (p && eats && id !== this.me && now - (this.gulpAt.get(id) ?? 0) > 430) {
          this.gulpAt.set(id, now);
          slurp(0.8 * this.loud(p), this.lookOf(id) === YUYUKO ? 0.2 : 0.5);
        }
      }
      s.taut += ((tight ? 1 : 0) - s.taut) * Math.min(1, dt * (tight ? 9 : 3));
    }
    for (const [id, until] of this.eats) if (now > until + 400) this.eats.delete(id);
    for (const [id, until] of this.onions) if (now > until) this.onions.delete(id);
    const s = this.mine;
    if (s && outdoors) this.reel(s, dt, now);
    this.after(now);
    if (!outdoors || now < this.callAt || !this.served(now) || this.far(POT) > 11) return;
    this.callAt = now + 9000 + Math.random() * 6000;
    const m = this.entity(MYSTIA);
    if (m && now > m.chatUntil && !s) this.speak(m.id, CALLS, now, 3600);
  }

  /** What comes of it. */
  private after(now: number): void {
    const { host } = this.l, m = this.meal;
    for (const b of this.bumps) if (now - b.at > DAZED_MS) b.ids.forEach((id, i) => {
      this.speak(id, BUMPED, now, 2600);
      const x = Math.round(b.x) + this.side(b, i), y = Math.round(b.y);
      if (id === this.me && host.free() && host.grid.isWalkable(x, y)) host.elsewhere(x, y);
    });
    this.bumps = this.bumps.filter((b) => now - b.at <= DAZED_MS);
    this.halves = this.halves.filter((h) => now - h.at < LIMP_MS);
    if (this.dip && now - this.dip.at >= DIP_MS) {
      if (this.dip.id === this.me) {
        this.l.hop(0, now);
        host.toast("Nobody was on the other end. It was the pot.", 3200);
      }
      this.dip = null;
    }
    if (!m) return;
    const t = now - m.at;
    // Not with her mouth full
    for (const id of [m.her, m.them]) {
      const e = host.entities().get(id);
      if (e) e.chatUntil = 0;
    }
    if (t > TASTE_MS * 0.5 && !m.said) {
      m.said = true;
      playSfx("talk", this.loud(m));
    }
    if (t > TASTE_MS && !m.spat) {
      m.spat = true;
      playSfx("boing", this.loud(m));
      this.onions.set(m.them, now + ONION_MS);
      if (m.them === this.me && host.free()) {
        host.shake(5, 200);
        host.transport.throwPlayer(Flight.Kick, m.x, m.y, m.to.x, m.to.y, host.grid, now, [], "Tasted. Needs spring onion.");
      }
    }
    if (t > TASTE_MS + 1500) this.meal = null;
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

  private bit(): SpriteRef {
    return this.pic("bit", 12, 5, (box) => {
      box(0, 0, 12, 5, "#96714a");
      box(0, 1, 12, 3, "#ffedc9");
      box(0, 3, 12, 1, "#e8c994");
    });
  }

  /** Nine people could sit in it, and sometimes one does. */
  private pot(): SpriteRef {
    return this.pic("pot", 62, 44, (box) => {
      const ink = "#17131c";
      box(4, 6, 54, 30, ink);
      box(1, 10, 60, 18, ink);
      box(9, 4, 44, 36, ink);
      box(5, 12, 52, 20, "#4c485a");
      box(9, 32, 44, 5, "#383443");
      box(5, 13, 8, 15, "#6f6a80");
      box(7, 14, 3, 11, "#a19cb4");
      // The rim, and what is in it
      box(4, 7, 54, 11, "#7d778e");
      box(8, 6, 46, 11, "#9a94ac");
      box(8, 8, 46, 8, "#5a3016");
      box(12, 7, 38, 10, "#5a3016");
      box(12, 8, 38, 8, "#8a5226");
      box(16, 9, 30, 6, "#a96a34");
      for (const [x, y, w] of [[14, 10, 12], [24, 13, 15], [31, 9, 14], [18, 12, 7], [36, 12, 11]] as const) {
        box(x, y, w, 2, "#dcc39b");
        box(x + 1, y, w - 3, 1, "#f4e6c8");
      }
      box(20, 9, 4, 3, "#5fa845");
      box(21, 10, 2, 1, "#d8f0b0");
      box(40, 14, 4, 2, "#5fa845");
      box(28, 11, 7, 4, "#f7f2ea");
      box(30, 12, 3, 2, "#ef7f9b");
      box(0, 14, 5, 8, ink);
      box(1, 16, 3, 4, "#7d798c");
      box(57, 14, 5, 8, ink);
      box(58, 16, 3, 4, "#7d798c");
      // On three bricks, over what is left of a crate
      for (const x of [9, 26, 44]) {
        box(x, 35, 10, 9, ink);
        box(x + 1, 37, 8, 6, "#9a4a34");
        box(x + 1, 37, 8, 1, "#c56a4c");
      }
    });
  }

  private flame(i: number): SpriteRef {
    return this.pic(`flame${i}`, 9, 9, (box) => {
      const o = i ? 1 : 0;
      box(1, 3, 7, 6, "#d8481c");
      box(2 + o, 1, 3, 4, "#d8481c");
      box(5 - o, 0, 2, 4, "#d8481c");
      box(2, 5, 5, 4, "#ffa62e");
      box(3 + o, 3, 2, 3, "#ffa62e");
      box(3, 7, 3, 2, "#fff0a0");
    });
  }

  /** SOBA, for those who cannot smell it. */
  private flag(): SpriteRef {
    return this.pic("flag", 17, 42, (box) => {
      box(1, 0, 2, 42, "#4a3324");
      box(1, 1, 15, 2, "#4a3324");
      box(3, 3, 13, 28, "#23304a");
      box(4, 3, 11, 27, "#f4ead2");
      const so = ["#######", "....##.", "..##...", "#######", "...#...", "..#....", "...###."], ba = ["#...#.#", "#.####.", "#...#..", "#...#..", "#.####.", "##..##.", ".##...#"];
      [so, ba].forEach((glyph, g) => glyph.forEach((row, y) => [...row].forEach((c, x) => c === "#" && box(6 + x, 6 + g * 12 + y, 1, 1, "#23304a"))));
    });
  }

  private steam(): SpriteRef {
    return this.pic("steam", 14, 11, (box) => {
      box(3, 0, 8, 11, "#f2efe9");
      box(0, 3, 14, 6, "#f2efe9");
      box(3, 2, 6, 4, "#ffffff");
    });
  }

  private star(): SpriteRef {
    return this.pic("star", 9, 9, (box) => {
      box(3, 0, 3, 9, "#7a4b00");
      box(0, 3, 9, 3, "#7a4b00");
      box(1, 1, 7, 7, "#7a4b00");
      box(4, 1, 1, 7, "#ffe45c");
      box(1, 4, 7, 1, "#ffe45c");
      box(2, 2, 5, 5, "#ffe45c");
      box(3, 3, 2, 2, "#fffbe0");
    });
  }

  private onion(): SpriteRef {
    return this.pic("onion", 6, 6, (box) => {
      box(1, 0, 4, 6, "#1f5a2a");
      box(0, 1, 6, 4, "#1f5a2a");
      box(1, 1, 4, 4, "#8ed35c");
      box(2, 2, 2, 2, "#f0ffd8");
    });
  }

  private splash(): SpriteRef {
    return this.pic("drop", 4, 4, (box) => {
      box(0, 0, 4, 4, "#6b3d18");
      box(1, 1, 2, 2, "#d99248");
    });
  }

  // ── The noodle ──

  /** From p to q, both with a height in pixels. */
  private piece(p: P & { z: number }, q: P & { z: number }, thick = 5): void {
    const flat = p.z < 1.5 && q.z < 1.5, dx = (q.x - p.x) * 32, up = (q.y - p.y) * 32 + (flat ? 0 : q.z - p.z), len = Math.hypot(dx, up);
    if (len < 0.5) return;
    this.add(this.bit(), (p.x + q.x) / 2, Math.min(p.y, q.y) + (flat ? Math.abs(q.y - p.y) / 2 : -0.04), flat ? 1 : (p.z + q.z) / 2 + (Math.abs(q.y - p.y) * 32) / 2, len + 1.6, thick, { rot: Math.atan2(-up, dx), flat });
  }

  /** Along here, as slack as it is, for as much of it as can be seen. */
  private along(pts: readonly P[], taut: number, now: number, fall = 0): Array<P & { z: number }> {
    const mid: P[] = [], eye = this.l.host.me, slack = (1 - taut) * 0.2;
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i]!, q = pts[i + 1]!;
      if (Math.abs(p.x - eye.x) > 13 || Math.abs(p.y - eye.y) > 13) continue;
      const o = pts[i - 1] ?? p, r = pts[i + 2] ?? q, n = Math.max(1, Math.round(Math.hypot(q.x - p.x, q.y - p.y) / 0.13));
      for (let k = 0; k < n; k++) {
        const u = k / n, a = (1 - u) ** 3 / 6, b = (3 * u ** 3 - 6 * u * u + 4) / 6, c = (-3 * u ** 3 + 3 * u * u + 3 * u + 1) / 6, d = u ** 3 / 6;
        mid.push({ x: o.x * a + p.x * b + q.x * c + r.x * d, y: o.y * a + p.y * b + q.y * c + r.y * d });
      }
    }
    // It curls where it lies, not as it goes: the ground does not move
    return mid.map((m, i) => {
      const shiver = taut * 0.03 * Math.sin(now * 0.07 + i * 0.5);
      return {
        x: m.x + slack * (Math.sin(m.x * 1.7 + m.y * 4.1) + 0.45 * Math.sin(m.y * 7.3 - m.x * 2)) + shiver,
        y: m.y + slack * (Math.sin(m.x * 4.3 - m.y * 1.9) + 0.45 * Math.sin(m.x * 7.1 + m.y * 2.2)) - shiver,
        z: fall,
      };
    });
  }

  private line(line: ReadonlyArray<P & { z: number }>): void {
    for (let i = 0; i + 1 < line.length; i++) if (Math.hypot(line[i + 1]!.x - line[i]!.x, line[i + 1]!.y - line[i]!.y) < 1.2) this.piece(line[i]!, line[i + 1]!);
  }

  /** Up off the ground and into somebody. */
  private toMouth(id: number, g: P & { z: number }, taut: number, now: number): void {
    const p = this.at(id);
    if (!p || Math.hypot(p.x - g.x, p.y - g.y) > 2.5) return;
    const bob = this.z(id === this.me ? 0 : id, now), dx = g.x - p.x, behind = g.y > p.y + 0.25, mouth = { x: p.x + Math.max(-0.12, Math.min(0.12, dx * 0.4)), y: p.y + (behind ? 0.06 : -0.08), z: MOUTH + p.z + bob };
    let last: P & { z: number } = g;
    for (let i = 1; i <= 5; i++) {
      const u = i / 5, rise = taut * u + (1 - taut) * u * u * u, next = { x: g.x + (mouth.x - g.x) * u, y: g.y + (mouth.y - g.y) * u, z: g.z + (mouth.z - g.z) * rise };
      this.piece(last, next);
      last = next;
    }
    const since = now - (this.gulpAt.get(id) ?? -Infinity);
    if (since < 420) for (const k of [-1, 1]) this.add(this.splash(), mouth.x + k * (0.1 + since / 1300), p.y - 0.1, mouth.z + Math.sin((since / 420) * Math.PI) * 9 - since / 60, 4, 4);
  }

  private overRim(g: P & { z: number }, taut: number): void {
    let last = g;
    for (let i = 1; i <= 7; i++) {
      const u = i / 7, next = { x: g.x + (POT.x + 0.35 - g.x) * u + Math.sin(u * Math.PI) * 0.16 * (1 - taut), y: Math.min(g.y, POT.y - 0.07), z: g.z + Math.sin(u * 1.75) * 34 };
      this.piece(last, next);
      last = next;
    }
  }

  /** The one who has hold of it is let go of a bit before their feet. */
  private strand(s: Strand, now: number): void {
    const a = this.at(s.a), b = s.b ? this.at(s.b) : null, pts = [...s.pts];
    const near = (p: P | null, q: P | undefined) => p !== null && q !== undefined && Math.hypot(p.x - q.x, p.y - q.y) < 0.45;
    if (near(a, pts[0])) pts.shift();
    if (near(b, pts[pts.length - 1])) pts.pop();
    if (pts.length === 0) {
      if (a && b) for (const id of [s.a, s.b]) this.toMouth(id, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: MOUTH }, 1, now);
      return;
    }
    const line = [...this.along(pts, s.taut, now), { ...pts[pts.length - 1]!, z: 0 }];
    this.line(line);
    if (s.b === 0) this.overRim(line[line.length - 1]!, s.taut);
    // Hot, and one can see that from a long way off
    for (let i = 4; i < line.length; i += 8) if (this.far(line[i]!) < 10) this.l.light(line[i]!.x, line[i]!.y, 0);
    this.toMouth(s.a, line[0]!, s.taut, now);
    if (s.b) this.toMouth(s.b, line[line.length - 1]!, s.taut, now);
  }

  collect(now: number): void {
    this.solids.length = 0;
    if (this.l.host.room() !== "outside") return;
    if (this.served(now) && this.far(POT) < SEEN) this.kitchen(now);
    for (const s of this.strands.values()) this.strand(s, now);
    for (const h of this.halves) {
      // Back like a rubber band, and then it only lies there
      const t = (now - h.at) / LIMP_MS, keep = Math.max(0.25, 1 - clamp((now - h.at) / 260) * 0.75), n = Math.max(2, Math.ceil(h.pts.length * keep));
      if (t < 0.9 || Math.floor(now / 70) % 2) this.line(this.along(h.pts.slice(-n), t < 0.12 ? 1 : 0, now, Math.sin(clamp(t * 5) * Math.PI) * 16));
    }
    for (const b of this.bumps) this.stars(b, now);
    if (this.meal) this.eaten(this.meal, now);
    if (this.dip) this.soup(this.dip, now);
    for (const [id, until] of this.onions) {
      const p = this.at(id);
      if (!p || this.inside(id === this.me ? 0 : id) || (until - now < 900 && Math.floor(now / 90) % 2)) continue;
      for (let i = 0; i < 6; i++) this.add(this.onion(), p.x + (hash(i, 5) - 0.5) * 0.62, p.y - 0.09, p.z + 13 + hash(i, 8) * 17, 6, 6, { rot: i });
    }
  }

  private kitchen(now: number): void {
    const { x, y } = POT;
    this.add(this.flag(), x + 0.62, y + 0.55, 24, 17, 42, { bare: false });
    this.add(this.pot(), x, y, 21, 62, 44, { bare: false });
    for (let i = 0; i < 3; i++) this.add(this.flame(Math.floor(now / 130 + i) % 2), x - 0.46 + i * 0.46, y - 0.03, 4, 9, 9);
    this.l.light(x, y, 12);
    for (let i = 0; i < 4; i++) {
      const u = (now / 2600 + i / 4) % 1;
      this.add(this.steam(), x + (hash(i, 2) - 0.5) * 0.9 + Math.sin(now * 0.001 + i * 2) * 0.12, y + 0.02, 42 + u * 34, 14 * (0.6 + u), 11 * (0.6 + u) * (1 - u * 0.6), { alpha: 0.75 * (1 - u) });
    }
    // Two ends that nobody has. They are looking for somebody
    for (const k of [-1, 1]) {
      let last = { x: x + k * 0.5, y: y - 0.05, z: 32 };
      for (let i = 1; i <= 14; i++) {
        const u = i / 14, sway = Math.sin(now * 0.0022 + k + u * 3) * 0.13 * u;
        const next = { x: x + k * (0.5 + Math.sin(u * 2.6) * 0.42 + Math.max(0, u - 0.7) * 1.5) + sway, y: y - 0.05, z: 32 + Math.sin(u * 3) * 7 - u * 27 + Math.max(0, u - 0.72) * (40 + Math.sin(now * 0.005 + k) * 26) };
        this.piece(last, next, 4);
        last = next;
      }
    }
  }

  /** Which of them is on which side: -1 or 1, and never the same. */
  private side(b: { ids: [number, number] }, i: number): number {
    const p = this.at(b.ids[0]), q = this.at(b.ids[1]), left = p && q && p.x !== q.x ? p.x < q.x : b.ids[0] < b.ids[1];
    return left === (i === 0) ? -1 : 1;
  }

  /** Sat down, both of them, and it is going round. */
  private stars(b: { x: number; y: number; ids: [number, number]; at: number }, now: number): void {
    const t = now - b.at;
    b.ids.forEach((id, i) => {
      const p = this.at(id);
      if (!p) return;
      const away = this.side(b, i), back = Math.min(1, t / 220), x = b.x + away * (0.2 + 0.42 * back);
      const hop = Math.sin(back * Math.PI) * 12, sway = Math.sin(now * 0.006 + i * 2) * 0.12, look = this.lookOf(id);
      this.add(slice(this.l, look, Dir.Down, 1, 0, 25), x, p.y, 12.5 + hop, 32, 25, { rot: sway + away * 0.16, bare: false });
      for (const f of [-1, 1]) this.add(slice(this.l, look, Dir.Down, 1, 26, 32, 11), x + f * 0.16, p.y - 0.06, 3 + hop, 9, 6, { rot: f * 0.5 });
      for (let k = 0; k < 4; k++) {
        const a = now * 0.0062 + (k / 4) * Math.PI * 2;
        this.add(this.star(), x + Math.cos(a) * 0.4, p.y - Math.sin(a) * 0.1, 33 + hop + Math.sin(a) * 4, 9, 9, { rot: a });
      }
    });
    if (t < 260) for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, r = 0.2 + (t / 260) * 0.75;
      this.add(this.star(), b.x + Math.cos(a) * r, b.y - 0.12, 22 + Math.sin(a) * r * 30, 9, 9, { rot: a });
    }
  }

  private cheek(left: boolean): SpriteRef {
    return this.pic(`cheek${left}`, 15, 13, (box) => {
      box(3, 0, 9, 13, "#6d3a48");
      box(1, 1, 13, 11, "#6d3a48");
      box(0, 3, 15, 7, "#6d3a48");
      box(3, 1, 9, 11, "#ffdcc8");
      box(1, 3, 13, 7, "#ffdcc8");
      box(3, 1, 7, 3, "#fff1e6");
      box(left ? 3 : 7, 6, 5, 3, "#ff9ab0");
    });
  }

  /** All but the feet. */
  private eaten(m: NonNullable<NoodleView["meal"]>, now: number): void {
    const t = (now - m.at) / TASTE_MS;
    if (t > 1 + 1400 / TASTE_MS) return;
    if (t < 1.5 && t > 0.5) this.l.words(m.line, m.x, m.y, 60);
    else if (t > 0.14 && t < 0.5) this.l.words(["Mm.", "Mm?", "Hmm."][Math.floor(t * 7) % 3]!, m.x, m.y, 60);
    // Up to the size of the meal at once, and back to her own when it is out again
    const big = t < 1 ? Math.min(1, (now - m.at) / 160) : Math.max(0, 1 - (t - 1) * 9), chew = t < 1 ? Math.sin(now * 0.019) : 0, k = 1 + big * 0.42, w = 32 * k * (1 + chew * 0.05), h = 32 * k * (1 - chew * 0.06);
    this.add(slice(this.l, YUYUKO, Dir.Down, 1), m.x, m.y, h / 2, w, h, { bare: false });
    if (t >= 1) return;
    for (const left of [true, false]) {
      const s = left === chew > 0 ? 1.12 : 0.96;
      this.add(this.cheek(left), m.x + (left ? -0.4 : 0.4) * big, m.y - 0.05, h * 0.52, 13 * s * big, 12 * s * big);
    }
    // Head first, and the rest of them has not been asked
    const wild = t < 0.6 ? 1 : 0.35, side = m.to.x >= m.x ? 1 : -1, lean = side * (1.05 + Math.sin(now * 0.03) * 0.32 * wild);
    this.add(slice(this.l, m.look, Dir.Down, Math.floor(now / (wild === 1 ? 80 : 240)) % 2 ? 0 : 2, 18, 32, 6), m.x + (Math.sin(lean) * 10) / 32, m.y - 0.09, h * 0.42 - Math.cos(lean) * 10, 20, 14, { rot: -lean });
  }

  /** The other end was the pot. */
  private soup(d: { id: number; look: string; at: number }, now: number): void {
    const t = now - d.at, up = Math.min(1, t / 200);
    this.add(slice(this.l, d.look, Dir.Down, 1, 0, 17), POT.x, POT.y - 0.04, 26 + 10 * up + Math.sin(now * 0.008) * 1.5, 32, 17);
    for (const k of [-1, 1]) this.piece({ x: POT.x + k * 0.05, y: POT.y - 0.08, z: 44 }, { x: POT.x + k * 0.4, y: POT.y - 0.08, z: 33 });
    if (t < 500) for (let i = 0; i < 8; i++) this.add(this.splash(), POT.x + (hash(i, 3) - 0.5) * 2 * (t / 330), POT.y - 0.1, 34 + (t / 5) * (0.7 + hash(i, 6) * 0.6) - (t * t) / 2600, 5, 5);
  }
}
