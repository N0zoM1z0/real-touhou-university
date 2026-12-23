/**
 * Practical magic (`shared/bodies.ts`): somebody else's body, for a little over a minute. The name over your head is
 * still yours, and so are the keys. What X does goes with the body.
 */
import { CHANT_MS, CIRCLE, CIRCLE_R, inCircle, Swap, SWAP_SEC } from "../shared/bodies";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const CHANTED = ["Abra… is it with one B?", "Is it supposed to hum?", "What does this bit do?", "I only came to watch.", "Marisa, this is a recipe for soup."];
const SWAPPED = ["Why am I looking at MYSELF?", "These are not my hands.", "How do you walk in these?", "Everything is so… high up.", "Do NOT look in the pockets.", "I can feel my hat. I do not own a hat.", "So THIS is what a good back feels like."];

export class BodiesView implements Outing {
  readonly solids: Solid[] = [];
  private chantAt = -Infinity;
  private bangAt = -Infinity;
  private askedAt = 0;
  private readonly worn = new Map<number, { skin: number; body: number; until: number }>();

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 16;
    switch (ev.a) {
      case Swap.Chant:
        this.chantAt = now;
        if (!near) return;
        playSfx("timestop");
        this.l.react(CIRCLE.x, CIRCLE.y, 7, 3, CHANTED, now);
        host.toast(inCircle(host.me) ? "The chalk lights up. Whoever is in the circle when it stops humming is in for a surprise." : "Somebody is reading aloud in the circle, and the chalk has lit up. There is still time to step in. Or to step back.", 4600);
        return;
      case Swap.Fizzle:
        this.chantAt = -Infinity;
        if (near) playSfx("boing");
        if (id === 0) host.toast("Phut. It takes two to be somebody else.", 3400);
        return;
      case Swap.Own:
        this.worn.delete(id);
        this.poof(ev.x, ev.y, now);
        if (id === 0) {
          playSfx("catch");
          host.toast("You are yourself again. Everything is where you left it.", 3600);
        }
        return;
      case Swap.Bang:
        this.bang(ev, id, near, now);
    }
  }

  private bang(ev: ToyEvent, id: number, near: boolean, now: number): void {
    const { host } = this.l;
    this.worn.set(id, { skin: ev.skin, body: ev.to!, until: now + (ev.tx ?? SWAP_SEC) * 1000 + 3000 });
    // Somebody who has just come in hears about it, but was not there
    const first = (ev.tx ?? 0) === SWAP_SEC;
    if (first && now - this.bangAt > 1000) {
      this.bangAt = now;
      this.chantAt = -Infinity;
      if (near) {
        playSfx("catapult");
        host.shake(8, 420);
        host.fireworks(CIRCLE.x, CIRCLE.y + 1.5, 4);
        window.setTimeout(() => this.l.react(CIRCLE.x, CIRCLE.y, 6, 4, SWAPPED, performance.now()), 700);
      }
    }
    this.poof(ev.x, ev.y, now);
    if (id !== 0 || !first) return;
    host.note("swap");
    const whose = host.skins[ev.skin]?.name ?? "somebody else";
    host.toast(`Bang. You are in ${host.nameOf(ev.to!) ?? whose}'s body, and somebody is in yours. X does what this one is used to doing.`, 6400);
    const { me } = host;
    if (ev.ty && host.free() && !host.transport.isActive() && Math.hypot(ev.x - me.x, ev.y - me.y) > 0.6) {
      const to = host.grid.findNearestWalkable(ev.x, ev.y, 3);
      if (to) host.transport.throwPlayer(Flight.Dash, me.x, me.y, to.x, to.y, host.grid, now, [], "Mind the step.");
    }
  }

  /** Whose looks they have. */
  wears(id: number): number | null {
    return this.worn.get(id)?.skin ?? null;
  }

  /** Enough of this. */
  drop(): boolean {
    if (!this.worn.has(0)) return false;
    const { host } = this.l;
    host.send({ k: "swap", x: host.me.x, y: host.me.y, a: Swap.Own });
    return true;
  }

  private get humming(): boolean {
    return performance.now() - this.chantAt < CHANT_MS + 6000;
  }

  label(): string | null {
    return !this.humming && inCircle(this.l.host.me) && performance.now() - this.bangAt > 5500 ? "Read the spell aloud" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 600) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "swap", x: host.me.x, y: host.me.y, a: Swap.Chant });
    return true;
  }

  slip(now: number): string | null {
    const w = this.worn.get(0);
    if (!w) return this.humming && inCircle(this.l.host.me) ? "Hmmmmmmmmmm" : null;
    const { host } = this.l;
    return `In ${host.nameOf(w.body) ?? host.skins[w.skin]?.name ?? "somebody"}'s body for ${Math.max(0, Math.ceil((w.until - 3000 - now) / 1000))} s · Shift+X or hold the button to give it back`;
  }

  tick(now: number): void {
    for (const [id, w] of this.worn) if (now > w.until) this.worn.delete(id);
  }

  // ── Pictures ──

  private ring: SpriteRef | null = null;
  private lit: SpriteRef | null = null;
  private star: SpriteRef | null = null;

  private draw(chalk: string, inner: string): SpriteRef {
    const n = 80;
    return this.l.art(n * 2, n * 2, (box) => {
      const dot = (x: number, y: number, c: string) => box(Math.round(n + x) - 1, Math.round(n + y * 0.86) - 1, 2, 2, c);
      for (const [r, c] of [[76, chalk], [70, chalk], [44, inner]] as const) for (let a = 0; a < 6.283; a += 1 / r) dot(Math.cos(a) * r, Math.sin(a) * r, c);
      // Six points, more or less evenly
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * 6.283 + 0.52, b = a + 2.094;
        for (let u = 0; u < 1; u += 0.011) dot(Math.cos(a) * 70 * (1 - u) + Math.cos(b) * 70 * u, Math.sin(a) * 70 * (1 - u) + Math.sin(b) * 70 * u, chalk);
        const m = a + 0.52;
        for (const [dx, dy] of [[0, -4], [-3, 0], [3, 0], [0, 4], [0, 0]] as const) dot(Math.cos(m) * 57 + dx, Math.sin(m) * 57 + dy, inner);
      }
    });
  }

  private poof(x: number, y: number, now: number): void {
    this.star ??= this.l.art(9, 9, (box) => {
      box(4, 0, 1, 9, "#ffe27a");
      box(0, 4, 9, 1, "#ffe27a");
      box(2, 2, 5, 5, "#fff6c8");
    });
    const { star } = this;
    this.l.addFx(900, now, (u, sec, put) => {
      for (let i = 0; i < 9; i++) put(star, x + Math.cos(i * 0.7) * u * 1.3, y, 16 + Math.sin(i * 0.7) * u * 34, 11 * (1 - u) + 3, 11 * (1 - u) + 3, sec * 5, 1 - u);
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    if (l.host.room() !== "outside" || Math.abs(l.host.me.x - CIRCLE.x) > 26 || Math.abs(l.host.me.y - CIRCLE.y) > 20) return;
    this.ring ??= this.draw("#f2efe6", "#e6d6ff");
    this.lit ??= this.draw("#ffe27a", "#ff9ae0");
    const size = CIRCLE_R * 64;
    const t = (now - this.chantAt) / CHANT_MS;
    this.solids.push({ ref: this.humming ? this.lit : this.ring, x: CIRCLE.x, y: CIRCLE.y, z: 0, w: size, h: size * 0.86, rot: 0, flat: true, alpha: this.humming ? 0.75 + Math.sin(now * 0.02) * 0.25 : 0.7 });
    if (!this.humming || !this.star) {
      if (!this.star) this.poof(CIRCLE.x, CIRCLE.y, -1e6);
      return;
    }
    for (let i = 0; i < 16; i++) {
      const u = (now * 0.0006 * (1 + t) + i / 16) % 1;
      const a = i * 0.785 + now * 0.002;
      l.board(this.star, CIRCLE.x + Math.cos(a) * CIRCLE_R * 0.92, CIRCLE.y + Math.sin(a) * CIRCLE_R * 0.78, u * 70, 9, 9, now * 0.004 + i, 1 - u);
    }
  }
}
