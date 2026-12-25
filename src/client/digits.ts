/** Two digits (`shared/digits.ts`): the wheels over everybody's head, whatever is under them, and three tiles of beard. */
import { BABY, BEARD, CARRY_REACH, Digit, FEED_REACH, GROWN, OFFER_SEC, PIN_MS, TRAILS_FROM, TRAY, TRAY_REACH, WAIL_MS } from "../shared/digits";
import { festive } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { seasonNow } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import { agedSheet, carry, housing, HOUSING_H, HOUSING_W, mochi, rattle, strand, tear, tip, tray, wheel, WHEEL_DX } from "./digits_art";
import { AT, BORN, DUCKED, FOOT, NOT, PEEK, PULLED, REPAID, THEIRS, THERE, UP } from "./digits_lines";
import { clatter, cry, drum, gulp, knock, pop, tick, twang } from "./digits_sfx";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** A mouthful, then the wheels, and only then does it show. */
const SWALLOW_MS = 260;
const ROLL_MS = 1250;
/** With the last one there is something on the floor to be looked at first. */
const HUSH_MS = 620;
const SHOWN_MS = 5200;
const CLOSE = 2.2;
const LIES_MS = 9000;
const LINKS = 12;
const LINK = BEARD / LINKS;
const TREAD = 0.5;
const NOD_MS = 6500;
/** From the waistcoat on every other step is made of wood. */
const STICK_FROM = 60;
const PACE: Readonly<Record<number, number>> = { 5: 0.86, 6: 0.74, 7: 0.58, 8: 0.5, 9: 0.44, 0: 0.5 };

interface Years {
  age: number;
  /** What it said before. */
  was: number;
  /** Swallowed at, by our own clock. */
  at: number;
  /** It says that whatever one does. */
  stuck: string | null;
  heard: number;
  /** It has gone down, and shows. */
  done: boolean;
}
interface Mouthful {
  by: number;
  from: number;
  until: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const ease = (u: number): number => u * u * (3 - 2 * u);
const AHEAD: Readonly<Record<Dir, readonly [number, number]>> = { [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0], [Dir.Up]: [0, 1] };
const settled = (y: Years, now: number): boolean => now - y.at > SWALLOW_MS + ROLL_MS + (y.age === BABY ? HUSH_MS : 0);

/** What the wheels say `ms` after the swallow. More than a hundred is a hundred too many. */
export function reading(y: { age: number; was: number; stuck: string | null }, ms: number): number {
  const u = Math.max(0, Math.min(1, (ms - SWALLOW_MS) / ROLL_MS));
  if (y.stuck === null) return y.was + ((y.age - y.was + 100) % 100) * ease(u);
  // Up, a moment's thought, and back
  if (y.stuck === "kaguya" || y.stuck === "mokou" || y.stuck === "yuyuko") return y.age + 11 * ease(Math.min(1, u * 2.4, (1 - u) * 3.4));
  if (y.stuck === "eirin" || y.stuck === "cirno") return y.age + (y.stuck === "cirno" ? 100 : 300) * (1 - u) ** 2;
  return y.age + 0.45 * Math.abs(Math.sin(u * Math.PI * 3)) * (1 - u);
}

export class DigitsView implements Outing {
  readonly solids: Solid[] = [];
  private readonly years = new Map<number, Years>();
  private readonly hands = new Map<number, number>();
  /** Who is about to have one. */
  private readonly offers = new Map<number, Mouthful>();
  /** Baby, and whoever has it. */
  private readonly arms = new Map<number, number>();
  private readonly crying = new Map<number, number>();
  private readonly rattling = new Map<number, { to: number; until: number; beat: number }>();
  private readonly beards = new Map<number, { at: number; links: Array<{ x: number; y: number }> }>();
  private readonly pins = new Map<number, { by: number; at: number; x: number; y: number }>();
  private readonly strides = new Map<number, { x: number; y: number; d: number; still: number }>();
  private fallen: Array<{ x: number; y: number; at: number }> = [];
  private readonly painted = new Set<string>();
  private bills: Array<{ at: number; run(now: number): void }> = [];
  private readonly kit: Record<"box" | "one" | "tray" | "tear" | "tip" | "puff", SpriteRef>;
  private pressAt = 0;
  private treadAt = 0;
  private dragAt = 0;
  private readonly told = new Set<string>();

  constructor(private readonly l: OutingLender) {
    const { art } = l;
    this.kit = {
      box: housing(art), one: carry(art), tray: tray(art), tear: tear(art), tip: tip(art),
      puff: art(10, 9, (box) => {
        box(2, 0, 6, 9, "#a8adc6");
        box(0, 2, 10, 5, "#a8adc6");
        box(2, 1, 6, 6, "#ffffff");
        box(1, 3, 8, 3, "#ffffff");
      }),
    };
  }

  // ── Small things ──

  private get open(): boolean {
    return festive(seasonNow());
  }

  private get outside(): boolean {
    return this.l.host.room() === "outside";
  }

  private body(id: number): { x: number; y: number; z: number; dir: Dir; moving: boolean } | null {
    const { host } = this.l, p = this.l.where(id);
    if (!p) return null;
    if (id === 0) return { ...p, z: p.z + this.l.px(0), dir: this.l.facing(0, host.me.dir), moving: host.me.moving };
    const e = host.entities().get(id);
    return e && !e.sitting ? { ...p, z: p.z + this.l.px(id), dir: this.l.facing(id, e.dir), moving: e.moving } : null;
  }

  private far(x: number, y: number): number {
    const { me } = this.l.host;
    return this.outside ? Math.hypot(x - me.x, y - me.y) : Infinity;
  }

  private loud(id: number, reach = 16): number {
    const p = this.body(id);
    return p ? Math.max(0, 1 - this.far(p.x, p.y) / reach) : 0;
  }

  private send(a: Digit, to?: number, tx?: number): void {
    const { host } = this.l;
    host.send({ k: "digits", x: host.me.x, y: host.me.y, a, to, tx });
  }

  private later(ms: number, run: (now: number) => void): void {
    this.bills.push({ at: performance.now() + ms, run });
  }

  private say(id: number, text: string, now: number, ms = 3600): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  private char(id: number): string {
    const e = this.l.host.entities().get(id);
    return e?.isNpc ? (this.l.host.skins[e.skinIdx]?.id ?? "") : "";
  }

  private once(key: string, text: string, ms: number): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  private poof(id: number, n: number, now: number): void {
    const p = this.body(id);
    if (!p || this.far(p.x, p.y) > 24) return;
    const { puff } = this.kit;
    this.l.addFx(620, now, (u, _s, put) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.4, d = 0.2 + 0.75 * (1 - (1 - u) ** 2), k = 1.9 * (1 - u * 0.7);
        put(puff, p.x + Math.cos(a) * d, p.y - 0.1 + Math.sin(a) * d * 0.4, 14 + Math.sin(a) * 9 + u * 8, 10 * k, 9 * k);
      }
    });
  }

  /** As they look just now: the years they had until it has gone down. */
  private look(id: number, now: number): number | null {
    const y = this.years.get(id);
    if (!y || y.stuck !== null) return null;
    const n = settled(y, now) ? y.age : y.was;
    return n === GROWN || n === 19 ? null : n;
  }

  private baby(id: number): boolean {
    return this.years.get(id)?.age === BABY;
  }

  guise(id: number, sheet: string): string | null {
    const now = performance.now(), n = this.look(id, now);
    if (n === null || !sheet.startsWith("characters/")) return null;
    const loud = n === BABY && now < (this.crying.get(id) ?? 0), key = `${sheet}#${Math.floor(n / 10)}${loud ? "!" : ""}`;
    if (this.painted.has(key)) return key;
    const ref = this.l.sprite(sheet);
    if (!ref) return null;
    this.l.clothe(key, agedSheet(ref, Math.floor(n / 10), loud));
    this.painted.add(key);
    return key;
  }

  gait(): number {
    const n = this.look(0, performance.now());
    return n === null || !this.l.host.onFoot() ? 1 : (PACE[Math.floor(n / 10)] ?? 1);
  }

  holds(): boolean {
    return performance.now() < (this.pins.get(0)?.at ?? -Infinity) + PIN_MS;
  }

  pulls(): boolean {
    return this.arms.has(0);
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    const by = this.arms.get(id);
    if (by === undefined || by === id || this.arms.has(by)) return null;
    const p = this.body(by);
    if (!p) return null;
    const [dx, dy] = AHEAD[p.dir];
    return { x: p.x + dx * 0.3, y: p.y + (dy > 0 ? 0.06 : -0.08), z: p.z + 9 + Math.sin(performance.now() * 0.011) };
  }

  turns(id: number): Dir | null {
    const pin = this.pins.get(id);
    if (!pin) return null;
    const ms = performance.now() - pin.at, a = this.l.where(id), b = this.l.where(pin.by);
    if (ms < 650 || ms > PIN_MS || !a || !b) return null;
    const dx = b.x - a.x, dy = b.y - a.y;
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
  }

  private shows(id: number, now: number): boolean {
    const y = this.years.get(id);
    if (y && now - y.at < SHOWN_MS) return true;
    const p = this.body(id), { me } = this.l.host;
    for (const by of this.arms.values()) if (by === id) return false;
    if (!p || (y && !y.stuck ? false : id !== 0)) return false;
    if (id === 0) return this.open && (Math.hypot(me.x - TRAY.x, me.y - TRAY.y) < 2.6 || (y !== undefined && [...this.l.host.entities().values()].some((e) => !e.sitting && Math.hypot(e.x - me.x, e.y - me.y) < CLOSE)));
    return Math.hypot(p.x - me.x, p.y - me.y) < CLOSE;
  }

  tall(id: number): number {
    return this.outside && (id === 0 || this.years.has(id)) && this.shows(id, performance.now()) ? HOUSING_H + 3 : 0;
  }

  ails(id: number): readonly string[] {
    const n = this.look(id, performance.now());
    return n === null ? [] : [n === BABY ? "age: 08 (carry lost)" : `age: ${n}`];
  }

  // ── The key ──

  /** Whoever is close enough to be fed, those in front of us first. */
  private mouth(): number {
    const { host } = this.l, { me } = host, [dx, dy] = AHEAD[me.dir];
    let best = 0, least = FEED_REACH;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - me.x, e.y - me.y);
      if (e.sitting || d > FEED_REACH || this.char(e.id) === "koishi") continue;
      const score = d - ((e.x - me.x) * dx + (e.y - me.y) * dy) * 0.4;
      if (score < least) [least, best] = [score, e.id];
    }
    return best;
  }

  private cradle(): number {
    const { me } = this.l.host;
    for (const id of this.years.keys()) {
      const p = id !== 0 && this.baby(id) && !this.arms.has(id) ? this.l.where(id) : null;
      if (p && Math.hypot(p.x - me.x, p.y - me.y) < CARRY_REACH) return id;
    }
    return 0;
  }

  private armful(): number {
    for (const [id, by] of this.arms) if (by === 0) return id;
    return 0;
  }

  private act(): { label: string; run(now: number): void } | null {
    const { host } = this.l, { me } = host, now = performance.now();
    if (!this.outside) return null;
    if (this.baby(0)) {
      if (!settled(this.years.get(0)!, now)) return null;
      return { label: "Wail", run: () => void (now > (this.crying.get(0) ?? 0) && this.send(Digit.Wail)) };
    }
    if (!host.free()) return null;
    if (this.armful()) return { label: "Put down", run: () => this.send(Digit.Carry, 0) };
    const n = this.hands.get(0) ?? 0, b = n === 0 ? this.cradle() : 0;
    if (b) return { label: "Pick up", run: () => this.send(Digit.Carry, b) };
    if (this.open && n === 0 && Math.hypot(me.x - TRAY.x, me.y - TRAY.y) < TRAY_REACH) return { label: "Take mochi", run: () => this.send(Digit.Take) };
    if (n === 0) return null;
    const to = this.mouth();
    return { label: to ? "Say aah" : "Eat it", run: () => void (this.offers.has(to) || this.send(Digit.Feed, to)) };
  }

  label(): string | null {
    return this.act()?.label ?? null;
  }

  urgent(): boolean {
    return this.baby(0) && this.label() !== null;
  }

  use(now: number): boolean {
    const a = this.act();
    if (!a) return false;
    if (now - this.pressAt > 260) {
      this.pressAt = now;
      a.run(now);
    }
    return true;
  }

  drop(): boolean {
    if (!this.outside) return false;
    if (this.arms.has(0) || this.armful()) this.send(Digit.Carry, 0);
    else if ((this.years.get(0)?.age ?? GROWN) !== GROWN) this.send(Digit.End);
    else if (this.hands.has(0)) this.send(Digit.Drop);
    else return false;
    return true;
  }

  // ── What we are told ──

  forget(): void {
    for (const m of [this.years, this.hands, this.offers, this.arms, this.crying, this.rattling, this.beards, this.pins]) m.clear();
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, mine = (id: number | undefined) => (id === host.myId() ? 0 : (id ?? 0)), id = mine(ev.id), to = mine(ev.to);
    switch (ev.a) {
      case Digit.Hand: {
        const n = ev.to ?? 0, had = this.hands.get(id) ?? 0;
        if (n) this.hands.set(id, n);
        else this.hands.delete(id);
        if (id !== 0 || n <= had) break;
        playSfx("coin", 0.6);
        this.once("hand", "Everybody is a year older at New Year. These are strong ones, and go by elevens. X feeds whoever is close, or you.", 5600);
        break;
      }
      case Digit.Offer:
        this.offered(id, to, ev, now);
        break;
      case Digit.Eaten:
        this.eaten(id, to, ev, now);
        break;
      case Digit.Dodge:
        this.offers.delete(to);
        this.l.hop(to, now);
        if (id === 0) host.toast("They are quicker than they look.", 2200);
        if (to === 0) host.toast("Still the same age. For now.", 2200);
        this.say(ev.id, pick(DUCKED), now);
        break;
      case Digit.End:
        this.over(id, now);
        break;
      case Digit.Wail:
        this.wailed(id, now);
        break;
      case Digit.Soothe: {
        const ms = Math.max(0, (ev.at ?? 0) - host.clockSec(now)) * 1000, first = this.rattling.size === 0;
        this.rattling.set(id, { to, until: now + ms, beat: 0 });
        this.say(id, first ? PEEK[0] : pick(THERE), now);
        if (first) this.later(1700, (then) => {
          this.say(id, PEEK[1], then, 2000);
          this.l.hop(id, then);
        });
        break;
      }
      case Digit.Carry:
        this.lifted(ev, id, to, mine(ev.tx), now);
        break;
      case Digit.Yank:
        this.yanked(id, to, now);
        break;
    }
  }

  private offered(by: number, to: number, ev: ToyEvent, now: number): void {
    const ms = Math.min(OFFER_SEC * 1000, Math.max(200, ((ev.at ?? 0) - this.l.host.clockSec(now)) * 1000));
    this.offers.set(to, { by, from: now, until: now + ms });
    if (this.char(by)) this.say(by, pick(REPAID), now, 2400);
    if (to !== 0 || by === 0) return;
    playSfx("boing");
    this.once("offer", "That is for you, and it is eleven years. Step away!", 2600);
  }

  private eaten(by: number, to: number, ev: ToyEvent, now: number): void {
    const { host } = this.l, age = ev.tx ?? GROWN, old = this.years.get(to), quiet = ev.ty === 2, char = this.char(to);
    this.offers.delete(to);
    const stuck = ev.ty === 1 ? char || "remilia" : null;
    this.years.set(to, { age, was: quiet ? age : (old?.age ?? GROWN), at: quiet ? -Infinity : now, stuck, heard: -1, done: quiet });
    if (quiet) return;
    gulp(this.loud(to));
    this.l.hop(to, now);
    this.crumbs(to, now);
    if (by === 0) host.note("aged");
  }

  private crumbs(id: number, now: number): void {
    const p = this.body(id);
    if (!p) return;
    const { puff } = this.kit;
    this.l.addFx(420, now, (u, _s, put) => {
      for (let i = 0; i < 5; i++) put(puff, p.x + (i - 2) * 0.16 * (0.4 + u), p.y - 0.1, 14 + Math.sin(u * Math.PI) * (7 + (i % 3) * 4) - u * 9, 4, 4);
    });
  }

  /** The wheels have stopped, and now it shows. */
  private arrives(id: number, y: Years, now: number): void {
    y.done = true;
    const { host } = this.l, char = this.char(id), stage = Math.floor(y.age / 10);
    if (y.stuck !== null) {
      this.say(id, NOT[char] ?? NOT.remilia!, now, 5200);
      return;
    }
    if (y.age === 19) {
      this.poof(id, 7, now);
      playSfx("gap", this.loud(id));
      if (id === 0) host.toast("Nineteen. It all goes round. You may start again.", 3800);
      this.beards.delete(id);
      return;
    }
    if (y.age === BABY) {
      this.poof(id, 9, now);
      pop(this.loud(id));
      this.l.hop(id, now);
      this.beards.delete(id);
      this.say(id, pick(BORN), now, 2200);
      if (id === 0) {
        host.shake(5, 260);
        host.toast("108. There was no room for the 1. X wails. Shift+X grows up.", 5600);
      }
      return;
    }
    this.poof(id, 5, now);
    this.say(id, THEIRS[char]?.[stage] ?? pick(AT[stage] ?? AT[3]!), now);
    if (id === 0 && y.age === TRAILS_FROM) this.once("beard", "Your beard follows you now. Everybody else is about to stand on it.", 4600);
  }

  private over(id: number, now: number): void {
    const had = this.look(id, now) !== null;
    this.years.delete(id);
    this.beards.delete(id);
    this.crying.delete(id);
    this.pins.delete(id);
    if (!had) return;
    this.poof(id, 8, now);
    playSfx("gap", this.loud(id));
    if (id === 0) this.l.host.toast("Twenty again. Nobody can explain it. Nobody should try.", 3400);
  }

  private wailed(id: number, now: number): void {
    this.crying.set(id, now + WAIL_MS);
    cry(this.loud(id, 24));
    const p = this.body(id);
    if (!p) return;
    if (this.far(p.x, p.y) < 20) this.l.host.waves(p.x, p.y);
    if (id === 0) this.l.host.shake(2, 700);
    this.l.react(p.x, p.y, 5, 2, ["It is so LOUD.", "Whose is that?", "Somebody DO something."], now);
  }

  private lifted(ev: ToyEvent, by: number, to: number, down: number, now: number): void {
    if (ev.to === 0) {
      if (this.arms.delete(down) && this.baby(down)) this.l.hop(down, now);
      return;
    }
    this.arms.set(to, by);
    playSfx("boing", this.loud(to) * 0.6);
    this.say(by, pick(UP), now);
    if (to === 0) this.once("arms", "Up. You are being taken somewhere. Shift+X wriggles.", 3200);
  }

  private yanked(id: number, by: number, now: number): void {
    const { host } = this.l, foot = this.l.where(by);
    if (!foot) return;
    this.pins.set(id, { by, at: now, x: foot.x, y: foot.y });
    twang(this.loud(id));
    this.l.hop(id, now);
    if (id === 0) {
      host.shake(4, 220);
      host.toast(`${host.nameOf(by) ?? "Somebody"} is standing on your beard.`, 2400);
    }
    if (by === 0) host.note("beard");
    this.later(500, (then) => this.say(id, pick(PULLED), then, 2800));
    this.later(id === 0 ? 500 : 1500, (then) => this.say(by, pick(FOOT), then, 2600));
  }

  // ── From one moment to the next ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    if (this.bills.length > 0) {
      const due = this.bills.filter((b) => now >= b.at);
      if (due.length > 0) this.bills = this.bills.filter((b) => now < b.at);
      for (const b of due) b.run(now);
    }
    for (const [id, y] of this.years) {
      if (id !== 0 && !host.entities().has(id)) {
        for (const m of [this.years, this.beards, this.crying, this.pins, this.strides, this.hands]) m.delete(id);
        continue;
      }
      if (!y.done) this.count(id, y, now);
      else if (now - y.at > SHOWN_MS && (y.stuck !== null || y.age === 19)) this.years.delete(id);
      else this.walks(id, y, now);
    }
    for (const [id, q] of this.rattling) {
      if (now > q.until || !host.entities().has(id)) this.rattling.delete(id);
      else if (Math.floor(now / 115) !== q.beat) drum(this.loud(id), ((q.beat = Math.floor(now / 115)) & 1) === 0);
    }
    for (const [to, o] of this.offers) if (now > o.until + 900) this.offers.delete(to);
    for (const [id, pin] of this.pins) if (now > pin.at + PIN_MS) {
      this.pins.delete(id);
      this.l.hop(id, now);
    }
    this.fallen = this.fallen.filter((f) => now - f.at < LIES_MS);
    if (!outdoors) return;
    this.dragged();
    this.tread(now);
  }

  /** The wheels go round, and are heard to. */
  private count(id: number, y: Years, now: number): void {
    const v = reading(y, now - y.at), n = Math.floor(v + 0.001), loud = this.loud(id);
    if (n !== y.heard) {
      if (y.heard >= 0) tick(loud, now - y.at > SWALLOW_MS + ROLL_MS - 60);
      if (y.heard >= 0 && y.heard < 100 && n >= 100 && y.stuck === null) {
        const p = this.body(id);
        if (p) this.fallen.push({ x: p.x, y: p.y, at: now });
        clatter(loud);
      }
      y.heard = n;
    }
    if (settled(y, now)) this.arrives(id, y, now);
  }

  private walks(id: number, y: Years, now: number): void {
    const p = this.body(id);
    if (!p) return;
    const w = this.strides.get(id) ?? { x: p.x, y: p.y, d: 0, still: now }, d = Math.hypot(p.x - w.x, p.y - w.y);
    this.strides.set(id, w);
    if (d > 0.01) w.still = now;
    w.x = p.x;
    w.y = p.y;
    w.d += Math.min(d, 0.5);
    if (y.age >= STICK_FROM && w.d > 0.8) {
      w.d = 0;
      knock(this.loud(id, 9));
    }
    if (y.age === TRAILS_FROM) this.trails(id, p, now);
  }

  /** Every bit of it goes where the bit in front of it was, and no sooner than it has to. */
  private trails(id: number, p: { x: number; y: number; dir: Dir }, now: number): void {
    const [dx, dy] = AHEAD[p.dir], pin = this.pins.get(id);
    let b = this.beards.get(id);
    if (!b || Math.hypot(b.links[0]!.x - p.x, b.links[0]!.y - p.y) > 3) this.beards.set(id, (b = { at: now, links: Array.from({ length: LINKS + 1 }, (_, i) => ({ x: p.x - dx * i * 0.02 + 0.001 * i, y: p.y - dy * i * 0.02 - 0.001 * i })) }));
    const { links } = b, long = LINK * ease(Math.min(1, (now - b.at) / 900));
    links[0]!.x = p.x + dx * 0.12;
    links[0]!.y = p.y + dy * 0.12;
    if (pin) {
      // As straight as a string, and as loud
      const vx = pin.x - links[0]!.x, vy = pin.y - links[0]!.y, d = Math.hypot(vx, vy) || 1, n = Math.max(2, Math.min(LINKS, Math.round(d / LINK))), hum = Math.sin(now * 0.09) * 0.07 * Math.max(0, 1 - (now - pin.at) / 900);
      for (let i = 1; i <= n; i++) {
        const u = i / n, k = Math.sin(u * Math.PI) * hum;
        links[i]!.x = links[0]!.x + vx * u - (vy / d) * k;
        links[i]!.y = links[0]!.y + vy * u + (vx / d) * k;
      }
      return;
    }
    // A new one unrolls behind them
    if (now - b.at < 900) for (let i = 1; i <= LINKS; i++) {
      links[i]!.x = links[0]!.x - dx * i * long + Math.sin(i * 0.9) * 0.1;
      links[i]!.y = links[0]!.y - dy * i * long - (dx ? Math.sin(i * 0.7) * 0.12 : 0);
    } else for (let i = 1; i <= LINKS; i++) {
      const a = links[i - 1]!, q = links[i]!, d = Math.hypot(q.x - a.x, q.y - a.y);
      if (d <= LINK) continue;
      q.x = a.x + ((q.x - a.x) / d) * LINK;
      q.y = a.y + ((q.y - a.y) / d) * LINK;
    }
  }

  private underfoot(id: number, x: number, y: number): boolean {
    return this.beards.get(id)?.links.some((q, i) => i > 1 && Math.hypot(q.x - x, q.y - y) < TREAD) ?? false;
  }

  /** Whose foot is on whose beard. */
  private tread(now: number): void {
    const { host } = this.l, { me } = host;
    if (now < this.treadAt || this.beards.size === 0) return;
    if (host.free() && host.onFoot()) for (const id of this.beards.keys()) {
      if (id === 0 || this.pins.has(id) || !(me.moving || this.body(id)?.moving) || !this.underfoot(id, me.x, me.y)) continue;
      this.treadAt = now + 5000;
      this.send(Digit.Yank, id, 1);
      return;
    }
    if (!this.beards.has(0) || !me.moving || this.pins.has(0)) return;
    for (const e of host.entities().values()) if (e.isNpc && !e.sitting && this.underfoot(0, e.x, e.y)) {
      this.treadAt = now + 9000;
      this.send(Digit.Yank, e.id, 0);
      return;
    }
  }

  /** In somebody's arms: along we go. */
  private dragged(): void {
    const by = this.arms.get(0), p = by === undefined ? null : this.l.where(by), { host } = this.l, now = performance.now(), dt = Math.min(0.05, (now - this.dragAt) / 1000);
    this.dragAt = now;
    if (!p) return;
    const dx = p.x - host.me.x, dy = p.y - host.me.y, d = Math.hypot(dx, dy);
    if (d > 0.25) host.tug((dx / d) * Math.min(60, d * 34) * dt, (dy / d) * Math.min(60, d * 34) * dt, true);
  }

  // ── Pictures ──

  collect(now: number): void {
    this.solids.length = 0;
    if (!this.outside) return;
    if (this.open && this.far(TRAY.x, TRAY.y) < 26) this.add(this.kit.tray, TRAY.x, TRAY.y, 25, 48, 50, { bare: false });
    for (const b of this.beards.values()) this.hair(b.links);
    for (const f of this.fallen) this.lost(f, now);
    for (const [id, n] of this.hands) this.stack(id, n, now);
    for (const [to, o] of this.offers) this.morsel(to, o, now);
    for (const [id, until] of this.crying) if (now < until) this.tears(id, now);
    for (const [id, q] of this.rattling) this.shaken(id, q, now);
    for (const id of new Set([0, ...this.years.keys()])) {
      if (this.shows(id, now)) this.counter(id, now);
      const w = this.strides.get(id), n = this.look(id, now) ?? 0, p = this.body(id);
      if (p && w && n >= 75 && now - w.still > NOD_MS && this.far(p.x, p.y) < 12 && !this.shows(id, now) && Math.floor(now / 1400) % 4) this.l.words("z z z", p.x + 0.5, p.y - 0.05, p.z + 27);
    }
  }

  private counter(id: number, now: number): void {
    const p = this.body(id);
    if (!p || this.far(p.x, p.y) > 20) return;
    const y = this.years.get(id), ms = y ? now - y.at : Infinity, v = y ? reading(y, ms) : GROWN;
    const jolt = y && ms > SWALLOW_MS && ms < SWALLOW_MS + ROLL_MS ? Math.sin(now * 0.05) * 1.1 : 0, z = p.z + 45 + jolt, hot = y !== undefined && ms > SWALLOW_MS + ROLL_MS && ms < SWALLOW_MS + ROLL_MS + 900 && Math.floor(ms / 130) % 2 === 0;
    const { art } = this.l, ones = v % 10, tens = (v / 10) % 10, past = Math.floor(ones) === 9 ? ones - 9 : 0;
    this.add(this.kit.box, p.x, p.y - 0.1, z, HOUSING_W, HOUSING_H);
    for (const [n, part, side] of [[Math.floor(tens + 1e-6), past, -1], [Math.floor(ones + 1e-6), ones - Math.floor(ones + 1e-6), 1]] as const) {
      const ref = wheel(art, n % 10, Math.max(0, Math.min(7, Math.floor(part * 8))), hot);
      this.add(ref, p.x + (side * WHEEL_DX) / 32, p.y - 0.12, z, ref.w, ref.h);
    }
    if (y?.stuck === "eirin" && ms < 2200) for (let i = 0; i < 3; i++) {
      const u = (now / 700 + i / 3) % 1;
      this.add(this.kit.puff, p.x + (i - 1) * 0.2, p.y - 0.13, z + 8 + u * 20, 6 + u * 6, 5 + u * 5);
    }
  }

  /** The figure there was no place for. */
  private lost(f: { x: number; y: number; at: number }, now: number): void {
    const t = (now - f.at) / 1000, u = Math.min(1, t / 0.44), { one } = this.kit;
    const hop = t < 0.44 ? 45 * (1 - u * u) : t < 0.66 ? 13 * Math.sin(((t - 0.44) / 0.22) * Math.PI) : t < 0.8 ? 5 * Math.sin(((t - 0.66) / 0.14) * Math.PI) : 0;
    const k = Math.min(1, (LIES_MS / 1000 - t) * 3);
    this.add(one, f.x - 0.5 - Math.min(1, t / 0.8) * 0.75, f.y - 0.15, hop + 6 * k, 11 * k, 14 * k, { rot: -Math.min(1, t / 0.8) * Math.PI * 0.5 * 3, bare: t < 0.8 });
  }

  private hair(links: ReadonlyArray<{ x: number; y: number }>): void {
    if (this.far(links[0]!.x, links[0]!.y) > 24) return;
    const { art } = this.l;
    for (let i = links.length - 2; i >= 0; i--) {
      const a = links[i]!, b = links[i + 1]!, ref = strand(art, i), d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d < 0.02) continue;
      const rot = Math.atan2(a.y - b.y, b.x - a.x);
      if (i === links.length - 2) this.add(this.kit.tip, b.x + ((b.x - a.x) / d) * 0.16, b.y + ((b.y - a.y) / d) * 0.16, 1, 9, 5, { flat: true, rot });
      this.add(ref, (a.x + b.x) / 2, (a.y + b.y) / 2, 1, Math.max(12, d * 32 + 4), ref.h, { flat: true, rot });
    }
  }

  private stack(id: number, n: number, now: number): void {
    const p = this.body(id);
    if (!p || this.far(p.x, p.y) > 20) return;
    const side = p.dir === Dir.Left ? -1 : 1, ref = mochi(this.l.art, n), wob = p.moving ? Math.sin(now * 0.018) * 0.12 : 0;
    this.add(ref, p.x + side * 0.42, p.y + (p.dir === Dir.Up ? 0.1 : -0.12), p.z + 9 + ref.h * 0.42, ref.w * 0.85, ref.h * 0.85, { rot: wob });
  }

  /** From one hand to another mouth. */
  private morsel(to: number, o: Mouthful, now: number): void {
    const a = this.body(o.by), b = this.body(to);
    if (!a || !b || now > o.until + 60) return;
    const u = Math.min(1, (now - o.from) / (o.until - o.from)), ref = mochi(this.l.art, 1), [dx, dy] = AHEAD[b.dir];
    const near = Math.min(1, u * 2.6), last = Math.max(0, (u - 0.82) / 0.18), hover = to === 0 && o.by !== 0 ? Math.sin(now * 0.03) * 1.5 : 0;
    const mx = b.x + dx * 0.3, my = Math.min(b.y, a.y) - 0.1 + (dy > 0 ? 0.05 : 0);
    const x = o.by === to ? b.x + dx * 0.24 * (1 - last) : a.x + (mx - a.x) * ease(near) * (0.72 + 0.28 * last), z = o.by === to ? 12 + 6 * ease(near) : 16 + Math.sin(near * Math.PI) * 8 + hover, k = 1.1 - 0.75 * last;
    this.add(ref, x, o.by === to ? b.y - 0.1 : a.y + (my - a.y) * ease(near), b.z * near + z, ref.w * k, ref.h * k);
  }

  private tears(id: number, now: number): void {
    const p = this.body(id);
    if (!p || this.far(p.x, p.y) > 20) return;
    for (let i = 0; i < 8; i++) {
      const u = (now / 520 + i / 8) % 1, side = i % 2 ? 1 : -1;
      this.add(this.kit.tear, p.x + side * (0.18 + u * (0.6 + (i % 3) * 0.2)), p.y - 0.1, p.z + 12 + Math.sin(u * Math.PI) * 13 - u * 8, 5, 5);
    }
  }

  private shaken(id: number, q: { to: number }, now: number): void {
    const p = this.body(id), b = this.body(q.to);
    if (!p || !b) return;
    const side = b.x < p.x ? -1 : 1, way = (Math.floor(now / 115) & 1) as 0 | 1, ref = rattle(this.l.art, way);
    this.add(ref, p.x + side * 0.5, p.y - 0.12, p.z + 22, ref.w * 1.15, ref.h * 1.15, { rot: (way ? 0.22 : -0.22) + side * 0.15 });
  }
}
