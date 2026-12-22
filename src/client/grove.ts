/**
 * The bamboo forest, up close (`grove.ts`). When and where everything is comes from `shared/grove.ts`; this draws it,
 * and does to our own player what it does to people who stand too near.
 */
import { nightAmount } from "../shared/campus_clock";
import {
  CLASH_SEC, DOWN_SEC, drawsSoFar, DUEL_AT, duelAt, Fighter, fighterAt, GROW_SEC, Husk, inGrove, LOB_SEC, lobTarget, nightOf, PERCH_SEC, RISE_SEC,
  RUMBLE_SEC, shiningStalk, shootZ, SLIDE_SEC, STILL_SEC, STRIKE_REACH, STRIKE_WARN, strikes, UP_SEC, VOLLEY_SEC,
} from "../shared/grove";
import { Dir } from "../shared/protocol";
import { tumble } from "../shared/ram";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import type { Canopy } from "./canopy";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { SMALL } from "./toys_rough";
import type { PartyLender } from "./toys_party";

const SHEET = ["characters/mokou.png", "characters/kaguya.png"] as const;
const NAME = ["Mokou", "Kaguya"] as const;
/** What each of them shouts, in order. */
const SPELLS = [
  "Mokou: Forbidden “Phoenix, Medium Rare”",
  "Kaguya: Divine Treasure “Jewelled Branch, Second Hand”",
  "Mokou: Everlasting “Rent Is Due”",
  "Kaguya: Impossible Request “Group Project With No Free Riders”",
  "Mokou: Hollow Giant “I Was Here First”",
  "Kaguya: New Impossible Request “An Empty Laundry Room”",
];
const HIT = [
  ["Mokou catches it, grills it and eats it.", "It bounces off Mokou. She did not notice.", "Direct hit. Mokou blames Kaguya."],
  ["You hit the princess on the head. She does not turn round.", "Kaguya files it under *offerings*.", "Direct hit. Kaguya blames Mokou."],
];
const CROWD = ["Every single night.", "My money is on a draw.", "Duck!", "Somebody should tell them about talking.", "Is this examinable?", "Mind the bamboo!", "I came for the lamprey."];
const LODGER = [
  { who: "A Very Small Princess", text: "The stalk is hollow, and lit, and furnished. Somebody three inches tall looks up from her book.", hello: "“Good evening. If you are from the palace, I am out.”" },
  { who: "A Very Small Accountant", text: "The stalk is hollow, and lit. Somebody three inches tall is doing sums on a grain of rice.", hello: "“Everybody asks whether I am a princess. I do the books. *Somebody* has to pay for all this light.”" },
  { who: "A Very Small Student", text: "The stalk is hollow, and lit. Somebody three inches tall has built a desk and is asleep on it.", hello: "“Is it Monday? Do not tell me if it is Monday.”" },
];
const HOT = ["#ff7a2c", "#ffb03c", "#ffe48a"];
const JEWEL = ["#ff6a7c", "#ffb84c", "#f6ee6a", "#74e08a", "#6cc4ff", "#c48aff"];

interface Up {
  x: number;
  y: number;
  at: number;
  letGo: number | null;
  skin: number;
}

export class Grove {
  /** Whoever is up a shoot; 0 is us. */
  private readonly ups = new Map<number, Up>();
  private readonly inside = new Map<number, { x: number; y: number }>();
  private readonly lodgers = new Map<number, number>();
  private readonly lobs: Array<{ x: number; y: number; at: number; seed: number; mine: boolean; told: boolean }> = [];
  private stillAt = 0;
  private stillX = NaN;
  private stillY = NaN;
  /** Where the last one came up. One has to go for a walk before the next. */
  private spent: { x: number; y: number } | null = null;
  private rumbled = false;
  private canopy: Canopy | null = null;
  private canopyLoading = false;
  private duelDay = -1;
  private toldDraw = -1;
  private struck = -1;
  private volley = -1;
  private lobAt = 0;
  private toldShine = -1;
  private toldLob = false;
  /** Set on the nights when the moon is not the moon. */
  fakeMoon = false;
  /** Standing still for a reason of one's own. */
  occupied = false;

  constructor(private readonly l: PartyLender) {}

  private readonly orbs = new Map<string, SpriteRef>();
  private orb(c: string): SpriteRef {
    let r = this.orbs.get(c);
    if (!r) this.orbs.set(c, (r = this.l.art(9, 9, (box) => {
      box(2, 0, 5, 9, c);
      box(0, 2, 9, 5, c);
      box(1, 1, 7, 7, c);
      box(2, 2, 5, 5, "#ffffff");
    })));
    return r;
  }
  private flameRef: SpriteRef | null = null;
  private get flame(): SpriteRef {
    return (this.flameRef ??= this.l.art(16, 22, (box) => {
      for (const [k, c] of [[0, HOT[0]!], [2, HOT[1]!], [4, HOT[2]!]] as const) {
        for (let y = k * 2; y < 22; y++) {
          const w = Math.max(0, Math.sin(((y - k * 2) / (22 - k * 2)) * Math.PI * 0.72) * (8 - k * 1.3));
          box(Math.round(8 - w + Math.sin(y * 0.7) * 1.2), y, Math.round(w * 2), 1, c);
        }
      }
    }));
  }
  private ringRef: SpriteRef | null = null;
  private get ring(): SpriteRef {
    return (this.ringRef ??= this.l.art(64, 26, (box) => {
      for (let i = 0; i < 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        if (i % 9 > 6) continue;
        box(Math.round(32 + Math.cos(a) * 30), Math.round(13 + Math.sin(a) * 11), 2, 2, "#ff5a48");
        box(Math.round(32 + Math.cos(a) * 24), Math.round(13 + Math.sin(a) * 8), 1, 1, "#ffd08a");
      }
    }));
  }
  private segRef: SpriteRef | null = null;
  private get segment(): SpriteRef {
    return (this.segRef ??= this.l.art(9, 26, (box) => {
      box(1, 0, 7, 26, "#6da648");
      box(1, 0, 2, 26, "#a8d068");
      box(6, 0, 2, 26, "#3c7a44");
      box(0, 0, 9, 2, "#d6e2a0");
      box(0, 2, 9, 1, "#2c5a38");
    }));
  }
  private tipRef: SpriteRef | null = null;
  private get tip(): SpriteRef {
    return (this.tipRef ??= this.l.art(22, 24, (box) => {
      for (let i = 0; i < 24; i++) {
        const w = Math.min(10, 1 + i * 0.5);
        box(Math.round(11 - w), i, Math.round(w * 2), 1, i % 7 < 2 ? "#6e5230" : i % 7 < 5 ? "#a8824c" : "#c8a468");
      }
      box(10, 0, 2, 4, "#8cc866");
    }));
  }
  private husk(): SpriteRef {
    return (this.huskRef ??= this.l.art(12, 18, (box) => {
      box(1, 0, 10, 18, "#3c7a44");
      box(2, 1, 8, 16, "#fff0b0");
      box(3, 3, 6, 12, "#fffbe0");
      box(5, 8, 3, 3, "#4a3048");
      box(4, 11, 5, 5, "#e07a94");
    }));
  }
  private huskRef: SpriteRef | null = null;

  private mine(id: number): boolean {
    return id === 0 || id === this.l.host.myId();
  }

  on(ev: ToyEvent, now: number): void {
    const id = this.mine(ev.id) ? 0 : ev.id;
    if (ev.k === "shoot") {
      if (id === 0) return;
      const up = this.ups.get(id);
      if (ev.a === 0) {
        if (up) up.letGo ??= (now - up.at) / 1000;
      } else this.ups.set(id, { x: ev.x, y: ev.y, at: now, letGo: null, skin: ev.skin });
    } else if (ev.k === "husk") {
      if (ev.a === Husk.In) this.inside.set(id, { x: ev.x, y: ev.y });
      else if (ev.a === Husk.Lodger) this.lodgers.set(id, now + 240_000);
      else this.inside.delete(id);
    } else {
      if (this.lobs.length > 24) this.lobs.shift();
      this.lobs.push({ x: ev.x, y: ev.y, at: now, seed: ev.a ?? 0, mine: id === 0, told: false });
    }
  }

  // ── What it does to people ──

  get aloft(): boolean {
    return this.ups.has(0);
  }

  z(id: number, now: number): number {
    const up = this.ups.get(id);
    return up ? shootZ((now - up.at) / 1000, up.letGo) : 0;
  }

  alpha(id: number): number {
    if (this.inside.size > 0 && this.inside.has(id)) return id === 0 ? 0.35 : 0;
    // Those two are up there just now, and not where they usually stand
    if (this.duelDay >= 0 && id > 0) {
      const e = this.l.host.entities().get(id);
      if (e?.isNpc && (e.name.startsWith("Mokou") || e.name.startsWith("Fujiwara") || e.name.startsWith("Kaguya") || e.name.startsWith("Princess Kaguya"))) return 0;
    }
    return 1;
  }

  label(): string | null {
    return this.nearDuel() ? "Throw a shoot" : null;
  }

  private nearDuel(): boolean {
    const { me } = this.l.host;
    return this.duelDay >= 0 && Math.hypot(me.x - DUEL_AT.x, me.y - DUEL_AT.y) < 13;
  }

  use(now: number): boolean {
    if (!this.nearDuel()) return false;
    if (now - this.lobAt > 700) {
      this.lobAt = now;
      const { host } = this.l;
      host.send({ k: "lob", x: host.me.x, y: host.me.y, a: Math.floor(Math.random() * 256) });
      playSfx("boing");
    }
    return true;
  }

  /** Something in the way of a "Look at the bamboo". */
  interact(now: number): boolean {
    const { host } = this.l;
    const night = nightOf(host.clockSec(now));
    if (night === null) return false;
    const s = shiningStalk(night);
    if (Math.hypot(host.me.x - s.x, host.me.y - s.y) > 2.3) return false;
    const taken = [...this.inside.keys()].find((id) => id !== 0);
    if (taken !== undefined) {
      host.dialogue("Occupied", `${host.nameOf(taken) ?? "Somebody"} is in here, knees up, and would like the door closed.`, []);
      return true;
    }
    const who = LODGER[night % LODGER.length]!;
    const small = this.l.sizeOf(0, now) <= SMALL + 0.1;
    host.dialogue(who.who, who.text, [
      { prompt: "Good evening", answer: who.hello },
      small
        ? { prompt: "Is there room in there?", answer: "", onSelect: () => {
            host.send({ k: "husk", x: s.x, y: s.y, a: Husk.In });
            this.inside.set(0, { ...s });
            host.toast("You close the bamboo behind you. It is warm. Nobody will find you here. (Walk to climb out)", 4600);
          } }
        : { prompt: "Is there room in there?", answer: "They look you up and down, mostly up. “Not at that size. There is a mallet about, I believe.”" },
      { prompt: "Would you like to see the campus?", answer: "", onSelect: () => {
        host.send({ k: "husk", x: host.me.x, y: host.me.y, a: Husk.Lodger });
        this.lodgers.set(0, now + 240_000);
        host.toast("They bring a cushion. For the next few minutes, somebody lives on your head.", 4200);
      } },
    ]);
    return true;
  }

  private walkingAbout(now: number): void {
    const { host } = this.l;
    const { me } = host;
    const go = host.intent();
    const pushing = go.x !== 0 || go.y !== 0 || me.moving;
    const up = this.ups.get(0);
    if (up) {
      const sec = (now - up.at) / 1000;
      if (up.letGo === null && ((pushing && sec > GROW_SEC * 0.6) || sec > GROW_SEC + PERCH_SEC)) {
        up.letGo = sec;
        host.send({ k: "shoot", x: me.x, y: me.y, a: 0 });
        playSfx("transit");
      }
      return;
    }
    if (this.inside.has(0)) {
      if (!pushing) return;
      this.inside.delete(0);
      host.send({ k: "husk", x: me.x, y: me.y, a: Husk.Out });
      playSfx("boing");
      return;
    }
    if (this.spent && Math.hypot(me.x - this.spent.x, me.y - this.spent.y) > 4) this.spent = null;
    const still = !pushing && !this.occupied && !this.spent && inGrove(me.x, me.y) && host.free() && host.onFoot() && !this.nearDuel() && me.x === this.stillX && me.y === this.stillY;
    if (!still) {
      this.stillX = me.x;
      this.stillY = me.y;
      this.stillAt = now;
      this.rumbled = false;
      return;
    }
    const sec = (now - this.stillAt) / 1000;
    if (sec > STILL_SEC && !this.rumbled) {
      this.rumbled = true;
      host.shake(2, RUMBLE_SEC * 1000);
      host.toast("Something under your feet is in a hurry.", 1800);
      this.loadCanopy();
    }
    if (sec > STILL_SEC + RUMBLE_SEC) {
      this.spent = { x: me.x, y: me.y };
      this.ups.set(0, { x: me.x, y: me.y, at: now, letGo: null, skin: host.mySkin() });
      host.send({ k: "shoot", x: me.x, y: me.y, a: 1 });
      playSfx("catapult");
    }
  }

  private loadCanopy(): void {
    if (this.canopy || this.canopyLoading) return;
    this.canopyLoading = true;
    void import("./canopy").then((m) => void (this.canopy = new m.Canopy())).catch(() => {}).finally(() => (this.canopyLoading = false));
  }

  slip(now: number): string | null {
    if (this.aloft) {
      const sec = (now - this.ups.get(0)!.at) / 1000;
      return sec > GROW_SEC * 0.7 && this.ups.get(0)!.letGo === null ? "Above the leaves. Any direction to slide down." : null;
    }
    const d = this.duelDay >= 0 && this.nearDuel() ? duelAt(this.l.host.clockSec(now)) : null;
    if (!d || d.sec < UP_SEC || d.sec > CLASH_SEC) return null;
    return SPELLS[Math.min(SPELLS.length - 1, Math.floor(((d.sec - UP_SEC) / (CLASH_SEC - UP_SEC)) * SPELLS.length))]!;
  }

  private duel(now: number, clock: number): void {
    const { host } = this.l;
    const { me } = host;
    const d = duelAt(clock);
    if (!d) {
      this.duelDay = -1;
      return;
    }
    const near = Math.hypot(me.x - DUEL_AT.x, me.y - DUEL_AT.y);
    if (this.duelDay !== d.day) {
      this.duelDay = d.day;
      this.volley = this.struck = -1;
      this.toldLob = false;
      if (near < 24 && d.sec < 8) host.toast("Ten o'clock. Over the False Clearing, two people who cannot die are trying again.", 4400);
    }
    if (near > 26) return;
    if (!this.toldLob && near < 11 && d.sec < 24) {
      this.toldLob = true;
      host.toast("There are bamboo shoots lying about. X throws one. Nobody has ever been thanked for it.", 4200);
    }
    const v = Math.floor((d.sec - UP_SEC) / VOLLEY_SEC);
    if (v !== this.volley && d.sec > UP_SEC && d.sec < CLASH_SEC) {
      this.volley = v;
      playSfx("spell");
      if (v % 4 === 1) this.l.react(DUEL_AT.x, DUEL_AT.y, 11, 2, CROWD, now);
    }
    strikes(d.day).forEach((s, i) => {
      if (d.sec < s.at || i <= this.struck) return;
      this.struck = i;
      if (d.sec - s.at > 0.8) return;
      playSfx("land");
      const q = Math.hypot(me.x - s.x, me.y - s.y);
      host.shake(Math.max(1, 7 - q * 0.6), 300);
      for (const e of host.entities().values()) if (Math.hypot(e.x - s.x, e.y - s.y) < 4) this.l.hop(e.id, now);
      if (q > STRIKE_REACH || !host.free() || !host.onFoot() || host.transport.isActive()) return;
      const n = q || 1;
      const to = tumble(me.x, me.y, q ? (me.x - s.x) / n : 0, q ? (me.y - s.y) / n : -1, 5, (x, y) => host.isFree(x, y));
      if (!to) return;
      host.transport.throwPlayer(Flight.Toss, me.x, me.y, to.x, to.y, host.grid, now);
      host.toast(`${NAME[s.by]} was aiming at somebody else.`, 2600);
    });
    if (d.sec > CLASH_SEC + 1.4 && d.sec < DOWN_SEC && this.toldDraw !== d.day) {
      this.toldDraw = d.day;
      playSfx("gong");
      if (near < 16) {
        host.shake(8, 420);
        window.setTimeout(() => host.toast(`A draw. That makes ${drawsSoFar(d.day).toLocaleString("en-US")}. “Same time tomorrow?”`, 4600), 2200);
      }
    }
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [id, up] of this.ups) {
      const sec = (now - up.at) / 1000;
      const end = Math.min(up.letGo ?? Infinity, GROW_SEC + PERCH_SEC) + SLIDE_SEC;
      if (sec < end && (id !== 0 || outdoors)) continue;
      this.ups.delete(id);
      if (id !== 0) continue;
      playSfx("land");
      this.canopy?.remove();
      this.canopy = null;
      if (outdoors) host.toast("The shoot thinks better of it and goes back down. You are left with a green stripe.", 3400);
    }
    for (const [id, until] of this.lodgers) if (now > until || (id && !host.entities().has(id))) this.lodgers.delete(id);
    for (const id of this.inside.keys()) if (id && !host.entities().has(id)) this.inside.delete(id);
    for (let i = this.lobs.length - 1; i >= 0; i--) {
      const b = this.lobs[i]!;
      const sec = (now - b.at) / 1000;
      if (sec > LOB_SEC && !b.told) {
        b.told = true;
        playSfx("headbutt");
        if (b.mine) host.toast(HIT[lobTarget(b.seed)]![(b.seed >> 1) % 3]!, 2400);
      }
      if (sec > LOB_SEC + 0.6) this.lobs.splice(i, 1);
    }
    if (!outdoors) {
      this.inside.delete(0);
      this.duelDay = -1;
      return;
    }
    const clock = host.clockSec(now);
    this.duel(now, clock);
    this.walkingAbout(now);
    const night = nightOf(clock);
    if (night !== null && night !== this.toldShine) {
      const s = shiningStalk(night);
      if (Math.hypot(host.me.x - s.x, host.me.y - s.y) < 6) {
        this.toldShine = night;
        host.toast("One of the stalks is shining at the root.", 3200);
      }
    }
  }

  // ── Pictures ──

  collect(now: number): void {
    const { host } = this.l;
    const { me } = host;
    const clock = host.clockSec(now);
    const t = now * 0.001;
    for (const [id, up] of this.ups) {
      const z = shootZ((now - up.at) / 1000, up.letGo);
      const sway = Math.sin(t * 1.4) * 0.05;
      for (let k = 0; k * 24 < z - 6; k++) this.l.board(this.segment, up.x + sway * ((k * 24) / 330) * 3, up.y - 0.02, 10 + k * 24, 9, 26);
      this.l.board(this.tip, up.x + sway * (z / 330) * 3, up.y - 0.02, z - 6, 22, 24);
      if (id !== 0) continue;
      this.canopy?.draw(now, { up: z / 330, minute: host.minute(), clock, fakeMoon: this.fakeMoon, me: this.sheetFrame() });
    }
    if (this.rumbled && !this.ups.has(0)) for (let i = 0; i < 4; i++) this.l.board(this.orb("#8a6a44"), me.x + Math.sin(t * 30 + i * 2) * 0.4, me.y - 0.1, 3 + Math.abs(Math.sin(t * 17 + i)) * 8, 4, 4);
    for (const [id] of this.lodgers) {
      const at = this.l.where(id);
      if (!at || this.alpha(id) < 1) continue;
      const k = this.l.sizeOf(id, now);
      this.l.standing(SHEET[1], at.x, at.y - 0.01, at.z + 27 * k + Math.abs(Math.sin(t * 3)) * 1.5, Dir.Down, 0.36, false);
    }
    const night = nightOf(clock);
    if (night !== null) {
      const s = shiningStalk(night);
      if (Math.hypot(me.x - s.x, me.y - s.y) < 26) {
        const pulse = 0.8 + 0.2 * Math.sin(t * 1.7);
        this.l.board(this.husk(), s.x + 0.05, s.y - 0.12, 17, 12, 18, 0, 1);
        this.l.light(s.x, s.y, 17);
        this.l.light(s.x, s.y, 26);
        for (let i = 0; i < 6; i++) {
          const u = (t * 0.22 + i / 6) % 1;
          this.l.board(this.orb("#ffe48a"), s.x + Math.sin(t + i * 2.2) * 0.5, s.y - 0.14, 10 + u * 58, 4, 4, 0, Math.sin(u * Math.PI) * pulse);
        }
      }
    }
    const d = duelAt(clock);
    if (d && Math.hypot(me.x - DUEL_AT.x, me.y - DUEL_AT.y) < 26) this.drawDuel(d.sec, d.day, t, now);
  }

  private sheetFrame(): SpriteRef | null {
    const { host } = this.l;
    return this.l.sprite(lookSprite(host.skins, host.mySkin()));
  }

  private drawDuel(sec: number, day: number, t: number, now: number): void {
    const night = nightAmount(this.l.host.minute());
    // Rings on the ground, then what they were for
    for (const s of strikes(day)) {
      const left = s.at - sec;
      if (left > STRIKE_WARN || left < -0.9) continue;
      if (left > 0) {
        const k = 0.5 + 0.5 * (1 - left / STRIKE_WARN);
        this.l.board(this.ring, s.x, s.y + 0.1, 2, 64 * STRIKE_REACH * 0.95 * k, 26 * STRIKE_REACH * 0.95 * k, 0, 0.55 + 0.45 * Math.sin(t * 20));
        if (left < 0.6) {
          const u = 1 - left / 0.6;
          const from = fighterAt(s.by, s.at - 0.6, day);
          for (let i = 0; i < 5; i++) {
            const q = Math.max(0, u - i * 0.06);
            this.l.board(s.by === Fighter.Mokou ? this.flame : this.orb(JEWEL[i]!), from.x + (s.x - from.x) * q, from.y + (s.y - from.y) * q, from.z * (1 - q) + 10, 20 - i * 3, 24 - i * 3);
          }
        }
      } else {
        const u = -left / 0.9;
        for (let i = 0; i < 9; i++) {
          const a = i * 0.7;
          const r = u * 1.9;
          const size = 26 * (1 - u) + 4;
          this.l.board(s.by === Fighter.Mokou ? this.flame : this.orb(JEWEL[i % 6]!), s.x + Math.cos(a) * r, s.y + Math.sin(a) * r * 0.5, 12 + Math.sin(u * Math.PI) * 26, size, size * 1.2, 0, 1 - u);
        }
        this.l.light(s.x, s.y, 14);
      }
    }
    // Danmaku. Mokou's in fans, Kaguya's in rings of every colour
    if (sec > UP_SEC) for (let v = Math.max(0, Math.floor((sec - UP_SEC) / VOLLEY_SEC) - 1); v <= Math.floor((Math.min(sec, CLASH_SEC) - UP_SEC) / VOLLEY_SEC); v++) {
      const born = UP_SEC + v * VOLLEY_SEC;
      const age = sec - born;
      if (age < 0 || age > 2.2 || born > CLASH_SEC - 0.5) continue;
      const by = (v % 2) as Fighter;
      const from = fighterAt(by, born, day);
      const to = fighterAt((1 - by) as Fighter, born, day);
      const aim = Math.atan2(to.z - from.z, (to.x - from.x) * 32);
      const n = by === Fighter.Mokou ? 13 : 18;
      for (let i = 0; i < n; i++) {
        const a = by === Fighter.Mokou ? aim + (i - (n - 1) / 2) * 0.15 : (i / n) * Math.PI * 2 + age * 0.7 + v;
        const r = by === Fighter.Mokou ? 20 + age * (150 + (i % 3) * 22) : 14 + age * 96;
        const z = from.z + 16 + Math.sin(a) * r;
        if (z < 14) continue;
        const fade = Math.min(1, (2.2 - age) * 2);
        if (by === Fighter.Mokou) this.l.board(this.flame, from.x + (Math.cos(a) * r) / 32, from.y, z, 11, 15, -a - Math.PI / 2, fade);
        else this.l.board(this.orb(JEWEL[i % 6]!), from.x + (Math.cos(a) * r) / 32, from.y, z, 9, 9, 0, fade);
      }
    }
    for (const who of [Fighter.Mokou, Fighter.Kaguya]) {
      const p = fighterAt(who, sec, day);
      const ref = this.l.sprite(SHEET[who]);
      if (!ref) continue;
      const lying = sec > DOWN_SEC && sec < RISE_SEC;
      const stand = sec < UP_SEC * 0.3 || sec > RISE_SEC + 0.7;
      if (who === Fighter.Mokou && !lying && !stand) {
        // Wings
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
          const flap = Math.sin(t * 7) * 0.25;
          const a = 0.35 + i * 0.3 + flap;
          this.l.board(this.flame, p.x + (s * Math.cos(a) * (13 + i * 6)) / 32, p.y + 0.03, p.z + 20 + Math.sin(a) * (12 + i * 5), 13, 20, s * (0.9 - i * 0.16), 0.92);
        }
        if (night > 0.3) this.l.light(p.x, p.y, p.z + 16);
      } else if (who === Fighter.Kaguya && !lying && !stand) {
        for (let i = 0; i < 6; i++) this.l.board(this.orb(JEWEL[i]!), p.x + (Math.cos(t * 1.6 + i * 1.05) * 24) / 32, p.y + 0.02, p.z + 18 + Math.sin(t * 1.6 + i * 1.05) * 9, 7, 7);
      }
      if (stand) this.l.standing(SHEET[who], p.x, p.y, p.z, who === Fighter.Mokou ? Dir.Right : Dir.Left, 1, false);
      else {
        const frame = { ...ref, w: 32, h: 32 };
        const bonk = this.lobs.some((b) => lobTarget(b.seed) === who && now - b.at > LOB_SEC * 1000 && now - b.at < (LOB_SEC + 0.4) * 1000);
        this.l.board(frame, p.x, p.y, p.z + (lying ? 8 : 16) + (bonk ? 4 : 0), 32, 32, p.rot + (bonk ? Math.sin(now * 0.05) * 0.4 : 0));
      }
      if (lying) for (let i = 0; i < 3; i++) this.l.board(this.orb("#ffe48a"), p.x + Math.cos(t * 5 + i * 2.1) * 0.3, p.y - 0.02, 26 + Math.sin(t * 5 + i * 2.1) * 3, 5, 5);
    }
    if (sec > CLASH_SEC + 1.2 && sec < CLASH_SEC + 2) {
      const u = (sec - CLASH_SEC - 1.2) / 0.8;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        this.l.board(this.orb(i % 2 ? HOT[i % 3]! : JEWEL[i % 6]!), DUEL_AT.x + (Math.cos(a) * u * 150) / 32, DUEL_AT.y, 118 + Math.sin(a) * u * 90, 13 * (1 - u) + 3, 13 * (1 - u) + 3, 0, 1 - u * 0.6);
      }
    }
    for (const b of this.lobs) {
      const u = (now - b.at) / 1000 / LOB_SEC;
      const p = fighterAt(lobTarget(b.seed), sec, day);
      const hit = Math.min(1, u);
      const z = hit < 1 ? 20 + (p.z + 20 - 20) * hit + Math.sin(hit * Math.PI) * 46 : Math.max(0, p.z + 20 - (u - 1) * 150);
      this.l.board(this.tip, b.x + (p.x - b.x) * hit + Math.max(0, u - 1) * 0.7, b.y + (p.y - b.y) * hit, z, 11, 12, now * 0.014 + b.seed);
    }
  }
}
