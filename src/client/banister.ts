/** The banister in the hall (`banister.ts`). It has been polished every day for five hundred years, and there is a knob on the end. */
import { HALL } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import { slice } from "./crowd";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { Solid } from "./strays";

const RAILS = [11, 18] as const;
const TOP_Y = 14.6;
const FOOT_Y = 12.4;
const REACH = 1.4;
/** Of the whole rail, all the way down it. */
const IN_FRONT = 12.6;
const LAND_MS = 700;

export class Banister implements Part {
  readonly room = HALL;
  readonly kinds = [] as const;
  private rail: number | null = null;
  private since = 0;
  private pushAt = 0;
  private landed = 0;
  private times = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.rail = null;
    this.landed = 0;
  }

  on(): void {}

  tick(now: number): void {
    const { l } = this.kit;
    const { host } = l;
    if (this.landed && now - this.landed > LAND_MS) this.landed = 0;
    if (this.rail === null) return;
    if (host.me.y > FOOT_Y && now - this.since < 1800) {
      if (now < this.pushAt) return;
      this.pushAt = now + 160;
      return host.shove(0, now - this.since < 120 ? -5 : -2.4);
    }
    this.rail = null;
    this.landed = now;
    l.hop(0, now);
    host.shove(0, -5);
    host.shake(4, 200);
    playSfx("boing");
    host.toast(["There is a knob on the end of the banister. You had forgotten about the knob.", "The knob again.", "You are nearly sure the knob was smaller last time."][Math.min(2, this.times++)]!, 3600);
  }

  footing(): boolean {
    return this.rail !== null || this.landed > 0;
  }

  hides(id: number): boolean {
    return id === 0 && this.rail !== null;
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    if (this.rail !== null || this.landed || me.y < TOP_Y) return null;
    const rail = RAILS.find((x) => Math.abs(x - me.x) <= REACH);
    if (rail === undefined) return null;
    return { rank: 8, label: "Slide down", run: () => {
      this.rail = rail;
      this.since = now;
      this.pushAt = now + 40;
      playSfx("cablecar");
    } };
  }

  draw(now: number, solids: Solid[]): void {
    if (this.rail === null) return;
    const { l } = this.kit;
    const { me } = l.host;
    const ref = slice(l, this.kit.sheet(0), this.rail === RAILS[0] ? Dir.Left : Dir.Right, 1, 0, 27);
    if (ref) solids.push({ ref, x: this.rail, y: IN_FRONT, z: 46 + (me.y - 0.6 - IN_FRONT) * 32 + Math.sin(now * 0.05), w: 32, h: 27, rot: this.rail === RAILS[0] ? 0.22 : -0.22, bare: true });
  }
}
