/** The ceiling of the shrine (`shared/roof.ts`), whoever is under it, and whoever is on it. */
import { Dir } from "../shared/protocol";
import { AH_MS, CREAK_MS, MIDDLE, PILLAR, PILLAR_REACH, Roof, ROOF_SEC, STUCK_MS } from "../shared/roof";
import { HALL } from "../shared/shrine";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const SUIKA = "characters/suika.png";
/** Where it belongs, where it is held, and how far down it goes on one side, in pixels. */
const TOP = 190, HELD = 48, DROP = 24;
const W = 528;
/** All of it is in front of everybody. */
const FRONT = 0.2;
const BEAMS = [1.6, 3.4, 5.2, 7, 8.8] as const;
const GO = ["Do NOT touch the- oh, for heaven's sake.", "It was FINE like that!", "Not AGAIN."];
const UP = ["There. Nobody breathe on it.", "It is straight. If you hold your head like this.", "That is a manuscript under there. It is the thickest thing I own."];
const DOWN = ["…The sky is nice today.", "That is the third roof this term.", "Who is paying for this? No, let me guess."];
const DANCER = ["Is it over? I was DANCING.", "Your floor is very bendy!", "Oh! There are PEOPLE under it!"];
const BACK_MS = 700;

const enum Is {
  Fine,
  Low,
  Down,
  Up,
}

export class RoofView implements Part {
  readonly room = HALL;
  readonly kinds = ["roof"] as const;
  private is = Is.Fine;
  private at = 0;
  private readonly holders = new Set<number>();
  /** Whoever is on it: as told, and as seen. */
  private feet: { x: number; y: number } = { x: MIDDLE.x, y: MIDDLE.y };
  private seen: { x: number; y: number } = { x: MIDDLE.x, y: MIDDLE.y };
  private tilt = { x: 0, y: 0 };
  private lean = { x: 0, y: 0 };
  private left = ROOF_SEC;
  private ah: { id: number; at: number } | null = null;
  private heardAt = 0;
  private stepAt = 0;
  private pressedAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.is = Is.Fine;
    this.holders.clear();
    this.ah = null;
  }

  private turn(is: Is, now: number): void {
    this.is = is;
    this.at = now;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l;
    this.heardAt = now;
    switch (ev.a) {
      case Roof.Go:
        this.turn(Is.Low, now);
        this.holders.clear();
        this.ah = null;
        this.left = ROOF_SEC;
        this.feet = { x: ev.x, y: ev.y };
        this.seen = { ...this.feet };
        this.tilt = { x: 0, y: 0 };
        this.lean = { x: 0, y: 0 };
        playSfx("gong");
        host.shake(6, CREAK_MS);
        this.kit.says(this.kit.resident("reimu"), GO[this.n++ % GO.length]!, now);
        host.toast(id === 0 ? "It is straight now. Something above you has noticed. X: hold up the ceiling." : "The ceiling is coming down. X: hold it up, where you stand.", 5600);
        return;
      case Roof.Hold:
        this.holders.add(id);
        if (id === 0) this.kit.once("roof", "Somebody is dancing on it. Stay under them, and go where it comes down. Nobody shout.", 6200);
        return;
      case Roof.Let:
        this.holders.delete(id);
        return;
      case Roof.Pose:
        if (this.is !== Is.Low) this.turn(Is.Low, now - CREAK_MS);
        this.feet = { x: ev.x, y: ev.y };
        this.tilt = { x: ev.tx ?? 0, y: ev.ty ?? 0 };
        this.left = ev.to ?? 0;
        return;
      case Roof.Ah:
        this.ah = { id, at: now };
        this.say(id, "Ah… ah…", now, AH_MS);
        if (id === 0) host.toast("There is a lot of dust up there. Let go of it (X), QUICK.", AH_MS + 400);
        return;
      case Roof.Choo:
        this.ah = null;
        this.say(id, ev.to ? "CHOO!" : "Tchi.", now, 1700);
        l.hop(id, now);
        if (ev.to) {
          playSfx("boing");
          host.shake(5, 260);
        }
        return;
      case Roof.Loud:
        host.shake(5, 260);
        this.kit.once("roof-loud", "It does not like shouting.", 3000);
        return;
      case Roof.Over:
        return this.over(ev, now);
    }
  }

  private say(id: number, text: string, now: number, ms: number): void {
    const { host } = this.kit.l, who = id ? host.entities().get(id) : host.me;
    if (!who) return;
    who.chatText = text;
    who.chatUntil = now + ms;
  }

  private over(ev: ToyEvent, now: number): void {
    const { host } = this.kit.l, her = this.kit.resident("reimu"), held = this.holders.has(0), n = ev.tx ?? 0;
    this.holders.clear();
    this.ah = null;
    if (held) host.note("roof");
    if (ev.to === 1) {
      this.turn(Is.Up, now);
      playSfx("gong");
      this.kit.says(her, UP[this.n++ % UP.length]!, now, 4600);
      host.toast(`It is up, and it stays there: somebody has wedged it with a manuscript. That is one more patch on the roof, which makes ${n}.`, 6200);
      return;
    }
    this.turn(Is.Down, now);
    this.lean = { x: 0, y: 0 };
    playSfx("headbutt");
    host.shake(12, 500);
    this.kit.says(her, DOWN[this.n++ % DOWN.length]!, now, STUCK_MS);
    host.toast(`That was the roof. It is only thatch, and you are all looking out of it. Two more patches: ${n} by now, and one can see them from outside.`, 6400);
  }

  private send(a: Roof): void {
    const { host } = this.kit.l;
    host.send({ k: "roof", x: host.me.x, y: host.me.y, a });
  }

  tick(now: number, dt: number): void {
    if (this.is === Is.Fine) return;
    const k = 1 - Math.exp(-dt * 9), { host } = this.kit.l;
    this.lean.x += (this.tilt.x - this.lean.x) * k;
    this.lean.y += (this.tilt.y - this.lean.y) * k;
    this.seen.x += (this.feet.x - this.seen.x) * k;
    this.seen.y += (this.feet.y - this.seen.y) * k;
    if (this.is === Is.Down && now - this.at > STUCK_MS) {
      this.tilt = { x: 0, y: 0 };
      this.turn(Is.Up, now);
      playSfx("boing");
    } else if (this.is === Is.Up && now - this.at > BACK_MS) this.is = Is.Fine;
    else if (this.is === Is.Low && now - Math.max(this.heardAt, this.at + CREAK_MS) > 4000) this.reset();
    if (this.is !== Is.Low || now < this.stepAt || now - this.at < CREAK_MS) return;
    this.stepAt = now + 330;
    if (Math.hypot(host.me.x - this.seen.x, host.me.y - this.seen.y) < 5) playSfx("step");
  }

  holds(): boolean {
    return this.is === Is.Down;
  }

  hides(): boolean {
    return this.is === Is.Down;
  }

  pace(): number {
    return this.holders.has(0) ? 0.72 : 1;
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    const press = (a: Roof) => (at: number) => {
      if (at - this.pressedAt < 260) return;
      this.pressedAt = at;
      this.send(a);
    };
    if (this.is === Is.Low) {
      if (this.holders.has(0)) return { rank: 2, label: this.ah?.id === 0 ? "LET GO" : "Let go", run: press(Roof.Let) };
      return { rank: 2, label: "Hold it up", run: press(Roof.Hold) };
    }
    return this.is === Is.Fine && now - this.at > 1500 && Math.hypot(me.x - PILLAR.x, me.y - PILLAR.y) < PILLAR_REACH ? { rank: 5, label: "Straighten the pillar", run: press(Roof.Go) } : null;
  }

  quit(): boolean {
    if (!this.holders.has(0)) return false;
    this.send(Roof.Let);
    return true;
  }

  slip(now: number): string | null {
    if (this.is === Is.Down) return "You are looking out of the roof";
    if (this.is !== Is.Low) return null;
    if (now - this.at < CREAK_MS) return "The ceiling is coming down · X holds it up";
    const { x, y } = this.lean, bad = Math.hypot(x, y);
    const side = bad < 0.22 ? "It is nearly level" : `It is coming down in the ${Math.abs(y) > 0.4 * bad ? (y > 0 ? "north" : "south") : ""}${Math.abs(x) > 0.4 * bad ? (x > 0 ? "east" : "west") : ""}${bad > 0.65 ? "!" : ""}`;
    return `${side} · ${this.left} s · ${this.holders.size} holding${this.holders.has(0) ? "" : " · X: you, too"}`;
  }

  // ── Pictures ──

  /** How high it is over that line of the floor. */
  private high(y: number, now: number): number {
    const t = now - this.at;
    if (this.is === Is.Down) return HELD * Math.max(0, 1 - t / 160) - 4;
    const back = this.is === Is.Up ? Math.min(1, t / BACK_MS) ** 2 : 0;
    const come = this.is === Is.Low ? Math.max(0, 1 - t / (CREAK_MS * 0.8)) ** 2 : 0;
    return HELD - ((y - MIDDLE.y) / MIDDLE.h) * this.lean.y * DROP + (TOP - HELD) * Math.max(back, come);
  }

  private get beam(): SpriteRef {
    return this.kit.ref("beam", W, 13, (box) => {
      box(0, 0, W, 13, "#2f1a10");
      box(0, 1, W, 9, "#8a5630");
      box(0, 1, W, 2, "#b57c48");
      for (let x = 9; x < W; x += 47) box(x, 5, 19, 1, "#6d4122");
      for (let x = 30; x < W; x += 117) {
        box(x, 0, 9, 13, "#2f1a10");
        box(x + 1, 1, 7, 11, "#c62f35");
      }
    });
  }

  private get rafter(): SpriteRef {
    return this.kit.ref("rafter", 7, 236, (box) => {
      box(0, 0, 7, 236, "#2f1a10");
      box(1, 0, 5, 236, "#754526");
      box(1, 0, 1, 236, "#9a6438");
    });
  }

  private get thatch(): SpriteRef {
    const H = 300;
    return this.kit.ref("thatch", W, H, (box) => {
      box(0, 0, W, H, "#8d7038");
      const rnd = (n: number) => { const v = Math.sin(n * 91.7 + 3.1) * 43758.5; return v - Math.floor(v); };
      // Straw, each course over the one below it
      for (let row = 9; row >= 0; row--) {
        const y = row * 32 - 6;
        box(0, y + 30, W, 5, "#5d4522");
        for (let i = 0; i < W / 3; i++) {
          const r = rnd(i * 7 + row * 1013);
          box(i * 3, y + r * 5, 3, 29 + rnd(i + row * 311) * 7, r < 0.2 ? "#83672f" : r < 0.55 ? "#9b7c3e" : r < 0.85 ? "#a98a49" : "#c3a45c");
        }
      }
    });
  }

  private get hands(): SpriteRef {
    return this.kit.ref("hands", 20, 11, (box) => {
      for (const x of [1, 14]) {
        box(x, 0, 5, 11, "#3a2418");
        box(x + 1, 1, 3, 5, "#f6d3b4");
        box(x + 1, 6, 3, 5, "#f8f4ea");
      }
    });
  }

  private get dust(): SpriteRef {
    return this.kit.ref("dust", 3, 3, (box) => box(0, 0, 3, 3, "#e8d9b4"));
  }

  private get post(): SpriteRef {
    return this.kit.ref("post", 14, 92, (box) => {
      box(0, 0, 14, 92, "#3a0f10");
      box(1, 1, 12, 90, "#b82e2a");
      box(3, 1, 3, 90, "#e2605a");
      box(0, 4, 14, 5, "#e6bf5e");
      box(0, 78, 14, 5, "#e6bf5e");
    });
  }

  draw(now: number, solids: Solid[]): void {
    const { kit } = this, { l } = kit, straight = this.is === Is.Low || this.is === Is.Down;
    // It has been like that for years
    solids.push({ ref: this.post, x: PILLAR.x + 0.25, y: PILLAR.y + 0.2, z: 45, w: 14, h: 92, rot: straight ? 0 : 0.11, bare: true });
    if (this.is === Is.Fine) return;
    if (this.is === Is.Down) return this.ruin(now, solids);
    const up = (y: number) => this.high(y, now) + (y - FRONT) * 32, tilt = Math.atan2(this.lean.x * DROP, 256);
    // Only as much of it as leaves everybody to be seen
    for (let i = 0; i < 6; i++) {
      const dx = -6.6 + i * 2.64;
      solids.push({ ref: this.rafter, x: MIDDLE.x + dx, y: FRONT, z: (up(BEAMS[0]) + up(BEAMS[4])) / 2 - (dx * 32 * this.lean.x * DROP) / 256, w: 7, h: 236, rot: 0, bare: true, alpha: 0.5 });
    }
    for (const y of BEAMS) solids.push({ ref: this.beam, x: MIDDLE.x, y: FRONT - 0.001, z: up(y), w: W, h: 13, rot: tilt, bare: true, alpha: 0.86 });
    if (this.is !== Is.Low) return;
    const { x, y } = this.seen, over = this.high(y, now) - ((x - MIDDLE.x) * 32 * this.lean.x * DROP) / 256;
    // Feet on the other side of it
    const step = Math.abs(Math.sin(now * 0.0095)) * 5, dancer = slice(l, SUIKA, Math.floor(now / 330) % 2 ? Dir.Left : Dir.Right, 1);
    if (dancer) solids.push({ ref: dancer, x, y: FRONT - 0.002, z: over + (y - FRONT) * 32 + 20 + step, w: 32, h: 32, rot: Math.sin(now * 0.0095) * 0.16, bare: true, alpha: 0.62 });
    for (let i = 0; i < 9; i++) {
      const u = ((now * 0.0011 + i * 0.37) % 1 + 1) % 1;
      l.board(this.dust, x + Math.sin(i * 2.4) * 0.6, y + Math.cos(i * 1.7) * 0.3, over * (1 - u * u), 3, 3, 0, 1 - u * 0.6);
    }
    for (const id of this.holders) {
      const p = l.where(id);
      if (p) l.board(this.hands, p.x, p.y - 0.02, 36 + Math.sin(now * 0.02 + id) * 1.2, 20, 11);
    }
  }

  /** From above: thatch, and whoever was under it. */
  private ruin(now: number, solids: Solid[]): void {
    const { kit } = this, { l } = kit, t = now - this.at;
    solids.push({ ref: this.thatch, x: MIDDLE.x, y: FRONT, z: 150 + this.high(5, now), w: W, h: 300, rot: 0, bare: true });
    if (t < 150) return;
    const head = (sheet: string, x: number, y: number, id: number) => {
      const ref = kit.head(sheet), pop = Math.min(1, (t - 150) / 200);
      if (!ref) return;
      const z = (y - FRONT) * 32 + 16 + pop * 6;
      const row = FRONT - 0.01 - (12 - y) * 0.004;
      solids.push({ ref: this.hole, x, y: row, z: z - 6, w: 34, h: 14, rot: 0, bare: true });
      solids.push({ ref, x, y: row - 0.002, z: z + 4, w: 32, h: 20, rot: Math.sin(now * 0.005 + id) * 0.09, bare: true });
    };
    head(kit.sheet(0), l.host.me.x, l.host.me.y, 0);
    for (const e of l.host.entities().values()) head(kit.sheet(e.id), e.x, e.y, e.id);
    const { x, y } = this.seen, whole = slice(l, SUIKA, Dir.Down, 1), at = (y - FRONT) * 32;
    if (whole) solids.push({ ref: whole, x, y: FRONT - 0.08, z: at + 18 + Math.max(0, Math.sin(t * 0.008)) * 5, w: 32, h: 32, rot: 0, bare: true });
    if (t > 900 && t < 4200) l.words(DANCER[this.n % DANCER.length]!, x, FRONT, at + 44);
  }

  private get hole(): SpriteRef {
    return this.kit.ref("hole", 34, 14, (box) => {
      for (let y = 0; y < 14; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 6.5) / 7) ** 2)) * 17;
        box(17 - half, y, half * 2, 1, y < 4 ? "#d3b566" : "#2c1d10");
      }
    });
  }
}
