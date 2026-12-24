/** Lights out (`pillow_fight.ts`, rules in `shared/pillows.ts`): feathers, a shadow on the paper, and everybody asleep at once. */
import { FLAT_MS, FLIGHT, FUTONS, HATCH, Hush, Pillow, PILLOWS, SCAMPER, SLEEPERS, sleeperId } from "../shared/pillows";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { footOf, hare, HARE_H, HARE_W } from "./hare_art";
import type { Act, Kit, Part } from "./parts";
import { mood } from "./interiorart/mood";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const REACH = 1.7;
const GIGGLE = ["hee hee", "shh!", "she's gone", "is she gone?", "again!", "you were snoring", "that was MY pillow"];

interface Cushion {
  x: number;
  y: number;
  by: number;
  fly: { tx: number; ty: number; at: number; sec: number } | null;
}

interface Kid {
  x: number;
  y: number;
  tx: number;
  ty: number;
  dir: Dir;
  moving: boolean;
}

export class PillowFight implements Part {
  readonly room = FUTONS;
  readonly kinds = ["pillow"] as const;
  private readonly cushions: Cushion[] = Array.from({ length: PILLOWS }, () => ({ x: 9, y: 5, by: 0, fly: null }));
  private readonly kids: Kid[] = Array.from({ length: SLEEPERS }, () => ({ x: 9, y: 5, tx: 9, ty: 5, dir: Dir.Down, moving: false }));
  private readonly down = new Set<number>();
  private readonly flat = new Map<number, number>();
  private said: { r: number; text: string; until: number } | null = null;
  private push: { dx: number; dy: number; until: number } | null = null;
  private sentOut = 0;
  private caughtAt = -Infinity;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.down.clear();
    this.flat.clear();
    this.push = null;
    this.said = null;
    this.sentOut = 0;
    mood.hush.state = Hush.Fight;
  }

  private at(id: number): { x: number; y: number } | null {
    if (id < 0) return this.kids[-id - 1] ?? null;
    return this.kit.l.where(id);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0;
    const c = this.cushions[ev.a === Pillow.Hit ? (ev.tx ?? 0) : to];
    switch (ev.a) {
      case Pillow.Grab:
        if (c) Object.assign(c, { by: id === 0 ? 0.5 : id, fly: null });
        return;
      case Pillow.Throw:
        if (!c) return;
        Object.assign(c, { x: ev.x, y: ev.y, by: id === 0 ? 0.5 : id });
        c.fly = { tx: ev.tx ?? ev.x, ty: ev.ty ?? ev.y, at: now, sec: Math.max(0.05, Math.hypot((ev.tx ?? ev.x) - ev.x, (ev.ty ?? ev.y) - ev.y) / FLIGHT) };
        if (id < 0) this.kids[-id - 1]!.dir = (ev.tx ?? 0) > ev.x ? Dir.Right : Dir.Left;
        return playSfx("step");
      case Pillow.Land:
        if (c) Object.assign(c, { x: ev.x, y: ev.y, by: 0, fly: null });
        return;
      case Pillow.Lie:
      case Pillow.Up:
        if (ev.a === Pillow.Lie) this.down.add(id);
        else if (this.down.delete(id)) l.hop(id, now);
        return;
      case Pillow.Run: {
        const k = this.kids[-id - 1];
        if (k) Object.assign(k, { x: ev.x, y: ev.y, tx: ev.tx ?? ev.x, ty: ev.ty ?? ev.y });
        return;
      }
      case Pillow.Hit:
        return this.hit(ev, id, to === host.myId() ? 0 : to, c ?? null, now);
      case Pillow.Hush:
        return this.quiet(to as Hush, (ev.tx ?? 0) * 1000, Boolean(ev.ty), now);
      case Pillow.Caught:
        if (to !== host.myId()) {
          l.hop(to, now);
          return;
        }
        this.caughtAt = now;
        this.sentOut = now + 1500;
        playSfx("timestop");
        host.note("pillow");
        host.toast("“And you are asleep, I take it.” You are not. “Corridor. Take the buckets.”", 5200);
    }
  }

  private hit(ev: ToyEvent, by: number, who: number, c: Cushion | null, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const from = this.at(by);
    const dx = from ? ev.x - from.x : 1, dy = from ? ev.y - from.y : 0, d = Math.max(0.1, Math.hypot(dx, dy));
    if (c) Object.assign(c, { x: ev.x, y: ev.y - 0.2, by: 0, fly: null });
    this.flat.set(who, now + FLAT_MS);
    const { feather } = this;
    l.addFx(1700, now, (u, s, put) => {
      for (let i = 0; i < 12; i++) {
        const a = i * 2.4;
        put(feather, ev.x + Math.cos(a) * (0.3 + u * 1.2) + (dx / d) * u * 0.7, ev.y + Math.sin(a) * u * 0.6, 20 + 44 * Math.min(1, u * 4) - u * 48 + (i % 4) * 5, 5, 3, Math.sin(s * 5 + i) * 0.9, 1 - u ** 3);
      }
    });
    playSfx("land");
    if (by === 0) host.note("pillow");
    if (who !== 0) return;
    l.hop(0, now);
    host.shake(4, 200);
    this.push = { dx: (dx / d) * 5, dy: (dy / d) * 5, until: now + 420 };
  }

  private quiet(h: Hush, ms: number, left: boolean, now: number): void {
    const was = mood.hush.state;
    Object.assign(mood.hush, { state: h, at: now, ms, left });
    if (h === Hush.Steps) {
      for (let i = 0; i < 5; i++) window.setTimeout(() => playSfx("step"), i * 480);
      this.kit.once("steps", "Steps, on the veranda. Everybody in this room is suddenly very tired. X lies down.", 4200);
    } else if (h === Hush.Look) playSfx("transit");
    else if (h === Hush.Past) this.kit.once("hushpast", "She has walked past. Nobody moves. They have been here before.", 3600);
    else if (was === Hush.Look) {
      this.said = { r: Math.floor(Math.random() * SLEEPERS), text: GIGGLE[Math.floor(Math.random() * GIGGLE.length)]!, until: now + 2200 };
      if (this.down.has(0) && now - this.caughtAt > 8000) this.kit.once("slept", "She has gone. You have never slept so well, or so loudly.", 3600);
    }
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    if (this.sentOut && now > this.sentOut) {
      this.sentOut = 0;
      this.kit.l.door("out");
    }
    if (this.push && now > this.push.until - 390) {
      host.shove(this.push.dx, this.push.dy);
      this.push.dx = this.push.dy = 0;
    }
    if (this.push && now > this.push.until) this.push = null;
    for (const [id, until] of this.flat) if (now > until) this.flat.delete(id);
    this.kids.forEach((k, r) => {
      const dx = k.tx - k.x, dy = k.ty - k.y, d = Math.hypot(dx, dy);
      k.moving = d > 0.05 && !this.down.has(sleeperId(r)) && !this.flat.has(sleeperId(r));
      if (!k.moving) return;
      const go = Math.min(d, SCAMPER * dt);
      k.x += (dx / d) * go;
      k.y += (dy / d) * go;
      k.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
    });
  }

  /** Up to the paper wall, while there is somebody behind it. */
  look(): number {
    return mood.hush.state === Hush.Fight ? 28 : Math.max(28, Math.min(90, (8 - this.kit.l.host.me.y) * 32));
  }

  footing(): boolean {
    return this.push !== null;
  }

  holds(now: number): boolean {
    return this.sentOut > 0 || (this.flat.get(0) ?? 0) - 500 > now;
  }

  hides(id: number): boolean {
    return this.down.has(id) || this.flat.has(id);
  }

  act(): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Pillow) => () => host.send({ k: "pillow", x: me.x, y: me.y, a });
    if (this.sentOut) return { rank: 1, label: "…", run: () => {} };
    const { state } = mood.hush;
    if (this.down.has(0)) return { rank: 1, label: state === Hush.Look ? "Do not press this" : state === Hush.Fight ? "Get up" : "Peek", run: send(Pillow.Up) };
    if (state !== Hush.Fight) return { rank: 1, label: "Lie down!", run: send(Pillow.Lie) };
    if (this.cushions.some((c) => c.by === 0.5 && !c.fly)) return { rank: 2, label: "Throw", run: send(Pillow.Throw) };
    if (this.cushions.some((c) => c.by === 0 && !c.fly && Math.hypot(c.x - me.x, c.y - me.y) < REACH)) return { rank: 3, label: "Pick up a pillow", run: send(Pillow.Grab) };
    return { rank: 4, label: "Lie down", run: send(Pillow.Lie) };
  }

  slip(): string | null {
    const { state } = mood.hush;
    if (this.sentOut) return null;
    if (state === Hush.Look) return this.down.has(0) ? "Do not move" : "She is looking straight at you";
    return state === Hush.Steps ? "Steps outside" : state === Hush.Past ? "…" : null;
  }

  // ── Pictures ──

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const looking = mood.hush.state === Hush.Look;
    this.kids.forEach((k, r) => {
      const id = sleeperId(r);
      if (this.down.has(id)) return this.abed(hareHead(r), k.x, k.y, r, now, solids);
      const f = this.flat.get(id);
      if (f) return void solids.push({ ref: hare(r, Dir.Down, 0), x: k.x, y: k.y, z: 9, w: HARE_W, h: HARE_H, rot: Math.PI / 2 });
      solids.push({ ref: hare(r, k.dir, footOf(k.moving, now, r)), x: k.x, y: k.y, z: HARE_H / 2 - 1 + (k.moving ? Math.abs(Math.sin(now * 0.016 + r)) * 4 : 0), w: HARE_W, h: HARE_H, rot: 0 });
    });
    for (const id of this.down) {
      const p = id >= 0 ? l.where(id) : null;
      const head = p && this.kit.head(this.kit.sheet(id));
      if (p && head) this.abed(head, p.x, p.y, 6 + (id % 3), now, solids);
    }
    for (const id of this.flat.keys()) {
      const p = id >= 0 ? l.where(id) : null;
      if (p) l.standing(this.kit.sheet(id), p.x, p.y, -8, Dir.Down, 1, false, Math.PI / 2);
    }
    this.cushions.forEach((c, i) => {
      if (c.fly) {
        const u = Math.min(1, (now - c.fly.at) / 1000 / c.fly.sec);
        l.board(this.pillow, c.x + (c.fly.tx - c.x) * u, c.y + (c.fly.ty - c.y) * u, 18 + Math.sin(u * Math.PI) * 14 - u * 10, 20, 13, u * 11 + i);
        return;
      }
      const p = c.by === 0.5 ? l.where(0) : c.by ? this.at(c.by) : null;
      if (p) l.board(this.pillow, p.x, p.y, c.by < 0 ? 28 : 38, 20, 13, Math.sin(now * 0.008 + i) * 0.12);
      else if (c.by === 0) solids.push({ ref: this.pillow, x: c.x, y: c.y, z: 6, w: 20, h: 13, rot: (i % 3) * 0.2 - 0.2, bare: true });
    });
    if (looking) {
      const u = Math.min(1, (now - mood.hush.at) / 350);
      const whole = l.sprite("characters/eirin.png");
      const w = whole ? whole.w / 3 : 0;
      if (whole) solids.push({ ref: { ...whole, sx: whole.sx + w, w, h: whole.h / 4 }, x: HATCH.x, y: HATCH.y, z: 18, w: 32, h: 32, rot: 0, alpha: u, bare: true });
    }
    if (this.said && now < this.said.until) {
      const k = this.kids[this.said.r]!;
      l.words(this.said.text, k.x, k.y, 34);
    }
  }

  /** In bed since long before anybody came to look. */
  private abed(head: SpriteRef, x: number, y: number, tone: number, now: number, solids: Solid[]): void {
    const breath = Math.sin(now * 0.0022 + tone) * 0.9;
    solids.push({ ref: head, x, y: y + 0.32, z: 12, w: head.w, h: head.h, rot: 0, bare: true });
    solids.push({ ref: this.quilt(tone % 3), x, y: y - 0.12, z: 6 + breath / 2, w: 30, h: 26 + breath, rot: 0, bare: true });
    for (const o of [0, 0.5]) {
      const u = (now * 0.0005 + tone * 0.23 + o) % 1;
      this.kit.l.board(this.kit.zed, x + 0.3 + u * 0.35, y + 0.2, 18 + u * 22, 5 + u * 4, 5 + u * 4, 0, 1 - u);
    }
  }

  private quilt(k: number): SpriteRef {
    const [c, d, f] = ([["#5a78b8", "#40588e", "#dfe8f8"], ["#c0607c", "#94445c", "#f8dfe6"], ["#6a9a70", "#4c7452", "#e2f0dc"]] as const)[k]!;
    return this.kit.ref(`quilt${k}`, 30, 26, (box) => {
      box(1, 0, 28, 26, d);
      box(0, 2, 30, 22, d);
      box(1, 1, 28, 23, c);
      box(1, 1, 28, 5, f);
      for (const [x, y] of [[5, 10], [15, 9], [23, 13], [9, 17], [18, 19]] as const) {
        box(x, y, 3, 3, f);
        box(x + 1, y - 1, 1, 5, f);
      }
    });
  }
  private get pillow(): SpriteRef {
    return this.kit.ref("pillow", 20, 13, (box) => {
      box(1, 0, 18, 13, "#8a8298");
      box(0, 1, 20, 11, "#8a8298");
      box(1, 1, 18, 10, "#f8f4ee");
      box(1, 9, 18, 2, "#d6cfd8");
      box(3, 3, 7, 1, "#ffffff");
      box(16, 2, 2, 8, "#e4dde2");
    });
  }
  private get feather(): SpriteRef {
    return this.kit.ref("feather", 5, 3, (box) => {
      box(0, 1, 5, 1, "#ffffff");
      box(1, 0, 3, 3, "#f4f0fa");
    });
  }
}

const hareHead = (r: number): SpriteRef => ({ ...hare(r, Dir.Down, 0), h: 17 });
