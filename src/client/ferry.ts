/** Komachi, her boat, and what floats past it (`shared/ferry.ts`). */
import { hash } from "../shared/field";
import { BANKS, boatAt, Ferry, FERRY_REACH, NARROW, SEATS, WIDEST } from "../shared/ferry";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { crocsOut } from "../shared/wani";
import { readDiary } from "./diary";
import type { Deed } from "./mischief_text";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const KOMACHI = "characters/komachi.png";
/** Where they stand in the boat, going north: two and two, with room for her behind. */
const SEAT = [[-0.3, 0.5], [0.3, 0.5], [-0.32, -0.05], [0.32, -0.05]] as const;
/** Nobody has more than this many of the same on their conscience. */
const EACH = 5;
/** Lanterns, at most. */
const LAMPS = 14;

/** What it is called on the river. Whatever is not here does not count. */
const SINS: Partial<Record<Deed, string>> = {
  headbutt: "a headbutt", pitfall: "a hole you dug", catapult: "the catapult", fail: "a failed exam", wrong: "the wrong culprit", remedial: "nine, nine, nine", lost: "a lie about a toaster",
  lake: "that compliment", flop: "a belly-flop", bench: "a stolen bench", basin: "the basin", rope: "a bell rope", horseyear: "a year, kept back", trodden: "a very flat student", flat: "being trodden on, on purpose",
  sumo: "a pushed friend", potato: "a hot potato", crocodiles: "a tall story", bamboo: "a bent stalk", beaker: "what was in the beaker", mochi: "sticky fingers", stairs: "the stairs", tray: "somebody's dinner",
  doodle: "a doodle on a face", trim: "a hedge", sheet: "a borrowed sheet", dinner: "seconds, and thirds", spring: "a whole spring", borrow: "a thing you borrowed", here: "“Here!”, for a friend", caught: "“Here!”, twice",
  swap: "a body, not yours", clubs: "eleven leaflets", adult: "being an adult", toppled: "falling over as one", snowball: "a rolled-up friend", head: "a lost head", puffball: "a friend on a string",
  oni: "beans, at somebody", hares: "a queue you jumped", hole: "the other hole", cloth: "a wet floor", again: "again", pillow: "a pillow", smells: "a stolen customer", eaten: "a history", village: "a village, mislaid",
  marked: "red ink", duo: "somebody else's fault", brink: "an accident, passed on", clonk: "a dent in the moon", instant: "a borrowed instant", eleven: "eleven o'clock, for ages", globe: "a shaken globe",
  dome: "a teaspoon of tea", mirror: "a look in the mirror", qi: "a late palm", letters: "a sentence, dropped", paper: "a folded page", shelf: "a book, not returned", framed: "somebody else's alibi", bats: "nine bats",
  dark: "a hand in the dark", satupon: "a friend, sat upon", reported: "sudo", stuck: "a hole in the lawn", trail: "the poor grass", woke: "a girl, woken up", mind: "what you nearly said", slips: "a slip, on a friend's back", lure: "five yen, on a string", prayer: "a friend, hit with a stick",
};
const NONE = ["Nothing on you at all? Two strokes, then. Do not blink.", "That is suspicious. Nobody is THAT good. Hop in."];
const SOME = ["Hm. It has got a bit wider since you came.", "I have seen worse. Mind the lanterns, they are yours."];
const MANY = ["Bring a packed lunch. That is a WIDE one.", "Oh dear. I cannot see the other side. Can you?"];
const ROWING = ["Ei… ho. Ei… ho.", "It is always wider on Mondays.", "No hurry. Nobody over there is going anywhere.", "That one was yours, too? My."];
const CROCS = ["Mind the crocodiles. They were here first.", "Duck, please. Not you. Them."];
const IDLE = ["Zzz…", "Zzz… six mon… zzz…", "I am not asleep. I am waiting for customers with my eyes shut.", "The boss is not looking, is she?"];
const AWAKE = ["I was only resting my EYES!", "Yes, ma'am! Rowing, ma'am!"];

interface Soul {
  skin: number;
  seat: number;
}

export class FerryView implements Outing {
  readonly solids: Solid[] = [];
  private bank = 0;
  private readonly crew = new Map<number, Soul>();
  /** `shown` runs after `done`: a stroke takes a moment. */
  private trip: { wide: number; done: number; shown: number } | null = null;
  private dozing = false;
  private strokeAt = -Infinity;
  private pressAt = 0;
  private line = { text: "", until: 0, next: 0 };
  private judge = 0;
  private lamps: Array<{ text: string; at: number; side: number }> = [];
  private sins = 0;
  private tickAt = 0;
  private since = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private get me(): { x: number; y: number } {
    return this.l.host.me;
  }

  private far(x: number, y: number): number {
    return this.l.host.room() === "outside" ? Math.hypot(x - this.me.x, y - this.me.y) : Infinity;
  }

  private send(a: Ferry, to?: number): void {
    this.l.host.send({ k: "ferry", x: this.me.x, y: this.me.y, a, to });
  }

  private say(lines: readonly string[], now: number, ms = 3400): void {
    this.line = { text: lines[Math.floor(Math.random() * lines.length)]!, until: now + ms, next: now + ms + 4000 + Math.random() * 5000 };
  }

  private boat(): { x: number; y: number } {
    return boatAt(this.bank, this.trip ? this.trip.shown / this.trip.wide : 0);
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id, at = this.boat(), near = this.afloat() || this.far(at.x, at.y) < 16;
    switch (ev.a) {
      case Ferry.Dock:
        this.forget();
        this.bank = ev.tx ?? 0;
        break;
      case Ferry.Board:
        this.crew.set(id, { skin: ev.skin, seat: ev.tx ?? 0 });
        if (near) playSfx("step");
        if (id === 0) this.weigh(now);
        break;
      case Ferry.Leave:
        this.crew.delete(id);
        break;
      case Ferry.Go:
        this.bank = ev.tx ?? this.bank;
        this.trip = { wide: ev.to ?? NARROW, done: 0, shown: 0 };
        this.dozing = false;
        this.since = now;
        if (!this.afloat()) break;
        this.lay(this.trip.wide);
        if (this.trip.wide > this.sins + NARROW) host.toast(`The river is ${this.trip.wide} strokes wide today. Not all of that is yours.`, 4600);
        else if (this.trip.wide > 8) host.toast(`The river is ${this.trip.wide} strokes wide today. You know why.`, 4600);
        break;
      case Ferry.Stroke:
        if (!this.trip) break;
        this.trip.done = ev.tx ?? this.trip.done;
        this.strokeAt = now;
        if (near) playSfx("splash");
        break;
      case Ferry.Doze:
        this.dozing = true;
        this.say(["Zzz…"], now, 3000);
        if (this.afloat()) host.toast("She has gone to sleep in the middle of the river. There is an oar.", 4600);
        break;
      case Ferry.Wake:
        this.dozing = false;
        this.judge = now;
        this.say(AWAKE, now + 700, 3000);
        if (!near) break;
        host.shake(5, 500);
        playSfx("gong");
        break;
      case Ferry.Land:
        this.land(ev, now);
        break;
    }
  }

  private land(ev: ToyEvent, now: number): void {
    const { host } = this.l, mine = this.crew.get(0), wide = ev.to ?? NARROW;
    this.bank = ev.tx ?? 1 - this.bank;
    this.trip = null;
    this.crew.clear();
    this.dozing = false;
    this.line.next = now + 6000;
    if (!mine) return;
    const b = BANKS[this.bank]!, [sx] = SEAT[mine.seat]!;
    host.elsewhere(Math.round(b.sx + sx * 2), b.sy);
    this.l.float(0, 420, 18);
    playSfx("land");
    host.note("ferry");
    const sec = Math.round((now - this.since) / 1000);
    host.toast(wide <= NARROW ? "Two strokes. She looks at you as if you had cheated." : `Across, in ${wide} strokes and ${sec} seconds. The fare is six mon. She says to owe it to her.`, 5200);
    if (wide <= NARROW) this.l.celebrate();
  }

  /** What is on our conscience, one lantern each. */
  private weigh(now: number): void {
    const { host } = this.l;
    host.settle();
    this.say(this.sins === 0 ? NONE : this.sins < 10 ? SOME : MANY, now, 4200);
  }

  private count(): number {
    const diary = readDiary();
    let n = 0;
    for (const deed of Object.keys(SINS) as Deed[]) n += Math.min(EACH, diary[deed] ?? 0);
    // Reimu has put in a word
    return Math.max(0, Math.min(WIDEST, n - Math.min(EACH, diary.coin ?? 0)));
  }

  private lay(wide: number): void {
    const diary = readDiary(), all = (Object.keys(SINS) as Deed[]).filter((d) => diary[d]).sort((a, b) => diary[b]! - diary[a]!).slice(0, Math.min(LAMPS, wide - 1));
    this.lamps = all.map((d, i) => ({ text: diary[d]! > 1 ? `${SINS[d]}, ${diary[d]} times` : SINS[d]!, at: 1 + ((i + 0.6) * (wide - 1.5)) / all.length, side: i % 2 ? 1 : -1 }));
  }

  forget(): void {
    this.bank = 0;
    this.crew.clear();
    this.trip = null;
    this.dozing = false;
  }

  // ── Us ──

  afloat(): boolean {
    return this.crew.has(0);
  }

  inside(id: number): boolean {
    return this.crew.has(id);
  }

  holds(): boolean {
    return this.afloat();
  }

  occupied(): boolean {
    return this.afloat();
  }

  private seat(s: Soul): { x: number; y: number } {
    const b = this.boat(), [dx, dy] = SEAT[s.seat] ?? SEAT[0];
    return { x: b.x + dx, y: b.y + (this.bank ? -dy : dy) };
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    const s = this.crew.get(id);
    return s ? { ...this.seat(s), z: 3 } : null;
  }

  gaze(): { x: number; y: number } | null {
    return this.afloat() ? this.boat() : null;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.afloat()) return this.trip ? "Row" : "Push off";
    if (this.trip || !host.free() || !host.onFoot()) return null;
    const here = BANKS[this.bank]!, there = BANKS[1 - this.bank]!;
    if (this.crew.size < SEATS && this.far(here.sx, here.sy) < FERRY_REACH - 0.3) return "Get in";
    return this.crew.size === 0 && this.far(there.sx, there.sy) < FERRY_REACH - 0.3 ? "Call the ferry" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 340) return true;
    this.pressAt = now;
    if (this.afloat()) this.send(Ferry.Row);
    else if (what === "Get in") this.send(Ferry.Board, (this.sins = this.count()));
    else this.send(Ferry.Call);
    return true;
  }

  drop(): boolean {
    if (!this.afloat() || this.trip) return false;
    this.send(Ferry.Leave);
    return true;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.tickAt) / 1000), t = this.trip;
    this.tickAt = now;
    if (t) t.shown += (t.done - t.shown) * Math.min(1, dt * 3.2);
    if (!outdoors || now < this.line.next) return;
    const b = this.boat();
    if (this.far(b.x, b.y) < 14) this.say(!t || this.dozing ? IDLE : crocsOut(this.l.host.clockSec(now)) ? CROCS : ROWING, now);
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  private hull(): SpriteRef {
    return this.pic("hull", 48, 84, (box) => {
      // From above: pointed at both ends, planks, two thwarts
      for (let y = 0; y < 84; y++) {
        const u = (y - 41.5) / 42, half = Math.round(22 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.6)));
        if (half < 2) continue;
        box(24 - half, y, half * 2, 1, "#3a2216");
        if (half > 4) box(24 - half + 2, y, half * 2 - 4, 1, "#8a5a34");
        if (half > 6) box(24 - half + 5, y, half * 2 - 10, 1, y % 7 === 0 ? "#4d301d" : "#6b4428");
      }
      for (const y of [22, 44]) {
        box(6, y, 36, 5, "#a87244");
        box(6, y + 4, 36, 1, "#3a2216");
      }
    });
  }

  private scythe(): SpriteRef {
    return this.pic("scythe", 30, 46, (box) => {
      for (let y = 4; y < 46; y++) box(19 + Math.round(Math.sin(y * 0.16)), y, 2, 1, y % 9 ? "#6b4a2c" : "#8a6a44");
      for (let x = 0; x < 19; x++) {
        const y = Math.round(((18 - x) / 18) ** 2 * 9);
        box(x, y + 2, 1, 3 - (x < 5 ? 1 : 0), "#c9d2dc");
        box(x, y + 1, 1, 1, "#f4f8fc");
      }
      box(17, 1, 6, 4, "#8d98a6");
    });
  }

  private lily(): SpriteRef {
    return this.pic("lily", 13, 17, (box) => {
      box(6, 7, 1, 10, "#4b7a3a");
      for (const [x, y] of [[1, 3], [3, 1], [6, 0], [9, 1], [11, 3], [2, 6], [10, 6], [4, 4], [8, 4], [6, 3]] as const) box(x, y, 1, 2, "#e0283c");
      box(4, 5, 5, 2, "#b8142c");
      for (const x of [0, 12]) box(x, 1, 1, 1, "#ff8a7a");
    });
  }

  private lamp(): SpriteRef {
    return this.pic("lamp", 13, 14, (box) => {
      box(1, 1, 11, 10, "#ffdf9a");
      box(1, 1, 11, 1, "#7a4a2a");
      box(4, 4, 5, 5, "#fff6d8");
      box(0, 11, 13, 3, "#5d3a22");
    });
  }

  private mist(): SpriteRef {
    return this.pic("mist", 96, 34, (box) => {
      for (let y = 0; y < 34; y += 2) {
        const half = Math.round(46 * Math.sqrt(1 - ((y - 16) / 18) ** 2));
        for (let x = 48 - half; x < 48 + half; x += 2) if ((x + y) % 4 === 0 || Math.abs(x - 48) < half * 0.72) box(x, y, 2, 2, "#e6ecf4");
      }
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    BANKS.forEach((b, i) => {
      if (this.far(b.sx, b.sy) > 26) return;
      for (let k = 0; k < 9; k++) {
        const x = b.sx + (k - 4) * 0.62 + (hash(i * 50 + k, 1) - 0.5) * 0.4;
        if (Math.abs(x - b.sx) > 0.9) this.add(this.lily(), x, b.sy + (i ? -0.75 : 0.72) + (hash(i * 50 + k, 2) - 0.5) * 0.3, 8, 13, 17, { rot: Math.sin(now * 0.0012 + k) * 0.07 });
      }
    });
    if (this.judge && now - this.judge < 2600) {
      const b = BANKS[1 - this.bank]!;
      const p = this.boat(), way = this.bank ? -1 : 1;
      // Too far away to be seen, and quite near enough to be heard
      this.l.words("KO-MA-CHI!!", p.x + 0.4, Math.abs(b.y - p.y) < 4 ? b.y : p.y + way * 3.4, 30);
    }
    const b = this.boat();
    if (this.far(b.x, b.y) > 26 && !this.afloat()) return;
    const t = this.trip, way = this.bank ? -1 : 1, bob = Math.sin(now * 0.0017) * 1.2, pull = Math.max(0, 1 - (now - this.strokeAt) / 500);
    this.add(this.hull(), b.x, b.y, 1, 48, 84, { flat: true });
    for (const [id, s] of this.crew) {
      const p = this.seat(s);
      this.l.standing(lookSprite(host.skins, id === 0 ? host.mySkin() : s.skin), p.x, p.y, 3 + bob, t && this.bank ? Dir.Down : t ? Dir.Up : Dir.Down, 1, false);
    }
    // She stands behind, and leans on it
    const kx = b.x + 0.1, ky = b.y - way * 0.86, asleep = this.dozing || (!t && this.crew.size === 0);
    this.l.standing(KOMACHI, kx, ky, 3 + bob + (asleep ? -2 : 0), Dir.Down, 1, false, asleep ? 0.22 + Math.sin(now * 0.0011) * 0.05 : pull * 0.12);
    this.add(this.scythe(), kx + 0.42, ky - 0.03, 24 + bob, 30, 46, { rot: asleep ? 0.3 : -0.15 + pull * 0.6 });
    const lx = b.x - 0.1, ly = b.y + way * 1.15;
    this.add(this.lamp(), lx, ly, 14 + bob, 13, 14);
    this.l.light(lx, ly, 16);
    if (now < this.line.until && now > this.line.until - 4300) this.l.words(this.line.text, kx, ky, 42);
    if (t) this.river(t, b, way, now);
  }

  /** What there is to see on the way over, if one is in the boat. */
  private river(t: { wide: number; shown: number }, b: { x: number; y: number }, way: number, now: number): void {
    // 3D has no half-transparent pictures, and a real mist of its own
    const thick = this.l.host.deep() ? 0 : Math.sin(Math.min(1, t.shown / t.wide) * Math.PI) * Math.min(1, t.wide / 9);
    if (thick > 0.05) for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + now * 0.00006, r = 3.1 + hash(i, 5) * 1.8;
      this.add(this.mist(), b.x + Math.cos(a) * r * 1.5, b.y + Math.sin(a) * r, 10 + Math.sin(now * 0.0007 + i) * 4, 128, 46, { alpha: thick * (this.afloat() ? 0.62 : 0.3) });
    }
    if (!this.afloat()) return;
    for (const s of this.lamps) {
      const ahead = (s.at - t.shown) * 1.25;
      if (ahead < -3.5 || ahead > 4) continue;
      const x = b.x + s.side * (1.55 + Math.sin(now * 0.0009 + s.at) * 0.12), y = b.y + way * ahead;
      this.add(this.lamp(), x, y, 7 + Math.sin(now * 0.002 + s.at) * 1.5, 13, 14);
      this.l.light(x, y, 9);
      if (Math.abs(ahead) < 1.3) this.l.words(s.text, b.x + s.side * (window.innerWidth < 700 ? 1.2 : 2.4), y, 18);
    }
  }
}

