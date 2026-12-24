/** What goes wrong in Eientei's garden (`accidents.ts`): the third stone, Tewi's hole, and one's own past at a run. */
import { LOOSE, Oops } from "../shared/household";
import { DOWN_SEC, HOLE } from "../shared/hares";
import { GARDEN } from "../shared/lost";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Where one ends up, off that stone. */
const POND = { x: 24.7, y: 7.4 } as const;
const OUT_SEC = 0.55;
const UNDER_SEC = 1.35;
export const DIP_SEC = 1.95;
const AGAIN_MS = 5000;

/** Off the stone, under, and back onto it. Null while there is only a hat to be seen, or not even that. */
export function dipAt(sec: number): { x: number; y: number; z: number; rot: number } | null {
  const arc = (u: number, back: boolean) => {
    const k = back ? 1 - u : u;
    return { x: LOOSE.x + (POND.x - LOOSE.x) * k, y: LOOSE.y + (POND.y - LOOSE.y) * k, z: 150 * u * (1 - u), rot: back ? 0 : u * 7 };
  };
  if (sec < OUT_SEC) return arc(sec / OUT_SEC, false);
  return sec < UNDER_SEC || sec >= DIP_SEC ? null : arc((sec - UNDER_SEC) / (DIP_SEC - UNDER_SEC), true);
}

export class Accidents implements Part {
  readonly room = GARDEN;
  readonly kinds = ["oops"] as const;
  /** The last time anybody had anything worth seeing again. */
  lastAt = -Infinity;
  private readonly plays = new Map<number, { kind: Oops; at: number }>();
  private onStone = false;
  private nextSlip = 0;

  /** `copied`: whoever walks behind them would like to know. */
  constructor(private readonly kit: Kit, private readonly copied: (id: number, oops: Oops) => void) {}

  reset(): void {
    this.plays.clear();
    this.onStone = false;
  }

  happen(oops: Oops): void {
    const { host } = this.kit.l;
    host.send({ k: "oops", x: host.me.x, y: host.me.y, a: oops });
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const kind = (ev.a ?? 0) as Oops;
    this.lastAt = now;
    this.copied(id, kind);
    if (kind === Oops.Hop) return;
    if (kind === Oops.Knock) {
      l.hop(id, now);
      l.spin(id, now + 520);
      playSfx("boing");
      return;
    }
    this.plays.set(id, { kind, at: now });
    if (kind === Oops.Slip) {
      playSfx("boing");
      this.splash(now + OUT_SEC * 1000);
      window.setTimeout(() => playSfx("splash"), OUT_SEC * 1000);
      if (id !== 0) return;
      host.note("stone");
      host.toast("The third stone is loose. Everybody who lives here knows. Now you live here, a little.", 4600);
      this.kit.says(this.kit.resident("reisen"), "Third stone?", now + 1200, 3000);
    } else {
      playSfx("land");
      if (id === 0) host.toast("Tewi stepped round it. Nobody else did.", 4200);
    }
  }

  splash(at: number): void {
    const drop = this.drop;
    this.kit.l.addFx(900, at, (u, _s, put) => {
      for (let i = 0; i < 13; i++) {
        const a = i * 0.49;
        put(drop, POND.x + Math.cos(a) * u * 1.1, POND.y + Math.sin(a) * u * 0.4, 4 + 110 * u * (1 - u) * (0.6 + (i % 3) * 0.3), 4, 5, 0, 1 - u * u);
      }
    });
  }

  tick(now: number): void {
    for (const [id, p] of this.plays) if (now - p.at > (p.kind === Oops.Slip ? DIP_SEC : DOWN_SEC) * 1000) {
      this.plays.delete(id);
      this.kit.l.hop(id, now);
    }
    const { me } = this.kit.l.host;
    const on = Math.hypot(me.x - LOOSE.x, me.y - LOOSE.y) < 0.4;
    if (on && !this.onStone && now > this.nextSlip) {
      this.nextSlip = now + AGAIN_MS;
      // Not every time. That would be a rule, and one could learn it
      if (Math.random() < 0.7) this.happen(Oops.Slip);
    }
    this.onStone = on;
  }

  act(): Act | null {
    return this.plays.has(0) ? { rank: 0, label: "Blub", run: () => {} } : null;
  }

  holds(): boolean {
    return this.plays.has(0);
  }

  hides(id: number): boolean {
    return this.plays.has(id);
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    let hole = false;
    for (const [id, p] of this.plays) {
      const sec = (now - p.at) / 1000;
      const sheet = this.kit.sheet(id);
      if (p.kind === Oops.Slip) {
        const at = dipAt(sec);
        if (at) l.standing(sheet, at.x, at.y, at.z, Dir.Down, 1, false, at.rot);
        else this.bubbles(sec);
      } else {
        hole = true;
        const at = l.where(id);
        const ref = this.kit.head(sheet);
        if (at && ref) solids.push({ ref, x: at.x, y: at.y - 0.2, z: 15 + Math.sin(now * 0.006 + id) * 1.2, w: 32, h: 20, rot: 0, bare: true });
      }
    }
    if (hole) solids.push({ ref: this.kit.pit, x: HOLE.x, y: HOLE.y, z: 0, w: 46, h: 22, rot: 0, flat: true });
  }

  /** All there is to see of somebody who is under water. */
  bubbles(sec: number, alpha = 1): void {
    if (sec < OUT_SEC || sec > UNDER_SEC) return;
    for (let i = 0; i < 4; i++) {
      const u = (sec * 2.2 + i * 0.27) % 1;
      this.kit.l.board(this.drop, POND.x + Math.sin(i * 2.3) * 0.25, POND.y, 3 + u * 10, 3 + u * 3, 3 + u * 3, 0, (1 - u) * alpha);
    }
  }

  private get drop(): SpriteRef {
    return this.kit.ref("drop", 5, 6, (box) => {
      box(1, 0, 3, 6, "#8ed0e4");
      box(0, 2, 5, 3, "#8ed0e4");
      box(1, 2, 2, 2, "#e8faff");
    });
  }
}
