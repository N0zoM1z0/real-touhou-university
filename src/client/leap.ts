/**
 * Not on Earth at the time (`shared/leap.ts`), by the clock on this wall. The last ten seconds of the year are counted out
 * loud. Whoever is in the air when it goes by underneath stays up there, in last year's colours, with their legs still
 * running. Whoever is not goes head over heels, and is in the new one.
 */
import { airMs, CALL_MS, COUNT_MS, jumpAt, Leap, NUMBERS, oldYear, PULL_REACH, REIMU_MS, swell, waveAt } from "../shared/leap";
import { turnOfYear } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { hash } from "../shared/field";
import { Season, seasonNow } from "../shared/season";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { standBygone } from "./bygone";
import { stride } from "./crowd";
import type { Unit as Going, Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

/** The sky here gets ready this long before, whatever the campus thinks the time is. */
const DUSK_MS = 60_000;
const NIGHT_MS = 45_000;
const HANG = 34;
const ROLL_MS = 950;
const LIE_MS = 1100;
const DROP_MS = 420;
const SEEN = 15;
const REIMU_IN = 2600;

const EARLY = ["I jumped! …Oh. Nine more.", "Wait, are we counting DOWN?", "Everybody ready? Knees!", "Whose clock is this by?"];
const LANDED = ["Oof. Hello, new year.", "Is this it? It looks just like the last one.", "Happy New Year! Who turned the ground over?", "It went right under my shoes!", "I had only just got the old one the way I like it.", "Happy New Year! Ow."];
const ABOVE = ["Am I doing it? I am doing it!", "It is still last year up here!", "I can see my mistakes from here.", "How does one get down?", "My legs have not been told."];
const CIRNO = ["I jumped AFTER it. Nobody told me that also works!", "Ha! Last year is OURS.", "Nine, eight, nine, nine…"];
const REIMU = ["There you are.", "I am NOT doing last year again.", "The box was empty all of it. Down. Now."];
const PULLED = ["Got you!", "Down you come.", "You are late!"];

interface Up {
  look: number;
  x: number;
  y: number;
  at: number;
  /** When somebody had them by the ankles. */
  downAt: number;
}

const pick = (lines: readonly string[], n = Math.random()): string => lines[Math.floor(n * lines.length) % lines.length]!;

export class LeapView implements Outing {
  readonly solids: Solid[] = [];
  /** Everybody who is stuck. 0 is us. */
  private readonly up = new Map<number, Up>();
  /** When the wave got to them, for as long as they are on their backs. */
  private readonly rolled = new Map<number, number>();
  private crouchAt = 0;
  private jump: { at: number; air: number } | null = null;
  private counted = 11;
  private gone = false;
  /** The sky is ours. */
  private dark = false;
  private wave = false;
  private said = 0;
  private cirno = false;
  private bumped = 0;
  private called = false;
  private readonly big = document.createElement("div");
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {
    this.big.setAttribute("aria-live", "assertive");
    this.big.style.cssText = "position:fixed;left:0;right:0;top:24%;z-index:19;text-align:center;font:700 clamp(64px,17vmin,150px)/1 var(--serif);color:#fff7e0;text-shadow:0 0 1px #7b1d2a,0 5px 0 #a3182f,0 9px 22px rgba(20,8,30,.6);pointer-events:none;display:none";
    document.body.append(this.big);
    const off = () => this.release(performance.now());
    window.addEventListener("keyup", (e) => {
      if (e.key.toLowerCase() === "x") off();
    });
    window.addEventListener("blur", off);
    document.getElementById("toy-btn")?.addEventListener("pointerdown", (down) => {
      if (!this.counting) return;
      this.crouch(performance.now());
      const end = (e: PointerEvent) => {
        if (e.pointerId !== down.pointerId) return;
        for (const k of ["pointerup", "pointercancel"] as const) window.removeEventListener(k, end);
        off();
      };
      for (const k of ["pointerup", "pointercancel"] as const) window.addEventListener(k, end);
    });
  }

  /** Milliseconds until the year turns; negative once it has. */
  private get left(): number {
    return turnOfYear() - Date.now();
  }

  private get counting(): boolean {
    const { left } = this, { host } = this.l;
    return left > 0 && left <= COUNT_MS && host.room() === "outside" && (this.crouchAt > 0 || this.jump !== null || (host.free() && host.onFoot()));
  }

  // ── The key ──

  private crouch(now: number): void {
    if (this.crouchAt || this.jump) return;
    this.crouchAt = now;
    playSfx("step");
  }

  private release(now: number): void {
    if (!this.crouchAt) return;
    this.jump = { at: now, air: airMs(now - this.crouchAt) };
    this.crouchAt = 0;
    playSfx("boing", 0.8);
  }

  private get reachable(): [number, Up] | null {
    const { host } = this.l;
    if (this.up.has(0) || !host.free()) return null;
    for (const e of this.up) if (!e[1].downAt && Math.hypot(e[1].x - host.me.x, e[1].y - host.me.y) <= PULL_REACH) return e;
    return null;
  }

  label(): string | null {
    if (this.counting) return this.crouchAt ? "Let go on ONE" : this.jump ? "…" : "Hold to jump";
    if (this.up.get(0)?.downAt === 0) return "Run";
    return this.reachable ? "Pull them into this year" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (this.counting) {
      this.crouch(now);
      return true;
    }
    const mine = this.up.get(0);
    if (mine) {
      if (!mine.downAt && now > this.said) {
        this.said = now + 1500;
        host.say(pick(ABOVE), 2200);
        playSfx("step");
      }
      return true;
    }
    const other = this.reachable;
    if (!other) return false;
    host.send({ k: "leap", x: host.me.x, y: host.me.y, a: Leap.Pull, to: other[0] });
    host.say(pick(PULLED), 2200);
    return true;
  }

  clutches(): boolean {
    return this.crouchAt > 0;
  }

  drop(): boolean {
    if (this.up.get(0)?.downAt !== 0) return false;
    this.l.host.send({ k: "leap", x: this.l.host.me.x, y: this.l.host.me.y, a: Leap.Free });
    return true;
  }

  urgent(): boolean {
    return this.counting || this.up.has(0);
  }

  occupied(): boolean {
    return this.counting || this.up.has(0);
  }

  holds(): boolean {
    return this.crouchAt > 0 || this.up.has(0) || this.rolled.has(0);
  }

  inside(id: number): boolean {
    return this.up.has(id) || this.rolled.has(id);
  }

  tall(id: number): number {
    return this.up.has(id) ? HANG : 0;
  }

  z(id: number, now: number): number {
    const j = id === 0 ? this.jump : null;
    if (j) return jumpAt(now - j.at, j.air);
    if (!this.wave) return 0;
    const at = this.at(id);
    return at ? swell(at.x - this.front) * 13 : 0;
  }

  slip(now: number): string | null {
    const mine = this.up.get(0);
    if (mine) return mine.downAt ? null : `It is still ${oldYear()} up here · Shift+X lets go of it`;
    if (this.crouchAt) return now - this.crouchAt > 2600 ? "Knees…" : "Whoever is off the ground at midnight was not on Earth at the time";
    return this.counting ? "Hold X to crouch. Let go, and jump" : null;
  }

  unit(): Going | null {
    return this.up.size > 0 ? { name: "last-year", text: `${this.up.size} still in ${oldYear()}. Their feet have not been told` } : null;
  }

  ails(id: number): readonly string[] {
    return this.up.has(id) ? [`stopped at 23:59:59, ${oldYear()}`] : [];
  }

  // ── What happens ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, mine = (id: number) => (id === host.myId() ? 0 : id);
    if (ev.a === Leap.Up) this.up.set(mine(ev.id), { look: mine(ev.id) ? ev.skin : host.mySkin(), x: ev.x, y: ev.y, at: now, downAt: 0 });
    else if (ev.a === Leap.Pull) {
      const s = this.up.get(mine(ev.to ?? 0));
      if (!s || s.downAt) return;
      s.downAt = now;
      if (this.near(s.x, s.y)) playSfx("gap");
      if (mine(ev.to ?? 0) === 0 && ev.id !== ev.to) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has you by the ankles. Welcome to ${oldYear() + 1}.`, 4600);
    }
  }

  private near(x: number, y: number): boolean {
    const { host } = this.l;
    return host.room() === "outside" && Math.hypot(x - host.me.x, y - host.me.y) < SEEN;
  }

  private at(id: number): { x: number; y: number } | null {
    return id === 0 ? this.l.host.me : (this.l.host.entities().get(id) ?? null);
  }

  /** East to west, and under our own feet at midnight. */
  private get front(): number {
    return this.l.host.me.x + waveAt(-this.left);
  }

  /** Residents have an opinion about jumping, and it is not always the right one. */
  private leaps(id: number): boolean {
    return hash(id, oldYear()) < 0.45;
  }

  private strike(n: number, now: number, outdoors: boolean): void {
    this.counted = n;
    this.big.textContent = String(n);
    this.big.style.display = "block";
    this.big.animate?.([{ transform: "scale(1.5)", opacity: 0.2 }, { transform: "scale(1)", opacity: 1, offset: 0.2 }, { transform: "scale(0.94)", opacity: 0.85 }], { duration: 960 });
    tone(five(n <= 3 ? 5 : 0, 330), five(n <= 3 ? 5 : 0, 326), 0.16, 0.16, "square");
    if (!outdoors) return;
    const { host } = this.l;
    let voices = 0;
    for (const e of host.entities().values()) {
      if (!e.isNpc || !this.near(e.x, e.y) || voices >= 5) continue;
      voices++;
      // Somebody always gets it wrong
      const wrong = host.skins[e.skinIdx]?.id === "cirno";
      e.chatText = n === 10 && voices > 3 ? pick(EARLY) : wrong ? "NINE!" : `${NUMBERS[n]}!`;
      e.chatUntil = now + 900;
    }
  }

  private midnight(now: number, outdoors: boolean): void {
    this.gone = true;
    this.big.textContent = String(oldYear() + 1);
    this.big.animate?.([{ transform: "translateY(-60vh) rotate(-8deg)" }, { transform: "translateY(0) scale(1.12,.86)", offset: 0.5 }, { transform: "none", offset: 0.65 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 4200 });
    window.setTimeout(() => (this.big.style.display = "none"), 4150);
    playSfx("gong");
    const { host } = this.l, { me } = host;
    if (!outdoors) {
      host.toast(`Happy ${oldYear() + 1}. Something went by under the floor just now.`, 6000);
      return;
    }
    this.wave = true;
    host.shake(5, 900);
    for (let i = 0; i < 16; i++) window.setTimeout(() => host.room() === "outside" && host.fireworks(me.x - 7 + ((i * 5) % 14), me.y + 2 + (i % 4) * 1.6, i % 5), 500 + i * 650);
    const j = this.jump;
    if (j && jumpAt(now - j.at, j.air) > 3) return this.stay(now);
    this.crouchAt = 0;
    this.jump = null;
    if (!host.free() || !host.onFoot()) return host.toast(`${oldYear() + 1} has gone by underneath. Happy New Year.`, 5200);
    host.settle();
    this.rolled.set(0, now);
    playSfx("headbutt", 0.7);
    window.setTimeout(() => host.toast(`Head over heels, and it is ${oldYear() + 1}. Happy New Year!${this.up.size > 0 ? " Somebody has been left behind up there." : ""}`, 6000), ROLL_MS);
  }

  private stay(now: number): void {
    const { host } = this.l;
    this.jump = null;
    host.settle();
    const x = Math.round(host.me.x), y = Math.round(host.me.y);
    host.send({ k: "leap", x, y, a: Leap.Up });
    this.up.set(0, { look: host.mySkin(), x, y, at: now, downAt: 0 });
    this.cirno = ![...this.up.keys()].some((id) => id !== 0);
    playSfx("timestop");
    host.note("leap");
    window.setTimeout(() => {
      if (this.up.has(0)) host.toast(`You were not on Earth at the time. ${oldYear() + 1} went by underneath, and you are still in ${oldYear()}. Somebody down there could pull.`, 7200);
    }, 1500);
  }

  tick(now: number, outdoors: boolean): void {
    const { left } = this, { host } = this.l;
    if (!this.called && left < CALL_MS && left > 0 && outdoors && seasonNow() === Season.NewYear) {
      this.called = true;
      host.send({ k: "leap", x: host.me.x, y: host.me.y, a: Leap.Call, tx: Math.round(left) });
    }
    if (seasonNow() === Season.NewYear && left > -NIGHT_MS && left <= DUSK_MS) {
      if (!this.dark) {
        this.dark = true;
        host.sky(23 * 60 + 45);
        if (left > COUNT_MS + 8000) host.toast(`By the clock on your wall there is a minute left of ${oldYear()}. They say that whoever jumps at midnight was not on Earth when it changed.`, 7600);
      }
      const n = Math.ceil(left / 1000);
      if (left > 0 && n <= 10 && n < this.counted) this.strike(n, now, outdoors);
      // Not if we have only just turned up
      if (left <= 0 && !this.gone && this.counted <= 10) this.midnight(now, outdoors);
    } else if (this.dark) {
      this.dark = false;
      host.sky(null);
    }
    if (this.jump && now - this.jump.at > this.jump.air) this.jump = null;
    if (!this.counting) this.crouchAt = 0;
    if (this.wave) this.roll(now);
    for (const [id, at] of this.rolled) if (now - at > ROLL_MS + LIE_MS || !this.at(id)) this.rolled.delete(id);
    for (const [id, s] of this.up) if (s.downAt && now - s.downAt > DROP_MS) this.land(id, s, now);
    const mine = this.up.get(0);
    if (mine && !mine.downAt && now - mine.at > REIMU_MS + REIMU_IN) this.drop();
    if (mine && !outdoors) this.drop();
  }

  private land(id: number, s: Up, now: number): void {
    this.up.delete(id);
    this.rolled.set(id, now);
    if (id === 0) {
      const { host } = this.l;
      host.say(pick(LANDED), 3000);
      host.toast(`Happy ${oldYear() + 1}. You are ${Math.round((now - s.at) / 1000)} seconds late for it.`, 5200);
      this.cirno = false;
    }
    if (this.near(s.x, s.y)) playSfx("headbutt", 0.6);
  }

  /** It has a long way to go, and we only see it go by. */
  private roll(now: number): void {
    const { host } = this.l, { front } = this;
    for (const e of host.entities().values()) {
      if (e.x < front || e.x > front + 2 || this.rolled.has(e.id) || this.up.has(e.id) || !this.near(e.x, e.y) || e.vehicle || e.sitting || (e.isNpc && this.leaps(e.id))) continue;
      this.rolled.set(e.id, now);
      if (e.isNpc && this.rolled.size % 3 === 1) {
        e.chatText = pick(LANDED);
        e.chatUntil = now + 3600;
      }
    }
    if (now > this.bumped) {
      this.bumped = now + 220;
      host.bump(front, host.me.y);
    }
    if (front < host.me.x - 24) this.wave = false;
  }

  // ── Pictures ──

  private pic(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(key);
    if (!p) this.pics.set(key, (p = this.l.art(w, h, draw)));
    return p;
  }

  /** The ground, with something under it. */
  private get hump(): SpriteRef {
    return this.pic("hump", 84, 32, (box) => {
      for (let x = 0; x < 84; x += 2) {
        // Light on the side it comes from, dark behind it
        const u = x / 84, a = Math.sin(u * Math.PI) ** 1.4;
        box(x, 0, 2, 32, u < 0.52 ? `rgba(255,246,214,${(a * 0.5).toFixed(2)})` : `rgba(22,12,40,${(a * 0.55).toFixed(2)})`);
      }
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (this.wave) {
      const { front } = this, y0 = Math.round(host.me.y);
      for (let dy = -12; dy <= 12; dy++) this.solids.push({ ref: this.hump, x: front + Math.sin(dy * 0.55) * 0.25, y: y0 + dy, z: 0, w: 84, h: 33, rot: 0, flat: true, bare: true });
    }
    for (const [id, at] of this.rolled) this.tumble(id, now - at);
    for (const [id, s] of this.up) this.hang(id, s, now);
  }

  /** Over once, flat on the back, and up again. */
  private tumble(id: number, ms: number): void {
    const p = this.l.where(id), e = this.l.host.entities().get(id);
    if (!p || (id !== 0 && !e)) return;
    const look = id === 0 ? this.l.host.mySkin() : e!.skinIdx, u = Math.min(1, ms / ROLL_MS), rest = ms - ROLL_MS;
    const flat = -Math.PI / 2, rot = rest < 0 ? (-Math.PI * 2 + flat) * (1 - (1 - u) ** 2) : flat * Math.max(0, 1 - Math.max(0, rest - LIE_MS + 260) / 260);
    const z = rest < 0 ? Math.sin(u * Math.PI) * 26 : Math.cos(rot) < 0.5 ? -7 : 0;
    this.l.standing(lookSprite(this.l.host.skins, look), p.x, p.y, z, Dir.Down, 1, rest < 0, rot);
    if (rest > 0 && rest < LIE_MS - 260) for (let i = 0; i < 3; i++) {
      const a = ms * 0.006 + i * 2.1;
      this.l.board(this.star, p.x + Math.cos(a) * 0.42 + 0.3, p.y, 19 + Math.sin(a) * 4, 7, 7);
    }
  }

  private get star(): SpriteRef {
    return this.pic("star", 7, 7, (box) => {
      box(3, 0, 1, 7, "#ffe27a");
      box(0, 3, 7, 1, "#ffe27a");
      box(2, 2, 3, 3, "#fff6c8");
    });
  }

  private hang(id: number, s: Up, now: number): void {
    if (!this.near(s.x, s.y)) return;
    const ms = now - s.at, down = s.downAt ? Math.min(1, (now - s.downAt) / DROP_MS) : 0;
    const z = (Math.min(1, ms / 260) * HANG + Math.sin(now * 0.0028 + id) * 2.4) * (1 - down * down);
    const tilt = Math.sin(now * 0.0021 + id) * 0.09;
    standBygone(this.l, s.look, s.x, s.y, z, ms % 4200 < 700 ? Dir.Left : ms % 4200 < 1400 ? Dir.Right : Dir.Down, stride(now * 1.7, true), tilt);
    if (id !== 0) return;
    if (this.cirno) this.friend(s, ms, down, now);
    this.fetched(s, ms, down);
  }

  /** One is never the only one. */
  private friend(s: Up, ms: number, down: number, now: number): void {
    const i = this.l.host.skins.findIndex((k) => k.id === "cirno");
    if (i < 0 || ms < 1700) return;
    const x = s.x + 1.7, z = (Math.min(1, (ms - 1700) / 300) * (HANG - 6) + Math.sin(now * 0.0034) * 3) * (1 - down * down);
    standBygone(this.l, i, x, s.y, z, Dir.Left, stride(now * 2, true), Math.sin(now * 0.004) * 0.16);
    if (ms > 2600 && ms % 7000 < 3400) this.l.words(CIRNO[Math.floor(ms / 7000) % CIRNO.length]!, x, s.y, z + 40);
  }

  /** On a broom, with a list of things to do. */
  private fetched(s: Up, ms: number, down: number): void {
    const t = ms - REIMU_MS + 3600;
    if (t < 0) return;
    const u = Math.min(1, t / 2400), x = s.x - 1.15 - (1 - u) ** 2 * 12, z = 8 + (1 - u) * 70;
    this.l.board(this.broom, x, s.y - 0.02, z + 1, 40, 9, 0.08);
    this.l.standing("characters/reimu.png", x, s.y, z, Dir.Right, 1, false);
    if (t > 900) this.l.words(REIMU[Math.min(REIMU.length - 1, Math.floor((t - 900) / 1750))]!, x, s.y, z + 40 + down * 4);
  }

  private get broom(): SpriteRef {
    return this.pic("broom", 40, 9, (box) => {
      box(8, 3, 32, 3, "#4a2f22");
      box(9, 4, 30, 1, "#b98552");
      box(0, 0, 11, 9, "#4a2f22");
      for (let i = 0; i < 4; i++) box(1, 1 + i * 2, 9, 1, "#e0b867");
      box(9, 1, 2, 7, "#a3182f");
    });
  }
}
