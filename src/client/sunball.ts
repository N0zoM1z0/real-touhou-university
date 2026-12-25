/**
 * Pushing the sun (`shared/sunball.ts`), as it looks from next to it: day wherever it goes, sunflowers that are not sure
 * what is going on, and Okuu on top, asleep, with her feet going round. After that, up.
 */
import { campusMinute } from "../shared/campus_clock";
import { hash } from "../shared/field";
import { nightOf } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { Season, seasonNow } from "../shared/season";
import { bounce, BOUNCE_SEC, DAY_R, FLAT_MS, flowerAt, LEAN_REACH, Lie, SINK_SEC, Sun, SUN_R, WAKE_SEC } from "../shared/sunball";
import { VENT } from "../shared/sweep";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { bearing, type Outing, type OutingLender, type Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import { Solar, SUN_PX } from "./solar";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { sunrise } from "./sunrise";
import { tone } from "./tones";

const OKUU = "characters/okuu.png", ASLEEP = "characters/okuu_asleep.png";
/** As far as anything of it can be seen. */
const SEEN = 22;
const TAN_MS = 45_000;
/** The sky is kept at this until it has been seen to, and is then let go of at that. */
const DARK = 4 * 60 + 40, LIGHT = 7 * 60 + 40;
const BREAKS_SEC = 7;
/** In the vent: a hop, a bad noise, and away. */
const PLUG = 0.7, BLOW = 2.7;

const MUMBLES = ["…zzz… five more minutes…", "…is it plugged in…", "…unyu…", "…no, Orin, the OTHER lever…", "…I forgot what I was going to dream…", "…warm…", "…caution… caution…"];
const PROD = ["Okuu! OKUU!", "Good morning! It ISN'T!", "Excuse me. You are sitting on the sun.", "Fusion! FUSION!"];
const ANSWERS = ["…already up… I am already up…", "…tell it to come back tomorrow…", "…that's not my sun… mine is bigger…", "…three steps and I've forgotten why…"];
const MORNING = ["Good morning! …Is it?", "I overslept!", "What a lovely— oh. It is leaving.", "Is it noon?"];
const AGAIN = ["…never mind…", "…five more minutes…", "…must have dreamt it…"];
const HAPPY = ["Happy New Year!", "First sunrise! Nobody blink.", "Is that the SUN?", "It went up like a cork.", "I pushed that. I PUSHED that."];
const FLATTENED = ["Mmpf.", "I saw it coming. It was very bright.", "Warm. Then flat."];
const BURNT = ["Hot! HOT!", "Is it MORNING?!", "Nobody SAID there would be a sun!"];

type Phase = "rolls" | "sinks" | "alone" | "launch";
interface Nap { x: number; y: number; skin: number; awake: boolean; since: number }
interface Flat { x: number; y: number; at: number; skin: number }

const clamp = (n: number): number => Math.max(0, Math.min(1, n));

/** Her own warning, over the whole width of it, as it was the first time she went off. */
function caution(): void {
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:4;overflow:hidden";
  const band = (edge: string, way: number) => `<div style="position:absolute;left:-10%;width:120%;${edge}:12%;height:44px;transform:rotate(-2deg);background:repeating-linear-gradient(-45deg,#1b1420 0 22px,#ffc81e 22px 44px);border-block:3px solid #1b1420"><div class="cbars" style="margin:8px 0;height:28px;line-height:28px;background:#1b1420;color:#ffc81e;font:700 22px/28px ui-monospace,monospace;letter-spacing:.28em;white-space:nowrap;--way:${way}">${"CAUTION!! ".repeat(24)}</div></div>`;
  el.innerHTML = band("top", -1) + band("bottom", 1);
  document.body.append(el);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!still) for (const [i, bar] of [...el.querySelectorAll<HTMLElement>(".cbars")].entries()) bar.animate([{ textIndent: i ? "-900px" : "0px" }, { textIndent: i ? "0px" : "-900px" }], { duration: 3200 });
  el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 2600, fill: "forwards" });
  window.setTimeout(() => el.remove(), 2600);
}

export class SunView implements Outing {
  readonly solids: Solid[] = [];
  private phase: Phase | null = null;
  private x = 0;
  private y = 0;
  private up = 0;
  private heard = { x: 0, y: 0, vx: 0, vy: 0, at: -Infinity };
  /** Server clock at which this phase began. */
  private at = 0;
  private from = { x: 0, y: 0 };
  private to = { x: 0, y: 0 };
  private path: Array<{ x: number; y: number }> = [];
  private pushers = 0;
  private risen: number | null = null;
  private broke = -Infinity;
  private skyHeld = false;
  private dayR = 0;
  private readonly naps = new Map<number, Nap>();
  private readonly helpers = new Map<number, { x: number; y: number; still: number }>();
  private readonly flats = new Map<number, Flat>();
  private readonly tan = new Map<number, number>();
  private readonly flowers = new Map<string, { x: number; y: number; open: number }>();
  private solar: Solar | null = null;
  private lie: Lie | null = null;
  private lieAt = -Infinity;
  private tickAt = 0;
  private leantAt = 0;
  private leaning = false;
  private leant = 0;
  private rolled = 0;
  private line = { text: "", until: 0, next: 0 };
  private snoreAt = 0;
  private chirpAt = 0;
  private burnAt = 0;
  private thudAt = 0;
  private beat = -1;
  private prodded = 0;
  private fish = 0;
  private met = false;
  private told = false;

  constructor(private readonly l: OutingLender) {}

  private get dist(): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(this.x - host.me.x, this.y - host.me.y) : Infinity;
  }

  private sec(now: number): number {
    return this.l.host.clockSec(now) - this.at;
  }

  unit(): Going | null {
    return this.phase ? { name: "sun", text: `down. ${this.steps} tiles from its vent, ${this.pushers} leaning on it` } : null;
  }

  ails(id: number): readonly string[] {
    return this.tans(id) ? ["a tan, got at night"] : [];
  }

  tans(id: number): boolean {
    return (this.tan.get(id) ?? 0) > performance.now();
  }

  private get steps(): number {
    if (performance.now() - this.lieAt > 5000) {
      this.lieAt = performance.now();
      const { grid } = this.l.host;
      this.lie = new Lie({ open: (x, y) => grid.isWalkable(x, y), wet: (x, y) => grid.isWater(x, y) });
    }
    return Math.max(1, this.lie!.path(this.x, this.y, 1).length - 2);
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Sun.Here: {
        const fresh = this.phase === null, back = this.phase === "sinks";
        if (this.phase === "alone" || this.phase === "launch") return;
        this.heard = { x: ev.x, y: ev.y, vx: ev.tx ?? 0, vy: ev.ty ?? 0, at: now };
        this.pushers = ev.to ?? 0;
        this.phase = "rolls";
        this.at = ev.at ?? this.at;
        if (fresh || back) {
          this.x = ev.x;
          this.y = ev.y;
        }
        if (!fresh) return;
        this.risen = null;
        if (this.sec(now) < 6) window.setTimeout(() => this.rumour(), 2600);
        return;
      }
      case Sun.Nap:
        return void this.naps.set(ev.id, { x: ev.x, y: ev.y, skin: ev.skin, awake: false, since: now });
      case Sun.Help:
        if (ev.to) this.helpers.set(ev.id, { x: ev.x, y: ev.y, still: 1 });
        else this.stopHelping(ev.id);
        return;
      case Sun.Flat:
        return this.flatten(id, ev, now);
      case Sun.Sink:
        return this.begin("sinks", ev, now);
      case Sun.Alone:
        this.path = [];
        for (let i = 0; i + 1 < (ev.list?.length ?? 0); i += 2) this.path.push({ x: ev.list![i]! / 10, y: ev.list![i + 1]! / 10 });
        return this.begin("alone", ev, now);
      case Sun.Launch:
        return this.begin("launch", ev, now);
      case Sun.Up:
        this.risen = ev.at ?? host.clockSec(now);
        // Whoever has only just come in finds it where it always is
        if (host.clockSec(now) - this.risen > 3 && now - this.broke > 60_000) this.broke = now - BREAKS_SEC * 1000;
        // Seen from here it is still on its way
        if (this.phase !== "launch") this.end();
        return;
    }
  }

  private begin(p: Phase, ev: ToyEvent, now: number): void {
    const { host } = this.l;
    this.from = this.phase ? { x: this.x, y: this.y } : { x: ev.x, y: ev.y };
    this.to = { x: ev.tx ?? ev.x, y: ev.ty ?? ev.y };
    this.phase = p;
    this.at = ev.at ?? host.clockSec(now);
    this.beat = -1;
    this.line = { text: "", until: 0, next: now };
    if (this.sec(now) > 1.5) return;
    const near = clamp(1.2 - this.dist / 26);
    if (p === "sinks" && near > 0) {
      playSfx("splash", near);
      tone(5200, 900, 1.5, 0.07 * near, "sawtooth");
      tone(3400, 500, 1.9, 0.06 * near, "square", 0.1);
      this.steam(ev.x, ev.y, 22, now);
    }
    if (p !== "launch" || host.room() !== "outside") return;
    window.setTimeout(caution, PLUG * 1000);
    for (let i = 0; i < 4; i++) {
      tone(520, 940, 0.24, 0.14 * Math.max(0.4, near), "square", PLUG + i * 0.5);
      tone(940, 520, 0.24, 0.14 * Math.max(0.4, near), "square", PLUG + 0.25 + i * 0.5);
    }
  }

  private rumour(): void {
    const { host } = this.l;
    if (!this.phase || this.told || this.met || host.room() !== "outside") return;
    this.told = true;
    host.toast(`It is morning, and the sun is not up. It seems to be ${bearing(this.x - host.me.x, this.y - host.me.y)}, on the grass, with somebody asleep on it.`, 6400);
  }

  private stopHelping(id: number): void {
    const e = this.l.host.entities().get(id);
    if (this.helpers.delete(id) && e) e.moving = false;
  }

  private end(): void {
    for (const id of [...this.helpers.keys()]) this.stopHelping(id);
    this.naps.clear();
    this.phase = null;
    this.pushers = 0;
    this.leaning = this.met = this.told = false;
    this.leant = 0;
  }

  forget(): void {
    this.end();
    this.flats.clear();
    this.risen = null;
  }

  // ── Flat ──

  private flatten(id: number, ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (id === 0 && (host.carried() || host.room() !== "outside")) return;
    const e = id ? host.entities().get(id) : null;
    this.flats.set(id, { x: id ? ev.x : host.me.x, y: id ? ev.y : host.me.y, at: now, skin: id ? ev.skin : host.mySkin() });
    const near = clamp(1.1 - this.dist / 16);
    if (near > 0) {
      playSfx("headbutt", near);
      tone(300, 70, 0.4, 0.2 * near, "triangle", 0.05);
    }
    if (e?.isNpc) this.speak(e.id, "…", now, 900);
    if (id) return;
    host.settle();
    host.shake(6, 260);
    host.note("tanned");
  }

  private flatTick(now: number): void {
    const { host } = this.l;
    for (const [id, f] of this.flats) {
      const age = now - f.at, over = Math.hypot(this.x - f.x, this.y - f.y);
      if (age < 900 || (this.phase && over < SUN_R + 0.2 && age < FLAT_MS - 300)) continue;
      this.flats.delete(id);
      this.tan.set(id, now + TAN_MS);
      this.l.hop(id, now);
      if (this.dist < 16) playSfx("boing", clamp(1.2 - this.dist / 16));
      if (id) {
        this.speak(id, FLATTENED[id % FLATTENED.length]!, now, 2600);
        continue;
      }
      // Still under it: out by the side
      if (this.phase && over < SUN_R + 0.2) {
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4, p = { x: Math.round(this.x + Math.cos(a) * 2.6), y: Math.round(this.y + Math.sin(a) * 2.2) };
          if (host.isFree(p.x, p.y) && host.elsewhere(p.x, p.y)) break;
        }
      }
      host.toast("You have been run over by the sun. You have a tan now, apart from round the eyes.", 4600);
    }
  }

  inside(id: number): boolean {
    return this.flats.has(id) || (this.naps.has(id) && !this.naps.get(id)!.awake);
  }

  holds(): boolean {
    return this.flats.has(0);
  }

  // ── Leaning ──

  pulls(): boolean {
    return this.phase === "rolls" && !this.flats.has(0) && this.dist < (this.leaning ? 4 : 3.4) && !this.l.host.carried();
  }

  occupied(): boolean {
    return this.leaning;
  }

  /** What keeps us out of it, and what we do to it. */
  private push(now: number, dt: number): void {
    const { host } = this.l, { me } = host;
    const was = this.leaning;
    this.leaning = false;
    if (this.pulls()) {
      const dx = me.x - this.x, dy = me.y - this.y, d = Math.hypot(dx, dy * 1.45) || 1, deep = SUN_R + 0.42 - d;
      // Unless it is coming. Then there is nothing to be done
      const v = Math.hypot(this.heard.vx, this.heard.vy), doomed = v > 0.4 && (dx * this.heard.vx + dy * this.heard.vy) / (v * (Math.hypot(dx, dy) || 1)) > 0.45 && !this.tans(0);
      if (deep > 0 && !doomed && host.onFoot()) {
        const n = Math.hypot(dx, dy) || 1, k = Math.min(60, 22 + deep * 90) * dt;
        host.tug((dx / n) * k + this.heard.vx * dt * 3, (dy / n) * k + this.heard.vy * dt * 3, false);
      }
      const go = host.intent(), g = Math.hypot(go.x, go.y), r = Math.hypot(dx, dy) || 1;
      if (g > 0.3 && r < LEAN_REACH && (-dx * go.x - dy * go.y) / (r * g) > 0.2) {
        this.leaning = true;
        this.leant += dt;
        // Straight behind it, or one slips round the side
        const gx = go.x / g, gy = go.y / g, ox = this.x - gx * (SUN_R + 0.4) - me.x, oy = this.y - gy * 1.3 - me.y, along = ox * gx + oy * gy;
        host.tug((ox - gx * along) * 22 * dt, (oy - gy * along) * 22 * dt, false);
        if (now - this.leantAt > 240 || !was) {
          this.leantAt = now;
          host.send({ k: "sun", x: me.x, y: me.y, a: Sun.Lean, tx: Math.round((go.x / g) * 100) / 100, ty: Math.round((go.y / g) * 100) / 100 });
        }
      }
    }
    if (was && !this.leaning && this.phase === "rolls") host.send({ k: "sun", x: me.x, y: me.y, a: Sun.Lean, tx: 0, ty: 0 });
  }

  label(): string | null {
    return this.phase === "rolls" && this.dist < 3.2 && this.l.host.free() && !this.flats.has(0) ? "Wake her" : null;
  }

  use(now: number): boolean {
    if (!this.label()) return false;
    const n = this.prodded++;
    this.l.host.say(PROD[n % PROD.length]!, 1800);
    this.line = { text: ANSWERS[n % ANSWERS.length]!, until: now + 4200, next: now + 9000 };
    playSfx("talk");
    return true;
  }

  slip(now: number): string | null {
    const { host } = this.l, d = this.dist;
    if (!this.phase || host.room() !== "outside" || d > 60) return null;
    if (this.phase === "launch") return this.sec(now) < BLOW ? "CAUTION! CAUTION!" : null;
    if (this.phase === "sinks") return "It has gone out.";
    if (this.phase === "alone") return "She has woken up. Stand back.";
    if (d > 9) return `The sun is ${bearing(this.x - host.me.x, this.y - host.me.y)}`;
    return this.leaning ? `${this.steps} to the vent, ${bearing(VENT.x - this.x, VENT.y - this.y).replace(/^\d+ steps /, "")}` : "Lean on it and it rolls. Her vent is " + bearing(VENT.x - this.x, VENT.y - this.y);
  }

  // ── From moment to moment ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, dt = Math.min(0.1, Math.max(0, (now - this.tickAt) / 1000));
    this.tickAt = now;
    const on = seasonNow() === Season.NewYear;
    if (!on && this.phase) this.forget();
    this.sky(now, on);
    if (this.phase) this.move(now, dt);
    if (!this.phase || !outdoors) {
      this.leaning = false;
      this.dayR = this.phase ? DAY_R : 0;
      this.flatTick(now);
      host.daylight(null);
      return;
    }
    this.push(now, dt);
    this.flatTick(now);
    host.daylight(this.dayR > 0.3 ? { x: this.x, y: this.y, z: this.up + SUN_PX, r: this.dayR } : null);
    if (this.dist > SEEN) return;
    this.walkers(dt);
    this.sleepers(now);
    this.noises(now);
    if (!this.met && this.dist < 7 && this.phase === "rolls") {
      this.met = true;
      host.toast("That is the sun. The one on top is Utsuho, who is supposed to be looking after it. Walk into it and it rolls.", 6400);
    }
  }

  private sky(now: number, on: boolean): void {
    const { host } = this.l, m = campusMinute(host.clockSec(now));
    if (this.risen !== null && nightOf(this.risen) !== nightOf(host.clockSec(now))) this.risen = null;
    if (this.l.busyNight()) return void (this.skyHeld = false);
    let want: number | null = null;
    const up = (now - this.broke) / 1000;
    if (on && m < LIGHT) {
      if (up < BREAKS_SEC) want = DARK + (LIGHT - DARK) * clamp(up / BREAKS_SEC);
      else if (this.risen !== null) want = LIGHT;
      else if (m > DARK) want = DARK;
    }
    if (want === null && !this.skyHeld) return;
    this.skyHeld = want !== null;
    host.sky(want);
  }

  private move(now: number, dt: number): void {
    const t = this.sec(now), ox = this.x, oy = this.y;
    let day = DAY_R;
    this.up = 0;
    if (this.phase === "rolls") {
      const { heard } = this, age = Math.min(0.4, (now - heard.at) / 1000), k = 1 - Math.exp(-dt * 9);
      this.x += heard.vx * dt + (heard.x + heard.vx * age - this.x) * k;
      this.y += heard.vy * dt + (heard.y + heard.vy * age - this.y) * k;
    } else if (this.phase === "sinks") {
      const back = t > SINK_SEC - 0.75;
      Object.assign(this, back ? this.to : this.from);
      this.up = back ? -SUN_PX * 2 * (1 - clamp((t - SINK_SEC + 0.75) / 0.5)) ** 2 : -SUN_PX * 2.1 * clamp(t / 0.6) ** 2;
      day = back ? DAY_R * clamp((t - SINK_SEC + 0.7) / 0.6) : DAY_R * (1 - clamp(t / 0.45));
      if (back && this.beat < 0) {
        this.beat = 0;
        this.fish = now + 9000;
        if (this.dist < SEEN) {
          playSfx("splash");
          playSfx("boing", 0.6);
          this.steam(this.x, this.y, 14, now);
        }
      }
    } else if (this.phase === "alone") {
      const u = (t - WAKE_SEC) / BOUNCE_SEC;
      if (u > 0) {
        const p = bounce(this.path, u), n = Math.floor(clamp(u) * (this.path.length - 1));
        this.x = p.x;
        this.y = p.y;
        this.up = p.z * 74;
        if (n !== this.beat) {
          this.beat = n;
          if (this.dist < SEEN) {
            playSfx("taiko", clamp(1.2 - this.dist / SEEN));
            playSfx("boing", clamp(0.9 - this.dist / SEEN));
            this.l.host.shake(Math.max(1, 6 - this.dist * 0.4), 200);
            this.steam(this.x, this.y, 6, now);
          }
        }
      }
    } else if (this.phase === "launch") {
      const u = clamp(t / PLUG);
      this.x = this.from.x + (VENT.x - this.from.x) * u;
      this.y = this.from.y + (VENT.y - this.from.y) * u;
      this.up = Math.sin(u * Math.PI) * 26;
      if (t > PLUG) this.up = Math.abs(Math.sin(t * 34)) * 5 * clamp((t - PLUG) / 1.6);
      if (t > BLOW) {
        const s = t - BLOW;
        this.up = 520 * s * s + 160 * s;
        day = DAY_R + s * 34;
      }
      this.blast(now, t);
      if (t > BLOW + BREAKS_SEC) return this.end();
    }
    this.dayR = day * (1 + Math.sin(now * 0.0021) * 0.015);
    if (Math.abs(this.x - ox) < 2 && Math.abs(this.y - oy) < 2) {
      (this.solar ??= new Solar()).roll(this.x - ox, this.y - oy, SUN_R);
      this.rolled += Math.hypot(this.x - ox, this.y - oy);
    }
  }

  /** Beats of the launch: it lands, it gets worse, it goes. */
  private blast(now: number, t: number): void {
    const { host } = this.l, step = t < PLUG ? 0 : t < BLOW ? 1 + Math.floor((t - PLUG) / 0.4) : 20;
    if (step === this.beat) return;
    const was = this.beat;
    this.beat = step;
    if (step === 0 || was > step) return;
    const near = clamp(1.3 - this.dist / 30);
    if (step < 20) {
      if (step === 1) playSfx("land", near);
      host.shake((1 + step * 1.1) * near, 420);
      tone(46 + step * 7, 40, 0.42, 0.34 * near, "sawtooth");
      return this.steam(VENT.x, VENT.y, 3 + step, now);
    }
    if (t > BLOW + 1.5) return;
    this.broke = now;
    if (host.room() !== "outside") return host.toast("Something goes up outside. All the curtains light up at once. Happy New Year.", 5200);
    const { me } = host;
    playSfx("catapult");
    playSfx("gong");
    playSfx("taiko");
    host.shake(5 + near * 9, 900);
    this.geyser(now);
    window.setTimeout(sunrise, 500);
    if (this.leant > 1.5) host.note("sunpush");
    host.toast(this.leant > 1.5 ? "Up it goes. You have pushed the sun up yourself, and will be insufferable about it until spring. Happy New Year!" : "The sun is up. It is a little late, and slightly dented. Happy New Year!", 6400);
    window.setTimeout(() => host.toast("Reimu: “First shrine visit of the year? The box is over there. It has been dusted.”", 5600), 9500);
    for (let i = 0; i < 9; i++) window.setTimeout(() => host.fireworks(me.x - 5 + ((i * 3) % 10), me.y + 3 + (i % 3) * 1.5, i % 4), 1700 + i * 620);
    window.setTimeout(() => this.l.react(me.x, me.y, 14, 6, HAPPY, performance.now()), 900);
    if (this.dist < 6) window.setTimeout(() => host.photo("First sunrise", "It went up like a cork. She is still on it.", 1.8), 90);
    if (Math.hypot(me.x - VENT.x, me.y - VENT.y) > 2.7 || !host.free()) return;
    for (let i = 0; i < 20; i++) {
      const a = hash(i, Math.floor(now)) * Math.PI * 2, p = { x: Math.round(VENT.x + Math.cos(a) * 5), y: Math.round(VENT.y + Math.sin(a) * 4) };
      if (!host.isFree(p.x, p.y)) continue;
      host.settle();
      return void host.transport.throwPlayer(Flight.Geyser, me.x, me.y, p.x, p.y, host.grid, now);
    }
  }

  /** They are being moved, and ought to look as if they were working. */
  private walkers(dt: number): void {
    for (const [id, w] of this.helpers) {
      const e = this.l.host.entities().get(id);
      if (!e) continue;
      const quick = Math.hypot(e.x - w.x, e.y - w.y) > 0.12 * dt;
      w.still = quick ? 0 : w.still + dt;
      e.moving = w.still < 0.2;
      w.x = e.x;
      w.y = e.y;
    }
  }

  private speak(id: number, text: string, now: number, ms: number): void {
    const e = this.l.host.entities().get(id);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  private sleepers(now: number): void {
    for (const [id, n] of this.naps) {
      const d = Math.hypot(n.x - this.x, n.y - this.y) + (this.dayR < 2 ? 99 : 0), light = d < (n.awake ? DAY_R * 0.75 : DAY_R * 0.6);
      if (light === n.awake || now - n.since < 1200) continue;
      n.awake = light;
      n.since = now;
      if (light) {
        this.l.hop(id, now);
        this.speak(id, MORNING[id % MORNING.length]!, now, 3000);
        if (this.dist < 12) tone(700, 1250, 0.13, 0.1, "triangle");
      } else this.speak(id, AGAIN[id % AGAIN.length]!, now, 1600);
    }
  }

  private noises(now: number): void {
    const near = clamp(1.15 - this.dist / 15), { host } = this.l;
    if (now > this.line.next && this.phase === "rolls") this.line = { text: MUMBLES[Math.floor(hash(Math.floor(now / 1000), 5) * MUMBLES.length)]!, until: now + 3000, next: now + 9500 };
    if (near <= 0) return;
    const v = Math.hypot(this.heard.vx, this.heard.vy);
    if (this.phase === "rolls" && v > 0.15 && now - this.thudAt > 340 - v * 90) {
      this.thudAt = now;
      tone(74 + v * 14, 48, 0.2, 0.2 * near, "sine");
    }
    if (this.phase === "rolls" && now - this.snoreAt > 3400) {
      this.snoreAt = now;
      tone(92, 128, 0.85, 0.09 * near, "sawtooth");
      tone(1050, 620, 0.9, 0.05 * near, "sine", 1.15);
    }
    // For whoever sings when it gets light, it has got light
    if (this.dayR > 5 && now - this.chirpAt > 2300) {
      this.chirpAt = now + hash(Math.floor(now), 2) * 1600;
      for (let i = 0; i < 3; i++) tone(2300 + i * 260, 2900 - i * 90, 0.07, 0.035 * near, "sine", i * 0.11);
    }
    if (now < this.burnAt || this.dayR < 4) return;
    this.burnAt = now + 1300;
    // Two people on this campus are better off without
    const skins = host.skins;
    const hurt = (skin: number, x: number, y: number) => /^(remilia|flandre)$/.test(skins[skin]?.id ?? "") && Math.hypot(x - this.x, y - this.y) < DAY_R * 0.7;
    if (hurt(host.mySkin(), host.me.x, host.me.y)) {
      this.smoke(host.me.x, host.me.y, now);
      if (now > host.me.chatUntil) host.say(BURNT[Math.floor(now / 5000) % BURNT.length]!, 1800);
    }
    for (const e of host.entities().values()) if (hurt(e.skinIdx, e.x, e.y)) {
      this.smoke(e.x, e.y, now);
      if (e.isNpc && now > e.chatUntil + 5000) this.speak(e.id, BURNT[e.id % BURNT.length]!, now, 2200);
    }
  }

  // ── Pictures ──

  private puffRef: SpriteRef | null = null;
  private get puff(): SpriteRef {
    return (this.puffRef ??= this.l.art(16, 14, (box) => {
      box(4, 1, 7, 12, "#d6cfe0");
      box(1, 4, 14, 7, "#d6cfe0");
      box(2, 3, 11, 8, "#f6f2fb");
      box(4, 2, 6, 10, "#f6f2fb");
      box(4, 4, 5, 3, "#ffffff");
    }));
  }

  private steam(x: number, y: number, n: number, now: number): void {
    const { puff } = this;
    this.l.addFx(1500, now, (u, _sec, put) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, far = (0.5 + (i % 4) * 0.4) * (0.5 + u), s = 14 + (i % 4) * 7 + u * 16;
        put(puff, x + Math.cos(a) * far, y + Math.sin(a) * far * 0.6, 8 + u * (46 + (i % 5) * 16), s, s * 0.88, 0, (1 - u) * 0.9);
      }
    });
  }

  private smoke(x: number, y: number, now: number): void {
    const { puff } = this;
    this.l.addFx(1200, now, (u, _sec, put) => {
      for (let i = 0; i < 3; i++) put(puff, x - 0.2 + i * 0.2, y, 34 + u * (26 + i * 9), 7 + u * 9, 6 + u * 8, 0, (1 - u) * 0.85);
    });
  }

  private jetRef: SpriteRef | null = null;
  private geyser(now: number): void {
    const jet = (this.jetRef ??= this.l.art(34, 32, (box) => {
      box(2, 0, 30, 32, "#ff9a2c");
      box(5, 0, 24, 32, "#ffd36a");
      box(9, 0, 16, 32, "#fff3c4");
      box(13, 0, 8, 32, "#ffffff");
      for (let y = 0; y < 32; y += 8) {
        box(0, y + 2, 5, 4, "#ff9a2c");
        box(29, y + 6, 5, 4, "#ff9a2c");
        box(8, y, 3, 5, "#ffffff");
        box(24, y + 4, 3, 4, "#ffffff");
      }
    })), { puff } = this;
    this.l.addFx(2600, now, (u, sec, put) => {
      const tall = Math.min(13, sec * 26), thin = u > 0.6 ? 1 - (u - 0.6) / 0.4 : 1;
      for (let i = 0; i < tall; i++) put(jet, VENT.x + Math.sin(sec * 30 + i) * 0.04, VENT.y, i * 31 + ((sec * 220) % 31) - 8, (34 + Math.sin(sec * 24 + i * 1.7) * 5) * thin, 33, 0, 0.94);
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4, s = 22 + (i % 4) * 9 + u * 22;
        put(puff, VENT.x + Math.cos(a) * (0.8 + u * 3.4), VENT.y + Math.sin(a) * (0.5 + u * 2), 10 + (i % 3) * 8 + u * 22, s, s * 0.86, 0, (1 - u) * 0.95);
      }
    });
  }

  private zRef: SpriteRef | null = null;
  private get zed(): SpriteRef {
    return (this.zRef ??= this.l.art(9, 9, (box) => {
      box(0, 0, 9, 9, "#241b3a");
      box(1, 1, 7, 2, "#ffffff");
      box(5, 3, 2, 1, "#ffffff");
      box(4, 4, 2, 1, "#ffffff");
      box(2, 5, 2, 1, "#ffffff");
      box(1, 6, 7, 2, "#ffffff");
      box(0, 3, 4, 2, "#241b3a");
    }));
  }

  private bubbleRef: SpriteRef | null = null;
  /** There is a tradition as to how one can tell that somebody is really asleep. */
  private get bubble(): SpriteRef {
    return (this.bubbleRef ??= this.l.art(14, 14, (box) => {
      for (const [y, a, w] of [[0, 4, 6], [1, 2, 10], [2, 1, 12], [3, 1, 12], [4, 0, 14], [5, 0, 14], [6, 0, 14], [7, 0, 14], [8, 0, 14], [9, 0, 14], [10, 1, 12], [11, 1, 12], [12, 2, 10], [13, 4, 6]] as const) box(a, y, w, 1, "#4d7fae");
      for (const [y, a, w] of [[1, 4, 6], [2, 3, 8], [3, 2, 10], [4, 1, 12], [5, 1, 12], [6, 1, 12], [7, 1, 12], [8, 1, 12], [9, 1, 12], [10, 2, 10], [11, 3, 8], [12, 4, 6]] as const) box(a, y, w, 1, "#c9ecff");
      box(3, 3, 4, 2, "#ffffff");
      box(3, 5, 2, 2, "#ffffff");
      box(9, 9, 2, 2, "#8fc4ea");
    }));
  }

  private fishRef: SpriteRef | null = null;
  private get carp(): SpriteRef {
    return (this.fishRef ??= this.l.art(16, 8, (box) => {
      box(3, 0, 9, 8, "#241b3a");
      box(1, 1, 13, 6, "#241b3a");
      box(12, 0, 4, 8, "#241b3a");
      box(2, 2, 11, 4, "#f2f0ea");
      box(4, 1, 7, 6, "#f2f0ea");
      box(5, 1, 4, 3, "#ee5a2a");
      box(13, 1, 2, 2, "#ee5a2a");
      box(13, 5, 2, 2, "#ee5a2a");
      box(3, 3, 1, 1, "#241b3a");
    }));
  }

  private readonly heads: Array<SpriteRef | null> = [null, null, null];
  /** Looking left, at us, and right. */
  private flower(way: number): SpriteRef {
    return (this.heads[way] ??= this.l.art(15, 26, (box) => {
      const o = (way - 1) * 2;
      box(6, 11, 3, 15, "#1f4a24");
      box(7, 11, 1, 15, "#5fae3c");
      box(2, 18, 5, 4, "#1f4a24");
      box(3, 19, 4, 2, "#5fae3c");
      box(8, 15, 5, 4, "#1f4a24");
      box(8, 16, 4, 2, "#5fae3c");
      box(4, 0, 7, 13, "#7a3f0c");
      box(1, 3, 13, 7, "#7a3f0c");
      box(2, 1, 11, 11, "#7a3f0c");
      box(5, 1, 5, 11, "#ffc81e");
      box(2, 4, 11, 5, "#ffc81e");
      box(3, 2, 9, 9, "#ffc81e");
      box(4, 2, 2, 2, "#ffe884");
      box(8, 2, 3, 2, "#ffe884");
      box(5 + o, 4, 5, 5, "#5a2f10");
      box(6 + o, 5, 3, 3, "#8a4f1c");
    }));
  }

  private garden(now: number): void {
    const { host } = this.l, step = 0.04, r = DAY_R - 0.6, open = this.dayR > 3;
    const cx = Math.round(this.x), cy = Math.round(this.y);
    if (open) for (let dx = -7; dx <= 7; dx++) for (let dy = -6; dy <= 6; dy++) {
      const x = cx + dx, y = cy + dy, key = `${x},${y}`;
      if (this.flowers.has(key) || !flowerAt(x, y, "GFYC".includes(host.tileCode(x, y))) || !host.isFree(x, y) || "HVABR".includes(host.tileCode(x, y))) continue;
      this.flowers.set(key, { x, y, open: 0 });
    }
    for (const [key, f] of this.flowers) {
      const dx = this.x - f.x, dy = this.y - f.y, d = Math.hypot(dx, dy * 1.2), want = open && d < r && d > SUN_R + 0.35 ? 1 : 0;
      f.open = clamp(f.open + (want ? step : d < SUN_R + 0.35 ? -step * 5 : -step));
      if (f.open <= 0) {
        if (!want) this.flowers.delete(key);
        continue;
      }
      const e = f.open, up = e * e * (3 - 2 * e) + Math.sin(e * Math.PI) * 0.16, sway = Math.sin(now * 0.002 + f.x * 2) * 0.05;
      this.solids.push({ ref: this.flower(dx < -1.4 ? 0 : dx > 1.4 ? 2 : 1), x: f.x + (hash(f.x, f.y) - 0.5) * 0.5, y: f.y, z: 13 * up, w: 15 * Math.min(1, 0.4 + up * 0.6), h: 26 * up, rot: sway + Math.max(-0.16, Math.min(0.16, dx * 0.03)), bare: true });
    }
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    for (const [id, f] of this.flats) {
      const age = (now - f.at) / 1000, ref = slice(this.l, lookSprite(host.skins, f.skin), Dir.Down, 1), h = 32 - 26 * clamp(age / 0.12);
      if (ref) this.solids.push({ ref, x: f.x, y: f.y, z: h / 2, w: 32 + (32 - h) * 0.4, h, rot: 0, bare: h < 20 });
      if (id === 0 && age > 1) continue;
    }
    if (!this.phase || this.up > 1500 || this.dist > SEEN + (this.phase === "launch" ? 14 : 0)) return void this.flowers.clear();
    for (const [id, n] of this.naps) {
      if (n.awake) continue;
      const ref = slice(this.l, lookSprite(host.skins, n.skin), Dir.Down, 1), breath = Math.sin(now * 0.0022 + id) * 0.5;
      if (ref) this.solids.push({ ref, x: n.x, y: n.y, z: 9 + breath, w: 32, h: 32, rot: id & 1 ? Math.PI / 2 : -Math.PI / 2 });
      this.zeds(n.x + (id & 1 ? 0.4 : -0.4), n.y, 20, now + id * 377, 0.8);
    }
    this.garden(now);
    this.sun(now);
  }

  private zeds(x: number, y: number, z: number, now: number, k: number): void {
    for (let i = 0; i < 2; i++) {
      const u = ((now / 2400 + i * 0.5) % 1), s = (5 + u * 6) * k;
      this.l.board(this.zed, x + Math.sin(u * 7) * 0.12 + u * 0.35, y, z + u * 26, s, s, Math.sin(u * 6) * 0.2, Math.min(1, (1 - u) * 2.4));
    }
  }

  private sun(now: number): void {
    const { host } = this.l, { me } = host, t = this.sec(now), solar = (this.solar ??= new Solar());
    const hot = this.phase === "launch" && t > PLUG;
    solar.paint(now, hot ? 2.2 : this.phase === "sinks" ? 0.4 : 1);
    const { ref } = solar, size = ref.w;
    const dx = me.x - this.x, dy = me.y - this.y, behind = Math.abs(dx) < 1.4 && dy > 0.1 && dy < 3 && this.phase === "rolls";
    const fat = hot && t < BLOW ? 1 + Math.sin(t * 30) * 0.035 * clamp(t - PLUG) : 1;
    // Only what is above the water
    const under = Math.max(0, Math.min(size - 9, -this.up));
    if (this.phase === "sinks" && under > size - 12) return;
    const cut: SpriteRef = under > 0 ? { ...ref, h: size - 8 - under } : ref;
    this.solids.push({ ref: cut, x: this.x, y: this.y, z: under > 0 ? cut.h / 2 : this.up + SUN_PX - 1, w: size * fat, h: cut.h / fat, rot: 0, alpha: behind ? 0.72 : 1, bare: this.up !== 0 });
    this.okuu(now, t);
  }

  private okuu(now: number, t: number): void {
    const awake = this.phase === "launch" || (this.phase === "alone" && t > 0.35), v = Math.hypot(this.heard.vx, this.heard.vy);
    const runs = this.phase === "rolls" ? v > 0.12 : this.phase !== "sinks" && t > WAKE_SEC;
    const step = runs ? (Math.floor(this.rolled * 5) & 1 ? 2 : 0) : 1, dir = awake && runs ? Dir.Left : Dir.Down;
    const top = this.up + SUN_PX * 2 - 3, nod = awake ? 0 : Math.sin(now * 0.0019) * 0.09 + (this.phase === "rolls" ? this.heard.vx * 0.05 : 0);
    if (top < 6) return;
    const body = slice(this.l, awake ? OKUU : ASLEEP, dir, step), up = awake && !runs ? Math.abs(Math.sin(t * 11)) * 5 : 0;
    if (body) this.solids.push({ ref: body, x: this.x, y: this.y - 0.03, z: top + 15 + up, w: 32, h: 32, rot: nod, bare: true });
    if (now < this.fish) this.solids.push({ ref: this.carp, x: this.x, y: this.y - 0.05, z: top + 34 + Math.abs(Math.sin(now * 0.02)) * (Math.floor(now / 700) % 3 === 0 ? 3 : 0), w: 16, h: 8, rot: Math.sin(now * 0.03) * 0.12, bare: true });
    const say = (text: string) => this.l.words(text, this.x, this.y, top + 40);
    if (awake) {
      if (this.phase === "launch") return void (t < BLOW + 0.5 && t > PLUG && say(Math.floor(t * 2.4) & 1 ? "CAUTION!" : "CAUTION! CAUTION!"));
      if (t < WAKE_SEC) say(t < 1.1 ? "Unyu? …Why is it dark?" : "…Oh no. Oh no oh no.");
      else say(Math.floor((t - WAKE_SEC) / 1.8) & 1 ? "How does one STEER this?" : "I'M UP! IT'S UP! NEARLY!");
      return;
    }
    if (now < this.line.until) say(this.line.text);
    else this.zeds(this.x + 0.5, this.y - 0.05, top + 26, now, 1.15);
    const b = 3 + 11 * (0.5 - 0.5 * Math.cos(now * 0.00185));
    this.solids.push({ ref: this.bubble, x: this.x + 0.09 + b / 64, y: this.y - 0.06, z: top + 17 - b * 0.15, w: b, h: b, rot: 0, bare: true });
  }
}
