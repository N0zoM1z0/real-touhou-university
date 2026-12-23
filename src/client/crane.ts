/**
 * A letter by paper crane (`crane.ts`). The paper watches whoever folds it for ten seconds: where they walk, what they
 * say, whatever it is they do. Opened, it unfolds into them. They walk up, do it all again, bow, and fold.
 */
import { ActKind, decodeLetter, encodeLetter, type Letter, letterAt, letterMs, LETTER_SEC, LETTER_STEP, MAX_ACTS } from "../shared/keepsake";
import { Dir } from "../shared/protocol";
import { CRANE_REACH, CRANE_TABLE, type ToyEvent } from "../shared/toys";
import { handOver, linkTo } from "./link";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Nobody answers to this. */
const GUEST = -60;
const FLY_MS = 1700;
const FOLD_MS = 520;
const BOW_MS = 1500;
/** Tiles a second, on the way over. */
const PACE = 5;
const SPOKEN_MS = 3000;
const TINTS = [["#fbfdff", "#b9c8e6"], ["#ffd9e4", "#e58ea8"], ["#d8f0dc", "#7fbf95"], ["#fff0c2", "#dcb45a"]] as const;
const LOOK = ["Is that a crane?", "Post!", "It is only paper. Don't stare.", "Somebody still writes letters."];

/** What the paper has seen so far. */
interface Seen {
  since: number;
  x: number;
  y: number;
  letter: Letter;
  said: string;
}

const enum Part {
  Arrive,
  Unfold,
  Approach,
  Perform,
  Return,
  Bow,
  Fold,
  Leave,
}

interface Visit {
  letter: Letter;
  part: Part;
  at: number;
  /** Which side of us they stand on. */
  side: 1 | -1;
  /** Where this part began, and where the doing of it did. */
  from: { x: number; y: number };
  x: number;
  y: number;
  z: number;
  dir: Dir;
  moving: boolean;
  bow: number;
  acted: number;
  words: { text: string; until: number } | null;
}

export class Cranes implements Outing {
  readonly solids: Solid[] = [];
  private seen: Seen | null = null;
  private ready: string | null = null;
  private visit: Visit | null = null;
  private last: Letter | null = null;
  private lastUntil = 0;
  private readonly letters: Letter[] = [];

  constructor(private readonly l: OutingLender) {}

  private get atTable(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - CRANE_TABLE.x, me.y - CRANE_TABLE.y) <= CRANE_REACH;
  }

  // ── Folding ──

  label(): string | null {
    const { host } = this.l;
    if (this.seen || this.visit || !host.free()) return null;
    if (this.ready) return "Send the crane";
    if (this.atTable) return "Fold a paper crane";
    return this.last && performance.now() < this.lastUntil ? "Once more" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (this.ready) {
      void handOver(linkTo("crane", this.ready));
      this.ready = null;
      host.send({ k: "crane", x: host.me.x, y: host.me.y });
      this.away(host.me.x, host.me.y, now);
      host.note("crane");
      host.toast("Off it goes. The link is in your clipboard: paste it to whoever it is for. It unfolds when they open it.", 6200);
      return true;
    }
    if (!this.atTable) {
      if (this.last) this.letters.push(this.last);
      return true;
    }
    this.seen = { since: now, x: host.me.x, y: host.me.y, letter: { name: host.myName(), skin: host.mySkin(), path: [], acts: [] }, said: host.me.chatUntil > now ? host.me.chatText : "" };
    playSfx("chat");
    host.toast("You have ten seconds, and the paper is watching. Walk about, say something, do whatever it is that you do. It will do it again for whoever opens it.", 6400);
    return true;
  }

  drop(): boolean {
    const had = this.seen !== null || this.ready !== null;
    this.seen = this.ready = null;
    if (had) this.l.host.toast("You crumple it up. There is more paper.", 2400);
    return had;
  }

  occupied(): boolean {
    return this.seen !== null;
  }

  signed(a: number): void {
    const s = this.seen;
    if (s && s.letter.acts.length < MAX_ACTS) s.letter.acts.push({ at: Math.floor((performance.now() - s.since) / 100), kind: ActKind.Sig, a, text: "" });
  }

  slip(now: number): string | null {
    if (this.seen) return `The paper is watching · ${Math.max(0, Math.ceil(LETTER_SEC - (now - this.seen.since) / 1000))} s`;
    return this.ready ? "A paper crane, folded · Shift+X crumples it" : null;
  }

  private watch(s: Seen, now: number, outdoors: boolean): void {
    const { me } = this.l.host;
    const ms = now - s.since, { path, acts } = s.letter;
    const at = this.l.where(0);
    if (at) while (path.length / 3 <= ms / LETTER_STEP && path.length / 3 <= (LETTER_SEC * 1000) / LETTER_STEP) path.push(Math.round((at.x - s.x) * 10), Math.round((at.y - s.y) * 10), Math.round(at.z / 4));
    const said = me.chatUntil > now ? me.chatText : "";
    if (said !== s.said) {
      s.said = said;
      if (said && acts.length < MAX_ACTS) acts.push({ at: Math.floor(ms / 100), kind: ActKind.Say, a: 0, text: said });
    }
    if (ms < LETTER_SEC * 1000 && outdoors) return;
    this.seen = null;
    if (ms < 1500) return;
    this.ready = encodeLetter(s.letter);
    playSfx("catch");
    this.l.host.toast("Folded. It has your hat.", 2600);
  }

  // ── Opening ──

  opened(code: string): void {
    const letter = decodeLetter(code);
    if (letter) this.letters.push(letter);
    else this.l.host.toast("The crane got wet on the way, and cannot be read. Ask for another.", 4600);
  }

  /** Somebody else has sent one. */
  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (host.room() !== "outside" || Math.hypot(ev.x - host.me.x, ev.y - host.me.y) > 24) return;
    this.away(ev.x, ev.y, now);
  }

  private away(x: number, y: number, now: number): void {
    playSfx("gap");
    const flap = [this.crane(0, x), this.crane(1, x)];
    this.l.addFx(3200, now, (u, sec, put) => put(flap[Math.floor(sec * 7) & 1]!, x + u * u * 13, y, 26 + u * 190 + Math.sin(sec * 5) * 4, 24, 18, -0.2));
    this.l.react(x, y, 8, 2, LOOK, now);
  }

  private begin(letter: Letter, now: number): void {
    const { me } = this.l.host;
    const open = (s: number) => [1.6, 3, 4.5].filter((d) => this.l.host.grid.isWalkable(Math.round(me.x + s * d), Math.round(me.y))).length;
    const side = open(1) >= open(-1) ? 1 : -1;
    const from = { x: me.x + side * 4.5, y: me.y };
    this.visit = { letter, part: Part.Arrive, at: now, side, from, x: from.x, y: from.y, z: 0, dir: side > 0 ? Dir.Left : Dir.Right, moving: false, bow: 0, acted: 0, words: null };
    playSfx("gap");
  }

  private next(v: Visit, part: Part, now: number): void {
    v.part = part;
    v.at = now;
    v.from = { x: v.x, y: v.y };
    v.moving = false;
    v.z = 0;
  }

  /** Towards a place, or already there. */
  private walk(v: Visit, x: number, y: number, now: number): boolean {
    const d = Math.hypot(x - v.from.x, y - v.from.y), ms = Math.min(2200, Math.max(200, (d / PACE) * 1000));
    const u = Math.min(1, (now - v.at) / ms);
    this.move(v, v.from.x + (x - v.from.x) * u, v.from.y + (y - v.from.y) * u);
    return u >= 1;
  }

  private move(v: Visit, x: number, y: number): void {
    const dx = x - v.x, dy = y - v.y;
    v.moving = Math.hypot(dx, dy) > 0.004;
    if (v.moving) v.dir = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down;
    v.x = x;
    v.y = y;
  }

  private act(v: Visit, now: number): void {
    const { me } = this.l.host;
    const ms = now - v.at;
    const facing = v.side > 0 ? Dir.Left : Dir.Right;
    switch (v.part) {
      case Part.Arrive:
        if (ms >= FLY_MS) this.next(v, Part.Unfold, now);
        return;
      case Part.Unfold:
        if (ms < FOLD_MS) return;
        this.l.host.toast(`A paper crane from ${v.letter.name}.`, 3600);
        return this.next(v, Part.Approach, now);
      case Part.Approach:
        if (!this.walk(v, me.x + v.side * 1.7, me.y, now)) return;
        this.next(v, Part.Perform, now);
        v.dir = facing;
        return;
      case Part.Perform: {
        const p = letterAt(v.letter, ms);
        this.move(v, v.from.x + p.x, v.from.y + p.y);
        v.z = p.z;
        for (let a = v.letter.acts[v.acted]; a && a.at * 100 <= ms; a = v.letter.acts[++v.acted]) {
          if (a.kind === ActKind.Say) v.words = { text: a.text, until: now + SPOKEN_MS };
          else this.l.signs(GUEST, v.letter.skin, v.x, v.y, a.a);
        }
        if (ms >= letterMs(v.letter)) this.next(v, Part.Return, now);
        return;
      }
      case Part.Return:
        if (!this.walk(v, me.x + v.side * 1.5, me.y, now)) return;
        this.next(v, Part.Bow, now);
        v.dir = facing;
        return;
      case Part.Bow:
        // Twice, as is only polite
        v.bow = ms < BOW_MS ? Math.sin((ms / BOW_MS) * Math.PI) : Math.sin(Math.min(1, (ms - BOW_MS) / BOW_MS) * Math.PI);
        if (ms >= BOW_MS * 2) {
          v.bow = 0;
          this.next(v, Part.Fold, now);
        }
        return;
      case Part.Fold:
        if (ms < FOLD_MS) return;
        this.next(v, Part.Leave, now);
        playSfx("gap");
        return;
      case Part.Leave:
        if (ms < FLY_MS) return;
        this.last = v.letter;
        this.lastUntil = now + 14_000;
        this.visit = null;
        this.l.host.toast(`That was from ${v.letter.name}. There is paper on the table east of the plaza, if you would like to answer.`, 5600);
    }
  }

  tick(now: number, outdoors: boolean): void {
    if (this.seen) this.watch(this.seen, now, outdoors);
    if (!outdoors) {
      // It will wait outside, and start again
      if (this.visit) this.letters.unshift(this.visit.letter);
      this.visit = null;
      return;
    }
    if (this.visit) this.act(this.visit, now);
    else if (this.letters.length > 0 && !this.seen && this.l.host.free()) this.begin(this.letters.shift()!, now);
  }

  // ── Pictures ──

  private readonly cranes: SpriteRef[] = [];
  /** Two of them make a flap. The paper depends on where it was folded. */
  private crane(up: 0 | 1, seed: number): SpriteRef {
    const tint = Math.abs(Math.round(seed)) % TINTS.length;
    return (this.cranes[tint * 2 + up] ??= this.l.art(24, 18, (box) => {
      const [lit, dark] = TINTS[tint]!;
      const ink = "#3a3450";
      // Neck and beak, body, tail
      for (let i = 0; i < 6; i++) box(17 + i, 10 - i, 3, 3, ink);
      box(21, 4, 3, 3, ink);
      for (let i = 0; i < 6; i++) box(1 + i, 6 + i, 3, 3, ink);
      box(5, 9, 14, 6, ink);
      box(8, 14, 8, 2, ink);
      for (let i = 0; i < 6; i++) box(18 + i, 10 - i, 1, 2, lit);
      for (let i = 0; i < 6; i++) box(2 + i, 7 + i, 1, 1, dark);
      box(6, 10, 12, 4, lit);
      box(8, 13, 8, 2, dark);
      const wing = up ? [[8, 1, 3], [8, 2, 4], [8, 3, 5], [8, 4, 6], [8, 5, 7], [8, 6, 8], [8, 7, 8], [8, 8, 8]] : [[9, 11, 7], [8, 12, 7], [7, 13, 7], [6, 14, 7], [5, 15, 6], [4, 16, 4]];
      for (const [x, y, w] of wing) {
        box(x! - 1, y!, w! + 2, 1, ink);
        box(x!, y!, w!, 1, up ? lit : dark);
      }
    }));
  }

  private tableRef: SpriteRef | null = null;
  private get table(): SpriteRef {
    return (this.tableRef ??= this.l.art(44, 34, (box) => {
      box(3, 14, 38, 19, "#2c1c18");
      box(4, 15, 36, 5, "#b5794a");
      box(4, 15, 36, 1, "#d79c68");
      box(4, 20, 36, 2, "#7d4d2c");
      for (const x of [5, 35]) box(x, 22, 4, 10, "#8a5733");
      box(9, 22, 26, 10, "#3a2a26");
      // A stack of paper, and three that turned out well
      for (const [i, c] of ["#e58ea8", "#7fbf95", "#dcb45a", "#fbfdff"].entries()) {
        box(22, 13 - i, 12, 2, "#3a3450");
        box(23, 13 - i, 10, 1, c);
      }
      for (const [x, y, c] of [[7, 11, "#fbfdff"], [14, 12, "#ffd9e4"], [35, 11, "#d8f0dc"]] as const) {
        box(x - 1, y, 6, 4, "#3a3450");
        box(x, y + 1, 4, 2, c);
        box(x + 1, y - 2, 2, 3, "#3a3450");
        box(x + 1, y - 1, 1, 2, c);
        box(x + 4, y - 2, 2, 2, "#3a3450");
      }
    }));
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    const { me } = l.host;
    if (l.host.room() !== "outside") return;
    if (Math.abs(me.x - CRANE_TABLE.x) < 24 && Math.abs(me.y - CRANE_TABLE.y) < 18) this.solids.push({ ref: this.table, x: CRANE_TABLE.x, y: CRANE_TABLE.y, z: 16, w: 44, h: 34, rot: 0 });
    if (this.ready) l.board(this.crane(0, me.x), l.where(0)?.x ?? me.x, me.y, 48 + Math.sin(now * 0.004) * 2, 24, 18);
    const v = this.visit;
    if (!v) return;
    const ms = now - v.at, flap = this.crane((Math.floor(now / 140) & 1) as 0 | 1, 0);
    if (v.part === Part.Arrive || v.part === Part.Leave) {
      const u = Math.min(1, ms / FLY_MS), far = v.part === Part.Arrive ? 1 - u : u;
      return l.board(flap, v.x + v.side * far * far * 9, v.y, 16 + far * 170 + Math.sin(now * 0.006) * 3, 24, 18, v.side * -0.15);
    }
    if (v.part === Part.Unfold || v.part === Part.Fold) {
      // Edge on, and round again as something else
      const u = Math.min(1, ms / FOLD_MS), k = v.part === Part.Unfold ? u : 1 - u;
      const w = Math.abs(Math.cos(k * Math.PI * 1.5));
      if (k < 0.66) return l.board(this.crane(0, 0), v.x, v.y, 16, 24 * w + 1, 18 + k * 14);
    }
    const id = GUEST;
    const z = v.z + l.px(id);
    l.shade(v.letter, v.x, v.y, z, l.facing(id, v.dir), v.moving && z < 4, v.bow);
    if (v.words && now < v.words.until) l.words(v.words.text, v.x, v.y, z + 54);
  }
}
