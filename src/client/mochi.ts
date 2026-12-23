/** Sticky mochi, in the hand (`shared/mochi.ts`). The server says what is stuck to what; each end does its own flying. */
import { anchorBus, busAnchor, busPlace, flingTiles, FRESH_MS, Mochi, nearMortar, pullAt, SLACK, SNAPS, STICK_REACH } from "../shared/mochi";
import { BUS_COUNT } from "../shared/bus_schedule";
import { Flight, type ToyEvent } from "../shared/toys";
import { landing } from "../shared/whip";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

interface Strand {
  /** 0 is us, as everywhere. */
  by: number;
  /** A person, a bus, or `null` for something that stays put. */
  to: number | null;
  x: number;
  y: number;
  at: number;
  /** The far end, a moment ago, and how fast it is going. */
  px: number;
  py: number;
  speed: number;
  /** How long it was, and how fast that is changing. */
  d: number;
  rate: number;
}

const STUCK = ["Is this… on me?", "I had just washed this.", "Why is it warm?", "You are going to walk away now, aren't you.", "Reisen pounded that. With feelings.", "I can't put my arm down."];
const BONK = ["Oof!", "Please stop arriving.", "That was my forehead.", "Again? AGAIN?", "I saw you getting bigger."];
const SEEN = ["It stretches!", "Do not let go. DO NOT let go.", "I can't look.", "That used to be food."];

export class StickyMochi implements Outing {
  /** Who has a lump in hand, and since when. */
  private readonly lumps = new Map<number, number>();
  private strands: Strand[] = [];
  private askedAt = -Infinity;
  private busySince = 0;
  private last = 0;
  private told = false;
  private skied = 0;

  constructor(private readonly l: OutingLender) {}

  private get mine(): Strand | undefined {
    return this.strands.find((s) => s.by === 0 || s.to === 0);
  }

  private place(id: number | null, s: Strand, now: number): { x: number; y: number; z: number } | null {
    if (id === null) return { x: s.x, y: s.y, z: 16 };
    const bus = anchorBus(id);
    if (bus >= 0) return { ...busPlace(this.l.host.clockSec(now), bus), z: 12 };
    if (id === 0) return { x: this.l.host.me.x, y: this.l.host.me.y, z: this.l.host.transport.flightZ };
    return this.l.where(id);
  }

  /** The end that is not in our hand. */
  private far(s: Strand, now: number): { x: number; y: number; z: number } | null {
    return this.place(s.by === 0 ? s.to : s.by, s, now);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const own = (id: number) => (id === host.myId() ? 0 : id);
    const by = own(ev.id);
    const a = ev.a ?? 0;
    if (a === Mochi.Lump) {
      this.lumps.set(by, now);
      if (by === 0) {
        playSfx("land");
        host.toast(this.told ? "Warm, white and very sticky." : "Warm, white and very sticky. X sticks the other end to a post, a resident or a passing bus. A friend can take it, if they are foolish enough.", this.told ? 2400 : 6200);
        this.told = true;
      }
      return;
    }
    const to = ev.tx !== undefined ? null : own(ev.to ?? 0);
    if (a === Mochi.Stuck) {
      this.lumps.delete(by);
      if (to !== null) this.lumps.delete(to);
      // A resident may have any number of these on them. A player has one
      const both = to !== null && !host.entities().get(to)?.isNpc && to >= 0 ? to : by;
      this.strands = this.strands.filter((s) => s.by !== by && s.to !== by && s.by !== both && s.to !== both);
      const x = ev.tx ?? ev.x, y = ev.ty ?? ev.y;
      this.strands.push({ by, to, x, y, at: now, px: x, py: y, speed: 0, d: -1, rate: 0 });
      playSfx("land");
      if (to !== null && to >= 0) this.l.hop(to, now);
      if (to !== null && to > 0) this.speak(to, STUCK, now);
      if (by === 0 || to === 0) {
        this.skied = 0;
        const bus = to !== null && to < 0;
        const friend = by === 0 ? to !== null && to > 0 && !host.entities().get(to)?.isNpc : true;
        const other = host.nameOf(by === 0 ? (to ?? 0) : by) ?? "Somebody";
        host.toast(friend ? `You and ${other} have hold of the same mochi. Walk apart. Whoever lets go, it will be sudden for both of you.` : bus ? "It is on the bus. The bus has not noticed. Mind your knees." : "Stuck fast. Now walk away from it, as far as you can, and let go.", 4600);
      }
      return;
    }
    const i = this.strands.findIndex((s) => s.by === by || s.to === by);
    if (i < 0) {
      this.lumps.delete(by);
      return;
    }
    const [s] = this.strands.splice(i, 1);
    this.end(s!, by, a === Mochi.Snapped, now);
  }

  private speak(id: number, lines: readonly string[], now: number): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = lines[Math.floor(now / 700 + id) % lines.length]!;
    e.chatUntil = now + 2800;
  }

  /** `who` let go, or it did. */
  private end(s: Strand, who: number, snapped: boolean, now: number): void {
    const { host } = this.l;
    const { me } = host;
    const ours = s.by === 0 || s.to === 0;
    const a = this.place(s.by, s, now), b = this.place(s.to, s, now);
    if (!a || !b) return;
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d <= SLACK + 0.6 || d > SNAPS * 2) return;
    playSfx(snapped ? "headbutt" : "catapult");
    if (s.to !== null && s.to > 0) window.setTimeout(() => {
      this.l.hop(s.to!, performance.now());
      this.speak(s.to!, BONK, performance.now());
    }, snapped ? 0 : 520);
    this.l.react(b.x, b.y, 8, 2, SEEN, now);
    if (!ours || host.transport.isActive() || host.room() !== "outside") return;
    const far = s.by === 0 ? b : a;
    const free = (x: number, y: number) => host.isFree(x, y) && host.grid.findPath(x, y, Math.round(me.x), Math.round(me.y), 0, false, 4000) !== null;
    const friend = s.to !== null && s.to >= 0 && !host.entities().get(s.by === 0 ? s.to : s.by)?.isNpc;
    const dx = far.x - me.x, dy = far.y - me.y;
    const to = snapped ? landing(me.x, me.y, -dx, -dy, 3, free) : landing(me.x, me.y, dx, dy, friend ? Math.max(2, Math.round(d / 2 - 0.4)) : flingTiles(d), free);
    host.note("mochi");
    if (!to) {
      this.l.hop(0, now);
      return;
    }
    host.settle();
    host.transport.throwPlayer(snapped ? Flight.Toss : Flight.Catapult, me.x, me.y, to.x, to.y, host.grid, now, [], "It was only rice.");
    if (friend && !snapped) window.setTimeout(() => host.shake(5, 260), 700);
    const other = host.nameOf(s.by === 0 ? (s.to ?? 0) : s.by) ?? "Somebody";
    host.toast(snapped ? "It snaps. There is a noise like a duck." : friend ? (who === 0 ? `You let go. So did physics. ${other} is on the way.` : `${other} let go.`) : "It remembers how short it used to be.", 3200);
  }

  // ── The key ──

  private target(now: number): { to: number; x?: number; y?: number; name: string } | null {
    const { host } = this.l;
    const { me } = host;
    const near = (p: { x: number; y: number }, r = STICK_REACH) => Math.hypot(p.x - me.x, p.y - me.y) <= r;
    for (let i = 0; i < BUS_COUNT; i++) if (near(busPlace(host.clockSec(now), i), 3)) return { to: busAnchor(i), name: "the bus" };
    let best: { to: number; x?: number; y?: number; name: string } | null = null;
    let reach = STICK_REACH;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - me.x, e.y - me.y);
      if (!e.isNpc || e.sitting || d >= reach) continue;
      best = { to: e.id, name: e.name };
      reach = d;
    }
    if (best) return best;
    for (const t of host.namedThings()) {
      const d = Math.hypot(t.x - me.x, t.y - me.y);
      if (d >= reach || nearMortar(t.x, t.y, 0.5)) continue;
      best = { to: 0, x: t.x, y: t.y, name: "that" };
      reach = d;
    }
    return best;
  }

  /** Somebody holding one out. */
  private offer(): number {
    const { me } = this.l.host;
    for (const id of this.lumps.keys()) {
      const p = id ? this.l.where(id) : null;
      if (p && Math.hypot(p.x - me.x, p.y - me.y) <= STICK_REACH) return id;
    }
    return 0;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.mine) return "Let go";
    if (!host.free()) return null;
    if (this.offer()) return "Take the other end";
    if (!host.onFoot()) return null;
    if (this.lumps.has(0)) {
      const t = this.target(performance.now());
      return t ? `Stick it to ${t.name}` : "Eat it";
    }
    return nearMortar(host.me.x, host.me.y) ? "Take a lump" : null;
  }

  private ask(a: Mochi, more: { to?: number; tx?: number; ty?: number } = {}): void {
    const { host } = this.l;
    host.send({ k: "mochi", x: host.me.x, y: host.me.y, a, ...more });
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (now - this.askedAt < 350) return true;
    this.askedAt = now;
    if (this.mine) {
      this.ask(Mochi.Off);
      return true;
    }
    const friend = this.offer();
    if (friend) {
      this.ask(Mochi.Stuck, { to: friend });
      return true;
    }
    if (!this.lumps.has(0)) {
      if (!nearMortar(host.me.x, host.me.y)) return false;
      this.ask(Mochi.Lump);
      return true;
    }
    const t = this.target(now);
    if (t) this.ask(Mochi.Stuck, t.to === 0 ? { tx: t.x!, ty: t.y! } : { to: t.to });
    else {
      this.ask(Mochi.Off);
      host.toast("You eat it. Slowly. It fights back the whole way down.", 3000);
    }
    return true;
  }

  slip(now: number): string | null {
    const s = this.mine;
    const far = s && this.far(s, now);
    if (!s || !far) return null;
    const d = Math.hypot(far.x - this.l.host.me.x, far.y - this.l.host.me.y);
    if (this.skied > 1.5) return `Mochi-skiing · ${Math.round(this.skied)} seconds · X lets go`;
    return d < SLACK ? "Walk away from it" : d > SNAPS - 1.5 ? "It is getting very thin" : `${(d - SLACK).toFixed(1)} tiles of stretch · X lets go`;
  }

  /** It has us by the hand, so our feet slide. */
  pulls(): boolean {
    return this.mine !== undefined;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    for (const [id, at] of this.lumps) {
      if (now - at < FRESH_MS && (id === 0 || host.entities().has(id))) continue;
      this.lumps.delete(id);
      if (id === 0) host.toast("The mochi has gone hard. It is a plate now.", 2800);
    }
    // Whoever has gone out of sight has taken their end along
    this.strands = this.strands.filter((s) => s.by === 0 || s.to === 0 || (now - s.at < FRESH_MS + 5000 && this.place(s.by, s, now) && this.place(s.to, s, now)));
    const s = this.mine;
    if (!s) return;
    const far = this.far(s, now);
    if (host.free()) this.busySince = now;
    const d = far ? Math.hypot(far.x - host.me.x, far.y - host.me.y) : Infinity;
    if (!outdoors || !far || d > SNAPS * 2 || now - this.busySince > 4000 || (s.by === 0 && now - s.at > FRESH_MS)) {
      this.strands = this.strands.filter((o) => o !== s);
      this.ask(Mochi.Off);
      return;
    }
    if (dt > 0) {
      s.speed += (Math.min(20, Math.hypot(far.x - s.px, far.y - s.py) / dt) - s.speed) * Math.min(1, dt * 6);
      if (s.d >= 0) s.rate += (Math.max(-9, Math.min(9, (d - s.d) / dt)) - s.rate) * Math.min(1, dt * 20);
      s.d = d;
      s.px = far.x;
      s.py = far.y;
    }
    if (d > SNAPS) {
      if (now - this.askedAt > 350) {
        this.askedAt = now;
        this.ask(Mochi.Snapped);
      }
      return;
    }
    const towed = s.speed > 2.6 && d > SLACK;
    if (towed) this.skied += dt;
    const pull = pullAt(d, s.rate);
    if (pull > 0 && host.free()) host.tug(((far.x - host.me.x) / d) * pull * dt, ((far.y - host.me.y) / d) * pull * dt, towed);
  }

  // ── Pictures ──

  private ballRef: SpriteRef | null = null;
  private get ball(): SpriteRef {
    return (this.ballRef ??= this.l.art(14, 12, (box) => {
      box(3, 0, 8, 12, "#6b5a4a");
      box(1, 2, 12, 8, "#6b5a4a");
      box(0, 4, 14, 5, "#6b5a4a");
      box(3, 1, 8, 10, "#efe8dc");
      box(2, 3, 10, 6, "#efe8dc");
      box(1, 5, 12, 3, "#efe8dc");
      box(4, 2, 5, 3, "#ffffff");
      box(4, 9, 7, 1, "#cfc2ae");
    }));
  }
  private bitRef: SpriteRef | null = null;
  private get bit(): SpriteRef {
    return (this.bitRef ??= this.l.art(8, 16, (box) => {
      box(0, 0, 8, 16, "#8a7864");
      box(1, 0, 6, 16, "#efe8dc");
      box(2, 0, 2, 16, "#ffffff");
    }));
  }

  collect(now: number): void {
    for (const id of this.lumps.keys()) {
      const p = this.l.where(id);
      if (p) this.l.board(this.ball, p.x + 0.3, p.y - 0.05, p.z + 13 + Math.sin(now * 0.004) * 0.8, 12, 10);
    }
    for (const s of this.strands) {
      const a = this.place(s.by, s, now), b = this.place(s.to, s, now);
      if (!a || !b) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const u = Math.min(1, Math.max(0, d - SLACK) / (SNAPS - SLACK));
      // Slack, it hangs; tight, it hums
      const sag = d < SLACK ? 9 * Math.min(1, d / 1.5) : -Math.sin(now * 0.05) * 1.6 * u;
      const N = 8;
      const at = (k: number) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k - 0.04, z: 13 + a.z + (b.z - a.z) * k - Math.sin(k * Math.PI) * sag });
      for (let k = 0; k < N; k++) {
        const p = at(k / N), q = at((k + 1) / N);
        const dx = (q.x - p.x) * 32, up = (q.y - p.y) * 32 + q.z - p.z;
        // Thinnest in the middle
        const w = (9 - 6 * u) * (0.65 + 0.7 * Math.abs((k + 0.5) / N - 0.5));
        this.l.board(this.bit, (p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2, w, Math.hypot(dx, up) + 1.5, Math.atan2(dx, up));
      }
      for (const p of [at(0), at(1)]) this.l.board(this.ball, p.x, p.y - 0.02, p.z, 12, 10);
    }
  }
}
