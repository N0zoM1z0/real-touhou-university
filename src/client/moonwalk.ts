/** Getting about on the moon (`moonwalk.ts`). The drift is `drive.ts`; this is the part that goes up. */
import { LAND_REACH, LEAP, LEAP_SEC, leapZ } from "../shared/moon";
import type { ToyEvent } from "../shared/toys";
import { mood } from "./interiorart/mood";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

export class Moonwalk {
  private readonly leaps = new Map<number, number>();
  private readonly gait = new Map<number, number>();
  private lastAt = 0;
  private told = false;
  private puffRef: SpriteRef | null = null;

  constructor(private readonly l: PartyLender & { shove(dx: number, dy: number): void }) {}

  on(ev: ToyEvent, now: number): void {
    const id = ev.id === this.l.host.myId() ? 0 : ev.id;
    if (id !== 0 && ev.a === LEAP) this.leaps.set(id, now);
  }

  label(): string {
    return "Leap";
  }

  use(now: number): void {
    const { host } = this.l;
    if (this.leaps.has(0)) return;
    this.leaps.set(0, now);
    host.send({ k: "hop", x: host.me.x, y: host.me.y, a: LEAP });
    playSfx("transit");
  }

  z(id: number, now: number): number {
    const at = this.leaps.get(id);
    if (at !== undefined) return leapZ((now - at) / 1000);
    const g = this.gait.get(id);
    return g === undefined ? 0 : Math.abs(Math.sin(g)) * 15;
  }

  private pace(id: number, moving: boolean, dt: number): void {
    const g = this.gait.get(id) ?? 0;
    // Whoever stops comes down first
    const next = g + dt * 3.1;
    if (moving || Math.floor(next / Math.PI) === Math.floor(g / Math.PI)) {
      if (moving || g % Math.PI > 0.02) this.gait.set(id, next);
    } else this.gait.set(id, 0);
  }

  tick(now: number, here: boolean): void {
    const { host } = this.l;
    const dt = Math.min(0.05, (now - this.lastAt) / 1000);
    this.lastAt = now;
    if (!here) {
      this.leaps.clear();
      this.gait.clear();
      this.told = false;
      mood.lift = 0;
      return;
    }
    if (!this.told) {
      this.told = true;
      host.toast("There is much less of you here. X to leap. Try running into somebody.", 5200);
    }
    this.pace(0, host.me.moving, dt);
    for (const e of host.entities().values()) this.pace(e.id, e.moving, dt);
    for (const [id, at] of this.leaps) {
      if (now - at < LEAP_SEC * 1000) continue;
      this.leaps.delete(id);
      const p = this.l.where(id);
      if (!p) continue;
      this.dust(p.x, p.y, now);
      playSfx("step");
      const dx = host.me.x - p.x, dy = host.me.y - p.y;
      const d = Math.hypot(dx, dy);
      if (id !== 0 && d < LAND_REACH && !this.leaps.has(0)) {
        this.l.shove((dx / (d || 1)) * 8, (dy / (d || 1)) * 8);
        this.l.hop(0, now);
      }
      for (const e of host.entities().values()) if (e.id !== id && Math.hypot(e.x - p.x, e.y - p.y) < LAND_REACH) this.l.hop(e.id, now);
    }
    mood.lift = this.z(0, now);
  }

  private dust(x: number, y: number, now: number): void {
    const ref = (this.puffRef ??= this.l.art(8, 8, (box) => {
      box(1, 0, 6, 8, "#b8bcc8");
      box(0, 1, 8, 6, "#b8bcc8");
      box(2, 1, 4, 4, "#dfe2ea");
    }));
    // No air, so it goes out in neat arcs and does not hang about
    this.l.addFx(1300, now, (u, _sec, put) => {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        put(ref, x + Math.cos(a) * u * 1.7, y + Math.sin(a) * u * 0.9, 3 + 4 * 26 * u * (1 - u), 7 * (1 - u * 0.6), 7 * (1 - u * 0.6), 0, 1 - u * u);
      }
    });
  }
}
