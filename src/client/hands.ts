/** What a terminal does to people, as everybody sees it (`shared/hands.ts`): a glove, a pipe, a nap, Suika and a train. */
import { FORK_SEC, Hand, HAUL_Z, haulAt, ICE_SEC, ICE_SIGNAL, NAP_SEC, NOD_SEC, PIPE_RISE_SEC, PIPE_SEC, pipeSec, TRAIN_SEC, TRAIN_SPEED, UNDYING } from "../shared/hands";
import { Dir } from "../shared/protocol";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { lives, waiting } from "./tty/pids";

const SUIKA = "characters/suika.png";
const HAULED = ["Whose hand is that?", "I was STANDING there.", "Mind the hat!", "Is this about the rent?", "Put me down. Not there!", "I can see my hall from up here."];
const SEEN = ["Did a hand just take somebody?", "I am not looking up.", "That was somebody's collar.", "Do not type my name."];
const WOKEN = ["I was not asleep.", "…and that is why nine is prime.", "Who signalled me?", "Five more minutes.", "I had the strangest process."];
const THAWED = ["It was COLD in nine.", "Did anybody else hear Cirno?", "I have an icicle where I should not."];
const AGAIN = ["That was the third time today.", "You will have to do better than that.", "I had a tab open!", "Same me. New number."];
const FORKED = ["I can see eight Suikas. Sixteen.", "Somebody press Ctrl and C!", "Who gave her a colon?", "Hide the sake!"];
const RAILS = ["There are no RAILS here!", "Somebody has typed it the wrong way round.", "Was that the 9:03?"];

interface Haul {
  skin: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
  said: boolean;
  /** Ours, and we have been put down. */
  mine: boolean;
}
interface Pipe {
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
}
interface Nap {
  skin: number;
  x: number;
  y: number;
  until: number;
  ice: boolean;
}

export class HandsView implements Outing {
  readonly solids: Solid[] = [];
  private readonly hauls = new Map<number, Haul>();
  private readonly trips = new Map<number, Haul>();
  private readonly pipes = new Map<number, Pipe>();
  private readonly naps = new Map<number, Nap>();
  private fork: { x: number; y: number; at: number; seed: number } | null = null;
  private train: { x: number; y: number; to: number; at: number; loud: boolean } | null = null;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private clock(now: number): number {
    return this.l.host.clockSec(now);
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  on(ev: ToyEvent, now: number): void {
    if (ev.a === Hand.Answer) return void waiting.shift()?.(ev.to ?? 0);
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id, tx = ev.tx ?? ev.x, ty = ev.ty ?? ev.y, at = ev.at ?? this.clock(now);
    const near = Math.min(this.far(ev.x, ev.y), this.far(tx, ty)) < 16;
    switch (ev.a) {
      case Hand.Haul:
        if (id === 0 && !this.taken()) return;
        this.hauls.set(id, { skin: ev.skin, x: ev.x, y: ev.y, tx, ty, at, said: false, mine: id === 0 });
        if (near) playSfx("gap");
        if (id === 0) host.toast("Something has you by the collar. It is a very clean glove.", 4200);
        else if (near) this.l.react(ev.x, ev.y, 8, 2, SEEN, now + 500);
        break;
      case Hand.Pipe:
        this.pipes.set(ev.to ?? 0, { x: ev.x, y: ev.y, tx, ty, at });
        if (near && this.clock(now) - at < 2) {
          host.shake(3, 300);
          playSfx("land");
        }
        break;
      case Hand.Go:
        if (id === 0 && !this.taken()) return;
        this.trips.set(id, { skin: ev.skin, x: ev.x, y: ev.y, tx, ty, at, said: false, mine: id === 0 });
        if (near) playSfx("catapult");
        break;
      case Hand.Kill:
        this.kill(id, ev, near, now);
        break;
      case Hand.Fork:
        this.fork = { x: ev.x, y: ev.y, at, seed: ev.to ?? 0 };
        if (!near) return;
        host.toast("fork: there is one of her in every process now.", 4600);
        this.l.react(ev.x, ev.y, 10, 4, FORKED, now + 1500);
        break;
      case Hand.Train:
        this.train = { x: ev.x, y: ev.y, to: tx, at, loud: false };
        if (near) playSfx("gap");
        break;
      case Hand.Hit:
        if (near) playSfx("headbutt");
        if (id !== 0 || !this.taken()) return;
        host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, tx, ty, host.grid, now, [], "It is spelled ls.");
        break;
    }
  }

  /** Off whatever we were on. False if something else has us already. */
  private taken(): boolean {
    const { host } = this.l;
    if (host.room() !== "outside" || host.carried() || this.hauls.has(0) || this.trips.has(0)) return false;
    host.settle();
    return true;
  }

  private kill(id: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l, sig = ev.to ?? 15, char = host.skins[ev.skin]?.id ?? "";
    const real = id === 0 || host.entities().get(id)?.isNpc === false;
    if (near) {
      host.fireworks(ev.x, ev.y, sig % 5);
      playSfx("spell");
    }
    if (!real && UNDYING.has(char)) {
      lives.set(ev.skin, (lives.get(ev.skin) ?? 0) + 1);
      if (near) window.setTimeout(() => this.speak(id, AGAIN), 700);
      return;
    }
    if (id === 0 && !this.taken()) return;
    this.naps.set(id, { skin: ev.skin, x: ev.x, y: ev.y, until: now + (real ? NOD_SEC : sig === ICE_SIGNAL ? ICE_SEC : NAP_SEC) * 1000, ice: sig === ICE_SIGNAL });
    if (id === 0) host.toast(sig === ICE_SIGNAL ? "You have had signal 9. Cirno signed it." : `You have had signal ${sig}. It says to lie down for a moment.`, 3600);
  }

  private speak(id: number, lines: readonly string[]): void {
    const e = this.l.host.entities().get(id);
    if (!e) return;
    e.chatText = lines[Math.floor(Math.random() * lines.length)]!;
    e.chatUntil = performance.now() + 3400;
  }

  forget(): void {
    for (const m of [this.hauls, this.trips, this.pipes, this.naps]) m.clear();
    this.fork = this.train = null;
  }

  inside(id: number): boolean {
    return this.hauls.has(id) || this.naps.has(id) || this.trips.has(id);
  }

  holds(): boolean {
    return this.inside(0);
  }

  occupied(): boolean {
    return this.inside(0);
  }

  /** Whoever is up there takes their name with them, over the glove. */
  tall(id: number): number {
    const h = this.hauls.get(id);
    return h ? haulAt(h, { x: h.tx, y: h.ty }, this.clock(performance.now()) - h.at).z + 32 : 0;
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const h = this.hauls.get(id);
    if (h) return haulAt(h, { x: h.tx, y: h.ty }, this.clock(now) - h.at);
    const t = this.trips.get(id);
    return t ? { ...this.along(t, now), z: 0 } : null;
  }

  gaze(now: number): { x: number; y: number } | null {
    return this.adrift(0, now);
  }

  /** Under the ground, and how far along: 0 is still on the rim. */
  private along(t: Haul, now: number): { x: number; y: number; u: number } {
    const all = pipeSec(Math.hypot(t.tx - t.x, t.ty - t.y)), u = Math.max(0, Math.min(1, (this.clock(now) - t.at - 0.4) / (all - 0.4)));
    return { x: t.x + (t.tx - t.x) * u, y: t.y + (t.ty - t.y) * u, u };
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, clock = this.clock(now);
    for (const [id, h] of this.hauls) {
      const p = haulAt(h, { x: h.tx, y: h.ty }, clock - h.at);
      if (!h.said && p.z >= HAUL_Z) {
        h.said = true;
        if (outdoors && id !== 0 && this.far(p.x, p.y) < 14) this.speak(id, HAULED);
      }
      if (!p.done) continue;
      this.hauls.delete(id);
      if (h.mine && outdoors) host.elsewhere(h.tx, h.ty);
      if (this.far(h.tx, h.ty) < 14) playSfx("land");
    }
    for (const [id, t] of this.trips) {
      if (clock - t.at < pipeSec(Math.hypot(t.tx - t.x, t.ty - t.y))) continue;
      this.trips.delete(id);
      if (this.far(t.tx, t.ty) < 16 || t.mine) playSfx("catapult");
      if (!t.mine || !outdoors) continue;
      host.elsewhere(t.tx, t.ty);
      const to = this.landing(t.tx, t.ty);
      host.transport.throwPlayer(Flight.Toss, t.tx, t.ty, to.x, to.y, host.grid, now, [], "Broken pipe? No. Quite whole.");
    }
    for (const [id, n] of this.naps) {
      if (now < n.until) continue;
      this.naps.delete(id);
      if (outdoors && id !== 0 && this.far(n.x, n.y) < 14) this.speak(id, n.ice ? THAWED : WOKEN);
    }
    for (const [k, p] of this.pipes) if (clock - p.at > PIPE_SEC + 0.6) this.pipes.delete(k);
    if (this.fork && clock - this.fork.at > FORK_SEC + 1) this.fork = null;
    const t = this.train;
    if (!t) return;
    const x = t.x + (clock - t.at - TRAIN_SEC) * TRAIN_SPEED;
    if (x > t.to + 7.5) this.train = null;
    else if (outdoors && !t.loud && clock - t.at > TRAIN_SEC && this.far(x, t.y) < 15) {
      t.loud = true;
      host.shake(4, 1400);
      playSfx("moto");
      host.toast("The abandoned train has been asked for by mistake. It has come anyway.", 4600);
      this.l.react(host.me.x, host.me.y, 11, 3, RAILS, now + 1600);
    }
  }

  private landing(x: number, y: number): { x: number; y: number } {
    const s = Math.random() * 6.28;
    for (let i = 0; i < 14; i++) {
      const p = { x: Math.round(x + Math.cos(s + i * 2.4) * 3), y: Math.round(y + Math.sin(s + i * 2.4) * 3) };
      if (this.l.host.isFree(p.x, p.y)) return p;
    }
    return { x, y };
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, alpha = 1, flat = false): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot, bare: true, alpha, flat });
  }

  private glove(): SpriteRef {
    return this.pic("glove", 22, 34, (box) => {
      // Out of a slit in the air
      box(1, 3, 20, 5, "#24093f");
      box(4, 1, 14, 9, "#24093f");
      box(4, 0, 14, 1, "#d8b4fe");
      box(4, 10, 14, 1, "#d8b4fe");
      box(0, 4, 1, 3, "#e11d48");
      box(21, 4, 1, 3, "#e11d48");
      // Sleeve, frill, hand
      box(7, 5, 8, 10, "#7a4fae");
      box(6, 14, 10, 3, "#fffaf2");
      box(7, 17, 8, 9, "#f7f1ff");
      box(7, 17, 1, 9, "#b9a8d6");
      box(5, 19, 2, 6, "#f7f1ff");
      box(7, 26, 3, 6, "#f7f1ff");
      box(11, 26, 3, 6, "#e4d9f5");
      box(9, 31, 4, 2, "#f7f1ff");
    });
  }

  private culm(): SpriteRef {
    return this.pic("culm", 26, 34, (box) => {
      box(3, 4, 20, 30, "#5f9a3f");
      box(3, 4, 4, 30, "#8cc55c");
      box(19, 4, 4, 30, "#3f7030");
      box(2, 17, 22, 3, "#b7d987");
      box(2, 20, 22, 1, "#3f7030");
      box(1, 1, 24, 6, "#a9d274");
      box(4, 2, 18, 4, "#12210f");
      box(23, 12, 3, 2, "#77b34c");
    });
  }

  private zed(): SpriteRef {
    return this.pic("zed", 7, 7, (box) => {
      box(0, 0, 7, 7, "#1b1230");
      box(1, 1, 5, 1, "#fff6d6");
      box(4, 2, 1, 1, "#fff6d6");
      box(3, 3, 1, 1, "#fff6d6");
      box(2, 4, 1, 1, "#fff6d6");
      box(1, 5, 5, 1, "#fff6d6");
    });
  }

  private block(): SpriteRef {
    return this.pic("ice", 30, 38, (box) => {
      box(0, 2, 30, 36, "#9fdcf7");
      box(2, 0, 26, 38, "#9fdcf7");
      box(3, 3, 3, 26, "#ffffff");
      box(8, 3, 2, 12, "#e6f8ff");
      box(26, 8, 2, 28, "#5fb0dc");
      box(3, 34, 24, 2, "#5fb0dc");
    });
  }

  private mound(): SpriteRef {
    return this.pic("mound", 18, 9, (box) => {
      box(3, 3, 12, 6, "#8a623c");
      box(1, 6, 16, 3, "#6d4b2c");
      box(6, 1, 5, 3, "#a87d50");
    });
  }

  private slit(): SpriteRef {
    return this.pic("slit", 26, 74, (box) => {
      for (let i = 0; i < 74; i++) {
        const w = Math.round(Math.sin(((i + 0.5) / 74) * Math.PI) * 12);
        box(13 - w, i, w * 2, 1, "#d8b4fe");
        if (w > 2) box(15 - w, i, w * 2 - 4, 1, "#24093f");
      }
      box(9, 22, 7, 3, "#f5f3ff");
      box(12, 44, 7, 3, "#f5f3ff");
      box(9, 0, 8, 3, "#e11d48");
      box(9, 71, 8, 3, "#e11d48");
    });
  }

  private body(id: number, skin: number, dir: Dir): SpriteRef | null {
    const look = id === 0 ? this.l.host.mySkin() : skin;
    return slice(this.l, lookSprite(this.l.host.skins, look), dir, 1);
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const clock = this.clock(now), near = (x: number, y: number) => this.far(x, y) < 30;
    for (const p of this.pipes.values()) {
      const t = clock - p.at, u = Math.min(1, t / PIPE_RISE_SEC, (PIPE_SEC + 0.5 - t) * 2), k = Math.max(0, u) * (t < PIPE_RISE_SEC ? 1 + Math.sin(u * Math.PI) * 0.25 : 1);
      for (const [x, y] of [[p.x, p.y], [p.tx, p.ty]] as const) if (near(x, y)) this.add(this.culm(), x, y, 17 * k, 26, 34 * k);
    }
    for (const [id, h] of this.hauls) {
      const p = haulAt(h, { x: h.tx, y: h.ty }, clock - h.at);
      if (!near(p.x, p.y)) continue;
      const swing = Math.sin(now * 0.009 + id) * 0.22 * Math.min(1, p.z / 20);
      this.add(this.body(id, h.skin, Dir.Down), p.x + swing * 0.35, p.y, p.z + 16, 32, 32, swing);
      this.add(this.glove(), p.x, p.y - 0.01, p.z + 44, 22, 34);
    }
    for (const [id, t] of this.trips) this.trip(id, t, now, clock);
    for (const [id, n] of this.naps) {
      if (!near(n.x, n.y)) continue;
      const at = id === 0 ? host.me : n, nod = n.ice ? 0 : Math.sin(now * 0.0021) * 0.13 + 0.08;
      this.add(this.body(id, n.skin, Dir.Down), at.x, at.y, 16, 32, 32, nod);
      if (n.ice) this.add(this.block(), at.x, at.y - 0.02, 19, 30, 38, 0, 0.62);
      else for (let i = 0; i < 3; i++) {
        const u = (now * 0.00045 + i / 3) % 1;
        this.add(this.zed(), at.x + 0.3 + Math.sin(u * 5 + i) * 0.16, at.y - 0.03, 32 + u * 26, 5 + u * 6, 5 + u * 6, 0, 1 - u * u);
      }
    }
    if (this.fork && near(this.fork.x, this.fork.y)) this.suikas(this.fork, clock - this.fork.at);
    if (this.train) this.carriages(this.train, clock - this.train.at, now);
  }

  private trip(id: number, t: Haul, now: number, clock: number): void {
    const sec = clock - t.at;
    if (sec < 0.4) {
      // Up on to the rim, and down feet first
      const u = Math.max(0, sec / 0.4), drop = Math.max(0, (u - 0.6) / 0.4), h = Math.max(1, Math.round(32 * (1 - drop)));
      const look = id === 0 ? this.l.host.mySkin() : t.skin, ref = slice(this.l, lookSprite(this.l.host.skins, look), Dir.Down, 1, 0, h);
      this.add(ref, t.x, t.y - 0.02, Math.min(1, u / 0.6) * 32 + Math.sin(Math.min(1, u / 0.6) * Math.PI) * 12 + h / 2, 32, h);
      return;
    }
    const p = this.along(t, now);
    // Something is coming along under the grass
    for (let i = 0; i < 4; i++) {
      const u = p.u - i * 0.03;
      if (u > 0 && u < 1) this.add(this.mound(), t.x + (t.tx - t.x) * u, t.y + (t.ty - t.y) * u, 4 - i * 0.7, 18 - i * 3, 9 - i);
    }
  }

  /** Where number `i` of her is. She starts from whichever of her she came out of. */
  private imp(f: { x: number; y: number; seed: number }, i: number, sec: number): { x: number; y: number; dir: Dir } {
    let x = f.x, y = f.y, dir = Dir.Down;
    for (let k = i; k > 0; ) {
      const bit = 31 - Math.clz32(k), born = 0.5 + bit * 0.8, a = ((f.seed + k * 137.5) % 360) * (Math.PI / 180);
      const t = Math.max(0, Math.min(8, sec) - born), r = 1.5 * Math.min(t, 1.2) + 0.55 * Math.max(0, t - 1.2);
      const turn = a + Math.max(0, t - 1.2) * (k & 1 ? 0.8 : -0.8);
      x += Math.cos(turn) * r;
      y += Math.sin(turn) * r * 0.8;
      if (k === i) dir = Math.sin(turn) > 0 ? (k & 1 ? Dir.Left : Dir.Right) : k & 1 ? Dir.Right : Dir.Left;
      k -= 1 << bit;
      if (sec < born) break;
    }
    return { x, y, dir };
  }

  private suikas(f: { x: number; y: number; at: number; seed: number }, sec: number): void {
    const n = Math.min(64, 1 << Math.max(0, Math.floor((sec - 0.5) / 0.8) + 1));
    const mist = this.pic("mist", 14, 12, (box) => {
      box(3, 0, 8, 12, "#f4ecff");
      box(0, 3, 14, 6, "#f4ecff");
    });
    for (let i = 0; i < n; i++) {
      const gone = FORK_SEC - 2 + (i % 16) * 0.12, p = this.imp(f, i, sec);
      if (sec > gone) {
        const u = (sec - gone) / 0.8;
        if (u < 1) this.add(mist, p.x, p.y, 8 + u * 22, 12 + u * 12, 10 + u * 10, 0, 0.8 * (1 - u));
        continue;
      }
      const flat = sec > 9.4 + (i % 9) * 0.1;
      this.l.standing(SUIKA, p.x, p.y, flat ? -3 : Math.abs(Math.sin(sec * 9 + i)) * 5, p.dir, i === 0 ? 0.8 : 0.45, !flat, flat ? Math.PI / 2 : 0);
    }
  }

  private carriages(t: { x: number; y: number; to: number }, sec: number, now: number): void {
    const head = t.x + Math.max(0, sec - TRAIN_SEC) * TRAIN_SPEED, open = Math.min(1, sec / 0.5, Math.max(0, 1 - (head - t.to - 6.6)));
    this.add(this.slit(), t.x, t.y + 0.02, 34, 26 * open, 74 * open);
    if (head > t.to - 14) this.add(this.slit(), t.to, t.y + 0.02, 34, 26 * open, 74 * open);
    const sheet = this.l.sprite("rides/train.png");
    if (!sheet || sec < TRAIN_SEC) return;
    for (let k = 1; k >= 0; k--) {
      const right = head - k * 3.3, a = Math.max(t.x, right - 3.25), b = Math.min(t.to, right);
      if (b - a < 0.05 || this.far((a + b) / 2, t.y) > 34) continue;
      const w = Math.max(1, Math.round((b - a) * 32));
      this.add({ img: sheet.img, sx: sheet.sx + k * 104 + Math.round((a - right + 3.25) * 32), sy: sheet.sy, w, h: 62 }, (a + b) / 2, t.y, 15 + Math.sin(now * 0.03 + k * 2) * 0.8, w, 62);
    }
    this.l.light(Math.min(head, t.to) + 1, t.y, 14);
  }
}
