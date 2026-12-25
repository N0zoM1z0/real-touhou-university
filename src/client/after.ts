/** One plank, two people, and Parsee, who has the best seat (`shared/after.ts`). */
import { After, DANCE_SEC, ENDS, EYES_MS, How, MIDDLE, PARSEE, PAST_MS, PLANK_REACH, SHOVE_REACH, SPLASH_MS } from "../shared/after";
import { Dir } from "../shared/protocol";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { RemoteEntity } from "./net";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const PARSEE_ART = "characters/parsee.png";
/** Room between two noses, and to one side, in tiles. */
const NOSE = 0.5;
const ASIDE = 0.36;
const OFF_MS = 520;
const LENGTHS = 5;
const HOLD_BACK_MS = 260;
/** Something one could dance to. The other one plays a third below. */
const TUNE = [5, 7, 8, 7, 5, 4, 5, 2, 3, 5, 7, 5, 4, 2, 4, 0, 5, 7, 8, 9, 10, 8, 7, 5, 8, 7, 5, 4, 3, 2, 4, 5];

const SORRY = ["Sorry.", "No, sorry.", "Oh! Sorry.", "My fault.", "No, mine.", "I was just…", "So was I.", "Sorry!", "SORRY.", "This side?", "That side?", "We must stop this."];
const BOWS = ["After you.", "No, after YOU.", "I insist.", "I would not dream of it.", "Please."];
const OH = ["Oh! …Oh, I see.", "Wait, I was going to…", "But you ALWAYS go left."];
const IDLE = ["It is a perfectly good plank. Nobody deserves it.", "Do cross. Somebody else will want to, just then.", "I could cross whenever I like. I do not like."];
const WATCHING = ["Such manners. It makes me green.", "Look at them. In step. How dare they.", "Do go on. I have all day.", "They were made for each other. Disgusting.", "Nobody ever steps aside for ME."];
const PAST = ["BOTH of them. Across. I hate it.", "It is supposed to take longer than that.", "How nice for you. How very, very nice."];
const PUSHED = ["That was not manners. That was physics.", "You were carried. It does not count."];
const WET = ["Ah. That was worth getting up for.", "Do not dry off on my account.", "Now you are equal."];
const ALONE = ["Nobody came? I almost feel sorry for you.", "A whole plank to yourself. Must be nice."];
const BOWING = ["Yes. Like that. For ever, please.", "I could watch this until it rains."];
const QUEUE = ["Is it moving?", "There are two people being nice.", "I have a class at three.", "PUSH.", "In my day we swam."];

interface Walker {
  id: number;
  look: string;
  since: number;
  there: number;
  side: number;
  was: number;
  stepAt: number;
}

/** On the way off, one way or another. */
interface Exit {
  id: number;
  look: string;
  dir: Dir;
  from: { x: number; y: number };
  to: { x: number; y: number };
  at: number;
  ms: number;
  wet: boolean;
  splashed: boolean;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

export class AfterView implements Outing {
  readonly solids: Solid[] = [];
  private readonly on2: [Walker | null, Walker | null] = [null, null];
  private exits: Exit[] = [];
  private words: Array<{ id: number; text: string; until: number }> = [];
  private line = { text: "", until: 0, next: 0 };
  private notes = 0;
  private open = Infinity;
  private bowAt = -Infinity;
  private bumpAt = -Infinity;
  private shoved: [number, number] = [-Infinity, -Infinity];
  private pushes = 0;
  private met = 0;
  private want = { x: 0, y: 0 };
  private backAt = 0;
  private pressAt = 0;
  private restUntil = 0;
  private chatAt = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    return this.on2[0] && this.on2[1] ? { name: "after-you", text: "two people, one plank. Each is waiting for the other, very politely" } : null;
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private send(a: After, to?: number): void {
    const { host } = this.l;
    host.send({ k: "after", x: host.me.x, y: host.me.y, a, to });
  }

  private say(lines: readonly string[], now: number): void {
    this.line = { text: pick(lines), until: now + 3300, next: now + 7500 + Math.random() * 5000 };
  }

  private utter(id: number, text: string, now: number, ms = 1000): void {
    this.words = this.words.filter((w) => w.id !== id);
    this.words.push({ id, text, until: now + ms });
  }

  /** The end we came from, or -1. */
  private get end(): number {
    return this.on2.findIndex((w) => w?.id === 0);
  }

  private get near(): boolean {
    return this.far(MIDDLE.x, MIDDLE.y) < 15;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id, end = this.on2.findIndex((w) => w?.id === id), to = ev.to ?? 0;
    switch (ev.a) {
      case After.On: {
        const at = to ? 1 : 0, look = lookSprite(host.skins, id === 0 ? host.mySkin() : ev.skin);
        this.exits = this.exits.filter((x) => x.id !== id);
        this.on2[at] = { id, look, since: now, there: now + (ev.tx ?? 0), side: 0, was: 0, stepAt: -Infinity };
        this.met = 0;
        if (id === 0) {
          host.settle();
          this.backAt = 0;
        }
        if (this.near) playSfx("step");
        break;
      }
      case After.Step:
        if (end >= 0) this.stepped(end, to - 1, ev.tx === 1, now);
        break;
      case After.Bow:
        this.bowAt = now;
        this.notes = 0;
        this.on2.forEach((w, i) => w && this.utter(w.id, BOWS[(Math.floor(now / 2600) + i * 2) % BOWS.length]!, now + i * 500, 1900));
        if (this.near) {
          tone(five(5, 260), five(5, 258), 0.4, 0.08, "sine");
          tone(five(3, 260), five(3, 258), 0.6, 0.08, "sine", 0.35);
          if (Math.random() < 0.5) this.say(BOWING, now);
        }
        break;
      case After.Shove:
        this.pushes = ev.tx ?? 0;
        this.shoved[to ? 1 : 0] = now;
        if (this.near) playSfx("headbutt", 0.5);
        break;
      case After.Off:
        if (end >= 0) this.leave(end, ENDS[end ? 1 : 0], now, OFF_MS, false);
        break;
      case After.Past:
        this.past(ev.tx ?? 0, now);
        break;
      case After.Splash:
        this.splash(now);
        break;
    }
  }

  private stepped(end: number, side: number, gap: boolean, now: number): void {
    const w = this.on2[end]!, o = this.on2[end ? 0 : 1];
    this.open = gap ? now + EYES_MS : Infinity;
    if (w.side !== side) this.move(w, side, now);
    if (!o || !this.near) return;
    if (gap && this.l.host.entities().get(w.id)?.isNpc) this.utter(w.id, pick(OH), now + 160, 1300);
    // Both on the same side again. One could set a clock by it
    else if (o.side === side) this.utter(w.id, SORRY[(this.notes * 5 + end) % SORRY.length]!, now, 850);
  }

  private move(w: Walker, side: number, now: number): void {
    w.was = w.side;
    w.side = side;
    w.stepAt = now;
    if (!this.near) return;
    const lead = w.id === 0 || (this.end < 0 && w === this.on2[0]), n = TUNE[this.notes % TUNE.length]!;
    if (lead) this.notes++;
    tone(side < 0 ? 210 : 170, 70, 0.08, 0.26);
    tone(five(lead ? n : n - 2, 392), five(lead ? n : n - 2, 392), 0.26, lead ? 0.15 : 0.1, "triangle");
    // Once they have found their feet there is a band
    if (lead && this.notes > 6) tone(five((n % 5) - 5, 196), five((n % 5) - 5, 196), 0.34, 0.12, "square");
  }

  private place(end: number, now: number): { x: number; y: number } {
    const w = this.on2[end]!, o = this.on2[end ? 0 : 1], way = end ? -1 : 1;
    const u = w.there > w.since ? Math.min(1, (now - w.since) / (w.there - w.since)) : 1, from = ENDS[end ? 1 : 0].y;
    const to = MIDDLE.y - way * (o || w.there > now ? NOSE : 0), s = Math.min(1, (now - w.stepAt) / 90);
    const push = Math.max(0, 1 - (now - this.shoved[end ? 1 : 0]) / 260) * 0.18 + (w.id === 0 ? Math.max(0, 1 - (now - this.bumpAt) / 200) * 0.16 : 0);
    return { x: MIDDLE.x + (w.was + (w.side - w.was) * s) * ASIDE, y: from + (to - from) * u + way * push };
  }

  private leave(end: number, to: { x: number; y: number }, now: number, ms: number, wet: boolean): void {
    const w = this.on2[end];
    if (!w) return;
    this.exits.push({ id: w.id, look: w.look, dir: (to.y > MIDDLE.y) !== wet ? Dir.Up : Dir.Down, from: this.place(end, now), to, at: now, ms, wet, splashed: false });
    this.on2[end] = null;
    this.over(now);
  }

  private over(now: number): void {
    this.open = Infinity;
    this.met = this.pushes = this.notes = 0;
    this.restUntil = now + 2700;
  }

  private other(): string {
    const o = this.on2[this.end ? 0 : 1];
    return o ? (this.l.host.nameOf(o.id) ?? "Somebody") : "";
  }

  private past(how: How, now: number): void {
    const { host } = this.l, mine = this.end >= 0, who = mine ? this.other() : "";
    this.say(how === How.Alone ? ALONE : how === How.Pushed ? PUSHED : PAST, now);
    if (mine && how !== How.Alone) {
      host.note("manners");
      if (how === How.Slipped) this.l.celebrate();
      host.toast(how === How.Slipped ? `You were not where ${who} expected. You are past each other.` : `Somebody pushed, and nobody minded. You are past ${who}.`, 4400);
    }
    if (this.near && how !== How.Alone) for (let i = 0; i < 4; i++) tone(five(5 + i * 2, 392), five(5 + i * 2, 392), 0.3, 0.13, "triangle", i * 0.09);
    for (const end of [0, 1]) if (this.on2[end]) this.leave(end, ENDS[end ? 0 : 1], now, PAST_MS, false);
  }

  private splash(now: number): void {
    const { host } = this.l;
    this.words = [];
    this.say(WET, now + 700);
    if (this.end >= 0) {
      host.note("plank");
      host.toast(`You have gone in, and so has ${this.other()}. You were both very nice about it.`, 4600);
    }
    if (this.near) tone(900, 220, 0.5, 0.14, "sine");
    for (const end of [0, 1]) {
      const w = this.on2[end];
      if (w) this.leave(end, { x: MIDDLE.x + (w.side || (end ? 1 : -1)) * 1.15, y: MIDDLE.y + (end ? 0.5 : -0.5) }, now, SPLASH_MS, true);
    }
  }

  forget(): void {
    this.on2[0] = this.on2[1] = null;
    this.exits = [];
    this.words = [];
    this.over(0);
  }

  // ── Us ──

  private get aboard(): boolean {
    return this.end >= 0 || this.exits.some((x) => x.id === 0);
  }

  inside(id: number): boolean {
    return this.on2.some((w) => w?.id === id) || this.exits.some((x) => x.id === id);
  }

  hides(id: number): boolean {
    return this.inside(id);
  }

  afloat(): boolean {
    return this.aboard;
  }

  holds(): boolean {
    return this.aboard;
  }

  occupied(): boolean {
    return this.aboard;
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const end = this.on2.findIndex((w) => w?.id === id), x = this.exits.find((e) => e.id === id);
    return end >= 0 ? { ...this.place(end, now), z: 2 } : x ? this.exit(x, now) : null;
  }

  /** Our name goes over both heads. The face behind it is the point. */
  tall(id: number): number {
    return id === 0 && this.end === 0 && this.on2[1] ? 34 : 0;
  }

  gaze(now: number): { x: number; y: number } | null {
    return this.adrift(0, now);
  }

  private get dancing(): boolean {
    const now = performance.now();
    return this.on2.every((w) => w !== null && now >= w.there);
  }

  private get room(): boolean {
    const now = performance.now(), [a, b] = this.on2;
    return now >= this.open && (!a || !b || a.side !== b.side);
  }

  label(): string | null {
    const { host } = this.l, now = performance.now();
    if (this.aboard) return this.end >= 0 && this.dancing ? (this.room ? "Slip past" : "Step aside") : null;
    if (!host.free() || !host.onFoot()) return null;
    const end = ENDS.findIndex((e) => this.far(e.x, e.y) < SHOVE_REACH);
    if (end < 0) return null;
    if (this.dancing) return "Push";
    return !this.on2[end] && now > this.restUntil && this.far(ENDS[end]!.x, ENDS[end]!.y) < PLANK_REACH ? "Cross" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 110) return true;
    this.pressAt = now;
    if (what === "Cross") this.send(After.On);
    else if (what === "Push") this.send(After.Shove);
    else if (what === "Slip past") this.send(After.Past);
    else this.aside(this.on2[this.end]!.side > 0 ? -1 : 1, now);
    return true;
  }

  private aside(side: number, now: number): void {
    const w = this.on2[this.end]!;
    if (w.side === side) return;
    // Our own feet do not wait for an answer
    this.open = Infinity;
    this.move(w, side, now);
    this.send(After.Step, side + 1);
  }

  drop(): boolean {
    if (this.end < 0) return false;
    this.send(After.Off);
    return true;
  }

  slip(now: number): string | null {
    if (this.end < 0) return null;
    if (!this.dancing) return "On the plank";
    if (this.pushes > 4) return "They are pushing from behind";
    return this.met && now - this.met > 14_000 ? "They always know where you are going to be" : "Left or right to step aside, back to turn round";
  }

  /** Arrow keys and thumbs: a fresh press is a step. */
  private feet(now: number): void {
    const i = this.l.host.intent(), x = Math.abs(i.x) > 0.4 ? Math.sign(i.x) : 0, y = Math.abs(i.y) > 0.4 ? Math.sign(i.y) : 0, on = this.end ? -1 : 1;
    if (this.dancing) {
      if (x && x !== this.want.x) this.aside(x, now);
      else if (y === on && y !== this.want.y) {
        this.send(After.Past);
        if (!this.room) {
          this.bumpAt = now;
          if (this.near) tone(150, 90, 0.08, 0.2);
        }
      }
    }
    if (y !== -on || x) this.backAt = 0;
    else if (!this.backAt) this.backAt = now;
    else if (now - this.backAt > HOLD_BACK_MS) {
      this.backAt = now + 1000;
      this.send(After.Off);
    }
    this.want = { x, y };
  }

  private get queue(): RemoteEntity[] {
    return [...this.l.host.entities().values()].filter((q) => q.isNpc && !this.inside(q.id) && Math.abs(q.x - MIDDLE.x) < 1.6 && ENDS.some((e) => Math.abs(q.y - e.y) < 1.6));
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    for (const x of [...this.exits]) this.going(x, now);
    // Should the end of it have got lost
    if (this.on2.some((w) => w && now - w.since > (DANCE_SEC + 20) * 1000)) this.forget();
    if (this.end >= 0) this.feet(now);
    else this.want = { x: 0, y: 0 };
    if (this.dancing && !this.met) {
      this.met = now;
      const [a, b] = this.on2;
      if (this.near) {
        this.utter(a!.id, "Oh. Sorry.", now, 1400);
        this.utter(b!.id, "No, sorry.", now + 500, 1400);
      }
    }
    if (!outdoors || !this.near) return;
    if (now > this.line.next) this.say(this.dancing ? WATCHING : IDLE, now);
    if (this.dancing && now - this.met > 9000 && now - this.chatAt > 2600) {
      this.chatAt = now;
      const q = this.queue[Math.floor(Math.random() * this.queue.length)];
      if (q) {
        q.chatText = pick(QUEUE);
        q.chatUntil = now + 2300;
      }
    }
    if (this.dancing) for (const q of this.queue) if (!q.moving) q.dir = q.y < MIDDLE.y ? Dir.Up : Dir.Down;
  }

  private going(x: Exit, now: number): void {
    const { host } = this.l, u = (now - x.at) / x.ms;
    if (x.wet && u > 0.72 && !x.splashed) {
      x.splashed = true;
      if (this.near) playSfx("splash");
      const ref = this.drop4();
      this.l.addFx(700, now, (v, _s, put) => {
        for (let i = 0; i < 18; i++) put(ref, x.to.x + Math.cos(i * 0.349) * v * (0.7 + (i % 3) * 0.4), x.to.y + Math.sin(i * 0.349) * v * 0.6, 4 * (26 + (i % 4) * 14) * v * (1 - v), 13 - v * 7 - (i % 3) * 2, 13 - v * 7 - (i % 3) * 2, 0, 1 - v * 0.6);
      });
    }
    if (u < 1) return;
    this.exits = this.exits.filter((o) => o !== x);
    if (x.id !== 0) return;
    if (x.wet) {
      const bank = ENDS[x.to.y > MIDDLE.y ? 1 : 0];
      host.transport.throwPlayer(Flight.Toss, x.to.x, x.to.y, bank.x, bank.y, host.grid, now, [], "The stream did not want you either.");
    } else if (Math.hypot(host.me.x - x.to.x, host.me.y - x.to.y) > 2.5) host.elsewhere(x.to.x, x.to.y);
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private drop4(): SpriteRef {
    return this.pic("drop", 5, 5, (box) => {
      box(1, 0, 3, 5, "#8fd4f5");
      box(0, 1, 5, 3, "#8fd4f5");
      box(1, 1, 2, 2, "#ffffff");
    });
  }

  /** In lengths, so that it is under everybody's feet and not only under those in the middle. */
  private lengths(whole: SpriteRef, name: string): SpriteRef[] {
    return Array.from({ length: LENGTHS }, (_, i) => {
      const key = `${name}${i}`, h = whole.h / LENGTHS;
      if (!this.pics.has(key)) this.pics.set(key, { ...whole, sy: whole.sy + i * h, h });
      return this.pics.get(key)!;
    });
  }

  private plank(): SpriteRef {
    return this.pic("plank", 30, 175, (box) => {
      box(0, 0, 30, 175, "#2b1a10");
      box(1, 1, 28, 173, "#9a6b3f");
      for (const [x, c] of [[1, "#b98550"], [2, "#ae7a48"], [9, "#8a5d35"], [15, "#a87445"], [22, "#86592f"], [27, "#6f4826"], [28, "#5c3a1e"]] as const) box(x, 1, 1, 173, c);
      // It is one tree, and it had opinions
      for (const [x, y] of [[7, 34], [20, 77], [11, 121]] as const) {
        box(x - 2, y - 3, 6, 9, "#7d5230");
        box(x - 1, y - 1, 4, 5, "#5c3a1e");
        box(x, y, 2, 3, "#3a2413");
      }
      for (const [x, y, h] of [[5, 8, 18], [18, 20, 30], [12, 60, 22], [24, 92, 26], [6, 88, 20], [17, 134, 24]] as const) box(x, y, 1, h, "#7d5230");
      // Two stakes at each end
      for (const y of [3, 165]) for (const x of [3, 23]) {
        box(x - 1, y - 1, 6, 8, "#2b1a10");
        box(x, y, 4, 6, "#c79a63");
        box(x + 1, y + 1, 2, 2, "#8a5d35");
      }
    });
  }

  private stump(): SpriteRef {
    return this.pic("stump", 26, 16, (box) => {
      box(2, 1, 22, 14, "#2b1a10");
      box(0, 11, 26, 5, "#2b1a10");
      box(3, 2, 20, 5, "#d7ad74");
      box(6, 3, 14, 3, "#c0925a");
      box(9, 4, 8, 1, "#96683a");
      box(3, 7, 20, 7, "#7a4f2c");
      box(1, 12, 24, 3, "#7a4f2c");
      for (const x of [6, 11, 17, 21]) box(x, 8, 1, 6, "#5c3a1e");
    });
  }

  private shade(): SpriteRef {
    return this.pic("shade", 38, 175, (box) => {
      for (let y = 0; y < 175; y += 2) for (let x = (y >> 1) & 1; x < 38; x += 2) box(x, y, 1, 2, "#173a52");
    });
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  private person(look: string, dir: Dir, step: number, x: number, y: number, z: number, h = 32, rot = 0): void {
    const ref = slice(this.l, look, dir, step);
    if (ref) this.add(ref, x, y, z + h / 2, 32, h, { rot, bare: false });
    else this.l.standing(look, x, y, z, dir, 1, false, rot);
  }

  /** `z` runs below the water, and there is nothing left to see by then. */
  private exit(x: Exit, now: number): { x: number; y: number; z: number } {
    const u = Math.max(0, Math.min(1, (now - x.at) / x.ms));
    if (!x.wet) return { x: x.from.x + (x.to.x - x.from.x) * Math.max(0, u * 2 - 1), y: x.from.y + (x.to.y - x.from.y) * u, z: 2 };
    const v = Math.max(0, (u - 0.34) / 0.38);
    return { x: x.from.x + (x.to.x - x.from.x) * Math.min(1, v), y: x.from.y + (x.to.y - x.from.y) * Math.min(1, v), z: 2 + 4 * 26 * v * (1 - Math.min(1.25, v)) };
  }

  collect(now: number): void {
    this.solids.length = 0;
    if (this.far(MIDDLE.x, MIDDLE.y) > 28) return;
    const busy = this.on2.some(Boolean) ? 1 : 0, sway = Math.sin(now * 0.004) * 0.6 * busy;
    const piece = 175 / LENGTHS, north = (i: number) => MIDDLE.y + (((LENGTHS - 1) / 2 - i) * piece) / 32;
    this.lengths(this.shade(), "shade").forEach((ref, i) => this.add(ref, MIDDLE.x + 0.22, north(i) + 0.03, -1, 38, piece, { flat: true, alpha: 0.5 }));
    this.lengths(this.plank(), "plank").forEach((ref, i) => this.add(ref, MIDDLE.x, north(i), 1 + sway, 30, piece, { flat: true }));
    this.add(this.stump(), PARSEE.x, PARSEE.y + 0.02, 8, 26, 16);
    const glad = this.dancing, seat = 9 + (glad ? Math.abs(Math.sin(now * 0.006)) * 1.5 : 0);
    // Whichever way it is more annoying to look
    this.add(slice(this.l, PARSEE_ART, this.exits.some((x) => !x.wet) ? Dir.Down : busy ? Dir.Right : Dir.Down, 1, 0, 27), PARSEE.x, PARSEE.y, seat + 13.5, 32, 27);
    if (now < this.line.until) this.l.words(this.line.text, PARSEE.x, PARSEE.y, 42);
    const bow = Math.max(0, Math.min(1, (now - this.bowAt) / 200, (1500 - now + this.bowAt) / 300));
    this.on2.forEach((w, end) => {
      if (!w) return;
      const p = this.place(end, now), walking = now < w.there, since = now - w.stepAt, hop = since < 170 ? Math.sin((since / 170) * Math.PI) * 7 : 0;
      const step = walking ? stride(now, true) : since < 170 ? (w.side > 0 ? 2 : 0) : 1;
      this.person(w.look, end ? Dir.Down : Dir.Up, step, p.x, p.y, 2 + hop + sway, 32 - bow * 8, w.side * (walking ? 0 : 0.1) * (since < 170 ? 2 : 1));
    });
    for (const x of this.exits) {
      const p = this.exit(x, now), u = (now - x.at) / x.ms;
      if (x.wet && u > 0.74) continue;
      const teeter = x.wet ? (u < 0.34 ? Math.sin(now * 0.05) * 0.35 : (x.to.x > MIDDLE.x ? 1 : -1) * (u - 0.34) * 8) : 0;
      this.person(x.look, x.dir, x.wet ? Math.floor(now / 90) & 1 ? 0 : 2 : stride(now, true), p.x, p.y, p.z, 32, teeter);
    }
    for (const w of this.words) {
      const p = this.adrift(w.id, now);
      // To one side each, so that nobody talks over a face
      const north = this.on2[1]?.id === w.id, out = window.innerWidth < 700 ? 1.3 : 1.9;
      if (p && now < w.until && now > w.until - 1950) this.l.words(w.text, MIDDLE.x + (north ? out : -out), p.y, north ? 30 : 10);
    }
    this.words = this.words.filter((w) => now < w.until);
  }
}
