/**
 * The heavier toys (`toys_rough.ts`): a block of ice to slide in, the miracle mallet, Tewi's shovel, a loose onbashira
 * and a telephone that rings at night. Part of the toy box; see `toys.ts`.
 */
import { Dir } from "../shared/protocol";
import { Flight } from "../shared/toys";
import type { DialogueOption } from "./dialogue";
import type { RemoteEntity } from "./net";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Stage } from "./signatures";
import type { ToyHost } from "./toys";
import { YUKARI_GAPS, type FlightReport } from "./transport";

/** What the toy box lends to this half of it. */
export interface Lender {
  readonly host: ToyHost;
  hop(id: number, now: number): void;
  react(x: number, y: number, radius: number, max: number, lines: readonly string[], now: number): void;
  addFx(ms: number, now: number, draw: Parameters<Stage["fx"]>[1]): void;
  art(w: number, h: number, draw: (box: (x: number, y: number, w: number, h: number, c: string) => void) => void): SpriteRef;
  board(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number): void;
  person(sheet: string, x: number, y: number, dir: Dir): void;
  sprite(path: string): SpriteRef | null;
  sizeOf(id: number, now: number): number;
  /** Where somebody is drawn; `id` 0 is us. */
  where(id: number): { x: number; y: number; z: number } | null;
  /** Water that will hold somebody up, just now. */
  ice(x: number, y: number): boolean;
}

const FROZEN_MS = 90_000;
const SIZE_MS = 60_000;
export const SMALL = 0.45;
export const BIG = 1.9;
/** From the shrine down to the stream. */
export const LOG_ROUTE: ReadonlyArray<{ x: number; y: number }> = [
  { x: 28, y: 19 }, { x: 28, y: 16 }, { x: 28, y: 13 }, { x: 30, y: 11 }, { x: 32, y: 9 }, { x: 33, y: 7 },
];

const TIMBER = ["TIMBER!", "Is that the good pillar?", "Not AGAIN.", "Mind the workshop!", "Six years already?"];
const STRUCK = ["Oof. Is that *ice*?", "There's somebody in there.", "Nine points!", "Sweep! Sweep!"];
const QUAKE = ["Earthquake?", "WHAT was that?", "My tea jumped.", "Tenshi! Stop it!"];
const TINY = ["Did something small go by?", "Mind your feet.", "Shinmyoumaru? You've had a haircut."];
const FELL = ["WHO dug this?!", "Freshly swept, they said. A shortcut, they said.", "…I can hear a rabbit laughing.", "I am going to sit in this hole for a minute."];

export class RoughToys {
  readonly frozen = new Map<number, number>();
  private readonly sizes = new Map<number, { k: number; until: number }>();
  private slideAt = 0;
  /** The server takes one landing every 600 ms, so the next push waits for it. */
  private settledAt = 0;
  private pushed: { dx: number; dy: number } | null = null;
  private sliding: { dx: number; dy: number } | null = null;
  shovel = false;
  private trap: { x: number; y: number; until: number } | null = null;
  private digAt = -Infinity;
  private ice: SpriteRef | null = null;
  private patch: SpriteRef | null = null;
  private block: SpriteRef | null = null;
  private stompAt = 0;
  // The telephone
  private call = 0;
  private ringing = false;
  private nextRing = 0;
  private missed = 0;
  private calledDay = -1;
  private behind: { x: number; y: number; until: number } | null = null;

  constructor(private readonly l: Lender) {}

  // ── A block of ice ──

  /** Cirno's offer. */
  offer(charId: string): DialogueOption | null {
    if (charId !== "cirno" || this.l.host.room() !== "outside" || !this.l.host.onFoot() || this.frozen.has(0)) return null;
    return { prompt: "Freeze me. I dare you.", answer: "", onSelect: () => this.freeze(performance.now()) };
  }

  freeze(now: number): void {
    const { host } = this.l;
    host.settle();
    this.frozen.set(0, now + FROZEN_MS);
    this.slideAt = now + 500;
    host.send({ k: "ice", x: host.me.x, y: host.me.y, a: 1 });
    playSfx("timestop");
    host.toast("You are a curling stone. Push any direction and you go until something stops you. X breaks the ice.", 5200);
  }

  thaw(now: number): void {
    if (!this.frozen.delete(0)) return;
    const { host } = this.l;
    host.send({ k: "ice", x: host.me.x, y: host.me.y, a: 0 });
    this.shards(host.me.x, host.me.y, now);
    playSfx("coin");
  }

  /** Mokou went up right beside us. Everybody else hears of it as an ordinary thaw. */
  melt(now: number, by: string | null): void {
    if (!this.frozen.has(0) || this.l.host.transport.isActive()) return;
    this.thaw(now);
    const { x, y } = this.l.host.me;
    const steam = this.steamRef();
    this.l.addFx(1900, now, (u, _t, put) => {
      for (let i = 0; i < 7; i++) {
        const v = (u * 1.4 + i / 7) % 1;
        put(steam, x + Math.sin(i * 2.4 + v * 4) * 0.35, y, 14 + v * 46, 8 + v * 12, 7 + v * 10, 0, (1 - v) * (1 - u));
      }
    });
    this.l.hop(0, now);
    this.l.host.toast(`${by ?? "Somebody"} is very warm. You are out, steaming gently.`, 3400);
  }

  icedNear(x: number, y: number, reach: number): boolean {
    for (const id of this.frozen.keys()) {
      const at = this.l.where(id);
      if (id !== 0 && at && Math.hypot(at.x - x, at.y - y) < reach) return true;
    }
    return false;
  }

  private steam: SpriteRef | null = null;
  private steamRef(): SpriteRef {
    return (this.steam ??= this.l.art(12, 10, (box) => {
      box(3, 0, 6, 10, "#e8eef4");
      box(0, 3, 12, 5, "#e8eef4");
      box(2, 2, 7, 5, "#ffffff");
    }));
  }

  private shards(x: number, y: number, now: number): void {
    const ref = this.iceRef();
    this.l.addFx(650, now, (u, _t, put) => {
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7;
        put(ref, x + Math.cos(a) * u * 1.5, y + Math.sin(a) * u * 0.9, 18 + 60 * u * (1 - u) - u * 12, 9 * (1 - u) + 3, 10 * (1 - u) + 3, u * 7 + i, 1);
      }
    });
  }

  private at(x: number, y: number): RemoteEntity | null {
    for (const e of this.l.host.entities().values()) if (!e.sitting && Math.round(e.tx) === x && Math.round(e.ty) === y) return e;
    return null;
  }

  /** Off in a straight line. False if there is something right in the way. */
  private slide(dx: number, dy: number, now: number): void {
    const { host } = this.l;
    const x = Math.round(host.me.x);
    const y = Math.round(host.me.y);
    let n = 0;
    const clear = (px: number, py: number) => host.grid.isWalkable(px, py) || this.l.ice(px, py);
    while (n < 40 && clear(x + dx * (n + 1), y + dy * (n + 1)) && !this.at(x + dx * (n + 1), y + dy * (n + 1))) n++;
    this.sliding = { dx, dy };
    if (n === 0) {
      this.slideAt = now + 350;
      this.strike(now);
      return;
    }
    this.slideAt = now + 60_000;
    this.settledAt = now + 660;
    host.transport.throwPlayer(Flight.Ice, host.me.x, host.me.y, x + dx * n, y + dy * n, host.grid, now);
  }

  /** Whatever we ran into. Another block goes on in our place. */
  private strike(now: number): void {
    const s = this.sliding;
    if (!s) return;
    const { host } = this.l;
    this.sliding = null;
    this.slideAt = Math.max(now + 220, this.settledAt);
    const hit = this.at(Math.round(host.me.x) + s.dx, Math.round(host.me.y) + s.dy);
    host.shake(hit ? 5 : 3, 180);
    playSfx(hit ? "headbutt" : "step");
    if (!hit) return;
    if (hit.isNpc) {
      this.l.hop(hit.id, now);
      if (now >= hit.chatUntil) {
        hit.chatText = STRUCK[hit.id % STRUCK.length]!;
        hit.chatUntil = now + 3200;
      }
    } else if (this.frozen.has(hit.id)) {
      host.send({ k: "bump", x: host.me.x, y: host.me.y, to: hit.id, a: s.dx > 0 ? Dir.Right : s.dx < 0 ? Dir.Left : s.dy > 0 ? Dir.Up : Dir.Down });
    }
  }

  onIce(id: number, on: boolean, x: number, y: number, now: number): void {
    if (on) this.frozen.set(id, now + FROZEN_MS);
    else if (this.frozen.delete(id)) this.shards(x, y, now);
  }

  /** Somebody slid into us. Only counts if we asked to be ice. */
  onBump(dir: Dir, now: number): void {
    if (!this.frozen.has(0) || this.l.host.transport.isActive()) return;
    this.pushed = { dx: dir === Dir.Right ? 1 : dir === Dir.Left ? -1 : 0, dy: dir === Dir.Up ? 1 : dir === Dir.Down ? -1 : 0 };
    this.slideAt = Math.max(now, this.settledAt);
  }

  // ── The miracle mallet ──

  sizeOf(id: number, now: number): number {
    if (this.sizes.size === 0) return 1;
    const s = this.sizes.get(id);
    if (!s) return 1;
    const left = s.until - now;
    if (left <= 0) {
      this.sizes.delete(id);
      return 1;
    }
    const k = Math.min(1, (SIZE_MS - left) / 350, left / 350);
    return 1 + (s.k - 1) * k;
  }

  setSize(id: number, a: number, now: number): void {
    if (a === 0) this.sizes.delete(id);
    else this.sizes.set(id, { k: a === 1 ? SMALL : BIG, until: now + SIZE_MS });
  }

  private wish(a: number): void {
    const now = performance.now();
    const { host } = this.l;
    this.setSize(0, a, now);
    host.send({ k: "size", x: host.me.x, y: host.me.y, a });
    playSfx(a ? "gong" : "coin");
    host.toast(a === 1 ? "Thumb-sized, for a minute. Small things fly further." : a === 2 ? "Enormous, for a minute. The mallet was very pleased to be asked." : "Back to normal, near enough.", 3600);
  }

  // ── The shovel ──

  dig(now: number): void {
    if (now - this.digAt < 1200) return;
    this.digAt = now;
    const { host } = this.l;
    const x = Math.round(host.me.x);
    const y = Math.round(host.me.y);
    if ("HVBA".includes(host.tileCode(x, y)) || [...host.namedThings()].some((e) => Math.hypot(e.x - x, e.y - y) < 1.2) || YUKARI_GAPS.some((g) => Math.hypot(g.x - x, g.y - y) < 2)) {
      host.toast("Not here. Tewi has standards. Grass, sand or gravel, and out of everybody's way.", 3400);
      return;
    }
    host.send({ k: "dig", x, y });
    playSfx("step");
  }

  /** The server's word on it. */
  onDig(ok: boolean, x: number, y: number, now: number): void {
    const { host } = this.l;
    if (!ok) {
      host.toast("Too close to a door, a stop or somebody's post. Tewi has standards.", 3200);
      return;
    }
    this.shovel = false;
    this.trap = { x, y, until: now + 600_000 };
    playSfx("land");
    host.toast("One pitfall, beautifully swept. The shovel has gone back by itself. You will hear about it.", 4600);
  }

  onFell(victim: number, owner: number, x: number, y: number, now: number): void {
    const { host } = this.l;
    const mine = owner === host.myId();
    const leaves = this.patchRef();
    this.l.addFx(900, now, (u, _t, put) => {
      for (let i = 0; i < 10; i++) put(leaves, x + Math.cos(i * 0.63) * u * 1.3, y + Math.sin(i * 0.63) * u * 0.7, 8 + 120 * u * (1 - u), 12, 7, u * 9 + i, 1);
    });
    playSfx("boing");
    if (victim === host.myId()) {
      this.l.hop(0, now);
      host.shake(4, 260);
      host.toast(`BOING. A pitfall, freshly swept. ${host.nameOf(owner) ?? "Somebody"} was here with a shovel.`, 4200);
      return;
    }
    this.l.hop(victim, now);
    const e = host.entities().get(victim);
    if (e?.isNpc) {
      e.chatText = FELL[victim % FELL.length]!;
      e.chatUntil = now + 4200;
    }
    if (mine) {
      this.trap = null;
      host.toast(`${host.nameOf(victim) ?? "Somebody"} found your pitfall.`, 5200);
    }
  }

  // ── Onbashira ──

  private ride(): void {
    const now = performance.now();
    const { host } = this.l;
    host.settle();
    playSfx("mecha");
    host.transport.throwPlayer(Flight.Log, host.me.x, host.me.y, LOG_ROUTE[0]!.x, LOG_ROUTE[0]!.y, host.grid, now, LOG_ROUTE.slice(1));
  }

  /** Every bump on the way down. */
  bumped(x: number, y: number, now: number): void {
    playSfx("land");
    this.l.host.shake(4, 160);
    this.l.react(x, y, 4, 2, TIMBER, now);
  }

  // ── "I'm Koishi." ──

  get canAnswer(): boolean {
    return this.ringing;
  }

  answer(now: number): void {
    const { host } = this.l;
    this.ringing = false;
    this.missed = 0;
    this.call++;
    playSfx("talk");
    const places = [...host.places()]
      .map((p) => ({ name: p.name, d: Math.hypot(p.x - host.me.x, p.y - host.me.y) }))
      .sort((a, b) => a.d - b.d);
    const near = (d: number) => places.find((p) => p.d >= d)?.name ?? places[places.length - 1]!.name;
    if (this.call >= 4) {
      host.toast("“I'm Koishi. I'm behind you.”", 4200);
      const [dx, dy] = STEP[host.me.dir]!;
      this.behind = { x: host.me.x - dx, y: host.me.y - dy * 0.8, until: now + 6000 };
      this.call = 0;
      this.nextRing = Infinity;
      return;
    }
    host.toast(`“I'm Koishi. I'm at ${near([34, 17, 5][this.call - 1]!)}.” Click.`, 4600);
    this.nextRing = now + 9000 + Math.random() * 7000;
  }

  private phoneTick(now: number): void {
    const { host } = this.l;
    const minute = host.minute();
    const night = minute >= 1290 || minute < 270;
    if (this.behind) {
      const [dx, dy] = STEP[host.me.dir]!;
      // She goes the moment anybody turns round, and is sorry to have missed them
      const looking = (this.behind.x - host.me.x) * dx + (this.behind.y - host.me.y) * dy > 0.3;
      if (looking || host.me.moving || now >= this.behind.until) {
        const { x, y } = this.behind;
        this.behind = null;
        const rose = this.l.art(5, 6, (box) => {
          box(1, 0, 3, 3, "#fb7185");
          box(0, 1, 5, 1, "#be123c");
          box(2, 3, 1, 3, "#15803d");
        });
        this.l.addFx(2600, now, (u, _t, put) => put(rose, x, y, 8 + (u < 0.2 ? (0.2 - u) * 60 : 0), 12, 15, 0, u > 0.8 ? (1 - u) * 5 : 1));
        host.toast("Nobody. A rose on the ground, and somebody humming.", 3800);
        this.l.hop(0, now);
        playSfx("coin");
      }
      return;
    }
    if (!night) {
      if (this.call > 0 || this.ringing) {
        this.call = 0;
        this.ringing = false;
      }
      this.nextRing = 0;
      return;
    }
    if (this.nextRing === 0) {
      // Once a night, after a while
      if (this.calledDay === host.day()) return;
      this.nextRing = now + 14_000 + Math.random() * 40_000;
    }
    if (now < this.nextRing || !host.free()) return;
    this.calledDay = host.day();
    if (this.ringing && ++this.missed > 3) {
      this.ringing = false;
      this.call = 0;
      this.missed = 0;
      this.nextRing = Infinity;
      return;
    }
    this.ringing = true;
    this.nextRing = now + 7000;
    playSfx("schoolbell");
    host.toast(this.call === 0 ? "A telephone is ringing. You do not own a telephone." : "The telephone again. It sounds closer.", 4200);
  }

  // ── Together ──

  interact(preset: string | undefined): boolean {
    const { host } = this.l;
    if (preset === "miracle_mallet") {
      host.dialogue("Miracle Mallet (打ち出の小槌)", "Property of Shinmyoumaru Sukuna. A note in very small writing: *One wish each. It wears off. Please do not wish for money, that is how all this started.*", [
        { prompt: "Make me small", answer: "", onSelect: () => this.wish(1) },
        { prompt: "Make me ENORMOUS", answer: "", onSelect: () => this.wish(2) },
        ...(this.sizes.has(0) ? [{ prompt: "Put me back", answer: "", onSelect: () => this.wish(0) }] : []),
      ]);
      return true;
    }
    if (preset === "tewi_shovel") {
      host.dialogue("Tewi's Shovel", "It is leaning against nothing at all, looking innocent. *Free to a good home. One hole only.*", [
        this.shovel
          ? { prompt: "Lean it back against nothing", answer: "", onSelect: () => { this.shovel = false; } }
          : { prompt: "Take it", answer: "", onSelect: () => { this.shovel = true; host.toast("X digs, right where you stand. One pitfall each. It will keep for ten minutes.", 4200); } },
        { prompt: "Who falls in?", answer: "Whoever comes along. Residents too. Never you; you would remember where you put it. Probably." },
      ]);
      return true;
    }
    if (preset === "onbashira_pillar") {
      host.dialogue("Moriya Onbashira (御柱)", "One of four great pillars. This one is not tied on as well as the others.", [
        { prompt: "Sit on it", answer: "", onSelect: () => this.ride() },
        { prompt: "Is that safe?", answer: "Kanako: \"The festival is every six years. I have been *practising*. Hold the rope. There is no rope. Off you go!\"" },
      ]);
      return true;
    }
    return false;
  }

  /** What the button says, if one of these is in hand. */
  label(): string | null {
    if (this.ringing) return "Answer it";
    if (this.frozen.has(0)) return "Break the ice";
    return this.shovel ? "Dig" : null;
  }

  use(now: number): boolean {
    if (this.ringing) this.answer(now);
    else if (this.frozen.has(0)) {
      if (!this.l.host.transport.isActive()) this.thaw(now);
    } else if (this.shovel) {
      if (this.l.host.free()) this.dig(now);
    } else return false;
    return true;
  }

  landed(f: FlightReport, now: number): void {
    if (f.style === Flight.Ice) this.strike(now);
    if (f.style === Flight.Log) this.l.host.toast("Into the stream, feet last. The pillar goes on without you.", 3600);
    else if (this.sizeOf(0, now) > 1.3 && f.tiles > 0) {
      this.l.host.shake(13, 520);
      playSfx("gong");
      this.l.react(this.l.host.me.x, this.l.host.me.y, 8, 5, QUAKE, now);
    }
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [id, until] of this.frozen) if (now >= until && !(id === 0 && host.transport.isActive())) id === 0 ? this.thaw(now) : this.frozen.delete(id);
    if (this.trap && now >= this.trap.until) this.trap = null;
    if (!outdoors) return this.thaw(now);
    if (this.frozen.has(0) && now >= this.slideAt && !host.transport.isActive()) {
      const w = host.intent();
      const p = this.pushed;
      this.pushed = null;
      if (p) this.slide(p.dx, p.dy, now);
      else if (w.x || w.y) this.slide(Math.abs(w.x) >= Math.abs(w.y) ? Math.sign(w.x) : 0, Math.abs(w.x) >= Math.abs(w.y) ? 0 : Math.sign(w.y), now);
    }
    const size = this.sizeOf(0, now);
    if (size !== 1 && host.me.moving && now >= this.stompAt) {
      this.stompAt = now + (size > 1 ? 340 : 4200);
      if (size > 1.3) {
        host.shake(1.7, 110);
        playSfx("step");
      } else if (size < 0.8) this.l.react(host.me.x, host.me.y, 3.5, 1, TINY, now);
    }
    this.phoneTick(now);
  }

  private iceRef(): SpriteRef {
    return (this.ice ??= this.l.art(7, 8, (box) => {
      box(1, 0, 5, 8, "#2f7fb5");
      box(0, 2, 7, 4, "#2f7fb5");
      box(1, 2, 5, 4, "#bfe9fb");
      box(2, 1, 2, 4, "#ffffff");
    }));
  }

  private patchRef(): SpriteRef {
    return (this.patch ??= this.l.art(14, 8, (box) => {
      box(1, 3, 4, 3, "#65a30d");
      box(5, 1, 5, 3, "#a3e635");
      box(8, 4, 5, 3, "#4d7c0f");
      box(4, 5, 4, 2, "#d9f99d");
    }));
  }

  collect(now: number): void {
    const { l } = this;
    for (const id of this.frozen.keys()) {
      const p = l.where(id);
      if (!p) continue;
      const k = this.sizeOf(id, now);
      l.board(this.iceBlock(), p.x, p.y - 0.01, p.z + 19 * k, 38 * k, 44 * k);
    }
    if (this.trap) {
      const ref = this.patchRef();
      for (let i = 0; i < 3; i++) l.board(ref, this.trap.x + (i - 1) * 0.24, this.trap.y - 0.2 + (i % 2) * 0.14, 5, 14, 8);
    }
    if (this.behind) l.person("characters/koishi.png", this.behind.x, this.behind.y, l.host.me.dir);
  }

  /** A frame of ice with frost in the corners; whoever is inside shows through the middle. */
  private iceBlock(): SpriteRef {
    return (this.block ??= iceFrame(this.l));
  }
}

function iceFrame(l: Lender): SpriteRef {
  return l.art(38, 44, (box) => {
    const edge = "#2f7fb5", ice = "#bfe9fb", white = "#ffffff";
    box(2, 0, 34, 1, edge);
    box(2, 43, 34, 1, edge);
    box(0, 2, 1, 40, edge);
    box(37, 2, 1, 40, edge);
    box(1, 1, 1, 1, edge);
    box(36, 1, 1, 1, edge);
    box(1, 42, 1, 1, edge);
    box(36, 42, 1, 1, edge);
    box(2, 1, 34, 5, white);
    box(1, 6, 36, 2, ice);
    box(1, 8, 2, 34, ice);
    box(35, 8, 2, 34, ice);
    box(2, 39, 34, 4, ice);
    // Frost, dithered, and two bright glints
    for (let y = 8; y < 39; y += 2) for (let x = 3 + (y % 4); x < 35; x += 4) if ((x - 19) ** 2 / 150 + (y - 24) ** 2 / 190 > 1) box(x, y, 1, 1, ice);
    for (let i = 0; i < 8; i++) box(6 + i, 18 - i, 2, 1, white);
    for (let i = 0; i < 5; i++) box(27 + i, 36 - i, 2, 1, white);
  });
}

const STEP: Record<number, [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
