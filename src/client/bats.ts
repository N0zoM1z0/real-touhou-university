/** Nine bats (`bats.ts`, rules in `shared/bats.ts`), one of whom is late, and a left leg. */
import { Bat, BATS, CATCH_REACH, EYE, EYE_REACH, LATE_SEC, LEG_SEC } from "../shared/bats";
import { CELLAR } from "../shared/mansion";
import type { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const WAIT = ["Wait for me!", "…coming…", "Was it left? It was left.", "I've got a stitch!"];

interface Swarm {
  at: number;
  joined: number;
  /** Who has the slow one: a player, or -1. */
  by: number;
  trail: Array<{ x: number; y: number; at: number }>;
  /** Where the leg set out from. */
  from: { x: number; y: number };
}

const stumps = new Map<string, SpriteRef>();

/** Somebody, without the left leg. */
function stump(ref: SpriteRef, key: string): SpriteRef {
  let out = stumps.get(key);
  if (out) return out;
  if (stumps.size > 120) stumps.clear();
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = c.height = 32;
  g.imageSmoothingEnabled = false;
  g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, 32, 32);
  g.clearRect(16, 26, 16, 6);
  stumps.set(key, (out = { img: c, sx: 0, sy: 0, w: 32, h: 32 }));
  return out;
}

export class BatsView implements Part {
  readonly room = null;
  readonly kinds = ["bats"] as const;
  private readonly out = new Map<number, Swarm>();
  private kickAt = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.out.clear();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now), at = ev.at ?? clock, to = ev.to === host.myId() ? 0 : (ev.to ?? 0);
    const name = (n: number | undefined) => host.nameOf(n ?? 0) ?? "Somebody";
    switch (ev.a) {
      case Bat.Burst: {
        const p = l.where(id) ?? host.me, was = this.out.get(id);
        this.out.set(id, { at, joined: 0, by: -1, trail: was?.trail ?? [], from: { x: p.x, y: p.y } });
        if (clock - at > 1) return;
        playSfx("gap");
        if (id !== 0) return;
        host.shake(5, 260);
        host.settle();
        host.note("bats");
        this.kit.says(this.kit.resident("flandre"), "Ha! You squeezed it! You SQUEEZED it!", now, 3600);
        return this.kit.once("burst", "You squeeze it. It was yours. You are nine bats now, and one of them is not keeping up.", 5600);
      }
      case Bat.Join: {
        const b = this.out.get(id);
        if (!b) return;
        b.from = b.by >= 0 ? (l.where(b.by) ?? b.from) : this.late(b, now);
        b.joined = at;
        l.hop(id, now);
        playSfx("land");
        if (id === 0) this.kit.once("join", b.by >= 0 ? `Eight of you are here. ${name(b.by)} still has your left leg.` : "Eight of you were on time. Your left leg is on its way.", 4200);
        return;
      }
      case Bat.Catch: {
        const b = this.out.get(to);
        if (!b) return;
        b.by = id;
        playSfx("boing");
        if (id === 0) host.toast(`You have caught the slow one. It is part of ${name(ev.to)}, and it will not say which.`, 4600);
        else if (to === 0) host.toast(`${name(ev.id)} has hold of the last of you.`, 3600);
        return;
      }
      case Bat.Let: {
        const b = this.out.get(to);
        if (!b) return;
        b.from = l.where(id) ?? b.from;
        b.by = -1;
        if (b.joined) b.joined = Math.max(b.joined, at);
        if (id === 0) host.toast(b.joined ? "Off it hops, without a word of thanks." : "Off it goes, late as ever.", 2600);
        return;
      }
      case Bat.Whole:
        if (!this.out.delete(id)) return;
        l.hop(id, now);
        playSfx("step");
        if (id === 0) this.kit.once("whole", "There it is. It does not apologise.", 2800);
    }
  }

  private late(b: Swarm, now: number, lag = LATE_SEC * 1000): { x: number; y: number } {
    let p = b.trail[0] ?? { ...b.from, at: 0 };
    for (const q of b.trail) if (q.at <= now - lag) p = q;
    return p;
  }

  tick(now: number): void {
    const { l } = this.kit;
    for (const [id, b] of this.out) {
      const p = l.where(id), last = b.trail[b.trail.length - 1];
      if (!p) continue;
      // Through a door: the rest of them did not come the long way round
      if (last && Math.hypot(last.x - p.x, last.y - p.y) > 4) b.trail.length = 0;
      if (!last || now - last.at > 40) b.trail.push({ x: p.x, y: p.y, at: now });
      while (b.trail.length > 2 && b.trail[1]!.at < now - LATE_SEC * 1000 - 200) b.trail.shift();
      if (b.by >= 0 && b.joined && now - this.kickAt > 1500) {
        this.kickAt = now;
        l.hop(b.by, now);
      }
    }
  }

  pace(): number {
    const b = this.out.get(0);
    return b?.joined ? 0.55 : 1;
  }

  hides(id: number): boolean {
    return this.out.has(id);
  }

  slip(): string | null {
    const b = this.out.get(0);
    if (b?.joined) return b.by >= 0 ? `${this.kit.l.host.nameOf(b.by) ?? "Somebody"} has your left leg` : "Your left leg is on its way";
    return null;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Bat, to = 0) => () => host.send({ k: "bats", x: me.x, y: me.y, a, to });
    const mine = this.out.get(0);
    if (mine) return mine.joined ? null : { rank: 0, label: "Pull yourself together", run: send(Bat.Join) };
    for (const [id, b] of this.out) {
      if (b.by === 0) return { rank: 7, label: b.joined ? "Let go of the leg" : "Let go of it", run: send(Bat.Let) };
      const p = b.by < 0 && !b.joined ? this.late(b, now) : null;
      if (p && Math.hypot(p.x - me.x, p.y - me.y) < CATCH_REACH) return { rank: 4, label: "Catch the slow one", run: send(Bat.Catch, id) };
    }
    return host.room() === CELLAR && Math.hypot(me.x - EYE.x, me.y - EYE.y) < EYE_REACH ? { rank: 5, label: "Squeeze it", run: send(Bat.Burst) } : null;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now);
    if (host.room() === CELLAR) {
      // It blinks. It is somebody's
      const look = Math.max(-3, Math.min(3, (host.me.x - EYE.x) * 1.2));
      solids.push({ ref: now % 4200 < 130 ? this.lid : this.eye, x: EYE.x, y: EYE.y - 0.03, z: 50, w: 27, h: 21, rot: 0, bare: true });
      if (now % 4200 >= 130) solids.push({ ref: this.pupil, x: EYE.x + look / 32, y: EYE.y - 0.05, z: 50, w: 7, h: 10, rot: 0, bare: true });
    }
    for (const [id, b] of this.out) {
      const p = l.where(id);
      if (!p) continue;
      const k = l.sizeOf(id, now) || 1, wide = 1 + 3.5 * Math.max(0, 1 - (clock - b.at) / 0.5);
      if (!b.joined) for (let i = 0; i < BATS - 1; i++) {
        const q = this.late(b, now, 30 + i * 55), a = now * 0.0034 * (i % 2 ? 1 : -0.8) + (i / (BATS - 1)) * Math.PI * 2, r = (13 + (i % 3) * 6) * wide * k;
        this.bat(q.x + (Math.cos(a) * r) / 32, q.y + (Math.sin(a) * r * 0.4) / 32, (30 + Math.sin(now * 0.005 + i * 1.7) * 9 + (i % 4) * 5) * k, i, k, now, solids);
      }
      else this.body(id, p, k, now, solids);
      this.last(id, b, p, k, clock, now, solids);
    }
  }

  private bat(x: number, y: number, z: number, i: number, k: number, now: number, solids: Solid[], fast = 1): void {
    solids.push({ ref: Math.floor((now * fast) / 85 + i * 0.7) & 1 ? this.down : this.up, x, y, z, w: 30 * k, h: 18 * k, rot: Math.sin(now * 0.006 + i) * 0.16 });
  }

  private body(id: number, p: { x: number; y: number }, k: number, now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const { host } = l;
    const e = id === 0 ? host.me : host.entities().get(id);
    if (!e) return;
    const dir = e.dir as Dir, step = stride(now, e.moving), whole = slice(l, this.kit.sheet(id), dir, step);
    if (!whole) return;
    const up = e.moving ? Math.abs(Math.sin(now * 0.012)) * 11 : 0;
    solids.push({ ref: stump(whole, `${this.kit.sheet(id)}:${dir}:${step}`), x: p.x, y: p.y, z: (16 + up) * k, w: 32 * k, h: 32 * k, rot: 0.1 + Math.sin(now * 0.007) * 0.05 });
  }

  private last(id: number, b: Swarm, p: { x: number; y: number }, k: number, clock: number, now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const by = b.by >= 0 ? l.where(b.by) : null;
    if (by) {
      if (b.joined) solids.push({ ref: this.leg, x: by.x + 0.42, y: by.y - 0.04, z: 30 + Math.sin(now * 0.02) * 2, w: 13, h: 22, rot: Math.sin(now * 0.017) * 0.7, bare: true });
      else this.bat(by.x + 0.4, by.y - 0.04, 36 + Math.sin(now * 0.02) * 3, 8, 1, now, solids, 2);
      return;
    }
    if (!b.joined) {
      const q = this.late(b, now);
      this.bat(q.x, q.y, (24 + Math.sin(now * 0.014) * 6) * k, 8, k, now, solids, 1.8);
      const t = now % 6500;
      if (t < 1700 && Math.hypot(q.x - p.x, q.y - p.y) > 1.2) l.words(WAIT[Math.floor(now / 6500 + id) % WAIT.length]!, q.x, q.y, 36);
      return;
    }
    const u = Math.max(0, Math.min(1, (clock - b.joined) / LEG_SEC));
    solids.push({ ref: this.leg, x: b.from.x + (p.x - b.from.x) * u, y: b.from.y + (p.y - b.from.y) * u - 0.03, z: (11 + Math.abs(Math.sin(u * 22)) * 13) * k, w: 13 * k, h: 22 * k, rot: Math.sin(u * 22) * 0.3 });
  }

  // ── Pictures ──

  private wings(up: boolean): SpriteRef {
    return this.kit.ref(up ? "batup" : "batdown", 25, 15, (box) => {
      for (const s of [0, 1]) {
        const at = (x: number, y: number, w: number, h: number, c: string) => box(s ? 25 - x - w : x, y, w, h, c);
        if (up) {
          at(0, 0, 4, 5, "#6a1c40");
          at(2, 1, 5, 6, "#6a1c40");
          at(5, 4, 5, 5, "#6a1c40");
          at(1, 1, 2, 3, "#f0587c");
          at(4, 3, 3, 3, "#f0587c");
        } else {
          at(0, 8, 4, 6, "#6a1c40");
          at(2, 6, 5, 6, "#6a1c40");
          at(5, 5, 5, 5, "#6a1c40");
          at(1, 9, 2, 3, "#f0587c");
          at(4, 7, 3, 3, "#f0587c");
        }
      }
      box(8, 4, 9, 8, "#6a1c40");
      box(8, 1, 2, 4, "#6a1c40");
      box(15, 1, 2, 4, "#6a1c40");
      box(10, 6, 2, 2, "#fff0a0");
      box(13, 6, 2, 2, "#fff0a0");
      box(11, 9, 1, 2, "#ffffff");
      box(13, 9, 1, 2, "#ffffff");
    });
  }
  private get up(): SpriteRef {
    return this.wings(true);
  }
  private get down(): SpriteRef {
    return this.wings(false);
  }
  private get leg(): SpriteRef {
    return this.kit.ref("leftleg", 13, 22, (box) => {
      box(3, 0, 6, 17, "#24110f");
      box(4, 0, 4, 16, "#ffffff");
      box(4, 3, 4, 2, "#d8304a");
      box(4, 0, 1, 16, "#d8d0e0");
      box(2, 15, 10, 7, "#24110f");
      box(3, 16, 8, 4, "#a02238");
      box(8, 17, 3, 1, "#f07080");
    });
  }
  private get eye(): SpriteRef {
    return this.kit.ref("youreye", 19, 15, (box) => {
      box(4, 0, 11, 15, "#24110f");
      box(1, 3, 17, 9, "#24110f");
      box(5, 1, 9, 13, "#fffaf4");
      box(2, 4, 15, 7, "#fffaf4");
      box(6, 4, 7, 8, "#c0243a");
      box(3, 5, 2, 1, "#f0b0b8");
      box(14, 9, 2, 1, "#f0b0b8");
    });
  }
  private get pupil(): SpriteRef {
    return this.kit.ref("youpupil", 5, 7, (box) => {
      box(1, 0, 3, 7, "#14060c");
      box(1, 1, 1, 2, "#ffffff");
    });
  }
  private get lid(): SpriteRef {
    return this.kit.ref("youreyelid", 19, 15, (box) => {
      box(4, 0, 11, 15, "#24110f");
      box(1, 3, 17, 9, "#24110f");
      box(5, 1, 9, 13, "#f0c0b0");
      box(2, 4, 15, 7, "#f0c0b0");
      box(2, 8, 15, 1, "#24110f");
    });
  }
}
