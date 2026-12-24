/**
 * "Again." (`again.ts`, rules in `shared/keeps.ts`). What Kaguya keeps goes on happening, and it is solid: whoever stands in
 * the way is run over by it. She can keep that, too.
 */
import { Oops } from "../shared/household";
import { ASK_REACH, Keep, KEPT, keptAt, type Keepsake, POINTS, STEP_MS } from "../shared/keeps";
import { GARDEN } from "../shared/lost";
import { Dir } from "../shared/protocol";
import { DOWN_SEC } from "../shared/hares";
import type { ToyEvent } from "../shared/toys";
import { type Accidents, DIP_SEC, dipAt } from "./accidents";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { Ward } from "./ward";

const REMEMBERS_MS = 15_000;
const PRAISE = ["Again.", "Oh, that one I shall keep.", "Wonderful. Once more, without me asking.", "Eirin! Come and look at this. It will still be here when you come."];
const LAUGH = ["Ha!", "It never gets old. Neither do I.", "They did not see it coming. It was THEM."];

export class Again implements Part {
  readonly room = GARDEN;
  readonly kinds = ["again"] as const;
  private readonly kept: Array<(Keepsake & { name: string }) | null> = Array.from({ length: KEPT }, () => null);
  private readonly pages: Array<Keepsake["frames"]> = Array.from({ length: KEPT }, () => []);
  private safeUntil = 0;
  private pushed: { until: number; dx: number; dy: number } | null = null;

  constructor(private readonly kit: Kit, private readonly accidents: Accidents, private readonly ward: Ward) {}

  reset(): void {
    this.kept.fill(null);
    this.pushed = null;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    const to = ev.to ?? 0;
    if (ev.a === Keep.Point) {
      const slot = to >> 5, i = to & 31;
      if (slot >= KEPT || i >= POINTS) return;
      if (i === 0) this.pages[slot] = [];
      this.pages[slot]![i] = { x: ev.x, y: ev.y, dir: ((ev.tx ?? 0) & 3) as Dir, moving: Boolean((ev.tx ?? 0) & 4), oops: (ev.ty ?? 0) - 1 };
    } else if (ev.a === Keep.Ready) {
      const frames = this.pages[to];
      if (!frames || frames.length < POINTS) return;
      const name = id === 0 ? host.myName() : (host.nameOf(ev.id) ?? "Somebody");
      this.kept[to] = { id: ev.id, skin: ev.skin, since: ev.at ?? 0, frames, name };
      this.accidents.lastAt = -Infinity;
      if (host.clockSec(now) - (ev.at ?? 0) > 2) return;
      playSfx("timestop");
      this.kit.says(this.kit.resident("kaguya"), PRAISE[Math.floor(Math.random() * PRAISE.length)]!, now, 4200);
      if (id === 0) {
        host.note("again");
        this.kit.once("again", "Those four seconds are Kaguya's now. They will go on happening until she gets tired of them. Mind yourself.", 6000);
      }
    } else if (ev.a === Keep.Gone) this.kept.fill(null);
    else if (ev.a === Keep.Dull && id === 0) this.kit.says(this.kit.resident("kaguya"), "Again what? Do something first.", now);
  }

  tick(now: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    if (this.pushed && now > this.pushed.until - 430) {
      host.shove(this.pushed.dx, this.pushed.dy);
      this.pushed.dx = this.pushed.dy = 0;
    }
    if (this.pushed && now > this.pushed.until) this.pushed = null;
    if (now < this.safeUntil || this.accidents.hides(0) || this.ward.turning(0)) return;
    const clock = host.clockSec(now);
    for (const k of this.kept) {
      const at = k && keptAt(k, clock);
      if (!at || (!at.moving && this.going(k, at.sec) === null) || Math.hypot(at.x - me.x, at.y - me.y) > 0.62) continue;
      const next = keptAt(k, clock + 0.15) ?? at;
      const dx = next.x - at.x, dy = next.y - at.y, d = Math.hypot(dx, dy);
      this.safeUntil = now + 2600;
      this.pushed = { until: now + 480, dx: d > 0.02 ? (dx / d) * 7 : 5, dy: d > 0.02 ? (dy / d) * 7 : 0 };
      this.accidents.happen(Oops.Knock);
      host.shake(4, 220);
      this.kit.says(this.kit.resident("kaguya"), LAUGH[Math.floor(Math.random() * LAUGH.length)]!, now, 2600);
      this.kit.once("past", k.id === host.myId() ? "You have been run over by yourself." : `You have been run over by something ${k.name} did a while ago.`, 4200);
      return;
    }
  }

  footing(): boolean {
    return this.pushed !== null;
  }

  /** What is going wrong for them just now, and for how long it has been. */
  private going(k: Keepsake, sec: number): { oops: Oops; sec: number } | null {
    for (let i = k.frames.length - 1; i >= 0; i--) {
      const oops = k.frames[i]!.oops;
      const since = sec - (i * STEP_MS) / 1000;
      if (oops < 0 || since < 0) continue;
      const long = oops === Oops.Slip ? DIP_SEC : oops === Oops.Fall ? DOWN_SEC : oops === Oops.Spin ? 3 : 0.6;
      if (since < long) return { oops, sec: since };
    }
    return null;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const her = now - this.accidents.lastAt < REMEMBERS_MS ? this.kit.resident("kaguya") : null;
    if (!her || Math.hypot(her.x - me.x, her.y - me.y) > ASK_REACH) return null;
    return { rank: 4, label: "“Did you see that?”", run: () => host.send({ k: "again", x: me.x, y: me.y }) };
  }

  draw(now: number): void {
    const { l } = this.kit;
    const clock = l.host.clockSec(now);
    for (const k of this.kept) {
      const at = k && keptAt(k, clock);
      if (!at) continue;
      const wrong = this.going(k, at.sec);
      let { x, y, dir } = at;
      let z = 0;
      if (wrong?.oops === Oops.Slip) {
        const dip = dipAt(wrong.sec);
        if (!dip) {
          this.accidents.bubbles(wrong.sec, 0.7);
          continue;
        }
        ({ x, y, z } = dip);
        dir = ([Dir.Down, Dir.Left, Dir.Up, Dir.Right] as const)[Math.floor(wrong.sec * 14) % 4]!;
      } else if (wrong) {
        if (wrong.oops !== Oops.Fall) dir = ([Dir.Down, Dir.Left, Dir.Up, Dir.Right] as const)[Math.floor(wrong.sec * 14) % 4]!;
        z = wrong.oops === Oops.Fall ? -14 : wrong.oops === Oops.Spin ? 0 : Math.max(0, 80 * (wrong.sec / 0.6) * (1 - wrong.sec / 0.6));
      }
      l.shade(k, x, y, z, dir, at.moving);
    }
  }
}

