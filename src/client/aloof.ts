/** Floating away from everything (`shared/aloof.ts`): through the walls, over the lake, and down again. */
import { ALOOF_SEC, Aloof, HAND_REACH } from "../shared/aloof";
import { Flight, FROM_ROOF, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const LOW = 6, HIGH = 58;
/** How long it takes to come down on somebody. */
const FALL_MS = 430;
const THROUGH = ["Somebody has just walked through me.", "Brr. Did you feel that?", "That is Reimu's spell. She will want it back.", "You are not all there, are you?", "Do they have a PERMIT for that?", "I waved. Nothing."];
const FELL = ["Out of a clear sky!", "Was that tea?", "They just… went solid.", "Mind your heads!"];

interface Up {
  skin: number;
  since: number;
  until: number;
  /** Whom they hold on to. */
  hand: number | null;
  x: number;
  y: number;
  z: number;
}

export class AloofView implements Outing {
  readonly solids: Solid[] = [];
  private readonly up = new Map<number, Up>();
  private askedAt = 0;
  private frameAt = 0;
  private remarkAt = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = this.own(ev.id);
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 16;
    if (ev.a === Aloof.Up) {
      const until = now + (ev.to ?? 0) * 1000, u = this.up.get(id);
      if (u) return void (u.until = until);
      this.up.set(id, { skin: ev.skin, since: until - ALOOF_SEC * 1000, until, hand: null, x: ev.x, y: ev.y, z: 0 });
      if (near) playSfx("gap");
      if (id !== 0) return;
      host.settle();
      host.toast("You have floated away from everything. Nothing can touch you: not a wall, not a bus, not the lake. Think of money (X) to have something to do with it all again, wherever you are.", 7600);
    } else if (ev.a === Aloof.Hand) {
      const other = this.own(ev.to ?? 0), a = this.up.get(id), b = this.up.get(other);
      if (!a || !b) return;
      a.hand = other;
      b.hand = id;
      if (near) playSfx("coin");
      if (id === 0 || other === 0) host.toast(`${host.nameOf(id === 0 ? ev.to! : ev.id) ?? "Somebody"} is the only thing here with any weight. You go together now, and you come down together.`, 5600);
    } else if (ev.a === Aloof.Solid) this.solid(id, near, now);
  }

  private solid(id: number, near: boolean, now: number): void {
    const { host } = this.l, u = this.up.get(id);
    if (!u) return;
    this.up.delete(id);
    for (const o of this.up.values()) if (o.hand === id) o.hand = null;
    if (near) {
      playSfx("coin");
      const { x, y } = u;
      window.setTimeout(() => {
        const at = performance.now();
        playSfx("land");
        this.l.react(x, y, 6, 2, FELL, at);
        for (const e of host.entities().values()) if (e.id !== id && !this.up.has(e.id) && Math.hypot(e.x - x, e.y - y) < 0.9) this.l.strike(e.id, 0.35, "aloof");
        if (id !== 0 && !this.up.has(0) && host.free() && Math.hypot(host.me.x - x, host.me.y - y) < 0.9) {
          this.l.strike(0, 0.35, "aloof");
          host.toast("Somebody has just had something to do with you, from above.", 3800);
        }
      }, FALL_MS);
    }
    if (id !== 0 || host.room() !== "outside") return;
    host.note("aloof");
    host.transport.throwPlayer(Flight.Kick | FROM_ROOF, host.me.x, host.me.y, host.me.x, host.me.y, host.grid, now, [], "Five yen. It is all right there again.");
  }

  forget(): void {
    this.up.clear();
  }

  // ── What it does to us ──

  private get me(): Up | undefined {
    return this.up.get(0);
  }

  afloat(): boolean {
    return this.me !== undefined;
  }

  occupied(): boolean {
    return this.afloat();
  }

  urgent(): boolean {
    return this.afloat();
  }

  pulls(): boolean {
    return this.afloat();
  }

  weightless(): boolean {
    return this.afloat();
  }

  spared(_now: number, id: number): boolean {
    return this.up.has(id);
  }

  bears(x: number, y: number): boolean {
    const m = this.me ? this.l.host.land() : null;
    return m !== null && x > m.x + 1 && y > m.y + 1 && x < m.x + m.w - 2 && y < m.y + m.h - 2;
  }

  faint(id: number, now: number): number {
    return this.up.has(id) ? 0.5 + Math.sin(now * 0.003 + id) * 0.08 : 1;
  }

  z(id: number): number {
    return this.up.get(id)?.z ?? 0;
  }

  drop(): boolean {
    if (!this.me) return false;
    this.ask(Aloof.Solid);
    return true;
  }

  private ask(a: Aloof, to?: number): void {
    const { host } = this.l;
    host.send({ k: "aloof", x: host.me.x, y: host.me.y, a, ...(to === undefined ? {} : { to }) });
  }

  /** The only other person here. */
  private other(): number | null {
    const { me } = this.l.host;
    if (!this.me || this.me.hand !== null) return null;
    for (const [id, u] of this.up) if (id !== 0 && u.hand === null && Math.hypot(u.x - me.x, u.y - me.y) < HAND_REACH - 0.2) return id;
    return null;
  }

  label(): string | null {
    return this.me ? (this.other() !== null ? "Take their hand" : "Think of money") : null;
  }

  use(now: number): boolean {
    if (!this.me) return false;
    if (now - this.askedAt < 500) return true;
    this.askedAt = now;
    const o = this.other();
    if (o !== null) this.ask(Aloof.Hand, o);
    else this.ask(Aloof.Solid);
    return true;
  }

  slip(now: number): string | null {
    const u = this.me;
    if (!u) return null;
    const { grid, me } = this.l.host, sec = Math.max(0, Math.ceil((u.until - now) / 1000));
    const under = grid.isWalkable(me.x, me.y) ? "" : grid.isWater(me.x, me.y) ? " · There is water under you" : " · You are inside something";
    return `Nothing to do with anything · ${sec} s${under}`;
  }

  unit(): Unit | null {
    return this.up.size ? { name: "aloof", text: `${this.up.size} not attached to anything` } : null;
  }

  ails(id: number): readonly string[] {
    return this.up.has(id) ? ["has nothing to do with this"] : [];
  }

  tick(now: number): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    const { host } = this.l;
    for (const [id, u] of this.up) {
      const at = id ? this.l.where(id) : host.me;
      if (at) [u.x, u.y] = [at.x, at.y];
      // We hear about ourselves; whoever has gone out of sight is not told off for it
      if (now > u.until + 6000) this.up.delete(id);
      const k = Math.min(1, Math.max(0, (now - u.since) / (u.until - u.since)));
      u.z += (LOW + (HIGH - LOW) * k + Math.sin(now * 0.0021 + id) * 3 - u.z) * (1 - Math.exp(-dt * 3));
    }
    const m = this.me, o = m && m.hand !== null ? this.up.get(m.hand) : null;
    if (o) {
      const dx = o.x - host.me.x, dy = o.y - host.me.y, d = Math.hypot(dx, dy);
      if (d > 1.1 && d < 12) host.tug((dx / d) * (d - 1.1) * 7 * dt, (dy / d) * (d - 1.1) * 7 * dt, false);
    }
    if (now < this.remarkAt) return;
    this.remarkAt = now + 1200;
    for (const u of this.up.values()) {
      for (const e of host.entities().values()) {
        if (!e.isNpc || Math.hypot(e.x - u.x, e.y - u.y) > 0.9) continue;
        this.remarkAt = now + 5000;
        return this.l.react(u.x, u.y, 2, 1, THROUGH, now);
      }
    }
  }

  // ── Pictures ──

  private thread: SpriteRef | null = null;
  private orb: SpriteRef | null = null;

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (this.up.size === 0 || host.room() !== "outside") return;
    this.thread ??= this.l.art(3, 3, (box) => box(0, 0, 3, 3, "#d2373c"));
    this.orb ??= this.l.art(9, 9, (box) => {
      box(2, 0, 5, 9, "#2a1518");
      box(0, 2, 9, 5, "#2a1518");
      box(2, 1, 3, 7, "#fbf4e6");
      box(1, 2, 3, 5, "#fbf4e6");
      box(5, 1, 2, 7, "#d2373c");
      box(7, 2, 1, 5, "#d2373c");
    });
    for (const [id, u] of this.up) {
      if (Math.abs(host.me.x - u.x) > 24 || Math.abs(host.me.y - u.y) > 20) continue;
      // Seven of them, one for each bit of it that is left
      const left = Math.ceil(((u.until - now) / (ALOOF_SEC * 1000)) * 7);
      for (let i = 0; i < Math.min(7, left); i++) {
        const a = now * 0.0016 + (i / 7) * Math.PI * 2;
        this.l.board(this.orb, u.x + Math.cos(a) * 0.85, u.y + Math.sin(a) * 0.4, u.z + 16, 9, 9, a, 0.85);
      }
      const o = u.hand !== null && u.hand > id ? this.up.get(u.hand) : null;
      if (!o) continue;
      const n = Math.max(3, Math.round(Math.hypot(o.x - u.x, o.y - u.y) * 7));
      for (let i = 1; i < n; i++) {
        const k = i / n;
        this.l.board(this.thread, u.x + (o.x - u.x) * k, u.y + (o.y - u.y) * k - 0.02, u.z + (o.z - u.z) * k + 13 - Math.sin(k * Math.PI) * 7, 3, 3);
      }
    }
  }
}
