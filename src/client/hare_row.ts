/**
 * Nine rabbits and whoever they have decided to follow (`hare_row.ts`). Where they are by themselves is the server clock's
 * business. In a row, each is where the one in front was a moment ago, and does what that one did.
 */
import { along, Chore, choreAt, DOWN_SEC, GAP, Hare, hareAt, HARES, HOLE, LINE, MARCH_LEN, marchAt, ODD_ONE, sinceHole } from "../shared/hares";
import { Oops } from "../shared/household";
import { GARDEN } from "../shared/lost";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { dipAt } from "./accidents";
import { footOf, hare, HARE_H, HARE_W } from "./hare_art";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** A beat, in seconds, and how close they stand once everybody has stopped. */
const BEAT = 0.27;
const SQUEEZE = 0.55;
/** As fast as short legs go. */
const TROT = 7.5;
const HOP_SEC = 0.42;
const BOW_SEC = 0.8;
const BOW_BEAT = 0.26;

const enum Turn {
  Hop,
  Bump,
  Bow,
  Dip,
  Tumble,
}
const TURN_SEC: Readonly<Record<Turn, number>> = { [Turn.Hop]: HOP_SEC, [Turn.Bump]: 0.36, [Turn.Bow]: BOW_SEC, [Turn.Dip]: 1.95, [Turn.Tumble]: 0.7 };

interface Bunny {
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  lying: boolean;
  turn: Turn;
  turnAt: number;
  /** Lent to somebody else until then. */
  errand: { x: number; y: number; tx: number; ty: number; at: number; until: number } | null;
}

interface Row {
  order: number[];
  /** Where they have been: time, place, and how far that is from the start. */
  trail: Array<{ t: number; x: number; y: number; s: number }>;
  since: number;
  fast: number;
  /** All bowing. */
  bow: number;
}

export class HareRow implements Part {
  readonly room = GARDEN;
  readonly kinds = ["hare"] as const;
  private readonly bunnies: Bunny[] = [];
  private readonly rows = new Map<number, Row>();
  private stillAt = 0;
  private lastX = 0;
  private lastY = 0;
  private pushed = 0;
  private falling = false;
  /** In line behind Tewi. */
  private fallenIn = false;
  private against = 0;
  private marching = -1;
  private fresh = true;

  constructor(private readonly kit: Kit) {
    for (let k = 0; k < HARES; k++) this.bunnies.push({ x: 0, y: 0, dir: Dir.Down, moving: false, lying: false, turn: Turn.Hop, turnAt: -Infinity, errand: null });
  }

  reset(): void {
    this.rows.clear();
    this.fallenIn = false;
    this.fresh = true;
  }

  private row(id: number): Row {
    let r = this.rows.get(id);
    if (!r) this.rows.set(id, (r = { order: [], trail: [], since: performance.now(), fast: 0, bow: 0 }));
    return r;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    if (ev.a === Hare.Join) {
      const k = (ev.to ?? 0) % HARES;
      for (const r of this.rows.values()) {
        const i = r.order.indexOf(k);
        if (i >= 0) r.order.splice(i, 1);
      }
      const r = this.row(id);
      r.bow = 0;
      r.order.push(k);
      if (id !== 0) return;
      playSfx("step");
      if (r.order.length === 1) this.kit.once("hare", "A rabbit falls in behind you. It has decided that you know where you are going. X hops.", 5200);
      if (r.order.length === HARES) {
        host.note("hares");
        this.kit.once("nine", "All nine. Whatever you do now, you do it ten times.", 4600);
      }
      return;
    }
    const r = this.rows.get(id);
    if (!r) return;
    if (ev.a === Hare.Hop) {
      this.kit.l.hop(id, now);
      this.after(r, Turn.Hop, now);
      playSfx("boing", 0.5);
    } else if (ev.a === Hare.Bow) {
      r.bow = now;
      r.order.forEach((k, i) => this.turn(k, Turn.Bow, now + 250 + i * BOW_BEAT * 1000 + (k === ODD_ONE ? 340 : 0)));
      if (id === 0) host.toast(r.order.length === 1 ? "It bows, and goes back to work." : "They bow. One of them bows to somebody else.", 3600);
    } else this.rows.delete(id);
  }

  /** What has just happened to the one in front happens to everybody, in order. */
  copy(id: number, oops: Oops): void {
    const r = this.rows.get(id);
    if (r) this.after(r, oops === Oops.Slip ? Turn.Dip : oops === Oops.Hop ? Turn.Hop : Turn.Tumble, performance.now() + (oops === Oops.Slip ? 500 : 0));
  }

  private after(r: Row, turn: Turn, now: number): void {
    r.order.forEach((k, i) => this.turn(k, turn, now + (i + 1) * BEAT * 1000 + (k === ODD_ONE ? 210 : 0)));
  }

  private turn(k: number, turn: Turn, at: number): void {
    this.bunnies[k]!.turn = turn;
    this.bunnies[k]!.turnAt = at;
  }

  /** Rabbit `k` has something to fetch: from here to there by `until`. */
  lend(k: number, x: number, y: number, tx: number, ty: number, now: number, until: number): void {
    this.bunnies[k % HARES]!.errand = { x, y, tx, ty, at: now, until };
  }

  // ── Where everybody is ──

  private inRow(r: Row, i: number, now: number): { x: number; y: number; dir: Dir; moving: boolean } | null {
    const { trail } = r;
    const head = trail.at(-1);
    if (!head) return null;
    const t = now - (i + 1) * BEAT * 1000;
    let j = trail.length - 1;
    while (j > 0 && trail[j]!.t > t) j--;
    const a = trail[j]!, b = trail[Math.min(trail.length - 1, j + 1)]!;
    const u = b.t > a.t ? Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))) : 0;
    const s = Math.min(a.s + (b.s - a.s) * u, head.s - (i + 1) * SQUEEZE);
    j = trail.length - 1;
    while (j > 0 && trail[j]!.s > s) j--;
    const p = trail[j]!, q = trail[Math.min(trail.length - 1, j + 1)]!;
    const v = q.s > p.s ? Math.max(0, Math.min(1, (s - p.s) / (q.s - p.s))) : 0;
    const dx = q.x - p.x, dy = q.y - p.y;
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
    return { x: p.x + dx * v, y: p.y + dy * v, dir, moving: false };
  }

  private follow(id: number, r: Row, now: number): void {
    const p = this.kit.l.where(id);
    if (!p) return void this.rows.delete(id);
    const last = r.trail.at(-1);
    const d = last ? Math.hypot(p.x - last.x, p.y - last.y) : 0;
    if (!last || d > 4) r.trail = [{ t: now, x: p.x - 0.01, y: p.y + 0.01, s: 0 }, { t: now + 1, x: p.x, y: p.y, s: 0.01 }];
    else if (d > 0.04) {
      r.trail.push({ t: now, x: p.x, y: p.y, s: last.s + d });
      if (d / Math.max(0.008, (now - last.t) / 1000) > 2.4) r.fast ||= now;
    } else if (now - last.t > 130) {
      // Stopped dead, and they are still coming
      if (r.fast > 0 && now - r.fast > 700 && r.order.length > 1) this.concertina(id, r, now);
      r.fast = 0;
    }
    while (r.trail.length > 2 && now - r.trail[1]!.t > 6000 && r.trail.at(-1)!.s - r.trail[1]!.s > HARES * SQUEEZE + 1) r.trail.shift();
    if (r.bow && now - r.bow > 900 + r.order.length * BOW_BEAT * 1000 + BOW_SEC * 1000) this.rows.delete(id);
  }

  private concertina(id: number, r: Row, now: number): void {
    r.order.forEach((k, i) => this.turn(k, Turn.Bump, now + 60 + i * 85));
    if (id !== 0 || r.order.length < 4) return;
    window.setTimeout(() => {
      this.pushed = performance.now() + 420;
      this.falling = true;
      playSfx("boing");
      this.kit.once("stop", "You stopped. They did not.", 3000);
    }, 60 + r.order.length * 85);
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    const clock = host.clockSec(now);
    if (Math.hypot(me.x - this.lastX, me.y - this.lastY) > 0.02) this.stillAt = now;
    this.lastX = me.x;
    this.lastY = me.y;
    for (const [id, r] of this.rows) this.follow(id, r, now);
    // The feet have to know about it first
    if (this.falling && this.pushed - now < 380) {
      this.falling = false;
      const [dx, dy] = [[0, -1], [-1, 0], [1, 0], [0, 1]][me.dir]!;
      host.shove(dx! * 5, dy! * 5);
    }
    this.march(clock, dt);
    const busy = new Map<number, { x: number; y: number; dir: Dir; moving: boolean; lying: boolean }>();
    for (const r of this.rows.values()) r.order.forEach((k, i) => {
      const at = this.inRow(r, i, now);
      if (at) busy.set(k, { ...at, lying: false });
    });
    this.bunnies.forEach((b, k) => {
      const e = b.errand;
      if (e && now >= e.until + 400) b.errand = null;
      const to = b.errand ? this.running(b.errand, now) : (busy.get(k) ?? hareAt(k, clock));
      const dx = to.x - b.x, dy = to.y - b.y, d = Math.hypot(dx, dy);
      const go = this.fresh || b.errand ? d : Math.min(d, TROT * dt);
      if (d > 0.001) {
        b.x += (dx / d) * go;
        b.y += (dy / d) * go;
      }
      const running = go > 0.012;
      b.moving = running || to.moving;
      b.lying = to.lying && d < 0.3;
      b.dir = d > 0.35 ? (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down) : to.dir;
      // Looking the other way, on principle
      if (k === ODD_ONE && !b.moving && busy.has(k)) b.dir = Dir.Down;
    });
    this.fresh = false;
  }

  private running(e: NonNullable<Bunny["errand"]>, now: number): { x: number; y: number; dir: Dir; moving: boolean; lying: boolean } {
    const u = Math.min(1, (now - e.at) / Math.max(1, e.until - e.at));
    return { x: e.x + (e.tx - e.x) * u, y: e.y + (e.ty - e.y) * u, dir: Math.abs(e.tx - e.x) > Math.abs(e.ty - e.y) ? (e.tx > e.x ? Dir.Right : Dir.Left) : e.ty > e.y ? Dir.Up : Dir.Down, moving: u < 1, lying: false };
  }

  // ── Behind Tewi ──

  private march(clock: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    const m = marchAt(clock);
    if (!m) {
      this.fallenIn = false;
      return;
    }
    if (this.marching !== m.n) {
      this.marching = m.n;
      if (m.s < 4) {
        playSfx("coin");
        this.kit.once("tewi", "Tewi whistles, and they are all behind her at once. They were never yours. X falls in.", 5200);
      }
    }
    if (!this.fallenIn) return;
    const behind = (HARES + 1 + (host.myId() % 3)) * GAP;
    const to = along(m.s - behind);
    const dx = to.x - me.x, dy = to.y - me.y, d = Math.hypot(dx, dy);
    if (sinceHole(m.s, behind) >= 0) {
      this.fallenIn = false;
      if (d < 1.6) {
        host.note("hole");
        host.send({ k: "oops", x: me.x, y: me.y, a: Oops.Fall });
      }
      return;
    }
    const want = host.intent();
    this.against = Math.hypot(want.x, want.y) > 0.3 && want.x * dx + want.y * dy < 0.2 * d ? this.against + dt : 0;
    if (d > 6 || this.against > 0.35) {
      this.fallenIn = false;
      host.toast("You step out of line. Nobody has ever done that before.", 3000);
    } else if (d > 0.35) host.tug((dx / d) * Math.min(60, d * 34) * dt, (dy / d) * Math.min(60, d * 34) * dt, true);
  }

  footing(): boolean {
    return this.fallenIn || performance.now() < this.pushed;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    if (this.fallenIn) return { rank: 3, label: "Step out of line", run: () => void (this.fallenIn = false) };
    const m = marchAt(host.clockSec(now));
    if (m && m.s > 1 && m.s < MARCH_LEN && this.bunnies.some((b) => Math.hypot(b.x - me.x, b.y - me.y) < 2)) return { rank: 3, label: "Fall in", run: () => {
      this.fallenIn = true;
      this.against = 0;
      host.toast("You are at the back. Nobody at the back has ever asked where this is going.", 4200);
    } };
    const r = this.rows.get(0);
    if (!r || r.bow || r.order.length === 0) return null;
    const send = (a: Hare) => () => host.send({ k: "hare", x: me.x, y: me.y, a });
    return now - this.stillAt > 900 ? { rank: 6, label: "Dismissed", run: send(Hare.Bow) } : { rank: 6, label: "Hop", run: send(Hare.Hop) };
  }

  slip(): string | null {
    if (this.fallenIn) return "Left, right, left";
    const n = this.rows.get(0)?.order.length ?? 0;
    return n > 1 && !this.rows.get(0)!.bow ? `${n} behind you` : null;
  }

  // ── Pictures ──

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const clock = l.host.clockSec(now);
    const { chore } = choreAt(clock);
    const m = marchAt(clock);
    if (chore === Chore.Wash) this.washing(now, solids);
    if (m) this.lead(m.s, solids);
    const beat = (now * 0.0016) % 2;
    this.bunnies.forEach((b, k) => {
      const sec = (now - b.turnAt) / 1000;
      const on = sec >= 0 && sec < TURN_SEC[b.turn] ? b.turn : -1;
      const fell = m && !b.errand ? sinceHole(m.s, (k + 1) * GAP) : -1;
      if (fell >= 0 && fell < DOWN_SEC) {
        const ears = { ...hare(k, Dir.Down, 0), h: 16 };
        solids.push({ ref: ears, x: HOLE.x + ((k % 3) - 1) * 0.38, y: HOLE.y + (k < 3 ? 0.18 : k < 6 ? 0 : -0.14), z: 6 + Math.max(0, Math.sin(now * 0.008 + k * 2)) * 3, w: HARE_W, h: 16, rot: 0, bare: true });
        return;
      }
      let { x, y } = b;
      let z = 0, rot = 0, tall = 1;
      if (on === Turn.Hop) {
        const u = sec / HOP_SEC;
        z = 60 * u * (1 - u) * (k === ODD_ONE ? 1.7 : 1);
        if (k === ODD_ONE) rot = Math.sin(u * Math.PI) * 0.5;
      } else if (on === Turn.Bump) {
        const u = sec / TURN_SEC[Turn.Bump];
        z = 26 * u * (1 - u);
        tall = 1 - 0.3 * Math.sin(u * Math.PI);
      } else if (on === Turn.Bow) tall = 1 - 0.34 * Math.sin((sec / BOW_SEC) * Math.PI);
      else if (on === Turn.Tumble) {
        const u = sec / TURN_SEC[Turn.Tumble];
        z = 50 * u * (1 - u);
        rot = u * Math.PI * 2;
      } else if (on === Turn.Dip) {
        const at = dipAt(sec);
        if (!at) return;
        ({ x, y, z, rot } = at);
      }
      const chores = on < 0 && !this.taken(k) && !b.errand && !m;
      if (b.lying && on < 0) {
        solids.push({ ref: hare(k, Dir.Down, 0), x, y, z: 8, w: HARE_W, h: HARE_H, rot: Math.PI / 2 });
        const u = (now * 0.0004 + k * 0.23) % 1;
        l.board(this.kit.zed, x - 0.3 + u * 0.3, y, 16 + u * 16, 6, 6, 0, 1 - u);
        return;
      }
      if (chores) {
        if (k >= 7 && !b.moving && chore !== Chore.Moon && chore !== Chore.Nap) {
          const up = Math.max(0, Math.sin((beat - (k - 7)) * Math.PI));
          z = up * 5;
          const s = k === 7 ? 1 : -1;
          l.board(this.mallet, x + s * 0.36, y, 16 + z + up * 10, 16, 20, s * (0.9 - up * 1.4));
        } else if (chore === Chore.Wash && k < 4 && !b.moving) z = Math.max(0, Math.sin(now * 0.005 + k * 1.7)) * 7;
        else if ((chore === Chore.Rake || chore === Chore.Wash) && b.moving) l.board(this.rake, x + (b.dir === Dir.Right ? -0.42 : 0.42), y, 9, 7, 26, (b.dir === Dir.Right ? 1 : -1) * 0.8);
      }
      const ref = hare(k, b.dir, footOf(b.moving, now, k));
      solids.push({ ref, x, y, z: HARE_H / 2 * tall + z - 1, w: HARE_W, h: HARE_H * tall, rot });
    });
    if (chore === Chore.Moon) solids.push({ ref: this.dango, x: 19.5, y: 17.7, z: 11, w: 20, h: 22, rot: 0 });
  }

  private taken(k: number): boolean {
    for (const r of this.rows.values()) if (r.order.includes(k)) return true;
    return false;
  }

  private lead(s: number, solids: Solid[]): void {
    const { l } = this.kit;
    const at = along(s);
    const past = (s - MARCH_LEN) / 2;
    const step = Math.max(0, Math.min(1, past * 2));
    if (past > 14) return;
    l.standing("characters/tewi.png", at.x - step * 1.3, at.y + step * 0.4, 0, past > 0 ? Dir.Right : at.dir, 1, past < 0.5);
    if (past > 2 && past < 7) l.words(past < 4.5 ? "Mind the hole." : "I did say.", at.x - 1.3, at.y + 0.4, 40);
    if (past > -0.4) solids.push({ ref: this.kit.pit, x: HOLE.x, y: HOLE.y, z: 0, w: 46, h: 22, rot: 0, flat: true });
  }

  private washing(now: number, solids: Solid[]): void {
    const pole = this.kit.ref("pole", 4, 46, (box) => {
      box(0, 0, 4, 46, "#5e7440");
      box(1, 0, 1, 46, "#a3b860");
      for (let y = 8; y < 46; y += 12) box(0, y, 4, 1, "#3f5230");
    });
    for (const x of [LINE.x0, LINE.x1]) solids.push({ ref: pole, x, y: LINE.y, z: 22, w: 4, h: 46, rot: 0 });
    const tones = ["#f6f2ea", "#a9c8ea", "#f0a2b4", "#f6f2ea", "#f2d79a", "#d8d2f0"];
    tones.forEach((c, i) => {
      const ref = this.kit.ref(`sheet${i}`, 22, 26, (box) => {
        box(0, 0, 22, 25, c);
        box(0, 0, 22, 2, "#c8c4bc");
        for (let x = 4; x < 22; x += 6) box(x, 3, 1, 20, "#00000018");
        box(3, 0, 2, 4, "#8a6848");
        box(17, 0, 2, 4, "#8a6848");
      });
      solids.push({ ref, x: LINE.x0 + 0.55 + i * 0.78, y: LINE.y, z: 30, w: 22, h: 26, rot: Math.sin(now * 0.0016 + i * 0.8) * 0.1, bare: true });
    });
    solids.push({ ref: this.kit.ref("cord", 160, 2, (box) => box(0, 0, 160, 1, "#6a5a48")), x: (LINE.x0 + LINE.x1) / 2, y: LINE.y, z: 43, w: 160, h: 2, rot: 0, bare: true });
  }

  private get mallet(): SpriteRef {
    return this.kit.ref("mallet", 16, 20, (box) => {
      box(7, 4, 3, 16, "#8a6848");
      box(1, 0, 14, 8, "#a67c58");
      box(1, 0, 14, 2, "#c89c74");
      box(1, 6, 14, 2, "#7c5840");
    });
  }
  private get rake(): SpriteRef {
    return this.kit.ref("rake", 7, 26, (box) => {
      box(3, 0, 1, 24, "#a8885c");
      box(0, 23, 7, 1, "#6e5038");
      for (const x of [0, 2, 4, 6]) box(x, 24, 1, 2, "#6e5038");
    });
  }
  /** For the moon. Nobody has touched it. Somebody has touched it. */
  private get dango(): SpriteRef {
    return this.kit.ref("dango", 20, 22, (box) => {
      box(2, 14, 16, 3, "#e0c08c");
      box(4, 17, 12, 5, "#c89c64");
      for (const [x, y] of [[3, 9], [8, 9], [13, 9], [5, 5], [10, 5]] as const) {
        box(x, y, 5, 5, "#fffaf0");
        box(x + 1, y + 4, 4, 1, "#d8d0c4");
      }
    });
  }
}
