/** Sakuya's red knife (`shared/knife.ts`): where it is stuck, who is stuck because of it, and what they were thinking. */
import { AHEAD, EDGE, heading, Knife, KNIVES, KNIVES_REACH, PATIENCE_MS, POKE_REACH, pokes } from "../shared/knife";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Everybody can be read, while they are not moving. */
const THOUGHTS = [
  "(Left foot. Then right foot. Then…)", "(Did I lock the shrine? I do not have a shrine.)", "(Nine. It was nine. Why nine?)", "(If anybody asks, I was at the library.)",
  "(Do not think about cake.)", "(I should say hello. Now. No. Now.)", "(Somebody is looking at my hat.)", "(Three steps north, then lunch.)",
  "(It was my turn to feed the cat.)", "(What was I walking for?)", "(I am winning this walk.)", "(Tea. Tea. Tea. Tea.)",
];
const ABOUT: Readonly<Record<string, string>> = {
  reimu: "(Forty-one yen. Forty-one yen. Forty…)", marisa: "(It is only borrowed until I die.)", cirno: "(I am thinking! I am thinking!)", sakuya: "(…I know what this is. Very funny.)",
  remilia: "(I foresaw this. I foresaw this just now.)", aya: "(HEADLINE: REPORTER STANDS STILL)", koishi: "( )", youmu: "(Was that a ghost? I am half a ghost.)", yuyuko: "(Lunch. Second lunch. Lunch.)",
  patchouli: "(This is the most exercise I have had all week.)", rinnosuke: "(I could explain what this is. At length.)", satori: "(Do not read this.)", tewi: "(It was not me. What was it?)", mokou: "(I can wait.)",
};
const AFTER = ["…and that is why. Pardon?", "Did somebody poke me?", "I was facing the other way.", "Where did the path go?", "I have the feeling of having been read.", "Left foot. Right foot. There we go."];

interface Stuck {
  knife: number;
  x: number;
  y: number;
  dir: Dir;
  at: number;
  touched: number;
  steps: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

export class KnifeView implements Outing {
  readonly solids: Solid[] = [];
  private inHand = false;
  private readonly knives = new Map<number, { x: number; y: number; at: number }>();
  private readonly stuck = new Map<number, Stuck>();
  /** Not again at once, and not by the one we have just stuck there. */
  private waryUntil = 0;
  private clear = true;
  private askedAt = 0;
  private pressAt = 0;
  private was = { x: 0, y: 0 };
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  unit(): Going | null {
    return this.knives.size > 0 ? { name: "red-knife", text: `${this.knives.size} in the road, ${this.stuck.size} stopped in mid-stride` } : null;
  }

  ails(id: number): readonly string[] {
    const s = this.stuck.get(id);
    return s ? [`stopped by a red knife, one foot in the air, ${s.steps} step${s.steps === 1 ? "" : "s"} since`] : [];
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private key(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  talk(): void {
    this.take("Sakuya: “The red one. Mind the point. Stick it wherever people walk, and do not say that it was mine.”");
  }

  private take(text: string): void {
    this.inHand = true;
    playSfx("coin");
    this.l.host.toast(text, 5600);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = this.key(ev.id), to = this.key(ev.to ?? -1), near = this.far(ev.x, ev.y) < 14;
    switch (ev.a) {
      case Knife.Stick:
        this.knives.set(id, { x: ev.x, y: ev.y, at: now });
        if (id === 0) {
          this.inHand = this.clear = false;
          host.toast("There. Now step back, and look as if you were waiting for somebody.", 4200);
        }
        if (near) playSfx("land");
        break;
      case Knife.Caught:
        this.stuck.set(id, { knife: to, x: ev.x, y: ev.y, dir: (ev.tx ?? 0) as Dir, at: now, touched: now, steps: 0 });
        if (near) playSfx("timestop");
        if (id !== 0) break;
        // Something else got hold of us first
        if (!host.free() || host.carried()) return host.send({ k: "knife", x: host.me.x, y: host.me.y, a: Knife.Free });
        host.settle();
        host.elsewhere(ev.x, ev.y);
        host.toast("You have stopped. There is a red knife in the ground, and one of your feet is still in the air. Everybody can see what you were thinking.", 5200);
        break;
      case Knife.Step:
      case Knife.Turn: {
        const s = this.stuck.get(id);
        if (!s) break;
        const moved = s.x !== ev.x || s.y !== ev.y;
        Object.assign(s, { x: ev.x, y: ev.y, dir: (ev.tx ?? 0) as Dir, touched: now });
        if (ev.a === Knife.Step) s.steps++;
        if (near) playSfx(ev.a === Knife.Turn ? "boing" : "step");
        this.l.float(id, 170, moved ? 7 : 3);
        if (id === 0 && moved) host.elsewhere(ev.x, ev.y);
        if (to === 0) host.note("poked");
        break;
      }
      case Knife.Free: {
        const s = this.stuck.get(id);
        this.stuck.delete(id);
        if (id === 0) {
          this.waryUntil = now + 14_000;
          if (s && s.steps > 0) host.toast(`You go on as if nothing had been the matter. You are ${s.steps} step${s.steps === 1 ? "" : "s"} from where you were.`, 4200);
          break;
        }
        const e = host.entities().get(id);
        if (!s || !e?.isNpc || !near) break;
        e.chatText = pick(AFTER);
        e.chatUntil = now + 3000;
        break;
      }
      case Knife.Pull:
        this.knives.delete(to);
        if (near) playSfx("catch");
        if (id === 0 && to !== 0) this.take("Out it comes. It is in your hand now, which is where it wanted to be.");
        break;
    }
  }

  forget(): void {
    this.knives.clear();
    this.stuck.clear();
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, { me } = host;
    if (!outdoors) return;
    // Thinking is all they are doing
    for (const id of this.stuck.keys()) {
      const e = host.entities().get(id);
      if (e?.isNpc) e.chatUntil = 0;
    }
    const dx = me.x - this.was.x, dy = me.y - this.was.y;
    this.was = { x: me.x, y: me.y };
    const own = this.knives.get(0);
    if (own && this.far(own.x, own.y) > EDGE + 0.6) this.clear = true;
    if (this.stuck.has(0) || now < this.waryUntil || now - this.askedAt < 500 || !me.moving || dx * dx + dy * dy < 1e-6 || !host.free() || host.carried() || !host.onFoot()) return;
    for (const [id, k] of this.knives) {
      if (this.far(k.x, k.y) > EDGE || (id === 0 && !this.clear)) continue;
      this.askedAt = now;
      host.send({ k: "knife", x: me.x, y: me.y, a: Knife.Caught, to: id || host.myId(), tx: heading(dx, dy) });
      return;
    }
  }

  // ── Us ──

  private get stopped(): boolean {
    return this.stuck.has(0) && this.l.host.room() === "outside";
  }

  holds(): boolean {
    return this.stopped;
  }

  urgent(): boolean {
    return this.stopped || this.victim() !== null;
  }

  occupied(): boolean {
    return this.stopped;
  }

  /** Whoever has stopped within arm's reach, and which end of them we have got. */
  private victim(): { id: number; how: "step" | "turn"; name: string } | null {
    const { host } = this.l;
    if (this.stuck.has(0) || !host.free()) return null;
    let best: { id: number; how: "step" | "turn"; name: string } | null = null, d = POKE_REACH;
    for (const [id, s] of this.stuck) {
      const q = this.far(s.x, s.y);
      if (q >= d) continue;
      d = q;
      best = { id, how: pokes(s.dir, host.me.x - s.x, host.me.y - s.y), name: host.entities().get(id)?.name ?? "them" };
    }
    return best;
  }

  private knife(): number | null {
    for (const [id, k] of this.knives) if (this.far(k.x, k.y) < 1.3 && (id !== 0 || this.clear)) return id;
    return null;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.stopped) return "Think louder";
    if (!host.free() || host.carried()) return null;
    const v = this.victim();
    if (v) return v.how === "turn" ? `Turn ${v.name}` : `One step, ${v.name}`;
    if (this.knife() !== null) return "Pull it out";
    if (this.inHand) return "Stick the knife here";
    return this.far(KNIVES.x, KNIVES.y) < KNIVES_REACH ? "Borrow the red one" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressAt < 270) return true;
    this.pressAt = now;
    if (this.stopped) {
      host.say(pick(THOUGHTS), 2600);
      return true;
    }
    const v = this.victim(), k = this.knife();
    const ask = (a: Knife, to?: number) => host.send({ k: "knife", x: host.me.x, y: host.me.y, a, to });
    if (v) ask(Knife.Step, v.id);
    else if (k !== null) ask(Knife.Pull, k || host.myId());
    else if (this.inHand) ask(Knife.Stick);
    else this.take("One red knife. Stick it in the ground wherever people walk.");
    return true;
  }

  drop(): boolean {
    const { host } = this.l;
    if (this.stopped) {
      host.send({ k: "knife", x: host.me.x, y: host.me.y, a: Knife.Free });
      return true;
    }
    if (!this.inHand) return false;
    this.inHand = false;
    host.toast("You put the knife back where it came from. It is there already.", 2600);
    return true;
  }

  slip(now: number): string | null {
    const s = this.stuck.get(0);
    if (this.stopped && s) return `Stopped · ${Math.max(1, Math.ceil((PATIENCE_MS - (now - s.touched)) / 1000))} s, or until somebody pokes you`;
    if (this.inHand && this.l.host.free()) return "A red knife · put it where people walk";
    return null;
  }

  turns(id: number): Dir | null {
    return this.stuck.get(id)?.dir ?? null;
  }

  tall(id: number): number {
    return this.stuck.has(id) ? 4 : 0;
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let ref = this.pics.get(name);
    if (!ref) this.pics.set(name, (ref = this.l.art(w, h, draw)));
    return ref;
  }

  private blade(): SpriteRef {
    return this.pic("blade", 9, 24, (box) => {
      box(2, 0, 5, 11, "#3a0a14");
      box(3, 1, 3, 9, "#c8243c");
      box(3, 2, 1, 7, "#ff7a86");
      box(0, 10, 9, 3, "#3a2a10");
      box(1, 11, 7, 1, "#e8c050");
      box(2, 13, 5, 9, "#2a2c3a");
      box(3, 13, 3, 9, "#d8dcea");
      box(3, 13, 1, 9, "#ffffff");
      box(3, 22, 3, 2, "#2a2c3a");
    });
  }

  private rack(): SpriteRef {
    return this.pic("rack", 44, 46, (box) => {
      box(6, 30, 4, 16, "#2a1a14");
      box(34, 30, 4, 16, "#2a1a14");
      box(7, 30, 2, 15, "#7a4a30");
      box(35, 30, 2, 15, "#7a4a30");
      box(1, 3, 42, 29, "#2a1a14");
      box(2, 4, 40, 27, "#8c1c30");
      box(4, 6, 36, 23, "#f2e6cf");
      // Somebody has been standing in front of it. Everything is round them
      box(19, 10, 6, 6, "#d8c6a6");
      box(17, 16, 10, 11, "#d8c6a6");
      for (const [x, y] of [[13, 9], [29, 9], [12, 17], [30, 17], [14, 24], [28, 24], [21, 7]] as const) {
        box(x, y, 3, 4, "#2a2c3a");
        box(x, y, 2, 3, "#c4cadc");
        box(x, y - 2, 2, 2, "#4a5a8c");
      }
    });
  }

  private ring(): SpriteRef {
    return this.pic("ring", 34, 34, (box) => {
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        if (i % 5 < 3) box(Math.round(16 + Math.cos(a) * 15), Math.round(16 + Math.sin(a) * 15), 2, 2, "#ff4a5e");
      }
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (this.far(KNIVES.x, KNIVES.y) < 26) {
      this.solids.push({ ref: this.rack(), x: KNIVES.x, y: KNIVES.y + 0.9, z: 23, w: 44, h: 46, rot: 0 });
      this.solids.push({ ref: this.blade(), x: KNIVES.x + 0.02, y: KNIVES.y + 0.86, z: 27, w: 6, h: 16, rot: 0.12 + Math.max(0, Math.sin(now * 0.002) - 0.96) * 6, bare: true });
    }
    for (const k of this.knives.values()) {
      if (this.far(k.x, k.y) > 26) continue;
      const u = (now - k.at) / 420, wob = u < 1 ? Math.sin(u * 26) * (1 - u) * 0.4 : 0;
      this.solids.push({ ref: this.blade(), x: k.x, y: k.y, z: 11, w: 9, h: 24, rot: 0.14 + wob });
    }
    if (this.inHand) this.l.board(this.blade(), host.me.x + 0.36, host.me.y - 0.05, 17, 6, 16, 2.6);
    for (const [id, s] of this.stuck) {
      const p = this.l.where(id), e = host.entities().get(id);
      if (!p || (id !== 0 && this.far(p.x, p.y) > 18)) continue;
      this.solids.push({ ref: this.ring(), x: s.x, y: s.y, z: 1, w: 34, h: 34, rot: now * 0.0012, flat: true, bare: true, alpha: 0.85 });
      if (now - s.at < 700) continue;
      const char = e?.isNpc ? (host.skins[e.skinIdx]?.id ?? "") : "";
      const [dx, dy] = AHEAD[s.dir];
      // What they were on their way to
      this.l.board(this.arrow(s.dir), s.x + dx * 0.95, s.y + dy * 0.95, 8 + Math.sin(now * 0.006) * 2, 12, 12, 0, 0.8);
      this.l.words(ABOUT[char] ?? THOUGHTS[(Math.abs(id) * 7 + s.steps) % THOUGHTS.length]!, p.x, p.y, 50);
    }
  }

  private arrow(dir: Dir): SpriteRef {
    return this.pic(`arrow${dir}`, 9, 9, (box) => {
      for (let i = 0; i < 5; i++) {
        if (dir === Dir.Up) box(4 - i, 2 + i, 1 + i * 2, 1, "#ff4a5e");
        else if (dir === Dir.Down) box(4 - i, 6 - i, 1 + i * 2, 1, "#ff4a5e");
        else if (dir === Dir.Left) box(2 + i, 4 - i, 1, 1 + i * 2, "#ff4a5e");
        else box(6 - i, 4 - i, 1, 1 + i * 2, "#ff4a5e");
      }
    });
  }
}
