/** Over the frogs (`shared/vault.ts`), one after the other, or into them. */
import { DUE, EARLY, FROM, LANE_Y, PADS, TO, Vault, VAULT_REACH } from "../shared/vault";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const CRASHED_MS = 2600;
const RIBBIT = ["Ribbit.", "…", "Ribbit?", "RIBBIT!"];
const OVER = ["Hup!", "And over!", "Mind the head!", "Lovely!", "Next!"];

export class VaultView implements Outing {
  readonly solids: Solid[] = [];
  private readonly pads: number[] = PADS.map(() => -1);
  private run: { id: number; at: number; speed: number; leap: { at: number; ms: number } | null; next: number } | null = null;
  private crash: { id: number; pad: number; at: number; x: number } | null = null;
  private pressedAt = 0;
  private best = 0;
  private readonly squeezed = new Map<number, number>();

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id, to = ev.to ?? 0, near = this.near(16);
    switch (ev.a) {
      case Vault.Run:
        this.run = { id, at: now, speed: (ev.tx ?? 310) / 100, leap: null, next: 0 };
        this.crash = null;
        if (near) playSfx("chat");
        if (id !== 0) return;
        host.settle();
        return host.toast("Off you go. You run by yourself. X, just before each frog. Not before that. Not after that.", 4600);
      case Vault.Leap:
        if (!this.run) return;
        // As high at the top of it as the frog is far off
        this.run.leap = { at: now, ms: Math.max(300, ((PADS[to]! - this.x(now)) / this.run.speed) * 2000 + 120) };
        this.run.next = to + 1;
        this.squeezed.set(to, now);
        if (!near) return;
        playSfx("boing");
        tone(five(to + 3, 392), five(to + 5, 392), 0.16, 0.14);
        if (ev.tx) {
          tone(five(to + 8, 392), five(to + 8, 392), 0.2, 0.08, "sine", 0.08);
          if (id === 0) host.say(OVER[to % OVER.length]!, 700);
        }
        return;
      case Vault.Crash: {
        const x = this.run ? this.x(now) : (PADS[to] ?? FROM);
        this.crash = { id, pad: to, at: now, x };
        this.run = null;
        if (near) {
          for (let i = to; i < PADS.length; i++) window.setTimeout(() => playSfx("land", 0.7), (i - to) * 130);
          host.shake(5, 420);
        }
        const mine = this.pads.indexOf(0);
        if (mine >= to) {
          this.pads[mine] = -1;
          host.toast("Somebody has not got over it, and neither have you. Everybody behind you is lying on somebody.", 4600);
        }
        for (let i = to; i < this.pads.length; i++) this.pads[i] = -1;
        if (id !== 0) return;
        host.note("vault");
        host.elsewhere(Math.max(FROM, Math.round(x) - 1), LANE_Y);
        return host.toast(to === 0 ? "Into the first frog. It has not moved. It is not going to." : `${to} ${to === 1 ? "frog" : "frogs"}, and then the next one. It goes over, and so do all of those behind it, one after the other.`, 5200);
      }
      case Vault.Home:
        this.run = null;
        if (near) playSfx("schoolbell");
        if (id !== 0) return host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has cleared all of them, ${to} ${to === 1 ? "time" : "times"} running.`, 3600);
        this.best = to;
        host.note("vault");
        host.elsewhere(TO - 1, LANE_Y);
        this.l.celebrate();
        return host.toast(to === 1 ? "All of them! The frogs shuffle round, and look at one another. It will be quicker the next time." : `All of them, ${to} times running. The frogs have started to hum.`, 5200);
      case Vault.Sit:
        this.pads[to] = id;
        if (near) playSfx("boing", 0.6);
        if (id === 0) {
          host.settle();
          host.toast("Head down, hands on your knees. Somebody will be along. X to get up.", 4600);
        }
        return;
      case Vault.Up:
        this.pads[to] = -1;
        if (id === 0) this.l.hop(0, now);
    }
  }

  forget(): void {
    this.pads.fill(-1);
    this.run = null;
  }

  private near(r: number): boolean {
    const { me, room } = this.l.host;
    return room() === "outside" && Math.hypot(me.x - (FROM + TO) / 2, me.y - LANE_Y) < r;
  }

  private x(now: number): number {
    const r = this.run;
    return r ? Math.min(TO - 0.5, FROM + ((now - r.at) / 1000) * r.speed) : FROM;
  }

  /** The pad we could sit on. */
  private pad(): number {
    const { me } = this.l.host;
    if (Math.abs(me.y - LANE_Y) > 1.4) return -1;
    return PADS.findIndex((x, i) => this.pads[i]! < 0 && Math.abs(x - me.x) < 0.7);
  }

  label(): string | null {
    const { host } = this.l;
    if (this.run?.id === 0) return "Hup!";
    if (this.pads.includes(0)) return "Stand up";
    if (!host.free() || this.run) return null;
    if (Math.hypot(host.me.x - FROM, host.me.y - LANE_Y) < VAULT_REACH - 0.2) return "Leapfrog";
    return this.pad() >= 0 ? "Be a frog" : null;
  }

  urgent(): boolean {
    return this.run?.id === 0;
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressedAt < (what === "Hup!" ? 120 : 500)) return true;
    this.pressedAt = now;
    host.send({ k: "vault", x: host.me.x, y: host.me.y, a: what === "Hup!" ? Vault.Leap : what === "Stand up" ? Vault.Up : what === "Leapfrog" ? Vault.Run : Vault.Sit });
    return true;
  }

  drop(): boolean {
    if (!this.pads.includes(0)) return false;
    const { host } = this.l;
    host.send({ k: "vault", x: host.me.x, y: host.me.y, a: Vault.Up });
    return true;
  }

  holds(): boolean {
    return this.run?.id === 0 || this.pads.includes(0) || (this.crash?.id === 0 && performance.now() - this.crash.at < 900);
  }

  occupied(): boolean {
    return this.run?.id === 0 || this.pads.includes(0);
  }

  inside(id: number): boolean {
    return this.pads.includes(id) || (this.crash?.id === id && performance.now() - this.crash.at < 900);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const i = this.pads.indexOf(id);
    if (i >= 0) return { x: PADS[i]!, y: LANE_Y, z: 0 };
    const r = this.run;
    if (r?.id !== id) return null;
    let z = Math.abs(Math.sin(now * 0.014)) * 3;
    const u = r.leap ? (now - r.leap.at) / r.leap.ms : 1;
    if (u < 1) z = Math.sin(u * Math.PI) * 36;
    return { x: this.x(now), y: LANE_Y, z };
  }

  gaze(now: number): { x: number; y: number } | null {
    return this.run?.id === 0 ? this.adrift(0, now) : null;
  }

  turns(id: number): Dir | null {
    return this.run?.id === id ? Dir.Right : null;
  }

  slip(now: number): string | null {
    const r = this.run;
    if (r?.id === 0) {
      const x = PADS[r.next];
      if (x === undefined) return "All of them!";
      const sec = (x - this.x(now)) / r.speed;
      return sec < EARLY && sec > DUE ? "NOW · X" : `${PADS.length - r.next} to go`;
    }
    if (this.pads.includes(0)) return "You are a frog · X stands up";
    return this.best > 1 && this.near(5) ? `${this.best} times running` : null;
  }

  ails(id: number): readonly string[] {
    return this.pads.includes(id) ? ["is a frog"] : [];
  }

  tick(now: number): void {
    if (this.crash && now - this.crash.at > CRASHED_MS) this.crash = null;
    if (this.run && now - this.run.at > 9000) this.run = null;
  }

  // ── Pictures ──

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private frog(blink: boolean): SpriteRef {
    return this.ref(`frog${blink}`, 34, 26, (box) => {
      box(3, 8, 28, 16, "#23401c");
      box(5, 1, 9, 10, "#23401c");
      box(20, 1, 9, 10, "#23401c");
      box(4, 9, 26, 14, "#6fae3e");
      box(6, 2, 7, 8, "#8fd052");
      box(21, 2, 7, 8, "#8fd052");
      box(4, 9, 26, 3, "#8fd052");
      if (blink) {
        box(7, 6, 5, 1, "#16210f");
        box(22, 6, 5, 1, "#16210f");
      } else {
        box(8, 4, 3, 4, "#16210f");
        box(23, 4, 3, 4, "#16210f");
      }
      box(9, 14, 16, 1, "#23401c");
      box(9, 17, 16, 5, "#dcf2b4");
      box(0, 20, 9, 6, "#4c8a2b");
      box(25, 20, 9, 6, "#4c8a2b");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    if (!this.near(24)) return;
    const mark = this.ref("mark", 26, 30, (box) => {
      box(11, 8, 4, 22, "#4a2c1a");
      box(0, 0, 26, 13, "#4a2c1a");
      box(1, 1, 24, 11, "#e9d3a0");
      box(4, 6, 11, 2, "#4c8a2b");
      box(13, 3, 3, 8, "#4c8a2b");
      box(16, 5, 4, 4, "#4c8a2b");
    });
    this.solids.push({ ref: mark, x: FROM - 0.7, y: LANE_Y + 0.8, z: 15, w: 26, h: 30, rot: 0 });
    PADS.forEach((x, i) => {
      const id = this.pads[i]!, c = this.crash, over = c && i >= c.pad ? Math.max(0, Math.min(1, (now - c.at - (i - c.pad) * 130) / 260)) * Math.min(1, (CRASHED_MS - (now - c.at)) / 300) : 0;
      const sq = Math.max(0, 1 - (now - (this.squeezed.get(i) ?? -Infinity)) / 260);
      if (id >= 0) return this.crouched(id, x, sq);
      const hum = Math.abs(Math.sin(now * 0.003 + i)) * 1.5;
      this.solids.push({ ref: this.frog((now + i * 700) % 3400 < 130 || over > 0.5), x: x + over * 0.25, y: LANE_Y, z: 13 * (1 - sq * 0.35) + over * 2, w: 34 * (1 + sq * 0.2), h: 26 * (1 - sq * 0.35) + hum, rot: over * 1.5 });
    });
    if (Math.floor(now / 5200) % 3 === 0 && now % 5200 < 1500) this.l.words(RIBBIT[Math.floor(now / 5200) % RIBBIT.length]!, PADS[Math.floor(now / 5200) % PADS.length]!, LANE_Y, 32);
    const c = this.crash;
    if (c && now - c.at < 900) {
      const p = c.id === 0 ? null : this.l.where(c.id), u = (now - c.at) / 900, sheet = this.sheet(c.id);
      this.l.standing(sheet, p?.x ?? c.x + u * 0.6, LANE_Y - 0.02, Math.sin(Math.min(1, u * 1.6) * Math.PI) * 18, Dir.Down, 1, false, u * 6.2);
    }
  }

  private sheet(id: number): string {
    const { host } = this.l, skin = id === 0 ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? 0);
    return host.skins[skin % Math.max(1, host.skins.length)]?.sprite ?? "characters/player.png";
  }

  /** Bent double, and holding on to their knees. */
  private crouched(id: number, x: number, sq: number): void {
    this.l.standing(this.sheet(id), x, LANE_Y, -3 - sq * 6, Dir.Right, 0.86, false, 0.62);
  }
}
