/** Kaguya's five impossible requests (`treasures.ts`): asking, finding, balancing it all on one's head, and handing it in. */
import type { ToyEvent } from "../shared/toys";
import { ALL_FIVE, CROWN, FIVE, PICK_REACH } from "../shared/treasures";
import type { DialogueOption } from "./dialogue";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const STORE_KEY = "rtu.five";
const KAGUYA = "Kaguya Houraisan (蓬莱山 輝夜)";
const AGAIN_MS = 15_000;
const CROWN_MS = 600_000;
const JEWEL = ["#ff6a7c", "#ffb84c", "#f6ee6a", "#74e08a", "#6cc4ff"];

export class Treasures implements Outing {
  private asked = false;
  /** Bits: on one's head, and handed in. */
  private carrying = 0;
  private given = 0;
  private crownUntil = 0;
  private toldAt = 0;
  /** What other people have on their heads. */
  private readonly heads = new Map<number, { a: number; until: number }>();

  constructor(private readonly l: OutingLender) {
    try {
      const m = /^1,(\d{1,2}),(\d{1,2})$/.exec(localStorage.getItem(STORE_KEY) ?? "");
      if (m) {
        this.asked = true;
        this.given = Number(m[2]) & ALL_FIVE;
        this.carrying = Number(m[1]) & ALL_FIVE & ~this.given;
      }
    } catch { /* A private window. It is only rubbish. */ }
  }

  private save(): void {
    try {
      if (this.asked) localStorage.setItem(STORE_KEY, `1,${this.carrying},${this.given}`);
      else localStorage.removeItem(STORE_KEY);
    } catch { /* As above. */ }
  }

  private tell(now: number): void {
    const { host } = this.l;
    this.toldAt = now;
    host.send({ k: "gift", x: host.me.x, y: host.me.y, a: this.carrying | (now < this.crownUntil ? CROWN : 0) });
  }

  on(ev: ToyEvent, now: number): void {
    if (ev.id === this.l.host.myId()) return;
    if (ev.a) this.heads.set(ev.id, { a: ev.a, until: now + AGAIN_MS * 2.5 });
    else this.heads.delete(ev.id);
  }

  // ── Kaguya ──

  talk(): void {
    const { host } = this.l;
    const left = FIVE.filter((_, i) => !((this.given | this.carrying) & (1 << i)));
    const clues: DialogueOption[] = left.map((t) => ({ prompt: t.asked, answer: t.clue }));
    if (!this.asked) {
      this.asked = true;
      this.save();
      host.dialogue(KAGUYA, "“Oh, *those*. Five princes tried. One of them sent a very convincing invoice.” She counts on her fingers: a bowl, a branch, a robe, a jewel and a shell. “Anything *like* that will do. I have stopped being strict.”", clues);
      return;
    }
    const first = FIVE.findIndex((_, i) => this.carrying & (1 << i));
    if (first < 0) {
      host.dialogue(KAGUYA, `“Empty hands? How very traditional.” She has ${count(this.given)} of the five.`, clues);
      return;
    }
    this.hand(first);
  }

  private hand(i: number): void {
    const { host } = this.l;
    const now = performance.now();
    this.carrying &= ~(1 << i);
    this.given |= 1 << i;
    playSfx("stamp");
    const next = FIVE.findIndex((_, k) => this.carrying & (1 << k));
    const done = this.given === ALL_FIVE;
    this.save();
    this.tell(now);
    host.dialogue(FIVE[i]!.asked, `You hand over ${FIVE[i]!.found}. ${FIVE[i]!.verdict}`, [
      done
        ? { prompt: "That makes five.", answer: "", onSelect: () => this.finish() }
        : next >= 0
          ? { prompt: `And ${FIVE[next]!.found}.`, answer: "", onSelect: () => this.hand(next) }
          : { prompt: "I will find the rest.", answer: `“Take your time. I do.” That is ${count(this.given)} of five.` },
    ]);
  }

  private finish(): void {
    const { host } = this.l;
    const now = performance.now();
    this.crownUntil = now + CROWN_MS;
    this.asked = false;
    this.carrying = this.given = 0;
    this.save();
    this.tell(now);
    playSfx("gong");
    if (host.room() === "outside") for (let i = 0; i < 5; i++) window.setTimeout(() => host.fireworks(host.me.x - 4 + i * 2, host.me.y + 3, i % 4), i * 420);
    host.dialogue(KAGUYA, "She looks at the bowl, the twig, the glove, the marble and the nut. Nobody has ever done all five. “Then I suppose I have to marry you,” she says. “Give me eight hundred years to think of a way out.” In the meantime, you may wear the jewels.", [
      { prompt: "Take your time.", answer: "“I *like* you,” says Kaguya. “You will be dead by then, but I like you.”" },
      { prompt: "I only wanted to tidy up the campus.", answer: "“That,” says Kaguya, “is the most impossible request of all.”" },
    ]);
  }

  // ── Out and about ──

  private wanted(): number {
    if (!this.asked) return -1;
    const { me } = this.l.host;
    return FIVE.findIndex((t, i) => !((this.given | this.carrying) & (1 << i)) && Math.hypot(t.x - me.x, t.y - me.y) < PICK_REACH);
  }

  label(): string | null {
    return this.outdoors && this.l.host.free() && this.wanted() >= 0 ? "Pick it up" : null;
  }
  private outdoors = false;

  use(now: number): boolean {
    const i = this.wanted();
    if (i < 0) return false;
    const { host } = this.l;
    this.carrying |= 1 << i;
    this.save();
    this.tell(now);
    playSfx("coin");
    this.l.hop(0, now);
    const left = FIVE.length - bits(this.carrying | this.given);
    host.toast(`${FIVE[i]!.picked} ${left ? `${left} to go.` : "That is all of them. Kaguya is at Eientei, being patient."}`, 4600);
    return true;
  }

  slip(): string | null {
    if (!this.asked || !this.outdoors || !this.l.host.free()) return null;
    const { me } = this.l.host;
    let best: string | null = null;
    let reach = 13;
    FIVE.forEach((t, i) => {
      const d = Math.hypot(t.x - me.x, t.y - me.y);
      if ((this.given | this.carrying) & (1 << i) || d >= reach) return;
      reach = d;
      best = d < PICK_REACH ? `${t.found[0]!.toUpperCase()}${t.found.slice(1)}. It will have to do` : `${t.asked}, or something like it · ${bearing(t.x - me.x, t.y - me.y)}`;
    });
    return best;
  }

  tick(now: number, outdoors: boolean): void {
    this.outdoors = outdoors;
    const crowned = this.crownUntil > 0;
    if (crowned && now > this.crownUntil) {
      this.crownUntil = 0;
      this.tell(now);
      this.l.host.toast("The jewels go home to Eientei. They do not say goodbye.", 3200);
    } else if ((this.carrying || crowned) && now - this.toldAt > AGAIN_MS) this.tell(now);
    for (const [id, h] of this.heads) if (now > h.until || !this.l.host.entities().has(id)) this.heads.delete(id);
  }

  // ── Pictures ──

  private readonly refs: SpriteRef[] = [];
  private picture(i: number): SpriteRef {
    return (this.refs[i] ??= this.l.art(18, 16, (box) => {
      const ink = "#33202c";
      if (i === 0) {
        box(1, 5, 16, 4, ink); box(2, 9, 14, 4, ink); box(5, 13, 8, 2, ink);
        box(2, 6, 14, 2, "#e8e0d0"); box(3, 8, 12, 4, "#b8ac98"); box(6, 12, 6, 2, "#8c8070");
        box(3, 9, 12, 1, "#4a78a8"); box(11, 5, 3, 2, "#5c4a44");
      } else if (i === 1) {
        for (let k = 0; k < 15; k++) box(1 + k, 13 - Math.round(k * 0.7), 3, 3, ink);
        for (let k = 0; k < 14; k++) box(2 + k, 13 - Math.round(k * 0.7), 1, 1, "#a87844");
        box(6, 3, 2, 6, ink); box(11, 9, 5, 2, ink);
        box(5, 1, 4, 4, "#ff6a7c"); box(14, 8, 4, 4, "#6cc4ff"); box(10, 2, 3, 3, "#f6ee6a"); box(1, 9, 3, 3, "#74e08a");
      } else if (i === 2) {
        box(4, 0, 10, 15, ink); box(1, 5, 5, 7, ink);
        box(5, 1, 8, 10, "#d8483c"); box(2, 6, 4, 5, "#d8483c"); box(5, 11, 8, 3, "#f4ead8"); box(7, 2, 2, 7, "#f08a6a"); box(10, 5, 2, 3, "#4a2c2c");
      } else if (i === 3) {
        box(5, 1, 8, 14, ink); box(2, 4, 14, 8, ink); box(3, 2, 12, 12, ink);
        box(4, 3, 10, 10, "#7cc8e8"); box(5, 6, 8, 2, "#ff8c9c"); box(6, 9, 7, 2, "#f6dc6a"); box(8, 4, 3, 8, "#74c08a"); box(5, 4, 3, 2, "#ffffff");
      } else {
        box(2, 5, 14, 7, ink); box(5, 3, 9, 11, ink);
        box(3, 6, 12, 5, "#d8b888"); box(6, 4, 7, 9, "#ecd4a8"); box(4, 8, 10, 1, "#8c6a48"); box(7, 9, 4, 2, "#8cc866");
      }
    }));
  }
  private starRef: SpriteRef | null = null;
  private get star(): SpriteRef {
    return (this.starRef ??= this.l.art(9, 9, (box) => {
      box(4, 0, 1, 9, "#fff6c8");
      box(0, 4, 9, 1, "#fff6c8");
      box(3, 3, 3, 3, "#ffffff");
    }));
  }
  private readonly gems: SpriteRef[] = [];
  private gem(i: number): SpriteRef {
    return (this.gems[i] ??= this.l.art(9, 9, (box) => {
      box(2, 0, 5, 9, "#33202c");
      box(0, 2, 9, 5, "#33202c");
      box(2, 1, 5, 7, JEWEL[i]!);
      box(1, 2, 7, 5, JEWEL[i]!);
      box(2, 2, 2, 2, "#ffffff");
    }));
  }

  private pile(id: number, a: number, now: number): void {
    const at = this.l.where(id);
    if (!at) return;
    const k = this.l.sizeOf(id, now);
    const t = now * 0.001;
    let n = 0;
    for (let i = 0; i < FIVE.length; i++) {
      if (!(a & (1 << i))) continue;
      // The higher, the less certain
      this.l.board(this.picture(i), at.x + (Math.sin(t * 2.2 + n * 0.5) * n * 1.5) / 32, at.y - 0.02, at.z + (36 + n * 11) * k, 18 * k, 16 * k, Math.sin(t * 2.2 + n * 0.5) * 0.05 * n);
      n++;
    }
    if (a & CROWN) for (let i = 0; i < 5; i++) {
      const q = t * 1.1 + (i / 5) * Math.PI * 2;
      this.l.board(this.gem(i), at.x + (Math.cos(q) * 19) / 32, at.y + (Math.sin(q) > 0 ? 0.04 : -0.04), at.z + 34 + Math.sin(q) * 5, 8, 8);
    }
  }

  collect(now: number): void {
    if (this.asked && this.outdoors) {
      const { me } = this.l.host;
      FIVE.forEach((t, i) => {
        if ((this.given | this.carrying) & (1 << i) || Math.hypot(t.x - me.x, t.y - me.y) > 24) return;
        this.l.board(this.picture(i), t.x, t.y, 8 + Math.abs(Math.sin(now * 0.002 + i)) * 2, 18, 16);
        const u = (now * 0.0007 + i * 0.3) % 1;
        this.l.board(this.star, t.x + 0.3, t.y, 16, 11 * Math.sin(u * Math.PI), 11 * Math.sin(u * Math.PI), u);
      });
    }
    if (this.carrying || this.crownUntil) this.pile(0, this.carrying | (this.crownUntil ? CROWN : 0), now);
    for (const [id, h] of this.heads) this.pile(id, h.a, now);
  }
}

function bits(n: number): number {
  let c = 0;
  for (; n; n &= n - 1) c++;
  return c;
}

function count(mask: number): string {
  return ["none", "one", "two", "three", "four", "all"][bits(mask)]!;
}
