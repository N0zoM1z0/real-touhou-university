/** Dust, noses, and what comes of it (`shared/choo.ts`). */
import { AHEAD, Choo, FEATHER_REACH, LIBRARY, PINCH_MS, reachOf, TOME, TOME_REACH } from "../shared/choo";
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { Solid } from "./strays";
import { tone } from "./tones";

const AAH = ["a…", "aa…", "aaA…", "aAAA—"] as const;
const SHH = ["Shh.", "This is a LIBRARY.", "Not on the books. NOT on the books.", "Bless you. Outside.", "I shall be airing this room until spring."];
const HUGE = ["…That was volume four.", "I had only just had them in order.", "Bless you. Bless us all."];
const MAID = ["(You did not see me sneeze.)", "(I have already sneezed.)", "(Not a hair out of place.)"];

class ChooView implements Part {
  readonly room = LIBRARY;
  readonly kinds = ["choo"] as const;
  private readonly noses = new Map<number, { near: number; held: number }>();
  private readonly pinched = new Map<number, number>();
  private readonly tickled = new Map<number, number>();
  /** What is still in the air: dust, and at the largest, the library. */
  private bursts: Array<{ x: number; y: number; dir: Dir; size: number; at: number }> = [];
  private blown = -Infinity;
  /** We are going that way, and slower and slower. */
  private flung: { vx: number; vy: number; at: number } | null = null;
  private pressedAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.noses.clear();
    this.bursts = [];
    this.flung = null;
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l, list = ev.list ?? [];
    switch (ev.a) {
      case Choo.Blow:
        this.blown = now;
        tone(900, 300, 0.4, 0.05, "triangle");
        return host.toast(id === 0 ? "You blow the dust off. It goes up. It is four hundred years old, and it is all in your nose. X holds it in. Do NOT, in here." : `${host.nameOf(ev.id) ?? "Somebody"} has blown the dust off a very old book. There is a good deal of it.`, 5600);
      case Choo.Is:
        this.noses.clear();
        for (let i = 0; i + 2 < list.length; i += 3) this.noses.set(this.own(list[i]!), { near: list[i + 1]! / 100, held: list[i + 2]! / 100 });
        return;
      case Choo.Pinch:
        this.pinched.set(id, now);
        if (id === 0) tone(420 + this.n % 5 * 20, 360, 0.05, 0.08);
        this.n++;
        return;
      case Choo.Feather: {
        const to = this.own(ev.to ?? 0);
        this.tickled.set(to, now);
        if (to === 0) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has a feather.`, 2400);
        return;
      }
      case Choo.Bless:
        return this.bless(ev, id, now);
    }
  }

  private bless(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, at = l.where(id), size = ev.to ?? 0, dir = (ev.tx ?? 0) as Dir, a = AHEAD[dir];
    this.noses.delete(id);
    if (!at) return;
    this.bursts.push({ x: at.x, y: at.y, dir, size, at: now });
    playSfx(size > 60 ? "gong" : "shutter");
    tone(700 - size * 4, 90, 0.22 + size / 300, 0.35, "sawtooth");
    host.shake(3 + size * 0.14, 260 + size * 7);
    this.kit.says(this.kit.resident("patchouli"), size >= 75 ? HUGE[this.n % HUGE.length]! : SHH[this.n % SHH.length]!, now + 500, 3600);
    if (this.n++ % 2 === 0) this.kit.says(this.kit.resident("sakuya"), MAID[this.n % MAID.length]!, now + 900, 3000);
    const v = 7 + size * 0.17;
    if (id === 0) {
      // One goes the other way
      this.flung = { vx: -a.x * v, vy: -a.y * v, at: now };
      host.note("sneeze");
      host.say(size >= 100 ? "CHOOOOOO!!" : size > 45 ? "AH-CHOO!!" : "Achoo!", 1800);
      return host.toast(size >= 100 ? "You held it for as long as anybody ever has, and there it was. All of the books are somewhere else now. So is everybody." : size > 45 ? "It has been in there for some time. It has gone one way, and you the other." : "Only a small one. Everybody in front of you has it now.", 5600);
    }
    if (!(ev.list ?? []).includes(host.myId())) return;
    const dx = host.me.x - at.x, dy = host.me.y - at.y, d = Math.hypot(dx, dy) || 1, k = v * (1.1 - Math.min(0.7, d / reachOf(size)));
    this.flung = size >= 100 ? { vx: (dx / d) * k, vy: (dy / d) * k, at: now } : { vx: a.x * k, vy: a.y * k, at: now };
    host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has sneezed on you. It is catching.`, 3600);
  }

  tick(now: number): void {
    const { host } = this.kit.l, f = this.flung;
    this.bursts = this.bursts.filter((b) => now - b.at < 5200);
    if (!f) return;
    const k = Math.exp(-(now - f.at) / 330);
    host.drift(f.vx * k, f.vy * k);
    if (now - f.at > 950) {
      this.flung = null;
      host.drift(0, 0);
    }
  }

  deaf(): boolean {
    return this.flung !== null;
  }

  footing(): boolean {
    return this.flung !== null;
  }

  pace(): number {
    const n = this.noses.get(0);
    return n ? 0.85 - n.near * 0.35 : 1;
  }

  size(id: number): number {
    // It has to go somewhere
    const n = this.noses.get(id);
    return n ? 1 + n.held * 0.34 : 1;
  }

  private patient(): number | null {
    const { host } = this.kit.l;
    let best: number | null = null, d = FEATHER_REACH - 0.1;
    for (const id of this.noses.keys()) {
      const p = id === 0 ? null : this.kit.l.where(id), e = p ? Math.hypot(p.x - host.me.x, p.y - host.me.y) : 9;
      if (e < d) [best, d] = [id, e];
    }
    return best;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host, send = (a: Choo, to = 0) => () => {
      if (now - this.pressedAt < PINCH_MS + 10) return;
      this.pressedAt = now;
      host.send({ k: "choo", x: me.x, y: me.y, a, to });
    };
    if (this.noses.has(0)) return { rank: 1, label: "Hold it in", run: send(Choo.Pinch) };
    const who = this.patient();
    if (who !== null) return { rank: 2, label: `Tickle ${host.nameOf(who) ?? "them"}`, run: send(Choo.Feather, who) };
    return Math.hypot(me.x - TOME.x, me.y - TOME.y) < TOME_REACH - 0.1 ? { rank: 5, label: "Blow the dust off", run: send(Choo.Blow) } : null;
  }

  slip(): string | null {
    const n = this.noses.get(0);
    if (!n) return null;
    const bar = "▮".repeat(Math.round(n.near * 10)).padEnd(10, "·");
    return `${bar} ${n.held >= 1 ? "It cannot get any larger" : n.held > 0.5 ? "It is going to be a large one" : n.held > 0.15 ? "It is only getting larger in there" : "Hold it in, X"}`;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const tome = this.kit.ref("tome", 62, 40, (box) => {
      box(0, 8, 62, 32, "#2a1a14");
      box(2, 10, 58, 12, "#f0e4c4");
      box(2, 10, 28, 12, "#fff6dc");
      box(30, 9, 2, 14, "#a8956a");
      for (const x of [6, 36]) for (let i = 0; i < 3; i++) box(x, 12 + i * 3, 20 - i * 4, 1, "#7a6a4a");
      box(2, 22, 58, 5, "#6b2a4a");
      box(20, 27, 22, 13, "#5b3a22");
      box(16, 36, 30, 4, "#3f2717");
    });
    solids.push({ ref: tome, x: TOME.x, y: TOME.y + 0.35, z: 20, w: 62, h: 40, rot: 0 });
    const mote = this.kit.ref("mote", 6, 6, (box) => {
      box(1, 1, 4, 4, "rgba(232,220,190,0.8)");
      box(2, 0, 2, 6, "rgba(232,220,190,0.8)");
    });
    const t = now - this.blown;
    // Some of it is always there
    for (let i = 0; i < (t < 9000 ? 40 : 7); i++) {
      const k = Math.min(1, t / 900), a = hash(i, 3) * 6.28 + now * 0.0003, r = t < 9000 ? k * (0.6 + hash(i, 4) * 2.8) : 0.6 + hash(i, 4) * 0.5;
      l.board(mote, TOME.x + Math.cos(a) * r, TOME.y + 0.2 + Math.sin(a) * r * 0.5, 34 + hash(i, 5) * 40 + Math.sin(now * 0.002 + i) * 6, 6, 6, a, t < 9000 ? 0.85 * (1 - t / 9000) + 0.1 : 0.35);
    }
    for (const [id, n] of this.noses) {
      const p = l.where(id);
      if (!p) continue;
      const pinch = now - (this.pinched.get(id) ?? -Infinity) < 170, tick = now - (this.tickled.get(id) ?? -Infinity) < 500, k = 1 + n.held * 0.34;
      l.words(AAH[Math.min(3, Math.floor(n.near * 4))]!, p.x, p.y, p.z + 36 * k + n.near * 6);
      // It goes redder
      l.board(this.kit.ref("nose", 6, 5, (box) => {
        box(0, 0, 6, 5, "#a8231f");
        box(1, 1, 4, 3, "#f2604a");
      }), p.x, p.y - 0.03, p.z + 15 * k, 4 + n.held * 7 + n.near * 3, 3.4 + n.held * 6 + n.near * 2);
      if (pinch) l.board(this.kit.ref("fingers", 12, 9, (box) => {
        box(0, 0, 5, 9, "#8a5a3a");
        box(7, 0, 5, 9, "#8a5a3a");
        box(1, 1, 3, 7, "#f4c9a4");
        box(8, 1, 3, 7, "#f4c9a4");
      }), p.x, p.y - 0.04, p.z + 14 * k, 13, 10);
      if (tick) l.board(this.kit.ref("feather", 26, 9, (box) => {
        box(0, 4, 26, 1, "#8a8a9a");
        box(8, 1, 17, 7, "#e8ecf6");
        box(12, 0, 10, 9, "#ffffff");
        box(8, 4, 17, 1, "#a8b0c8");
      }), p.x + 0.5 + Math.sin(now * 0.03) * 0.09, p.y - 0.05, p.z + 15 * k, 26, 9, Math.sin(now * 0.03) * 0.3);
    }
    for (const b of this.bursts) this.burst(b, now, solids);
  }

  private burst(b: { x: number; y: number; dir: Dir; size: number; at: number }, now: number, solids: Solid[]): void {
    const { l } = this.kit, t = now - b.at, a = AHEAD[b.dir], r = reachOf(b.size), puff = this.kit.ref("puff", 14, 14, (box) => {
      for (let y = 0; y < 14; y++) {
        const w = Math.sqrt(Math.max(0, 1 - ((y - 6.5) / 7) ** 2)) * 14;
        box(7 - w / 2, y, w, 1, "rgba(238,246,240,0.85)");
      }
    });
    const u = Math.min(1, t / 700);
    if (t < 1300) for (let i = 0; i < 16 + b.size * 0.3; i++) {
      const far = (0.4 + hash(i, 8) * r) * (1 - (1 - u) ** 3), side = (hash(i, 9) - 0.5) * (0.5 + far * 0.7), turn = b.size >= 100 ? hash(i, 2) * 6.28 : null;
      const x = turn === null ? a.x * far + a.y * side : Math.cos(turn) * far, y = turn === null ? a.y * far + a.x * side : Math.sin(turn) * far, s = 8 + u * 20 * (0.5 + hash(i, 1));
      l.board(puff, b.x + x, b.y + y, 16 + hash(i, 6) * 14, s, s, 0, Math.max(0, 1 - t / 1300) * 0.8);
    }
    if (b.size < 60) return;
    // Out of the shelves, once round the room, and down
    for (let i = 0; i < 12 + (b.size - 60); i++) {
      const v = Math.min(1, t / 1500), gone = Math.max(0, (t - 4200) / 1000), tx = 1.5 + hash(i, 12) * 16, ty = 1.6 + hash(i, 13) * 10, sx = i % 2 ? 4 : 16, sy = i % 4 < 2 ? 4 : 10, w = 12 + (i % 3) * 3;
      const book = this.kit.ref(`book${i % 5}`, 16, 11, (box) => {
        box(0, 0, 16, 11, "#2a1a14");
        box(1, 1, 14, 9, ["#a8323a", "#3a6ea5", "#4c8a4a", "#c9992e", "#7a4a9a"][i % 5]!);
        box(2, 8, 12, 2, "#fff6dc");
      });
      solids.push({ ref: book, x: sx + (tx - sx) * v, y: sy + (ty - sy) * v, z: 6 + Math.sin(v * Math.PI) * (50 + hash(i, 14) * 70), w, h: 10, rot: v * (4 + hash(i, 15) * 9), flat: v >= 1, bare: true, alpha: Math.max(0, 1 - gone) });
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new ChooView(kit)]);
