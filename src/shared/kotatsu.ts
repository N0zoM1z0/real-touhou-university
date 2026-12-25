/**
 * Nobody leaves the kotatsu (`kotatsu.ts`). A low table with a heater and a quilt, out on the grass over the New Year. Six
 * can get in, and one can always get out again; one only does not want to. It goes where two of them lean, and turns
 * round where they do not agree. The seventh pair of feet is Yukari's, who is asleep until spring and does not care to
 * be kicked.
 */
import { LAP_PERIOD_SEC, sampleBusAt } from "./bus_schedule";
import { Carrier, Crowd, KOTATSU_ID, type Rider } from "./carrier";
import type { Body, CampusField } from "./field";
import { hash } from "./field";
import { compass, headingOf } from "./project";
import { Flight, type ToyAsk } from "./toys";

interface Spot {
  readonly x: number;
  readonly y: number;
}

/** Where it stands, or comes out of a gap, and where the mandarins may be then: in the open, and just too far. */
export const PLACES: ReadonlyArray<Spot & { readonly bowls: readonly Spot[] }> = [
  { x: -9, y: -24, bowls: [{ x: -15, y: -24 }, { x: -17, y: -21 }, { x: -18, y: -24 }, { x: -11, y: -22 }] },
  { x: 0, y: -15, bowls: [{ x: 4, y: -18 }, { x: 0, y: -10 }] },
  { x: -6, y: 13, bowls: [{ x: -2, y: 10 }, { x: 0, y: 19 }] },
  { x: 14, y: 20, bowls: [{ x: 15, y: 14 }, { x: 14, y: 21 }] },
];
export const KOTATSU: Spot = PLACES[0]!;
export const BOWL: Spot = PLACES[0]!.bowls[0]!;

export const ROOM = 6;
/** Six for people, and one more. */
export const SLOTS = 7;
export const HERS = 6;
/** From the middle to somebody's chin, one way and the other. */
export const WIDE = 1.52;
export const DEEP = 1.06;
export const REACH = 2.9;
export const BOWL_REACH = 2.2;
/** So many mandarins, and so many goes at each. */
export const FRUIT = 5;
export const GOES = 2;
/** This many times pulled back, and then one's legs give in. */
export const TUGS = 4;
export const HAUL_SEC = 0.95;
/** Kicked, asked, answered; down it goes; and there it is again. */
export const GAP_AT = 4.5;
export const LAND_AT = 5.9;

/** She turns over by herself after this long. */
const STIR_MS = 95_000;
/** And then she is left in peace for a bit, whatever people do down there. */
const PEACE_MS = 14_000;
/** Longer than this is not good for anybody's legs. */
export const SIT_MS = 6 * 60_000;
const FOG = -24.6;
const SEEN = 24;
const GONE = 34;
const UNSEEN = 14;
const LONELY_MS = 5000;
const LEGS_MS = 15_000;
const NEXT_BOWL_MS = 9000;
/** From here it walks home. From further off it is fetched. */
const WALKABLE = 60;

export const enum Under {
  /** `id` has kicked. `tx` is the slot it met, and `ty` whether that was hers. */
  Kick = 1,
  /** `id` has tried to get up, for the `tx`th time. */
  Tug = 2,
  /** Asked for: that one (`tx`) by the arms. Told: `id` is pulling at `tx`. */
  Haul = 3,
  /** The bowl is on the table. */
  Bowl = 4,
  /** `id` has peeled, and `tx` has got it, or nobody (-1) yet. */
  Peel = 5,
  /** Somebody has woken her. */
  Spring = 6,
  /** A gap, under all of it. */
  Gap = 7,
  /** And out again, at `tx`, `ty`. */
  Land = 8,
}

/** What residents have to say, by number. */
export const enum Talk {
  Bowl = 0,
  Else = 1,
  Agree = 2,
  Kicked = 3,
  Cold = 4,
  Bus = 5,
  NotYet = 6,
  Home = 7,
  Called = 8,
  Fed = 9,
}

/** All there is to know about it, in one number. `peel` is 0 while the bowl is still on the grass. */
export interface Look {
  /** Which way round it is, in 64ths. */
  turn: number;
  bowl: Spot;
  peel: number;
  /** Is there one pair of feet too many? */
  feet: boolean;
}
export const pack = (l: Look): number => l.turn + 64 * (l.peel + 16 * ((l.feet ? 1 : 0) + 2 * (l.bowl.x + 64 + 128 * (l.bowl.y + 64))));
export function unpack(n: number): Look {
  const v = Math.floor(n / 2048);
  return { turn: n % 64, peel: Math.floor(n / 64) % 16, feet: Math.floor(n / 1024) % 2 === 1, bowl: { x: (v % 128) - 64, y: Math.floor(v / 128) - 64 } };
}

/** Which way slot `i` looks when the table has been turned by `angle`. The first one looks south. */
export const bearingOf = (i: number, angle: number): number => angle - Math.PI / 2 + (i * Math.PI * 2) / SLOTS;
export const slotAt = (i: number, angle: number, k = 1): Spot => ({ x: Math.cos(bearingOf(i, angle)) * WIDE * k, y: Math.sin(bearingOf(i, angle)) * DEEP * k });

/** Who goes which way: how many are for it, where to, and which way it turns if they are not. */
export function council(all: ReadonlyArray<{ slot: number; want: number }>, angle: number): { x: number; y: number; ayes: number; turn: number } {
  let x = 0, y = 0, turn = 0;
  for (const r of all) {
    const c = compass(r.want), s = slotAt(r.slot, angle);
    x += c.x;
    y += c.y;
    turn += s.x * c.y - s.y * c.x;
  }
  const len = Math.hypot(x, y);
  if (len < 0.3) return { x: 0, y: 0, ayes: 0, turn };
  const ayes = all.filter((r) => {
    const c = compass(r.want);
    return c.x * x + c.y * y > 0.7 * len;
  }).length;
  return { x: x / len, y: y / len, ayes, turn };
}
/** In tiles a second. One alone can only just move it. */
export const pace = (ayes: number): number => (ayes < 1 ? 0 : ayes < 2 ? 0.3 : Math.min(1.8, 0.8 + ayes * 0.2));

/** Chen because it is warm, Reimu because it is free. */
const REGULARS = ["chen", "reimu", "suika", "marisa", "suwako", "patchouli", "tewi", "wriggle", "kosuzu"];
const KEPT = 2;
const SPARE = 6;

let road: Spot[] | null = null;
export function onRoad(x: number, y: number): boolean {
  road ??= Array.from({ length: Math.ceil(LAP_PERIOD_SEC * 3) }, (_, i) => sampleBusAt(i / 3, 0));
  return road.some((p) => Math.hypot(p.x - x, p.y - y) < 1.7);
}

export class Kotatsu extends Carrier {
  static readonly ID = KOTATSU_ID;
  readonly slots = new Map<number, number>();
  angle = 0;
  bowl: Spot = BOWL;
  /** 0: on the grass. Otherwise one more than has been done to it. */
  peel = 0;
  private spin = 0;
  private bowlAt = 0;
  private readonly since = new Map<number, number>();
  /** Tries at getting up, and when the last one was. */
  private readonly tugs = new Map<number, { n: number; at: number; want: number; last: number }>();
  private readonly kicks = new Map<number, { n: number; at: number }>();
  private readonly hauls = new Map<number, { who: number; at: number }>();
  /** Residents who are to have their place back, and those who have been pulled out and are thinking about it. */
  private readonly posts = new Map<number, Spot>();
  private readonly chilly = new Map<number, number>();
  private nextIn: number | null = null;
  private dream: { at: number; to: Spot; stage: number } | null = null;
  private stirAt = 0;
  private peaceUntil = 0;
  private lonelyAt = 0;
  private route: Spot[] | null = null;
  private fillAt = 0;
  private thinkAt = 0;
  private heldAt = 0;
  private hurry: Spot | null = null;
  private lookAt = 0;
  private serial = 0;
  private keep: ReadonlyArray<Spot> = [];

  constructor(f: CampusField, private readonly season: () => boolean) {
    super(f, "kotatsu", KOTATSU, ROOM, 0, 0, 60_000);
  }

  protected reach(): number {
    return REACH;
  }

  private get feet(): boolean {
    return this.dream === null && this.lookAt >= this.peaceUntil;
  }

  protected gauge(): number {
    const turn = Math.round((this.angle / (Math.PI * 2)) * 64);
    return pack({ turn: ((turn % 64) + 64) % 64, bowl: this.bowl, peel: this.peel, feet: this.feet });
  }

  /** Is it here, with somebody in it, or somebody who has only just got their legs back? */
  about(p: Spot, r: number): boolean {
    return this.running && (this.riders.some((q) => !q.resident) || (this.lonelyAt > 0 && this.lookAt - this.lonelyAt < LEGS_MS)) && Math.hypot(p.x - this.x, p.y - this.y) < r;
  }

  protected override place(r: Rider): number {
    return this.slots.get(r.id) ?? 0;
  }

  private seatOf(i: number, k = 1): Spot {
    const s = slotAt(i, this.angle, k);
    return { x: this.x + s.x, y: this.y + s.y };
  }

  // ── In and out ──

  /** Nobody is near enough to see it, or somebody is. */
  protected override idle(now: number): void {
    this.lookAt = now;
    if (!this.season() || !this.f.players().some((p) => Math.hypot(p.x - KOTATSU.x, p.y - KOTATSU.y) < SEEN)) return;
    this.start(now);
    this.fill(now);
  }

  /** There is always somebody in it already. */
  private fill(now: number): void {
    this.fillAt = now + 12_000;
    for (const c of REGULARS) if (this.riders.filter((r) => r.resident).length + this.chilly.size < KEPT) this.invite(c);
  }

  /** From wherever they are, if nobody is with them there. */
  private invite(charId: string): void {
    const about = this.f.free(), r = this.f.fetch(charId);
    // The bell wants ringing, too: if hardly anybody is about, they stay about. But nobody keeps a cat out of a kotatsu
    if (r && charId !== "chen" && about.length <= SPARE && about.some((b) => b.id === r.id)) return;
    if (!r || this.slots.has(r.id) || this.chilly.has(r.id) || this.f.rides(r.id) || this.f.players().some((p) => Math.hypot(p.x - r.x, p.y - r.y) < UNSEEN)) return;
    const post = this.f.posted(r.id) ? { x: r.x, y: r.y } : null;
    if (!this.f.lift(r.id, true)) return;
    if (post) this.posts.set(r.id, post);
    this.sit(r, true);
  }

  protected override begin(): void {
    this.reset();
    this.serial++;
    this.stirAt = this.lonelyAt = 0;
    this.peaceUntil = 0;
    this.keep = this.f.posts();
  }

  private reset(): void {
    this.x = KOTATSU.x;
    this.y = KOTATSU.y;
    this.angle = this.spin = 0;
    this.bowl = BOWL;
    this.peel = this.bowlAt = 0;
    this.dream = this.route = this.hurry = null;
    for (const m of [this.slots, this.since, this.tugs, this.kicks, this.hauls, this.chilly]) m.clear();
  }

  private freeSlot(near: Spot): number {
    const taken = new Set(this.slots.values());
    let best = 0, d = Infinity;
    for (let i = 0; i < ROOM; i++) {
      const s = this.seatOf(i), e = Math.hypot(s.x - near.x, s.y - near.y);
      if (taken.has(i) || e >= d) continue;
      d = e;
      best = i;
    }
    return best;
  }

  protected override sit(w: Body, resident: boolean): void {
    this.slots.set(w.id, this.nextIn ?? this.freeSlot(w));
    this.nextIn = null;
    this.riders.push({ id: w.id, skin: w.skinIdx, resident, want: 0 });
    this.f.tell(this.ev(Crowd.In, w.id, w.skinIdx, { to: this.slots.get(w.id) }));
  }

  protected override out(r: Rider, to: Spot | null = null, style: Flight = Flight.Toss): void {
    super.out(r, to, style);
    for (const m of [this.slots, this.since, this.tugs, this.kicks]) m.delete(r.id);
    for (const [id, h] of this.hauls) if (h.who === r.id) this.hauls.delete(id);
  }

  /** On the grass beside where they were. */
  private spill(r: Rider): void {
    this.out(r, this.seatOf(this.slots.get(r.id) ?? 0, 1.7));
  }

  override left(id: number): void {
    const r = this.riders.find((q) => q.id === id);
    if (r) this.spill(r);
  }

  private chill(r: Rider, now: number): void {
    this.out(r, this.seatOf(this.slots.get(r.id) ?? 0, 2.5));
    if (!r.resident) return;
    this.chilly.set(r.id, now + 6500);
    this.say(r.id, Talk.Cold);
  }

  /** Whoever lives here, back to where they were. */
  private back(id: number): void {
    const post = this.posts.get(id);
    this.posts.delete(id);
    this.chilly.delete(id);
    this.f.dismiss(id);
    if (post) this.f.place(id, post.x, post.y);
  }

  protected override stop(how: number): void {
    super.stop(how);
    for (const id of [...this.posts.keys(), ...this.chilly.keys()]) this.back(id);
    this.reset();
  }

  protected override deserted(): void {}

  protected timeUp(): void {
    this.stop(0);
  }

  override carries(w: Body): boolean {
    // On the way through a gap they are in two places
    return this.dream && this.dream.stage > 0 ? this.riders.some((r) => r.id === w.id) : super.carries(w);
  }

  // ── What is asked for ──

  override ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.riders.find((r) => r.id === w.id);
    if (msg.a === Crowd.In && (!this.season() || this.dream || this.f.rides(w.id))) return;
    if (msg.a === Crowd.In && !mine && this.riders.length >= ROOM) {
      // Whoever lives here will make room, and stand about, and want to come back
      const spare = this.riders.filter((r) => r.resident).pop();
      if (!spare || Math.hypot(w.x - this.x, w.y - this.y) > REACH) return;
      this.nextIn = this.slots.get(spare.id)!;
      this.chill(spare, now);
    }
    if (msg.a === Crowd.Want && mine) this.wriggle(mine, Math.max(0, Math.min(8, (msg.to ?? 0) | 0)), now);
    if (msg.a !== Crowd.Act || mine) return super.ask(w, msg, now);
    if (!this.running || this.dream || this.f.rides(w.id) || Math.hypot(w.x - this.x, w.y - this.y) > REACH) return;
    if (msg.to === Under.Haul) {
      const who = this.riders.find((r) => r.id === msg.tx);
      if (!who || this.hauls.has(w.id) || [...this.hauls.values()].some((h) => h.who === who.id)) return;
      this.hauls.set(w.id, { who: who.id, at: now });
      this.f.tell(this.ev(Crowd.Act, w.id, w.skinIdx, { to: Under.Haul, tx: who.id }));
    } else if (msg.to === Under.Kick && this.feet) this.wake(w.id, w.skinIdx, now);
  }

  /** The same way, again and again: that is not leaning, that is somebody trying to leave. */
  private wriggle(r: Rider, want: number, now: number): void {
    const t = this.tugs.get(r.id) ?? { n: 0, at: 0, want: 0, last: 0 }, fresh = want !== 0 && t.want === 0;
    t.want = want;
    this.tugs.set(r.id, t);
    if (!fresh || this.dream) return;
    t.n = now - t.at < 1500 && want === t.last ? t.n + 1 : 1;
    t.at = now;
    t.last = want;
    // The first one may be only a lean
    if (t.n < 2) return;
    this.f.tell(this.ev(Crowd.Act, r.id, r.skin, { to: Under.Tug, tx: t.n - 1 }));
    if (t.n > TUGS) this.spill(r);
  }

  protected override act(r: Rider, now: number): void {
    if (this.dream) return;
    if (this.peel > 0) return this.peelOne(r);
    const slot = this.slots.get(r.id) ?? 0, k = this.kicks.get(r.id);
    if (k && now - k.at < 450) return;
    // Each one goes a little further than the one before
    const n = k && now - k.at < 7000 ? k.n + 1 : 1;
    this.kicks.set(r.id, { n, at: now });
    const away = (i: number) => Math.min((i - slot + SLOTS) % SLOTS, (slot - i + SLOTS) % SLOTS);
    const hit = [...this.slots].filter(([id]) => id !== r.id).map(([id, i]) => ({ id, i, d: away(i) }));
    if (this.feet) hit.push({ id: 0, i: HERS, d: away(HERS) });
    const met = hit.filter((h) => h.d <= n).sort((p, q) => q.d - p.d || q.i - p.i)[0];
    this.f.tell(this.ev(Crowd.Act, r.id, r.skin, { to: Under.Kick, tx: met?.i ?? -1, ty: met?.i === HERS ? 1 : 0 }));
    if (!met) return;
    if (met.i === HERS) return this.wake(r.id, r.skin, now);
    if (this.riders.some((q) => q.id === met.id && q.resident)) this.say(met.id, Talk.Kicked);
  }

  private peelOne(r: Rider): void {
    this.peel++;
    const done = (this.peel - 1) / GOES, whole = Number.isInteger(done);
    // Everybody gets one except whoever does the work
    const mouths = this.riders.filter((q) => q !== r);
    const who = whole ? (mouths[(done - 1) % Math.max(1, mouths.length)] ?? r) : null;
    this.f.tell(this.ev(Crowd.Act, r.id, r.skin, { to: Under.Peel, tx: who?.id ?? -1, ty: this.peel - 1 }));
    if (who?.resident) this.say(who.id, Talk.Fed);
    if (this.peel <= FRUIT * GOES) return;
    this.peel = 0;
    this.bowlAt = 0;
    this.bowl = this.further();
  }

  private say(id: number, line: Talk): void {
    this.f.tell(this.ev(Crowd.Say, id, 0, { to: line }));
  }

  // ── Somebody is asleep under there ──

  private wake(id: number, skin: number, now: number, to: Spot | null = null): void {
    const list = PLACES.filter((d) => Math.hypot(d.x - this.x, d.y - this.y) > 14 && this.fits(d.x, d.y));
    this.dream = { at: now, to: to ?? list[Math.floor(hash(this.serial++, 17) * list.length)] ?? KOTATSU, stage: 0 };
    this.vx = this.vy = this.spin = 0;
    this.hauls.clear();
    this.f.tell(this.ev(Crowd.Act, id, skin, { to: Under.Spring }));
  }

  private dreaming(now: number): void {
    const d = this.dream!, sec = (now - d.at) / 1000;
    if (d.stage === 0 && sec > 2.1) {
      d.stage = 1;
      const who = this.riders.find((r) => r.resident);
      if (who) this.say(who.id, Talk.NotYet);
    } else if (d.stage === 1 && sec >= GAP_AT) {
      d.stage = 2;
      this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Under.Gap }));
    } else if (d.stage === 2 && sec >= LAND_AT) {
      d.stage = 3;
      const old = this.ev(Crowd.Act, 0, 0, { to: Under.Land, tx: d.to.x, ty: d.to.y });
      // Whoever is in it is still over here, as far as anybody knows
      this.f.tell(old);
      this.x = d.to.x;
      this.y = d.to.y;
      this.f.tell({ ...old, x: d.to.x, y: d.to.y });
      this.peel = this.bowlAt = 0;
      this.bowl = this.further();
    } else if (d.stage === 3 && sec >= LAND_AT + 2.5) {
      this.dream = null;
      this.peaceUntil = now + PEACE_MS;
      this.stirAt = now + STIR_MS;
    }
  }

  override tick(dt: number, now: number): void {
    const d = this.dream;
    // Their browsers have to come after it first, and until then nobody is lost
    if (d && d.stage === 3) {
      for (const r of [...this.riders]) if (!this.f.at(r.id)) this.out(r);
      this.dreaming(now);
      for (const r of this.riders) if (r.resident) this.f.carry(r.id, this.x, this.y);
      return this.pose(now);
    }
    super.tick(dt, now);
  }

  // ── Where it can go ──

  /** The whole of it on open ground, and not in front of a door, nor with somebody's head in the fog. */
  fits(x: number, y: number): boolean {
    if (y < FOG) return false;
    for (const dx of [-1, 0, 1]) for (const dy of [-0.7, 0, 0.7]) if (!this.f.open(Math.round(x + dx), Math.round(y + dy))) return false;
    return !this.keep.some((p) => Math.hypot(p.x - x, p.y - y) < 1.6);
  }

  /** The next bowl: anywhere round here but the last place, and just too far. */
  private further(): Spot {
    const from = (p: Spot) => Math.hypot(p.x - this.x, p.y - this.y);
    const all = [...PLACES].sort((p, q) => from(p) - from(q))[0]!.bowls, far = all.filter((p) => p !== this.bowl && from(p) > BOWL_REACH + 1.5);
    return far[Math.floor(hash(this.serial++, 5) * far.length)] ?? all.find((p) => p !== this.bowl) ?? all[0]!;
  }

  private wayHome(): Spot[] | null {
    const start = { x: Math.round(this.x), y: Math.round(this.y), from: null }, seen = new Map<string, Spot & { from: string | null }>([[`${start.x},${start.y}`, start]]);
    for (const [key, p] of seen) {
      if (p.x === KOTATSU.x && p.y === KOTATSU.y) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const q = { x: p.x + dx, y: p.y + dy, from: key }, k = `${q.x},${q.y}`;
        if (!seen.has(k) && Math.abs(q.x - start.x) + Math.abs(q.y - start.y) <= WALKABLE && this.fits(q.x, q.y)) seen.set(k, q);
      }
    }
    const out: Spot[] = [];
    let at = seen.get(`${KOTATSU.x},${KOTATSU.y}`);
    if (!at) return null;
    for (; at?.from; at = seen.get(at.from)) out.unshift(at);
    return out;
  }

  // ── All the time ──

  protected drive(dt: number, now: number): void {
    this.lookAt = now;
    this.dueAt = now + 60_000;
    if (!this.season()) return this.stop(0);
    const near = this.f.players().some((p) => Math.hypot(p.x - this.x, p.y - this.y) < GONE || Math.hypot(p.x - KOTATSU.x, p.y - KOTATSU.y) < SEEN);
    if (!near) return this.stop(0);
    this.residents(now);
    if (this.dream) return this.dreaming(now);
    if (now >= this.fillAt && this.riders.length < ROOM - 1) this.fill(now);
    this.haul(now);
    const real = this.riders.filter((r) => !r.resident);
    for (const r of real) {
      if (!this.since.has(r.id)) this.since.set(r.id, now);
      if (now - this.since.get(r.id)! > SIT_MS) this.spill(r);
    }
    if (real.length === 0) return this.homeward(dt, now);
    this.lonelyAt = 0;
    this.route = null;
    this.stirAt ||= now + STIR_MS;
    if (now >= this.stirAt && this.feet && this.peel === 0) return this.wake(0, 0, now);
    this.shuffle(dt, now, real);
    this.fetchBowl(now);
  }

  private shuffle(dt: number, now: number, real: Rider[]): void {
    this.opinions(now, real);
    const c = council(this.riders.map((r) => ({ slot: this.slots.get(r.id) ?? 0, want: r.want })), this.angle);
    this.move(dt, now, c, pace(c.ayes));
    const spin = c.ayes > 1 ? c.turn * 0.12 : c.turn * 0.55;
    this.spin += (spin - this.spin) * (1 - Math.exp(-dt * 4));
    this.angle += this.spin * dt;
  }

  /** Like a tortoise: a bit, and a bit. And faster where there is a bus. */
  private move(dt: number, now: number, to: Spot, top: number): void {
    const bus = onRoad(this.x, this.y);
    if (!bus) this.hurry = null;
    else if (!this.hurry && Math.hypot(this.vx, this.vy) > 0.05) {
      const v = Math.hypot(this.vx, this.vy);
      this.hurry = { x: this.vx / v, y: this.vy / v };
      const who = this.riders.find((r) => r.resident);
      if (who) this.say(who.id, Talk.Bus);
    }
    const go = this.hurry ?? to, step = this.hurry ? 2.4 : top * (0.35 + 1.1 * Math.max(0, Math.sin((now / 1000) * 7)));
    const k = 1 - Math.exp(-dt * 9);
    this.vx += (go.x * step - this.vx) * k;
    this.vy += (go.y * step - this.vy) * k;
    const free = this.fits(this.x, this.y) ? (x: number, y: number) => this.fits(x, y) : (x: number, y: number) => this.f.open(Math.round(x), Math.round(y));
    const nx = this.x + this.vx * dt, ny = this.y + this.vy * dt;
    if (free(nx, this.y)) this.x = nx;
    else this.vx = 0;
    if (free(this.x, ny)) this.y = ny;
    else this.vy = 0;
    // Not that way, then, but not here either
    if (this.hurry && Math.hypot(this.vx, this.vy) < 0.05) this.hurry = { x: -this.hurry.x, y: -this.hurry.y };
  }

  /** Everybody who lives here has one, and gives it up if somebody leans for long enough. */
  private opinions(now: number, real: Rider[]): void {
    const firm = real.find((r) => r.want !== 0), locals = this.riders.filter((r) => r.resident);
    if (!firm) this.heldAt = 0;
    else this.heldAt ||= now;
    if (firm && now - this.heldAt > 900) {
      const all = council(real.map((r) => ({ slot: 0, want: r.want })), 0), way = headingOf(all.x, all.y);
      if (way) for (const [i, r] of locals.entries()) {
        if (r.want === way || now - this.heldAt < 900 + i * 900) continue;
        r.want = way;
        if (i === 0) this.say(r.id, Talk.Agree);
      }
      this.thinkAt = now + 2500;
      return;
    }
    if (now < this.thinkAt || locals.length === 0) return;
    const n = Math.floor(now / 100), r = locals[Math.floor(hash(n, 3) * locals.length)]!, bowl = this.peel === 0 && hash(n, 4) < 0.6;
    this.thinkAt = now + 3500 + hash(n, 6) * 2500;
    for (const q of locals) q.want = 0;
    if (this.peel > 0) return;
    r.want = bowl ? headingOf(this.bowl.x - this.x, this.bowl.y - this.y) : 1 + Math.floor(hash(n, 7) * 8);
    this.say(r.id, bowl ? Talk.Bowl : Talk.Else);
  }

  private fetchBowl(now: number): void {
    if (this.peel > 0) return;
    this.bowlAt ||= now + (this.bowl === BOWL ? 0 : 1200);
    if (now < this.bowlAt || Math.hypot(this.bowl.x - this.x, this.bowl.y - this.y) > BOWL_REACH) return;
    this.peel = 1;
    this.stirAt = Math.max(this.stirAt, now + NEXT_BOWL_MS);
    this.f.tell(this.ev(Crowd.Act, 0, 0, { to: Under.Bowl }));
  }

  /** Out with one, and in with the other. */
  private haul(now: number): void {
    for (const [id, h] of this.hauls) {
      const b = this.f.at(id), r = this.riders.find((q) => q.id === h.who);
      if (!b || !r || this.f.rides(id) || Math.hypot(b.x - this.x, b.y - this.y) > REACH + 0.6) {
        this.hauls.delete(id);
        continue;
      }
      if (now - h.at < HAUL_SEC * 1000) continue;
      this.hauls.delete(id);
      const slot = this.slots.get(r.id)!;
      this.chill(r, now);
      this.nextIn = slot;
      this.sit(b, false);
    }
  }

  private residents(now: number): void {
    for (const [id, at] of this.chilly) {
      if (now < at) continue;
      const b = this.f.at(id), there = b && Math.hypot(b.x - this.x, b.y - this.y) < 9;
      this.chilly.delete(id);
      if (there && !this.dream && this.riders.length < ROOM && this.f.lift(id, true)) this.sit(b, true);
      else this.back(id);
    }
    // Somebody has come to see them where they usually are
    for (const [id, p] of this.posts) {
      const r = this.riders.find((q) => q.id === id);
      if (!r || this.dream || !this.f.players().some((q) => Math.hypot(q.x - p.x, q.y - p.y) < UNSEEN && !this.riders.some((w) => w.id === q.id))) continue;
      this.say(id, Talk.Called);
      this.out(r);
      this.back(id);
    }
  }

  /** It knows the way. */
  private homeward(dt: number, now: number): void {
    this.lonelyAt ||= now;
    this.stirAt = 0;
    for (const r of this.riders) r.want = 0;
    const off = Math.hypot(KOTATSU.x - this.x, KOTATSU.y - this.y);
    if (this.peel > 0 && now - this.lonelyAt > LONELY_MS) {
      this.peel = 0;
      this.bowl = BOWL;
    }
    if (off < 0.12 || now - this.lonelyAt < LONELY_MS) {
      this.vx = this.vy = 0;
      if (off < 0.12) this.angle *= Math.exp(-dt);
      return;
    }
    if (!this.route) {
      this.route = this.wayHome();
      if (!this.route) return this.wake(0, 0, now, KOTATSU);
      this.bowl = BOWL;
      const who = this.riders.find((r) => r.resident);
      if (who) this.say(who.id, Talk.Home);
    }
    const next = this.route[0] ?? KOTATSU, dx = next.x - this.x, dy = next.y - this.y, d = Math.hypot(dx, dy), step = Math.min(d, 1.5 * dt);
    if (d < 0.08 && this.route.length > 0) this.route.shift();
    if (d < 0.001) return;
    this.vx = (dx / d) * 1.5;
    this.vy = (dy / d) * 1.5;
    this.x += (dx / d) * step;
    this.y += (dy / d) * step;
  }
}
