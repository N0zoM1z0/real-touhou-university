/** The three-day monk (`shared/daruma.ts`): what we have given up, what rolls after us because of it, and its forehead. */
import { GIANT, LAKE_AT, LAKE_WAY, NEXT_SEC, NOTHING, ROLL_PACE, SIZES, STAND, STAND_REACH, Vow, WAY_LEN, wayAt } from "../shared/daruma";
import { feastDay, festive, newYearIs } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { seasonNow } from "../shared/season";
import type { ToyEvent } from "../shared/toys";
import { brush, daruma, Mood, sash, sashSize, stall, star } from "./daruma_art";
import { AFTER, type Habit, LATER, SEEN, SIGH, SLIPS, sashOf, SWEARS, vowOf, WAYS, WITNESS } from "./daruma_lines";
import { keep, lastDeed, overhear } from "./diary";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { safeLocalGet, safeLocalSet } from "./stored";
import type { Solid } from "./strays";
import { tone } from "./tones";

const KEY = "rtu.vow";
const PX = [22, 28, 34, 41, 48, 56] as const;
const HOUSE = 118;
/** Down, up in an arc, and against the head. */
const CROUCH_MS = 420;
const LEAP_MS = 260;
const BACK_MS = 420;
const GROW_MS = 420;
/** A big one takes longer to make up its mind. */
const WEIGHS_MS = 1300;
const STARE_MS = 3200;
const FALL_MS = 650;
/** Nobody breaks a promise in the same breath, nor twice in one. */
const GRACE_MS = 3500;
const SORE_MS = 9000;
const IDLE_MS = 14_000;
const PUSH_MS = 160;
/** So long at least, by the wall, before it believes us. */
const KEEP_MS = 5 * 60_000;
const PAINT_MS = 1700;
const LINE = 5;
const BOB_SEC = 6;
const SUIKA = "characters/suika.png";

interface Mine {
  year: number;
  vow: number;
  since: number;
  size: number;
  broken: boolean;
  eye: boolean;
  /** Into the lake it went, and that was that. */
  over: boolean;
}
interface Doll {
  vow: number;
  size: number;
  broken: boolean;
  eye: boolean;
  x: number;
  y: number;
  /** How far round it is, and how it is settling. */
  rot: number;
  still: number;
  fell: number;
  butt: number;
  hit: boolean;
  grewAt: number;
  shownAt: number;
  rumble: number;
}

const ease = (u: number): number => u * u * (3 - 2 * u);
const AHEAD: Readonly<Record<Dir, readonly [number, number]>> = { [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0], [Dir.Up]: [0, 1] };

/** "12 seconds", "3 minutes", "two days". */
export function spell(ms: number): string {
  const s = Math.max(1, Math.round(ms / 1000)), n = s < 100 ? s : s < 5400 ? Math.round(s / 60) : s < 130_000 ? Math.round(s / 3600) : Math.round(s / 86_400);
  const unit = s < 100 ? "second" : s < 5400 ? "minute" : s < 130_000 ? "hour" : "day";
  return `${n} ${unit}${n === 1 ? "" : "s"}`;
}

export function readVow(text: string, year: number): Mine | null {
  const v = text.split("|").map(Number);
  if (v.length !== 7 || v.some((n) => !Number.isInteger(n) || n < 0) || v[0] !== year || v[1]! >= WAYS || v[3]! >= SIZES) return null;
  return { year, vow: v[1]!, since: v[2]!, size: v[3]!, broken: v[4] === 1, eye: v[5] === 1, over: v[6] === 1 };
}

export const writeVow = (m: Mine): string => [m.year, m.vow, m.since, m.size, +m.broken, +m.eye, +m.over].join("|");

export class DarumaView implements Outing {
  readonly solids: Solid[] = [];
  private mine: Mine | null;
  private readonly dolls = new Map<number, Doll>();
  /** All of them are looking over there. */
  private stare = { x: 0, y: 0, from: 0, until: 0 };
  private bills: Array<{ at: number; run(now: number): void }> = [];
  private readonly kit: { stall: SpriteRef; star: SpriteRef; brush: SpriteRef };
  private readonly flat = new Map<number, number>();
  /** How many go into the lake, on top of those from the shelf. */
  private line = 0;
  private gone = false;
  private plop = 0;
  private painting = 0;
  private mist: { x: number; y: number; at: number; text: string } | null = null;
  private readonly told = new Set<string>();
  private askAt = 0;
  private pressAt = 0;
  private readyAt = 0;
  private stillSince = performance.now();
  private pushing = 0;
  private bumpAt = 0;
  private spoke = 0;
  private tickAt = 0;

  constructor(private readonly l: OutingLender) {
    const { art } = l;
    this.kit = { stall: stall(art), star: star(art), brush: brush(art) };
    this.mine = readVow(safeLocalGet(KEY), newYearIs());
    overhear((deed) => this.did(deed));
  }

  // ── Small things ──

  private get open(): boolean {
    return festive(seasonNow());
  }

  private get outside(): boolean {
    return this.l.host.room() === "outside";
  }

  private body(id: number): { x: number; y: number; z: number } | null {
    const p = this.l.where(id);
    return p && (id === 0 ? !this.l.host.carried() : !this.l.host.entities().get(id)?.sitting) ? p : null;
  }

  private far(p: { x: number; y: number }): number {
    const { me } = this.l.host;
    return this.outside ? Math.hypot(p.x - me.x, p.y - me.y) : Infinity;
  }

  private loud(p: { x: number; y: number }, reach = 16): number {
    return Math.max(0, 1 - this.far(p) / reach);
  }

  private send(a: Vow, to?: number, tx?: number, ty?: number): void {
    const { host } = this.l;
    host.send({ k: "daruma", x: host.me.x, y: host.me.y, a, to, tx, ty });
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

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, ...more });
  }

  private save(): void {
    if (this.mine) safeLocalSet(KEY, writeVow(this.mine));
  }

  private declare(): void {
    const m = this.mine;
    if (m && !m.over) this.send(Vow.Is, m.vow, m.size, (m.broken ? 1 : 0) | (m.eye ? 2 : 0));
  }

  /** Seconds since they set off for the lake, or null if it is not that kind of evening. */
  private evening(now: number): number | null {
    if (feastDay() !== 2) return null;
    const m = this.l.host.minute(), t = (m - LAKE_AT) * (40 / 60);
    // `minute` goes by whole minutes, and these roll smoothly
    return t < 0 ? null : t < 90 ? ((this.setOff ??= now - t * 1000), (now - this.setOff) / 1000) : t;
  }
  private setOff: number | null = null;

  ails(id: number): readonly string[] {
    const d = this.dolls.get(id);
    return d && d.vow !== NOTHING ? [`resolution: ${sashOf(d.vow)} (${d.eye ? "kept" : d.broken ? "broken" : "watched"})`] : [];
  }

  // ── What one does ──

  /** Something silly has just been done, by us. */
  private did(what: string): void {
    const m = this.mine, now = performance.now(), { host } = this.l;
    if (!m || m.over || m.eye || !this.open || !this.outside) return;
    if (m.vow === NOTHING) {
      if (now < this.readyAt - GRACE_MS + 900) return;
      m.vow = vowOf(what);
      m.since = Date.now();
      this.readyAt = now + GRACE_MS;
      this.stillSince = now;
      this.save();
      this.declare();
      host.toast(`THAT. That is what you have given up. “${sashOf(m.vow)}”`, 4600);
      playSfx("taiko", 0.7);
      return;
    }
    if (vowOf(what) !== m.vow || now < this.readyAt || !this.body(0)) return;
    this.readyAt = now + SORE_MS;
    if (!m.broken) host.toast(`“${sashOf(m.vow)}” You kept that for ${spell(Date.now() - m.since)}.`, 4800);
    m.broken = true;
    m.size = Math.min(SIZES - 1, m.size + 1);
    this.save();
    this.send(Vow.Butt);
  }

  signed(): void {
    this.did("show");
  }

  /** What everybody does without thinking about it. */
  private habits(now: number): void {
    const { host } = this.l, { me } = host, at = (h: Habit) => this.did(h);
    if (me.chatText && me.chatUntil > this.spoke) at("talk");
    this.spoke = Math.max(this.spoke, me.chatUntil);
    const want = host.intent(), going = Math.hypot(want.x, want.y) > 0.3;
    if (me.moving || going || !host.free()) this.stillSince = now;
    else if (now - this.stillSince > (this.mine?.vow === NOTHING ? IDLE_MS / 2 : IDLE_MS)) {
      this.stillSince = now;
      at("idle");
    }
    const [dx, dy] = AHEAD[me.dir];
    if (!going || me.moving || now < this.bumpAt || ![...host.entities().values()].some((e) => !e.sitting && Math.hypot(e.x - me.x - dx, e.y - me.y - dy) < 0.6)) this.pushing = now;
    else if (now - this.pushing > PUSH_MS) {
      this.bumpAt = now + 1500;
      at("bump");
    }
  }

  // ── The key ──

  private act(): { label: string; run(now: number): void } | null {
    const { host } = this.l, m = this.mine, d = this.dolls.get(0);
    if (!this.open || !this.outside || !host.free() || this.painting) return null;
    if (d && this.ripe && this.far(d) < 2.4) return { label: "Paint the eye", run: (now) => this.paints(now) };
    if (this.far(STAND) > STAND_REACH || m?.over || this.bare) return null;
    return m && d ? { label: "Give it back", run: (now) => this.returns(now) } : { label: "Take a daruma", run: (now) => this.takes(now) };
  }

  private get bare(): boolean {
    return feastDay() === 2 && this.l.host.minute() >= LAKE_AT;
  }

  /** The third day, and nothing has happened. */
  private get ripe(): boolean {
    const m = this.mine;
    return Boolean(m && !m.broken && !m.eye && !m.over && m.vow !== NOTHING && feastDay() === 2 && Date.now() - m.since > KEEP_MS);
  }

  label(): string | null {
    return this.act()?.label ?? null;
  }

  use(now: number): boolean {
    const a = this.act();
    if (!a) return false;
    if (now - this.pressAt > 700) {
      this.pressAt = now;
      a.run(now);
    }
    return true;
  }

  private takes(now: number): void {
    const last = lastDeed(), { host } = this.l;
    this.mine = { year: newYearIs(), vow: last ? vowOf(last) : NOTHING, since: Date.now(), size: 0, broken: false, eye: false, over: false };
    this.readyAt = now + GRACE_MS;
    this.spoke = host.me.chatUntil;
    this.stillSince = now;
    this.askAt = now + 2500;
    this.save();
    this.declare();
    host.toast(last ? `“${sashOf(this.mine.vow)}” From now on. It is going to watch.` : "What are you giving up? It has no idea either. The next thing you do is it.", 5200);
  }

  private returns(now: number): void {
    this.mine = null;
    safeLocalSet(KEY, "");
    this.send(Vow.Gone);
    this.askAt = now + 1500;
    this.l.host.toast("Back on the shelf. It goes on looking.", 2800);
  }

  private paints(now: number): void {
    this.painting = now;
    tone(500, 420, 0.3, 0.05, "sine");
    this.later(PAINT_MS, (then) => {
      const m = this.mine, d = this.dolls.get(0), { host } = this.l;
      this.painting = 0;
      if (!m || !d) return;
      m.eye = d.eye = true;
      this.save();
      this.send(Vow.Eye);
      keep(m.year, sashOf(m.vow));
      host.note("kept");
      host.toast(`“${sashOf(m.vow)}” Three days, and you did not. Nobody has ever got this far. It is on your stamp card.`, 6800);
      this.shine(d, then);
      host.fireworks(d.x, d.y, 1);
    });
  }

  private shine(p: { x: number; y: number }, now: number): void {
    for (const [i, hz] of [660, 880, 1100, 1320].entries()) tone(hz, hz, 0.3, 0.12 * this.loud(p), "triangle", i * 0.09);
    const { star: s } = this.kit;
    this.l.addFx(1100, now, (u, _t, put) => {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + u, r = 0.3 + u * 1.1;
        put(s, p.x + Math.cos(a) * r, p.y - 0.1, 14 + Math.sin(a) * r * 26, 12 * (1 - u * 0.6), 12 * (1 - u * 0.6));
      }
    });
  }

  // ── What we are told ──

  forget(): void {
    this.dolls.clear();
    this.askAt = 0;
  }

  on(ev: ToyEvent, now: number): void {
    const id = ev.id === this.l.host.myId() ? 0 : ev.id, d = this.dolls.get(id);
    if (ev.a === Vow.Is) this.has(id, ev, now);
    else if (ev.a === Vow.Butt && d) this.butts(id, d, ev.ty ?? 0, now);
    else if (ev.a === Vow.Eye && d) {
      if (id !== 0) this.shine(d, now);
      d.eye = true;
    } else if (ev.a === Vow.Gone && d) {
      const t = this.evening(now);
      if (t !== null && t < 30 && d.broken && d.size !== GIANT) this.line++;
      this.dolls.delete(id);
    } else if (ev.a === Vow.Swear) {
      this.say(id, SWEARS[0]!, now, 3400);
      this.later(3300, (then) => this.say(id, SWEARS[1]!, then, 3000));
      this.later(21_000, (then) => this.dolls.get(id)?.broken === false && this.say(id, LATER, then, 3400));
    }
  }

  private has(id: number, ev: ToyEvent, now: number): void {
    const p = this.l.where(id), old = this.dolls.get(id), state = ev.ty ?? 0, fresh = !old && p && Math.hypot(p.x - STAND.x, p.y - STAND.y) < 3.5 && ev.tx === 0;
    const d: Doll = old ?? { vow: 0, size: 0, broken: false, eye: false, x: Infinity, y: 0, rot: 0, still: 0, fell: 0, butt: 0, hit: true, grewAt: 0, shownAt: now, rumble: 0 };
    if (!old && p) {
      // Straight off the shelf, or out of a clear sky
      Object.assign(d, fresh ? { x: STAND.x + 0.4, y: STAND.y - 0.4 } : { x: p.x + 0.6, y: p.y + (ev.tx === GIANT ? 2.4 : 0.1) });
      d.fell = ev.tx === GIANT ? 0 : now;
      if (d.fell) this.later(FALL_MS * 0.6, () => this.tok(d));
    }
    if (d.vow !== ev.to) d.shownAt = now;
    Object.assign(d, { vow: ev.to ?? 0, size: ev.tx ?? 0, broken: (state & 1) !== 0, eye: (state & 2) !== 0 });
    this.dolls.set(id, d);
  }

  private tok(p: { x: number; y: number }, deep = 1): void {
    tone(330 / deep, 170 / deep, 0.07, 0.2 * this.loud(p), "triangle");
  }

  private butts(id: number, d: Doll, any: number, now: number): void {
    const { host } = this.l, big = d.size === GIANT, waits = big ? WEIGHS_MS : CROUCH_MS;
    d.butt = now;
    d.hit = false;
    d.broken = true;
    this.stare = { x: d.x, y: d.y, from: now, until: now + waits + LEAP_MS + STARE_MS };
    if (big) this.say(id, SLIPS, now, 2200);
    if (id === 0) host.note("monk");
    this.later(waits + LEAP_MS, (then) => {
      const p = this.l.where(id);
      if (!p || d.butt !== now) return;
      d.hit = true;
      if (!big) d.size = Math.min(SIZES - 1, d.size + 1);
      d.grewAt = then + BACK_MS;
      tone(210, 64, 0.16, 0.36 * this.loud(p), "sine");
      this.tok(p, big ? 2.4 : 1.2);
      this.l.strike(id, big ? 0.16 : 0.5, "a promise");
      this.stars(p, big ? 9 : 5, then);
      if (id === 0) host.shake(big ? 9 : 6, 320);
      else if (big && this.far(p) < 9) host.shake(7, 380);
      if (!big) tone(180, 540, 0.24, 0.1 * this.loud(p), "square", BACK_MS / 1000);
      this.l.react(p.x, p.y, 7, 1, SEEN, then);
      if (big) this.later(2600, (t) => this.say(id, AFTER[any % AFTER.length]!, t, 4200));
      else if (this.far(p) < 12 && (d.size === 1 || any % 5 < 2)) this.witness(p, WITNESS[any % WITNESS.length]!, then);
    });
  }

  private stars(p: { x: number; y: number }, n: number, now: number): void {
    const { star: s } = this.kit;
    this.l.addFx(900, now, (u, _t, put) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.5, r = 1 - (1 - u) ** 2;
        put(s, p.x + Math.cos(a) * r * 0.95, p.y - 0.12, 24 + Math.sin(a) * r * 24 + Math.sin(u * Math.PI) * 8, 11 * (1.1 - u), 11 * (1.1 - u), u * 5);
      }
    });
  }

  /** She is mist most of the time, and hears everything. Oni do not care for promises that are not kept. */
  private witness(p: { x: number; y: number }, text: string, now: number): void {
    const { host } = this.l, side = [1.5, -1.5].find((dx) => host.grid.isWalkable(Math.round(p.x + dx), Math.round(p.y)));
    if (side === undefined || this.mist) return;
    this.mist = { x: p.x + side, y: p.y + 0.1, at: now + 700, text };
  }

  // ── From one moment to the next ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, dt = Math.min(0.05, (now - this.tickAt) / 1000);
    this.tickAt = now;
    if (this.bills.length > 0) {
      const due = this.bills.filter((b) => now >= b.at);
      if (due.length > 0) this.bills = this.bills.filter((b) => now < b.at);
      for (const b of due) b.run(now);
    }
    if (this.mist && now - this.mist.at > 4200) this.mist = null;
    if (!this.open) return;
    if (this.mine && !this.mine.over && !this.dolls.has(0) && outdoors && host.myId() !== 0 && now > this.askAt) {
      this.askAt = now + 3000;
      this.declare();
    }
    if (!outdoors) return;
    for (const [id, d] of this.dolls) this.rolls(id, d, now, dt);
    if (this.mine) this.habits(now);
    this.thirdDay(now);
  }

  private thirdDay(now: number): void {
    const { host } = this.l, t = this.evening(now), m = this.mine;
    if (this.ripe && !this.told.has("ripe")) {
      this.told.add("ripe");
      host.toast("The third day, and you have not done it once. It is still looking at you with the one eye. X paints the other.", 6400);
    }
    if (t === null) {
      this.setOff = null;
      this.gone = false;
      this.line = this.plop = 0;
      return;
    }
    if (this.gone) return;
    this.gone = true;
    this.line = [...this.dolls].filter(([id, d]) => id !== 0 && d.broken && d.size !== GIANT).length;
    if (!m?.broken || m.over) return;
    this.line++;
    m.over = true;
    this.save();
    this.dolls.delete(0);
    this.send(Vow.Gone);
    host.toast("Five o'clock on the third day. It has heard enough, and rolls off to the lake with the others.", 5600);
  }

  /** On a string, as it were, and no string to be seen. */
  private rolls(id: number, d: Doll, now: number, dt: number): void {
    const p = this.body(id), big = d.size === GIANT;
    if (!p) {
      d.fell = 0;
      return;
    }
    const dx = p.x - d.x, dy = p.y - d.y, dist = Math.hypot(dx, dy);
    if (dist > 7 || (d.fell === 0 && !big && dist > 3)) {
      // They have been somewhere it could not follow. It is there already
      Object.assign(d, big ? { x: p.x - 1.6, y: p.y + 1.7, fell: 1, rot: 0 } : { x: p.x + 0.65, y: p.y + 0.12, fell: now, rot: 0 });
      if (!big) this.later(FALL_MS * 0.6, () => this.tok(d));
      return;
    }
    d.fell ||= 1;
    const long = big ? 2.7 : 0.72 + d.size * 0.13;
    if (dist > long && now - d.butt > 1800) {
      const go = (dist - long) * Math.min(1, dt * (big ? 4 : 11)), size = big ? HOUSE : PX[d.size]!;
      d.x += (dx / dist) * go;
      d.y += (dy / dist) * go;
      d.rot += ((go * 32) / (size / 2)) * (Math.abs(dx) > Math.abs(dy) * 0.4 ? Math.sign(dx) : 1);
      if (go > 0.004) d.still = now;
      d.rumble += go;
      if (big && d.rumble > 0.55) {
        d.rumble = 0;
        tone(74, 44, 0.2, 0.2 * this.loud(d, 13), "sine");
      } else if (!big && d.rumble > 1.2) {
        d.rumble = 0;
        tone(210, 150, 0.04, 0.05 * this.loud(d, 7), "triangle");
      }
      if (big) this.under(id, d, now);
    }
    const side = d.x < p.x ? -1 : 1, out = p.x + side * (0.62 + d.size * 0.06) - d.x;
    if (!big && now - d.butt > 1800 && now - d.still > 350 && out * side > 0.02) {
      // It does not watch people from behind
      const go = side * Math.min(Math.abs(out), dt * 1.5);
      d.x += go;
      d.y += (p.y - 0.06 - d.y) * Math.min(1, dt * 5);
      d.rot += (go * 32) / (PX[d.size]! / 2);
      if (Math.abs(out) < 0.04) d.still = now - 351;
    } else if (now - d.still > 90) {
      // Weighted at the bottom, and up it comes
      const up = Math.round(d.rot / (Math.PI * 2)) * Math.PI * 2;
      d.rot += (up - d.rot) * Math.min(1, dt * 9);
    }
  }

  /** It is as big as a house, and does not look where it is going. */
  private under(owner: number, d: Doll, now: number): void {
    const { host } = this.l, hits = (id: number, x: number, y: number) => {
      if (Math.hypot(x - d.x, (y - d.y) * 1.3) > 0.95 || now < (this.flat.get(id) ?? 0)) return;
      this.flat.set(id, now + 60_000);
      this.l.strike(id, 0.14, "a promise");
      this.tok({ x, y }, 1.8);
      if (id !== 0) return;
      host.shake(6, 300);
      host.toast("You have been run over by Marisa's good intentions.", 3200);
    };
    if (host.free()) hits(0, host.me.x, host.me.y);
    for (const e of host.entities().values()) if (e.id !== owner && !e.sitting) hits(e.id, e.x, e.y);
  }

  // ── Pictures ──

  collect(now: number): void {
    this.solids.length = 0;
    if (!this.outside || !this.open) return;
    if (this.far(STAND) < 30) this.shelf(now);
    for (const [id, d] of this.dolls) if (this.far(d) < 26) this.doll(id, d, now);
    this.procession(now);
    this.suika(now);
  }

  /** Which way to turn to look at `at`, and where the eye goes. */
  private turned(x: number, y: number, at: { x: number; y: number }): [yaw: number, look: number] {
    const dx = at.x - x, dy = at.y - y;
    return [Math.max(-2, Math.min(2, Math.round(dx / (0.7 + Math.abs(dy) * 0.5)))), dy > 0.7 ? 1 : dy < -0.7 ? -1 : 0];
  }

  /** Something is wrong over there, and `i` is not the first to notice. */
  private startled(x: number, y: number, i: number, now: number): { x: number; y: number } | null {
    const { stare: s } = this;
    return now > s.from + 500 + i * 70 && now < s.until && Math.hypot(s.x - x, s.y - y) > 0.4 ? s : null;
  }

  private shelf(now: number): void {
    const { me } = this.l.host, set = this.bare, t = this.evening(now) ?? 0;
    this.add(this.kit.stall, STAND.x, STAND.y, 22, 92, 44);
    for (let i = 0; i < 8; i++) {
      // They leave from the left
      if (set && t > i * 0.2) continue;
      const top = i >= 5, k = top ? i - 5 : i, px = top ? 22 : 24, x = STAND.x + (top ? (k - 1) * 0.72 : (k - 2) * 0.55), z = (top ? 42 : 24) + px / 2 - 2, y = STAND.y - (top ? 0.02 : 0.05);
      const seen = this.startled(x, y, i, now), at = seen ?? me, [yaw, look] = this.turned(x, y, at), turn = seen ? now - this.stare.from - 500 - i * 70 : Infinity;
      if (seen && turn < 34) this.tok({ x, y }, 0.8);
      const ref = daruma(px, yaw, look, seen ? Mood.Doubt : Mood.Watching, 1);
      this.add(ref, x, y, z + (turn < 180 ? Math.sin((turn / 180) * Math.PI) * 5 : 0), px, px, { bare: true });
    }
  }

  private doll(id: number, d: Doll, now: number): void {
    const p = this.body(id);
    if (!p) return;
    const big = d.size === GIANT, growing = now - d.grewAt, grown = growing >= GROW_MS;
    let px = big ? HOUSE : PX[d.size]!, x = d.x, y = d.y, z = 0, w = 1, h = 1, rot = d.rot;
    if (!big && growing < GROW_MS && d.size > 0) {
      const u = Math.max(0, growing / GROW_MS), from = PX[d.size - 1]!;
      px = growing < 0 ? from : Math.round(from + (px - from) * Math.min(1, u * 1.5));
      if (growing > 0) w = h = 1 + Math.sin(u * Math.PI) * 0.28;
    }
    const fall = now - d.fell;
    if (d.fell > 1 && fall < FALL_MS) {
      const u = fall / FALL_MS;
      z = u < 0.6 ? 90 * (1 - (u / 0.6) ** 2) : Math.sin(((u - 0.6) / 0.4) * Math.PI) * 7;
    }
    const waits = big ? WEIGHS_MS : CROUCH_MS, b = now - d.butt, r = px / 64;
    if (d.butt && b < waits + LEAP_MS + BACK_MS) {
      const over = (big ? 14 : 27) + 4;
      rot = 0;
      if (b < waits) {
        const u = ease(Math.min(1, b / waits));
        h = 1 - u * 0.36;
        w = 1 + u * 0.22;
        x += b > waits * 0.5 ? Math.sin(now * 0.07) * 0.03 : 0;
      } else if (b < waits + LEAP_MS) {
        const u = (b - waits) / LEAP_MS;
        x += (p.x - x) * u;
        y += (p.y - 0.1 - y) * u;
        z = over * u + Math.sin(u * Math.PI) * (big ? 60 : 16);
        h = 1.18;
        w = 0.9;
      } else {
        const u = (b - waits - LEAP_MS) / BACK_MS;
        x = p.x + (x - p.x) * u;
        y = p.y - 0.1 + (y - p.y + 0.1) * u;
        z = over * (1 - u) + Math.sin(u * Math.PI) * (big ? 26 : 18);
        rot = (x < p.x ? -1 : 1) * u * Math.PI * 2;
      }
    } else if (now - d.still > 90) rot += Math.sin((now - d.still) * 0.013) * 0.26 * Math.exp(-(now - d.still) / 620);
    const seen = this.startled(d.x, d.y, 3, now), [yaw, look] = this.turned(x, y, seen ?? p), rolling = now - d.still < 90;
    const mood = d.eye || d.vow === NOTHING ? Mood.Watching : d.broken ? Mood.Furious : seen || b < 3000 ? Mood.Doubt : Mood.Watching;
    const ref = daruma(px, rolling ? Math.sign(yaw) : yaw, look, mood, d.eye ? 2 : 1), { me } = this.l.host;
    // Whoever is behind the big one would like to see where they are going
    const hides = big && me.y > y && me.y - y < 3.6 && Math.abs(me.x - x) < 2;
    this.add(ref, x, y, z + (px * h) / 2 - 1, px * w, px * h, { rot, alpha: hides ? 0.45 : 1 });
    if (id === 0 && this.painting) {
      const u = (now - this.painting) / PAINT_MS;
      this.add(this.kit.brush, x + r * 0.27 + Math.sin(now * 0.02) * 0.05, y - 0.1, z + px * 0.66 + Math.cos(now * 0.02) * 1.6 + (1 - Math.min(1, u * 3)) * 16, 6, 22, { rot: 0.5, bare: true });
    }
    if (grown) this.reads(id, d, x, y, z + px, now);
  }

  /** The sash, for whoever stops to look. */
  private reads(id: number, d: Doll, x: number, y: number, top: number, now: number): void {
    const fresh = now - d.shownAt < 5200 || now - d.butt < 5200, me = this.l.host.me;
    const near = d.size === GIANT ? this.far(d) < 5 : id === 0 ? this.far(d) < 2 && !me.moving : this.far(d) < 2.8;
    if (!fresh && !near) return;
    if (this.far(d) > 14) return;
    const ref = sash(sashOf(d.vow), id === 0 ? null : (this.l.host.nameOf(id) ?? null), d.broken && !d.eye), { w, h } = sashSize(ref);
    // Ours at the feet, and theirs over the name, so that two who stand together can both be read
    if (id === 0) this.add(ref, x, y - 0.35 - h / 32, h / 2, w, h, { bare: true });
    else this.add(ref, x, y - 0.3, Math.max(top, 48) + h / 2 + 3, w, h, { bare: true });
  }

  /** One after another, in no hurry, and in. */
  private procession(now: number): void {
    const t = this.evening(now), end = LAKE_WAY.at(-1)!;
    if (t === null) return;
    const all = LINE + this.line, rolls = WAY_LEN / ROLL_PACE;
    if (t > all * NEXT_SEC + rolls + BOB_SEC) return;
    for (let i = 0; i < all; i++) {
      const s = t - i * NEXT_SEC;
      if (s < 0) continue;
      const px = i < LINE ? 24 + ((i * 7) % 3) * 6 : PX[1 + (i % 4)]!, gone = s * ROLL_PACE, a = wayAt(gone);
      if (s < rolls) {
        const spin = ((gone * 32) / (px / 2)) * (a.dx < 0 ? -1 : 1), z = s < 0.5 ? 26 * (1 - (s / 0.5) ** 2) : 0;
        this.add(daruma(px, 0, 0, Mood.Sighing, 1), a.x, a.y, px / 2 + z, px, px, { rot: spin });
        continue;
      }
      const u = (s - rolls) / BOB_SEC;
      if (u >= 1) continue;
      const x = end.x + 0.3 - ((i * 37) % 10) * 0.42 * ease(Math.min(1, u * 2.5)), y = end.y - ((i * 23) % 7) * 0.12, down = ease(Math.max(0, (u - 0.62) / 0.38)), h = px * (0.66 - 0.6 * down);
      if (this.plop <= i) {
        this.plop = i + 1;
        playSfx("splash", this.loud(end, 18));
        tone(560, 210, 0.9, 0.09 * this.loud(end, 18), "sine", 0.7);
      }
      if (h > 3) {
        const r = daruma(px, i % 3 - 1, 0, Mood.Sighing, 1), cut = Math.max(2, Math.round(px * (h / px)));
        this.add({ ...r, h: cut }, x, y, h / 2 + Math.sin(now * 0.004 + i) * 1.2, px, h, { rot: Math.sin(now * 0.003 + i) * 0.12, bare: true });
      }
      if (u > 0.18 && u < 0.6 && i % 2 === 0) this.l.words(SIGH[(i / 2) % SIGH.length]!, x, y - 0.1, px * 0.7 + 6);
    }
  }

  private suika(now: number): void {
    const m = this.mist;
    if (!m) return;
    const t = now - m.at, k = Math.max(0, Math.min(1, (t + 700) / 700, (3500 - t) / 500));
    if (k <= 0) return;
    const { host } = this.l, { star: s } = this.kit;
    if (k < 1) for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + now * 0.003, r = 0.25 + (1 - k) * 0.9;
      this.add(s, m.x + Math.cos(a) * r, m.y - 0.1, 14 + Math.sin(a) * r * 18, 8 * k, 8 * k, { bare: true });
    }
    if (k > 0.35) this.l.standing(SUIKA, m.x, m.y, 0, host.me.x < m.x ? Dir.Left : Dir.Right, k, false);
    if (t > 0 && t < 3000) this.l.words(m.text, m.x, m.y, 36);
  }
}
