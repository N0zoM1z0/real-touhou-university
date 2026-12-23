/** Mind your head (`shared/heads.ts`): one goes one way and one goes the other, and we look out of the first. */
import { CAPE, CAPE_REACH, Head, KICK_REACH, ROLL_MS } from "../shared/heads";
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { cutout, stride } from "./crowd";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const EEK = ["AAAAAAH!", "Excuse me, you dropped your... AAAH!", "It is still TALKING!", "Is that… is that a *head*?", "Sekibanki, not again.", "Nice hair."];
const NECK = 19;

interface Loose {
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
}

export class HeadsView implements Outing {
  readonly solids: Solid[] = [];
  private readonly capes = new Map<number, number>();
  private readonly loose = new Map<number, Loose>();
  private askedAt = 0;
  private onAt = -Infinity;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    // It is told again now and then, for whoever has only just walked up
    if (ev.a === Head.Cape && ev.to && this.capes.has(id)) return;
    if (ev.a === Head.Off && this.loose.has(id) && ev.x === ev.tx && ev.y === ev.ty) return;
    if (ev.a === Head.Cape) {
      if (ev.to) this.capes.set(id, ev.skin);
      else {
        this.capes.delete(id);
        this.loose.delete(id);
      }
      if (id !== 0) return;
      this.onAt = now;
      host.settle();
      host.toast(ev.to ? "Sekibanki's spare cape. It fits, but the neck feels loose. Do not walk into anybody. X takes your head off on purpose, Shift+X hands the cape back." : "The cape goes back on its hook. Everything is attached again.", ev.to ? 6800 : 3200);
    } else if (ev.a === Head.Off) {
      const fresh = !this.loose.has(id);
      this.loose.set(id, { x: ev.x, y: ev.y, tx: ev.tx ?? ev.x, ty: ev.ty ?? ev.y, at: now });
      if (near) {
        playSfx(ev.to ? "headbutt" : "boing");
        window.setTimeout(() => this.l.react(ev.tx ?? ev.x, ev.ty ?? ev.y, 5, 3, EEK, performance.now()), 500);
      }
      if (id !== 0) return;
      if (fresh) host.toast("There it goes. You can still see. What you can see is mostly grass. Walk your body over here and pick yourself up.", 5600);
      else if (ev.to) host.toast(`${host.nameOf(ev.to) ?? "Somebody"} has kicked your head. They say they thought it was a ball.`, 3600);
    } else if (ev.a === Head.On) {
      this.loose.delete(id);
      if (near) playSfx("catch");
      if (id !== 0) return;
      this.onAt = now;
      host.note("head");
      const n = ev.to ?? 0;
      host.toast(ev.tx ? "A polite stranger brings it back under one arm." : n === 0 ? "Click. Back on, and nearly straight." : `Click. Back on, after ${n} kick${n === 1 ? "" : "s"}. There is grass in your hair.`, 3800);
    }
  }

  forget(): void {
    this.capes.clear();
    this.loose.clear();
  }

  private roll(h: Loose, now: number): { x: number; y: number; z: number; u: number } {
    const u = Math.min(1, (now - h.at) / ROLL_MS);
    const e = 1 - (1 - u) * (1 - u);
    // Three bounces, each one less serious
    const z = Math.abs(Math.sin(u * Math.PI * 2.5)) * 30 * (1 - u) + (u < 0.2 ? 20 * (1 - u * 5) : 0);
    return { x: h.x + (h.tx - h.x) * e, y: h.y + (h.ty - h.y) * e, z, u };
  }

  /** Where we are looking from. */
  gaze(now: number): { x: number; y: number } | null {
    const h = this.loose.get(0);
    return h ? this.roll(h, now) : null;
  }

  inside(id: number): boolean {
    return this.loose.has(id);
  }

  private kickable(): number {
    const { me } = this.l.host;
    const now = performance.now();
    for (const [id, h] of this.loose) if (id !== 0 && now - h.at > ROLL_MS && Math.hypot(me.x - h.tx, me.y - h.ty) <= KICK_REACH - 0.2) return id;
    return 0;
  }

  label(): string | null {
    const { host } = this.l;
    if (!host.free()) return null;
    if (this.kickable()) return "Kick the, er, ball";
    if (this.loose.has(0)) return null;
    if (this.capes.has(0)) return "Take your head off";
    return Math.hypot(host.me.x - CAPE.x, host.me.y - CAPE.y) <= CAPE_REACH - 0.2 ? "Try on the red cape" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    const id = this.kickable();
    if (id) this.ask(Head.Kick, id);
    else if (this.capes.has(0)) this.lose();
    else this.ask(Head.Cape, 1);
    return true;
  }

  private ask(a: Head, to: number): void {
    const { host } = this.l;
    host.send({ k: "head", x: host.me.x, y: host.me.y, a, to });
  }

  /** The way we are going, or facing. */
  private lose(): void {
    const { me } = this.l.host;
    const i = this.l.host.intent();
    this.ask(Head.Off, headingOf(i.x, i.y) || (me.dir === Dir.Up ? 1 : me.dir === Dir.Right ? 3 : me.dir === Dir.Down ? 5 : 7));
  }

  drop(): boolean {
    if (!this.capes.has(0)) return false;
    this.ask(Head.Cape, 0);
    return true;
  }

  slip(): string | null {
    const h = this.loose.get(0);
    if (h) return `You are over here. Your body is ${bearing(this.l.host.me.x - h.tx, this.l.host.me.y - h.ty)}`;
    return this.capes.has(0) ? "Mind your head · Shift+X or hold the button to hand the cape back" : null;
  }

  tick(now: number, outdoors: boolean): void {
    if (!outdoors) {
      // It is a cape for outdoors, and the room thinks so too
      this.capes.delete(0);
      this.loose.delete(0);
    }
    if (!outdoors || !this.capes.has(0) || this.loose.has(0) || now - this.onAt < 1500 || now - this.askedAt < 1200) return;
    const { host } = this.l;
    if (!host.me.moving || !host.free()) return;
    for (const e of host.entities().values()) {
      if (e.sitting || Math.hypot(e.x - host.me.x, e.y - host.me.y) > 0.75) continue;
      this.askedAt = now;
      host.shake(4, 200);
      this.lose();
      return;
    }
  }

  // ── Pictures ──

  private hook: SpriteRef | null = null;
  private cape: SpriteRef | null = null;

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, bare = true): void {
    if (ref) this.solids.push({ ref, x, y: y - this.solids.length * 0.003, z, w, h, rot, bare });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    this.hook ??= this.l.art(26, 46, (box) => {
      box(11, 0, 4, 44, "#2a2433");
      box(12, 1, 2, 42, "#a5703f");
      box(5, 42, 16, 4, "#2a2433");
      box(4, 7, 18, 26, "#2a2433");
      box(5, 8, 16, 24, "#b5342c");
      box(5, 8, 3, 24, "#8a2430");
      box(17, 8, 3, 24, "#d9574c");
      box(8, 5, 10, 5, "#2a2433");
      box(9, 6, 8, 3, "#d9574c");
      box(12, 9, 2, 3, "#2f6fb0");
    });
    this.cape ??= this.l.art(18, 7, (box) => {
      box(1, 0, 16, 6, "#2a2433");
      box(2, 0, 14, 5, "#b5342c");
      box(4, 0, 10, 2, "#d9574c");
      box(8, 2, 2, 5, "#2f6fb0");
    });
    if (Math.abs(host.me.x - CAPE.x) < 24 && Math.abs(host.me.y - CAPE.y) < 18) this.add(this.hook, CAPE.x, CAPE.y, 23, 26, 46, 0, false);
    for (const [id, skin] of this.capes) {
      const at = this.l.where(id);
      const e = id ? host.entities().get(id) : null;
      if (!at || (id && !e)) continue;
      const who = e ?? host.me;
      const h = this.loose.get(id);
      const look = id === 0 ? host.mySkin() : skin;
      if (!h) {
        if (at.z < 1) this.add(this.cape, at.x, at.y - 0.05, 14, 18, 7);
        continue;
      }
      const moving = who.moving, dir = who.dir;
      this.add(cutout(this.l, look, dir, stride(now, moving), NECK, 32), at.x, at.y, 32 - NECK - 3.5, 32, 32 - NECK, 0, false);
      this.add(this.cape, at.x, at.y, 15, 18, 7);
      const p = this.roll(h, now);
      const spin = p.u < 1 ? (Math.sign(h.tx - h.x) || 1) * p.u * Math.PI * 4 : Math.sin(now * 0.002) * 0.12;
      this.add(cutout(this.l, look, Dir.Down, 1, 1, NECK), p.x, p.y, 10 + p.z, 32, NECK - 1, spin, false);
    }
  }
}
