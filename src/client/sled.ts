/**
 * Cirno's sled (`shared/sled.ts`): the row of people on it, the jizo at the end of the row, and the ice it runs on, which
 * is made while it runs. Who sits where is told; everything that moves is worked out from the clock.
 */
import { SLED_ID } from "../shared/carrier";
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { backAt, EMPTY, Guard, lastOf, NOSE, REACH, REST_SEC, type Row, SINGER, Sled, SLIDE_SEC, snowSize, STALL, type Unit, unpack } from "../shared/sled";
import { gone, HEAP, HEAP_SEC, HOME, HOMES, onRoad, PITCH, rideSec, seatAt, SEATS, SIGN, SLED, slump, SNOW, type Top, Way } from "../shared/sled_way";
import { DISGUISE_BASE, lookSprite, type ToyEvent } from "../shared/toys";
import type { Head } from "./convoy";
import { cutout } from "./crowd";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import type { Carriage } from "./riding";
import { playSfx } from "./sfx";
import * as art from "./sled_art";
import { AFTER, ALONG, COUNT, CREW, EEP, FRIED, FRYING, GUARDING, linesOf, PLACED, Pose, poseOf, SQUASHED, SQUEEZED, TWICE } from "./sled_lines";
import { cork, creak, freeze, Hiss, knock, shriek, thud } from "./sled_sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const CIRNO = "characters/cirno.png";
/** The top of a seat, in pixels above the ice. */
const UP = 11;
/** From one hip to the next. */
const PASS_MS = 75;
/** From the ninth sitting down until something gives. */
const TIGHT_MS = 1250;
const FLY_MS = 780;
const BOARD_MS = 900;
/** He has turned his back. */
const SULK = { x: NOSE.x + 1.75, y: -4.95 } as const;
const TOSS_MS = 640;
/** Everybody on top of everybody, before they look where they are. */
const PILE_MS = 1700;
const HOP_MS = 480;
const FALL_MS = 620;
const RIBBON = 0.5;
/** Nobody's number: 0 is us, and snow is far below. */
const NONE = -2;
/** Hers, when she has something to say. */
const CREW_ID = -1;

interface Rider extends Unit {
  /** Distances along it, in tiles, and when the move from one to the other begins. */
  from: number;
  to: number;
  at: number;
  since: number;
  /** Pressed flat for a moment. */
  squeeze: number;
}

interface Tumble {
  skin: number;
  i: number;
  at: number;
  from: { x: number; y: number; z: number };
  pile: { x: number; y: number; z: number };
  perch: { x: number; y: number; z: number } | null;
  ground: { x: number; y: number };
  under: boolean;
  down: number;
}

interface Trip {
  way: Way;
  to: number;
  at: number;
  far: number;
  sec: number;
  sign: number;
  last: number;
  bumps: Array<{ s: number; half: number; px: number }>;
  landed: boolean;
  met: number;
}

const ease = (u: number): number => (u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) ** 3);
/** A little too far, and back. */
const jolt = (u: number): number => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.6 * (u - 1) ** 3 + 1.6 * (u - 1) ** 2);
const pick = <T>(list: readonly T[], n = Math.random()): T => list[Math.floor(n * list.length)]!;

export class SledView implements Outing, Carriage {
  readonly solids: Solid[] = [];
  private row: Row = EMPTY;
  private readonly riders = new Map<number, Rider>();
  private readonly heap = new Map<number, Tumble>();
  private trip: Trip | null = null;
  /** The jizo: since when he has been getting it in the ribs, and since when he has been back. */
  private tight = 0;
  private popped = 0;
  private back = -Infinity;
  private cues: Array<{ at: number; run: () => void }> = [];
  private readonly said = new Map<number, { text: string; from: number; until: number }>();
  private readonly hiss = new Hiss();
  private crew = { x: NOSE.x + 1.2, y: -3.6, dir: Dir.Left as Dir };
  private heldAt = 0;
  private pressAt = 0;
  private was = { x: 0, y: 0, at: 0, vx: 0 };
  private rammedAt = 0;
  private chatAt = 0;
  private frameAt = 0;
  private sprayAt = 0;
  private iceAt = 0;
  private readonly bumped = new Map<number, number>();
  private hinted = false;

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    return this.riders.size > 0 ? { name: "sled", text: `${this.riders.size} on a bench for ${SEATS}` } : null;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    switch (ev.a) {
      case Sled.State:
        return this.state(unpack(ev.list ?? []), now);
      case Sled.Go:
        return this.go(ev, now);
      case Sled.Land:
        return this.land(ev, now, false);
      case Sled.Scream:
        return this.scream(ev, now);
      case Sled.Down: {
        const t = this.heap.get(ev.id === host.myId() ? 0 : ev.id);
        if (t) t.down = now;
        return;
      }
      case Sled.Guests:
        return this.guests(ev.list ?? []);
      case Sled.Call:
        return host.toast(`${(ev.to && host.nameOf(ev.to)) || "Somebody"} is in the middle of something. Or it has just got crowded.`, 3000);
    }
  }

  private mine(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private near(x: number, y: number, far = 16): number {
    const { me, room } = this.l.host;
    return room() === "outside" ? Math.max(0, 1 - Math.hypot(me.x - x, me.y - y) / far) : 0;
  }

  private later(now: number, ms: number, run: () => void): void {
    this.cues.push({ at: now + ms, run });
  }

  private say(id: number, text: string, now: number, ms = 2600): void {
    // One or two at a time, or nobody is heard
    const busy = [...this.said.values()].filter((s) => s.until > now).length;
    if (busy < 2 || this.said.has(id)) this.said.set(id, { text, from: now, until: now + ms });
  }

  private who(skin: number): string {
    return this.l.host.skins[skin]?.id ?? "";
  }

  private lines(skin: number): ReturnType<typeof linesOf> {
    return linesOf(this.who(skin), skin >= DISGUISE_BASE);
  }

  /** How far along it somebody ends up, the others being who they are. */
  private spot(u: Unit, row: Row): number {
    if (u.place >= SEATS) {
      const sharing = row.guard === Guard.Sits && u.place === SEATS && u.id !== this.bird(row) && row.units.length > 1;
      return seatAt(u.place) - (sharing ? 0.16 : 0);
    }
    const loose = row.next <= SEATS ? Math.min(1.5, SEATS / Math.max(1, row.next)) : 1;
    return (u.place + u.size / 2) * loose * PITCH;
  }

  private bird(row: Row): number {
    return row.guard === Guard.Sits ? (row.units.find((u) => u.flags & SINGER && u.place === SEATS)?.id ?? NONE) : NONE;
  }

  private state(row: Row, now: number): void {
    const old = this.row, loud = this.near(NOSE.x - 2, SLED.y), mine = this.mine.bind(this);
    this.row = row;
    if (this.trip?.landed) this.home();
    const units = row.units.map((u) => ({ ...u, id: mine(u.id) })), here = new Set(units.map((u) => u.id));
    for (const id of [...this.riders.keys()]) if (!here.has(id)) this.gone(id);
    const fresh = units.filter((u) => !this.riders.has(u.id));
    const newest = fresh.at(-1);
    let n = 0;
    for (const u of [...units].sort((a, b) => b.place - a.place)) {
      const to = this.spot({ ...u, id: u.id === 0 ? this.l.host.myId() : u.id }, row), r = this.riders.get(u.id);
      if (!r) {
        this.riders.set(u.id, { ...u, from: to, to, at: now, since: now, squeeze: 0 });
        if (u.id > 0) this.l.riding()?.hold(u.id, SLED_ID, now);
        continue;
      }
      const seat = this.along(r, now), delay = newest && u.place < newest.place ? 210 + n++ * PASS_MS : 0;
      Object.assign(r, u, { from: seat, to, at: now + delay });
      if (!delay) continue;
      r.squeeze = now + delay;
      const k = n;
      this.later(now, delay, () => knock(k, loud));
    }
    if (newest) this.sat(newest, row, n, now, loud);
    if (fresh.some((u) => u.id === 0)) this.aboard(now);
    this.idol(old, row, now, loud);
    this.singer(old, row, now);
  }

  /** The last of them has just sat down. */
  private sat(u: Unit, row: Row, moved: number, now: number, loud: number): void {
    playSfx(u.id < 0 ? "land" : "step", loud);
    if (u.id === this.bird(row)) return;
    const seats = u.place + u.size;
    if (seats <= COUNT.length) this.later(now, 260, () => this.say(CREW_ID, COUNT[seats - 1]!, performance.now(), 1300));
    if (u.id >= 0 && u.id !== 0) this.later(now, 420, () => this.say(u.id, this.lines(u.skin).sit, performance.now(), 3000));
    const squeezed = row.units.filter((o) => o.id > 0 && this.mine(o.id) !== u.id && o.place < SEATS);
    if (moved > 1 && squeezed.length && Math.random() < 0.6) this.later(now, 900 + moved * PASS_MS, () => this.say(this.mine(pick(squeezed).id), pick(SQUEEZED), performance.now(), 1900));
  }

  private aboard(now: number): void {
    const { host } = this.l;
    host.settle();
    this.l.riding()?.takeHold(SLED_ID, now);
    this.heldAt = now;
    if (this.hinted) return;
    this.hinted = true;
    host.toast("It leaves when you say so, or some seconds after the last one has sat down. The jizo knows the way home.", 5600);
  }

  private idol(old: Row, row: Row, now: number, loud: number): void {
    if (old.jizo && !row.jizo) {
      // Somebody who comes from the front, and fast, does not squeeze
      const slow = !row.units.some((u) => u.place === lastOf(row.chapter) && u.place > row.next);
      this.tight = now + (slow ? 260 : 0);
      this.popped = this.tight + (slow ? TIGHT_MS : 160);
      this.later(now, 300, () => creak(loud));
      this.later(this.popped, 0, () => {
        const at = performance.now(), n = this.point(lastOf(row.chapter), at);
        cork(loud);
        if (loud > 0.4) this.l.host.shake(4, 200);
        this.puff(n.x, n.y, 9, at);
        for (const r of this.riders.values()) r.squeeze = at;
      });
      this.later(this.popped, FLY_MS, () => thud(loud));
      this.later(this.popped, BOARD_MS, () => {
        const u = this.sign();
        knock(9, loud);
        if (u && u.id >= 0) this.say(u.id, this.lines(this.skin(u)).home, performance.now(), 3000);
        else if (u) this.say(CREW_ID, "That one is from the heap.", performance.now(), 2400);
      });
    } else if (!old.jizo && row.jizo) {
      this.back = now;
      this.tight = this.popped = 0;
      this.later(now, 480, () => thud(loud * 0.6));
    }
  }

  private singer(old: Row, row: Row, now: number): void {
    const id = this.bird(row) || this.bird(old);
    if (old.guard === Guard.Sits && row.guard === Guard.Away) {
      playSfx("boing", this.near(NOSE.x, NOSE.y));
      const e = this.l.host.entities().get(id);
      if (e) {
        e.chatText = pick(FRYING);
        e.chatUntil = now + 2600;
      }
    } else if (old.guard === Guard.Away && row.units.some((u) => u.flags & SINGER && u.id > 0)) {
      const u = row.units.find((o) => o.flags & SINGER)!;
      this.said.set(u.id, { text: pick(FRIED), from: now, until: now + 2800 });
    } else if (old.guard === Guard.Sits && row.guard === Guard.None && row.chapter === 2) {
      const e = this.l.host.entities().get(id);
      if (e) {
        e.chatText = pick(TWICE);
        e.chatUntil = now + 3400;
      }
    } else if (row.guard === Guard.Sits && row.units.some((u) => u.id !== id && u.place <= SEATS && u.place + u.size > SEATS) && !old.units.some((u) => u.id !== id && u.place + u.size > SEATS)) {
      this.later(now, 700, () => this.say(id, pick(SQUASHED), performance.now(), 2400));
    }
  }

  private gone(id: number): void {
    this.riders.delete(id);
    if (id > 0) return this.l.riding()?.release(id);
    if (id === 0 && this.l.riding()?.towed) this.l.riding()?.letGo();
  }

  private skin(u: Unit): number {
    return u.id === 0 ? this.l.host.mySkin() : u.skin;
  }

  /** Whoever is sitting where the jizo was. */
  private sign(): Rider | null {
    if (this.row.jizo) return null;
    const last = lastOf(this.row.chapter);
    return [...this.riders.values()].find((r) => r.place <= last && r.place + r.size > last) ?? null;
  }

  private go(ev: ToyEvent, now: number): void {
    const list = ev.list ?? [];
    if (list.length < 4) return;
    const way = new Way(list), last = lastOf(this.row.chapter), far = way.long - seatAt(last) - 0.4, to = ev.to ?? HOME;
    this.trip = { way, to, at: ev.at ?? this.l.host.clockSec(now), far, sec: to === HEAP ? HEAP_SEC : rideSec(far), sign: this.mine(ev.id), last, bumps: to === HEAP ? [] : this.bumps(way), landed: false, met: 0 };
    this.row = { ...this.row, leaves: 0 };
    const loud = this.near(NOSE.x, NOSE.y);
    playSfx(to === HEAP ? "step" : "classbell", loud * 0.7);
    this.later(now, 300, () => playSfx("bike", loud));
    if (to !== HEAP) this.say(CREW_ID, pick(CREW), now + 500, 2400);
    this.chatAt = now + 1700;
  }

  /** Where the shore is, and where the road is: over that in one. */
  private bumps(way: Way): Trip["bumps"] {
    const { grid } = this.l.host, out: Trip["bumps"] = [];
    let since = -1, wet = true;
    for (let s = seatAt(SEATS); s < way.long; s += 0.2) {
      const p = way.at(s), road = onRoad(p.x, p.y), water = grid.isWater(Math.round(p.x), Math.round(p.y));
      if (road && since < 0) since = s;
      if (!road && since >= 0) {
        out.push({ s: (since + s) / 2, half: (s - since) / 2 + 0.9, px: 26 });
        since = -1;
      } else if (!road && water !== wet && s - (out.at(-1)?.s ?? 0) > 2.6) out.push({ s, half: 1, px: 9 });
      wet = water;
    }
    return out;
  }

  private land(ev: ToyEvent, now: number, frightened: boolean): void {
    const { host } = this.l, list = ev.list ?? [], t = this.trip, home = HOMES[ev.to ?? HOME] ?? HOMES[HOME]!, was = this.row;
    const top = frightened ? null : (home.top ?? null), deep = host.deep();
    const end = this.point(t?.last ?? SEATS, now);
    const mid = top ? { x: top.x, y: top.y - (deep ? 0.75 : 0.2) } : frightened ? null : { x: end.x + Math.cos(end.turn) * 1.5, y: end.y + Math.sin(end.turn) * 1.5 };
    const loud = this.near(mid?.x ?? NOSE.x, mid?.y ?? NOSE.y, 20), n = list.length / 3;
    // She has been told to sit there, and there she sits
    const stays = was.units.find((u) => u.flags & SINGER && u.place === SEATS);
    let me = false;
    for (let i = 0; i < n; i++) {
      const id = this.mine(list[i * 3]!), ground = { x: list[i * 3 + 1]!, y: list[i * 3 + 2]! }, r = this.riders.get(id);
      const from = r ? this.at(r, now) : { ...end, z: 0 };
      const skin = id === 0 ? host.mySkin() : (r?.skin ?? host.entities().get(id)?.skinIdx ?? 0);
      const pile = mid ? { x: mid.x + ((i % 3) - 1) * 0.4, y: mid.y - 0.02 * i, z: (top?.up ?? 0) + Math.floor(i / 3) * 12 } : { ...ground, z: 0 };
      this.heap.set(id, { skin, i, at: now + i * 45, from, pile, perch: top && top.kind !== "under" ? this.perch(top, mid!, i, n) : null, ground, under: top?.kind === "under", down: 0 });
      if (id === 0) me = true;
      this.later(now, TOSS_MS + i * 70, () => (top?.kind === "under" ? playSfx("splash", loud) : thud(loud * 0.7)));
    }
    for (const r of [...this.riders.values()]) {
      if (r.id === stays?.id) continue;
      if (r.id < 0) this.burst(this.at(r, now), now);
      this.riders.delete(r.id);
      if (r.id > 0) this.l.riding()?.release(r.id);
    }
    if (t) t.landed = true;
    this.row = { ...was, next: 0, leaves: 0, guard: stays ? Guard.Sits : Guard.None, units: stays ? [stays] : [] };
    if (loud > 0.3) host.shake(5, 260);
    if (me) {
      const mineAt = this.heap.get(0)!.ground;
      this.l.riding()?.thrown();
      host.elsewhere(mineAt.x, mineAt.y);
    }
    if (frightened || !t) return;
    this.arrived(t, home, was.chapter, me, now);
  }

  private arrived(t: Trip, home: (typeof HOMES)[number], chapter: number, me: boolean, now: number): void {
    const { host } = this.l, sign = this.heap.get(t.sign);
    if (sign && t.to > HEAP) this.later(now, PILE_MS + 500, () => this.say(t.sign, this.lines(sign.skin).there, performance.now(), 4200));
    const other = [...this.heap].find(([id]) => id > 0 && id !== t.sign);
    if (other) this.later(now, TOSS_MS + 400, () => this.say(other[0], pick(PLACED), performance.now(), 1800));
    if (!me) return;
    if (t.to === HOME) return host.toast("Home, says the board, and home it is: exactly where you started.", 4200);
    if (t.to === HEAP) return host.toast("Home, says the board. That one was made from the heap by the sign, so there you all are.", 5200);
    this.later(now, 700, () => host.toast(`Home, says the board. That would be ${home.name}.`, 6200));
    host.note(chapter === 2 ? "safe" : "sled");
    if (chapter === 2) this.l.celebrate();
  }

  /** Along the ridge, or as many as there is ice for. */
  private perch(top: Top, mid: { x: number; y: number }, i: number, n: number): Tumble["perch"] {
    if (top.kind === "floe") return { x: mid.x + ((i % 5) - 2) * 0.3, y: mid.y + (i >= 5 ? 0.22 : -0.04) - 0.01 * i, z: top.up };
    return { x: mid.x + (n > 1 ? (i / (n - 1) - 0.5) * 2 : 0) * top.half, y: mid.y - 0.01 * (i % 2), z: top.up + (hash(i, 3) - 0.5) * 5 };
  }

  private scream(ev: ToyEvent, now: number): void {
    const loud = this.near(NOSE.x, NOSE.y, 24), at = this.point(SEATS, now);
    shriek(loud);
    if (loud > 0) this.l.host.shake(8, 900);
    this.said.set(this.bird(this.row), { text: "KYAAAAAAAAH!!", from: now, until: now + 1700 });
    this.later(now, 2300, () => this.say(this.bird(this.row), "That was NOT the same seat!", performance.now(), 3000));
    this.later(now, 4600, () => this.say(CREW_ID, "Ha! See? SAFE!", performance.now(), 2400));
    this.land(ev, now, true);
    const f = art.feather();
    this.l.addFx(1900, now, (u, _s, put) => {
      for (let i = 0; i < 9; i++) put(f, at.x + (hash(i, 1) - 0.5) * (0.6 + u * 2.6), at.y - 0.1, 24 + Math.sin(u * 3) * 34 * hash(i, 2) - u * u * 30 + 6, 5, 9, Math.sin(u * 9 + i) * 1.2, 1 - u * u * 0.5);
    });
    if (this.heap.has(0)) this.l.host.toast("She screamed. Everybody got off, very quickly. It does not go anywhere like this.", 5200);
  }

  private guests(list: readonly number[]): void {
    const { host } = this.l, all: Array<{ id: number; name: string }> = [];
    for (let i = 0; i < list.length; i += 2) all.push({ id: list[i]!, name: host.nameOf(list[i]!) ?? host.skins[list[i + 1]!]?.name ?? "Somebody" });
    if (all.length === 0) return host.toast("You ring. Nobody is in.", 2600);
    all.sort((a, b) => a.name.localeCompare(b.name));
    const page = (from: number): void => {
      const some = all.slice(from, from + 5);
      host.dialogue("The bell on the sign", from ? "Or…" : "Whoever you ring for comes running, sits down next to the last one, and is not told anything.", [
        ...some.map((g) => ({ prompt: g.name, answer: "", onSelect: () => this.ask(Sled.Call, g.id) })),
        ...(all.length > 5 ? [{ prompt: "Somebody else", answer: "", onSelect: () => page(from + 5 < all.length ? from + 5 : 0) }] : []),
      ]);
    };
    page(0);
  }

  talk(): void {
    this.l.host.toast(this.row.chapter === 2
      ? "Cirno: “I have had an IDEA. She sits in front of him, always the same one, always the same seat. If she isn't there when it goes, she SCREAMS. So now it is SAFE. I tested it by thinking.”"
      : "Cirno: “It has eight seats! I counted them myself. Nine! It brings everybody home, because HE knows the way. I gave him a sign, so that he does not forget. It is by my lake, in the south.”", 9000);
  }

  forget(): void {
    for (const id of [...this.riders.keys()]) this.gone(id);
    this.heap.clear();
    this.home();
    this.row = EMPTY;
    this.tight = this.popped = 0;
    this.cues = [];
  }

  /** It lies there again. */
  private home(): void {
    this.trip = null;
    this.hiss.stop();
  }

  // ── Where everything is ──

  private clock(now: number): number {
    return this.l.host.clockSec(now);
  }

  private moved(t: Trip, now: number): number {
    const sec = this.clock(now) - t.at;
    if (t.landed || sec >= t.sec) return t.to === HEAP ? slump(HEAP_SEC) : t.far;
    return t.to === HEAP ? slump(sec) : gone(sec, t.far);
  }

  /** `along` tiles from its hindmost end. */
  private lie(along: number, now: number): { x: number; y: number; z: number; turn: number } {
    const t = this.trip, rest = { x: SLED.x + along, y: SLED.y, z: 0, turn: 0 };
    if (!t) return rest;
    const sec = this.clock(now) - t.at, slide = t.to === HOME || t.to === HEAP;
    let s = along + this.moved(t, now);
    if (t.landed && !slide) s -= t.far * Math.max(0, Math.min(1, backAt(sec, t.sec)));
    const p = t.way.at(s);
    let z = 0;
    for (const b of t.bumps) {
      const u = (s - b.s) / b.half;
      if (Math.abs(u) < 1) z = Math.max(z, b.px * (1 - u * u));
    }
    if (!t.landed || !slide) return { ...p, z };
    const u = ease((sec - t.sec - REST_SEC) / SLIDE_SEC);
    return { x: p.x + (rest.x - p.x) * u, y: p.y + (rest.y - p.y) * u, z: 0, turn: p.turn * (1 - u) };
  }

  private point(place: number, now: number): ReturnType<SledView["lie"]> {
    return this.lie(seatAt(place), now);
  }

  private along(r: Rider, now: number): number {
    return r.from + (r.to - r.from) * jolt((now - r.at) / 230);
  }

  private at(r: Rider, now: number): { x: number; y: number; z: number; turn: number; rot: number } {
    const s = this.along(r, now), p = this.lie(s, now);
    if (!this.trip || this.trip.landed) return { ...p, z: p.z + UP, rot: 0 };
    // Later than the seat, and higher
    const lift = this.lie(s - 0.35, now).z, before = this.lie(s - 0.7, now).turn, after = this.lie(s + 0.7, now).turn;
    const bend = Math.atan2(Math.sin(after - before), Math.cos(after - before));
    return { ...p, z: UP + Math.max(p.z, lift * 1.55) + Math.abs(Math.sin(now * 0.021 + r.place * 1.3)) * 1.6, rot: Math.max(-0.42, Math.min(0.42, bend * 0.75)) + Math.sin(now * 0.017 + r.place) * 0.03 };
  }

  private fallen(t: Tumble, now: number): { x: number; y: number; z: number; rot: number; up: boolean; wet: boolean } | null {
    const arc = (a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }, u: number, px: number) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, z: a.z + (b.z - a.z) * u + 4 * px * u * (1 - u) });
    const side = t.i % 2 ? 1 : -1, lying = side * (1.35 + hash(t.i, 4) * 0.3), since = now - t.at, stand = t.perch && since > PILE_MS;
    const rest = stand ? arc(t.pile, t.perch!, ease((since - PILE_MS) / HOP_MS), 16) : t.pile;
    if (t.down) {
      const u = (now - t.down) / (t.perch || t.under ? FALL_MS : HOP_MS);
      if (u >= 1) return null;
      return { ...arc(rest, { ...t.ground, z: 0 }, Math.max(0, u), t.perch ? 22 : t.under ? 46 : 14), rot: stand ? u * side * Math.PI * 2 : lying * (1 - Math.max(0, u)), up: true, wet: false };
    }
    if (since < TOSS_MS) {
      const u = Math.max(0, since / TOSS_MS);
      return { ...arc(t.from, t.pile, u, 40 + (t.i % 3) * 12), rot: (lying + side * Math.PI * 2) * u, up: false, wet: false };
    }
    return { ...rest, rot: stand ? 0 : lying, up: Boolean(stand), wet: t.under };
  }

  // ── For Carriage ──

  head(): Head | null {
    const p = this.lie(seatAt(4), performance.now());
    return { x: p.x, y: p.y, dir: this.facing(p.turn), ride: Ride.Boat };
  }

  seat(id: number): { x: number; y: number; up: number } {
    const r = this.riders.get(id);
    if (!r) return { x: SLED.x, y: -5, up: 0 };
    const p = this.at(r, performance.now());
    // While it lies there our feet are on the shore
    return { x: p.x, y: this.trip ? p.y : Math.min(p.y, -4.55), up: 0 };
  }

  private facing(turn: number): Dir {
    const c = Math.cos(turn), s = Math.sin(turn);
    return Math.abs(c) > 0.55 ? (c > 0 ? Dir.Right : Dir.Left) : s > 0 ? Dir.Up : Dir.Down;
  }

  // ── Us ──

  inside(id: number): boolean {
    return id >= 0 && (this.riders.has(id) || this.heap.has(id));
  }

  hides(id: number): boolean {
    if (!this.crewed) return false;
    const e = this.l.host.entities().get(id);
    return Boolean(e?.isNpc) && lookSprite(this.l.host.skins, e!.skinIdx) === CIRNO;
  }

  holds(): boolean {
    return this.heap.has(0);
  }

  afloat(): boolean {
    return this.heap.has(0);
  }

  occupied(): boolean {
    return this.inside(0);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const r = this.riders.get(id);
    if (r) return this.at(r, now);
    const t = this.heap.get(id);
    return t ? this.fallen(t, now) : null;
  }

  /** Their name, over their hat. */
  tall(id: number): number {
    const t = this.heap.get(id);
    if (t) return Math.max(0, this.fallen(t, performance.now())?.z ?? 0);
    const r = this.riders.get(id);
    return r ? Math.max(0, this.at(r, performance.now()).z - UP) : 0;
  }

  gaze(now: number): { x: number; y: number } | null {
    const t = this.heap.get(0), p = t && this.fallen(t, now);
    return p ? { x: p.x, y: p.y + (this.l.host.deep() ? 0 : p.z / 40) } : null;
  }

  private ask(a: Sled, to?: number): void {
    const { me, send } = this.l.host;
    send({ k: "sled", x: me.x, y: me.y, a, to });
  }

  /** What there is to do where we stand, if anything. */
  private offer(): { text: string; a: Sled } | null {
    const { host } = this.l, { me } = host, off = Math.hypot(Math.max(SLED.x - me.x, 0, me.x - NOSE.x), me.y - SLED.y);
    if (this.trip || !host.free() || !host.onFoot() || off > REACH || me.y < -5.7) return null;
    if (this.row.chapter === 2 && this.row.guard === Guard.Sits && this.row.jizo && me.x > NOSE.x - 0.3) return { text: "Order a lamprey", a: Sled.Order };
    const full = !this.row.jizo || this.row.next > lastOf(this.row.chapter);
    if (!full && me.x < SNOW.x + 0.85) return { text: "Add a snowman", a: Sled.Snow };
    if (!full && me.x < SIGN.x + 1.25) return { text: "Ring for somebody", a: Sled.Guests };
    return full ? null : { text: "Sit down", a: Sled.Sit };
  }

  label(): string | null {
    const t = this.heap.get(0);
    if (t) return t.perch && !t.down && performance.now() - t.at > PILE_MS + HOP_MS ? "Climb down" : null;
    if (this.riders.has(0)) return !this.trip && this.row.leaves !== 0 && !(this.tight && performance.now() < this.popped + BOARD_MS) ? "Off we go" : null;
    return this.offer()?.text ?? null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < 350) return true;
    this.pressAt = now;
    if (this.heap.has(0)) this.ask(Sled.Down);
    else if (this.riders.has(0)) this.ask(Sled.Leave);
    else this.ask(this.offer()!.a);
    return true;
  }

  drop(): boolean {
    if (this.heap.has(0)) {
      this.ask(Sled.Down);
      return true;
    }
    if (!this.riders.has(0)) return false;
    this.ask(Sled.Off);
    this.gone(0);
    return true;
  }

  slip(now: number): string | null {
    const r = this.riders.get(0);
    if (!r || this.trip) return null;
    const left = Math.ceil(this.row.leaves - this.clock(now));
    const when = this.row.leaves < 0 ? (this.row.guard === Guard.Away ? "One is still frying" : "One is still coming") : this.row.leaves > 0 ? `Off in ${Math.max(0, left)}` : "";
    return `Seat ${r.place + 1} of ${SEATS}${when ? `. ${when}` : ""}`;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    this.l.riding()?.carriage(SLED_ID, this.riders.size > 0 ? this : null);
    if (this.cues.length) {
      const due = this.cues.filter((c) => c.at <= now);
      this.cues = this.cues.filter((c) => c.at > now);
      for (const c of due) c.run();
    }
    for (const [id, t] of this.heap) if (!this.fallen(t, now)) this.settled(id, t, now);
    // Whatever they were talking about with somebody else can wait
    for (const id of [...this.riders.keys(), ...this.heap.keys()]) {
      const e = id > 0 ? this.l.host.entities().get(id) : null;
      if (e?.isNpc) e.chatUntil = 0;
    }
    if (this.riders.has(0)) {
      if (this.l.riding()?.towed) this.heldAt = now;
      else if (now - this.heldAt > 1200) {
        this.heldAt = now;
        this.ask(Sled.Off);
      }
    }
    if (outdoors) this.ramming(now);
    this.flit(dt, now);
    const t = this.trip;
    if (t) this.running(t, now, outdoors);
    else this.chat(now);
    if (t?.landed && this.clock(now) - t.at > t.sec * 2 + REST_SEC + 6) this.home();
  }

  private settled(id: number, t: Tumble, now: number): void {
    this.heap.delete(id);
    const loud = this.near(t.ground.x, t.ground.y, 14);
    playSfx("land", loud);
    if (id === 0 && t.under) this.l.host.toast("Wet, but only on the outside.", 2600);
    if (t.under) this.burst({ ...t.ground, z: 4 }, now);
  }

  /** On something fast, and into the front of it. */
  private ramming(now: number): void {
    const { host } = this.l, { me } = host, dt = (now - this.was.at) / 1000;
    if (dt < 0.09) return;
    const vx = dt < 0.5 ? (me.x - this.was.x) / dt : 0;
    this.was = { x: me.x, y: me.y, at: now, vx };
    if (this.row.chapter !== 2 || !this.row.jizo || this.trip || this.riders.has(0) || now - this.rammedAt < 1200) return;
    if (vx > -4.5 || vx < -30 || host.onFoot() || host.carried() || me.x < NOSE.x || me.x > NOSE.x + 2.3 || Math.abs(me.y - SLED.y) > 1.5) return;
    this.rammedAt = now;
    playSfx("headbutt");
    this.ask(Sled.Ram);
  }

  private running(t: Trip, now: number, outdoors: boolean): void {
    const sec = this.clock(now) - t.at, moving = t.landed ? sec > t.sec + REST_SEC && t.to > HEAP && backAt(sec, t.sec) < 1 : sec > 0.5 && sec < t.sec;
    const n = this.lie(seatAt(t.last) + 0.5, now), loud = outdoors ? this.near(n.x, n.y, 18) : 0;
    this.hiss.set(moving ? loud : 0, t.landed ? 0.6 : Math.min(1, sec / 1.6));
    if (!moving || loud <= 0) return;
    if (now > this.iceAt) {
      this.iceAt = now + 90 + Math.random() * 120;
      freeze(loud);
    }
    if (now > this.sprayAt) {
      this.sprayAt = now + 55;
      const back = this.lie(t.landed ? seatAt(t.last) : 0.2, now), a = Math.random();
      if (back.z < 3) this.spray(back, a, now);
    }
    if (t.landed) return;
    if (now > this.chatAt) {
      this.chatAt = now + 1500;
      const who = [...this.riders.values()].filter((r) => r.id > 0);
      if (who.length) this.say(pick(who).id, pick(ALONG), now, 1300);
    }
    this.jostle(n, now);
  }

  /** Whoever stands in the way is in the air for a moment, and then is not in the way. */
  private jostle(n: { x: number; y: number }, now: number): void {
    const { host } = this.l;
    const hit = (id: number, x: number, y: number): boolean => {
      if (this.inside(id) || Math.hypot(x - n.x, y - n.y) > 1.25 || now - (this.bumped.get(id) ?? -Infinity) < 2500) return false;
      this.bumped.set(id, now);
      this.l.float(id, 620, 34);
      playSfx("boing", this.near(x, y));
      return true;
    };
    for (const e of host.entities().values()) if (!e.sitting && e.vehicle === 0 && hit(e.id, e.x, e.y) && e.isNpc && now > e.chatUntil) {
      e.chatText = pick(EEP);
      e.chatUntil = now + 1900;
    }
    if (host.free()) hit(0, host.me.x, host.me.y);
  }

  private chat(now: number): void {
    if (now < this.chatAt || this.near(NOSE.x, NOSE.y, 11) <= 0) return;
    this.chatAt = now + 7000 + Math.random() * 5000;
    const b = this.mine(this.bird(this.row));
    if (b !== NONE && Math.random() < 0.75) return this.say(b, pick(GUARDING), now, 4200);
    if (this.row.coming > 0 && this.row.next === SEATS - 1) return this.say(CREW_ID, pick(AFTER), now, 2200);
  }

  /** Cirno, who is wherever it is. */
  private get crewed(): boolean {
    return this.trip !== null || this.riders.size > (this.row.guard === Guard.Sits ? 1 : 0);
  }

  private flit(dt: number, now: number): void {
    const t = this.trip, c = this.crew;
    let x = NOSE.x + 1.15, y = this.row.chapter === 2 ? -2.75 : -3.55, dir = Dir.Left as Dir, k = 5;
    if (t) {
      const sec = this.clock(now) - t.at, going = !t.landed && t.to !== HEAP, home = t.landed && t.to > HEAP && sec > t.sec + REST_SEC;
      const p = this.lie(home ? -1.2 : seatAt(t.last) + 2.6, now);
      ({ x, y } = going || home ? p : { x: p.x - 0.6, y: p.y + 0.9 });
      dir = home ? this.facing(p.turn + Math.PI) : going ? this.facing(p.turn) : Dir.Down;
      k = going || home ? 26 : 5;
    }
    const u = 1 - Math.exp(-dt * k), far = Math.hypot(x - c.x, y - c.y) > 14;
    this.crew = { x: far ? x : c.x + (x - c.x) * u, y: far ? y : c.y + (y - c.y) * u, dir };
  }

  // ── Pictures ──

  private puff(x: number, y: number, n: number, now: number): void {
    const f = art.flake();
    this.l.addFx(520, now, (u, _s, put) => {
      for (let i = 0; i < n; i++) put(f, x + Math.cos(i * 2.4) * u * 1.1, y - 0.1, 16 + Math.sin(i * 1.7) * 18 * u + 26 * u * (1 - u), 6 * (1 - u * 0.6), 6 * (1 - u * 0.6), 0, 1 - u * 0.4);
    });
  }

  /** There was a snowman. */
  private burst(p: { x: number; y: number; z: number }, now: number): void {
    const f = art.flake();
    this.l.addFx(900, now, (u, _s, put) => {
      for (let i = 0; i < 12; i++) put(f, p.x + Math.cos(i * 2.4) * (0.2 + hash(i, 1) * 1.6) * ease(u), p.y + Math.sin(i * 2.4) * 0.4 * u, Math.max(3, p.z + 60 * hash(i, 2) * u * 2 * (1 - u * 1.2)), 7 - u * 3, 7 - u * 3, 0, 1 - u * 0.4);
    });
  }

  private spray(p: { x: number; y: number; turn: number }, a: number, now: number): void {
    const f = art.flake(), side = a < 0.5 ? 1 : -1, nx = -Math.sin(p.turn) * side, ny = Math.cos(p.turn) * side;
    this.l.addFx(420, now, (u, _s, put) => {
      for (let i = 0; i < 2; i++) put(f, p.x + nx * (0.3 + u * (0.7 + a * 0.5 + i * 0.3)), p.y + ny * (0.3 + u * 0.6), 4 + 52 * (0.6 + i * 0.3) * u * (1 - u), 6 - u * 3, 6 - u * 3, 0, 1 - u * 0.4);
    });
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, more: Partial<Solid> = {}): void {
    if (ref) this.solids.push({ ref, x, y, z, w: ref.w, h: ref.h, rot: 0, bare: true, ...more });
  }

  /** Somebody from the hat down to `rows`, their lowest row at `z`. Things are drawn whole. */
  private body(skin: number, x: number, y: number, z: number, dir: Dir, rows: number, more: Partial<Solid> = {}, wide = 1, high = 1): void {
    const { l } = this, cut = cutout(l, skin, dir, 1, 0, rows);
    if (cut) return this.add(cut, x, y, z + (rows * high) / 2, { w: 32 * wide, h: rows * high, ...more });
    const ref = l.sprite(lookSprite(l.host.skins, skin));
    if (!ref) return;
    const k = Math.min(1, 38 / ref.h);
    this.add(ref, x, y, z + (ref.h * k * high) / 2, { w: ref.w * k * wide, h: ref.h * k * high, ...more });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (this.near(NOSE.x - 3, SLED.y, 28) > 0) this.yard(now);
    for (const [id, t] of this.heap) this.sprawl(id, t, now);
    const t = this.trip, mid = this.lie(seatAt(4), now);
    if (this.near(mid.x, mid.y, 30) <= 0) return;
    if (t && t.to !== HEAP) this.ribbon(t, now);
    this.sled(now);
    for (const r of this.riders.values()) this.sitter(r, now);
    if (this.crewed) this.fairy(now);
    for (const [id, s] of this.said) {
      if (now > s.until) this.said.delete(id);
      else if (now >= s.from) this.speech(id, s.text, now);
    }
  }

  private speech(id: number, text: string, now: number): void {
    if (id === CREW_ID) return this.crewed ? this.l.words(text, this.crew.x, this.crew.y, 52) : undefined;
    const p = this.adrift(id, now);
    if (p) this.l.words(text, p.x, p.y, p.z + 46);
  }

  /** What stands there whether it is there or not. */
  private yard(now: number): void {
    const { row } = this;
    this.add(art.apron(), SLED.x + 2.85, SLED.y - 0.12, 0, { flat: true });
    this.add(art.heap(), SNOW.x, SNOW.y, 11);
    const s = art.sign(["SEATS 8.", "(I COUNTED. 9.)", "- CIRNO"], 26);
    this.add(s, SIGN.x, SIGN.y, s.h / 2);
    if (row.chapter === 2) {
      const n = art.sign(["NOW IT IS", "SAFE"], 12);
      this.add(n, NOSE.x + 1.75, SLED.y + 0.35, n.h / 2);
    }
    if (row.guard === Guard.Away) {
      const g = art.grill(), f = art.flake();
      this.add(g, STALL.x - 0.72, STALL.y + 0.1, g.h / 2);
      for (let i = 0; i < 4; i++) {
        const u = (now * 0.0007 + i / 4) % 1;
        this.add(f, STALL.x - 0.72 + Math.sin(u * 5 + i) * 0.12, STALL.y + 0.09, 20 + u * 30, { w: 5 + u * 4, h: 5 + u * 4, alpha: 0.8 - u * 0.3 });
      }
    }
    if (this.offer()?.a === Sled.Snow) {
      const next = art.snowman(snowSize(row.units.filter((u) => u.id < 0).length, row.next));
      this.add(next, SNOW.x + 0.1, SNOW.y - 0.05, 14 + next.h / 2 + Math.abs(Math.sin(now * 0.005)) * 3);
    }
    if (!this.trip && !this.riders.has(0) && row.jizo && row.next <= lastOf(row.chapter) && this.offer()) {
      const n = row.next, at = n < SEATS ? (n + 0.5) * Math.min(1.5, SEATS / (n + 1)) * PITCH : seatAt(n);
      this.add(art.arrow(), SLED.x + at, SLED.y - 0.12, (n < SEATS ? 27 : 54) + Math.abs(Math.sin(now * 0.006)) * 5);
    }
  }

  private sled(now: number): void {
    const last = lastOf(this.row.chapter), pinch = this.tight && now > this.tight && now < this.popped ? (now - this.tight) / (this.popped - this.tight) : 0;
    const cos = Math.cos(this.point(4, now).turn), over = last > SEATS;
    for (let i = 0; i <= SEATS; i++) {
      const p = this.point(i, now), side = Math.abs(Math.cos(p.turn)) > 0.55, tail = (cos >= 0) === (i === 0) && (i === 0 || i === SEATS);
      const end = i === 0 || i === SEATS ? (tail ? -1 : 1) : 0;
      this.add(side ? art.seat(i < SEATS ? i + 1 : 0, end) : art.bench(), p.x, p.y - 0.01, 8.5 + p.z);
    }
    if (over) {
      const p = this.point(last, now);
      this.add(art.ledge(), p.x - Math.cos(p.turn) * 0.1, p.y - 0.015, 13 + p.z, { rot: Math.sin(now * 0.002) * 0.03 });
    }
    const n = this.lie(seatAt(SEATS) + 0.42, now);
    if (Math.abs(Math.cos(n.turn)) > 0.55) this.add(art.nose(Math.cos(n.turn) < 0), n.x, n.y - 0.03, 12.5 + n.z);
    this.idolAt(last, pinch, now);
  }

  private idolAt(last: number, pinch: number, now: number): void {
    const p = this.point(last, now), away = this.popped > 0 && now >= this.popped, home = (now - this.back) / 520;
    if (away) {
      // Up, over, and on to the grass; and there he turns his back
      const u = (now - this.popped) / FLY_MS, up = now - this.popped - FLY_MS;
      const x = NOSE.x + (SULK.x - NOSE.x) * Math.min(1, u), y = SLED.y + (SULK.y - SLED.y) * Math.min(1, u);
      if (u < 1) this.add(art.jizo("tight"), x, y, 28 + 4 * 74 * u * (1 - u), { rot: u * Math.PI * 4.5 });
      else if (up < 900) this.add(art.jizo("tight"), x, y, 11 + Math.abs(Math.sin(up * 0.012)) * Math.max(0, 9 - up * 0.02), { rot: Math.PI / 2 });
      else this.add(art.jizo("cross"), x, y, 16.5, { rot: up < 1150 ? (Math.PI / 2) * (1 - (up - 900) / 250) : 0, bare: false });
      if (up > 1500 && up < 4000) this.l.words("…", x, y, 40);
      this.hung(p, now);
      return;
    }
    const wob = pinch ? Math.sin(now * 0.06) * 0.16 * pinch : last > SEATS ? 0.07 + Math.sin(now * 0.0021) * 0.07 : 0;
    const k = home < 1 ? Math.max(0, home) : 1, x = SULK.x + (p.x - SULK.x) * k, y = SULK.y + (p.y - SULK.y) * k, z = (UP + 2 + p.z) * k + 4 * 26 * k * (1 - k) + pinch * 7;
    const w = 22 * (1 - pinch * 0.32), h = 33 * (1 + pinch * 0.16);
    this.add(art.jizo(pinch ? "tight" : "calm"), x, y - 0.02, z + h / 2, { w, h, rot: wob });
    this.add(art.board(), x, y - 0.04, z + 13, { rot: wob * 1.4 });
  }

  /** The board, on its way to somebody else, and on them. */
  private hung(p: { x: number; y: number }, now: number): void {
    const u = (now - this.popped) / BOARD_MS, r = this.sign();
    if (u < 1) return this.add(art.board(), p.x, p.y - 0.06, 24 + 4 * 62 * u * (1 - u), { rot: u * Math.PI * 6 });
    if (!r) return;
    const at = this.at(r, now), swing = Math.exp(-(u - 1) * 2.4) * Math.sin((u - 1) * 22) * 0.6;
    this.add(art.board(), at.x, at.y - 0.045, at.z + (r.id < 0 ? 12 : 4), { rot: at.rot + swing });
  }

  private sitter(r: Rider, now: number): void {
    const p = this.at(r, now), age = now - r.since, going = this.trip !== null && !this.trip.landed, up = r.squeeze ? Math.max(0, 1 - Math.abs(now - r.squeeze - 90) / 160) : 0;
    const wide = 1 - up * 0.2, high = 1 + up * 0.1, drop = Math.min(1, age / 230), from = (1 - drop) * 0.6, y = p.y - 0.02 - from + r.place * 0.0005, z = p.z + 4 * 15 * drop * (1 - drop);
    if (r.id < 0) {
      const ref = art.snowman(r.size);
      return this.add(ref, p.x, y, z + (ref.h * high) / 2 - 1, { w: ref.w * wide, h: ref.h * high, rot: p.rot });
    }
    const skin = this.skin(r), pose = poseOf(this.who(skin)), t = now * 0.001 + r.place;
    const pressed = r.id === this.mine(this.bird(this.row)) && this.row.units.some((u) => this.mine(u.id) !== r.id && u.place <= SEATS && u.place + u.size > SEATS);
    let dir = going ? this.facing(p.turn) : Dir.Down, rot = p.rot, lift = 0;
    if (pose === Pose.Bounce) lift = Math.abs(Math.sin(t * 5)) * 4;
    else if (pose === Pose.Hover) lift = 4 + Math.sin(t * 1.7) * 2;
    else if (pose === Pose.Doze) rot += 0.16 + Math.sin(t * 0.9) * 0.05;
    else if (pose === Pose.Back) dir = dir === Dir.Down ? Dir.Up : dir === Dir.Up ? Dir.Down : dir === Dir.Left ? Dir.Right : Dir.Left;
    else if (pose === Pose.Stiff) rot *= 0.3;
    // Whoever the board has landed on looks where it is going
    if (!going && this.sign() === r && now > this.popped + BOARD_MS) dir = Dir.Down;
    this.body(skin, p.x + (pressed ? 0.2 : 0), y, z + lift, dir, 26, { rot }, pressed ? 0.62 : wide, pressed ? 1.12 : high);
  }

  private sprawl(id: number, t: Tumble, now: number): void {
    const p = this.fallen(t, now);
    if (!p) return;
    if (p.wet) {
      const f = art.flake();
      for (let i = 0; i < 3; i++) {
        const u = (now * 0.0011 + i / 3 + t.i * 0.17) % 1;
        this.add(f, p.x + (hash(t.i, i) - 0.5) * 0.7, p.y, 2 + u * 9, { w: 6 * (1 - u), h: 6 * (1 - u) });
      }
      return;
    }
    const wave = p.up && !t.down ? Math.sin(now * 0.002 + t.i * 1.9) : 0, lie = Math.abs(Math.sin(p.rot));
    this.body(id === 0 ? this.l.host.mySkin() : t.skin, p.x, p.y, p.z - lie * 6, wave > 0.7 ? Dir.Right : wave < -0.7 ? Dir.Left : Dir.Down, 32, { rot: p.rot });
  }

  private fairy(now: number): void {
    const { crew: c, trip: t } = this, busy = t && !t.landed && t.to !== HEAP, z = 14 + Math.sin(now * 0.004) * 3 + (busy ? 8 : 0);
    this.l.standing(CIRNO, c.x, c.y, z, c.dir, 1, false, busy ? (c.dir === Dir.Right ? 0.4 : c.dir === Dir.Left ? -0.4 : 0) : 0);
    if (!busy) return;
    const f = art.spark();
    for (let i = 0; i < 5; i++) {
      const u = (now * 0.003 + i / 5) % 1, a = i * 2.4;
      this.add(f, c.x + Math.cos(a) * 0.6 * u - Math.cos(t.way.at(0).turn) * 0.2, c.y + Math.sin(a) * 0.4 * u - 0.1, 14 * (1 - u) + 2, { w: 7 - u * 3, h: 7 - u * 3 });
    }
  }

  /** Under it, a little ahead of it, and for a while behind it. */
  private ribbon(t: Trip, now: number): void {
    const s = this.moved(t, now), sec = this.clock(now) - t.at, b = t.landed && t.to > HEAP ? Math.max(0, Math.min(1, backAt(sec, t.sec))) : 0;
    const at = s - t.far * b, old = t.landed ? Math.max(0, Math.min(1, 1 - (sec - t.sec - REST_SEC) / 2)) : 1;
    const from = at - 9 - (b > 0 ? 2.4 : 0), to = at + seatAt(t.last) + (t.landed ? 0.9 : 2.7);
    for (let k = Math.ceil(from / RIBBON); k <= to / RIBBON; k++) {
      const d = k * RIBBON, p = t.way.at(d);
      const behind = Math.min(1, (d - from) / 7), ahead = Math.min(1, (to - d) / 1.1), w = Math.min(behind, ahead) * (d > at ? 1 : old);
      if (d < -0.5 || d > t.way.long + 0.6 || w < 0.12) continue;
      this.add(art.ice(((k % 4) + 4) % 4), p.x, p.y, 0, { flat: true, rot: -p.turn, h: 30 * w });
    }
  }
}
