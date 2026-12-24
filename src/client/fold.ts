/** The folded gallery (`fold.ts`, rules in `shared/fold.ts`): how small everybody has got, and shaking hands across it. */
import { Folded, foldSize, outSize, SHAKE_REACH } from "../shared/fold";
import { GALLERY, inMansion } from "../shared/mansion";
import type { ToyEvent } from "../shared/toys";
import type { Maids } from "./maids";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** Out of the fold, and out to one's own size again. */
const UNFOLD_MS = 2600;

export class FoldView implements Part {
  readonly room = null;
  readonly kinds = ["fold"] as const;
  private readonly sides = new Map<number, number>();
  private readonly pops = new Map<number, { k: number; at: number }>();
  private last = "";
  private low = 1;

  constructor(private readonly kit: Kit, private readonly maids: Maids) {}

  reset(): void {
    this.sides.clear();
    this.low = 1;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    if (ev.a === Folded.Side) this.sides.set(id, ev.to ?? 0);
    else if (ev.a === Folded.Out) {
      if (id !== 0) this.pops.set(id, { k: (ev.to ?? 100) / 100, at: now });
    } else if (ev.a === Folded.Shake) this.shaken(id, ev.to === l.host.myId() ? 0 : (ev.to ?? 0), now);
  }

  private spot(id: number, now: number): { x: number; y: number; size: number } | null {
    if (id < 0) {
      for (const [k, m, size] of this.maids.here(now)) if (k === -id - 1) return { x: m.x, y: m.y, size };
      return null;
    }
    const p = this.kit.l.where(id);
    return p && { x: p.x, y: p.y, size: this.size(id, now) };
  }

  private shaken(a: number, b: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const p = this.spot(a, now), q = this.spot(b, now);
    if (!p || !q) return;
    playSfx("step");
    const small = p.size < q.size ? a : b;
    // One of them has to jump for it
    for (const ms of [0, 380, 760]) window.setTimeout(() => small >= 0 && l.hop(small, performance.now()), ms);
    const { spark } = this;
    const hand = Math.min(p.size, q.size) * 26 + 4;
    l.addFx(1100, now, (u, _s, put) => {
      for (let i = 0; i < 6; i++) put(spark, (p.x + q.x) / 2 + Math.cos(i * 1.05) * u * 0.7, (p.y + q.y) / 2, hand + Math.sin(i * 1.05) * u * 18, 5, 5, u * 3, 1 - u);
    });
    if (a !== 0 && b !== 0) return;
    const [me, other] = a === 0 ? [p, q] : [q, p];
    const ratio = me.size / other.size;
    const who = a === 0 ? b : a;
    const name = who < 0 ? "a maid" : (host.nameOf(who) ?? "somebody");
    host.note("fold");
    if (ratio > 1.35) host.toast(`You shake hands with ${name}. You use one finger, and are careful.`, 4000);
    else if (ratio < 0.74) host.toast(`You shake hands with ${name}. That is to say, you hold on to a finger, and go up and down.`, 4200);
    else host.toast(`Exactly half way. You and ${name} are the same size, and neither of you knows what that is.`, 4600);
  }

  tick(now: number): void {
    const { host } = this.kit.l;
    const room = host.room();
    if (room !== this.last) {
      // Out by the far door, going by which one we came in by
      const k = this.last === GALLERY && inMansion(room) ? outSize(this.sides.get(0) ?? 0, room) : 1;
      if (k < 1) {
        this.pops.set(0, { k, at: now });
        playSfx("boing");
        this.kit.once("out", "You come out by the small door, and then you come out by the size of it.", 4200);
      }
      this.last = room;
    }
    for (const [id, p] of this.pops) if (now - p.at > UNFOLD_MS) this.pops.delete(id);
    if (room !== GALLERY) return;
    const mine = this.size(0, now);
    this.low = Math.min(this.low, mine);
    if (mine < 0.72) this.kit.once("fold", "The gallery is not getting any longer. You have the feeling that you are.", 4600);
    if (mine < 0.36) this.kit.once("small", "The door at the end was never far away. It is only small. So, now, are you.", 5200);
    if (this.low < 0.4 && mine > 0.9) this.kit.once("back", "You turned round, and it gave you all of it back.", 3800);
  }

  size(id: number, now: number): number {
    if (this.kit.l.host.room() === GALLERY) {
      const side = this.sides.get(id), p = side === undefined ? null : this.kit.l.where(id);
      return p ? foldSize(p.x, side!) : 1;
    }
    const p = this.pops.get(id);
    if (!p) return 1;
    const u = Math.min(1, (now - p.at) / UNFOLD_MS);
    // It holds for a moment, and then overdoes it
    const v = Math.max(0, (u - 0.25) / 0.75);
    return p.k + (1 - p.k) * (1 - Math.exp(-5 * v) * Math.cos(v * 9)) * (v > 0 ? 1 : 0);
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    if (host.room() !== GALLERY) return null;
    const { me } = host;
    let best: { id: number; d: number } | null = null;
    const look = (id: number, x: number, y: number) => {
      const d = Math.hypot(x - me.x, y - me.y);
      if (d < SHAKE_REACH && (!best || d < best.d)) best = { id, d };
    };
    for (const e of host.entities().values()) if (!e.isNpc) look(e.id, e.x, e.y);
    for (const [k, m] of this.maids.here(now)) look(-k - 1, m.x, m.y);
    const to = (best as { id: number } | null)?.id;
    return to === undefined ? null : { rank: 5, label: "Shake hands", run: () => host.send({ k: "fold", x: me.x, y: me.y, a: Folded.Shake, to }) };
  }

  draw(): void {}

  private get spark(): SpriteRef {
    return this.kit.ref("spark", 5, 5, (box) => {
      box(2, 0, 1, 5, "#ffe9a0");
      box(0, 2, 5, 1, "#ffe9a0");
      box(2, 2, 1, 1, "#ffffff");
    });
  }
}
