/** The instant nobody had (`shared/instant.ts`): what one does with it, and what it looks like to everybody else. */
import { Instant, INSTANT_REACH, INSTANT_SEC, MOVES, nightNumber, PUZZLED_MS } from "../shared/instant";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { RemoteEntity } from "./net";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const PUZZLED = ["…I was walking.", "How long have I been standing here?", "Why are you holding my hand?", "This is not the library.", "Did you move? Did I?", "I had a sandwich."];
const PAIR = ["…Hello.", "You are very close.", "Were we talking?", "Is this a duel or a date?"];
const NEAR = 1.7;

const toward = (dx: number, dy: number): Dir => (Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down);
const BEHIND: Record<Dir, Dir> = { [Dir.Up]: Dir.Down, [Dir.Down]: Dir.Up, [Dir.Left]: Dir.Right, [Dir.Right]: Dir.Left };

interface Still {
  x: number;
  y: number;
  dir: Dir;
  parity: number;
}

export class InstantView implements Outing {
  /** She has lent it, and it is in our pocket. */
  private pocket = -1;
  private spent = -1;
  private wants = false;
  private until = 0;
  private readonly still = new Map<number, Still>();
  private readonly moved = new Set<number>();
  private carrying = 0;
  private readonly hush = document.createElement("div");
  /** Whoever has just found themselves somewhere: which way they look, and until when. */
  private readonly puzzled = new Map<number, { x: number; y: number; dir: Dir | null; until: number }>();

  constructor(private readonly l: OutingLender) {
    this.hush.className = "instant-hush";
    this.hush.setAttribute("aria-hidden", "true");
    document.body.append(this.hush);
  }

  private get night(): number | null {
    return nightNumber(this.l.host.clockSec(performance.now()));
  }

  private get having(): boolean {
    return this.until > 0;
  }

  talk(): void {
    this.wants = true;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const mine = ev.id === host.myId();
    if (ev.a === Instant.Begin) {
      if (mine) this.begin(now);
      else this.flicker(ev.id, now);
    } else if (ev.a === Instant.Spent && mine) {
      this.pocket = -1;
      this.spent = this.night ?? -1;
      host.toast("There is nothing in your pocket. You have had tonight's.", 3600);
    } else if (ev.a === Instant.Moved) this.place(ev, mine, now);
    else if (ev.a === Instant.End) {
      if (mine) this.finish(ev.to ?? 0);
      if (Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 20) playSfx("timestop");
    }
  }

  /** What an instant looks like from outside: three of them, briefly. */
  private flicker(id: number, now: number): void {
    const ref = this.spark();
    this.l.addFx(500, now, (u, _s, put) => {
      const p = this.l.where(id);
      if (p) for (let i = 0; i < 6; i++) put(ref, p.x + Math.sin(i * 2.4) * (0.4 + u), p.y, 16 + Math.cos(i * 2.4) * 22, 9, 9, u * 4, 1 - u);
    });
  }

  private begin(now: number): void {
    const { host } = this.l;
    this.pocket = -1;
    this.spent = this.night ?? -1;
    this.until = now + INSTANT_SEC * 1000;
    this.still.clear();
    this.moved.clear();
    this.carrying = 0;
    for (const e of host.entities().values()) this.still.set(e.id, { x: e.x, y: e.y, dir: e.dir, parity: e.stepParity });
    host.still(true);
    this.hush.classList.add("on");
    playSfx("timestop");
    host.toast("Everybody has stopped. This is yours. Pick somebody up, and put them down where they will be surprised.", 6000);
  }

  /** Too late to change it now. */
  private finish(n: number): void {
    const { host } = this.l;
    if (!this.having) return;
    this.until = 0;
    this.carrying = 0;
    host.still(false);
    this.hush.classList.remove("on");
    if (n === 0) return host.toast("And on it goes. You had an instant that nobody had, and you walked about in it.", 4200);
    host.note("instant");
    host.toast(`It took no time at all. ${n === 1 ? "Somebody is" : `${n} people are`} trying to work out how they got there.`, 4600);
  }

  /** They are there now, and as far as they know, always were. */
  private place(ev: ToyEvent, mine: boolean, now: number): void {
    const { host } = this.l;
    const x = ev.tx ?? ev.x, y = ev.ty ?? ev.y;
    const id = mine ? 0 : ev.id;
    if (mine) {
      if (this.having || !host.free() || !host.onFoot()) return;
      if (!host.elsewhere(x, y)) return;
      host.toast("You were walking. Now you are here. It took no time at all.", 4600);
    } else {
      const e = host.entities().get(ev.id);
      if (e?.isNpc) {
        e.x = e.tx = x;
        e.y = e.ty = y;
        e.sampleLen = 0;
      }
    }
    const other = [...this.puzzled].find(([q, p]) => q !== id && now < p.until && Math.hypot(p.x - x, p.y - y) < NEAR);
    const me = { x, y, dir: null as Dir | null, until: now + PUZZLED_MS };
    let near: { id: number; x: number; y: number } | null = other ? { id: other[0], x: other[1].x, y: other[1].y } : null;
    if (!near) for (const e of host.entities().values()) if (e.id !== ev.id && e.isNpc && !e.moving && Math.hypot(e.x - x, e.y - y) < NEAR) near = { id: e.id, x: e.x, y: e.y };
    if (near) {
      me.dir = toward(near.x - x, near.y - y);
      const p = this.puzzled.get(near.id);
      if (p) p.dir = toward(x - near.x, y - near.y);
      this.heart((x + near.x) / 2, (y + near.y) / 2, now);
    }
    this.puzzled.set(id, me);
    const e = host.entities().get(ev.id);
    if (!e?.isNpc) return;
    e.chatText = (near ? PAIR : PUZZLED)[(ev.id + Math.floor(now / 900)) % (near ? PAIR : PUZZLED).length]!;
    e.chatUntil = now + 3400;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [id, p] of this.puzzled) if (now > p.until) this.puzzled.delete(id);
    if (this.wants && host.free()) {
      this.wants = false;
      const night = this.night;
      if (night === null || night === this.spent) host.toast("Kaguya: “One a night. You have had yours. I would know.”", 3600);
      else {
        this.pocket = night;
        host.toast("It weighs nothing. It is in your pocket. X to use it, anywhere there are people.", 5200);
      }
    }
    if (this.pocket >= 0 && this.night !== this.pocket) this.pocket = -1;
    if (!this.having) return;
    if (!outdoors || now > this.until) return this.letGo();
    // Where they were, or where we have put them
    for (const e of host.entities().values()) {
      const s = this.still.get(e.id);
      if (!s) {
        this.still.set(e.id, { x: e.x, y: e.y, dir: e.dir, parity: e.stepParity });
        continue;
      }
      e.stepParity = s.parity;
      if (e.id === this.carrying) {
        s.x = host.me.x;
        s.y = host.me.y - 0.04;
      }
      e.x = s.x;
      e.y = s.y;
    }
  }

  private letGo(): void {
    if (this.carrying) this.put();
    const { host } = this.l;
    host.send({ k: "still", x: host.me.x, y: host.me.y, a: Instant.End });
    // Should the answer get lost, nobody stays stopped
    this.until = performance.now() + 1500;
    if (this.closing) return this.finish(this.moved.size);
    this.closing = true;
    window.setTimeout(() => void (this.closing = false), 3000);
  }
  private closing = false;

  private nearest(): RemoteEntity | null {
    const { me } = this.l.host;
    let best: RemoteEntity | null = null;
    let d = 1.6;
    for (const e of this.l.host.entities().values()) {
      const q = Math.hypot(e.x - me.x, e.y - me.y);
      if (q >= d || e.vehicle !== 0 || e.sitting || (!this.moved.has(e.id) && this.moved.size >= MOVES)) continue;
      d = q;
      best = e;
    }
    return best;
  }

  private name(id: number): string {
    return this.l.host.nameOf(id) ?? "them";
  }

  label(): string | null {
    if (this.having) {
      if (this.carrying) return `Put ${this.name(this.carrying)} down`;
      const e = this.nearest();
      return e ? `Pick up ${e.name}` : "Let it go";
    }
    return this.pocket >= 0 && this.l.host.free() && this.l.host.onFoot() ? "Use the instant" : null;
  }

  /** There is nothing else to do in it. */
  urgent(): boolean {
    return this.having;
  }

  use(): boolean {
    const { host } = this.l;
    if (!this.having) {
      if (this.pocket < 0 || !host.free()) return false;
      host.send({ k: "still", x: host.me.x, y: host.me.y, a: Instant.Begin });
      return true;
    }
    if (this.carrying) this.put();
    else {
      const e = this.nearest();
      if (!e) this.letGo();
      else {
        this.carrying = e.id;
        playSfx("step");
      }
    }
    return true;
  }

  drop(): boolean {
    if (!this.having) return false;
    this.letGo();
    return true;
  }

  /** In front of us, or as near to that as there is room. */
  private put(): void {
    const { host } = this.l;
    const { me } = host;
    const s = this.still.get(this.carrying);
    if (!s) return void (this.carrying = 0);
    const [fx, fy] = me.dir === Dir.Up ? [0, 1] : me.dir === Dir.Down ? [0, -1] : me.dir === Dir.Left ? [-1, 0] : [1, 0];
    const taken = (x: number, y: number) => [...this.still].some(([id, p]) => id !== this.carrying && Math.hypot(p.x - x, p.y - y) < 0.7);
    let at: { x: number; y: number } | null = null;
    let d = Infinity;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
      const x = Math.round(me.x) + dx, y = Math.round(me.y) + dy;
      const q = Math.hypot(x - me.x - fx, y - me.y - fy);
      if (q < d && Math.hypot(x - me.x, y - me.y) > 0.6 && Math.hypot(x - me.x, y - me.y) < INSTANT_REACH && host.grid.isWalkable(x, y) && !taken(x, y)) {
        d = q;
        at = { x, y };
      }
    }
    if (!at) return;
    s.x = at.x;
    s.y = at.y;
    s.dir = BEHIND[s.dir];
    for (const [id, p] of this.still) {
      if (id === this.carrying || Math.hypot(p.x - at.x, p.y - at.y) > NEAR) continue;
      s.dir = toward(p.x - at.x, p.y - at.y);
      p.dir = toward(at.x - p.x, at.y - p.y);
      break;
    }
    this.moved.add(this.carrying);
    host.send({ k: "still", x: me.x, y: me.y, a: Instant.Move, to: this.carrying, tx: at.x, ty: at.y });
    this.carrying = 0;
    playSfx("land");
  }

  slip(now: number): string | null {
    if (!this.having) return null;
    return `An instant · ${Math.max(0, Math.ceil((this.until - now) / 1000))} s of it left · ${this.moved.size} of ${MOVES} rearranged`;
  }

  turns(id: number, now: number): Dir | null {
    if (this.having && id) {
      const e = this.l.host.entities().get(id);
      // She does this for a living
      if (e?.isNpc && this.l.host.skins[e.skinIdx]?.id === "sakuya") return toward(this.l.host.me.x - e.x, this.l.host.me.y - e.y);
      return this.still.get(id)?.dir ?? null;
    }
    const p = this.puzzled.get(id);
    return p && now < p.until - 1500 ? p.dir : null;
  }

  z(id: number): number {
    return this.having && id !== 0 && id === this.carrying ? 30 : 0;
  }

  /** Our name goes above theirs. */
  tall(id: number): number {
    return this.having && this.carrying && id === 0 ? 58 : 0;
  }

  occupied(): boolean {
    return this.having;
  }

  // ── Pictures ──

  private star: SpriteRef | null = null;
  private love: SpriteRef | null = null;

  private spark(): SpriteRef {
    return (this.star ??= this.l.art(9, 9, (box) => {
      box(4, 0, 1, 9, "#fff6cf");
      box(0, 4, 9, 1, "#fff6cf");
      box(3, 3, 3, 3, "#ff9ad0");
    }));
  }

  private heart(x: number, y: number, now: number): void {
    const ref = (this.love ??= this.l.art(12, 11, (box) => {
      box(1, 0, 4, 7, "#d63a6a");
      box(7, 0, 4, 7, "#d63a6a");
      box(0, 1, 12, 4, "#d63a6a");
      box(2, 5, 8, 3, "#d63a6a");
      box(4, 8, 4, 2, "#d63a6a");
      box(2, 2, 2, 2, "#ffd0e0");
    }));
    this.l.addFx(2200, now, (u, _s, put) => put(ref, x + Math.sin(u * 9) * 0.1, y - 0.1, 44 + u * 26, 12, 11, 0, 1 - Math.max(0, u - 0.6) * 2.5));
  }

  collect(now: number): void {
    const { me } = this.l.host;
    if (this.pocket >= 0 && !this.having) this.l.board(this.spark(), me.x + 0.32, me.y - 0.1, 14 + Math.sin(now * 0.004) * 2, 9, 9, now * 0.002, 0.9);
    if (!this.having) return;
    // Petals that were falling, and have stopped too
    for (let i = 0; i < 22; i++) {
      const x = Math.floor(me.x / 14) * 14 + ((i * 5.7) % 28) - 7, y = Math.floor(me.y / 10) * 10 + ((i * 3.9) % 20) - 5;
      this.l.board(this.spark(), x, y, 20 + ((i * 17) % 50), 7, 7, i, 0.55);
    }
    const s = [...this.l.host.entities().values()].find((e) => this.l.host.skins[e.skinIdx]?.id === "sakuya" && Math.hypot(e.x - me.x, e.y - me.y) < 9);
    if (s) this.l.words("…I can see you, you know.", s.x, s.y, 46);
  }
}
