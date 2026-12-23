/** Bending bamboo, up close (`whip.ts`). The one who lets go stays; the others find out how far it throws. */
import { STALKS } from "../shared/grove";
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import { ALONE_SEC, bendAt, landing, stalkBy, throwTiles, TOGETHER_SEC } from "../shared/whip";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const SWING_SEC = 1.5;
const HEIGHT = 132;
const SEEN = ["There they go.", "Was that the Dean?", "Bend the knees!", "Seven out of ten. No somersault.", "I can see their house from here.", "Never let go first. Never let go LAST."];

interface Grip {
  at: number;
}

export class Whip implements Outing {
  /** Who is hanging on to what. 0 is us. */
  private readonly grips = new Map<number, Map<number, Grip>>();
  private readonly swings = new Map<number, { at: number; from: { x: number; y: number } }>();
  private mine = -1;
  private aimX = 0;
  private aimY = 1;
  private restUntil = 0;
  private told = false;

  constructor(private readonly l: OutingLender) {}

  private id(ev: ToyEvent): number {
    return ev.id === this.l.host.myId() ? 0 : ev.id;
  }

  on(ev: ToyEvent, now: number): void {
    const id = this.id(ev);
    if (id === 0) return;
    const i = stalkBy(ev.x, ev.y);
    if (i < 0) return;
    if (ev.a === 1) this.take(i, id, now);
    else this.release(i, id, now);
  }

  private take(i: number, id: number, now: number): void {
    let g = this.grips.get(i);
    if (!g) this.grips.set(i, (g = new Map()));
    g.set(id, { at: now });
    this.swings.delete(i);
  }

  private bend(i: number, now: number): number {
    const g = this.grips.get(i);
    return g?.size ? bendAt((now - Math.min(...[...g.values()].map((h) => h.at))) / 1000) : 0;
  }

  /** Where everybody's hands are, more or less. */
  private hands(i: number): { x: number; y: number } {
    let x = 0, y = 0, n = 0;
    for (const id of this.grips.get(i)?.keys() ?? []) {
      const p = this.l.where(id);
      if (!p) continue;
      x += p.x;
      y += p.y;
      n++;
    }
    const s = STALKS[i]!;
    return n ? { x: x / n, y: y / n } : { x: s.x + 1, y: s.y };
  }

  /** `by` lets go, and it goes. */
  private release(i: number, by: number, now: number): void {
    const g = this.grips.get(i);
    const hold = g?.get(by);
    if (!g || !hold) return;
    const { host } = this.l;
    const weight = g.size;
    const since = Math.min(...[...g.values()].map((h) => h.at));
    this.swings.set(i, { at: now, from: this.hands(i) });
    this.grips.delete(i);
    playSfx("catapult");
    const s = STALKS[i]!;
    this.l.react(s.x, s.y, 8, 2, SEEN, now);
    if (this.mine !== i) return;
    this.mine = -1;
    this.restUntil = now + 900;
    if (by === 0 && weight > 1) {
      host.toast(weight === 2 ? "You let go. Somebody else did not." : `You let go. ${weight - 1} other people did not.`, 3400);
      return;
    }
    const tiles = throwTiles(weight, (now - since) / 1000);
    const to = landing(host.me.x, host.me.y, this.aimX, this.aimY, tiles, (x, y) => host.isFree(x, y) && host.grid.findPath(x, y, Math.round(host.me.x), Math.round(host.me.y), 0, false, 4000) !== null);
    if (!to) {
      this.l.hop(0, now);
      host.toast("It goes up. You were not holding on properly.", 2600);
      return;
    }
    host.transport.throwPlayer(Flight.Catapult, host.me.x, host.me.y, to.x, to.y, host.grid, now);
    host.note("bamboo");
    if (by !== 0) host.toast(`${host.nameOf(by) ?? "Somebody"} let go first.`, 3400);
  }

  label(): string | null {
    const { host } = this.l;
    if (this.mine >= 0) return "Let go";
    if (!host.free() || !host.onFoot() || performance.now() < this.restUntil) return null;
    const i = stalkBy(host.me.x, host.me.y);
    return i < 0 ? null : this.grips.get(i)?.size ? "Hold on too" : "Bend it";
  }

  use(now: number): boolean {
    const { host } = this.l;
    const { me } = host;
    if (this.mine >= 0) {
      const i = this.mine;
      if (now - (this.grips.get(i)?.get(0)?.at ?? 0) < 350) return true;
      host.send({ k: "bend", x: me.x, y: me.y, a: 0 });
      this.release(i, 0, now);
      return true;
    }
    const i = stalkBy(me.x, me.y);
    if (i < 0) return false;
    this.mine = i;
    this.aimX = me.dir === Dir.Right ? 1 : me.dir === Dir.Left ? -1 : 0;
    this.aimY = me.dir === Dir.Up ? 1 : me.dir === Dir.Down ? -1 : 0;
    this.take(i, 0, now);
    host.send({ k: "bend", x: me.x, y: me.y, a: 1 });
    playSfx("transit");
    if (!this.told) {
      this.told = true;
      host.toast("It comes down slowly. Point with the direction keys. Whoever lets go first stays here; everybody else leaves by air.", 5200);
    }
    return true;
  }

  slip(now: number): string | null {
    if (this.mine < 0) return null;
    const n = this.grips.get(this.mine)?.size ?? 1;
    const tiles = throwTiles(n, this.bend(this.mine, now) >= 1 ? 9 : (now - (this.grips.get(this.mine)?.get(0)?.at ?? now)) / 1000);
    return n > 1 ? `${n} of you are holding it down · good for ${tiles} tiles · do not be last` : `Good for ${tiles} tiles · more people, more bamboo`;
  }

  holds(): boolean {
    return this.mine >= 0;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [i, s] of this.swings) if (now - s.at > SWING_SEC * 1000) this.swings.delete(i);
    for (const [i, g] of this.grips) {
      for (const [id, h] of g) if (id && (!host.entities().has(id) || now - h.at > (TOGETHER_SEC + 5) * 1000)) g.delete(id);
      if (!g.size) this.grips.delete(i);
    }
    if (this.mine < 0) return;
    const g = this.grips.get(this.mine);
    const hold = g?.get(0);
    if (!g || !hold || !outdoors || !host.free()) {
      if (outdoors) host.send({ k: "bend", x: host.me.x, y: host.me.y, a: 0 });
      this.grips.get(this.mine)?.delete(0);
      this.mine = -1;
      return;
    }
    const go = host.intent();
    if (go.x || go.y) {
      this.aimX = go.x;
      this.aimY = go.y;
    }
    const sec = (now - hold.at) / 1000;
    if (sec > (g.size > 1 ? TOGETHER_SEC : ALONE_SEC)) {
      host.toast(g.size > 1 ? "Your fingers have had enough." : "It is stronger than you are. Your feet leave first.", 2600);
      this.use(now);
    }
  }

  // ── Pictures ──

  private stemRef: SpriteRef | null = null;
  private get stem(): SpriteRef {
    return (this.stemRef ??= this.l.art(8, 20, (box) => {
      box(0, 0, 8, 20, "#2c5a38");
      box(1, 0, 6, 20, "#6da648");
      box(2, 0, 2, 20, "#b4d874");
      box(0, 0, 8, 2, "#dfe8aa");
      box(0, 2, 8, 1, "#24492f");
    }));
  }
  private leafRef: SpriteRef | null = null;
  private get leaf(): SpriteRef {
    return (this.leafRef ??= this.l.art(34, 24, (box) => {
      const blade = (x: number, y: number, dx: number, dy: number, c: string) => {
        for (let i = 0; i < 13; i++) box(Math.round(x + dx * i), Math.round(y + dy * i), i > 3 && i < 9 ? 3 : 2, 2, c);
      };
      blade(17, 12, -1.2, 0.5, "#2c5a38");
      blade(17, 12, 1.2, 0.55, "#2c5a38");
      blade(17, 11, -1.1, -0.3, "#4f8c44");
      blade(17, 11, 1.1, -0.35, "#4f8c44");
      blade(17, 11, -0.5, -0.8, "#8cc866");
      blade(17, 11, 0.6, -0.8, "#8cc866");
    }));
  }
  private dotRef: SpriteRef | null = null;
  private get dot(): SpriteRef {
    return (this.dotRef ??= this.l.art(7, 7, (box) => {
      box(1, 1, 5, 5, "#3a2c1c");
      box(2, 2, 3, 3, "#fff0b0");
    }));
  }

  private draw(i: number, bend: number, to: { x: number; y: number }): void {
    const s = STALKS[i]!;
    const hx = (to.x - s.x) * bend, hy = (to.y - s.y) * bend;
    const lift = HEIGHT + (22 - HEIGHT) * bend;
    const at = (u: number) => ({ x: s.x + hx * u * u, y: s.y - 0.05 + hy * u * u, z: 2 * (1 - u) * u * HEIGHT * 0.72 + u * u * lift });
    const N = 9;
    for (let k = 0; k < N; k++) {
      const a = at(k / N), b = at((k + 1) / N);
      const dx = (b.x - a.x) * 32, up = (b.y - a.y) * 32 + b.z - a.z;
      this.l.board(this.stem, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, 8 - k * 0.45, Math.hypot(dx, up) + 2, Math.atan2(dx, up));
    }
    const tip = at(1), before = at(0.86);
    this.l.board(this.leaf, tip.x, tip.y, tip.z, 34, 24, Math.atan2((tip.x - before.x) * 32, (tip.y - before.y) * 32 + tip.z - before.z));
  }

  collect(now: number): void {
    for (const i of this.grips.keys()) this.draw(i, this.bend(i, now) + Math.sin(now * 0.02) * 0.01, this.hands(i));
    for (const [i, s] of this.swings) {
      const sec = (now - s.at) / 1000;
      this.draw(i, Math.cos(sec * 17) * Math.exp(-sec * 3.4), s.from);
      for (let k = 0; k < 7; k++) {
        const u = sec / SWING_SEC;
        this.l.board(this.leaf, STALKS[i]!.x + Math.sin(k * 2.1) * (0.4 + u * 1.8), STALKS[i]!.y, HEIGHT * (1 - u * 0.8) + Math.cos(k * 3) * 14, 11, 8, u * 6 + k, 1 - u);
      }
    }
    if (this.mine < 0) return;
    const { me } = this.l.host;
    const n = Math.hypot(this.aimX, this.aimY) || 1;
    const tiles = throwTiles(this.grips.get(this.mine)?.size ?? 1, (now - (this.grips.get(this.mine)?.get(0)?.at ?? now)) / 1000);
    for (let k = 1; k <= 7; k++) {
      const u = k / 7;
      this.l.board(this.dot, me.x + (this.aimX / n) * tiles * u, me.y + (this.aimY / n) * tiles * u, 14 + Math.sin(u * Math.PI) * 40, 7, 7, 0, 0.9 - u * 0.4);
    }
  }
}
