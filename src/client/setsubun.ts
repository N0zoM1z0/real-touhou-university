/** Setsubun (`shared/setsubun.ts`), as seen from behind a box of beans. */
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { Season, seasonNow } from "../shared/season";
import { Bean, BEAN_STAND, beansOn, bulk, FLIGHT_MS, FULL, IMP_REACH, impAt, IMP_SEC, IMPS, ONI_HOME, ONI_ID, SLEEP_SEC, STAND_REACH, THROW_MS, THROW_RANGE } from "../shared/setsubun";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const SUIKA = "characters/suika.png";
const NOM = ["Nom.", "More!", "These are good.", "Ow! …Oh. Snacks.", "Is there salt?", "Again! In the mouth this time!", "I am being driven out so *well*.", "Mmf.", "Who said out? I heard OUT TO LUNCH."];
const BIG = ["Has the shrine always been this small?", "Hello, down there!", "One more. I can always manage one more.", "Is it me, or is everybody shrinking?"];
const HIT = ["Ow! I am not an oni!", "In here is LUCK. Out THERE is oni.", "That went down my collar.", "Do I look like I have horns?", "…These are not bad.", "Excuse me!"];
const SEEN = ["Stop FEEDING her!", "It's working! It is not working!", "She has got BIGGER.", "That is not how this is supposed to go.", "Reimu is going to be so cross.", "Oni out! Oni OUT!"];
const BURST = ["There are EIGHT of them!", "Catch them! They have the luck!", "Not in the rice!", "Suika! Put yourself back together!"];
const TINY = ["Hee hee!", "Can't catch me!", "Hic!", "Wrong one!"];

export class SetsubunView implements Outing {
  readonly solids: Solid[] = [];
  private x: number = ONI_HOME.x;
  private y: number = ONI_HOME.y;
  private heard: { x: number; y: number; at: number } = { x: this.x, y: this.y, at: -Infinity };
  private dir = Dir.Down;
  private moving = false;
  private eaten = 0;
  /** What the picture is at, which takes a moment. */
  private size = 1;
  private ateAt = -Infinity;
  private line = "";
  private lineUntil = 0;
  private lines = 0;
  /** Handfuls we have, and how many she has had of ours. */
  private box = 0;
  private fed = 0;
  private threwAt = 0;
  private shouts = 0;
  private full: { seed: number; at: number; x: number; y: number; caught: number } | null = null;
  private readonly askedFor = new Map<number, number>();
  private mine = 0;
  private woken = false;
  private frameAt = 0;
  private stepAt = 0;
  private told = false;

  constructor(private readonly l: OutingLender) {}

  /** Tiles from here. */
  private from(x: number, y: number): number {
    const { me } = this.l.host;
    return Math.hypot(me.x - x, me.y - y);
  }

  private get about(): boolean {
    return performance.now() - this.heard.at < 4000;
  }

  private says(text: string, now: number, ms = 2200): void {
    this.line = text;
    this.lineUntil = now + ms;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const mine = ev.id === host.myId();
    const near = host.room() === "outside" && this.from(ev.x, ev.y) < 16;
    switch (ev.a) {
      case Bean.Box:
        if (!mine) return;
        this.box = ev.to ?? 0;
        playSfx("coin");
        return host.toast("A box of roasted beans. Throw them with X and shout. At the oni, ideally. When you are done, eat one for every year of your life. Remilia has been at it since breakfast.", 7000);
      case Bean.Throw:
        return this.flung(ev, mine, near, now);
      case Bean.Oni:
        if (!this.about) {
          this.x = ev.x;
          this.y = ev.y;
        }
        this.heard = { x: ev.x, y: ev.y, at: now };
        this.eaten = ev.to ?? 0;
        return;
      case Bean.Full: {
        const fresh = !this.full;
        this.full = { seed: ev.to ?? 0, at: ev.at ?? 0, x: ev.x, y: ev.y, caught: ev.tx ?? 0 };
        this.heard = { x: ev.x, y: ev.y, at: now };
        if (!fresh) return;
        this.x = ev.x;
        this.y = ev.y;
        this.eaten = FULL;
        this.woken = host.clockSec(now) - this.full.at > SLEEP_SEC + 1;
        this.mine = 0;
        this.askedFor.clear();
        if (!near || this.woken) return;
        playSfx("land");
        host.shake(7, 420);
        this.l.react(ev.x, ev.y, 9, 4, SEEN, now);
        if (this.fed >= 5) host.note("oni");
        return host.toast("“I have been driven out,” says Suika, very pleased, and falls over.", 4200);
      }
      case Bean.Catch: {
        const f = this.full;
        const i = ev.to ?? 0;
        if (!f || f.caught & (1 << i)) return;
        const at = impAt(f.x, f.y, f.seed, i, host.clockSec(now) - f.at - SLEEP_SEC);
        f.caught |= 1 << i;
        this.puffs(at.x, at.y, 5, now);
        if (near) playSfx("catch");
        if (mine) {
          this.mine++;
          host.toast(`She says “fair enough” and gives you a lucky bean.${this.mine > 1 ? ` That makes ${this.mine}.` : ""}`, 2800);
        }
        if ((ev.tx ?? 0) >= IMPS && near) host.toast(`All eight. Luck in!${this.mine ? ` ${this.mine} of it is yours.` : ""}`, 4200);
        return;
      }
      case Bean.Over:
        this.puffs(this.x, this.y, 8, now);
        this.full = null;
        this.eaten = this.fed = 0;
        this.size = 1;
        this.x = ONI_HOME.x;
        this.y = ONI_HOME.y;
        this.heard.at = -Infinity;
        if (seasonNow() !== Season.Setsubun || !beansOn(host.clockSec(now))) this.box = 0;
    }
  }

  private flung(ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    const { host } = this.l;
    const tx = ev.tx ?? ev.x, ty = ev.ty ?? ev.y, oni = ev.to === ONI_ID;
    if (mine) {
      this.box = Math.max(0, this.box - 1);
      if (oni) this.fed++;
      if (this.box === 0) host.toast("That was the last of the box. There is another one on the stand by the shrine.", 3600);
    } else if (near) this.l.hop(ev.id, now);
    if (!near) return;
    playSfx("step");
    const top = oni ? 24 * this.size : 14;
    const ref = this.bean;
    this.l.addFx(FLIGHT_MS + 260, now, (u, _s, put) => {
      const t = (u * (FLIGHT_MS + 260)) / FLIGHT_MS;
      for (let i = 0; i < 7; i++) {
        const k = Math.min(1, t * (0.9 + (i % 3) * 0.08)), wide = (((i * 5) % 7) - 3) * 0.09 * k;
        // Whatever she does not catch bounces
        if (t > 1 && oni && i % 3) continue;
        const after = Math.max(0, t - 1) * 2;
        put(ref, ev.x + (tx - ev.x) * k + wide * (1 + after), ev.y + (ty - ev.y) * k + wide * 0.4, 18 + (top - 18) * k + Math.sin(k * Math.PI) * 16 - after * after * 20 + after * 8, 4, 4);
      }
    });
    window.setTimeout(() => this.landed(ev, tx, ty, oni), FLIGHT_MS);
  }

  private landed(ev: ToyEvent, tx: number, ty: number, oni: boolean): void {
    const now = performance.now();
    const { host } = this.l;
    if (oni) {
      this.ateAt = now;
      if (now > this.lineUntil && this.lines++ % 3 === 0) this.says(this.eaten > FULL * 0.6 && this.lines % 2 ? BIG[this.lines % BIG.length]! : NOM[this.lines % NOM.length]!, now);
      if (this.eaten > 9 && this.lines % 5 === 0) this.l.react(tx, ty, 8, 1, SEEN, now);
      return playSfx("chat");
    }
    if (!ev.to) return;
    if (ev.to === host.myId()) {
      this.l.hop(0, now);
      return host.toast("Beans! You have been driven out. It is meant kindly.", 2600);
    }
    this.l.hop(ev.to, now);
    const e = host.entities().get(ev.to);
    if (!e?.isNpc || now < e.chatUntil) return;
    e.chatText = HIT[(ev.to + this.lines++) % HIT.length]!;
    e.chatUntil = now + 2600;
  }

  // ── The key ──

  label(): string | null {
    const { host } = this.l;
    if (!host.free()) return null;
    if (this.box > 0) return `Throw beans (${this.box})`;
    return this.about && this.from(BEAN_STAND.x, BEAN_STAND.y) <= STAND_REACH - 0.2 ? "Take a box of beans" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    const { me } = host;
    if (this.box <= 0) {
      host.send({ k: "bean", x: me.x, y: me.y, a: Bean.Box });
      return true;
    }
    if (now - this.threwAt < THROW_MS + 40) return true;
    this.threwAt = now;
    host.send({ k: "bean", x: me.x, y: me.y, a: Bean.Throw, to: this.heading() });
    this.l.hop(0, now);
    host.say(this.shouts++ % 3 === 2 ? "Fuku wa uchi!" : "Oni wa soto!", 1100);
    return true;
  }

  /** Where the keys point; else at her, if she is about; else straight ahead. */
  private heading(): number {
    const { host } = this.l;
    const keys = host.intent();
    if (keys.x || keys.y) return headingOf(keys.x, keys.y);
    const { dir } = host.me;
    const fx = dir === Dir.Left ? -1 : dir === Dir.Right ? 1 : 0, fy = dir === Dir.Down ? -1 : dir === Dir.Up ? 1 : 0;
    const dx = this.x - host.me.x, dy = this.y - host.me.y, d = Math.hypot(dx, dy);
    return !this.full && this.about && d < THROW_RANGE ? headingOf(dx, dy) : headingOf(fx, fy);
  }

  drop(): boolean {
    if (this.box <= 0) return false;
    this.box = 0;
    this.l.host.toast("You eat the rest. One for each year, and then the ones after that.", 3000);
    return true;
  }

  slip(now: number): string | null {
    const f = this.full;
    if (!this.about || this.l.host.room() !== "outside" || this.from(this.x, this.y) > 13) return null;
    if (!f) return this.eaten > 0 ? `Suika has had ${this.eaten} of ${FULL} · ${this.box > 0 ? "Oni out, luck in" : "The stand by the shrine has beans"}` : null;
    const sec = this.l.host.clockSec(now) - f.at - SLEEP_SEC;
    if (sec < 0) return "Zzz";
    let n = 0;
    for (let i = 0; i < IMPS; i++) n += (f.caught >> i) & 1;
    return `Small Suikas: ${n} of ${IMPS} caught · ${Math.max(0, Math.ceil(IMP_SEC - sec))} s · Run into them`;
  }

  // ── Every frame ──

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    const { host } = this.l;
    if (!outdoors || !this.about) return;
    if (!this.told && this.from(BEAN_STAND.x, BEAN_STAND.y) < 13) {
      this.told = true;
      host.toast("Setsubun. Throw beans at the oni and she will leave, and luck will come in. The oni is standing by the shrine with her mouth open.", 6400);
    }
    const k = 1 - Math.exp(-dt * 7);
    const dx = (this.heard.x - this.x) * k, dy = (this.heard.y - this.y) * k;
    this.moving = Math.hypot(dx, dy) > dt * 0.5;
    if (this.moving) this.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down;
    this.x += dx;
    this.y += dy;
    this.size += (bulk(this.eaten) - this.size) * (1 - Math.exp(-dt * 5));
    const f = this.full;
    if (!f) {
      if (this.moving && this.size > 2 && now - this.stepAt > 560 && this.from(this.x, this.y) < 9) {
        this.stepAt = now;
        host.shake(1.5 * (this.size - 1), 110);
      }
      return;
    }
    const sec = host.clockSec(now) - f.at - SLEEP_SEC;
    if (sec < 0) return;
    if (!this.woken) {
      this.woken = true;
      this.puffs(f.x, f.y, 14, now);
      if (this.from(f.x, f.y) < 14) {
        playSfx("boing");
        host.toast("Pop! There are eight of her, and they have all the luck. Run into them.", 4200);
        this.l.react(f.x, f.y, 10, 4, BURST, now);
      }
    }
    if (!host.free()) return;
    for (let i = 0; i < IMPS; i++) {
      if (f.caught & (1 << i) || now - (this.askedFor.get(i) ?? -Infinity) < 500) continue;
      const p = impAt(f.x, f.y, f.seed, i, sec);
      if (this.from(p.x, p.y) > IMP_REACH) continue;
      this.askedFor.set(i, now);
      host.send({ k: "bean", x: host.me.x, y: host.me.y, a: Bean.Catch, to: i });
    }
  }

  // ── Pictures ──

  private beanRef: SpriteRef | null = null;
  private get bean(): SpriteRef {
    return (this.beanRef ??= this.l.art(4, 4, (box) => {
      box(0, 1, 4, 2, "#7a5524");
      box(1, 0, 2, 4, "#7a5524");
      box(1, 1, 2, 2, "#ecc98a");
    }));
  }

  private mistRef: SpriteRef | null = null;
  private puffs(x: number, y: number, n: number, now: number): void {
    const ref = (this.mistRef ??= this.l.art(12, 10, (box) => {
      box(2, 0, 8, 10, "#d8cfe8");
      box(0, 2, 12, 6, "#d8cfe8");
      box(3, 2, 5, 4, "#ffffff");
    }));
    this.l.addFx(800, now, (u, _s, put) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, r = (0.3 + (i % 3) * 0.25) * u * (n / 7);
        put(ref, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.5, 14 + Math.sin(a) * 10 * (n / 7) + u * 16, 14 + u * 8, 12 + u * 6, 0, (1 - u) * 0.9);
      }
    });
  }

  private standRef: SpriteRef | null = null;
  /** Red cloth, square boxes, and a paper oni that has seen better days. */
  private get stand(): SpriteRef {
    return (this.standRef ??= this.l.art(46, 44, (box) => {
      box(2, 20, 42, 23, "#2b1a1e");
      box(3, 21, 40, 6, "#e04a4f");
      box(3, 27, 40, 14, "#b8323c");
      for (let x = 5; x < 42; x += 8) box(x, 27, 3, 14, "#d23f47");
      for (const x of [5, 17]) {
        box(x, 13, 11, 9, "#3b2718");
        box(x + 1, 14, 9, 7, "#dcae6b");
        box(x + 1, 18, 9, 1, "#b98645");
        for (let i = 0; i < 4; i++) box(x + 2 + i * 2, 12 + (i % 2), 2, 2, "#ecc98a");
      }
      box(30, 2, 13, 19, "#2b1a1e");
      box(31, 6, 11, 14, "#e8584f");
      box(31, 1, 3, 6, "#f4e3b2");
      box(39, 1, 3, 6, "#f4e3b2");
      box(33, 5, 7, 3, "#2a2030");
      box(33, 10, 2, 2, "#fff8ea");
      box(38, 10, 2, 2, "#fff8ea");
      box(34, 11, 1, 1, "#2a2030");
      box(38, 11, 1, 1, "#2a2030");
      box(33, 15, 7, 3, "#2a2030");
      box(33, 15, 2, 2, "#fff8ea");
      box(38, 15, 2, 2, "#fff8ea");
    }));
  }

  private person(x: number, y: number, dir: Dir, step: number, k: number, squash: number, rot = 0): void {
    const ref = slice(this.l, SUIKA, dir, step);
    if (ref) this.solids.push({ ref, x, y, z: rot ? 12 * k : 16 * k * squash, w: (32 * k) / Math.sqrt(squash), h: 32 * k * squash, rot });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    const { host } = l;
    if (host.room() !== "outside" || seasonNow() !== Season.Setsubun) return;
    if (this.from(BEAN_STAND.x, BEAN_STAND.y) < 26) this.solids.push({ ref: this.stand, x: BEAN_STAND.x, y: BEAN_STAND.y, z: 21, w: 46, h: 44, rot: 0 });
    if (this.box > 0) l.board(this.bean, l.where(0)?.x ?? 0, l.where(0)?.y ?? 0, 47 + Math.sin(now * 0.005) * 2, 8, 8);
    if (!this.about || this.from(this.x, this.y) > 26) return;
    const f = this.full;
    if (!f) {
      const u = (now - this.ateAt) / 260;
      this.person(this.x, this.y, this.dir, stride(now, this.moving), this.size, u >= 0 && u < 1 ? 1 + Math.sin(u * Math.PI) * 0.1 : 1);
      if (now < this.lineUntil) l.words(this.line, this.x, this.y, 36 * this.size + 4);
      return;
    }
    const sec = host.clockSec(now) - f.at - SLEEP_SEC;
    if (sec < 0) {
      const down = Math.min(1, (SLEEP_SEC + sec) * 1.6);
      this.person(f.x, f.y, Dir.Down, 1, this.size * (1 + Math.sin(now * 0.003) * 0.03), 1, down * down * 1.45);
      if (down >= 1) l.words("Zzz…", f.x + 0.6, f.y, 26 * this.size);
      return;
    }
    for (let i = 0; i < IMPS; i++) {
      if (f.caught & (1 << i)) continue;
      const p = impAt(f.x, f.y, f.seed, i, sec), q = impAt(f.x, f.y, f.seed, i, sec + 0.1);
      const dx = q.x - p.x, dy = q.y - p.y;
      this.person(p.x, p.y, Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down, Math.floor(now / 110 + i) & 1 ? 2 : 0, 0.58, 1);
      if (Math.floor(now / 1700) % IMPS === i) l.words(TINY[(i + f.seed) % TINY.length]!, p.x, p.y, 24);
    }
  }
}
