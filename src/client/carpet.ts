/** Remilia's carpet (`shared/carpet.ts`): unrolled before one gets there, by two fairies who are never quite sure. */
import { blockOf, Carpet, DELTA, Habits, type Laid, ROLL, ROLL_REACH } from "../shared/carpet";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const LONG = 7;
/** How long it takes them to notice, and to roll all of it up again. */
const WRONG_MS = 1100;
const FAST = 11;
const PROUD = ["“I foresaw that.”", "“You are as easy to read as a menu.”", "“Left. Then straight on. Do not thank me.”", "“Fate is a corridor, and I have had it carpeted.”"];
const SORRY = ["“I foresaw that you would do that. I did not feel like saying so.”", "“That was a test. You passed. The carpet did not.”", "“The other fate was more likely.”"];
const CROSS = "“You are doing this on purpose. I foresaw THAT.”";
const MAIDS = ["Wrong way! Wrong way!", "Back! Back! Back!", "She said LEFT!", "Which left?", "Roll it up, roll it up!"];

interface Walk {
  bx: number;
  by: number;
  /** Which way they were going when they came into this block. */
  dir: Dir;
  /** Where the fairies are. */
  hx: number;
  hy: number;
  long: number;
  wrong: { tiles: Laid[]; at: number; line: string } | null;
  tail: Laid[];
  tx: number;
  ty: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

export class CarpetView implements Outing {
  readonly solids: Solid[] = [];
  private readonly habits = new Habits();
  private readonly walks = new Map<number, Walk>();
  private row = 0;
  private best = 0;
  private misses = 0;
  /** All of them, since the page was opened. */
  private hits = 0;
  private flushes = 0;
  private quietUntil = 0;
  private pressAt = 0;
  private frameAt = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    return this.walks.size > 0 ? { name: "red-carpet", text: `unrolled for ${this.walks.size}. She says that she knew`, guesses: [this.hits, this.flushes] } : null;
  }

  talk(): void {
    this.ask(Carpet.On);
  }

  private ask(a: Carpet, more: { x?: number; y?: number; to?: number; tx?: number } = {}): void {
    const { host } = this.l;
    host.send({ k: "carpet", x: host.me.x, y: host.me.y, a, ...more });
  }

  private pose(id: number): { x: number; y: number; dir: Dir } | null {
    const { host } = this.l;
    if (id === 0) return host.me;
    return host.entities().get(id) ?? null;
  }

  private says(text: string, now: number, always = false): void {
    if (now < this.quietUntil && !always) return;
    this.quietUntil = now + 7000;
    this.l.host.toast(`Remilia: ${text}`, 3000);
  }

  on(ev: ToyEvent): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.a === Carpet.Knows) this.habits.load(ev.list ?? []);
    else if (ev.a === Carpet.Went) this.habits.learn(ev.x, ev.y, ev.to as Dir, ev.tx as Dir);
    else if (ev.a === Carpet.On) {
      const p = this.pose(id);
      if (p) this.walks.set(id, { bx: blockOf(p.x), by: blockOf(p.y), dir: p.dir, hx: p.x, hy: p.y, long: 0, wrong: null, tail: [], tx: Math.round(p.x), ty: Math.round(p.y) });
      if (id !== 0) return;
      this.row = this.best = this.misses = 0;
      playSfx("gong");
      host.toast("Remilia: “I know where you are going. Walk.” Two fairies take hold of the roll.", 5200);
    } else if (ev.a === Carpet.Off) {
      const had = this.walks.delete(id);
      if (id !== 0 || !had) return;
      playSfx("catch");
      host.toast(this.best > 0 ? `They roll it up and carry it home. She was right ${this.best} time${this.best === 1 ? "" : "s"} in a row, and will tell everybody.` : "They roll it up and carry it home. She foresaw nothing of the kind.", 4600);
    }
  }

  forget(): void {
    this.walks.clear();
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    if (!outdoors) return;
    for (const [id, w] of this.walks) {
      const p = this.pose(id);
      if (!p) continue;
      const x = Math.round(p.x), y = Math.round(p.y), bx = blockOf(p.x), by = blockOf(p.y);
      if (x !== w.tx || y !== w.ty) {
        w.tail.push({ x: w.tx, y: w.ty, dir: p.dir });
        if (w.tail.length > 3) w.tail.shift();
        w.tx = x;
        w.ty = y;
      }
      if (bx !== w.bx || by !== w.by) this.crossed(id, w, bx, by, p, now);
      // They run on ahead, and somebody has to wait for them after a mistake
      w.long = Math.min(LONG, w.long + dt * (w.wrong && now - w.wrong.at < 420 ? 0 : FAST));
      if (w.wrong && now - w.wrong.at > WRONG_MS) w.wrong = null;
    }
    const me = this.walks.get(0);
    if (me && host.me.moving && this.row > 1 && !me.wrong) host.hurry(500, "The carpet");
    if (me && (host.carried() || !host.onFoot())) this.ask(Carpet.Off);
  }

  /** Out of one block and into the next: was that what she thought? */
  private crossed(id: number, w: Walk, bx: number, by: number, p: { x: number; y: number }, now: number): void {
    const dx = bx - w.bx, dy = by - w.by, far = Math.abs(dx) + Math.abs(dy) > 1;
    const way = Math.abs(dx) >= Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down;
    const thought = this.habits.foresee(w.bx, w.by, w.dir), was = { x: w.bx, y: w.by, dir: w.dir };
    w.bx = bx;
    w.by = by;
    w.dir = way;
    if (far) return void (w.long = 0);
    if (id === 0 && this.habits.news(was.x, was.y, was.dir, way)) this.ask(Carpet.Went, { x: was.x, y: was.y, to: was.dir, tx: way });
    if (thought === way) {
      if (id === 0) this.right(now);
      return;
    }
    // From where they were, the way she saw it
    const from = w.tail.at(-1) ?? p, [ax, ay] = DELTA[thought];
    const tiles = Array.from({ length: LONG - 1 }, (_, i): Laid => ({ x: from.x + ax * i, y: from.y + ay * i, dir: thought })).filter((t) => this.l.host.grid.isWalkable(t.x, t.y));
    w.wrong = { tiles, at: now, line: pick(MAIDS) };
    w.long = 0;
    if (id === 0) this.wrong(now);
  }

  private right(now: number): void {
    const { host } = this.l;
    this.misses = 0;
    this.hits++;
    this.best = Math.max(this.best, ++this.row);
    if (this.row === 6 || this.row % 15 === 0) this.says(pick(PROUD), now);
    if (this.row !== 20) return;
    host.note("foreseen");
    this.l.celebrate();
  }

  private wrong(now: number): void {
    this.row = 0;
    this.misses++;
    this.flushes++;
    playSfx("boing");
    if (this.misses === 5) {
      this.says(CROSS, now, true);
      this.l.host.note("unforeseen");
    } else this.says(pick(SORRY), now);
  }

  label(): string | null {
    const { host } = this.l;
    if (!host.free() || !host.onFoot() || host.carried() || this.walks.has(0)) return null;
    return Math.hypot(host.me.x - ROLL.x, host.me.y - ROLL.y) < ROLL_REACH ? "Have it unrolled" : null;
  }

  use(now: number): boolean {
    if (!this.label() || now - this.pressAt < 600) return false;
    this.pressAt = now;
    this.ask(Carpet.On);
    return true;
  }

  drop(): boolean {
    if (!this.walks.has(0)) return false;
    this.ask(Carpet.Off);
    return true;
  }

  slip(): string | null {
    if (!this.walks.has(0)) return null;
    return this.row > 0 ? `Foreseen ${this.row} in a row · best ${this.best}` : this.misses > 1 ? `Not foreseen ${this.misses} times in a row` : "Walk. She knows where to";
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let ref = this.pics.get(name);
    if (!ref) this.pics.set(name, (ref = this.l.art(w, h, draw)));
    return ref;
  }

  /** `gold`: which sides of the tile have an edge. */
  private tile(up: boolean, down: boolean, left: boolean, right: boolean): SpriteRef {
    return this.pic(`t${+up}${+down}${+left}${+right}`, 32, 32, (box) => {
      box(0, 0, 32, 32, "#9c1f34");
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) box(i * 8 + (j % 2 ? 5 : 1), j * 8 + 2, 2, 2, "#b8304a");
      if (up) box(0, 0, 32, 5, "#7a1428");
      if (down) box(0, 27, 32, 5, "#7a1428");
      if (left) box(0, 0, 5, 32, "#7a1428");
      if (right) box(27, 0, 5, 32, "#7a1428");
      if (up) box(0, 2, 32, 2, "#e8c050");
      if (down) box(0, 28, 32, 2, "#e8c050");
      if (left) box(2, 0, 2, 32, "#e8c050");
      if (right) box(28, 0, 2, 32, "#e8c050");
    });
  }

  private roller(upright: boolean): SpriteRef {
    return this.pic(upright ? "stand" : "roll", upright ? 16 : 34, upright ? 36 : 14, (box) => {
      if (upright) {
        box(1, 1, 14, 34, "#4a0c18");
        box(2, 3, 12, 31, "#9c1f34");
        box(3, 3, 3, 31, "#c43a54");
        box(2, 6, 12, 2, "#e8c050");
        box(2, 29, 12, 2, "#e8c050");
        box(3, 1, 10, 4, "#7a1428");
        box(5, 2, 6, 2, "#e8c050");
        return;
      }
      box(0, 1, 34, 12, "#4a0c18");
      box(1, 2, 32, 10, "#9c1f34");
      box(1, 3, 32, 3, "#c43a54");
      box(3, 2, 2, 10, "#e8c050");
      box(29, 2, 2, 10, "#e8c050");
    });
  }

  /** One of the fairies who work there. */
  private maid(step: number, hair: string): SpriteRef {
    return this.pic(`maid${step}${hair}`, 20, 24, (box) => {
      box(0, 9, 5, 7, "#cfe9f6");
      box(15, 9, 5, 7, "#cfe9f6");
      box(1, 10, 3, 5, "#f4fcff");
      box(16, 10, 3, 5, "#f4fcff");
      box(5, 2, 10, 10, "#2a2433");
      box(6, 3, 8, 8, hair);
      box(7, 7, 6, 4, "#ffe0c4");
      box(8, 8, 1, 2, "#2a2433");
      box(11, 8, 1, 2, "#2a2433");
      box(5, 1, 10, 3, "#ffffff");
      box(6, 0, 8, 1, "#ffffff");
      box(5, 12, 10, 9, "#2a2433");
      box(6, 12, 8, 8, "#3c3a5c");
      box(8, 13, 4, 7, "#ffffff");
      box(3, 13, 3, 3, "#ffe0c4");
      box(14, 13, 3, 3, "#ffe0c4");
      box(step ? 7 : 6, 21, 2, 3, "#2a2433");
      box(step ? 11 : 12, 21, 2, 3, "#2a2433");
    });
  }

  private lay(t: Laid, before: Dir, after: Dir, size = 32): void {
    const joins = (d: Dir) => after === d || before === OPPOSITE[d];
    this.solids.push({ ref: this.tile(!joins(Dir.Up), !joins(Dir.Down), !joins(Dir.Left), !joins(Dir.Right)), x: t.x, y: t.y, z: 0, w: size, h: 32, rot: 0, flat: true, bare: true });
  }

  private crew(x: number, y: number, dir: Dir, now: number, back: boolean): void {
    const side = dir === Dir.Left || dir === Dir.Right, step = Math.floor(now / 110) & 1, [dx, dy] = DELTA[dir], k = back ? 0.45 : -0.45;
    this.solids.push({ ref: this.roller(side), x, y, z: side ? 14 : 7, w: side ? 12 : 34, h: side ? 26 : 14, rot: 0, bare: true });
    for (const s of [-1, 1]) {
      const ox = side ? dx * k : s * 0.42, oy = side ? s * 0.34 : dy * k;
      this.solids.push({ ref: this.maid((step + (s > 0 ? 1 : 0)) & 1, s > 0 ? "#e8b84a" : "#7ab8d8"), x: x + ox, y: y + oy, z: 13 + ((step + (s > 0 ? 1 : 0)) & 1) * 2, w: 20, h: 24, rot: 0 });
    }
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (Math.hypot(host.me.x - ROLL.x, host.me.y - ROLL.y) < 26 && !this.walks.has(0)) {
      this.solids.push({ ref: this.roller(true), x: ROLL.x, y: ROLL.y + 0.6, z: 20, w: 18, h: 40, rot: 0 });
      this.solids.push({ ref: this.maid(0, "#e8b84a"), x: ROLL.x - 0.7, y: ROLL.y + 0.55, z: 12, w: 20, h: 24, rot: 0 });
      this.solids.push({ ref: this.maid(0, "#7ab8d8"), x: ROLL.x + 0.7, y: ROLL.y + 0.55, z: 12 + Math.max(0, Math.sin(now * 0.002) - 0.8) * 14, w: 20, h: 24, rot: 0 });
    }
    for (const [id, w] of this.walks) {
      const p = this.pose(id);
      if (!p || Math.hypot(p.x - host.me.x, p.y - host.me.y) > 24) continue;
      const ahead = this.habits.lay(p.x, p.y, w.dir, LONG, (x, y) => host.grid.isWalkable(x, y)).slice(0, Math.floor(w.long));
      const here: Laid = { x: w.tx, y: w.ty, dir: w.dir }, all = [...w.tail, here, ...ahead];
      all.forEach((t, i) => {
        const came = i > 0 ? towards(all[i - 1]!, t) : t.dir, goes = i + 1 < all.length ? towards(t, all[i + 1]!) : came;
        this.lay(t, came, goes);
      });
      const end = ahead.at(-1) ?? here, u = Math.min(1, w.long % 1 || 1), [dx, dy] = DELTA[end.dir];
      // Never a jump: they are small, and run
      const ex = end.x + dx * (0.6 + (w.long < LONG ? u * 0.4 : 0)), ey = end.y + dy * (0.6 + (w.long < LONG ? u * 0.4 : 0));
      w.hx += (ex - w.hx) * 0.35;
      w.hy += (ey - w.hy) * 0.35;
      if (!w.wrong) this.crew(w.hx, w.hy, end.dir, now, true);
      else {
        // All the way back, one tile after another
        const v = (now - w.wrong.at) / WRONG_MS, left = Math.ceil(w.wrong.tiles.length * (1 - v)), shown = w.wrong.tiles.slice(0, left);
        for (const t of shown) this.lay(t, t.dir, t.dir);
        const last = shown.at(-1) ?? here;
        this.crew(last.x, last.y, last.dir, now, true);
        this.l.words(w.wrong.line, last.x, last.y, 40);
        w.hx = p.x;
        w.hy = p.y;
      }
    }
  }
}

const OPPOSITE: Record<Dir, Dir> = { [Dir.Up]: Dir.Down, [Dir.Down]: Dir.Up, [Dir.Left]: Dir.Right, [Dir.Right]: Dir.Left };
const towards = (a: Laid, b: Laid): Dir => (Math.abs(b.x - a.x) > Math.abs(b.y - a.y) ? (b.x < a.x ? Dir.Left : Dir.Right) : b.y > a.y ? Dir.Up : Dir.Down);
