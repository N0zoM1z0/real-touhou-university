/**
 * From inside the coat, the toad and the snowball (`shared/carrier.ts`). The server says where the thing is a few times a
 * second; this keeps it moving in between, hides whoever is in it, and throws us out when the time comes.
 */
import { Crowd } from "../shared/carrier";
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { Flight, lookSprite, type ToyEvent, type ToyKind } from "../shared/toys";
import type { Head } from "./convoy";
import type { Outing, OutingLender } from "./outings";
import type { Carriage } from "./riding";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const cuts = new Map<string, SpriteRef>();

/** Part of somebody: rows `from` to `to` of the 32 they are high, and `inset` off either side. Null if they are a lantern. */
export function cutout(l: OutingLender, look: number, dir: Dir, step: number, from: number, to: number, inset = 0): SpriteRef | null {
  return slice(l, lookSprite(l.host.skins, look), dir, step, from, to, inset);
}

/** The same, for people who are nobody's look. */
export function slice(l: Pick<OutingLender, "sprite">, path: string, dir: Dir, step: number, from = 0, to = 32, inset = 0): SpriteRef | null {
  const sheet = path.startsWith("characters/") ? l.sprite(path) : null;
  if (!sheet) return null;
  const key = `${path}:${dir}:${step}:${from}:${to}:${inset}:${sheet.w}:${sheet.sx}`;
  let ref = cuts.get(key);
  if (!ref) {
    if (cuts.size > 600) cuts.clear();
    const fw = sheet.w / 3, fh = sheet.h / 4, k = fh / 32;
    cuts.set(key, (ref = { img: sheet.img, sx: sheet.sx + step * fw + inset * k, sy: sheet.sy + dir * fh + from * k, w: fw - inset * 2 * k, h: (to - from) * k }));
  }
  return ref;
}

/** Which foot is forward. */
export const stride = (now: number, moving: boolean): number => (moving ? (Math.floor(now / 160) & 1 ? 2 : 0) : 1);

export interface Inside {
  place: number;
  skin: number;
}

export abstract class CrowdView implements Outing, Carriage {
  readonly solids: Solid[] = [];
  x: number;
  y: number;
  protected vx = 0;
  protected vy = 0;
  protected gauge = 0;
  protected left = 0;
  protected heard = { x: 0, y: 0, at: -Infinity };
  private frameAt = 0;
  protected readonly riders = new Map<number, Inside>();
  private sent = { want: 0, at: 0 };
  private askedAt = 0;

  constructor(protected readonly l: OutingLender, private readonly k: ToyKind, private readonly id: number, private readonly home: { readonly x: number; readonly y: number }) {
    this.x = home.x;
    this.y = home.y;
  }

  protected abstract readonly enter: string;
  protected abstract readonly key: string;
  protected abstract readonly intro: string;
  protected abstract reach(): number;
  protected abstract over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void;
  protected abstract status(): string;
  protected abstract draw(now: number): void;
  /** How far above our own head the name should go, so that it is not on somebody's face. */
  protected abstract height(): number;
  protected acted(_what: number, _ev: ToyEvent, _near: boolean, _now: number): void {}
  protected said(_line: number): string | null {
    return null;
  }
  /** Something it should know about us before we get in. */
  protected fare(): number {
    return 0;
  }
  /** Somebody got in who was not there before. */
  protected joined(_id: number, _now: number): void {}
  /** Does it keep to what the server says between poses? */
  protected readonly glides: boolean = true;

  protected get running(): boolean {
    return performance.now() - this.heard.at < 1500;
  }

  protected get aboard(): boolean {
    return this.riders.has(0);
  }

  /** In order, first one first. */
  protected get inOrder(): Array<[number, Inside]> {
    return [...this.riders].sort((p, q) => p[1].place - q[1].place);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 15;
    switch (ev.a) {
      case Crowd.Pose:
        if (!this.running && this.glides) {
          this.x = ev.x;
          this.y = ev.y;
        }
        this.heard = { x: ev.x, y: ev.y, at: now };
        this.vx = ev.tx ?? 0;
        this.vy = ev.ty ?? 0;
        this.gauge = ev.to ?? 0;
        this.left = ev.at ?? 0;
        return;
      case Crowd.In: {
        const fresh = !this.riders.has(id);
        this.riders.set(id, { place: ev.to ?? 0, skin: ev.skin });
        // The first pose is still on its way
        if (!this.running) this.heard = { x: ev.x, y: ev.y, at: now };
        if (id !== 0) {
          this.l.riding()?.hold(id, this.id, now);
          if (fresh) this.joined(id, now);
          return;
        }
        if (!fresh) return;
        host.settle();
        this.l.riding()?.takeHold(this.id, now);
        this.heldAt = now;
        host.toast(this.intro, 7000);
        this.joined(0, now);
        return;
      }
      case Crowd.Out:
        if (!this.riders.delete(id)) return;
        if (id !== 0) return this.l.riding()?.release(id);
        if (ev.tx === undefined || ev.ty === undefined) return this.l.riding()?.letGo();
        this.l.riding()?.thrown();
        return host.transport.throwPlayer((ev.to ?? Flight.Toss) as Flight, ev.x, ev.y, ev.tx, ev.ty, host.grid, now, [], "Out you go.");
      case Crowd.Say: {
        const e = host.entities().get(ev.id);
        const line = this.said(ev.to ?? 0);
        if (!e || !line) return;
        e.chatText = line;
        e.chatUntil = now + 2300;
        return;
      }
      case Crowd.Act:
        return this.acted(ev.to ?? 0, ev, near, now);
      case Crowd.Over:
        // Whoever was thrown is out already, and wants to hear about it all the same
        this.over(ev.to ?? 0, ev, now - this.wasIn < 1500, near, now);
        this.end();
    }
  }

  private wasIn = -Infinity;
  private heldAt = 0;

  forget(): void {
    this.end();
  }

  private end(): void {
    const mine = this.aboard;
    for (const id of this.riders.keys()) if (id) this.l.riding()?.release(id);
    this.riders.clear();
    this.heard.at = -Infinity;
    this.vx = this.vy = 0;
    if (mine) this.l.riding()?.letGo();
    if (!this.glides) return;
    this.x = this.home.x;
    this.y = this.home.y;
  }

  head(): Head | null {
    return this.running ? { x: this.x, y: this.y, dir: this.facing(), ride: Ride.Boat } : null;
  }

  protected facing(): Dir {
    if (Math.hypot(this.vx, this.vy) < 0.4) return Dir.Down;
    return Math.abs(this.vx) > Math.abs(this.vy) ? (this.vx < 0 ? Dir.Left : Dir.Right) : this.vy > 0 ? Dir.Up : Dir.Down;
  }

  seat(_id: number): { x: number; y: number; up: number } {
    return { x: this.x, y: this.y, up: 0 };
  }

  tall(id: number): number {
    return this.inside(id) ? this.height() : 0;
  }

  inside(id: number): boolean {
    return this.riders.has(id) && this.running;
  }

  /** Between one pose and the next. */
  protected glide(dt: number, now: number): void {
    const age = Math.min(0.3, (now - this.heard.at) / 1000);
    const k = 1 - Math.exp(-dt * 11);
    this.x += this.vx * dt + (this.heard.x + this.vx * age - this.x) * k;
    this.y += this.vy * dt + (this.heard.y + this.vy * age - this.y) * k;
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    // If it was us who stood still, what they have said meanwhile is still on its way
    if (now - this.frameAt > 500 && this.riders.size > 0) this.heard.at = Math.max(this.heard.at, now - 700);
    this.frameAt = now;
    this.l.riding()?.carriage(this.id, this.running ? this : null);
    if (!this.running) {
      if (this.riders.size > 0) this.end();
      return;
    }
    if (this.glides) this.glide(dt, now);
    if (!this.aboard || !outdoors) return;
    this.wasIn = now;
    const { host } = this.l;
    // They have us aboard, and we are standing on the ground
    if (this.l.riding()?.towed) this.heldAt = now;
    else if (now - this.heldAt > 1200) {
      this.heldAt = now;
      this.ask(Crowd.Out);
    }
    const i = host.intent();
    const want = headingOf(i.x, i.y);
    if (want === this.sent.want ? now - this.sent.at < 1200 : now - this.sent.at < 90) return;
    this.sent = { want, at: now };
    this.ask(Crowd.Want, want);
  }

  protected ask(a: Crowd, to = 0): void {
    const { host } = this.l;
    host.send({ k: this.k, x: host.me.x, y: host.me.y, a, to });
  }

  label(): string | null {
    const { host } = this.l;
    if (this.aboard) return this.left > 0 ? this.key : null;
    return host.free() && Math.hypot(host.me.x - this.x, host.me.y - this.y) <= this.reach() ? this.enter : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    if (!this.aboard) this.ask(Crowd.In, this.fare());
    else this.ask(Crowd.Act);
    return true;
  }

  drop(): boolean {
    if (!this.aboard) return false;
    this.ask(Crowd.Out);
    return true;
  }

  slip(): string | null {
    return this.aboard ? this.status() : null;
  }

  protected look(id: number, r: Inside): number {
    return id === 0 ? this.l.host.mySkin() : r.skin;
  }

  protected add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, bare = true): void {
    // One in front of the other, in the order they are drawn
    if (ref) this.solids.push({ ref, x, y: y - this.solids.length * 0.003, z, w, h, rot, bare });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { me, room } = this.l.host;
    if (room() !== "outside" || Math.abs(me.x - this.x) > 26 || Math.abs(me.y - this.y) > 20) return;
    this.draw(now);
  }
}
