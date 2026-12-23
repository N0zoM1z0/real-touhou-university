/** Green stilts (`shared/stilts.ts`): up a joint every few steps, and down all at once. */
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { JOINT_PX, MOST_JOINTS, RACK, RACK_REACH, Stilt, stiltPx } from "../shared/stilts";
import { Flight, flightShape, flightZ, lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const BELOW = ["Was that a heron?", "Somebody left two poles walking about.", "What is the weather like up there?", "Mind the cable car!", "I can see up to the knots.", "There's a shoe up there. There are two shoes."];
const TIMBER = ["TIMBER!", "It came down like a tree!", "Is it dead? Is it bamboo?", "Seven points. Bent knees.", "And THAT is why we take the bus."];
const LEANING = ["Are they fighting or hugging?", "Nobody breathe.", "It is an arch now. We should get lanterns."];
const HEARD: Readonly<Record<number, string>> = {
  2: "Were they always this long?",
  4: "They were cut this morning, and nobody has told them.",
  7: "Above the leaves. The people down there have partings in their hair.",
  10: "Somebody on the ground is talking to your feet.",
  [MOST_JOINTS]: "They have stopped growing. You have not stopped swaying.",
};
/** Poles stay where they fell for a bit. */
const LIE_MS = 1500;
const POLE_W = 6;

interface Up {
  skin: number;
  joints: number;
  /** In pixels, on the way to where it should be. */
  tall: number;
  /** Whom we lean on. */
  on: number | null;
  since: number;
  x: number;
  y: number;
  /** When they last took a step. */
  stepAt: number;
}

interface Down {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  joints: number;
  at: number;
  ms: number;
}

export class StiltView implements Outing {
  readonly solids: Solid[] = [];
  private readonly up = new Map<number, Up>();
  private readonly down: Down[] = [];
  private askedAt = 0;
  private frameAt = 0;
  private remarkAt = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private at(id: number): { x: number; y: number } | null {
    return id ? this.l.where(id) : this.l.host.me;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.id);
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    const u = this.up.get(id);
    switch (ev.a) {
      case Stilt.Up: {
        const joints = ev.to ?? 1;
        if (u) {
          if (joints > u.joints && near) playSfx("step");
          if (joints > u.joints && id === 0 && HEARD[joints]) host.toast(HEARD[joints], 3600);
          u.joints = joints;
          return;
        }
        this.up.set(id, { skin: ev.skin, joints, tall: 0, on: null, since: now, x: ev.x, y: ev.y, stepAt: 0 });
        if (id !== 0) return;
        host.settle();
        playSfx("boing");
        host.toast("Stilts, cut fresh this morning. Take them for a walk. X gets you down, one way or another.", 5200);
        return;
      }
      case Stilt.Lean:
        if (!u) return;
        u.on = this.own(ev.to ?? 0);
        u.since = now;
        if (id === 0) host.toast(`You and ${host.nameOf(ev.to ?? 0) ?? "somebody"} have met, at the top. Neither of you can get down first.`, 4800);
        if (near) {
          playSfx("headbutt");
          this.l.react(ev.x, ev.y, 9, 2, LEANING, now);
        }
        return;
      case Stilt.After:
        if (near) this.speak(id, id === 0 || u?.on === 0 ? "After you." : "No, after you.", now);
        return;
      case Stilt.Off:
        this.up.delete(id);
        return;
      case Stilt.Fall:
        this.fall(ev, id, near, now);
    }
  }

  forget(): void {
    this.up.clear();
  }

  private speak(id: number, text: string, now: number): void {
    const who = id ? this.l.host.entities().get(id) : this.l.host.me;
    if (!who) return;
    who.chatText = text;
    who.chatUntil = now + 2300;
  }

  private fall(ev: ToyEvent, id: number, near: boolean, now: number): void {
    const { host } = this.l;
    const tx = ev.tx ?? ev.x, ty = ev.ty ?? ev.y, d = Math.hypot(tx - ev.x, ty - ev.y);
    const ms = flightShape(Flight.Topple, d).durMs;
    this.up.delete(id);
    if (this.down.length > 12) this.down.shift();
    this.down.push({ id, x: ev.x, y: ev.y, tx, ty, joints: ev.to ?? 1, at: now, ms });
    if (near) {
      playSfx("catapult");
      window.setTimeout(() => {
        playSfx("land");
        host.shake(id === 0 ? 8 : 4, 300);
        this.l.react(tx, ty, 7, 3, TIMBER, performance.now());
        for (const e of host.entities().values()) if (e.id !== id && Math.hypot(e.x - tx, e.y - ty) < 2.4) this.l.hop(e.id, performance.now());
      }, ms);
    }
    if (id !== 0 || host.carried()) return;
    host.transport.throwPlayer(Flight.Topple, host.me.x, host.me.y, tx, ty, host.grid, now, [], "Timber.");
    if ((ev.to ?? 0) < 6) return;
    host.note("stilts");
    window.setTimeout(() => host.toast(`${Math.round(d)} tiles tall, and ${Math.round(d)} tiles long.`, 3600), ms + 200);
  }

  z(id: number, now: number): number {
    const u = this.up.get(id);
    if (!u) {
      // Nobody is drawn by this any more, but our own eyes go down with us
      const d = id === 0 ? this.down.find((q) => q.id === 0 && now - q.at < q.ms) : undefined;
      return d ? flightZ(flightShape(Flight.Topple, Math.hypot(d.tx - d.x, d.ty - d.y)), (now - d.at) / d.ms) : 0;
    }
    const since = now - u.stepAt;
    return u.tall + (since < 260 ? Math.abs(Math.sin((now / 130) % Math.PI)) * 3 : 0);
  }

  /** Whoever leans is drawn at an angle. */
  inside(id: number): boolean {
    return this.leaning(id) !== null;
  }

  tall(id: number): number {
    return this.leaning(id) ? 6 : 0;
  }

  private leaning(id: number): Up | null {
    const u = this.up.get(id);
    return u && u.on !== null && this.up.has(u.on) ? u : null;
  }

  holds(): boolean {
    return this.inside(0);
  }

  occupied(): boolean {
    return this.up.has(0) || this.label() !== null;
  }

  scare(): void {
    if (this.up.has(0)) this.ask(Stilt.Fall);
  }

  private ask(a: Stilt): void {
    const { host } = this.l;
    const i = host.intent();
    const [fx, fy] = host.me.dir === Dir.Left ? [-1, 0] : host.me.dir === Dir.Right ? [1, 0] : host.me.dir === Dir.Up ? [0, 1] : [0, -1];
    host.send({ k: "stilt", x: host.me.x, y: host.me.y, a, to: headingOf(i.x, i.y) || headingOf(fx, fy) });
  }

  label(): string | null {
    const { host } = this.l;
    const u = this.up.get(0);
    if (u) return this.inside(0) ? "After you" : stiltPx(u.joints) >= 48 ? "Timber" : "Get down";
    return host.free() && Math.hypot(host.me.x - RACK.x, host.me.y - RACK.y) <= RACK_REACH - 0.2 ? "Try the green stilts" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    this.ask(this.up.has(0) ? Stilt.Fall : Stilt.Up);
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    for (let i = this.down.length - 1; i >= 0; i--) if (now - this.down[i]!.at > this.down[i]!.ms + LIE_MS) this.down.splice(i, 1);
    for (const [id, u] of this.up) {
      const at = this.at(id);
      if (!at || (id === 0 && !outdoors)) {
        this.up.delete(id);
        continue;
      }
      if (Math.hypot(at.x - u.x, at.y - u.y) > 0.01) u.stepAt = now;
      u.x = at.x;
      u.y = at.y;
      const want = stiltPx(u.joints);
      // It comes up under one with a bounce
      u.tall += (want - u.tall) * (1 - Math.exp(-dt * 7));
    }
    const { me } = this.l.host;
    if (now < this.remarkAt) return;
    this.remarkAt = now + 6000;
    for (const [, u] of this.up) if (u.joints >= 6 && Math.hypot(u.x - me.x, u.y - me.y) < 14) return this.l.react(u.x, u.y, 6, 1, BELOW, now);
  }

  // ── Pictures ──

  private readonly poles = new Map<number, SpriteRef>();
  private stand: SpriteRef | null = null;

  /** `n` joints of it, and a peg to stand on. */
  private pole(n: number): SpriteRef {
    let ref = this.poles.get(n);
    if (!ref) {
      const h = stiltPx(n) + 6;
      this.poles.set(n, (ref = this.l.art(POLE_W, h, (box) => {
        box(0, 0, POLE_W, h, "#1c3322");
        box(1, 0, POLE_W - 2, h, "#5d9c45");
        box(1, 0, 1, h, "#a9d46c");
        box(POLE_W - 2, 0, 1, h, "#3a7540");
        for (let y = h - 9; y > 0; y -= JOINT_PX) {
          box(0, y, POLE_W, 1, "#d8e4a4");
          box(0, y + 1, POLE_W, 1, "#23482e");
        }
        box(0, 5, POLE_W, 2, "#8a5a30");
      })));
    }
    return ref;
  }

  private rack(): SpriteRef {
    return (this.stand ??= this.l.art(34, 46, (box) => {
      for (const [x, lean] of [[6, 3], [13, 2], [22, -3], [28, -2]] as const) {
        for (let y = 0; y < 40; y++) {
          const at = Math.round(x + (lean * (40 - y)) / 20);
          box(at - 1, y + 4, 5, 1, "#1c3322");
          box(at, y + 4, 3, 1, y % 11 === 0 ? "#d8e4a4" : "#6fae4e");
        }
      }
      box(0, 24, 34, 5, "#2a1a12");
      box(1, 25, 32, 3, "#8a5a30");
      box(2, 25, 30, 1, "#b98348");
      for (const x of [1, 29]) {
        box(x, 22, 4, 24, "#2a1a12");
        box(x + 1, 23, 2, 22, "#8a5a30");
      }
    }));
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, alpha = 1, bare = true): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot, bare, alpha });
  }

  /** A pole from the ground at x, y to a point `px` across and `up` above it, both in pixels. */
  private lean(n: number, x: number, y: number, px: number, up: number, alpha = 1): void {
    const long = Math.hypot(px, up);
    this.add(this.pole(n), x + px / 64, y, up / 2, POLE_W, long + 6, Math.atan2(px, up), alpha);
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    const { me } = host;
    if (host.room() !== "outside") return;
    if (Math.abs(me.x - RACK.x) < 24 && Math.abs(me.y - RACK.y) < 18) this.add(this.rack(), RACK.x, RACK.y + 0.4, 22, 34, 46, 0, 1, false);
    for (const [id, u] of this.up) {
      if (Math.abs(me.x - u.x) > 24 || Math.abs(me.y - u.y) > 20) continue;
      const lean = this.leaning(id);
      if (lean) {
        this.arch(id, u, now);
        continue;
      }
      const going = now - u.stepAt < 200;
      const sway = Math.sin(now * 0.0023 + id) * u.joints * 0.35;
      for (const s of [-1, 1]) {
        const lift = going ? Math.max(0, Math.sin((now / 130) + (s > 0 ? Math.PI : 0))) * 5 : 0;
        this.add(this.pole(u.joints), u.x + (s * 7) / 32, u.y - 0.02, (u.tall + 6) / 2 + lift, POLE_W, u.tall + 6, ((sway - s * 1.5) / Math.max(30, u.tall)) * 0.6);
      }
    }
    for (const d of this.down) this.topple(d, now);
  }

  /** Two people, head to head. */
  private arch(id: number, u: Up, now: number): void {
    const { host } = this.l;
    const o = this.up.get(u.on!)!;
    const side = u.x < o.x || (u.x === o.x && (id || host.myId()) < (u.on || host.myId())) ? 1 : -1;
    const tilt = Math.min(1, (now - u.since) / 420) * side * (0.3 + Math.sin(now * 0.004) * 0.025);
    const foot = side * -((Math.sin(0.3) * u.tall) / 32 - Math.abs(o.x - u.x) / 2 + 0.24);
    const x = u.x + foot * Math.min(1, (now - u.since) / 420);
    const px = Math.sin(tilt) * u.tall, up = Math.cos(tilt) * u.tall;
    for (const s of [-1, 1]) this.lean(u.joints, x + (s * 6) / 32, u.y - 0.02, px, up);
    const body = slice(this.l, lookSprite(host.skins, id ? u.skin : host.mySkin()), side > 0 ? Dir.Right : Dir.Left, 1);
    this.add(body, x + (px + Math.sin(tilt) * 14) / 32, u.y - 0.03, up + 15, 32, 32, tilt * 1.4);
  }

  private topple(d: Down, now: number): void {
    const u = Math.min(1, (now - d.at) / d.ms);
    const px = (d.tx - d.x) * 32 * u, along = (d.ty - d.y) * 32 * u;
    const up = flightZ(flightShape(Flight.Topple, Math.hypot(d.tx - d.x, d.ty - d.y)), u);
    const alpha = Math.min(1, (d.ms + LIE_MS - (now - d.at)) / 400);
    for (const s of [-1, 1]) this.lean(d.joints, d.x + (s * 6) / 32, d.y - 0.02, px, Math.abs(up + along) < 5 ? 5 : up + along, alpha);
  }
}

