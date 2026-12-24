/** Tenshi, her keystone, the crack, and whoever is in it (`shared/quake.ts`). */
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { crackOf, DARE_REACH, gapAt, GRIP, OPEN_SEC, PULL_REACH, Quake, RUN, type Step, TENSHI_ID, WAIT_SEC, WINDUP } from "../shared/quake";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const TENSHI = "characters/tenshi.png";
const FALL = 1.6;
const HOVER = 24;
const SHUT = OPEN_SEC + WINDUP;
const BORED = ["So this is the ground.", "Heaven is SO dull. It is all songs up there.", "Nothing here has fallen over. How sad.", "Is that all as solid as it looks?", "I bet nobody here dares me to stamp."];
const PROUD = ["HA HA HA HA!", "That was only the left foot!", "Did you see the bus?", "You are all so SHORT now!", "Somebody pull that one out. No, wait. Not yet."];
const OWN = ["I meant to do that.", "This is a very good crack. I am inspecting it.", "…Do not tell Iku.", "You may pull. As a favour. To YOU."];
const SHAKEN = ["The GROUND did that.", "It is her again!", "Mind the gap. The other sort.", "Who dared her? WHO?", "My tea is in it."];
const DEEP = ["I can see everybody's shoes.", "Do not water me.", "I am a carrot. This is my life now.", "It is quite warm in here.", "Is the bus still coming?"];
const FREED = ["I felt a pop.", "I have lost a shoe.", "Taller. I am much taller.", "Never mind how it was down there.", "Put me back, it was cosy."];

interface Neck {
  skin: number;
  x: number;
  y: number;
  grip: number;
  tugAt: number;
  sayAt: number;
}

export class QuakeView implements Outing {
  readonly solids: Solid[] = [];
  private here: { x: number; y: number; at: number } | null = null;
  private crack: { x: number; y: number; at: number; arms: Step[][]; seed: number; hit: boolean } | null = null;
  private readonly necks = new Map<number, Neck>();
  private line = { text: "", until: 0, next: 0 };
  private leftAt = 0;
  private left: { x: number; y: number } | null = null;
  private pressAt = 0;
  private jumpAt = -Infinity;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private send(a: Quake, to?: number): void {
    const { host } = this.l;
    host.send({ k: "quake", x: host.me.x, y: host.me.y, a, to });
  }

  private say(lines: readonly string[], now: number, ms = 3400): void {
    this.line = { text: lines[Math.floor(Math.random() * lines.length)]!, until: now + ms, next: now + ms + 3000 + Math.random() * 4000 };
  }

  private speak(id: number, lines: readonly string[]): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = lines[Math.floor(Math.random() * lines.length)]!;
    e.chatUntil = performance.now() + 3200;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = host.clockSec(now), id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Quake.Here:
        this.here = { x: ev.x, y: ev.y, at: ev.at ?? clock };
        this.line.next = now + 3000;
        if (this.far(ev.x, ev.y) < 16 && clock - this.here.at < 2) host.toast("Something has come down from heaven, sitting on a rock. It is bored.", 4600);
        break;
      case Quake.Stamp:
        this.here = null;
        this.necks.clear();
        this.crack = { x: ev.x, y: ev.y, at: ev.at ?? clock, arms: crackOf(ev.x, ev.y, ev.tx ?? 0, ev.to ?? 0), seed: ev.to ?? 0, hit: false };
        this.say(["The earth is QUITE solid, is it?"], now, 1500);
        if (this.far(ev.x, ev.y) < 18) host.toast("She has lifted her foot. When the crack gets to you: jump.", 2600);
        break;
      case Quake.Stuck:
        if (id === 0 && !this.fall()) return this.send(Quake.Free);
        this.necks.set(id, { skin: ev.skin, x: ev.x, y: ev.y, grip: GRIP, tugAt: -Infinity, sayAt: now + 900 + Math.random() * 2500 });
        if (this.far(ev.x, ev.y) < 14) playSfx("land");
        if (id === 0) {
          host.note("stuck");
          host.toast("You are in it up to the neck. Wriggle, or look sad until somebody pulls.", 5200);
        } else if (id === TENSHI_ID) this.say(OWN, now, 4200);
        break;
      case Quake.Pull: {
        const n = this.necks.get(ev.to === host.myId() ? 0 : (ev.to ?? 0));
        if (!n) return;
        n.grip = ev.tx ?? n.grip;
        n.tugAt = now;
        if (this.far(n.x, n.y) < 12) playSfx("step");
        break;
      }
      case Quake.Out:
        this.out(id, ev, now);
        break;
      case Quake.Gone:
        this.away(now);
        break;
    }
  }

  /** False if something else has hold of us. */
  private fall(): boolean {
    const { host } = this.l;
    if (host.room() !== "outside" || host.carried()) return false;
    host.settle();
    host.shake(5, 260);
    return true;
  }

  private out(id: number, ev: ToyEvent, now: number): void {
    const { host } = this.l, by = ev.to ?? 0;
    this.necks.delete(id);
    if (this.far(ev.x, ev.y) < 16) playSfx("boing");
    if (id === TENSHI_ID) {
      this.say(["That was on purpose."], now, 3600);
      if (by !== host.myId()) return;
      host.note("peach");
      this.l.celebrate();
      host.toast("She gives you a peach of heaven, so that nobody will hear of this. It tastes of nothing, and for a while no crack will have you.", 6400);
      return;
    }
    if (id !== 0) {
      if (this.far(ev.x, ev.y) < 14) window.setTimeout(() => this.speak(id, FREED), 1100);
      return;
    }
    const name = by ? host.nameOf(by) : null;
    host.transport.throwPlayer(Flight.Toss, ev.x, ev.y, ev.tx ?? ev.x, ev.ty ?? ev.y, host.grid, now, [], name ? `Pop. ${name} pulled.` : "Pop.");
  }

  private away(now: number): void {
    if (!this.crack) return;
    this.left = { x: this.crack.x, y: this.crack.y };
    this.leftAt = now;
    this.crack = null;
    this.necks.clear();
  }

  forget(): void {
    this.here = this.crack = this.left = null;
    this.necks.clear();
  }

  // ── Us ──

  inside(id: number): boolean {
    return this.necks.has(id);
  }

  holds(): boolean {
    return this.necks.has(0);
  }

  occupied(): boolean {
    return this.necks.has(0);
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    const n = this.necks.get(id);
    return n ? { x: n.x, y: n.y, z: -6 } : null;
  }

  tall(id: number): number {
    return this.necks.has(id) ? -9 : 0;
  }

  gaze(): { x: number; y: number } | null {
    return this.necks.get(0) ?? null;
  }

  /** How far it has come by now. */
  private run(now: number): number {
    return this.crack ? (this.l.host.clockSec(now) - this.crack.at - WINDUP) * RUN : -1;
  }

  /** The piece of it that is about to be under us, or is right in front of us. */
  private edge(now: number): (Step & { off: number }) | null {
    const { host } = this.l;
    if (!this.crack || !host.free() || !host.onFoot() || now - this.jumpAt < 900) return null;
    const run = this.run(now), g = gapAt(this.crack.arms, 99, host.me.x, host.me.y);
    if (g.off > 1.5) return null;
    const soon = (g.d - run) / RUN;
    return soon > 1.3 || (soon > 0 && g.off > 0.95) ? null : g;
  }

  private friend(): number {
    let best = 0, near = PULL_REACH;
    for (const [id, n] of this.necks) if (id !== 0 && this.far(n.x, n.y) < near) {
      near = this.far(n.x, n.y);
      best = id;
    }
    return best;
  }

  urgent(): boolean {
    return this.necks.has(0) || this.edge(performance.now()) !== null;
  }

  label(): string | null {
    const { host } = this.l, now = performance.now();
    if (this.necks.has(0)) return "Wriggle";
    if (this.friend()) return "Pull";
    if (this.edge(now)) return "Jump";
    return this.here && host.free() && host.clockSec(now) - this.here.at > FALL && this.far(this.here.x, this.here.y) < DARE_REACH - 0.3 ? "Dare her" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (what === "Jump") return this.jump(now);
    if (now - this.pressAt < (what === "Wriggle" ? 175 : 440)) return true;
    this.pressAt = now;
    if (what === "Wriggle") this.send(Quake.Wriggle);
    else if (what === "Pull") this.send(Quake.Pull, this.friend());
    else this.send(Quake.Dare);
    return true;
  }

  /** Over it, to the other side, or to wherever there is ground. */
  private jump(now: number): boolean {
    const { host } = this.l, g = this.edge(now);
    if (!g || !this.crack) return false;
    const { me } = host, way = host.intent();
    let dx = g.x - me.x, dy = g.y - me.y;
    if (Math.hypot(dx, dy) < 0.15) {
      dx = way.x || (hash(Math.floor(now), 1) < 0.5 ? -1 : 1);
      dy = way.y;
    }
    const a = Math.atan2(dy, dx);
    let to: { x: number; y: number } | null = null;
    for (let i = 0; i < 27 && !to; i++) {
      const b = a + ((i % 9 + 1) >> 1) * 0.42 * (i & 1 ? 1 : -1), r = g.off + 1.9 - Math.floor(i / 9) * 0.5;
      const p = { x: Math.round(me.x + Math.cos(b) * r), y: Math.round(me.y + Math.sin(b) * r) };
      if (host.isFree(p.x, p.y) && gapAt(this.crack.arms, 99, p.x, p.y).off > 0.75) to = p;
    }
    this.jumpAt = now;
    this.send(Quake.Jump);
    if (!to) {
      this.l.float(0, 900, 26);
      return true;
    }
    host.transport.throwPlayer(Flight.Leap, me.x, me.y, to.x, to.y, host.grid, now, [], "Mind the gap.");
    playSfx("boing");
    return true;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, clock = host.clockSec(now), c = this.crack;
    if (this.here && clock - this.here.at > WAIT_SEC + 8) this.here = null;
    if (this.left && now - this.leftAt > 2200) this.left = null;
    if (now > this.line.next && (this.here || c)) this.say(this.necks.has(TENSHI_ID) ? OWN : c ? PROUD : BORED, now);
    for (const [id, n] of this.necks) if (outdoors && id > 0 && now > n.sayAt) {
      n.sayAt = now + 6000 + Math.random() * 5000;
      if (this.far(n.x, n.y) < 14) this.speak(id, DEEP);
    }
    if (!c) return;
    if (clock - c.at > SHUT + 1.5) return this.away(now);
    const run = this.run(now);
    if (run < 0) return;
    if (!c.hit) {
      c.hit = true;
      if (outdoors && run < 12 && this.far(c.x, c.y) < 30) {
        host.shake(7, 900);
        playSfx("gong");
        this.l.jolt();
        this.l.react(host.me.x, host.me.y, 12, 4, SHAKEN, now + 1200);
        host.bump(c.x, c.y);
      }
    }
    // The bus jumps it
    for (const bus of host.buses()) if (now - (bus.joltAt ?? -Infinity) > 900) {
      const g = gapAt(c.arms, run, bus.x, bus.y);
      if (g.off < 1.4) host.bump(g.x, g.y);
    }
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, flat = false): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot, bare: true, flat });
  }

  private stone(): SpriteRef {
    return this.pic("stone", 40, 30, (box) => {
      box(6, 2, 28, 24, "#4c4a54");
      box(2, 5, 36, 14, "#4c4a54");
      box(10, 26, 18, 3, "#35333d");
      box(8, 3, 22, 5, "#8d8a96");
      box(4, 6, 14, 6, "#7a7784");
      box(26, 9, 9, 8, "#5f5c69");
      box(12, 20, 12, 4, "#5f5c69");
      // The rope, and paper on it
      box(2, 12, 36, 4, "#e6d3a0");
      for (let x = 3; x < 38; x += 4) box(x, 12, 1, 4, "#b89a5c");
      for (const x of [8, 18, 28]) {
        box(x, 16, 3, 3, "#fffdf5");
        box(x + 2, 19, 3, 3, "#fffdf5");
        box(x, 22, 3, 2, "#e8e4d8");
      }
    });
  }

  /** One tile's worth of it, from above. */
  private tear(k: number): SpriteRef {
    return this.pic(`tear${k}`, 40, 22, (box) => {
      for (let x = 0; x < 40; x++) {
        // Broken off in lumps a few pixels wide
        const mid = 11 + Math.round(Math.sin(x * 0.4 + k * 2) * 1.4);
        const up = 3 + Math.round(hash(k * 57 + Math.floor(x / 4), 1) * 3), down = 3 + Math.round(hash(k * 33 + Math.floor((x + 2) / 5), 2) * 3);
        box(x, mid - up - 1, 1, 1, "#c3a071");
        box(x, mid - up, 1, up + down, "#2a1710");
        box(x, mid - up + 2, 1, Math.max(1, up + down - 3), "#120806");
        box(x, mid + down, 1, 2, "#6d4a2c");
        if (hash(k * 71 + x, 5) > 0.8) box(x, mid + 1, 1, 1, "#7d2c18");
      }
    });
  }

  private rubble(): SpriteRef {
    return this.pic("rubble", 34, 11, (box) => {
      for (const [x, y, w, h, c] of [[2, 4, 8, 6, "#7b5533"], [9, 6, 9, 5, "#8f6840"], [17, 5, 8, 6, "#6b482b"], [24, 3, 8, 7, "#84603a"], [4, 3, 4, 2, "#a98254"], [26, 2, 4, 2, "#a98254"], [12, 5, 4, 2, "#a98254"]] as const) box(x, y, w, h, c);
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const clock = host.clockSec(now), c = this.crack;
    if (c) this.gash(c, now, clock - c.at);
    if (this.here) this.tenshi(this.here.x, this.here.y, HOVER + 420 * (1 - Math.min(1, (clock - this.here.at) / FALL)) ** 2, now);
    else if (c) this.stamping(c, clock - c.at, now);
    else if (this.left) this.tenshi(this.left.x, this.left.y, 8 + ((now - this.leftAt) / 1000) ** 2 * 120, now);
    for (const [id, n] of this.necks) if (this.far(n.x, n.y) < 30) this.head(id, n, now);
  }

  private gash(c: { arms: Step[][]; seed: number }, now: number, sec: number): void {
    const run = this.run(now), shut = Math.max(0, Math.min(1, (SHUT - sec) / 0.8));
    c.arms.forEach((arm, k) => {
      for (let i = 0; i + 1 < arm.length; i++) {
        const a = arm[i]!, b = arm[i + 1]!, open = Math.min(1, (run - a.d) * 0.7) * shut;
        if (open <= 0.03) continue;
        const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
        // Water shuts again by itself
        if (this.far(x, y) > 26 || "WSRBN".includes(this.l.host.tileCode(Math.round(x), Math.round(y)))) continue;
        this.add(this.tear((c.seed + i * 3 + k) % 5), x, y, 0, 38, 22 * open * (i > arm.length - 5 ? (arm.length - 1 - i) / 5 : 1), -Math.atan2(b.y - a.y, b.x - a.x), true);
      }
    });
  }

  private stamping(c: { x: number; y: number }, sec: number, now: number): void {
    const u = sec / WINDUP;
    const z = u < 0.8 ? HOVER + Math.sin((u / 0.8) * Math.PI * 0.5) * 60 : u < 1 ? (HOVER + 60) * (1 - ((u - 0.8) / 0.2) ** 2) + 2 : 2;
    // If she is in it herself the stone is all there is to see
    if (this.necks.has(TENSHI_ID)) this.add(this.stone(), c.x + 1.5, c.y + 0.4, 15, 40, 30, 0.12);
    else this.tenshi(c.x, c.y, z, now, u >= 1);
  }

  private tenshi(x: number, y: number, z: number, now: number, landed = false): void {
    if (this.far(x, y) > 32) return;
    const bob = landed ? 0 : Math.sin(now * 0.0022) * 2.5, hop = landed && now < this.line.until ? Math.abs(Math.sin(now * 0.012)) * 4 : 0;
    this.add(this.stone(), x, y, z + bob + 15, 40, 30);
    this.l.standing(TENSHI, x, y - 0.02, z + bob + 26 + hop, Dir.Down, 1, false);
    if (now < this.line.until) this.l.words(this.line.text, x, y, z + 64);
  }

  private head(id: number, n: Neck, now: number): void {
    const { host } = this.l, since = now - n.tugAt;
    // Every pull has a little more of them out
    const show = Math.round(21 + (1 - Math.max(0, n.grip) / GRIP) * 7), tug = since < 260 ? Math.sin((since / 260) * Math.PI) * 5 : 0;
    const lean = since < 260 ? Math.sin(since * 0.05) * 0.16 : Math.sin(now * 0.002 + id) * 0.04;
    const path = id === TENSHI_ID ? TENSHI : lookSprite(host.skins, id === 0 ? host.mySkin() : n.skin);
    this.add(slice(this.l, path, Dir.Down, 1, 0, show), n.x, n.y, show / 2 + tug, 32, show, lean);
    this.add(this.rubble(), n.x, n.y - 0.03, 1, 34, 11);
    if (id === TENSHI_ID && now < this.line.until) this.l.words(this.line.text, n.x, n.y, 26);
  }
}
