/** A crane game that one can stand in (`shared/claw.ts`), and what it is like to be won. */
import { BOX, BUTTONS, BUTTONS_REACH, CAPSULE_MS, carried, CHUTE, Claw, DOWN_MS, EAST, HIGH, NORTH, onHead, RIDE_MS, TAPS, UP_MS, WORKSHOP } from "../shared/claw";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const LOST = ["It let go. It always lets go. It is in the manual.", "Nearly! It is always nearly. That is in the manual too.", "It is exactly as strong as it always is.", "One more. It was the coin. It was a tired coin."];
const NITORI = ["It's not rigged! It's CALIBRATED.", "Nobody has ever complained. From inside.", "That's the third arm this week.", "Please do not feed the prizes.", "Every fourth one's a winner. You didn't hear that."];
const INSIDE = ["It is all orange out there.", "Is there a slip of paper in here with me?", "I am one of six. Collect them all.", "Hello! Twist the top!"];
const TUNE = [0, 2, 4, 7, 4, 2, 5, 9] as const;

interface Held {
  person: boolean;
  which: number;
  far: number;
  x: number;
  y: number;
  at: number;
}

class ClawView implements Part {
  readonly room = WORKSHOP;
  readonly kinds = ["claw"] as const;
  private box: Array<{ look: number; x: number; y: number }> = [];
  private phase = 0;
  private by = 0;
  private at = 0;
  private x: number = BOX.x0;
  private y: number = BOX.y0;
  private held: Held | null = null;
  private readonly heads = new Map<number, number[]>();
  private readonly balls = new Map<number, { taps: number; at: number }>();
  private rolled = 0;
  private lastX = 0;
  private pressedAt = 0;
  private noteAt = 0;
  private spokeAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.phase = 0;
    this.held = null;
    this.balls.clear();
    this.heads.clear();
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  private nitori(text: string, now: number): void {
    this.kit.says(this.kit.resident("nitori"), text, now, 3600);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l, list = ev.list ?? [];
    switch (ev.a) {
      case Claw.Is:
        this.box = [];
        for (let i = 0; i + 2 < list.length; i += 3) this.box.push({ look: list[i]!, x: list[i + 1]! / 100, y: list[i + 2]! / 100 });
        return;
      case Claw.Go:
        this.phase = ev.to ?? 0;
        this.by = ev.id === 0 ? -1 : id;
        this.at = now;
        this.x = (ev.tx ?? 0) / 100;
        this.y = (ev.ty ?? 0) / 100;
        playSfx(this.phase === 1 ? "coin" : "classbell", 0.6);
        if (this.phase === 1 && this.by === -1) return host.toast("A coin drops into the slot. There is nobody at the buttons. (There is somebody at the buttons.)", 5200);
        if (this.phase === 1 && id === 0) return host.toast("It goes east until you press, then north until you press, and then down. X. The prizes would like you to miss.", 5600);
        return;
      case Claw.Empty:
        this.phase = 0;
        playSfx("land", 0.6);
        if (id === 0 && ev.id !== 0) host.toast("Air. A whole handful of it.", 2800);
        return;
      case Claw.Grab: {
        const person = list[0] === 1, which = person ? this.own(list[1]!) : list[1]!;
        this.held = { person, which, far: list[2] ?? 100, x: (ev.tx ?? 0) / 100, y: (ev.ty ?? 0) / 100, at: now };
        this.phase = 4;
        playSfx("catch");
        if (!person) {
          // That one is not down there now
          let best = -1, d = 9;
          this.box.forEach((b, i) => { const e = Math.hypot(b.x - this.held!.x, b.y - this.held!.y); if (b.look === which && e < d) [best, d] = [i, e]; });
          if (best >= 0) this.box.splice(best, 1);
        } else if (which === 0) host.toast("You have been picked. It has you by the middle, and there is nothing to be done about it. Hang there and look soft.", 5200);
        return;
      }
      case Claw.Won: {
        const person = list[0] === 1, which = person ? this.own(list[1]!) : list[1]!;
        this.end(now);
        playSfx("schoolbell");
        for (let i = 0; i < 6; i++) tone(five(i + 3, 440), five(i + 3, 440), 0.12, 0.12, "square", i * 0.07);
        if (person) {
          this.balls.set(which, { taps: 0, at: now });
          if (which === 0) {
            host.note("claw");
            host.toast(this.by === -1 ? "Somebody has won you. They are delighted, wherever they are. You are in a capsule: it rolls. X to knock." : `${host.nameOf(ev.id) ?? "Somebody"} has won you! You are in a capsule: it rolls. X to knock. Somebody outside could twist it.`, 6400);
          } else if (this.by === 0) host.toast(`You have won ${host.nameOf(list[1]!) ?? "somebody"}. They come in a capsule. No returns.`, 5200);
        } else if (this.by >= 0) {
          this.heads.set(id, onHead(this.heads.get(id) ?? [], which));
          if (id === 0) {
            host.note("claw");
            this.kit.l.hop(0, now);
            const who = host.skins[which % Math.max(1, host.skins.length)]?.name ?? "somebody";
            host.toast(`It is ${who}, very soft, life size if one is small. There is only one place to carry it: on your head.`, 5200);
          }
        }
        return;
      }
      case Claw.Knock: {
        const to = this.own(ev.to ?? 0), b = this.balls.get(to) ?? { taps: 0, at: now };
        b.taps = ev.tx ?? 0;
        this.balls.set(to, b);
        if (b.taps) tone(300 + b.taps * 50, 220, 0.08, 0.2);
        return;
      }
      case Claw.Out:
        this.balls.delete(id);
        playSfx("boing");
        this.kit.l.hop(id, now);
        if (id === 0) host.toast("Pop. In the other half of the capsule there is a slip of paper: which one you are, and the five others.", 5200);
        return;
    }
  }

  private end(now: number): void {
    this.phase = 0;
    this.held = null;
    this.at = now;
  }

  /** How far into being carried it lets go, in ms. */
  private lets(h: Held): number {
    return UP_MS + (RIDE_MS * h.far) / 100;
  }

  /** Where whatever it holds is, or was let go of. */
  private hangs(h: Held, now: number): { x: number; y: number; z: number } {
    const t = now - h.at, end = this.lets(h), p = carried(h.x, h.y, Math.min(t, end));
    return { ...p, z: t > end ? Math.max(0, p.z * (1 - ((t - end) / 300) ** 2)) : p.z };
  }

  private get iHang(): Held | null {
    return this.held?.person && this.held.which === 0 ? this.held : null;
  }

  tick(now: number): void {
    const { host } = this.kit.l, h = this.held;
    if (this.phase > 0 && this.phase < 3 && now - this.noteAt > 190) {
      this.noteAt = now;
      const f = five(TUNE[this.n++ % TUNE.length]!, 392);
      tone(f, f, 0.1, 0.05, "square");
    }
    if (h && h.far < 100 && now - h.at > this.lets(h) + 320) {
      this.end(now);
      playSfx("land");
      this.kit.l.hop(h.person ? h.which : -1, now);
      if (h.person && h.which === 0) host.toast("And it has let go of you. You were not even the worst it has dropped today.", 4200);
      else if (this.by === 0) host.toast(LOST[this.n % LOST.length]!, 3600);
      if (!h.person) this.box.push({ look: h.which, x: h.x + (CHUTE.x - h.x) * (h.far / 100), y: h.y + (CHUTE.y - h.y) * (h.far / 100) });
      if (now - this.spokeAt > 7000) {
        this.spokeAt = now;
        this.nitori(NITORI[this.n % NITORI.length]!, now);
      }
    }
    const mine = this.iHang;
    if (mine) {
      const p = this.hangs(mine, now);
      host.drift((p.x - host.me.x) * 14, (p.y - host.me.y) * 14);
    }
    this.rolled += (host.me.x - this.lastX) * 1.9;
    this.lastX = host.me.x;
    if (this.balls.has(0) && now - this.spokeAt > 5200) {
      this.spokeAt = now;
      host.say(INSIDE[this.n++ % INSIDE.length]!, 2600);
    }
    for (const [id, b] of this.balls) if (now - b.at > CAPSULE_MS + 4000) this.balls.delete(id);
  }

  deaf(): boolean {
    return this.iHang !== null;
  }

  footing(): boolean {
    return this.iHang !== null || this.balls.has(0);
  }

  slick(): boolean {
    return this.balls.has(0);
  }

  z(id: number, now: number): number {
    const h = this.held;
    return h?.person && h.which === id ? this.hangs(h, now).z : 0;
  }

  size(id: number): number {
    return this.balls.has(id) ? 0.72 : 1;
  }

  /** It hangs rather high. */
  look(): number {
    const { me } = this.kit.l.host;
    return this.by === 0 && this.phase > 0 ? 110 : Math.hypot(me.x - BUTTONS.x, me.y - BUTTONS.y) < BUTTONS_REACH ? 60 : 0;
  }

  quit(): boolean {
    return this.heads.delete(0);
  }

  private neighbour(): number | null {
    const { host } = this.kit.l;
    for (const id of this.balls.keys()) {
      const p = id === 0 ? null : this.kit.l.where(id);
      if (p && Math.hypot(p.x - host.me.x, p.y - host.me.y) < 1.7) return id;
    }
    return null;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host, send = (a: Claw, wait: number, to = 0) => () => {
      if (now - this.pressedAt < wait) return;
      this.pressedAt = now;
      host.send({ k: "claw", x: me.x, y: me.y, a, to });
    };
    if (this.iHang) return null;
    if (this.balls.has(0)) return { rank: 1, label: "Knock", run: send(Claw.Knock, 260) };
    const by = this.neighbour();
    if (by !== null) return { rank: 2, label: `Twist ${host.nameOf(by) ?? "them"} open`, run: send(Claw.Knock, 260, by) };
    if (Math.hypot(me.x - BUTTONS.x, me.y - BUTTONS.y) > BUTTONS_REACH - 0.1) return null;
    if (this.phase === 0) return { rank: 4, label: "Crane game", run: send(Claw.Go, 500) };
    return this.by === 0 && this.phase < 3 ? { rank: 1, label: this.phase === 1 ? "Stop. North" : "Stop. Down", run: send(Claw.Go, 160) } : null;
  }

  slip(now: number): string | null {
    const b = this.balls.get(0), { me } = this.kit.l.host;
    if (b) return `In a capsule · it rolls · ${Math.round((b.taps / TAPS) * 100)}% open`;
    if (this.iHang) return "Won, or nearly";
    if (this.by === 0 && this.phase === 1) return "East… X where it should turn";
    if (this.by === 0 && this.phase === 2) return "North… X where it should go down";
    if (this.phase > 0 && this.phase < 3 && this.inBox(me)) return "It is looking for something soft. Its shadow is on the floor";
    const n = this.heads.get(0)?.length ?? 0;
    return n && Math.floor(now / 3000) % 3 === 0 ? `On your head: ${n} · Shift+X puts ${n === 1 ? "it" : "them"} down` : null;
  }

  private inBox(p: { x: number; y: number }): boolean {
    return p.x > BOX.x0 - 0.4 && p.x < BOX.x1 + 0.4 && p.y > BOX.y0 - 0.3 && p.y < BOX.y1 + 0.4;
  }

  // ── Pictures ──

  private cloth(i: number): string {
    const { host } = this.kit.l;
    return host.skins[i % Math.max(1, host.skins.length)]?.sprite ?? "characters/player.png";
  }

  /** Sewn, and rather pleased. */
  private soft(look: number, x: number, y: number, z: number, rot: number): void {
    this.kit.l.standing(this.cloth(look), x, y, z, Dir.Down, 0.6, false, rot);
  }

  private get jaws(): Record<"open" | "shut", SpriteRef> {
    const make = (wide: number) => (box: (x: number, y: number, w: number, h: number, c: string) => void) => {
      box(17, 0, 16, 13, "#26343f");
      box(18, 1, 14, 11, "#c9d4dc");
      box(18, 1, 14, 4, "#f2f7fa");
      box(22, 5, 6, 4, "#d8432f");
      for (const s of [-1, 1]) for (let i = 0; i < 18; i++) {
        const x = 25 + s * (5 + Math.sin((i / 17) * 2.5) * wide);
        box(x - 2, 11 + i, 5, 2, "#26343f");
        box(x - 1, 11 + i, 3, 1, "#c9d4dc");
      }
    };
    return { open: this.kit.ref("jawsopen", 50, 31, make(17)), shut: this.kit.ref("jawsshut", 50, 31, make(10)) };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit, t = now - this.at, h = this.held;
    const desk = this.kit.ref("desk", 46, 38, (box) => {
      box(0, 6, 46, 32, "#1c2a33");
      box(1, 7, 44, 30, "#e8b93a");
      box(1, 22, 44, 15, "#c8952a");
      box(4, 0, 38, 20, "#1c2a33");
      box(6, 2, 34, 16, "#7a4a9a");
      box(10, 6, 10, 8, "#1c2a33");
      box(11, 6, 8, 6, "#e8453a");
      box(26, 6, 10, 8, "#1c2a33");
      box(27, 6, 8, 6, "#3a9ae8");
      box(18, 26, 10, 2, "#1c2a33");
      box(6, 30, 34, 3, "#fff3b0");
    });
    solids.push({ ref: desk, x: BUTTONS.x, y: BUTTONS.y + 0.45, z: 19, w: 46, h: 38, rot: 0 });
    const hole = this.kit.ref("hole", 54, 34, (box) => {
      box(0, 0, 54, 34, "#e8b93a");
      box(3, 3, 48, 28, "#10161a");
      for (let i = 0; i < 6; i++) box(4 + i * 9, 0, 5, 3, "#1c2a33");
    });
    solids.push({ ref: hole, x: CHUTE.x, y: CHUTE.y, z: 0, w: 54, h: 34, rot: 0, flat: true, bare: true });
    this.box.forEach((b, i) => this.soft(b.look, b.x, b.y, 0, Math.sin(i * 2.3) * 0.22));
    // Where the claw is
    let x = 9.5 + Math.sin(now * 0.0004) * 2, y = 7, z = HIGH, shut = false;
    if (this.phase === 1) [x, y] = [Math.min(BOX.x1, this.x + (EAST * t) / 1000), this.y];
    else if (this.phase === 2) [x, y] = [this.x, Math.min(BOX.y1, this.y + (NORTH * t) / 1000)];
    else if (this.phase === 3) [x, y, z] = [this.x, this.y, HIGH - (HIGH - 26) * Math.min(1, t / DOWN_MS) ** 1.4];
    else if (h) {
      const p = carried(h.x, h.y, now - h.at);
      [x, y, z] = [p.x, p.y, p.z + 26];
      shut = now - h.at < this.lets(h);
    }
    const jaw = this.jaws[shut ? "shut" : "open"], sway = this.phase === 0 ? 0 : Math.sin(now * 0.006) * 0.08;
    const shade = this.kit.ref("shade", 40, 18, (box) => {
      for (let i = 0; i < 18; i++) {
        const w = Math.sqrt(Math.max(0, 1 - ((i - 8.5) / 9) ** 2)) * 40;
        box(20 - w / 2, i, w, 1, "rgba(0,0,0,0.42)");
      }
    });
    if (this.phase) solids.push({ ref: shade, x, y, z: 0, w: 40 * (1.3 - z / 260), h: 18 * (1.3 - z / 260), rot: 0, flat: true, bare: true });
    const cable = this.kit.ref("cable", 3, 40, (box) => {
      box(0, 0, 3, 40, "#26343f");
      for (let i = 0; i < 40; i += 4) box(1, i, 1, 2, "#c9d4dc");
    });
    const top = 190;
    l.board(cable, x, y - 0.05, (z + 26 + top) / 2, 3, top - z - 26);
    l.board(jaw, x, y - 0.06, z + 12, 50, 31, sway);
    if (h && !h.person) {
      const p = this.hangs(h, now);
      this.soft(h.which, p.x, p.y, p.z, Math.sin(now * 0.008) * 0.2);
    }
    for (const [id, looks] of this.heads) {
      const p = l.where(id);
      if (p) looks.forEach((k, i) => this.soft(k, p.x + Math.sin(now * 0.003 + i) * 0.02 * i, p.y - 0.02 - i * 0.004, p.z + 27 + i * 14, Math.sin(now * 0.003 + i * 0.6) * 0.05 * (i + 1)));
    }
    for (const id of this.balls.keys()) {
      const p = l.where(id);
      if (!p) continue;
      const roll = id === 0 ? this.rolled : p.x * 1.9, ball = this.kit.ref("ball", 46, 46, (box) => {
        for (let yy = 0; yy < 46; yy++) for (let xx = 0; xx < 46; xx++) {
          const r = Math.hypot(xx - 22.5, yy - 22.5);
          if (r > 23) continue;
          box(xx, yy, 1, 1, r > 21.4 ? "#7a2417" : yy > 22 ? "rgba(232,98,46,0.72)" : yy > 20 ? "#fff3d8" : "rgba(255,255,255,0.3)");
        }
        box(10, 8, 7, 3, "#ffffff");
        box(8, 11, 3, 6, "#ffffff");
      });
      l.board(ball, p.x, p.y - 0.05, p.z + 20, 46, 46, roll + Math.sin(now * 0.004) * 0.05);
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new ClawView(kit)]);
