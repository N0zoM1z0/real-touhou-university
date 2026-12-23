/** The floor of the corridor (`floors.ts`, rules in `shared/cloth.ts`): on all fours, at speed, and what is in the way. */
import { boardAt, BOARDS, CAKE, cakeAt, MEND_MS, Mop, nearest, ROW0, ROWS, SHINE_MS, VASE_Y, VASES } from "../shared/cloth";
import { CORRIDOR, PERIOD } from "../shared/moon";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { footOf, hare, HARE_H, HARE_W } from "./hare_art";
import type { Act, Kit, Part } from "./house";
import { mood } from "./interiorart/mood";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Rabbits who come along with a cloth of their own. */
const PACK = 3;
const PILE_SEC = 3;
const FAST = 3.4;
const LIFT_MS = 3600;
const LAPS = ["You recognise this vase. You recognise this shine.", "Your own work, coming towards you at speed.", "It would be a very good floor, if one could stand on it."];
const WHEE = ["Out of the way!", "I can't STOP!", "Is this the same door?", "It's so CLEAN!"];

interface Mopper {
  trail: Array<{ t: number; x: number; y: number }>;
  dir: Dir;
  speed: number;
}

export class Floors implements Part {
  readonly room = CORRIDOR;
  readonly kinds = ["cloth"] as const;
  private readonly mops = new Map<number, Mopper>();
  /** Who is sitting on whose back, until when. */
  private readonly aboard = new Map<number, { on: number; until: number }>();
  private readonly buckets = new Set<number>();
  private readonly piles: Array<{ x: number; y: number; at: number; k: number }> = [];
  private cakeGone = -1;
  private gone = 0;
  private crashedAt = 0;
  private lifts = 0;
  private lastX = 0;
  private travelled = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.mops.clear();
    this.aboard.clear();
    this.buckets.clear();
    this.piles.length = 0;
    mood.shine.fill(0);
    mood.broken.fill(0);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0;
    switch (ev.a) {
      case Mop.On:
        this.mops.set(id, { trail: [], dir: Dir.Right, speed: 0 });
        if (id !== 0) return;
        this.travelled = 0;
        this.gone = 0;
        playSfx("step");
        this.kit.once("cloth", "Hands on the cloth, backside in the air. Left or right to charge. X lets go, for what that is worth.", 5600);
        return;
      case Mop.Off:
        this.mops.delete(id);
        for (const [who, a] of this.aboard) if (a.on === id || who === id) this.aboard.delete(who);
        return;
      case Mop.Shine:
        if (to >= 0 && to < BOARDS) mood.shine[to] = now + SHINE_MS;
        return;
      case Mop.Row:
        for (let x = 0; x < PERIOD; x++) if (((ev.tx ?? 0) >>> x) & 1) mood.shine[to * PERIOD + x] = now + SHINE_MS * 0.6;
        return;
      case Mop.Crash:
        return this.crash(ev, id, to, now);
      case Mop.Aboard: {
        const on = to === host.myId() ? 0 : to;
        this.aboard.set(id, { on, until: now + LIFT_MS });
        l.hop(id, now);
        playSfx("boing");
        if (id === 0) this.kit.once("aboard", "Somebody very low and very fast. You are now sitting on them. X climbs down.", 4200);
        else if (on === 0) this.kit.once("carrying", "You have collected somebody. They are not helping.", 3600);
        return;
      }
      case Mop.Bucket:
        this.buckets.add(id);
        return;
      case Mop.Down:
        this.buckets.delete(id);
    }
  }

  private crash(ev: ToyEvent, id: number, to: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const mop = this.mops.get(id);
    this.mops.delete(id);
    if (to < VASES.length) mood.broken[to] = now + MEND_MS;
    else if (to === CAKE) this.cakeGone = cakeAt(host.clockSec(now))?.n ?? -1;
    // Told on the way in: it happened before our time
    if (ev.id === 0) return;
    const at = l.where(id) ?? { x: ev.x, y: ROW0 + 1 };
    const heading = mop?.dir === Dir.Left ? -1 : 1;
    l.hop(id, now);
    l.spin(id, now + 700);
    const bits = to === CAKE ? [this.crumb] : [this.shard, this.flower];
    const count = to === CAKE ? 20 : 15;
    l.addFx(1300, now, (u, sec, put) => {
      for (let i = 0; i < count; i++) {
        const a = i * 2.4;
        const s = to === CAKE ? 9 : 6;
        put(bits[i % bits.length]!, at.x + heading * u * (1 + (i % 4) * 0.5) + Math.cos(a) * u, at.y + Math.sin(a) * u * 0.5, 12 + 170 * u * (1 - u) * (0.5 + (i % 3) * 0.3), s, s, sec * 9 + a, 1 - u ** 4);
      }
    });
    playSfx(to === CAKE ? "splash" : "land");
    // Those behind were also going rather fast
    if (mop) for (let k = 0; k < PACK; k++) this.piles.push({ x: at.x - heading * 0.5, y: at.y, at: now + 160 + k * 170, k });
    if (this.piles.length > 12) this.piles.splice(0, this.piles.length - 12);
    if (id !== 0) return;
    host.shake(6, 320);
    host.shove(-heading * 3, 0);
    host.note("cloth");
    host.toast(to === CAKE ? "It was one very long rice cake. It is now a great many short ones, and you are wearing several." : ["It was from the Tang dynasty. So was the last one.", "It is all right. There is another one round the corner. There is always another one round the corner."][to % 2]!, 4600);
  }

  // ── Every frame ──

  tick(now: number, dt: number): void {
    const { l } = this.kit;
    const { host } = l;
    const { me } = host;
    for (const [id, m] of this.mops) {
      const p = l.where(id);
      if (!p) {
        this.mops.delete(id);
        continue;
      }
      const last = m.trail.at(-1);
      // Round again. Nobody saw anything
      if (last && Math.abs(p.x - last.x) > PERIOD / 2) for (const q of m.trail) q.x += Math.sign(p.x - last.x) * PERIOD;
      const sec = last ? Math.max(0.004, (now - last.t) / 1000) : 0;
      if (last && sec < 0.03) continue;
      const vx = last ? (p.x - last.x) / sec : 0;
      m.speed += (Math.min(12, Math.abs(vx)) - m.speed) * 0.4;
      if (Math.abs(vx) > 0.6) m.dir = vx > 0 ? Dir.Right : Dir.Left;
      m.trail.push({ t: now, x: p.x, y: p.y });
      if (m.trail.length > 60) m.trail.shift();
    }
    for (const [id, a] of this.aboard) if (now > a.until || !this.mops.has(a.on)) {
      this.aboard.delete(id);
      l.hop(id, now);
    }
    while (this.piles.length && now - this.piles[0]!.at > PILE_SEC * 1000) this.piles.shift();
    const dx = me.x - this.lastX;
    this.lastX = me.x;
    const mine = this.mops.get(0);
    if (mine) this.charge(mine, dx, now, dt);
    else if (this.aboard.has(0)) this.carried(dt);
    else this.scooped(now);
  }

  private charge(m: Mopper, dx: number, now: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    const want = host.intent();
    let load = 0;
    for (const a of this.aboard.values()) if (a.on === 0) load++;
    if (want.x) host.tug(want.x * (17 / (1 + load * 0.4)) * dt, 0, false);
    if (Math.abs(dx) < 2) this.travelled += Math.abs(dx);
    const lap = Math.floor(this.travelled / PERIOD);
    if (lap > this.gone) {
      this.gone = lap;
      host.toast(LAPS[(lap - 1) % LAPS.length]!, 4000);
      host.say(WHEE[lap % WHEE.length]!, 1800);
    }
    if (m.speed < FAST || now - this.crashedAt < 900) return;
    const hit = (to: number) => {
      this.crashedAt = now;
      host.send({ k: "cloth", x: me.x, y: me.y, a: Mop.Crash, to });
    };
    for (let i = 0; i < VASES.length; i++) if (now > mood.broken[i]! && me.y > VASE_Y - 0.75 && Math.abs(nearest(VASES[i]!, me.x) - me.x) < 0.7) return hit(i);
    const c = this.cake(now);
    if (c && Math.abs(c.y - me.y) < 0.7 && Math.abs(c.x - me.x) < 2) hit(CAKE);
  }

  private carried(dt: number): void {
    const { l } = this.kit;
    const { host } = l;
    const p = l.where(this.aboard.get(0)!.on);
    if (!p) return void this.aboard.delete(0);
    const dx = p.x - host.me.x, dy = p.y - host.me.y, d = Math.hypot(dx, dy);
    if (d > 6) return void this.aboard.delete(0);
    if (d > 0.12) host.tug((dx / d) * Math.min(110, d * 90) * dt, (dy / d) * Math.min(70, d * 60) * dt, true);
  }

  /** Standing about in a corridor is a decision, too. */
  private scooped(now: number): void {
    const { l } = this.kit;
    const { me } = l.host;
    if (this.buckets.has(0) || now < this.lifts) return;
    for (const [id, m] of this.mops) {
      const p = id ? l.where(id) : null;
      if (!p || m.speed < FAST || Math.hypot(p.x - me.x, p.y - me.y) > 0.95) continue;
      this.lifts = now + 1500;
      return l.host.send({ k: "cloth", x: me.x, y: me.y, a: Mop.Aboard, to: id });
    }
  }

  private cake(now: number): { x: number; y: number; dir: Dir } | null {
    const { host } = this.kit.l;
    const c = cakeAt(host.clockSec(now));
    return c && c.n !== this.cakeGone ? { x: nearest(c.x, host.me.x), y: c.y, dir: c.dir } : null;
  }

  footing(): boolean {
    const { me } = this.kit.l.host;
    return this.mops.has(0) || this.aboard.has(0) || this.slick(me.x, me.y);
  }

  slick(x: number, y: number): boolean {
    const b = boardAt(x, y);
    return b >= 0 && performance.now() < mood.shine[b]!;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Mop) => () => host.send({ k: "cloth", x: me.x, y: me.y, a });
    if (this.buckets.has(0)) return { rank: 1, label: "Put the buckets down", run: () => {
      send(Mop.Down)();
      host.toast("You put them down. Nobody was watching. Somebody will know.", 3200);
    } };
    if (this.aboard.has(0)) return { rank: 1, label: "Climb down", run: () => {
      this.aboard.delete(0);
      this.lifts = now + 2500;
    } };
    if (this.mops.has(0)) return { rank: 2, label: "Let go", run: send(Mop.Off) };
    return { rank: 5, label: "Put a cloth down", run: send(Mop.On) };
  }

  slip(): string | null {
    return this.buckets.has(0) ? "You are thinking about what you did" : null;
  }

  hides(id: number): boolean {
    return this.mops.has(id) || this.aboard.has(id);
  }

  // ── Pictures ──

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    for (const [id, m] of this.mops) {
      const p = l.where(id);
      if (!p) continue;
      const s = m.dir === Dir.Left ? -1 : 1;
      const run = m.speed > 0.5;
      const bob = run ? Math.abs(Math.sin(now * 0.022)) * 2 : 0;
      l.standing(this.kit.sheet(id), p.x - s * 0.18, p.y, -5 + bob, m.dir, 1, run, s * 1.05);
      solids.push({ ref: this.cloth, x: p.x + s * 0.55, y: p.y, z: 1, w: 18, h: 9, rot: 0, flat: true });
      if (run) l.board(this.gleam, p.x - s * 0.8, p.y, 3 + (now % 90) * 0.05, 6, 6, now * 0.01, 0.7);
      let up = 0;
      for (const [who, a] of this.aboard) {
        if (a.on !== id) continue;
        l.standing(this.kit.sheet(who), p.x - s * 0.25, p.y, 14 + up * 15 + bob * 1.5, m.dir, 1, false, -s * 0.12 + Math.sin(now * 0.017 + up) * 0.08);
        up++;
      }
      for (let k = 0; k < PACK; k++) this.along(m, k, now, solids);
    }
    for (const q of this.piles) {
      const sec = (now - q.at) / 1000;
      if (sec < 0) continue;
      const land = Math.min(1, sec / 0.25);
      const off = Math.max(0, sec - (PILE_SEC - 0.6)) / 0.6;
      l.board(hare(q.k * 4, Dir.Down, 0), q.x + (q.k % 2 ? 0.12 : -0.12) + off * (q.k - 1) * 1.6, q.y, 8 + q.k * 11 * (1 - off) + (1 - land) * 46, HARE_W, HARE_H, (q.k % 2 ? 1 : -1) * (Math.PI / 2) * (1 - off));
    }
    const c = this.cake(now);
    if (c) {
      for (const k of [0, 1, 2]) solids.push({ ref: hare(k * 4 + 1, c.dir, footOf(true, now, k)), x: c.x + (k - 1) * 1.15, y: c.y, z: HARE_H / 2 - 1 + Math.abs(Math.sin(now * 0.008 + k)) * 2, w: HARE_W, h: HARE_H, rot: 0 });
      l.board(this.longCake, c.x, c.y, 29 + Math.sin(now * 0.008), 112, 9, Math.sin(now * 0.004) * 0.02);
    }
    for (const id of this.buckets) {
      const p = l.where(id);
      if (p) for (const side of [-1, 1]) solids.push({ ref: this.bucket, x: p.x + side * 0.56, y: p.y - 0.03, z: 13 + Math.sin(now * 0.003 + side) * 0.8, w: 18, h: 17, rot: Math.sin(now * 0.003 + side) * 0.06, bare: true });
    }
  }

  private along(m: Mopper, k: number, now: number, solids: Solid[]): void {
    const t = now - 260 - k * 230;
    let i = m.trail.length - 1;
    while (i > 0 && m.trail[i]!.t > t) i--;
    const at = m.trail[i], next = m.trail[Math.min(m.trail.length - 1, i + 1)];
    if (!at || !next || now - m.trail[0]!.t < 300) return;
    const u = next.t > at.t ? Math.max(0, Math.min(1, (t - at.t) / (next.t - at.t))) : 0;
    const x = at.x + (next.x - at.x) * u;
    const y = ROW0 + ((Math.round(at.y) - ROW0 + 1 + (k % (ROWS - 1))) % ROWS);
    const run = m.speed > 0.5;
    const s = m.dir === Dir.Left ? -1 : 1;
    // The middle one has found out about the shine
    const spun = k === 1 && run && performance.now() < (mood.shine[boardAt(x, y)] ?? 0);
    solids.push({ ref: hare(k * 4, m.dir, footOf(run, now, k)), x: x - s * k * 0.35, y, z: 9 + (run ? Math.abs(Math.sin(now * 0.024 + k)) * 2 : 0), w: HARE_W, h: HARE_H, rot: spun ? now * 0.012 : s * 0.95 });
    if (!spun) solids.push({ ref: this.cloth, x: x + s * (0.42 - k * 0.35), y, z: 1, w: 12, h: 6, rot: 0, flat: true });
  }

  private get cloth(): SpriteRef {
    return this.kit.ref("cloth", 18, 9, (box) => {
      box(0, 1, 18, 8, "#b8bcc8");
      box(0, 0, 18, 7, "#f4f2ea");
      box(3, 2, 12, 1, "#8aa8d8");
      box(3, 4, 12, 1, "#8aa8d8");
    });
  }
  private get gleam(): SpriteRef {
    return this.kit.ref("gleam", 7, 7, (box) => {
      box(3, 0, 1, 7, "#fff6d8");
      box(0, 3, 7, 1, "#fff6d8");
      box(2, 2, 3, 3, "#ffffff");
    });
  }
  private get shard(): SpriteRef {
    return this.kit.ref("shard", 6, 6, (box) => {
      box(0, 1, 5, 4, "#4a6aa8");
      box(1, 0, 4, 2, "#86a4d8");
      box(1, 4, 2, 2, "#e8eef6");
    });
  }
  private get flower(): SpriteRef {
    return this.kit.ref("flower", 6, 6, (box) => {
      box(1, 0, 4, 6, "#f4b6c8");
      box(0, 1, 6, 4, "#f4b6c8");
      box(2, 2, 2, 2, "#fff2b0");
    });
  }
  private get crumb(): SpriteRef {
    return this.kit.ref("crumb", 9, 9, (box) => {
      box(1, 0, 7, 9, "#fff8ea");
      box(0, 1, 9, 7, "#fff8ea");
      box(2, 7, 6, 1, "#d8cdb8");
    });
  }
  private get longCake(): SpriteRef {
    return this.kit.ref("cake", 112, 9, (box) => {
      box(2, 0, 108, 9, "#e0d6c2");
      box(0, 1, 112, 6, "#fffaf0");
      box(4, 1, 104, 2, "#ffffff");
      for (let x = 10; x < 108; x += 22) box(x, 6, 9, 1, "#d2c6ae");
    });
  }
  private get bucket(): SpriteRef {
    return this.kit.ref("bucket", 18, 17, (box) => {
      box(3, 0, 12, 1, "#4a3426");
      box(2, 1, 1, 5, "#4a3426");
      box(15, 1, 1, 5, "#4a3426");
      box(0, 5, 18, 12, "#4a3426");
      box(1, 6, 16, 10, "#dcb482");
      box(1, 6, 16, 2, "#a8e0f0");
      box(3, 6, 5, 1, "#ffffff");
      for (const x of [5, 9, 13]) box(x, 8, 1, 8, "#b88c5c");
      box(1, 10, 16, 1, "#7a8294");
      box(1, 14, 16, 1, "#7a8294");
    });
  }
}
