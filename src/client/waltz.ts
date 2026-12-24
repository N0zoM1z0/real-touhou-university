/** The waltz that gets faster (`waltz.ts`, rules in `shared/waltz.ts`): the ring, the band, and the window. */
import { hash } from "../shared/field";
import { BALLROOM, PANE } from "../shared/mansion";
import { orbAt } from "../shared/orb";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { BROKEN_SEC, CLOCK, CLOCK_REACH, DASH_SEC, DEEP, GAP_SEC, GATHER_SEC, HOT_SEC, housemate, JOIN_REACH, order, OUT_SEC, RING, ringAt, turned, Waltz, whirl, WINDOW } from "../shared/waltz";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import { koakuma, maid, MAID_H, MAID_W } from "./maid_art";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { Band } from "./waltz_band";

/** The house, in the order in which it holds hands. A number is one of the maids. */
const CAST: ReadonlyArray<string | number> = ["remilia", 1, "sakuya", 3, "meiling", "koakuma", "patchouli", 5, "orb"];
export const ORB_K = CAST.indexOf("orb");
const WALL_Y = DEEP - 4.6;
const PANE_PY = 74;
const footOf = (y: number): number => (DEEP - 0.5 - y) * 32 + 14;
const zAt = (py: number, y: number): number => footOf(y) - py;
const LAND_MS = 620;
const STAND = [8.1, 9.4, 10.7, 12] as const;

const FLAN = ["One two three! One two three!", "Is this fast? This isn't FAST.", "Nobody told me they were slow!", "FASTER!", "ONETWOTHREEONETWOTHREE", "I can't feel my wings!"];
const HOUSE_SAYS: ReadonlyArray<readonly [k: number, text: string]> = [[0, "One leads, of course."], [6, "*cough* I am only here to turn the page."], [2, "My lady, the tempo."], [4, "I'm awake! I'm awake!"], [0, "Flan. FLAN."], [6, "*wheeze*"], [3, "My cap!"], [2, "I could stop time. I am choosing not to."]];

/** Anybody of the house, by place in the ring. */
export function housePic(kit: Kit, k: number, dir: Dir, step: number): { ref: SpriteRef; w: number; h: number } | null {
  const who = CAST[k]!;
  if (who === "orb") return { ref: orbRef(kit), w: 38, h: 38 };
  if (typeof who === "number") return { ref: maid(who, dir, step), w: MAID_W, h: MAID_H };
  if (who === "koakuma") return { ref: koakuma(dir, step), w: MAID_W, h: MAID_H };
  const ref = slice(kit.l, `characters/${who}.png`, dir, step);
  return ref && { ref, w: 32, h: 32 };
}

const orbRef = (kit: Kit): SpriteRef => kit.ref("orb", 38, 38, (box) => {
  for (let y = 0; y < 38; y++) {
    const s = Math.sqrt(Math.max(0, 1 - ((y - 18.5) / 19) ** 2)) * 19;
    box(19 - s, y, s * 2, 1, "#07030b");
  }
  for (const x of [10, 23]) {
    box(x, 14, 5, 7, "#ff3a4a");
    box(x + 2, 16, 2, 4, "#5a0010");
  }
});

const cuts = new Map<string, SpriteRef>();
/** The shape somebody has left in a window. */
function cut(ref: SpriteRef, w: number, h: number, key: string): SpriteRef {
  let out = cuts.get(key);
  if (out) return out;
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = w + 4;
  c.height = h + 4;
  g.imageSmoothingEnabled = false;
  const stamp = (dx: number, dy: number) => g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 2 + dx, 2 + dy, w, h);
  const fill = (style: string) => {
    g.globalCompositeOperation = "source-in";
    g.fillStyle = style;
    g.fillRect(0, 0, w + 4, h + 4);
    g.globalCompositeOperation = "source-over";
  };
  for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2], [1, 1], [-1, -1]] as const) stamp(dx, dy);
  fill("#f4f8ff");
  const inner = document.createElement("canvas");
  inner.width = w + 4;
  inner.height = h + 4;
  const n = inner.getContext("2d")!;
  n.imageSmoothingEnabled = false;
  n.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 2, 2, w, h);
  n.globalCompositeOperation = "source-in";
  n.fillStyle = "#160a26";
  n.fillRect(0, 0, w + 4, h + 4);
  n.globalCompositeOperation = "source-atop";
  n.fillStyle = "#ffe8c8";
  for (let i = 0; i < 6; i++) n.fillRect(4 + hash(i, w) * (w - 6), 4 + hash(i, h + 3) * (h - 6), 1, 1);
  g.drawImage(inner, 0, 0);
  cuts.set(key, (out = { img: c, sx: 0, sy: 0, w: w + 4, h: h + 4 }));
  return out;
}

interface Spot {
  x: number;
  y: number;
  /** Where the hands are, in pixels up, and which way the feet are from there, on the screen. */
  z: number;
  dx: number;
  dy: number;
  k: number;
  dir: Dir;
  alpha: number;
}

interface Guest {
  sheet: string;
  from: { x: number; y: number };
  since: number;
}

export class WaltzView implements Part {
  readonly room = null;
  readonly kinds = ["waltz"] as const;
  /** By the number the server knows them by: the order of the ring depends on it. */
  private readonly guests = new Map<number, Guest>();
  private ring: number[] = order([]);
  private readonly parts = new Map<number, number>();
  private readonly landing = new Map<number, { x: number; y: number; z: number; at: number }>();
  private at = Infinity;
  brokeAt = Infinity;
  private by = 0;
  private crashed = 0;
  private doorAt = 0;
  private band: Band | null = null;
  private tugged = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.fresh();
    mood.scarlet = mood.spun = 0;
  }

  private fresh(): void {
    this.guests.clear();
    this.landing.clear();
    this.parts.clear();
    this.ring = order([]);
    this.at = this.brokeAt = Infinity;
    this.crashed = 0;
    this.hush();
  }

  private hush(): void {
    this.band?.stop();
    this.band = null;
  }

  private get here(): boolean {
    return this.kit.l.host.room() === BALLROOM;
  }

  private clock(now: number): number {
    return this.kit.l.host.clockSec(now);
  }

  /** Striking, dancing, or going out of the window. */
  running(now: number): boolean {
    const c = this.clock(now);
    return c >= this.at && c < this.brokeAt + OUT_SEC + 1;
  }

  /** How long the ball of dark has been getting smaller for, in seconds, or how long it still has to be away. */
  away(now: number): number {
    const c = this.clock(now);
    if (c < this.at) return 0;
    const gone = Math.min(1, (c - this.at) / 3), back = c - this.brokeAt - OUT_SEC - 14;
    return back > 0 ? Math.max(0, 1 - back / 3) : gone;
  }

  private get mine(): boolean {
    return this.guests.has(this.kit.l.host.myId());
  }

  private line(): void {
    this.ring = order([...this.guests.keys()]);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const c = this.clock(now), at = ev.at ?? c;
    switch (ev.a) {
      case Waltz.Fresh:
        return this.fresh();
      case Waltz.Strike: {
        this.fresh();
        this.at = at;
        if (c - at > 2) return;
        if (!this.here) return host.toast(!ev.id ? "Upstairs, a clock strikes twelve. Somebody is tuning a violin." : "Upstairs, a clock strikes twelve. It is nowhere near twelve. Somebody is tuning a violin.", 5200);
        playSfx("shutter");
        return host.toast(id === 0 && ev.id ? "You push the hands round to twelve. The house does not argue with its clocks." : "The clock strikes twelve. The whole house comes to dance.", 5200);
      }
      case Waltz.Join: {
        const p = l.where(id) ?? host.me;
        this.guests.set(ev.id, { sheet: this.kit.sheet(id), from: { x: p.x, y: p.y }, since: now });
        this.line();
        if (id !== 0) return;
        this.tugged = now;
        host.settle();
        return this.kit.once("join-ring", "Somebody takes your left hand, and somebody else your right. One of them is a ball of darkness, or knows one.", 4800);
      }
      case Waltz.Leave: {
        const s = this.spot(ev.id, now);
        this.guests.delete(ev.id);
        this.line();
        if (!s) return;
        this.landing.set(ev.id, { x: s.x, y: s.y, z: s.z, at: now });
        playSfx("boing");
        if (id !== 0) return;
        const dx = s.x - RING.x, dy = s.y - RING.y, d = Math.hypot(dx, dy) || 1;
        host.shove((-dy / d) * 6, (dx / d) * 6);
        return host.toast("You let go. It lets go of you as well.", 2800);
      }
      case Waltz.Break: {
        this.brokeAt = at;
        this.by = this.guests.has(ev.id) ? ev.id : 0;
        this.crashed = c > at + OUT_SEC ? this.ring.length : 0;
        if (c - at > 1) return;
        host.shake(6, 500);
        playSfx("boing");
        if (this.mine) host.note("waltz");
        return host.toast(!ev.id ? "Nobody let go. It was the cello." : id === 0 ? "You let go. You had one job, and it was somebody's hand." : `${host.nameOf(ev.id) ?? "Somebody"} has let go!`, 4200);
      }
    }
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const c = this.clock(now), t = c - this.at - GATHER_SEC;
    if (this.brokeAt < Infinity && c > this.brokeAt + BROKEN_SEC) this.fresh();
    if (!this.here) return this.hush();
    if (!this.running(now)) {
      this.hush();
      if (this.guests.size && c > this.brokeAt) this.guests.clear();
      mood.scarlet = Math.max(0, mood.scarlet - dt * 0.6);
      return;
    }
    mood.scarlet = Math.min(1, mood.scarlet + dt * 0.4);
    const end = this.brokeAt - this.at - GATHER_SEC, over = Math.max(0, t - end);
    mood.spun = over ? turned(end) + (whirl(end) * (1 - Math.exp(-over * 0.8))) / 0.8 : turned(t);
    if (over) this.hush();
    else (this.band ??= new Band((n) => this.clock(n) - this.at - GATHER_SEC)).tick(now, GATHER_SEC);
    const n = this.ring.length;
    this.ring.forEach((id, i) => {
      const want = i / n, was = this.parts.get(id);
      if (was === undefined) return void this.parts.set(id, want);
      const d = ((want - was + 1.5) % 1) - 0.5;
      this.parts.set(id, was + d * Math.min(1, dt * 5));
    });
    for (const id of this.parts.keys()) if (id >= 0 && !this.guests.has(id)) this.parts.delete(id);
    for (const [id, p] of this.landing) if (now - p.at > LAND_MS) {
      this.landing.delete(id);
      if (id === host.myId()) host.shake(3, 180);
      playSfx("land");
    }
    this.glass(c, now);
    if (!this.mine) return;
    // Out of the way of everybody's feet, which is the middle
    const dx = RING.x - host.me.x, dy = RING.y - host.me.y, d = Math.hypot(dx, dy);
    if (now - this.tugged < 1800 && d > 0.8) host.tug((dx / d) * 60 * dt, (dy / d) * 60 * dt, true);
    if (c > this.brokeAt + OUT_SEC && now > this.doorAt) {
      this.doorAt = now + 500;
      host.door(PANE);
    }
  }

  /** Each of them as they reach the window. */
  private glass(c: number, now: number): void {
    while (this.crashed < this.ring.length && c >= this.brokeAt + this.crashed * GAP_SEC + DASH_SEC) {
      const j = this.crashed++, x = this.paneX(j);
      if (j % 2 === 0) playSfx(j ? "gap" : "headbutt");
      if (j === 0) this.kit.l.host.shake(9, 420);
      const bit = this.shard;
      this.kit.l.addFx(1100, now, (u, _t, put) => {
        for (let i = 0; i < 5; i++) put(bit, x + (hash(i, j) - 0.5) * 3 * u, WALL_Y - 0.4 - u * 1.6, zAt(PANE_PY, WALL_Y) * (1 - u) + 60 * u * (1 - u), 6, 8, u * 9 + i, 1 - u * u);
      });
    }
  }

  private paneX(j: number): number {
    return WINDOW.x + ((j + 0.5) / this.ring.length - 0.5) * (WINDOW.half * 2 - 0.4);
  }

  /** Where one of them is, hands first. */
  private spot(id: number, now: number): Spot | null {
    const i = this.ring.indexOf(id);
    if (i < 0) return null;
    const n = this.ring.length, c = this.clock(now), t = c - this.at - GATHER_SEC;
    const lead = Math.max(0, this.ring.indexOf(this.by)), j = (i - lead + n) % n;
    const goes = this.brokeAt + j * GAP_SEC, tt = Math.min(t, goes - this.at - GATHER_SEC);
    const part = this.parts.get(id) ?? i / n, turn = turned(tt), w = whirl(tt);
    const p = ringAt(part, turn, n), a = part * Math.PI * 2 + turn;
    const s = Math.max(0, Math.min(1, (w - 0.8) / 2.5)), lean = s * s * (3 - 2 * s);
    const bx = Math.cos(a), by = -Math.sin(a) * 0.62;
    let dx = bx * lean, dy = 1 - lean + (by + 0.2) * lean;
    const d = Math.hypot(dx, dy) || 1;
    dx /= d;
    dy /= d;
    const mx = -Math.sin(a), my = Math.cos(a) * 0.62;
    const out: Spot = { ...p, z: 16 + lean * 34 + Math.abs(Math.sin(tt * 3 + i)) * 2 * (1 - lean), dx, dy, k: 1, dir: Math.abs(mx) > Math.abs(my) ? (mx > 0 ? Dir.Right : Dir.Left) : my > 0 ? Dir.Up : Dir.Down, alpha: 1 };
    const g = this.guests.get(id);
    if (g) {
      const u = Math.min(1, (now - g.since) / 500);
      out.x = g.from.x + (out.x - g.from.x) * u;
      out.y = g.from.y + (out.y - g.from.y) * u;
    } else {
      // In by the door, one after the other. She is here already
      const k = housemate(id), u = Math.max(0, Math.min(1, (t + GATHER_SEC - 0.6 - k * 0.3) / 4));
      const from = k === ORB_K ? orbAt(this.at) : { x: 3.5, y: DEEP - 5.6 };
      if (u <= 0) out.alpha = 0;
      if (u < 1) {
        out.dir = k === ORB_K ? Dir.Down : out.x - from.x > Math.abs(out.y - from.y) ? Dir.Right : Dir.Down;
        out.x = from.x + (out.x - from.x) * u;
        out.y = from.y + (out.y - from.y) * u;
      }
    }
    if (c <= goes) return out;
    const u = (c - goes) / DASH_SEC;
    if (u < 1) {
      const e = u * u, tx = this.paneX(j), z = zAt(PANE_PY, WALL_Y);
      const sx = (tx - out.x) * 32, sy = footOf(WALL_Y) - z - (footOf(out.y) - out.z), far = Math.hypot(sx, sy) || 1;
      out.dx = -sx / far;
      out.dy = -sy / far;
      out.x += (tx - out.x) * e;
      out.y += (WALL_Y - out.y) * e;
      out.z += (z - out.z) * e;
      return out;
    }
    // And away over the water
    const v = (u - 1) / 3;
    if (v >= 1) return null;
    return { x: this.paneX(j) + (RING.x - this.paneX(j)) * v * 0.6, y: WALL_Y, z: zAt(PANE_PY - Math.sin(v * 2.4) * 26, WALL_Y), dx: 0, dy: 1, k: 0.85 * (1 - v) + 0.08, dir: Dir.Up, alpha: 1 };
  }

  private pic(id: number, dir: Dir, step: number): { ref: SpriteRef; w: number; h: number } | null {
    if (id < 0) return housePic(this.kit, housemate(id), dir, step);
    const g = this.guests.get(id), ref = g ? slice(this.kit.l, g.sheet, dir, step) : null;
    return ref && { ref, w: 32, h: 32 };
  }

  draw(now: number, solids: Solid[]): void {
    if (!this.here) return;
    const { l } = this.kit;
    const c = this.clock(now), t = c - this.at - GATHER_SEC;
    this.players(now, t, solids);
    if (c >= this.at && c < this.brokeAt + BROKEN_SEC) this.holes(solids);
    if (!this.running(now)) {
      for (const [id] of this.landing) this.landing.delete(id);
      return;
    }
    const spots = this.ring.map((id) => this.spot(id, now)), step = 1 + (Math.floor(now / Math.max(60, 190 - whirl(t) * 30)) & 1);
    spots.forEach((s, i) => {
      if (!s || s.alpha === 0) return;
      const p = this.pic(this.ring[i]!, s.dir, s.k < 0.9 ? 1 : step);
      if (!p) return;
      solids.push({ ref: p.ref, x: s.x + (s.dx * 13 * s.k) / 32, y: s.y, z: s.z + (1 - s.dy) * 12 * s.k, w: p.w * s.k, h: p.h * s.k, rot: housemate(this.ring[i]!) === ORB_K ? 0 : -Math.atan2(s.dx, s.dy), bare: s.k < 1 || s.y > WALL_Y - 0.6, alpha: s.alpha });
    });
    if (t > -1.6 && c < this.brokeAt) spots.forEach((s, i) => {
      const o = spots[(i + 1) % spots.length];
      if (!s || !o || !s.alpha || !o.alpha) return;
      const ax = s.x * 32, ay = footOf(s.y) - s.z - (1 - s.dy) * 12, bx = o.x * 32, by = footOf(o.y) - o.z - (1 - o.dy) * 12, y = Math.max(s.y, o.y) + 0.03;
      const far = Math.hypot(bx - ax, by - ay) - 14;
      if (far > 4 && far < 96) solids.push({ ref: this.arms, x: (ax + bx) / 64, y, z: zAt((ay + by) / 2, y), w: 5, h: far, rot: -Math.atan2(bx - ax, by - ay), bare: true });
    });
    for (const [id, p] of this.landing) {
      const u = Math.min(1, (now - p.at) / LAND_MS), to = l.where(id === l.host.myId() ? 0 : id), ref = slice(l, this.kit.sheet(id === l.host.myId() ? 0 : id), Dir.Down, 1);
      if (to && ref) solids.push({ ref, x: p.x + (to.x - p.x) * u, y: p.y + (to.y - p.y) * u, z: 16 + p.z * (1 - u) + 150 * u * (1 - u), w: 32, h: 32, rot: u * Math.PI * 6 });
    }
    this.chat(t, spots);
  }

  private chat(t: number, spots: ReadonlyArray<Spot | null>): void {
    if (t < 0 || this.brokeAt < Infinity) return;
    const { l } = this.kit;
    const n = Math.floor(t / 3.2), into = t - n * 3.2;
    if (into > 2.5) return;
    const [k, text] = HOUSE_SAYS[n % HOUSE_SAYS.length]!, s = spots[this.ring.indexOf(housemate(k))];
    if (s) l.words(text, s.x, s.y, s.z + 24);
  }

  /** Four of a kind. When nobody is dancing there are only the instruments. */
  private players(now: number, t: number, solids: Solid[]): void {
    const { l } = this.kit;
    const on = this.running(now), sheet = "characters/flandre.png", y = DEEP - 6.8;
    const rate = Math.max(1.4, whirl(t) * 2.6), saw = Math.sin(now * 0.004 * rate);
    STAND.forEach((x, k) => {
      const here = on && t > -5 + k * 0.4 && this.clock(now) < this.brokeAt + 1.2 + k * 0.2;
      if (here) {
        const ref = slice(l, sheet, Dir.Down, 1), hop = t > 0 ? Math.abs(Math.sin(now * 0.004 * rate + k)) * 4 : 0;
        if (ref) solids.push({ ref, x, y, z: 16 + hop, w: 32, h: 32, rot: t > 0 ? saw * 0.08 : 0 });
        solids.push({ ref: this.tool(k), x: x + (k === 1 ? 0.3 : 0.1), y: y - 0.05, z: k === 1 ? 15 : 13 + hop, w: 24, h: 26, rot: k === 0 ? 0.3 + saw * 0.1 : 0, bare: true });
        if (k !== 3) solids.push({ ref: this.stick, x: x + 0.1 + (saw * (k === 2 ? 2 : 8)) / 32, y: y - 0.06, z: (k === 2 ? 20 : 14) + (k === 2 ? saw * 4 : 0), w: 22, h: 2, rot: k === 2 ? 0.7 : 0.25, bare: true });
        if (t > HOT_SEC - 3 && k < 2) solids.push({ ref: this.puff, x: x + 0.2 + Math.sin(now * 0.01 + k) * 0.1, y: y - 0.08, z: 30 + ((now * 0.03 + k * 9) % 16), w: 9, h: 7, rot: 0, bare: true, alpha: 0.6 });
      } else solids.push({ ref: this.tool(k), x, y, z: 12, w: 24, h: 26, rot: k === 1 ? -0.2 : 0 });
    });
    if (!on || this.brokeAt < Infinity) return;
    if (t < 0 && t > -3) l.words("Ready? I've never done this!", STAND[1], y, 34);
    const n = Math.floor(t / 4.5);
    if (t > 0 && t - n * 4.5 < 3) l.words(FLAN[Math.min(FLAN.length - 1, n)]!, STAND[(n * 3) % 4]!, y, 34);
  }

  private holes(solids: Solid[]): void {
    const n = this.ring.length, lead = Math.max(0, this.ring.indexOf(this.by));
    for (let j = 0; j < Math.min(this.crashed, n); j++) {
      const id = this.ring[(lead + j) % n]!;
      const p = this.pic(id, Dir.Up, 1) ?? { ref: maid(j, Dir.Up, 1), w: MAID_W, h: MAID_H };
      const key = id < 0 ? `h${id}` : `g${this.guests.get(id)?.sheet ?? "gone"}`;
      solids.push({ ref: cut(p.ref, p.w, p.h, key), x: this.paneX(j), y: WALL_Y + 0.3, z: zAt(PANE_PY + (hash(j, 6) - 0.5) * 26, WALL_Y + 0.3), w: p.w + 4, h: p.h + 4, rot: (hash(j, 7) - 0.5) * 0.9, bare: true });
    }
  }

  act(now: number): Act | null {
    if (!this.here) return null;
    const { host } = this.kit.l;
    const { me } = host;
    const c = this.clock(now), send = (a: Waltz) => () => host.send({ k: "waltz", x: me.x, y: me.y, a });
    if (this.running(now)) {
      if (c > this.brokeAt) return null;
      if (this.mine) return { rank: 0, label: "Let go", run: send(Waltz.Leave) };
      return Math.hypot(me.x - RING.x, me.y - RING.y) < JOIN_REACH ? { rank: 0, label: "Join hands", run: send(Waltz.Join) } : null;
    }
    if (c < this.brokeAt + BROKEN_SEC && c > this.brokeAt && Math.abs(me.x - WINDOW.x) <= WINDOW.half + 0.6 && me.y > WINDOW.y - 1.3) return { rank: 3, label: "Leave by the window", run: () => host.door(PANE) };
    if (Math.hypot(me.x - CLOCK.x, me.y - CLOCK.y) <= CLOCK_REACH) return { rank: 3, label: "Push the hands to twelve", run: send(Waltz.Strike) };
    return null;
  }

  slip(now: number): string | null {
    if (!this.here || !this.running(now) || this.clock(now) > this.brokeAt) return null;
    const t = this.clock(now) - this.at - GATHER_SEC;
    if (t < 0) return `The waltz begins in ${Math.ceil(-t)}`;
    return t > HOT_SEC && this.mine ? "Whatever happens, do not let go" : null;
  }

  footing(): boolean {
    return this.here && this.mine;
  }

  holds(now: number): boolean {
    if (!this.here || !this.mine) return false;
    const { me } = this.kit.l.host;
    return now - this.tugged >= 1800 || Math.hypot(RING.x - me.x, RING.y - me.y) <= 0.8;
  }

  /** Where they are all going. */
  look(): number {
    const now = performance.now();
    return !this.here || !this.mine || !this.running(now) ? 0 : this.clock(now) > this.brokeAt - 0.3 ? 178 : 112;
  }

  hides(id: number): boolean {
    if (!this.here) return false;
    const raw = id === 0 ? this.kit.l.host.myId() : id;
    return this.guests.has(raw) || this.landing.has(raw);
  }

  private get arms(): SpriteRef {
    return this.kit.ref("arms", 4, 32, (box) => {
      box(0, 0, 4, 32, "#24110f");
      box(1, 0, 2, 32, "#fbe0cc");
      box(1, 0, 2, 10, "#c23a50");
      box(1, 22, 2, 10, "#c23a50");
    });
  }

  private get shard(): SpriteRef {
    return this.kit.ref("shard", 6, 8, (box) => {
      for (let i = 0; i < 8; i++) box(Math.floor(i / 3), i, 6 - Math.floor(i * 0.7), 1, i < 3 ? "#ffffff" : "#ff9aa8");
    });
  }

  private get puff(): SpriteRef {
    return this.kit.ref("smoke", 9, 7, (box) => {
      box(2, 0, 5, 7, "#e8dce4");
      box(0, 2, 9, 4, "#e8dce4");
    });
  }

  private get stick(): SpriteRef {
    return this.kit.ref("bow", 22, 2, (box) => {
      box(0, 0, 22, 1, "#fff4e0");
      box(0, 1, 22, 1, "#532b20");
    });
  }

  /** Violin, cello, drum and triangle. */
  private tool(k: number): SpriteRef {
    return this.kit.ref(`tool${k}`, 24, 26, (box) => {
      const fiddle = (x: number, y: number, s: number) => {
        box(x + 2 * s, y - 6 * s, s, 7 * s, "#3a1d18");
        box(x, y, 5 * s, 9 * s, "#24110f");
        box(x + 1, y + 1, 5 * s - 2, 9 * s - 2, "#b4602c");
        box(x + 1, y + 1, s, 9 * s - 2, "#e09a50");
        box(x, y + 4 * s, 1, s, "#e09a50");
        box(x + 2 * s, y + 1, 1, 8 * s, "#fff0b8");
      };
      if (k === 0) fiddle(8, 10, 1.6);
      else if (k === 1) fiddle(6, 12, 2.2 * 0.7);
      else if (k === 2) {
        box(2, 12, 20, 13, "#24110f");
        box(3, 13, 18, 11, "#a02238");
        for (let x = 4; x < 20; x += 5) box(x, 14, 2, 9, "#f5cf6e");
        box(1, 10, 22, 4, "#24110f");
        box(2, 10, 20, 3, "#fff4e0");
      } else {
        for (let i = 0; i < 12; i++) {
          box(12 - i * 0.7, 8 + i, 2, 1, "#b4c0d0");
          box(12 + i * 0.7, 8 + i, 2, 1, "#eef4fa");
        }
        box(4, 20, 18, 2, "#b4c0d0");
        box(12, 2, 1, 6, "#3a1d18");
      }
    });
  }
}
