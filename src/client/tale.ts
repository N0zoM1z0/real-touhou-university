/** The narrator (`shared/tale.ts`): what they do, over their heads, and what it does to them. */
import { Dir } from "../shared/protocol";
import { LOAN_MS, READ_REACH, Tale, TALE_SEC, Twist, TWISTS as TWIST_COUNT } from "../shared/tale";
import { Flight, type ToyEvent } from "../shared/toys";
import { mood } from "./interiorart/mood";
import type { Outing, OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { ALL, ENDS, LEFT, LOOKS, SAYS, type Section, SHUT, START, TWISTS } from "./tale_lines";

const K = 2, WIDE = 224, LINE = 16, WORLD = 0.68;
/** Letters a second, and how long it stays once it is all there. */
const TYPE = 46, STAY_MS = 2600;
/** Above their name. */
const NAMED = 56;
const LOVE_MS = 7000, LATER_MS = 3400, BACK_MS = 9000, SLOW_MS = 8000, RAIN_MS = 15_000, FOLLOW_MS = 16_000, AWAY_MS = 3600, SPOT_MS = 5200;
const DUCK = { x: -12, y: 1 } as const;
/** After this many times the author has had enough. */
const PATIENCE = 6;
const STEP: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
const FACING: Partial<Record<Section, Dir>> = { north: Dir.Up, south: Dir.Down, west: Dir.Left, east: Dir.Right };
const BACKWARDS: Record<Dir, Dir> = { [Dir.Down]: Dir.Up, [Dir.Up]: Dir.Down, [Dir.Left]: Dir.Right, [Dir.Right]: Dir.Left };

interface Page {
  box: SpriteRef;
  rows: Array<{ ref: SpriteRef; w: number; from: number; letters: number }>;
  w: number;
  h: number;
  letters: number;
  at: number;
}

interface Story {
  skin: number;
  /** Who reads: 0 is us, -1 is Kosuzu. */
  reader: number;
  until: number;
  from: { x: number; y: number };
  page: Page | null;
  /** What is the matter with them, and until when. */
  readonly on: Map<Twist, number>;
  love: { x: number; y: number } | null;
  readonly trail: Array<{ x: number; y: number; dir: Dir; moving: boolean; at: number }>;
}

export class TaleView implements Outing {
  readonly solids: Solid[] = [];
  private readonly tales = new Map<number, Story>();
  private loanUntil = 0;
  private askedAt = 0;
  private saidAt = 0;
  private nextTwist = 0;
  private defied = 0;
  private promise: { what: Section; at: number; x: number; y: number } | null = null;
  private promisedAt = 0;
  private still = 0;
  private readonly used = new Map<Section, number>();
  private last = { x: 0, y: 0 };
  private met = new Map<number, number>();
  private quits = false;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private name(id: number): string {
    const { host } = this.l;
    return (id === 0 ? host.myName() : host.nameOf(id)) || "somebody";
  }

  // ── What we hear ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = this.own(ev.id), to = ev.to ?? 0;
    if (ev.a === Tale.Borrow) {
      this.loanUntil = now + LOAN_MS;
      mood.lent = true;
      playSfx("stamp");
      host.toast("You have borrowed a novel. It is about whoever it is opened on, and it has been finished for years. Take it outside (X): on yourself, or on a friend. It is due back.", 8000);
      return;
    }
    if (ev.a === Tale.Open) return this.starts(id, ev, now);
    const t = this.tales.get(id);
    if (!t) return;
    if (ev.a === Tale.Say) {
      const line = ALL[to];
      if (line) this.write(t, this.fill(line, id, ev.tx), now);
    } else if (ev.a === Tale.Twist) this.happens(id, t, to as Twist, ev, now);
    else if (ev.a === Tale.Shut) this.shut(id, t, to, now);
  }

  private fill(line: string, id: number, look?: number): string {
    return line.replace(/\{n\}/g, this.name(id)).replace(/\{o\}/g, (look === undefined ? null : this.l.host.skins[look]?.name) ?? "somebody");
  }

  private starts(id: number, ev: ToyEvent, now: number): void {
    const { host } = this.l, reader = ev.to ? this.own(ev.to) : -1, was = this.tales.get(id);
    this.tales.set(id, { skin: ev.skin, reader, until: now + (ev.at ?? TALE_SEC) * 1000, from: { x: ev.x, y: ev.y }, page: was?.page ?? null, on: was?.on ?? new Map(), love: null, trail: [] });
    if (reader === 0 || (id === 0 && reader < 0)) this.back();
    if (was) return;
    if (this.near(ev.x, ev.y)) playSfx("transit");
    if (id === 0) {
      this.defied = 0;
      this.promise = null;
      this.promisedAt = now + 4000;
      this.nextTwist = now + 13_000;
      this.used.clear();
      this.quits = false;
      this.last = { x: host.me.x, y: host.me.y };
      this.say("begin", now, true);
      host.toast(reader < 0 ? "Kosuzu is reading, from somewhere. You may do what it says. You may also not do what it says." : `${this.name(reader)} has the book. Be nice to them.`, 6500);
    } else if (reader === 0) host.toast(`Now it is about ${this.name(id)}. Stay close enough to see. X turns the page: choose what happens.`, 6500);
  }

  private back(): void {
    this.loanUntil = 0;
    mood.lent = false;
  }

  private near(x: number, y: number, r = 18): boolean {
    const { host } = this.l;
    return host.room() === "outside" && Math.hypot(host.me.x - x, host.me.y - y) < r;
  }

  private shut(id: number, t: Story, how: number, now: number): void {
    const { host } = this.l;
    this.tales.delete(id);
    if (id === 0) {
      host.sky(null);
      if (this.quits || how) host.note("narrated");
    }
    const p = this.l.where(id) ?? t.from, line = this.quits && id === 0 ? LEFT : how ? ENDS[Math.floor(t.from.x + t.from.y + 200) % ENDS.length]! : SHUT;
    const page = this.set(this.fill(line, id), now);
    this.parting.push({ page, x: p.x, y: p.y });
    if (this.near(p.x, p.y)) playSfx(how ? "schoolbell" : "stamp");
    if (id === 0 && how) irisOut(line === LEFT ? "" : this.fill(line, 0));
  }

  private readonly parting: Array<{ page: Page; x: number; y: number }> = [];

  forget(): void {
    if (this.tales.has(0)) this.l.host.sky(null);
    this.tales.clear();
  }

  // ── What happens ──

  private happens(id: number, t: Story, what: Twist, ev: ToyEvent, now: number): void {
    const { host } = this.l, us = id === 0, p = this.l.where(id) ?? { x: ev.x, y: ev.y, z: 0 }, here = this.near(p.x, p.y);
    this.write(t, this.fill(TWISTS[what]!.line, id), now);
    const last = (ms: number): void => void t.on.set(what, now + ms);
    const fly = (style: Flight, dx: number, dy: number, line: string): void => {
      if (!us || !host.free()) return;
      const at = { x: Math.round(host.me.x + dx), y: Math.round(host.me.y + dy) };
      const to = host.grid.isWalkable(at.x, at.y) ? at : host.grid.findNearestWalkable(at.x, at.y, 5);
      if (to) host.transport.throwPlayer(style, host.me.x, host.me.y, to.x, to.y, host.grid, now, [], line);
    };
    switch (what) {
      case Twist.Basin:
        return this.basin(id, now);
      case Twist.Wind: {
        const a = Math.atan2(ev.ty ?? 0, ev.tx ?? 1);
        if (here) this.gust(p.x, p.y, a, now);
        return void window.setTimeout(() => fly(Flight.Toss, Math.cos(a) * 6, Math.sin(a) * 6, "It was meant for you."), 420);
      }
      case Twist.Rain:
        if (here) playSfx("splash");
        return last(RAIN_MS);
      case Twist.Backwards:
        return last(BACK_MS);
      case Twist.Love:
        if (here) playSfx("coin");
        if (us) t.love = this.beauty();
        return last(LOVE_MS);
      case Twist.Later:
        if (us) host.settle();
        return last(LATER_MS);
      case Twist.Slowly:
        if (here) playSfx("timestop");
        return last(SLOW_MS);
      case Twist.Haste:
        if (us) host.hurry(SLOW_MS, "The dull part");
        return last(SLOW_MS);
      case Twist.Audience:
        if (here) playSfx("taiko");
        this.l.react(p.x, p.y, 11, 14, LOOKS, now);
        return last(SPOT_MS);
      case Twist.Slip: {
        const [dx, dy] = STEP[us ? host.me.dir : Dir.Down];
        if (here) this.peel(p.x + (us ? dx * 0.4 : 0), p.y, now);
        return fly(Flight.Slip, dx * 3, dy * 3, "Chapter two. It is mentioned.");
      }
      case Twist.Dream:
        if (here) playSfx("gap");
        if (us && host.free()) {
          irisOut("");
          host.elsewhere(t.from.x, t.from.y);
        }
        return;
      case Twist.Followed:
        return last(FOLLOW_MS);
      case Twist.Duck:
        if (us && host.free()) host.settle();
        return last(AWAY_MS);
      case Twist.Sunlight:
        for (let i = 0; i < 3; i++) window.setTimeout(() => host.fireworks(p.x + (i - 1) * 2.2, p.y + 1 + (i % 2), (i * 3 + id) % 8), i * 420);
    }
  }

  private has(id: number, what: Twist, now = performance.now()): boolean {
    return (this.tales.get(id)?.on.get(what) ?? 0) > now;
  }

  /** Whatever there is, close by, with a name. A bin will do. */
  private beauty(): { x: number; y: number } | null {
    const { host } = this.l;
    let best = null, least = 12;
    for (const q of host.namedThings()) {
      const d = Math.hypot(q.x - host.me.x, q.y - host.me.y);
      if (d > 1.6 && d < least) [best, least] = [{ x: q.x, y: q.y }, d];
    }
    return best;
  }

  private basin(id: number, now: number): void {
    const { tub } = this;
    this.l.addFx(1150, now, (u, _s, put) => {
      const p = this.l.where(id);
      if (!p) return;
      const f = Math.min(1, u / 0.4), b = Math.max(0, (u - 0.4) / 0.6);
      if (b === 0) put(tub, p.x, p.y - 0.05, 250 - 216 * f * f, 34, 15);
      else put(tub, p.x + b * 1.1, p.y - 0.05, 34 + Math.sin(b * Math.PI) * 30 - b * 30, 34, 15, b * 7, b > 0.8 ? (1 - b) * 5 : 1);
    });
    window.setTimeout(() => {
      const p = this.l.where(id);
      if (!p || !this.near(p.x, p.y)) return;
      playSfx("gong");
      this.l.strike(id, 0.3, "a washbasin");
      if (id === 0) this.l.host.shake(6, 260);
    }, 460);
  }

  private gust(x: number, y: number, a: number, now: number): void {
    const { streak } = this;
    playSfx("transit");
    this.l.addFx(900, now, (u, _s, put) => {
      for (let i = 0; i < 9; i++) {
        const k = u * 9 - 5 + (i % 3) * 0.8, off = (i - 4) * 0.32;
        put(streak, x + Math.cos(a) * k - Math.sin(a) * off, y + Math.sin(a) * k + Math.cos(a) * off, 14 + (i % 4) * 6, 26, 3, Math.cos(a) < 0 ? 0 : Math.PI, Math.sin(u * Math.PI));
      }
    });
  }

  private peel(x: number, y: number, now: number): void {
    const { skin } = this;
    playSfx("boing");
    this.l.addFx(1300, now, (u, _s, put) => put(skin, x + u * 0.8, y, 3 + Math.sin(Math.min(1, u * 1.4) * Math.PI) * 40, 12, 9, u * 9, u > 0.8 ? (1 - u) * 5 : 1));
  }

  // ── What it does to our feet ──

  turns(id: number, now: number): Dir | null {
    if (!this.has(id, Twist.Backwards, now)) return null;
    const dir = id === 0 ? this.l.host.me.dir : this.l.host.entities().get(id)?.dir;
    return dir === undefined ? null : BACKWARDS[dir];
  }

  gait(): number {
    return this.has(0, Twist.Slowly) ? 0.32 : 1;
  }

  holds(): boolean {
    return this.has(0, Twist.Later) || this.has(0, Twist.Duck);
  }

  gaze(now: number): { x: number; y: number } | null {
    return this.has(0, Twist.Duck, now) ? DUCK : null;
  }

  drop(): boolean {
    const mine = this.tales.has(0) || [...this.tales.values()].some((t) => t.reader === 0);
    if (mine) this.send(Tale.Shut);
    return mine;
  }

  private send(a: Tale, to = 0, tx?: number, ty?: number): void {
    const { host } = this.l;
    host.send({ k: "tale", x: host.me.x, y: host.me.y, a, to, ...(tx === undefined ? {} : { tx }), ...(ty === undefined ? {} : { ty }) });
  }

  // ── The author ──

  /** The next one of that sort. False if it is too soon. */
  private say(s: Section, now: number, always = false, look?: number): boolean {
    if (!always && now - this.saidAt < 3300) return false;
    this.saidAt = now;
    const n = this.used.get(s) ?? Math.floor(Math.random() * SAYS[s].length);
    this.used.set(s, n + 1);
    this.send(Tale.Say, START[s] + (n % SAYS[s].length), look);
    return true;
  }

  private twist(now: number, what = Math.floor(Math.random() * TWIST_COUNT)): void {
    const a = Math.random() * Math.PI * 2;
    this.saidAt = now + 1200;
    this.promise = null;
    this.promisedAt = now + 7000;
    this.send(Tale.Twist, what, Math.cos(a), Math.sin(a));
  }

  private readonly told: number[] = [];

  /** Not the same thing twice in a row, nor soon after. */
  private fresh(): Twist {
    let what: number;
    do what = Math.floor(Math.random() * TWIST_COUNT); while (this.told.includes(what));
    this.told.push(what);
    if (this.told.length > 8) this.told.shift();
    return what;
  }

  private author(t: Story, now: number): void {
    const { host } = this.l, { me } = host;
    if (!host.free()) {
      this.promise = null;
      if (host.grid.isWater(me.x, me.y)) this.say("water", now);
      else if (!host.onFoot() && now - this.saidAt > 5200) this.say("ride", now);
      return;
    }
    const i = host.intent(), pushing = Math.hypot(i.x, i.y) > 0.3;
    const went = Math.hypot(me.x - this.last.x, me.y - this.last.y);
    this.still = went < 0.02 ? this.still + 1 : 0;
    this.last = { x: me.x, y: me.y };
    const pr = this.promise;
    if (pr) {
      if (now - pr.at < 2900) return;
      this.promise = null;
      this.promisedAt = now + 6500;
      const dx = me.x - pr.x, dy = me.y - pr.y, way = FACING[pr.what];
      const kept = way === undefined ? Math.hypot(dx, dy) < 0.4 : dx * STEP[way][0] + dy * STEP[way][1] > 0.8;
      if (kept) {
        host.note("narrated");
        return void this.say("obeyed", now, true);
      }
      this.defied++;
      if (t.reader < 0 && this.defied >= PATIENCE) {
        this.quits = true;
        return this.send(Tale.Shut);
      }
      if (t.reader < 0 && this.defied % 3 === 0) return this.twist(now, Twist.Basin);
      return void this.say("defied", now, true);
    }
    if (t.reader < 0 && now > this.nextTwist) {
      this.nextTwist = now + 14_500;
      return this.twist(now, this.fresh());
    }
    if (now > this.promisedAt && now - this.saidAt > 3300 && now < t.until - 8000) {
      const all: Section[] = ["north", "south", "west", "east", "halt"], what = all[Math.floor(Math.random() * all.length)]!;
      this.say(what, now);
      this.promise = { what, at: now, x: me.x, y: me.y };
      return;
    }
    if (pushing && this.still > 12 && this.say("wall", now)) return;
    if (now - this.saidAt < 4200) return;
    for (const e of host.entities().values()) {
      if (!e.isNpc || Math.hypot(e.x - me.x, e.y - me.y) > 1.7 || now - (this.met.get(e.id) ?? -Infinity) < 40_000) continue;
      this.met.set(e.id, now);
      return void this.say("met", now, false, e.skinIdx);
    }
    const m = host.minute();
    if ((m > 1200 || m < 300) && Math.random() < 0.2) return void this.say("night", now);
    this.say(this.still > 30 ? "stand" : "walk", now);
  }

  private authorAt = 0;

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    if (this.loanUntil && now > this.loanUntil) {
      this.back();
      host.toast("The novel was due back at Suzunaan, and has gone home by itself.", 4200);
    }
    for (const [id, t] of this.tales) {
      if (now > t.until + 4000) {
        this.tales.delete(id);
        continue;
      }
      if (!t.on.has(Twist.Followed)) continue;
      const p = this.l.where(id), e = id === 0 ? host.me : host.entities().get(id);
      if (p && e) t.trail.push({ x: p.x, y: p.y, dir: e.dir, moving: e.moving, at: now });
      while (t.trail[0] && now - t.trail[0].at > 1500) t.trail.shift();
    }
    const mine = this.tales.get(0);
    if (!mine) return;
    const love = this.has(0, Twist.Love, now) ? mine.love : null;
    if (love && host.free()) {
      const dx = love.x - host.me.x, dy = love.y - host.me.y, d = Math.hypot(dx, dy);
      if (d > 1) host.tug((dx / d) * 46 * (1 / 60), (dy / d) * 46 * (1 / 60), false);
    }
    const later = mine.on.get(Twist.Later) ?? 0;
    if (later > now) host.sky((host.minute() + 180 * (1 - (later - now) / LATER_MS)) % 1440);
    else if (later) {
      mine.on.delete(Twist.Later);
      host.sky(null);
    }
    if (!outdoors || now < this.authorAt) return;
    this.authorAt = now + 60;
    this.author(mine, now);
  }

  // ── The key ──

  private about(): number | null {
    for (const [id, t] of this.tales) if (t.reader === 0) return id;
    return null;
  }

  private friend(): number | null {
    const { host } = this.l;
    let best = null, least: number = READ_REACH;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - host.me.x, e.y - host.me.y);
      if (!e.isNpc && !this.tales.has(e.id) && d < least) [best, least] = [e.id, d];
    }
    return best;
  }

  label(): string | null {
    const id = this.about();
    if (id !== null) return "Turn the page";
    return this.loanUntil && !this.tales.has(0) && this.l.host.free() ? "Open the novel" : null;
  }

  use(now: number): boolean {
    if (!this.label()) return false;
    if (now - this.askedAt < 500) return true;
    this.askedAt = now;
    const { host } = this.l, id = this.about();
    if (id !== null) {
      const three = [this.fresh(), this.fresh(), this.fresh()];
      host.dialogue("The novel", `**${this.name(id)}** is over there, and does not know what is on the next page. It says:`, [
        ...three.map((w) => ({ prompt: TWISTS[w]!.title, answer: "", onSelect: () => this.twist(performance.now(), w) })),
        { prompt: "Shut the book", answer: "", onSelect: () => this.send(Tale.Shut) },
      ]);
      return true;
    }
    const f = this.friend();
    if (f === null) this.send(Tale.Open);
    else host.dialogue("The novel", "The first page is blank until one has decided.", [
      { prompt: `It is about ${this.name(f)}`, answer: "", onSelect: () => this.send(Tale.Open, f) },
      { prompt: "It is about me", answer: "", onSelect: () => this.send(Tale.Open) },
    ]);
    return true;
  }

  slip(now: number): string | null {
    const id = this.about(), t = this.tales.get(id ?? 0);
    if (!t) return null;
    const left = `${Math.max(0, Math.ceil((t.until - now) / 1000))} s to the last page`;
    if (id !== null) return `You are reading about ${this.name(id)} · ${left} · Shift+X: shut the book`;
    return `${left}${this.defied && t.reader < 0 ? ` · Contradicted ${this.defied === 1 ? "once" : this.defied === 2 ? "twice" : `${this.defied} times`}` : ""} · Shift+X: shut it`;
  }

  unit(): Unit | null {
    return this.tales.size ? { name: "narrator", text: `reading aloud, about ${[...this.tales.keys()].map((id) => this.name(id)).join(", ")}` } : null;
  }

  ails(id: number): readonly string[] {
    return this.tales.has(id) ? ["is in a novel"] : [];
  }

  // ── The page ──

  private write(t: Story, text: string, now: number): void {
    t.page = this.set(text, now);
  }

  private set(text: string, now: number): Page {
    const c = document.createElement("canvas"), probe = c.getContext("2d")!, font = "italic 600 12.5px Georgia, 'Times New Roman', serif";
    probe.font = font;
    const lines: string[] = [];
    for (const word of text.split(" ")) {
      const last = lines.at(-1);
      if (last !== undefined && probe.measureText(`${last} ${word}`).width < WIDE - 26) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    const w = Math.ceil(Math.max(60, ...lines.map((s) => probe.measureText(s).width))) + 26, h = lines.length * LINE + 14;
    // The paper on top, the words below it, so that they can be uncovered one at a time
    c.width = w * K;
    c.height = (h + lines.length * LINE) * K;
    const g = c.getContext("2d")!;
    g.scale(K, K);
    const rect = (x: number, y: number, rw: number, rh: number, ink: string): void => {
      g.fillStyle = ink;
      g.fillRect(x, y, rw, rh);
    };
    rect(0, 2, w, h - 4, "#2b1a12");
    rect(2, 0, w - 4, h, "#2b1a12");
    rect(2, 2, w - 4, h - 4, "#f7ecd0");
    rect(4, 4, w - 8, h - 8, "#fff9e8");
    rect(6, 5, 2, h - 10, "#c0403f");
    for (const [x, y] of [[3, 3], [w - 7, 3], [3, h - 7], [w - 7, h - 7]] as const) rect(x, y, 4, 4, "#d9b25f");
    g.font = font;
    g.textBaseline = "middle";
    g.fillStyle = "#33201a";
    let from = 0;
    const rows = lines.map((s, i) => {
      const y = h + i * LINE, rw = Math.ceil(g.measureText(s).width) + 1;
      g.fillText(s, 0, y + LINE / 2);
      const row = { ref: { img: c, sx: 0, sy: y * K, w: rw * K, h: LINE * K }, w: rw, from, letters: s.length };
      from += s.length;
      return row;
    });
    return { box: { img: c, sx: 0, sy: 0, w: w * K, h: h * K }, rows, w, h, letters: from, at: now };
  }

  /** False once it has been read. */
  private paint(p: Page, x: number, y: number, z: number, now: number): boolean {
    const age = now - p.at, whole = (p.letters / TYPE) * 1000 + STAY_MS;
    if (age > whole + 260) return false;
    const a = Math.min(1, age / 140, (whole + 260 - age) / 260), n = (age / 1000) * TYPE, bottom = z + 5;
    this.l.board(p.box, x, y - 0.03, bottom + (p.h * WORLD) / 2, p.w * WORLD, p.h * WORLD, 0, a);
    p.rows.forEach((r, i) => {
      const k = Math.min(1, Math.max(0, (n - r.from) / r.letters));
      if (k <= 0) return;
      const w = Math.max(1, Math.round(r.w * k));
      this.l.board({ ...r.ref, w: w * K }, x + ((-p.w / 2 + 13 + w / 2) * WORLD) / 32, y - 0.04 - i * 0.001, bottom + (p.h - 7 - (i + 0.5) * LINE) * WORLD, w * WORLD, LINE * WORLD, 0, a);
    });
    return true;
  }

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private get tub(): SpriteRef {
    return this.ref("tub", 34, 15, (box) => {
      box(0, 0, 34, 5, "#4a3a18");
      box(3, 5, 28, 10, "#4a3a18");
      box(1, 1, 32, 3, "#f3dc8c");
      box(4, 5, 26, 9, "#cfa445");
      box(6, 6, 6, 7, "#ecc865");
      box(24, 5, 5, 9, "#a57f30");
    });
  }

  private get streak(): SpriteRef {
    return this.ref("streak", 26, 3, (box) => {
      box(0, 1, 26, 1, "#ffffff");
      box(6, 0, 14, 3, "#e3f1f6");
    });
  }

  private get skin(): SpriteRef {
    return this.ref("skin", 12, 9, (box) => {
      box(4, 0, 4, 5, "#5a4310");
      box(0, 4, 12, 5, "#5a4310");
      box(5, 1, 2, 4, "#f6d94a");
      box(1, 5, 10, 2, "#f6d94a");
      box(1, 7, 2, 1, "#fff3a8");
      box(9, 7, 2, 1, "#fff3a8");
    });
  }

  private get heart(): SpriteRef {
    return this.ref("heart", 11, 10, (box) => {
      for (const [y, x, w] of [[0, 1, 3], [0, 7, 3], [1, 0, 11], [2, 0, 11], [3, 0, 11], [4, 1, 9], [5, 2, 7], [6, 3, 5], [7, 4, 3], [8, 5, 1]] as const) box(x, y, w, 1, "#e0486a");
      box(2, 1, 2, 2, "#ffc2d2");
    });
  }

  private get cloud(): SpriteRef {
    return this.ref("cloud", 46, 18, (box) => {
      box(4, 6, 38, 11, "#46505f");
      box(0, 9, 46, 6, "#46505f");
      box(12, 1, 18, 8, "#46505f");
      box(5, 7, 36, 8, "#8794a6");
      box(13, 2, 16, 8, "#9fabbb");
      box(15, 3, 9, 3, "#c4cdd8");
    });
  }

  private get drip(): SpriteRef {
    return this.ref("drip", 2, 7, (box) => box(0, 0, 2, 7, "#9cd3f2"));
  }

  private get beam(): SpriteRef {
    return this.ref("beam", 60, 120, (box) => {
      for (let y = 0; y < 120; y += 2) {
        const w = 10 + (y / 120) * 50;
        box(30 - w / 2, y, w, 2, `rgba(255,246,196,${(0.1 + (y / 120) * 0.16).toFixed(3)})`);
      }
    });
  }

  private get duck(): SpriteRef {
    return this.ref("duck", 22, 17, (box) => {
      box(2, 8, 18, 8, "#4b3a22");
      box(12, 0, 8, 10, "#4b3a22");
      box(3, 9, 16, 6, "#b58a55");
      box(5, 10, 9, 3, "#8c6538");
      box(13, 1, 6, 7, "#2c7a4c");
      box(13, 8, 6, 1, "#ffffff");
      box(16, 3, 1, 1, "#ffffff");
      box(19, 4, 3, 2, "#f0b73a");
      box(1, 7, 3, 3, "#ffffff");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    for (let i = this.parting.length - 1; i >= 0; i--) {
      const p = this.parting[i]!;
      if (!this.paint(p.page, p.x, p.y, NAMED, now)) this.parting.splice(i, 1);
    }
    for (const [id, t] of this.tales) {
      const p = this.l.where(id), on = (w: Twist): number => (t.on.get(w) ?? 0) - now;
      if (this.has(id, Twist.Duck, now) && this.near(DUCK.x, DUCK.y, id === 0 ? 999 : 18)) this.paddles(now);
      if (!p || !this.near(p.x, p.y, 24)) continue;
      // While we are looking at a duck, it is the duck that is talked about
      const away = id === 0 && this.has(0, Twist.Duck, now);
      if (t.page && !this.paint(t.page, away ? DUCK.x : p.x, away ? DUCK.y : p.y, (away ? 26 : NAMED) + p.z, now)) t.page = null;
      if (on(Twist.Rain) > 0) {
        for (let i = 0; i < 9; i++) {
          const u = (now * 0.0016 + i * 0.37) % 1;
          this.l.board(this.drip, p.x + ((i * 5) % 9 - 4) * 0.13, p.y - 0.02, p.z + 66 - u * 62, 2, 7, 0, 0.9);
        }
        this.l.board(this.cloud, p.x + Math.sin(now * 0.002) * 0.05, p.y - 0.01, p.z + 72, 46, 18);
      }
      if (on(Twist.Love) > 0) for (let i = 0; i < 5; i++) {
        const u = (now * 0.0006 + i * 0.2) % 1;
        this.l.board(this.heart, p.x + Math.sin(u * 7 + i * 2) * 0.45, p.y - 0.01, p.z + 24 + u * 40, 11, 10, Math.sin(now * 0.004 + i) * 0.3, 1 - u);
      }
      if (on(Twist.Audience) > 0) this.l.board(this.beam, p.x, p.y + 0.02, p.z + 58, 60, 120, 0, Math.min(1, on(Twist.Audience) / 500));
      const f = on(Twist.Followed) > 0 ? t.trail[0] : null;
      if (f && Math.hypot(f.x - p.x, f.y - p.y) > 0.7) {
        const sheet = host.skins[(id === 0 ? host.mySkin() : t.skin) % host.skins.length]?.sprite;
        if (sheet) this.l.standing(sheet, f.x, f.y, 0, f.dir, 1, f.moving);
      }
    }
  }

  private paddles(now: number): void {
    const x = DUCK.x + Math.sin(now * 0.0006) * 0.8;
    this.solids.push({ ref: this.duck, x, y: DUCK.y, z: 7 + Math.sin(now * 0.003), w: 22, h: 17, rot: Math.sin(now * 0.002) * 0.05, bare: true });
  }
}

/** As films used to end. */
function irisOut(text: string): void {
  const hole = document.createElement("div");
  hole.style.cssText = "position:fixed;left:50%;top:50%;width:0;height:0;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 200vmax #0d0808;z-index:60;pointer-events:none";
  const all = document.createElement("div");
  all.style.cssText = "position:fixed;inset:0;z-index:61;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#f7ecd0;font-family:Georgia,'Times New Roman',serif;text-align:center;pointer-events:none;opacity:0";
  if (text) {
    const end = document.createElement("div"), line = document.createElement("div");
    end.textContent = "THE END";
    end.style.cssText = "font-size:34px;letter-spacing:.24em;padding-left:.24em";
    line.textContent = text;
    line.style.cssText = "font-size:16px;font-style:italic;max-width:80vw";
    all.append(end, line);
  }
  document.body.append(hole, all);
  const ms = text ? 4600 : 1500, open = { width: "220vmax", height: "220vmax" }, shut = { width: "0", height: "0" };
  hole.animate([{ ...open, offset: 0 }, { ...shut, offset: text ? 0.24 : 0.4 }, { ...shut, offset: text ? 0.8 : 0.55 }, { ...open, offset: 1 }], { duration: ms, easing: "ease-in-out" });
  all.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.24 }, { opacity: 1, offset: 0.32 }, { opacity: 1, offset: 0.74 }, { opacity: 0, offset: 0.8 }, { opacity: 0, offset: 1 }], { duration: ms });
  window.setTimeout(() => {
    hole.remove();
    all.remove();
  }, ms - 30);
}
