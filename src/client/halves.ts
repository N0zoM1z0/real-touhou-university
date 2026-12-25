/** Somebody else's legs (`shared/halves.ts`). Our keys go to ours, wherever those have got to. */
import { CATCH, CRAWL, GAP, GAP_R, goes, Half, HALVES_SEC, MEZZANINE } from "../shared/halves";
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import { type Act, type HouseLender, HouseView, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** As far down as the belt, in rows. */
const BELT = 21;
const OURS = ["Stop walking!", "Those are not my shoes.", "LEFT. No. The OTHER left.", "Whose idea was the stairs?", "They are colder than mine."];
const ALONE = ["Come BACK here!", "Heel! …Heel?", "I have had you since I was born!", "I will buy you new socks!"];

/** Which way that is, for somebody who can only look four ways. */
const facing = (x: number, y: number): Dir => (Math.abs(x) > Math.abs(y) ? (x < 0 ? Dir.Left : Dir.Right) : y > 0 ? Dir.Up : Dir.Down);

class HalvesView implements Part {
  readonly room = MEZZANINE;
  readonly kinds = ["half"] as const;
  /** Whose legs each of them is on. */
  private readonly legs = new Map<number, number>();
  /** Where each pair has been told to go. */
  private readonly told = new Map<number, number>();
  private readonly run = { id: -1, x: 0, y: 0, vx: 0, vy: 0, at: 0, dir: Dir.Down as Dir };
  private readonly nudge = new Nudge();
  private shutsAt = 0;
  private shutAt = -Infinity;
  private until = 0;
  private sent = 0;
  private askedAt = 0;
  private spokeAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.legs.clear();
    this.told.clear();
    this.run.id = -1;
    this.nudge.stop();
    this.shutsAt = 0;
    this.sent = 0;
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  /** Ours are elsewhere. */
  private get apart(): boolean {
    const mine = this.legs.get(0);
    return mine !== undefined && mine !== 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    switch (ev.a) {
      case Half.In:
        this.shutsAt = now + (ev.at ?? 3) * 1000;
        playSfx("transit");
        return this.kit.once("gap", "It is only a gap. It shuts in a moment. Everybody who wants to come along stands on it.", 5000);
      case Half.Whose: {
        const list = ev.list ?? [], was = this.apart, fresh = this.legs.size === 0;
        this.legs.clear();
        for (let i = 0; i + 1 < list.length; i += 2) this.legs.set(this.own(list[i]!), list[i + 1] ? this.own(list[i + 1]!) : -1);
        this.shutsAt = 0;
        this.shutAt = now;
        if (fresh) this.until = now + (ev.at ?? HALVES_SEC) * 1000;
        playSfx("gap");
        host.shake(4, 200);
        if (this.apart && !was) {
          const dx = host.me.x - GAP.x || 0.1, dy = host.me.y - GAP.y, d = Math.hypot(dx, dy);
          this.nudge.give((dx / d) * 11, (dy / d) * 9, now, 600);
          host.settle();
          host.note("legs");
          host.toast(this.legs.get(0) === -1
            ? "It shut too early. You are here, and your legs have gone for a walk. They are fond of you, but they have waited for this all their lives. Catch them."
            : "It shut too early. Those are not your legs. Yours are over there, and they do as you say. Get everybody back onto the gap.", 8000);
        } else if (was && !this.apart) host.toast("Yours. You would know them anywhere.", 3600);
        return;
      }
      case Half.Want:
        this.told.set(id, ev.to ?? 0);
        return;
      case Half.Loose: {
        const r = this.run;
        if (r.id !== id) Object.assign(r, { id, x: ev.x, y: ev.y });
        Object.assign(r, { vx: ev.tx ?? 0, vy: ev.ty ?? 0, at: now });
        // Never quite where they said
        r.x += (ev.x - r.x) * 0.5;
        r.y += (ev.y - r.y) * 0.5;
        if (Math.hypot(r.vx, r.vy) > 0.3) r.dir = facing(r.vx, r.vy);
        return;
      }
      case Half.Over: {
        const mine = this.legs.has(0);
        this.reset();
        if (ev.to === 2) return host.toast("The gap has shut on nobody. It seems disappointed.", 3200);
        playSfx(ev.to ? "schoolbell" : "gap");
        if (mine) host.toast(ev.to ? "Everybody is whole, and everybody counts their toes." : "The gap has thought better of it. Everybody has their own again. Probably.", 4600);
      }
    }
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l, r = this.run;
    if (r.id >= 0) {
      r.x += r.vx * dt;
      r.y += r.vy * dt;
    }
    this.nudge.tick(host, now);
    const on = this.legs.get(0);
    if (on === undefined) return;
    if (this.apart) {
      const i = host.intent(), to = headingOf(i.x, i.y);
      if (to !== this.sent && now - this.askedAt > 70) {
        this.sent = to;
        this.askedAt = now;
        this.send(Half.Want, to);
      }
      if (now - this.spokeAt > 9000 && now - this.shutAt > 2500) {
        this.spokeAt = now;
        const lines = on === -1 ? ALONE : OURS;
        host.say(lines[this.n++ % lines.length]!, 2400);
      }
    }
    // Wherever those under us have been told to go; or as far as one gets on one's elbows
    if (on === 0 || this.nudge.on) return;
    const i = host.intent(), d = Math.hypot(i.x, i.y), v = on > 0 ? goes(this.told.get(on) ?? 0) : d > 0.2 ? { x: (i.x / d) * CRAWL, y: (i.y / d) * CRAWL } : { x: 0, y: 0 };
    host.drift(v.x, v.y);
    if (r.id === 0 && Math.hypot(r.x - host.me.x, r.y - host.me.y) < CATCH && now - this.askedAt > 300) {
      this.askedAt = now;
      this.send(Half.Catch, 0);
    }
  }

  private send(a: Half, to: number): void {
    const { host } = this.kit.l;
    host.send({ k: "half", x: host.me.x, y: host.me.y, a, to });
  }

  footing(): boolean {
    return this.apart;
  }

  deaf(): boolean {
    return this.apart && !this.nudge.on;
  }

  hides(id: number): boolean {
    const on = this.legs.get(id);
    return on !== undefined && on !== id;
  }

  quit(): boolean {
    if (!this.legs.has(0)) return false;
    this.send(Half.Catch, 1);
    return true;
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    if (this.legs.size || this.shutsAt || Math.hypot(me.x - GAP.x, me.y - GAP.y) > GAP_R) return null;
    return {
      rank: 5, label: "Into the gap", run: () => {
        if (now - this.askedAt < 700) return;
        this.askedAt = now;
        this.send(Half.In, 0);
      },
    };
  }

  slip(now: number): string | null {
    if (this.shutsAt) return `It shuts in ${Math.max(0, Math.ceil((this.shutsAt - now) / 1000))}. Whoever is coming, stand on it.`;
    if (!this.apart) return null;
    const { host } = this.kit.l, on = this.legs.get(0)!, left = Math.max(0, Math.ceil((this.until - now) / 1000));
    if (on === -1) return `Your legs are over there. ${left} s`;
    const mine = [...this.legs].find(([, legs]) => legs === 0)?.[0];
    return `You are on the legs of ${host.nameOf(on) ?? "somebody"}. ${mine === undefined ? "Nobody" : (host.nameOf(mine) ?? "Somebody")} is on yours. Back to the gap! ${left} s`;
  }

  // ── Pictures ──

  private get eyes(): SpriteRef {
    return this.kit.ref("gap-rim", 124, 66, (box) => {
      for (let y = 0; y < 66; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 32.5) / 33) ** 2)) * 62;
        box(62 - half, y, half * 2, 1, "#c084fc");
        box(62 - half + 3, y, Math.max(0, half * 2 - 6), 1, "#2a0f3d");
        if (y > 6 && y < 60) box(62 - half + 9, y, Math.max(0, half * 2 - 18), 1, "#16071f");
      }
      for (const [x, y] of [[26, 20], [80, 14], [50, 36], [92, 38], [30, 46], [66, 52]] as const) {
        box(x, y, 13, 6, "#f3d9e6");
        box(x + 2, y - 1, 9, 8, "#f3d9e6");
        box(x + 4, y, 5, 6, "#a8184a");
        box(x + 6, y + 1, 2, 4, "#16071f");
      }
      box(0, 27, 6, 12, "#d8432f");
      box(118, 27, 6, 12, "#d8432f");
    });
  }

  private half(id: number, x: number, y: number, z: number, dir: Dir, step: number, top: boolean, rot = 0): void {
    const ref = slice(this.kit.l, this.kit.sheet(id), dir, step, top ? 0 : BELT, top ? BELT : 32);
    if (!ref) return;
    const h = top ? BELT : 32 - BELT;
    this.kit.l.board(ref, x, y, z + h / 2 + (top ? 32 - BELT : 0), 32, h, rot);
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit, { host } = l, open = this.shutsAt ? 1 : this.legs.size ? 0.72 : 0.34, wink = Math.max(0.08, Math.min(1, (now - this.shutAt) / 500));
    solids.push({ ref: this.eyes, x: GAP.x, y: GAP.y, z: 0, w: 124, h: 66 * open * wink, rot: 0, flat: true, bare: true, alpha: this.legs.size || this.shutsAt ? 0.95 : 0.6 });
    for (const [id, legs] of this.legs) {
      const p = l.where(id);
      if (!p || legs === id) continue;
      const e = host.entities().get(id), dir = id === 0 ? host.me.dir : (e?.dir ?? Dir.Down);
      if (legs === -1) {
        this.half(id, p.x, p.y, p.z - (32 - BELT) + Math.abs(Math.sin(now * 0.008)) * 2, dir, 1, true, Math.sin(now * 0.008) * 0.08);
        continue;
      }
      const to = this.told.get(legs) ?? 0, v = goes(to), walks = to > 0;
      this.half(legs, p.x, p.y, p.z, walks ? facing(v.x, v.y) : dir, stride(now, walks), false);
      // Not a very good fit
      this.half(id, p.x + Math.sin(now * 0.011) * (walks ? 0.06 : 0.015), p.y - 0.01, p.z + (walks ? Math.abs(Math.sin(now * 0.02)) * 2 : 0), dir, 1, true, walks ? -v.x * 0.05 + Math.sin(now * 0.011) * 0.05 : 0);
    }
    const r = this.run;
    if (r.id < 0 || !this.legs.has(r.id)) return;
    const walks = Math.hypot(r.vx, r.vy) > 0.3;
    this.half(r.id, r.x, r.y, walks ? Math.abs(Math.sin(now * 0.02)) * 3 : 0, r.dir, stride(now, walks), false);
    if (!walks && Math.floor(now / 900) % 2) l.words("(taps foot)", r.x, r.y, 22);
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new HalvesView(kit)]);
