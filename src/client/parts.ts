/**
 * A house with people in it (`parts.ts`): which room we are in, whose key it is, and who is told what. Each thing one can
 * do in there is a `Part` of its own. Eientei (`house.ts`) and the Scarlet Devil Mansion (`mansion.ts`) are both one.
 */
import type { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import type { ToyEvent, ToyKind } from "../shared/toys";
import type { RemoteEntity } from "./net";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import type { PartyLender } from "./toys_party";

export interface HouseLender extends PartyLender {
  spin(id: number, until: number): void;
  shade(who: { name: string; skin: number }, x: number, y: number, z: number, dir: Dir, moving: boolean): void;
  words(text: string, x: number, y: number, z: number): void;
  /** Through the door marked `id`. */
  door(id: string): void;
}

export interface Act {
  /** The lowest one gets the key. */
  rank: number;
  label: string;
  run(now: number): void;
}

/** A room that is somewhere to play: this one, or the Netherworld. */
export interface RoomView {
  readonly solids: Solid[];
  readonly since: number;
  readonly inside: boolean;
  label(): string | null;
  use(now: number): boolean;
  slip(now: number): string | null;
  z(id: number, now: number): number;
  alpha(id: number): number;
  footing(): number;
  slick?(x: number, y: number): boolean;
  holds?(now: number): boolean;
  /** There is something to see that many pixels further up. */
  look?(): number;
  /** How big they are in here, if that is not up to them. */
  size?(id: number, now: number): number;
  /** And how fast, against walking. */
  pace?(): number;
  /** The keys say something else in here than where to go. */
  deaf?(): boolean;
  /** Shift and X. */
  quit?(): boolean;
  collect(now: number): void;
}

/** One thing to do in one room. `id` 0 is us, as everywhere. */
export interface Part {
  /** Null: wherever in the house, and it keeps what it knows from one room to the next. */
  readonly room: string | null;
  readonly kinds: readonly ToyKind[];
  /** We have just come in, or just gone. */
  reset(): void;
  on(ev: ToyEvent, id: number, now: number): void;
  tick(now: number, dt: number): void;
  act(now: number): Act | null;
  slip?(now: number): string | null;
  draw(now: number, solids: Solid[]): void;
  z?(id: number, now: number): number;
  /** Drawn by us instead. */
  hides?(id: number): boolean;
  footing?(): boolean;
  slick?(x: number, y: number): boolean;
  holds?(now: number): boolean;
  look?(): number;
  size?(id: number, now: number): number;
  pace?(): number;
  deaf?(): boolean;
  /** Out of whatever we have got into. */
  quit?(): boolean;
}

/** One push, given as soon as our own feet have been told to slide. */
export class Nudge {
  private go: { dx: number; dy: number; from: number; until: number } | null = null;

  give(dx: number, dy: number, now: number, ms = 700): void {
    this.go = { dx, dy, from: now + 45, until: now + ms };
  }

  get on(): boolean {
    return this.go !== null;
  }

  tick(host: HouseLender["host"], now: number): void {
    const g = this.go;
    if (!g) return;
    if (now >= g.from && (g.dx || g.dy)) {
      host.shove(g.dx, g.dy);
      g.dx = g.dy = 0;
    }
    if (now > g.until) this.go = null;
  }

  stop(): void {
    this.go = null;
  }
}

/** Along the floor on one's front, to a certain place, or as far as there is floor. */
export class Glide {
  private way: { x: number; y: number; tx: number; ty: number; from: number; ms: number } | null = null;

  go(me: { x: number; y: number }, tx: number, ty: number, ms: number, now: number): void {
    this.way = { x: me.x, y: me.y, tx, ty, from: now, ms };
  }

  get on(): boolean {
    return this.way !== null;
  }

  tick(host: HouseLender["host"], now: number, dt: number): void {
    const w = this.way;
    if (!w) return;
    const u = Math.min(1, (now - w.from) / w.ms), k = 1 - (1 - u) ** 2;
    const dx = w.x + (w.tx - w.x) * k - host.me.x, dy = w.y + (w.ty - w.y) * k - host.me.y, d = Math.hypot(dx, dy);
    if (d > 0.02) host.tug((dx / d) * Math.min(120, d * 62) * dt, (dy / d) * Math.min(120, d * 62) * dt, true);
    if (now > w.from + w.ms + 60) this.way = null;
  }

  stop(): void {
    this.way = null;
  }
}

/** What the parts have in common: somebody to ask, and a drawer for pictures. */
export class Kit {
  private readonly refs = new Map<string, SpriteRef>();
  private readonly told = new Set<string>();

  constructor(readonly l: HouseLender) {}

  ref(key: string, w: number, h: number, draw: Parameters<PartyLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  once(key: string, text: string, ms = 5000): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  resident(charId: string): RemoteEntity | null {
    const { host } = this.l;
    for (const e of host.entities().values()) if (e.isNpc && host.skins[e.skinIdx]?.id === charId) return e;
    return null;
  }

  says(e: RemoteEntity | null, text: string, now: number, ms = 3400): void {
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  /** The sheet somebody is wearing. */
  sheet(id: number): string {
    const { host } = this.l;
    const skin = id === 0 ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? 0);
    return host.skins[skin % Math.max(1, host.skins.length)]?.sprite ?? "characters/player.png";
  }

  /** Asleep. */
  get zed(): SpriteRef {
    return this.ref("zed", 7, 7, (box) => {
      box(0, 0, 7, 2, "#f4f0ff");
      box(3, 2, 2, 2, "#f4f0ff");
      box(1, 4, 2, 1, "#f4f0ff");
      box(0, 5, 7, 2, "#f4f0ff");
    });
  }

  /** Dug by Tewi, and covered over with care. */
  get pit(): SpriteRef {
    return this.ref("pit", 46, 22, (box) => {
      for (let y = 0; y < 22; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 10.5) / 11) ** 2)) * 23;
        box(23 - half, y, half * 2, 1, y < 5 ? "#7f8074" : "#8e8f80");
        if (y > 2 && y < 20) box(23 - half + 4, y, Math.max(0, half * 2 - 8), 1, y < 8 ? "#1a1318" : "#2c2026");
      }
      for (const [x, y] of [[2, 6], [40, 4], [6, 18], [36, 18]] as const) box(x, y, 5, 2, "#7fa35c");
    });
  }

  /** Only as far down as the collar, for people who are in something. */
  head(sheet: string): SpriteRef | null {
    const whole = this.l.sprite(sheet);
    if (!whole) return null;
    return { ...whole, sx: whole.sx + whole.w / 3, sy: whole.sy, w: whole.w / 3, h: 20 };
  }
}

export class HouseView implements RoomView {
  readonly solids: Solid[] = [];
  since = 0;
  private where = "";
  private last = 0;
  private usedAt = 0;
  private readonly parts: readonly Part[];

  constructor(private readonly l: HouseLender, furnish: (kit: Kit) => readonly Part[]) {
    this.parts = furnish(new Kit(l));
  }

  get inside(): boolean {
    return this.where !== "";
  }

  private *here(): Generator<Part> {
    for (const p of this.parts) if (p.room === this.where || (p.room === null && this.where)) yield p;
  }

  on(ev: ToyEvent, now: number): void {
    const id = ev.id === this.l.host.myId() ? 0 : ev.id;
    for (const p of this.parts) if (p.kinds.includes(ev.k)) p.on(ev, id, now);
  }

  tick(now: number, here: boolean): void {
    const room = here ? this.l.host.room() : "";
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (room !== this.where) {
      // On the way out only: what the server says about a room arrives before the room does
      for (const p of this.here()) if (p.room !== null || !room) p.reset();
      this.where = room;
      this.since = now;
      this.solids.length = 0;
    }
    for (const p of this.here()) p.tick(now, dt);
  }

  private act(now: number): Act | null {
    let best: Act | null = null;
    for (const p of this.here()) {
      const a = p.act(now);
      if (a && (!best || a.rank < best.rank)) best = a;
    }
    return best;
  }

  label(): string | null {
    return this.act(performance.now())?.label ?? null;
  }

  use(now: number): boolean {
    const a = this.act(now);
    if (!a) return false;
    if (now - this.usedAt < 110) return true;
    this.usedAt = now;
    a.run(now);
    return true;
  }

  slip(now: number): string | null {
    for (const p of this.here()) {
      const s = p.slip?.(now);
      if (s) return s;
    }
    return null;
  }

  z(id: number, now: number): number {
    let px = 0;
    for (const p of this.here()) px += p.z?.(id, now) ?? 0;
    return px;
  }

  alpha(id: number): number {
    for (const p of this.here()) if (p.hides?.(id)) return 0;
    return 1;
  }

  footing(): number {
    for (const p of this.here()) if (p.footing?.()) return Ride.Feet;
    return 0;
  }

  slick(x: number, y: number): boolean {
    for (const p of this.here()) if (p.slick?.(x, y)) return true;
    return false;
  }

  holds(now: number): boolean {
    for (const p of this.here()) if (p.holds?.(now)) return true;
    return false;
  }

  deaf(): boolean {
    for (const p of this.here()) if (p.deaf?.()) return true;
    return false;
  }

  look(): number {
    let px = 0;
    for (const p of this.here()) px += p.look?.() ?? 0;
    return px;
  }

  size(id: number, now: number): number {
    let k = 1;
    for (const p of this.here()) k *= p.size?.(id, now) ?? 1;
    return k;
  }

  pace(): number {
    let k = 1;
    for (const p of this.here()) k *= p.pace?.() ?? 1;
    return k;
  }

  quit(): boolean {
    for (const p of this.here()) if (p.quit?.()) return true;
    return false;
  }

  collect(now: number): void {
    this.solids.length = 0;
    for (const p of this.here()) p.draw(now, this.solids);
  }
}
