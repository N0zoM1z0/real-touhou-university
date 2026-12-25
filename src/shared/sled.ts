/**
 * Cirno's sled (`sled.ts`). It seats eight. Whoever sits down does so beside the last one, everybody else moves up, and
 * at the front sits a stone jizo with a board that says HOME, because he knows the way. There is room for eight, and
 * Cirno has counted to nine. Where everybody goes from there is in `sled_way.ts`.
 */
import { type Body, type CampusField, tenth } from "./field";
import { gone, HEAP, HEAP_SEC, HOME, homeOf, HOMES, onRoad, rideSec, seatAt, SEATS, SLED, slump, Way, wayTo } from "./sled_way";
import { DISGUISES, DISGUISE_BASE, type ToyAsk, type ToyEvent } from "./toys";

export enum Sled {
  /** Asked for: a seat. */
  Sit = 1,
  /** Asked for: out of it again. */
  Off = 2,
  /** Asked for: a snowman into the next seat. */
  Snow = 3,
  /** Asked for: who could come? Told to whoever asked: these (`list`, id and look). */
  Guests = 4,
  /** Asked for: `to`, please. Told to whoever asked: they cannot. */
  Call = 5,
  /** Asked for: a lamprey. */
  Order = 6,
  /** Asked for, on something fast: into the front of it. */
  Ram = 7,
  /** Asked for: off we go. */
  Leave = 8,
  /** Everything there is to know while it stands there (`list`, see `pack`). */
  State = 9,
  /** Gone at `at`, by way of `list`, to number `to` of `HOMES`, which is where `id` belongs (0: the jizo). */
  Go = 10,
  /** It has got there. `list`: who comes down on which tile. */
  Land = 11,
  /** Asked for and told: down from there. */
  Down = 12,
  /** Somebody screamed. Everybody has jumped off, on to these tiles (`list`). */
  Scream = 13,
}

/** Who is sitting in front of the jizo, if anybody is meant to. */
export const enum Guard {
  None = 0,
  Sits = 1,
  /** With a customer. */
  Away = 2,
}

/** In a unit's flags. */
export const RESIDENT = 1;
export const SINGER = 2;

export interface Unit {
  readonly id: number;
  readonly skin: number;
  readonly place: number;
  /** Seats taken. Only snow has more than one. */
  readonly size: number;
  readonly flags: number;
}

export interface Row {
  /** 1: the jizo is next to the eighth seat. 2: somebody is sitting in between. */
  chapter: number;
  jizo: boolean;
  guard: Guard;
  /** Where the next one sits down. */
  next: number;
  /** On their way here. */
  coming: number;
  /** On the server clock, in seconds. 0: it is not going anywhere. -1: it is waiting for somebody. */
  leaves: number;
  units: Unit[];
}

export const EMPTY: Row = { chapter: 1, jizo: true, guard: Guard.None, next: 0, coming: 0, leaves: 0, units: [] };

export const pack = (r: Row): number[] => [r.chapter, r.jizo ? 1 : 0, r.guard, r.next, r.coming, r.leaves, ...r.units.flatMap((u) => [u.id, u.skin, u.place, u.size, u.flags])];

const NOTHING = pack(EMPTY).join();

export function unpack(l: readonly number[]): Row {
  const units: Unit[] = [];
  for (let i = 6; i + 4 < l.length; i += 5) units.push({ id: l[i]!, skin: l[i + 1]!, place: l[i + 2]!, size: l[i + 3]!, flags: l[i + 4]! });
  return { chapter: l[0] ?? 1, jizo: l[1] === 1, guard: (l[2] ?? 0) as Guard, next: l[3] ?? 0, coming: l[4] ?? 0, leaves: l[5] ?? 0, units };
}

/** The jizo's own place, which is nobody's seat. */
export const lastOf = (chapter: number): number => (chapter === 2 ? SEATS + 1 : SEATS);

/** A small one, and then one that has had more care taken over it, if there is room. `made`: how many are sitting there. */
export const snowSize = (made: number, next: number): number => (made % 2 && next < SEATS - 1 ? 2 : 1);

export const REACH = 2;
/** The front end, where the jizo is. */
export const NOSE = { x: SLED.x + seatAt(SEATS), y: SLED.y } as const;
const RAM_REACH = 3.2;
const WAIT_MS = 13_000;
/** Time for a cork, a board and a look round. */
export const POP_MS = 3600;
/** With somebody on it and nobody who could say off we go. */
const LONELY_MS = 45_000;
const COME_MS = 15_000;
/** Somebody would like to see who sits down first. */
const MANNERS_MS = 9000;
const COMPANY_MS = 3200;
export const REST_SEC = 5.5;
/** On the way back it is empty, and faster. */
const BACK = 0.7;
export const SLIDE_SEC = 1.6;
/** On the ground they lie for a moment, and up there they look at the view. */
const LIE_MS = 3000;
const VIEW_MS = 9000;
const STUCK_MS = 26_000;
const UNDER_MS = 2600;
const PEACE_MS = 2500;
/** How long she keeps up a good idea, and for how long after it has been no use. */
const IDEA_MS = 7 * 60_000;
const SULK_MS = 75_000;
const FRY_MS = 2300;
const HOME_MS = 45_000;
/** Where she puts her grill down: a few steps off, and in full view. */
export const STALL = { x: -15, y: -5 } as const;
const MOST_COMING = 4;

/** How long it is away altogether, in seconds, for a ride of `sec`. */
export const awaySec = (to: number, sec: number): number => sec + REST_SEC + (to === HOME || to === HEAP ? SLIDE_SEC : sec * BACK);
export const backAt = (t: number, sec: number): number => (t - sec - REST_SEC) / (sec * BACK);

interface Sitter {
  id: number;
  skin: number;
  size: number;
  place: number;
  kind: "real" | "resident" | "snow";
  at: number;
  /** Got on at the wrong end. */
  ram: boolean;
}

interface Trip {
  to: number;
  way: Way;
  list: number[];
  far: number;
  sec: number;
  at: number;
  id: number;
  skin: number;
  landed: boolean;
}

export class Sledge {
  private row: Sitter[] = [];
  chapter = 1;
  guard: Guard = Guard.None;
  private jizo = true;
  /** Set once somebody else has shown the way. */
  private learned = 0;
  private beaten = 0;
  private trip: Trip | null = null;
  private leaveAt = 0;
  private popAt = 0;
  private restUntil = 0;
  private lonely = 0;
  private company = 0;
  private flakes = 0;
  private readonly coming = new Map<number, { by: number; since: number; until: number; polite: number }>();
  /** Lying about somewhere, or up on something. */
  private readonly down = new Map<number, { until: number; x: number; y: number; real: boolean }>();
  /** Those with a post to go back to. */
  private readonly posts = new Map<number, { x: number; y: number; until: number }>();
  /** The one in front of the jizo, and what she is doing about it. */
  private bird = 0;
  private birdSkin = 0;
  private errand: { step: "come" | "out" | "fry" | "back"; until: number } | null = null;
  private tryAt = 0;
  private said = NOTHING;
  private readonly askedAt = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  /** For whoever holds on to it (`campus_games.ts`). */
  readonly hold = { carries: (w: Body): boolean => this.has(w.id) && this.gap(w) < 11, left: (id: number): void => this.off(id) };

  private get last(): number {
    return lastOf(this.chapter);
  }

  private has(id: number): boolean {
    return this.row.some((s) => s.id === id);
  }

  /** Where the next one sits: beside whoever sat down last. */
  private get next(): number {
    const beside = this.row.filter((s) => !s.ram);
    return beside.length ? Math.max(...beside.map((s) => s.place + s.size)) : 0;
  }

  private sitterAt(place: number): Sitter | null {
    return this.row.find((s) => s.place <= place && s.place + s.size > place) ?? null;
  }

  private spot(place: number, clock: number): { x: number; y: number } {
    const t = this.trip, s = seatAt(place);
    if (!t) return { x: SLED.x + s, y: SLED.y };
    const sec = clock - t.at;
    return t.way.at(s + (t.to === HEAP ? slump(sec) : gone(sec, t.far)));
  }

  private clock = 0;

  private gap(w: Body): number {
    const s = this.row.find((r) => r.id === w.id);
    if (!s) return Infinity;
    const p = this.spot(s.place, this.clock);
    return Math.hypot(p.x - w.x, p.y - w.y);
  }

  private charOf(s: Sitter): string {
    if (s.kind === "snow") return "snow";
    return s.skin >= DISGUISE_BASE ? (DISGUISES[s.skin - DISGUISE_BASE]?.id ?? "") : this.f.charOf(s.id);
  }

  // ── What is told ──

  private ev(a: Sled, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "sled", id: 0, skin: 0, x: tenth(SLED.x), y: tenth(SLED.y), a, ...more };
  }

  private state(now: number): Row {
    const units: Unit[] = this.row.map((s) => ({ id: s.id, skin: s.skin, place: s.place, size: s.size, flags: (s.kind === "resident" ? RESIDENT : 0) | (s.id === this.bird ? SINGER : 0) }));
    if (this.guard === Guard.Sits) units.push({ id: this.bird, skin: this.birdSkin, place: SEATS, size: 1, flags: RESIDENT | SINGER });
    return { chapter: this.chapter, jizo: this.jizo, guard: this.guard, next: this.next, coming: this.coming.size, leaves: !this.leaveAt ? 0 : this.held ? -1 : Math.round(this.clock + (this.leaveAt - now) / 1000), units };
  }

  /** Whenever something has changed, and only then. */
  private tell(now: number): void {
    const list = pack(this.state(now)), key = list.join();
    if (key === this.said) return;
    this.said = key;
    this.f.tell(this.ev(Sled.State, { list }));
  }

  greet(): ToyEvent[] {
    const t = this.trip, out: ToyEvent[] = [];
    if (this.row.length || this.chapter !== 1 || this.coming.size) out.push(this.ev(Sled.State, { list: pack(this.state(this.now)) }));
    if (t) out.push(this.going(t));
    if (t?.landed && this.down.size) out.push(this.ev(Sled.Land, { to: t.to, list: [...this.down].flatMap(([id, d]) => [id, d.x, d.y]) }));
    return out;
  }

  private going(t: Trip): ToyEvent {
    return this.ev(Sled.Go, { id: t.id, skin: t.skin, to: t.to, at: Math.round(t.at * 100) / 100, list: t.list });
  }

  /** One is missing. */
  private get held(): boolean {
    return this.guard === Guard.Away || this.coming.size > 0;
  }

  // ── What is asked for ──

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Sled.Down) return this.climb(w.id, now);
    if (msg.a === Sled.Off) return this.off(w.id);
    if (now - (this.askedAt.get(w.id) ?? -Infinity) < 180) return;
    this.askedAt.set(w.id, now);
    const mine = this.row.find((s) => s.id === w.id);
    if (msg.a === Sled.Leave) {
      if (!mine || this.trip || this.guard === Guard.Away) return;
      // Whoever is still running can wave
      for (const id of [...this.coming.keys()]) this.unasked(id, now);
      this.leaveAt = Math.max(now + 500, this.popAt ? this.popAt + POP_MS : 0);
      return;
    }
    const dx = Math.max(SLED.x - w.x, 0, w.x - NOSE.x), off = Math.hypot(dx, w.y - SLED.y);
    if (mine || this.trip || this.down.has(w.id) || now < this.restUntil) return;
    if (msg.a === Sled.Ram) return this.ram(w, off, now);
    if (off > REACH + 1 || this.f.rides(w.id)) return;
    if (msg.a === Sled.Sit) {
      if (off <= REACH) this.sit({ id: w.id, skin: w.skinIdx, size: 1, kind: "real" }, now);
    } else if (msg.a === Sled.Snow) {
      if (this.sit({ id: -100 - this.flakes, skin: 0, size: snowSize(this.row.filter((r) => r.kind === "snow").length, this.next), kind: "snow" }, now)) this.flakes++;
    } else if (msg.a === Sled.Guests) this.f.whisper(w.id, this.ev(Sled.Guests, { list: this.guests().flatMap((g) => [g.id, g.skinIdx]) }));
    else if (msg.a === Sled.Call) this.call(w, Number(msg.to) | 0, now);
    else if (msg.a === Sled.Order) this.order(now);
  }

  /** Whoever is about, those with something of their own to do included. */
  private guests(): Body[] {
    const real = new Set(this.f.players().map((p) => p.id));
    return this.f.near(SLED.x, SLED.y, 90)
      .filter((b) => !real.has(b.id) && !this.busy(b.id) && this.f.charOf(b.id) !== "cirno" && this.f.charOf(b.id) !== "koishi" && !(this.chapter === 2 && this.f.charOf(b.id) === "mystia"))
      .sort((a, b) => Math.hypot(a.x - SLED.x, a.y - SLED.y) - Math.hypot(b.x - SLED.x, b.y - SLED.y));
  }

  private busy(id: number): boolean {
    return this.has(id) || this.coming.has(id) || this.down.has(id) || this.posts.has(id) || id === this.bird;
  }

  /** Fetched from their post, if they have one, and to be seen home afterwards. */
  private bring(b: Body, x: number, y: number, pace: number, now: number): boolean {
    const post = this.f.posted(b.id) ? { x: b.x, y: b.y, until: Infinity } : null;
    if (!this.f.coax(b.id, x, y, pace)) return false;
    if (post && !this.posts.has(b.id)) this.posts.set(b.id, post);
    else if (this.posts.has(b.id)) this.posts.get(b.id)!.until = Infinity;
    this.lonely = now;
    return true;
  }

  private call(w: Body | null, id: number, now: number): void {
    const b = this.f.at(id);
    if (b && !this.busy(id) && this.guests().some((g) => g.id === id) && this.coming.size < MOST_COMING && this.next <= this.last && this.jizo && this.bring(b, Math.round(SLED.x + seatAt(Math.min(this.next, 7))), -5, 8, now)) {
      this.coming.set(id, { by: w?.id ?? 0, since: now, until: now + COME_MS, polite: 0 });
      this.leaveAt &&= Math.max(this.leaveAt, now + 6000);
    } else if (w) this.f.whisper(w.id, this.ev(Sled.Call, { to: id }));
  }

  // ── Up, along, and off ──

  /** False if there is no room at all. */
  private sit(who: Pick<Sitter, "id" | "skin" | "size" | "kind">, now: number): boolean {
    const place = this.next, end = place + who.size - 1;
    if (place > this.last || (!this.jizo && end >= this.last)) return false;
    const s: Sitter = { ...who, place, at: now, ram: false };
    this.lonely = now;
    this.row.push(s);
    if (this.guard === Guard.Sits && s.id !== this.bird && place <= SEATS && end >= SEATS && this.charOf(s) === "mystia") {
      // She is sitting there already, it seems. So she can go home
      this.guard = Guard.None;
      this.release(this.bird, now, 0);
      this.bird = 0;
    }
    if (end >= this.last) this.pop(now);
    else if (this.row.some((r) => r.kind === "real")) this.leaveAt = this.jizo ? now + WAIT_MS : Math.max(this.leaveAt, now + 2500);
    this.tell(now);
    return true;
  }

  private pop(now: number): void {
    this.jizo = false;
    this.popAt = now;
    this.leaveAt = now + POP_MS + 900;
    for (const id of [...this.coming.keys()]) this.unasked(id, now);
  }

  /** From the front, where he hangs over the end a little to make room for her. */
  private ram(w: Body, off: number, now: number): void {
    if (this.chapter !== 2 || !this.jizo || !this.f.rides(w.id) || off > RAM_REACH || w.x < NOSE.x - 1) return;
    this.row.push({ id: w.id, skin: w.skinIdx, size: 1, kind: "real", place: this.last, at: now, ram: true });
    this.pop(now);
    this.leaveAt = Math.max(this.leaveAt, now + 7000);
    this.tell(now);
  }

  private off(id: number): void {
    const s = this.row.find((r) => r.id === id);
    if (!s) return;
    this.row = this.row.filter((r) => r !== s);
    if (s.kind === "resident") this.release(id, this.now, 0);
    if (this.trip) return;
    // Everybody moves back again
    if (!s.ram) for (const r of this.row) if (!r.ram && r.place > s.place) r.place -= s.size;
    if (!this.jizo && !this.sitterAt(this.last)) {
      this.jizo = true;
      this.popAt = 0;
    }
    if (!this.row.some((r) => r.kind === "real")) this.leaveAt = 0;
    this.tell(this.now);
  }

  /** On to their feet, and home if they have one to go to. */
  private release(id: number, now: number, wait: number): void {
    this.f.drop(id);
    const post = this.posts.get(id);
    if (post) post.until = now + wait + HOME_MS;
  }

  private unasked(id: number, now: number): void {
    this.coming.delete(id);
    this.f.dismiss(id);
    const post = this.posts.get(id);
    if (post) post.until = now + HOME_MS;
  }

  // ── The good idea ──

  /** Somebody in front of the jizo who will notice. */
  private post(now: number): void {
    if (now < this.tryAt) return;
    this.tryAt = now + 4000;
    const m = this.f.fetch("mystia");
    if (!m || this.busy(m.id) || !this.bring(m, -17, -5, 7, now)) return;
    this.bird = m.id;
    this.birdSkin = m.skinIdx;
    this.errand = { step: "come", until: now + COME_MS };
  }

  /** One never keeps a customer waiting. */
  private order(now: number): void {
    if (this.chapter !== 2 || this.guard !== Guard.Sits || !this.jizo || this.sitterAt(SEATS)) return;
    this.guard = Guard.Away;
    this.f.drop(this.bird);
    this.f.coax(this.bird, STALL.x, STALL.y, 5);
    this.errand = { step: "out", until: now + 5000 };
    this.tell(now);
  }

  private flutter(now: number): void {
    const e = this.errand, b = this.f.at(this.bird);
    if (!e) return;
    if (!b) return this.forgetIdea(now);
    const near = (p: { x: number; y: number }, r: number) => Math.hypot(b.x - p.x, b.y - p.y) < r || now > e.until;
    if (e.step === "out" && near(STALL, 1.2)) this.errand = { step: "fry", until: now + FRY_MS };
    else if (e.step === "fry" && now > e.until) {
      this.f.coax(this.bird, -17, -5, 6.5);
      this.errand = { step: "back", until: now + 5000 };
    } else if ((e.step === "come" || e.step === "back") && near({ x: -17, y: -5 }, 1.4)) {
      this.f.dismiss(this.bird);
      // Not in the mood, and somebody is talking to her: in a moment
      if (!this.f.lift(this.bird, true)) return void this.f.coax(this.bird, -17, -5, 6.5);
      this.errand = null;
      if (e.step === "come") {
        this.chapter = 2;
        this.guard = Guard.Sits;
        this.beaten = 0;
        this.learned = now;
        this.tell(now);
        return;
      }
      this.guard = Guard.None;
      if (!this.sit({ id: this.bird, skin: this.birdSkin, size: 1, kind: "resident" }, now)) this.release(this.bird, now, 0);
      this.tell(now);
    }
  }

  private forgetIdea(now: number): void {
    if (this.bird && !this.has(this.bird)) {
      this.f.dismiss(this.bird);
      this.release(this.bird, now, 0);
    }
    this.bird = 0;
    this.errand = null;
    this.guard = Guard.None;
    this.learned = this.beaten = 0;
    this.chapter = 1;
    this.tell(now);
  }

  // ── Away ──

  /** Nobody in front of the jizo who was not there before. */
  private get safe(): boolean {
    if (this.chapter === 1) return true;
    const s = this.sitterAt(SEATS);
    return s ? this.charOf(s) === "mystia" : this.guard === Guard.Sits;
  }

  private depart(clock: number, now: number): void {
    this.leaveAt = 0;
    for (const id of [...this.coming.keys()]) this.unasked(id, now);
    if (!this.safe) return this.scream(now);
    const sign = this.sitterAt(this.last), free = (x: number, y: number) => this.f.open(x, y) || this.f.wet(x, y);
    let to = sign ? homeOf(this.charOf(sign), Math.floor(now / 1000)) : HOME, list = wayTo(to, free);
    if (list.length === 0) list = wayTo((to = HOME), free);
    const way = new Way(list), far = way.long - seatAt(this.last) - 0.4;
    this.trip = { to, way, list, far, sec: to === HEAP ? HEAP_SEC : rideSec(far), at: clock, id: sign?.id ?? 0, skin: sign?.skin ?? 0, landed: false };
    this.f.tell(this.going(this.trip));
  }

  /** Open tiles near there, the nearest first, and none of them on the road. */
  private tiles(x: number, y: number, n: number): Array<{ x: number; y: number }> {
    const out: Array<{ x: number; y: number; d: number }> = [];
    for (let r = 4; r <= 14 && out.length < n; r += 5) {
      out.length = 0;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const p = { x: Math.round(x) + dx, y: Math.round(y) + dy, d: Math.hypot(dx, dy) };
        if (p.d <= r && this.f.open(p.x, p.y) && !onRoad(p.x, p.y)) out.push(p);
      }
    }
    return out.sort((a, b) => a.d - b.d).slice(0, n);
  }

  /** Off, all of them, near x, y. */
  private strew(x: number, y: number, a: Sled, more: Partial<ToyEvent>, now: number, rest: (real: boolean) => number): void {
    const who = this.row.filter((s) => s.kind !== "snow" && s.id !== this.bird), at = this.tiles(x, y, who.length), list: number[] = [];
    who.forEach((s, i) => {
      const p = at[i] ?? at[0];
      if (!p) return this.release(s.id, now, 0);
      list.push(s.id, p.x, p.y);
      if (s.kind === "resident") this.f.carry(s.id, p.x, p.y);
      this.down.set(s.id, { until: now + rest(s.kind === "real") + i * 160, x: p.x, y: p.y, real: s.kind === "real" });
    });
    // She keeps her seat, whatever happens
    if (this.has(this.bird)) this.guard = Guard.Sits;
    this.row = [];
    this.coming.clear();
    this.company = 0;
    this.f.tell(this.ev(a, { ...more, list }));
  }

  private land(now: number): void {
    const t = this.trip!, h = HOMES[t.to]!, { top } = h;
    t.landed = true;
    this.strew(h.x, h.y, Sled.Land, { to: t.to, id: t.id, skin: t.skin }, now, (real) => (!top ? LIE_MS : top.kind === "under" ? UNDER_MS : real ? STUCK_MS : VIEW_MS));
    if (t.to === HOME || t.to === HEAP) return;
    if (this.chapter === 2) this.beaten = now;
    else this.learned = now;
  }

  private scream(now: number): void {
    this.popAt = 0;
    this.strew(SLED.x + 2.6, -5, Sled.Scream, { id: this.bird }, now, () => LIE_MS);
    this.jizo = true;
    this.restUntil = now + PEACE_MS + LIE_MS;
    this.tell(now);
  }

  private climb(id: number, now: number): void {
    const d = this.down.get(id);
    if (!d) return;
    this.down.delete(id);
    this.f.tell(this.ev(Sled.Down, { id, tx: d.x, ty: d.y }));
    if (!d.real) this.release(id, now, 1500);
  }

  // ── All the time ──

  private now = 0;

  tick(clock: number, now: number): void {
    this.now = now;
    this.clock = clock;
    for (const [id, d] of this.down) if (now > d.until || !this.f.at(id)) this.climb(id, now);
    this.seeHome(now);
    const real = new Set(this.f.players().map((p) => p.id));
    for (const s of [...this.row]) {
      if (s.kind === "snow") continue;
      const b = this.f.at(s.id);
      if (!b || (s.kind === "real" && (!real.has(s.id) || (now - s.at > 2500 && this.gap(b) > 11)))) this.off(s.id);
      else if (s.kind === "resident") {
        const p = this.spot(s.place, clock);
        this.f.carry(s.id, p.x, p.y);
      }
    }
    if (this.guard === Guard.Sits) {
      if (!this.f.at(this.bird)) this.forgetIdea(now);
      else {
        const p = this.spot(SEATS, this.trip?.landed ? this.trip.at + this.trip.sec : clock);
        this.f.carry(this.bird, p.x, p.y);
      }
    }
    if (this.trip) return this.travel(clock, now);
    this.flutter(now);
    this.arrivals(now);
    const aboard = this.row.some((s) => s.kind === "real");
    if (aboard || (this.row.length === 0 && this.coming.size === 0)) this.lonely = now;
    else if (now - this.lonely > LONELY_MS) return this.giveUp(now);
    if (aboard) this.invite(now);
    if (this.leaveAt && this.held) this.leaveAt = Math.max(this.leaveAt, now + 2500);
    if (this.leaveAt && now >= this.leaveAt) return this.depart(clock, now);
    // An idea a few minutes old is not a good idea any more
    if (this.row.length === 0 && this.coming.size === 0 && !this.errand) {
      if (this.chapter === 1 && this.learned && now - this.learned < IDEA_MS && real.size > 0) this.post(now);
      else if (this.chapter === 2 && (now - this.learned > IDEA_MS || (this.beaten && now - this.beaten > SULK_MS) || this.guard === Guard.None)) this.forgetIdea(now);
    }
    this.tell(now);
  }

  private travel(clock: number, now: number): void {
    const t = this.trip!, sec = clock - t.at;
    if (!t.landed && sec >= t.sec) this.land(now);
    if (sec < awaySec(t.to, t.sec)) return;
    this.trip = null;
    this.jizo = true;
    this.popAt = 0;
    this.restUntil = now + 300;
    this.tell(now);
  }

  private arrivals(now: number): void {
    for (const [id, c] of this.coming) {
      const b = this.f.at(id);
      if (!b || !this.jizo) {
        this.unasked(id, now);
        continue;
      }
      if (Math.hypot(b.x - Math.max(SLED.x, Math.min(NOSE.x, b.x)), b.y - SLED.y) > 1.7 && now < c.until) continue;
      // After you: there is one seat left, and whoever called them is still standing there
      const by = this.f.at(c.by);
      c.polite ||= now;
      if (this.next === SEATS - 1 && by && !this.has(c.by) && Math.hypot(by.x - SLED.x - 2.5, by.y - SLED.y) < 5 && now - c.polite < MANNERS_MS) continue;
      this.coming.delete(id);
      this.f.dismiss(id);
      if (!this.f.lift(id, true) || !this.sit({ id, skin: b.skinIdx, size: 1, kind: "resident" }, now)) this.release(id, now, 0);
    }
  }

  /** Two people like the look of it. */
  private invite(now: number): void {
    const since = Math.max(...this.row.map((s) => s.at));
    if (this.company >= 2 || this.row.length > 3 || this.coming.size > 0 || now - since < COMPANY_MS) return;
    const near = this.f.free().filter((r) => !this.busy(r.id) && r.charId !== "cirno" && r.charId !== "mystia").map((r) => ({ r, d: Math.hypot(r.x - SLED.x, r.y - SLED.y) })).sort((a, b) => a.d - b.d)[0];
    this.company++;
    if (near && near.d < 40) this.call(null, near.r.id, now);
  }

  /** Nobody is going anywhere, and it is cold. */
  private giveUp(now: number): void {
    for (const id of [...this.coming.keys()]) this.unasked(id, now);
    for (const s of this.row) if (s.kind === "resident" && s.id !== this.bird) this.release(s.id, now, 0);
    if (this.has(this.bird)) this.guard = Guard.Sits;
    this.row = [];
    this.jizo = true;
    this.popAt = this.leaveAt = 0;
    this.company = 0;
    this.lonely = now;
    this.tell(now);
  }

  private seeHome(now: number): void {
    for (const [id, p] of this.posts) {
      if (p.until === Infinity || this.has(id) || this.down.has(id)) continue;
      const b = this.f.at(id), d = b ? Math.hypot(b.x - p.x, b.y - p.y) : 0;
      if (b && d > 0.02 && now < p.until) this.f.coax(id, p.x, p.y, 4);
      else {
        this.posts.delete(id);
        this.f.dismiss(id);
        if (b && d > 0.02) this.f.place(id, p.x, p.y);
      }
    }
  }

  left(id: number): void {
    this.off(id);
    this.down.delete(id);
    this.askedAt.delete(id);
  }

  emptied(): void {
    const { bird } = this;
    for (const id of this.coming.keys()) this.f.dismiss(id);
    for (const [id, d] of this.down) if (!d.real) this.f.drop(id);
    for (const s of this.row) if (s.kind === "resident") this.f.drop(s.id);
    if (bird) {
      this.f.dismiss(bird);
      this.f.drop(bird);
    }
    for (const [id, p] of this.posts) {
      this.f.dismiss(id);
      if (this.f.at(id)) this.f.place(id, p.x, p.y);
    }
    for (const m of [this.coming, this.down, this.posts, this.askedAt]) m.clear();
    this.row = [];
    this.trip = this.errand = null;
    this.chapter = 1;
    this.guard = Guard.None;
    this.jizo = true;
    this.bird = this.learned = this.beaten = this.leaveAt = this.popAt = this.restUntil = this.lonely = this.company = 0;
    this.said = NOTHING;
  }
}
