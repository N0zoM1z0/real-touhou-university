/**
 * The television (`view.ts`): the set on its crate outside Kourindou, the box it is watched in, the eye over
 * whatever is being looked at, and the other side of the glass, for whoever climbs in. Who is where comes from `shared/tv.ts`; everything they are said to think is made up
 * here. Loaded when somebody comes near it, or turns it on.
 */
import { disguiseOf, lookSprite } from "../../shared/toys";
import { Dir } from "../../shared/protocol";
import type { ToyEvent } from "../../shared/toys";
import { type Seen, TAP_REACH, THROW_REACH, Tv, TV_REACH, TV_SET, unpack } from "../../shared/tv";
import { movable, MOVABLE_STYLE } from "../movable";
import type { Outing, OutingLender, Unit } from "../outings";
import { playSfx } from "../sfx";
import type { SpriteRef } from "../sprites";
import type { Solid } from "../strays";
import { inHand } from "../touch";
import { DEEDS, KNOCKED, NOTICED, OUTSIDE, PEOPLE, STARTLED, STRANGER, THROWN } from "./lines";
import { along, Channel, direct, type Happening, KNOCKS, type Shot, stage, turned } from "./programme";
import { type Bubble, type Figure, Screen, SET_GLASS } from "./screen";

const LOOK_MS = 300;
const DRAW_MS = 33;
const EYE_MS = 2500;
/** How high up it opens, in pixels. */
const EYE_UP = 74;
const SPLAT_MS = 5000;
/** Having waved, one may throw. */
const WAVED_MS = 8000;
const SOFT_MS = 5000;
const TAPPED_MS = 2600;
const SPIN = [Dir.Down, Dir.Left, Dir.Up, Dir.Right];

const STYLE = `
#tv { position: fixed; right: calc(14px + var(--safe-r)); bottom: calc(118px + var(--safe-b)); z-index: 20; width: min(400px, 42vw); height: min(320px, 44vh); display: none; flex-direction: column; background: #151210; color: #f4e9d2; border: 9px solid #8a6a45; border-top-width: 25px; border-radius: 12px 12px 10px 10px; box-shadow: 0 0 0 1px #2c1f12, 0 7px 0 #4f3a22, 0 14px 30px rgba(0, 0, 0, 0.35); font: 600 12px/1.35 var(--serif); }
#tv.on { display: flex; }
#tv > b { position: absolute; left: 6px; top: -22px; font: 600 13px/19px var(--serif); color: #2a1c0c; letter-spacing: 0.04em; }
#tv > button { position: absolute; z-index: 2; right: -4px; top: -25px; width: 30px; height: 25px; border: 0; background: none; color: #2a1c0c; font: 600 15px/1 var(--serif); cursor: pointer; }
#tv .tube { flex: 1; min-height: 0; position: relative; overflow: hidden; border-radius: 14px / 11px; background: #06090c; }
#tv .tube canvas { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; cursor: pointer; touch-action: manipulation; }
#tv .tube::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.16) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 50%, transparent 66%, rgba(0, 0, 0, 0.5)); }
#tv .tube span { position: absolute; z-index: 1; left: 8px; top: 6px; color: #d8ffd0; text-shadow: 0 0 4px #000, 1px 1px 0 #000; letter-spacing: 0.08em; pointer-events: none; }
#tv .tube p { position: absolute; z-index: 1; left: 0; right: 0; bottom: 0; padding: 4px 10px 5px; background: rgba(10, 8, 6, 0.74); color: #fff4d8; pointer-events: none; }
#tv .tube p:empty { display: none; }
#tv .knobs { display: flex; gap: 5px; padding: 6px 0 0; }
#tv .knobs button { flex: 1; min-width: 0; min-height: 30px; border: 1px solid #5b442b; border-radius: 4px; background: #2a2019; color: #f4e9d2; font: inherit; cursor: pointer; touch-action: manipulation; }
#tv .knobs button.lit { background: #6b4a22; }
@media (max-width: 640px) { #tv { left: 6px; right: auto; top: calc(76px + var(--safe-t)); bottom: auto; width: calc(100vw - 12px); height: 36dvh; border-width: 23px 5px 5px; } #tv > button { width: 44px; } }
${MOVABLE_STYLE}
#tv-within, #tv-moon { display: none; position: fixed; pointer-events: none; z-index: 3; }
body.tv-within :is(#tv-within, #tv-moon) { display: block; }
#tv-within { inset: 0; mix-blend-mode: multiply; background: repeating-linear-gradient(to bottom, rgba(70, 40, 120, 0.22) 0 1px, transparent 1px 4px), radial-gradient(ellipse at 50% 50%, #cbb6f2 45%, #6a52a6); }
#tv-moon { right: 12%; top: 14%; width: 72px; height: 72px; border-radius: 50%; background: #fff2c4; box-shadow: 0 0 30px 6px rgba(255, 242, 196, 0.55); }
body.tv-late #tv-within { background: repeating-linear-gradient(to bottom, rgba(90, 0, 30, 0.25) 0 1px, transparent 1px 4px), radial-gradient(ellipse at 50% 50%, #ff9aa8 45%, #8c2c52); }
body.tv-late #tv-moon { background: #ff3b4e; box-shadow: 0 0 34px 8px rgba(255, 59, 78, 0.55); }
body.tv-stopped :is(#game, #game-3d) { filter: grayscale(1); }`;

interface Body extends Seen {
  tx: number;
  ty: number;
  moving: boolean;
  /** Where they stood when time stopped. */
  held: { x: number; y: number } | null;
}

interface Splat {
  u: number;
  v: number;
  colour: string;
  at: number;
}

interface Box {
  root: HTMLElement;
  screen: Screen;
  label: HTMLElement;
  ticker: HTMLElement;
  me: HTMLButtonElement;
  placed: () => void;
}

export class TvView implements Outing {
  readonly solids: Solid[] = [];
  private box: Box | null = null;
  private art: { set: SpriteRef[]; eye: SpriteRef[] } | null = null;
  private readonly people = new Map<number, Body>();
  private roster: Seen[] = [];
  private news: Happening[] = [];
  private readonly said = new Map<number, { text: string; until: number }>();
  private readonly eyes = new Map<number, { x: number; y: number; until: number }>();
  private splats: Splat[] = [];
  private knock: { x: number; y: number; at: number } | null = null;
  private channel = Channel.Live;
  /** Null: it chooses for itself. */
  private follow: number | null = null;
  private shot: Shot | null = null;
  private turn = 0;
  private knocks = 0;
  private cam = { x: TV_SET.x as number, y: TV_SET.y as number };
  private askedAt = 0;
  private drawnAt = 0;
  private tickedAt = 0;
  private cutUntil = 0;
  private lensAt = 0;
  private since = 0;
  /** Which way we were facing, and who was behind. */
  private behind: Dir = Dir.Up;
  /** Who is in the set, and until when we take that to be so. */
  private readonly within = new Map<number, number>();
  private touched: { to: number; line: string; at: number } | null = null;
  private waved = -Infinity;
  private climbing = 0;
  private styled = false;
  /** Until when the set says that its glass gives. */
  private soft = 0;

  constructor(private readonly l: OutingLender) {}

  // ── The set, the eye and the key ──

  private get open(): boolean {
    return this.box?.root.classList.contains("on") ?? false;
  }

  /** We are in there ourselves. */
  private get gone(): boolean {
    return this.within.has(this.l.host.myId());
  }

  talk(): void {
    if (this.gone) this.say(Tv.Out);
    else if (this.open) this.close();
    else this.show();
  }

  private say(a: Tv, to?: number): void {
    const { host } = this.l;
    host.send({ k: "tv", x: host.me.x, y: host.me.y, a, ...(to === undefined ? {} : { to }) });
  }

  private show(): void {
    const box = (this.box ??= this.build());
    box.root.classList.add("on");
    box.placed();
    playSfx("shutter");
    try {
      localStorage.setItem("rtu.tv", "1");
    } catch { /* then one has to walk to it every time */ }
    this.since = performance.now();
    this.lensAt = this.since + 16_000;
    this.askedAt = 0;
    this.shot = null;
  }

  private close(): void {
    this.box?.root.classList.remove("on");
    this.off();
    this.people.clear();
    this.roster = [];
    this.news = [];
    this.splats = [];
    this.said.clear();
  }

  /** Stop being looked at from. */
  private off(): void {
    this.say(Tv.Off);
    this.askedAt = 0;
  }

  private build(): Box {
    this.style();
    const make = <T extends keyof HTMLElementTagNameMap>(tag: T, text = ""): HTMLElementTagNameMap[T] => {
      const e = document.createElement(tag);
      e.textContent = text;
      return e;
    };
    const root = make("div"), name = make("b", "Kourindou TV"), shut = make("button", "×"), tube = make("div"), screen = new Screen(), label = make("span"), ticker = make("p"), knobs = make("div");
    root.id = "tv";
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", "Television");
    tube.className = "tube";
    knobs.className = "knobs";
    ticker.setAttribute("aria-live", "polite");
    screen.canvas.setAttribute("aria-label", "The screen. Tap to knock on the glass");
    shut.setAttribute("aria-label", "Switch the television off");
    const knob = (text: string, says: string, run: () => void): HTMLButtonElement => {
      const b = make("button", text);
      b.type = "button";
      b.title = says;
      // The keys stay with whoever is walking about
      b.onpointerdown = (e) => e.preventDefault();
      b.onclick = run;
      knobs.append(b);
      return b;
    };
    knob("Channel", "Turn the knob", () => this.tune(turned(this.channel)));
    knob("◀", "Somebody else", () => this.pick(-1));
    const me = knob("Me", "Point it at me, or let it choose", () => {
      const mine = this.l.host.myId();
      this.follow = this.follow === mine ? null : mine;
      this.shot = null;
    });
    knob("▶", "Somebody else", () => this.pick(1));
    shut.type = "button";
    shut.onclick = () => this.close();
    tube.append(screen.canvas, label, ticker);
    root.append(name, shut, tube, knobs);
    document.body.append(root);
    for (const t of ["pointerdown", "pointerup", "click", "wheel", "touchstart", "touchmove"]) root.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    screen.canvas.addEventListener("click", (e) => this.tap(e.offsetX, e.offsetY));
    return { root, screen, label, ticker, me, placed: movable(root, name, "rtu.tv.box", () => {}) };
  }

  private style(): void {
    if (this.styled) return;
    this.styled = true;
    const style = document.createElement("style");
    style.textContent = STYLE;
    document.head.append(style);
    for (const id of ["tv-within", "tv-moon"]) {
      const veil = document.createElement("div");
      veil.id = id;
      document.body.append(veil);
    }
  }

  private tune(c: Channel): void {
    this.channel = c;
    this.knocks = 0;
    this.cutUntil = performance.now() + 260;
    this.soft = c === Channel.Inside ? performance.now() + SOFT_MS : 0;
    this.splats = [];
    if (c === Channel.Nothing || c === Channel.Outside) this.off();
  }

  private pick(by: 1 | -1): void {
    this.follow = along(this.visible(), this.follow ?? this.shot?.id ?? 0, by);
    this.shot = null;
  }

  /** A finger on the glass. */
  private tap(cssX: number, cssY: number): void {
    if (this.channel === Channel.Nothing) {
      playSfx("talk");
      if (++this.knocks >= KNOCKS) this.tune(Channel.Outside);
      return;
    }
    if (this.channel === Channel.Outside) return;
    // What is stuck to it comes off first
    if (this.splats.length) {
      this.splats = [];
      return;
    }
    const { x, y } = this.box!.screen.at(cssX, cssY);
    this.knock = { x, y, at: performance.now() };
    playSfx("talk");
    this.l.host.send({ k: "tv", x, y, a: Tv.Knock });
  }

  private atSet(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - TV_SET.x, me.y - TV_SET.y) <= TV_REACH;
  }

  label(): string | null {
    if (this.gone) return this.beside() === null ? "Climb out of the television" : "Tap them on the shoulder";
    if (this.l.host.room() !== "outside") return null;
    if (this.atSet()) return !this.open ? "Watch the television" : this.channel === Channel.Inside ? "Climb into the television" : "Switch the television off";
    if (this.above() === null) return null;
    return performance.now() - this.waved < WAVED_MS ? "Throw something at the eye" : "Wave at the eye";
  }

  use(): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (this.gone) {
      const to = this.beside();
      if (to === null) this.say(Tv.Out);
      else this.say(Tv.Tap, to);
    } else if (!this.atSet()) {
      const now = performance.now();
      if (now - this.waved < WAVED_MS) this.say(Tv.Throw, this.above()!);
      else {
        this.waved = now;
        this.say(Tv.Wave, this.above()!);
      }
    } else if (this.open && this.channel === Channel.Inside) {
      if (!host.free()) return false;
      this.climbing = performance.now();
      this.say(Tv.In);
    } else this.talk();
    return true;
  }

  /** Who is within arm's length. */
  private beside(): number | null {
    const { host } = this.l, { me } = host;
    let found: number | null = null, near = TAP_REACH - 0.2;
    for (const [id, p] of host.entities()) {
      const d = Math.hypot(p.x - me.x, p.y - me.y);
      if (d < near) [found, near] = [id, d];
    }
    return found;
  }

  urgent(): boolean {
    return this.gone;
  }

  /** Those inside are on nobody's campus, unless one is in there with them. */
  inside(id: number): boolean {
    return id !== 0 && !this.gone && this.within.has(id);
  }

  faint(id: number): number {
    return this.gone && (id === 0 || this.within.has(id)) ? 0.55 : 1;
  }

  drop(): boolean {
    if (!this.gone) return false;
    this.say(Tv.Out);
    return true;
  }

  slip(): string | null {
    return this.gone ? inHand("Inside the television · Shift+X to climb out") : null;
  }

  turns(id: number, now: number): Dir | null {
    const t = this.touched;
    return t && t.to === id && now - t.at < 700 ? SPIN[Math.floor(now / 90) % 4]! : null;
  }

  /** Whose eye is near enough to hit. */
  private above(): number | null {
    const { me } = this.l.host;
    for (const [id, e] of this.eyes) if (Math.hypot(e.x - me.x, e.y - me.y) < THROW_REACH - 3) return id;
    return null;
  }

  private watched(x: number, y: number): boolean {
    for (const e of this.eyes.values()) if (Math.hypot(e.x - x, e.y - y) < 5) return true;
    return false;
  }

  ails(id: number): readonly string[] {
    const e = id ? this.l.host.entities().get(id) : this.l.host.me;
    if (id ? this.within.has(id) : this.gone) return ["gone into the television"];
    return e && this.watched(e.x, e.y) ? ["being watched"] : [];
  }

  unit(): Unit | null {
    return this.eyes.size ? { name: "television", text: "somebody is watching" } : null;
  }

  forget(): void {
    this.people.clear();
    this.roster = [];
    this.eyes.clear();
    this.within.clear();
    this.dress(false);
    this.askedAt = 0;
  }

  // ── What the room says ──

  on(ev: ToyEvent, now: number): void {
    if (ev.a === Tv.Eye) {
      this.eyes.set(ev.id, { x: ev.x, y: ev.y, until: now + EYE_MS });
      return;
    }
    if (ev.a === Tv.Knock) {
      this.knock = { x: ev.x, y: ev.y, at: now };
      return;
    }
    const mine = ev.id === this.l.host.myId();
    if (ev.a === Tv.Within) {
      const fresh = !this.within.has(ev.id);
      this.within.set(ev.id, now + 1500);
      if (fresh && mine) this.entered();
      else if (fresh) this.l.float(ev.id, 600, 40);
      return;
    }
    if (ev.a === Tv.Out) {
      if (!this.within.delete(ev.id)) return;
      if (mine) this.emerged();
      else this.l.float(ev.id, 900, 90);
      return;
    }
    if (ev.a === Tv.Tap) {
      this.tapped(ev.to ?? 0, now);
      return;
    }
    if (ev.a === Tv.Wave) {
      this.l.hop(mine ? 0 : ev.id, now);
      return;
    }
    if (!this.open) return;
    if (ev.a === Tv.Frame) this.frame(unpack(ev.list ?? []));
    else if (ev.a === Tv.Roster) this.roster = unpack(ev.list ?? []);
    else if (ev.a === Tv.Splat) this.splat(now, `${this.subject(ev.id, ev.skin)} has thrown something at the glass`, ev.id);
    else if (ev.a === Tv.Heard) this.said.set(ev.id, { text: String.fromCodePoint(...(ev.list ?? [])).replace(/^[^:]*: /, ""), until: now + 4500 });
    else if (ev.a === Tv.Saw) {
      const line = DEEDS[String.fromCodePoint(...(ev.list ?? []))];
      if (!line) return;
      this.news.push({ id: ev.id, at: now, line: line.replace("{who}", this.subject(ev.id, ev.skin)) });
      if (this.news.length > 8) this.news.shift();
    }
  }

  // ── Through the glass ──

  private entered(): void {
    this.climbing = 0;
    this.close();
    this.dress(true);
    this.l.float(0, 700, 40);
    playSfx("gap");
    this.l.host.toast(inHand("In you go. Nobody out there can see you now. Shift+X to climb out."), 5200);
  }

  private emerged(): void {
    this.dress(false);
    this.l.float(0, 900, 90);
    this.l.host.shake(6, 300);
    playSfx("boing");
    this.l.host.toast("You come out of the sky, more or less feet first.", 3000);
  }

  /** The whole campus as the other channel has it, or as it was. */
  private dress(on: boolean): void {
    if (on) this.style();
    const { classList } = document.body;
    classList.toggle("tv-within", on);
    if (!on) classList.remove("tv-late", "tv-stopped");
  }

  private tapped(to: number, now: number): void {
    const { host } = this.l;
    if (to === host.myId()) {
      this.l.hop(0, now);
      host.toast("Something taps you on the shoulder. There is nobody there.", 3000);
      host.shake(3, 200);
      playSfx("boing");
      return;
    }
    const e = host.entities().get(to);
    if (!e) return;
    this.l.hop(to, now);
    playSfx("boing");
    if (e.isNpc) this.touched = { to, at: now, line: this.charOf(e.skinIdx) === "koishi" ? "Oh. You do that too?" : STARTLED[(to + Math.floor(now / 1000)) % STARTLED.length]! };
  }

  /** What everybody near is thinking, now that one can hear it. */
  private overhear(now: number): void {
    const { host } = this.l, { me } = host;
    const near = [...host.entities()].filter(([, p]) => p.isNpc).sort(([, a], [, b]) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y));
    for (const [id, p] of near.slice(0, 3)) {
      if (this.touched?.to === id && now - this.touched.at < TAPPED_MS) continue;
      if (Math.hypot(p.x - me.x, p.y - me.y) > 8) continue;
      const list = this.lines(p.skinIdx, false).inside;
      this.l.words(this.charOf(p.skinIdx) === "koishi" ? "You can see me now. Nice." : `( ${list[(Math.floor(now / 5200) + id) % list.length]} )`, p.x, p.y, 40);
    }
  }

  private frame(seen: Seen[]): void {
    const here = new Set<number>();
    for (const s of seen) {
      here.add(s.id);
      const was = this.people.get(s.id);
      if (!was || Math.hypot(was.tx - s.x, was.ty - s.y) > 4) this.people.set(s.id, { ...s, tx: s.x, ty: s.y, moving: false, held: null });
      else Object.assign(was, { tx: s.x, ty: s.y, dir: s.dir, skin: s.skin, within: s.within, under: s.under, moving: Math.hypot(was.tx - s.x, was.ty - s.y) > 0.05 });
    }
    for (const id of this.people.keys()) if (!here.has(id)) this.people.delete(id);
  }

  private splat(now: number, news: string, id: number): void {
    const colours = ["#e8d44d", "#6fbf4a", "#d8503f", "#7ec8e3", "#c98bd9"];
    this.splats.push({ u: 0.2 + Math.random() * 0.6, v: 0.2 + Math.random() * 0.45, colour: colours[Math.floor(Math.random() * colours.length)]!, at: now });
    if (this.splats.length > 4) this.splats.shift();
    this.news.push({ id, at: now, line: news });
    playSfx("talk");
  }

  // ── Who is who ──

  private charOf(skin: number): string {
    const { skins } = this.l.host;
    return disguiseOf(skin) ? "" : (skins[skin % Math.max(1, skins.length)]?.id ?? "");
  }

  private nameOf(id: number, skin: number, player: boolean): string {
    const { host } = this.l;
    if (id === host.myId()) return "You";
    if (player) return host.nameOf(id) ?? "A student";
    return host.skins[skin % Math.max(1, host.skins.length)]?.name ?? "Somebody";
  }

  /** Whoever a headline is about: a player or a resident, as the roster has it. */
  private subject(id: number, skin: number): string {
    if (id === this.l.host.myId()) return "Somebody who looks like you";
    const player = this.roster.find((p) => p.id === id)?.player ?? true;
    return this.nameOf(id, skin, player);
  }

  private lines(skin: number, player: boolean): { news: readonly string[]; inside: readonly string[] } {
    return (player ? null : PEOPLE[this.charOf(skin)]) ?? STRANGER;
  }

  /** Where we are ourselves, as exactly as we know it. */
  private self(): Seen | null {
    const { host } = this.l, mine = this.roster.find((p) => p.id === host.myId());
    return mine && host.room() === "outside" ? { ...mine, x: host.me.x, y: host.me.y, dir: host.me.dir } : (mine ?? null);
  }

  // ── Every frame ──

  /** Who can be seen on this channel: those inside are only on the other one. */
  private visible(): Seen[] {
    return this.channel === Channel.Inside ? this.roster : this.roster.filter((p) => !p.within);
  }

  tick(now: number): void {
    for (const [id, e] of this.eyes) if (now > e.until) this.eyes.delete(id);
    for (const [id, until] of this.within) {
      if (now <= until && (id !== this.l.host.myId() || this.l.host.room() === "outside")) continue;
      this.within.delete(id);
      if (id === this.l.host.myId()) this.dress(false);
    }
    if (this.gone) {
      const { late, stopped } = stage(now, this.l.host.minute());
      document.body.classList.toggle("tv-late", late);
      document.body.classList.toggle("tv-stopped", stopped);
    }
    // The server has its reasons for saying nothing
    if (this.climbing && now - this.climbing > 1500) {
      this.climbing = 0;
      this.l.host.toast("The glass will not give. Not while somebody is counting.", 2800);
    }
    const box = this.box;
    const dt = Math.min(0.1, (now - this.tickedAt) / 1000);
    this.tickedAt = now;
    if (!box || !this.open || now - this.drawnAt < DRAW_MS) {
      if (box && this.open) this.glide(dt);
      return;
    }
    this.glide(dt);
    this.drawnAt = now;
    this.splats = this.splats.filter((s) => now - s.at < SPLAT_MS);
    for (const [id, s] of this.said) if (now > s.until) this.said.delete(id);
    const minute = this.l.host.minute();
    box.me.classList.toggle("lit", this.follow === this.l.host.myId());
    if (this.channel === Channel.Nothing) {
      box.label.textContent = "CH --";
      box.ticker.textContent = "";
      box.screen.noise(now);
      return;
    }
    if (this.channel === Channel.Outside) {
      this.outside(box, now);
      return;
    }
    const inside = this.channel === Channel.Inside;
    box.label.textContent = inside ? "CH 2  裏" : "CH 1  LIVE";
    const target = this.aim(now);
    if (now - this.askedAt >= LOOK_MS) {
      this.askedAt = now;
      this.l.host.send({ k: "tv", x: Math.round(target.x * 10) / 10, y: Math.round(target.y * 10) / 10, a: Tv.Look });
    }
    if (Math.hypot(target.x - this.cam.x, target.y - this.cam.y) > 9) {
      this.cam = { x: target.x, y: target.y };
      this.cutUntil = now + 260;
    }
    if (now < this.cutUntil) {
      box.screen.noise(now);
      return;
    }
    // Now and then somebody has had enough of being looked at
    if (now > this.lensAt) {
      this.lensAt = now + 18_000 + Math.random() * 22_000;
      const near = [...this.people.values()].filter((p) => !p.player);
      const who = near[Math.floor(Math.random() * near.length)];
      if (who) this.splat(now, `${this.nameOf(who.id, who.skin, false)} has thrown ${THROWN[this.charOf(who.skin)] ?? "a mochi"} at the glass`, who.id);
    }
    this.picture(box, now, inside, minute);
  }

  /** Everybody goes on walking between one word of them and the next. */
  private glide(dt: number): void {
    const k = Math.min(1, dt * 9);
    for (const p of this.people.values()) {
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
    }
  }

  /** Where the camera wants to be, having decided whom it is on. */
  private aim(now: number): { x: number; y: number } {
    const me = this.l.host.myId();
    if (this.follow !== null) {
      if (this.shot?.id !== this.follow) this.shot = { id: this.follow, line: null, since: now };
    } else {
      const next = direct(now, this.visible(), this.news, me, this.shot, this.turn);
      if (next !== this.shot && next?.id !== this.shot?.id) this.turn++;
      this.shot = next;
    }
    const id = this.shot?.id;
    const at = id === me ? this.self() : (this.people.get(id ?? NaN) ?? this.roster.find((p) => p.id === id));
    return at ?? this.cam;
  }

  private picture(box: Box, now: number, inside: boolean, minute: number): void {
    const { host } = this.l;
    const scenery = this.l.scenery(), me = host.myId();
    const tricks = inside ? stage(now, minute) : { late: false, stopped: false, stare: false };
    const follow = this.shot?.id === me ? this.self() : (this.people.get(this.shot?.id ?? NaN) ?? null);
    if (follow) {
      const k = 0.14;
      this.cam.x += (follow.x - this.cam.x) * k;
      this.cam.y += (follow.y - this.cam.y) * k;
    }

    const figures: Figure[] = [], still: Figure[] = [], bubbles: Bubble[] = [], gaps: Array<{ x: number; y: number }> = [], wisps: Array<{ x: number; y: number }> = [];
    const self = this.self();
    const shown = [...this.people.values()].filter((p) => p.id !== me).map((p) => ({ p, at: { x: p.x, y: p.y } as { x: number; y: number }, dir: p.dir as Dir, moving: p.moving }));
    if (self) shown.push({ p: { ...self, tx: self.x, ty: self.y, moving: host.me.moving, held: null }, at: { x: self.x, y: self.y }, dir: self.dir as Dir, moving: host.room() === "outside" && host.me.moving });
    for (const s of shown) {
      const { p } = s;
      const char = p.player ? "" : this.charOf(p.skin);
      // Hardly anybody has noticed that she is there, and whoever climbed in is not out here
      if (!inside && (char === "koishi" || p.within)) continue;
      let { x, y } = s.at, { dir, moving } = s;
      // No leaf works on this channel
      const bare = inside ? p.under : undefined;
      const sheet = lookSprite(host.skins, bare ?? p.skin), body = this.people.get(p.id);
      if (body) body.held = tricks.stopped ? (body.held ?? { x, y }) : null;
      if (tricks.stopped) {
        if (char === "sakuya") {
          // Only the one who stopped it has anywhere to be
          const a = now / 650;
          x += Math.cos(a) * 2.2;
          y += Math.sin(a) * 1.4;
          dir = Math.abs(Math.cos(a)) > 0.7 ? (Math.cos(a) > 0 ? Dir.Up : Dir.Down) : Math.sin(a) > 0 ? Dir.Left : Dir.Right;
          still.push({ x, y, sheet, dir, moving: true });
          continue;
        }
        ({ x, y } = body?.held ?? { x, y });
        moving = false;
      }
      if (tricks.stare || (inside && char === "koishi")) {
        dir = Dir.Down;
        moving = false;
      }
      figures.push({ x, y, sheet, dir, moving, leaf: bare !== undefined, wave: inside && char === "koishi", faint: p.within });
      if (p.within) bubbles.push({ x, y, text: `${this.nameOf(p.id, p.skin, true)} is in here`, thought: false });
      if (inside && char === "yukari") gaps.push({ x, y });
      if (inside && (char === "youmu" || char === "yuyuko")) wisps.push({ x, y });
      const heard = this.said.get(p.id);
      if (heard && !inside) bubbles.push({ x, y, text: heard.text, thought: false });
      if (this.knock && now - this.knock.at < 2600 && !p.player && Math.hypot(x - this.knock.x, y - this.knock.y) < 4 && bubbles.length < 3) {
        bubbles.push({ x, y, text: char === "koishi" ? "Yes? It is me. I am knocking back." : KNOCKED[(p.id + Math.floor(this.knock.at / 100)) % KNOCKED.length]!, thought: false });
      }
    }

    // What the nearest few are really thinking about
    if (inside && !tricks.stopped && !tricks.stare && !(this.knock && now - this.knock.at < 2600)) {
      const near = shown.filter((s) => !s.p.player).sort((a, b) => Math.hypot(a.at.x - this.cam.x, a.at.y - this.cam.y) - Math.hypot(b.at.x - this.cam.x, b.at.y - this.cam.y));
      for (const s of near.slice(0, 3)) {
        const list = this.lines(s.p.skin, false).inside, turn = Math.floor(now / 5200) + s.p.id;
        bubbles.push({ x: s.at.x, y: s.at.y, text: list[turn % list.length]!, thought: true });
      }
    }
    // Look behind you
    if (inside && self && this.shot?.id === me) {
      this.behind = self.dir as Dir;
      const [dx, dy] = this.behind === Dir.Down ? [0, 1] : this.behind === Dir.Up ? [0, -1] : this.behind === Dir.Left ? [1, 0] : [-1, 0];
      const koishi = host.skins.find((s) => s.id === "koishi");
      if (koishi) figures.push({ x: self.x + dx, y: self.y + dy, sheet: koishi.sprite, dir: this.behind, moving: false });
    }

    const art = this.pictures();
    // Whatever the toys have put up that we know of, but for the eyes
    const drawn = host.room() === "outside" ? this.l.drawn() : null;
    const props = drawn ? drawn.list.slice(0, drawn.count).filter((b) => !b.ref || !art.eye.includes(b.ref)) : [];
    box.screen.draw(scenery, {
      props,
      cam: this.cam, figures, bubbles, gaps, wisps, minute, inside, late: tricks.late, still: tricks.stopped ? still : null,
      set: { x: TV_SET.x, y: TV_SET.y, ref: art.set[0]! },
      knock: this.knock && now - this.knock.at < 700 ? { x: this.knock.x, y: this.knock.y, t: (now - this.knock.at) / 700 } : null,
      splats: this.splats.map((s) => ({ u: s.u, v: s.v, colour: s.colour, t: (now - s.at) / SPLAT_MS })),
    }, now);
    box.ticker.textContent = this.ticker(inside, tricks);
  }

  private ticker(inside: boolean, tricks: { late: boolean; stopped: boolean; stare: boolean }): string {
    const shot = this.shot;
    if (!shot) return "Waiting for a picture...";
    if (tricks.stare) return "";
    if (tricks.stopped) return "Time has stopped. Somebody still has work to do.";
    const who = this.roster.find((p) => p.id === shot.id) ?? this.people.get(shot.id);
    if (!who) return this.follow === this.l.host.myId() && this.l.host.room() !== "outside" ? "You are indoors. The set cannot see in." : "Nobody there.";
    const name = this.nameOf(who.id, who.skin, who.player);
    if (inside) {
      if (performance.now() < this.soft && this.atSet() && this.l.host.room() === "outside") return "The glass is soft on this channel.";
      if (who.id === this.l.host.myId()) return tricks.late ? "Do not turn round." : "You, and company.";
      if (who.under !== undefined) return `${name}, under the leaf`;
      return tricks.late ? `${name}, at this hour` : `${name}, as it actually is`;
    }
    if (shot.line) return shot.line;
    if (who.id === this.l.host.myId()) return "You are on. Say something sensible.";
    const list = this.lines(who.skin, who.player).news;
    const line = list[Math.floor(shot.since / 1000 + who.id) % list.length]!;
    return who.player ? line : `${name}: ${line}`;
  }

  private outside(box: Box, now: number): void {
    const theirs = new Date(), hour = theirs.getHours(), minutes = Math.floor((now - this.since) / 60_000);
    const fit = [...OUTSIDE.any, ...(hour < 5 || hour >= 23 ? OUTSIDE.late : []), ...(hour >= 5 && hour < 10 ? OUTSIDE.morning : []), ...(minutes >= 2 ? [OUTSIDE.long.replace("{m}", String(minutes))] : [])];
    box.label.textContent = "CH ?  OUTSIDE";
    box.screen.room(now, hour);
    box.ticker.textContent = fit[Math.floor(now / 6000) % fit.length]!;
  }

  // ── On the campus itself ──

  private pictures(): { set: SpriteRef[]; eye: SpriteRef[] } {
    return (this.art ??= {
      // A crate, and on it a box with a glass front and two ears of wire
      set: [0, 1].map((f) => this.l.art(32, 38, (box) => {
        for (const [x, y] of [[9, 0], [10, 2], [11, 4], [22, 0], [21, 2], [20, 4]] as const) box(x, y, 1, 3, "#5b5f66");
        box(2, 6, 28, 22, "#2c1f12");
        box(3, 7, 26, 20, "#8a5a36");
        box(SET_GLASS.x - 1, SET_GLASS.y - 1, SET_GLASS.w + 2, SET_GLASS.h + 2, "#20150c");
        box(SET_GLASS.x, SET_GLASS.y, SET_GLASS.w, SET_GLASS.h, "#9fb8b0");
        for (let i = 0; i < 26; i++) box(SET_GLASS.x + ((i * 7 + f * 5) % SET_GLASS.w), SET_GLASS.y + ((i * 11 + f * 3) % SET_GLASS.h), 2, 1, i % 2 ? "#e8f4ee" : "#56696a");
        box(26, 11, 2, 2, "#e0c070");
        box(26, 15, 2, 2, "#e0c070");
        box(26, 21, 2, 4, "#3a2a18");
        box(4, 28, 24, 10, "#2c1f12");
        box(5, 29, 22, 8, "#b0813f");
        box(5, 32, 22, 1, "#7d5526");
        box(9, 29, 1, 8, "#7d5526");
        box(22, 29, 1, 8, "#7d5526");
      })),
      // Open, and blinking
      eye: [false, true].map((shut) => this.l.art(46, 26, (box) => {
        for (let x = 0; x < 46; x++) {
          const h = Math.round(Math.sin((Math.PI * (x + 0.5)) / 46) * (shut ? 2 : 11));
          if (h < 1) continue;
          box(x, 13 - h - 1, 1, h * 2 + 2, "#2a0d33");
          if (!shut && h > 1) box(x, 14 - h, 1, h * 2 - 2, "#fdf4ea");
        }
        if (shut) return;
        for (const [r, c] of [[9, "#7b35b8"], [5, "#3d1460"], [3, "#0d0414"]] as const) for (let y = -r; y <= r; y++) {
          const w = Math.floor(Math.sqrt(r * r - y * y));
          box(23 - w, 13 + y, w * 2, 1, c);
        }
        box(19, 9, 3, 3, "#ffffff");
      })),
    });
  }

  collect(now: number): void {
    const { host } = this.l;
    this.solids.length = 0;
    if (host.room() !== "outside") return;
    const art = this.pictures(), set = art.set[Math.floor(now / 170) % 2]!;
    this.solids.push({ ref: set, x: TV_SET.x, y: TV_SET.y, z: set.h / 2 - 8, w: set.w, h: set.h, rot: 0 });
    for (const [id, e] of this.eyes) {
      const ref = art.eye[(now + id * 977) % 4300 < 150 ? 1 : 0]!;
      this.l.board(ref, e.x, e.y, EYE_UP + Math.sin(now / 600 + id) * 4, ref.w, ref.h);
    }
    const t = this.touched;
    if (t && now - t.at < TAPPED_MS) {
      const e = host.entities().get(t.to);
      if (e) this.l.words(t.line, e.x, e.y, 46);
    }
    if (this.gone) this.overhear(now);
    if (!this.eyes.size && !this.knock) return;
    // Those under it have noticed, one at a time
    const knocked = this.knock && now - this.knock.at < 2600 ? this.knock : null;
    const slot = Math.floor(now / 3400);
    for (const [id, p] of host.entities()) {
      if (!p.isNpc || host.skins[p.skinIdx % Math.max(1, host.skins.length)]?.id === "koishi") continue;
      if (knocked && Math.hypot(p.x - knocked.x, p.y - knocked.y) < 3.5) this.l.words(KNOCKED[(id + slot) % KNOCKED.length]!, p.x, p.y, 40);
      else if ((id + slot) % 5 === 0 && now % 3400 < 2200 && this.watched(p.x, p.y)) this.l.words(NOTICED[(id + slot) % NOTICED.length]!, p.x, p.y, 40);
    }
  }
}
