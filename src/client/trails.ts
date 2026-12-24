/** Paths that nobody built (`shared/trails.ts`): bare earth where people walk, and what comes along it at night. */
import type { ToyEvent } from "../shared/toys";
import { BARE, PATH } from "../shared/trails";
import type { Floor, Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Pixels to a tile. */
const PX = 16;
/** What grows here, by tile: trodden down, bare, and bare in the shade. ABGR, because that is how pixels are kept. */
const GROUND: Record<string, readonly [number, number, number]> = {
  G: [0xff5a9e86, 0xff7ba6c4, 0xff628cab],
  F: [0xff62a88e, 0xff80aac8, 0xff668fae],
  Y: [0xff4c8c74, 0xff6f97b2, 0xff587d99],
  X: [0xff546b52, 0xff4f6f86, 0xff3f5b70],
  C: [0xff42604c, 0xff52718a, 0xff425d73],
};
/** They would rather have a proper path, and this many tiles of it. */
const LONG = 10;
const WALKERS = 5;
const SHY = 3.4;
/** Whoever has not moved for this long is a stone too, as far as they can tell. */
const STILL_MS = 5000;

export class TrailsView implements Outing {
  readonly solids: Solid[] = [];
  private readonly bare = new Map<number, number>();
  private sheet: { canvas: HTMLCanvasElement; g: CanvasRenderingContext2D; floor: Floor; land: { x: number; y: number; w: number; h: number } } | null = null;
  private readonly stale = new Set<number>();
  private way: Array<{ x: number; y: number }> = [];
  private lookAt = 0;
  /** Below nothing they have not set out yet. */
  private pace = -14;
  private tickAt = 0;
  private hidAt = -Infinity;
  private stood = { x: 0, y: 0, since: 0 };
  private told = false;
  private proud = false;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent): void {
    const list = ev.list ?? [], { grid } = this.l.host;
    for (let i = 0; i + 1 < list.length; i += 2) {
      const at = list[i]!, n = list[i + 1]!;
      if (n) this.bare.set(at, n);
      else this.bare.delete(at);
      for (const d of [0, 1, -1, grid.width, -grid.width, grid.width + 1, grid.width - 1, 1 - grid.width, -1 - grid.width]) this.stale.add(at + d);
    }
    this.lookAt = 0;
  }

  forget(): void {
    for (const i of this.bare.keys()) this.stale.add(i);
    this.bare.clear();
    this.way = [];
  }

  // ── The ground ──

  private code(x: number, y: number): string {
    return this.l.host.tileCode(x, y);
  }

  private level(x: number, y: number): number {
    const { grid } = this.l.host;
    return grid.inBounds(x, y) && GROUND[this.code(x, y)] ? (this.bare.get(grid.toIndex(x, y)) ?? 0) / BARE : 0;
  }

  floor(): Floor | null {
    const land = this.l.host.land();
    if (!land || (!this.sheet && this.bare.size === 0)) return null;
    if (!this.sheet) {
      const canvas = document.createElement("canvas");
      canvas.width = land.w * PX;
      canvas.height = land.h * PX;
      this.sheet = { canvas, g: canvas.getContext("2d")!, floor: { canvas, rev: 1, alpha: 1 }, land };
    }
    if (this.stale.size > 0) {
      // A few at a time: a newcomer may have a whole campus of them to paint
      let n = 0;
      for (const i of this.stale) {
        this.stale.delete(i);
        this.paint(i);
        if (++n > 160) break;
      }
      this.sheet.floor.rev++;
    }
    return this.sheet.floor;
  }

  private paint(i: number): void {
    const { grid } = this.l.host, { g, land } = this.sheet!;
    const x = grid.originX + (i % grid.width), y = grid.originY + Math.floor(i / grid.width);
    if (i < 0 || !grid.inBounds(x, y)) return;
    const left = (x - land.x) * PX, top = (land.y + land.h - 1 - y) * PX, ground = GROUND[this.code(x, y)];
    const near = [1, 0, -1].map((dy) => [-1, 0, 1].map((dx) => this.level(x + dx, y + dy)));
    if (!ground || near.every((r) => r.every((n) => n === 0))) return g.clearRect(left, top, PX, PX);
    const img = g.createImageData(PX, PX), px = new Uint32Array(img.data.buffer);
    for (let py = 0; py < PX; py++) for (let qx = 0; qx < PX; qx++) {
      const u = (qx + 0.5) / PX - 0.5, v = (py + 0.5) / PX - 0.5, cx = u < 0 ? 0 : 1, cy = v < 0 ? 0 : 1, fu = u < 0 ? u + 1 : u, fv = v < 0 ? v + 1 : v;
      const how = (near[cy]![cx]! * (1 - fu) + near[cy]![cx + 1]! * fu) * (1 - fv) + (near[cy + 1]![cx]! * (1 - fu) + near[cy + 1]![cx + 1]! * fu) * fv;
      const wx = left + qx, wy = top + py, s = Math.sin(wx * 127.1 + wy * 311.7) * 43758.5453, n = s - Math.floor(s);
      const w = how + Math.sin(wx * 0.37 + Math.sin(wy * 0.29) * 2) * 0.07 + Math.sin(wy * 0.41 + wx * 0.13) * 0.05;
      const earth = w > 0.62 || (w > 0.34 && n < (w - 0.34) / 0.28);
      if (how > 0.05 && earth) px[py * PX + qx] = n > 0.965 ? 0xff8f98a0 : n < 0.22 ? ground[2] : ground[1];
      else if (how > 0.05 && w > 0.12 && n < 0.3 + w) px[py * PX + qx] = ground[0];
    }
    g.putImageData(img, left, top);
  }

  // ── Who else uses it ──

  /** The longest way there is along it, from one end to the other. */
  private survey(): void {
    const { grid } = this.l.host, path = new Set<number>();
    for (const [i, n] of this.bare) if (n >= PATH && GROUND[this.code(grid.originX + (i % grid.width), grid.originY + Math.floor(i / grid.width))]) path.add(i);
    const w = grid.width, around = [1, -1, w, -w, w + 1, w - 1, 1 - w, -1 - w], seen = new Set<number>();
    const walk = (from: number): number[] => {
      const back = new Map<number, number>([[from, -1]]), queue = [from];
      for (let q = 0; q < queue.length; q++) for (const d of around) {
        const to = queue[q]! + d;
        if (path.has(to) && !back.has(to)) {
          back.set(to, queue[q]!);
          queue.push(to);
        }
      }
      for (const i of queue) seen.add(i);
      const out: number[] = [];
      for (let i = queue.at(-1)!; i >= 0; i = back.get(i)!) out.push(i);
      return out;
    };
    let best: number[] = [];
    for (const i of path) if (!seen.has(i)) {
      const way = walk(walk(i)[0]!);
      if (way.length > best.length) best = way;
    }
    this.way = best.length < LONG ? [] : best.map((i) => ({ x: grid.originX + (i % w), y: grid.originY + Math.floor(i / w) }));
  }

  private get late(): boolean {
    const m = this.l.host.minute();
    return m >= 20 * 60 + 30 || m < 4 * 60 + 30;
  }

  private spot(i: number): { x: number; y: number; left: boolean } | null {
    const s = this.pace - i * 1.35, k = Math.floor(s);
    if (s < 0 || k + 1 >= this.way.length) return null;
    const a = this.way[k]!, b = this.way[k + 1]!;
    return { x: a.x + (b.x - a.x) * (s - k), y: a.y + (b.y - a.y) * (s - k), left: b.x < a.x };
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, dt = Math.min(0.1, (now - this.tickAt) / 1000);
    this.tickAt = now;
    if (!outdoors) return;
    if (now > this.lookAt) {
      this.lookAt = now + 20_000;
      this.survey();
    }
    const { me } = host;
    if (!this.proud && this.level(Math.round(me.x), Math.round(me.y)) >= 1) {
      this.proud = true;
      host.note("trail");
      host.toast("So many feet have gone this way that the grass has given up. It is a path now (獣道).", 5200);
    }
    if (!this.late || this.way.length === 0) return;
    let near = Infinity;
    for (let i = 0; i < WALKERS; i++) {
      const p = this.spot(i);
      if (p) near = Math.min(near, Math.hypot(p.x - me.x, p.y - me.y));
    }
    if (Math.hypot(me.x - this.stood.x, me.y - this.stood.y) > 0.3) this.stood = { x: me.x, y: me.y, since: now };
    if (near < SHY && now - this.stood.since < STILL_MS) {
      if (now - this.hidAt > 1400) playSfx("boing");
      this.hidAt = now;
      if (this.told) return;
      this.told = true;
      host.toast("A row of round stones on the path. The first one has a lantern. If you were a stone, too…", 6000);
      return;
    }
    if (now - this.hidAt < 1400) return;
    this.pace += dt * 1.7;
    if (this.pace > this.way.length + WALKERS * 1.35 + 12) {
      this.pace = 0;
      // And home again
      this.way.reverse();
    }
  }

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private beast(fox: boolean, step: number, left: boolean): SpriteRef {
    const [fur, dark, pale] = fox ? ["#e08a3c", "#a3541f", "#fff1dc"] : ["#8a6a4c", "#4a3626", "#e2cfae"];
    return this.pic(`${fox}${step}${left}`, 22, 17, (box) => {
      const put = (x: number, y: number, w: number, h: number, c: string) => box(left ? 22 - x - w : x, y, w, h, c);
      put(0, 6 - step, 6, 5, fur);
      put(0, 6 - step, 2, 4, fox ? pale : dark);
      put(4, 7, 11, 6, fur);
      put(5, 11, 9, 2, pale);
      put(13, 3, 7, 7, fur);
      put(13, 1, 2, 3, dark);
      put(18, 1, 2, 3, dark);
      put(17, 7, 5, 3, pale);
      put(21, 7, 1, 1, "#1a1210");
      put(17, 5, 1, 2, "#1a1210");
      if (!fox) put(15, 5, 4, 2, dark);
      put(17, 5, 1, 1, "#fff8d0");
      for (const [i, x] of [5, 8, 11, 13].entries()) put(x + ((i + step) & 1), 13, 2, 3 - ((i + step) & 1), dark);
    });
  }

  private rock(): SpriteRef {
    return this.pic("rock", 16, 12, (box) => {
      box(2, 3, 12, 9, "#77747c");
      box(0, 6, 16, 6, "#77747c");
      box(4, 3, 7, 3, "#a3a0a8");
      box(1, 10, 14, 2, "#55525b");
      // There is always a leaf
      box(6, 0, 5, 3, "#5fae4f");
      box(8, 1, 1, 3, "#2f6b34");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (!this.late || this.way.length === 0 || host.room() !== "outside") return;
    const hid = now - this.hidAt < 1400;
    for (let i = 0; i < WALKERS; i++) {
      const p = this.spot(i);
      if (!p || Math.hypot(p.x - host.me.x, p.y - host.me.y) > 26) continue;
      const step = Math.floor(now / 170 + i) & 1;
      if (hid) this.solids.push({ ref: this.rock(), x: p.x, y: p.y, z: 6, w: 16, h: 12, rot: 0, bare: true });
      else this.solids.push({ ref: this.beast(i % 2 === 0, step, p.left), x: p.x, y: p.y, z: 8 + step, w: 22, h: 17, rot: 0, bare: true });
      if (i) continue;
      const lamp = this.pic("lamp", 7, 12, (box) => {
        box(3, 0, 1, 3, "#6b4a2c");
        box(1, 3, 5, 7, "#ffd88a");
        box(1, 3, 5, 1, "#3a2418");
        box(1, 10, 5, 1, "#3a2418");
        box(2, 5, 2, 3, "#fff6d2");
      });
      const x = p.x + (hid ? 0.35 : p.left ? -0.45 : 0.45);
      this.solids.push({ ref: lamp, x, y: p.y - 0.02, z: 10 + step, w: 7, h: 12, rot: 0, bare: true });
      this.l.light(x, p.y, 10);
    }
  }
}
