/**
 * The Spring That Was Taken, from outside (`shared/spring.ts`): snow over everything but the water, the green that
 * follows whoever has spring in their arms, and what the old cherry tree does with it. Both renderers lay the same
 * picture of the snow over their ground.
 */
import { ARMFUL, Ending, GIVE_REACH, LIFT, SHRINE, Spring, TREE } from "../shared/spring";
import type { ToyEvent } from "../shared/toys";
import type { Floor, Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** Snow is drawn this fine: a tile is this many dots across. */
const PX = 16;
const FREEZE_MS = 320;
const SETTLE_MS = 2600;
const THAW_MS = 6000;
const LIFT_MS = 6400;

const COLD = ["I put my winter coat away YESTERDAY.", "It was spring this morning.", "Is this Cirno? It feels like more than Cirno.", "My tea has a skin on it. Of ice.", "I had just got used to the pollen."];
const WARM = ["Oh! Is that… warm?", "You smell of April.", "Could you stand here for a while?", "There is grass under your feet. Did you know?"];

function noise(x: number, y: number): number {
  let h = Math.imul(x + 7919, 374761393) ^ Math.imul(y + 104729, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** All the snow there is, as one picture. */
class SnowField {
  readonly canvas = document.createElement("canvas");
  rev = 1;
  /** Since when it has been lying there, or 0 while it is still being made. */
  since = 0;
  private row = 0;
  private readonly codes: string[] = [];
  private readonly g: CanvasRenderingContext2D;
  private readonly fresh = document.createElement("canvas");
  private readonly brushes = new Map<number, HTMLCanvasElement>();
  /** Until when there is anything to freeze over again. */
  private wetUntil = 0;
  private frozeAt = 0;

  constructor(private readonly land: { x: number; y: number; w: number; h: number }, code: (x: number, y: number) => string) {
    this.canvas.width = this.fresh.width = land.w * PX;
    this.canvas.height = this.fresh.height = land.h * PX;
    this.g = this.canvas.getContext("2d")!;
    for (let row = 0; row < land.h; row++) for (let col = 0; col < land.w; col++) this.codes.push(code(land.x + col, land.y + land.h - 1 - row));
  }

  /** A few rows of tiles at a time, so that nobody notices. */
  make(rows: number, now: number): void {
    const { land, codes } = this;
    const from = this.row;
    this.row = Math.min(land.h, from + rows);
    const w = land.w * PX, h = (this.row - from) * PX;
    const f = this.fresh.getContext("2d")!;
    const img = f.createImageData(w, h);
    const px = new Uint32Array(img.data.buffer);
    const at = (col: number, row: number) => col < 0 || row < 0 || col >= land.w || row >= land.h || !"WBR".includes(codes[row * land.w + col]!);
    const across = Array.from({ length: w }, (_, x) => x / PX);
    for (let i = 0; i < h; i++) {
      const y = from * PX + i;
      const ty = y / PX;
      const bend = Math.sin(ty * 0.34) * 2;
      for (let x = 0; x < w; x++) {
        const col = (x / PX) | 0, row = (y / PX) | 0;
        if (!at(col, row)) continue;
        const n = noise(x, y);
        // Thin where the wind has been, and at the water's edge
        const tx = across[x]!;
        const drift = Math.sin(tx * 0.49 + bend) + Math.sin(ty * 0.66 + tx * 0.17) + (n - 0.5) * 0.3;
        const ix = x % PX, iy = y % PX;
        const shore = (ix < 4 && !at(col - 1, row)) || (ix >= PX - 4 && !at(col + 1, row)) || (iy < 4 && !at(col, row - 1)) || (iy >= PX - 4 && !at(col, row + 1));
        // Treetops, all round the edge, only have a dusting
        if (n < (codes[row * land.w + col] === "N" ? 0.62 : shore ? 0.5 : drift < -1.2 ? 0.2 : 0.03)) continue;
        // ABGR
        px[i * w + x] = drift > 0.9 ? 0xffffffff : n > 0.93 ? 0xfff3dfcc : drift < -0.7 ? 0xfff8eadb : 0xfffdf5ec;
      }
    }
    f.putImageData(img, 0, from * PX);
    if (this.row < land.h) return;
    this.g.drawImage(this.fresh, 0, 0);
    this.since = now;
    this.rev++;
  }

  private brush(r: number): HTMLCanvasElement {
    let c = this.brushes.get(r);
    if (c) return c;
    c = document.createElement("canvas");
    c.width = c.height = r * 2;
    const g = c.getContext("2d")!;
    for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) {
      const d = Math.hypot(x + 0.5 - r, y + 0.5 - r) / r;
      if (noise(x + r, y) < (1 - d) * 3.2) g.fillRect(x, y, 1, 1);
    }
    this.brushes.set(r, c);
    return c;
  }

  /** `r` tiles of green, with `flowers` in it. */
  melt(x: number, y: number, r: number, flowers: number, now: number): void {
    const cx = Math.round((x + 0.5 - this.land.x) * PX), cy = Math.round((this.land.y + this.land.h - 0.5 - y) * PX) + 5;
    const n = Math.max(2, Math.round(r * PX));
    const { g } = this;
    g.globalCompositeOperation = "destination-out";
    g.drawImage(this.brush(n), cx - n, cy - n);
    g.globalCompositeOperation = "source-over";
    for (let i = 0; i < flowers; i++) {
      const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * n * 0.8;
      const fx = Math.round(cx + Math.cos(a) * d), fy = Math.round(cy + Math.sin(a) * d);
      if (this.wet(fx, fy)) continue;
      g.fillStyle = "#3f8a50";
      g.fillRect(fx, fy, 1, 3);
      g.fillStyle = ["#f59ac0", "#ffd95c", "#ffffff", "#c79af0", "#f59ac0"][Math.floor(Math.random() * 5)]!;
      g.fillRect(fx - 1, fy - 1, 3, 1);
      g.fillRect(fx, fy - 2, 1, 3);
    }
    this.wetUntil = now + 40_000;
    this.rev++;
  }

  private readonly water = new Map<number, boolean>();
  /** Nothing grows on the lake. */
  private wet(px: number, py: number): boolean {
    const col = Math.floor(px / PX), row = Math.floor(py / PX);
    const key = row * 1024 + col;
    let w = this.water.get(key);
    if (w === undefined) {
      const d = this.fresh.getContext("2d")!.getImageData(col * PX, row * PX, PX, PX).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i]) n++;
      this.water.set(key, (w = n < (PX * PX) / 8));
    }
    return w;
  }

  freeze(now: number): void {
    if (now > this.wetUntil || now - this.frozeAt < FREEZE_MS) return;
    this.frozeAt = now;
    this.g.globalAlpha = 0.045;
    this.g.drawImage(this.fresh, 0, 0);
    this.g.globalAlpha = 1;
    this.rev++;
  }
}

export class SpringView implements Outing {
  private snow: SnowField | null = null;
  private on_ = false;
  private thawAt = 0;
  private shrine = 0;
  private tree = 0;
  private goal = 1;
  private gave = false;
  private readonly petals = new Map<number, { x: number; y: number; at: number }>();
  private readonly arms = new Map<number, { n: number; x: number; y: number }>();
  private askedAt = 0;
  private tendedAt = 0;
  private warmAt = 0;
  /** The tree has everybody in the air since. */
  private liftAt = 0;
  private readonly told = new Set<string>();

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private once(key: string, text: string, ms = 5200): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  private get mine(): number {
    return this.arms.get(0)?.n ?? 0;
  }

  private get outside(): boolean {
    return this.l.host.room() === "outside";
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.id);
    switch (ev.a) {
      case Spring.State:
        this.count(ev);
        if (this.on_) return;
        this.on_ = true;
        this.thawAt = 0;
        this.gave = false;
        this.petals.clear();
        this.arms.clear();
        this.snow = null;
        host.weather(true);
        host.toast("It was spring this morning. Somebody has taken it, and dropped bits of it everywhere.", 6000);
        playSfx("timestop");
        if (this.outside) this.l.react(host.me.x, host.me.y, 14, 4, COLD, now);
        return;
      case Spring.Petal:
        this.petals.set(ev.to!, { x: ev.x, y: ev.y, at: now });
        return;
      case Spring.Took: {
        this.petals.delete(ev.to!);
        this.arms.set(id, { n: ev.tx ?? 1, x: NaN, y: NaN });
        if (id === 0) {
          playSfx("coin");
          this.once("first", "You pick up a bit of spring. The snow melts wherever you take it. Reimu wants it back at the shrine. The old cherry tree next door wants it more.", 7000);
          if (ev.tx === ARMFUL) host.toast("That is as much spring as one person can carry.", 3200);
        } else if ((ev.tx ?? 0) >= 4 && this.outside && this.near(id, 12)) this.once("greed", "Somebody with their arms full of spring does not like surprises. Just so you know.", 5200);
        return;
      }
      case Spring.Given: {
        const tree = ev.x === TREE.x;
        const n = ev.tx! + ev.ty! - this.shrine - this.tree;
        this.count(ev);
        this.arms.delete(id);
        if (id === 0) {
          this.gave = true;
          playSfx("spell");
          host.toast(tree ? `The tree takes ${n}. It is ${this.percent}% open. It should not be any percent open.` : `Reimu takes ${n}, and counts them, and looks behind you for more.`, 4200);
        }
        if (this.outside && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 16) this.burst(ev.x, ev.y, Math.min(24, 6 + n * 2), now);
        return;
      }
      case Spring.Spilt:
        this.arms.delete(id);
        this.burst(ev.x, ev.y, 18, now);
        if (id === 0) {
          playSfx("boing");
          host.toast("Spring goes everywhere. Pick it up before somebody else does!", 3400);
        }
        return;
      case Spring.Done:
        this.end(ev.to as Ending, now);
    }
  }

  forget(): void {
    if (!this.on_) return;
    this.on_ = false;
    this.petals.clear();
    this.arms.clear();
    this.l.host.weather(false);
  }

  private count(ev: ToyEvent): void {
    this.shrine = ev.tx ?? 0;
    this.tree = ev.ty ?? 0;
    this.goal = Math.max(1, ev.to ?? 1);
  }

  /** It never quite gets there. */
  private get percent(): number {
    return Math.min(99, Math.floor((this.tree / this.goal) * 100));
  }

  private near(id: number, r: number): boolean {
    const p = this.l.where(id), { me } = this.l.host;
    return p !== null && Math.hypot(p.x - me.x, p.y - me.y) < r;
  }

  private end(how: Ending, now: number): void {
    const { host } = this.l;
    if (!this.on_) return;
    this.on_ = false;
    this.petals.clear();
    this.arms.clear();
    const thaw = (): void => {
      this.thawAt = performance.now();
      host.weather(false);
    };
    if (how === Ending.Shrine) {
      thaw();
      playSfx("spell");
      if (this.gave) host.note("spring");
      host.toast(`Reimu puts spring back where she found it.${this.gave ? " She says you may keep the grass stains." : ""}`, 5600);
      this.says("Reimu", "There. Next time somebody steals a season, could it be the humid one?", now);
      if (this.outside) this.burst(SHRINE.x, SHRINE.y, 40, now);
      return;
    }
    if (how === Ending.Late) {
      thaw();
      host.toast("Spring comes back by itself, late, and will not say where it has been.", 5200);
      return;
    }
    // The tree
    this.tree = this.goal;
    this.liftAt = now;
    playSfx("timestop");
    const up = this.outside && Math.hypot(host.me.x - TREE.x, host.me.y - TREE.y) <= LIFT;
    host.toast(up ? "Ninety-nine per cent. The old tree draws breath, and everybody under it goes up." : "The old cherry tree is ninety-nine per cent open. You can see it from here. You can see it from anywhere.", 5600);
    if (this.outside) for (const id of [0, ...host.entities().keys()]) {
      const p = this.l.where(id);
      if (!p) continue;
      const d = Math.hypot(p.x - TREE.x, p.y - TREE.y);
      if (d <= LIFT) this.l.float(id, LIFT_MS, 130 - d * 7);
    }
    window.setTimeout(() => {
      thaw();
      if (this.outside && Math.hypot(host.me.x - TREE.x, host.me.y - TREE.y) <= LIFT + 6) {
        host.shake(7, 380);
        playSfx("land");
        this.burst(TREE.x, TREE.y, 60, performance.now());
      }
      if (up) host.note("spring");
      host.toast(up ? "And it lets go. It is only a tree again, and spring comes down on top of everybody." : "And then it is only a tree again. Spring comes back all at once.", 5200);
      this.says("Youmu", "One more. It only needed ONE more. …It always does.", performance.now());
    }, LIFT_MS);
  }

  private says(who: string, text: string, now: number): void {
    for (const e of this.l.host.entities().values()) {
      if (!e.isNpc || !e.name.includes(who)) continue;
      e.chatText = text;
      e.chatUntil = now + 5200;
      return;
    }
  }

  private burst(x: number, y: number, n: number, now: number): void {
    const { petal } = this;
    this.l.addFx(1700, now, (u, sec, put) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, r = (0.5 + (i % 5) * 0.45) * Math.sqrt(u) * 2;
        put(petal, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.5, 14 + 190 * u * (1 - u) * (0.5 + (i % 3) * 0.3), 6, 5, a + sec * 4, 1 - u * u);
      }
    });
  }

  // ── X ──

  private give(): "Reimu" | "the tree" | null {
    if (!this.on_ || this.mine === 0) return null;
    const { me } = this.l.host;
    const a = Math.hypot(me.x - SHRINE.x, me.y - SHRINE.y), b = Math.hypot(me.x - TREE.x, me.y - TREE.y);
    return Math.min(a, b) > GIVE_REACH - 0.3 ? null : a <= b ? "Reimu" : "the tree";
  }

  label(): string | null {
    const to = this.give();
    return to && `Give it to ${to}`;
  }

  use(now: number): boolean {
    if (!this.give()) return false;
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "spring", x: host.me.x, y: host.me.y });
    return true;
  }

  slip(): string | null {
    if (!this.on_) return null;
    const { me } = this.l.host;
    if (this.mine === 0 && Math.min(Math.hypot(me.x - SHRINE.x, me.y - SHRINE.y), Math.hypot(me.x - TREE.x, me.y - TREE.y)) > 7) return null;
    return `${this.mine ? `Spring in your arms: ${this.mine} · ` : ""}Shrine ${this.shrine} of ${this.goal} · Tree ${this.percent}% open`;
  }

  // ── Every frame ──

  tick(now: number, outdoors: boolean): void {
    if (!this.on_ && this.thawAt && now - this.thawAt > THAW_MS) {
      this.snow = null;
      this.thawAt = 0;
    }
    if (!outdoors) return;
    const { host } = this.l;
    if (this.on_ && !this.snow) {
      const land = host.land();
      if (!land) return;
      this.snow = new SnowField(land, (x, y) => host.tileCode(x, y));
      this.tendedAt = 0;
    }
    const { snow } = this;
    if (!snow || !this.on_) return;
    if (!snow.since) return snow.make(3, now);
    for (const [id, a] of this.arms) {
      const p = this.l.where(id);
      if (!p || Math.hypot(p.x - a.x, p.y - a.y) < 0.28) continue;
      a.x = p.x;
      a.y = p.y;
      snow.melt(p.x, p.y, 0.75 + a.n * 0.11, 2 + (a.n >> 1), now);
    }
    // Whatever is lying about keeps itself warm, and so do the two who are collecting it
    if (now - this.tendedAt > 2400) {
      this.tendedAt = now;
      for (const p of this.petals.values()) snow.melt(p.x, p.y, 0.7, 2, now);
      snow.melt(SHRINE.x, SHRINE.y, 1 + 5 * Math.min(1, this.shrine / this.goal), 12, now);
      snow.melt(TREE.x, TREE.y, 1.5 + 5 * Math.min(1, this.tree / this.goal), 12, now);
    }
    snow.freeze(now);
    if (this.mine > 0 && now - this.warmAt > 6000) {
      this.warmAt = now;
      this.l.react(host.me.x, host.me.y, 3, 1, WARM, now);
    }
  }

  floor(now: number): Floor | null {
    if (!this.snow?.since) return null;
    const alpha = Math.min(1, (now - this.snow.since) / SETTLE_MS) * (this.thawAt ? Math.max(0, 1 - (now - this.thawAt) / THAW_MS) : 1);
    return { canvas: this.snow.canvas, rev: this.snow.rev, alpha: alpha * 0.93 };
  }

  // ── Pictures ──

  private petalRef: SpriteRef | null = null;
  private bloomRef: SpriteRef | null = null;
  private bitRef: SpriteRef | null = null;

  private get petal(): SpriteRef {
    return (this.petalRef ??= this.l.art(6, 5, (box) => {
      box(1, 0, 4, 5, "#f2a6c4");
      box(0, 1, 6, 3, "#f2a6c4");
      box(1, 1, 3, 2, "#fff0f5");
    }));
  }

  /** A bit of spring: five petals and something warm in the middle. */
  private get bit(): SpriteRef {
    return (this.bitRef ??= this.l.art(16, 16, (box) => {
      for (const [x, y] of [[5, 0], [10, 4], [8, 10], [2, 10], [0, 4]] as const) {
        box(x, y, 6, 6, "#d9668f");
        box(x + 1, y, 4, 5, "#ffb3cf");
        box(x + 1, y + 1, 2, 2, "#ffe6ef");
      }
      box(6, 6, 4, 4, "#ffe27a");
      box(7, 7, 2, 2, "#fff8d0");
    }));
  }

  private get bloom(): SpriteRef {
    return (this.bloomRef ??= this.l.art(44, 34, (box) => {
      for (const [x, y, r] of [[14, 20, 13], [30, 21, 12], [22, 12, 12]] as const) {
        for (let k = -r; k < r; k++) {
          const half = Math.round(Math.sqrt(r * r - k * k));
          box(x - half, y + k, half * 2, 1, k > r * 0.5 ? "#d487ae" : "#f2b0cb");
          if (k < r * 0.2) box(x - half + 2, y + k, Math.max(0, half * 1.3), 1, "#ffd6e6");
        }
      }
      for (let i = 0; i < 30; i++) box(6 + ((i * 17) % 32), 5 + ((i * 11) % 24), 2, 1, i % 2 ? "#ffffff" : "#e58fb4");
    }));
  }

  collect(now: number): void {
    const { l } = this;
    if (!this.outside) return;
    const { me } = l.host;
    const close = (x: number, y: number, r = 24) => Math.abs(x - me.x) < r && Math.abs(y - me.y) < r;
    for (const [id, p] of this.petals) {
      if (!close(p.x, p.y)) continue;
      const u = Math.min(1, (now - p.at) / 350);
      l.board(this.bit, p.x, p.y, 7 + Math.sin(now * 0.003 + id) * 3 + (1 - u) * 40, 15, 15, Math.sin(now * 0.0016 + id) * 0.4, u);
    }
    for (const [id, a] of this.arms) {
      const p = l.where(id);
      if (!p || !close(p.x, p.y)) continue;
      const n = Math.min(9, a.n);
      for (let i = 0; i < n; i++) {
        const t = now * 0.0021 + (i / n) * Math.PI * 2;
        l.board(this.bit, p.x + Math.cos(t) * 0.74, p.y + Math.sin(t) * 0.2, p.z + 16 + Math.sin(now * 0.004 + i * 2.1) * 5, 9, 9, t);
      }
    }
    // How far it has got, for anybody who can count blossom
    const opening = this.on_ || this.liftAt ? Math.min(1, this.tree / this.goal) : 0;
    if (!this.on_ && this.liftAt && now - this.liftAt > LIFT_MS) {
      this.liftAt = 0;
      return;
    }
    if (opening > 0 && close(TREE.x, TREE.y, 30)) {
      const swell = this.liftAt ? 1 + Math.min(1, (now - this.liftAt) / 1500) * 0.7 : 1;
      const n = Math.ceil(opening * 13);
      for (let i = 0; i < n; i++) {
        const a = Math.PI * (0.02 + (((i * 5) % 13) / 12) * 0.96);
        const w = (40 + (i % 3) * 9) * swell;
        l.board(this.bloom, TREE.x + (Math.cos(a) * 66 * swell) / 32, TREE.y - 0.02, 62 + Math.sin(a) * 58 * swell + Math.sin(now * 0.0012 + i) * 2, w, w * 0.77);
      }
    }
  }
}
