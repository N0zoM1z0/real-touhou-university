/** Words in lead, as large as suitcases, and what comes of them (`shared/lead.ts`). */
import { hash } from "../shared/field";
import { FORME, Lead, LEVER, NAMES, PICK, PRESSROOM, TRUE_MS, Verb, WORDS } from "../shared/lead";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice, stride } from "./crowd";
import { text3x5, textWidth } from "./interiorart/pixel";
import { type Act, type HouseLender, HouseView, type Kit, Nudge, type Part } from "./parts";
import { pic } from "./pic";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const YOU = 0, EVERYBODY = 1, AYA = 2, CIRNO = 3, FROG = 4, CEILING = 5, LUNCH = 6;
/** What each of them gets for its trouble. */
const SAID: Record<Verb, readonly string[]> = {
  [Verb.Eats]: ["Needed salt.", "I regret everything.", "It is still moving."],
  [Verb.Becomes]: ["Do I get to keep it?", "It is roomier than it looks.", "Nobody will notice."],
  [Verb.Marries]: ["I do. I think. Do I?", "It is all very sudden.", "Who chose the flowers?"],
  [Verb.Flattens]: ["I can see under the desks.", "Post me home.", "It is quite restful."],
  [Verb.Throws]: ["AAAAAH", "I was READING that!", "Best front page yet!"],
};
const QUOTES = ["It was like that before I printed it.", "Accuracy! Speed! In that order, some days.", "The Bunbunmaru only reports what will have happened.", "Hold that pose. All of you. For ever, if possible."];
const PIE = ["That is not a sentence. That is ink.", "I have printed worse. I have printed MUCH worse.", "Somebody, does something, to somebody. It is not hard. I do it hourly."];

/** Whoever or whatever takes part. `id` below 0: it was not here before it was printed. */
interface Body {
  id: number;
  noun: number;
  x: number;
  y: number;
}

interface News {
  verb: Verb;
  who: Body[];
  whom: Body[];
  at: number;
  text: string;
}

const block = (i: number): SpriteRef => {
  const text = WORDS[i]!, w = Math.max(30, textWidth(text, 2) + 10);
  return pic(`lead${i}`, w, 24, (box, g) => {
    box(0, 0, w, 24, "#1d1f26");
    box(1, 1, w - 2, 16, i < NAMES ? "#aab3bf" : "#c3a489");
    box(1, 1, w - 2, 1, "#eef2f6");
    box(1, 17, w - 2, 6, i < NAMES ? "#5d6673" : "#765a45");
    box(1, 20, w - 2, 1, "#3b414c");
    text3x5(g, text, 6, 5, "#f4f7fa", 2);
    text3x5(g, text, 5, 4, "#20232b", 2);
  });
};
const tray = (): SpriteRef => pic("forme", 62, 34, (box, g) => {
  box(0, 0, 62, 34, "#2a1c16");
  box(2, 2, 58, 30, "#6f4a33");
  box(5, 5, 52, 24, "#2f211b");
  box(5, 5, 52, 2, "#1c1310");
  text3x5(g, "?", 28, 12, "#80604a", 2);
});
const crank = (down: boolean): SpriteRef => pic(`crank${down}`, 22, 34, (box) => {
  box(4, 24, 14, 10, "#1d1f26");
  box(5, 25, 12, 8, "#4c5462");
  if (down) box(10, 20, 3, 6, "#8b95a3");
  else box(10, 6, 3, 20, "#8b95a3");
  box(7, down ? 14 : 0, 9, 8, "#1d1f26");
  box(8, down ? 15 : 1, 7, 6, "#d8432f");
  box(9, down ? 16 : 2, 3, 2, "#ff9c84");
});
const frog = (): SpriteRef => pic("lead-frog", 26, 20, (box) => {
  box(2, 5, 22, 13, "#23401c");
  box(3, 0, 7, 7, "#23401c");
  box(16, 0, 7, 7, "#23401c");
  box(3, 6, 20, 11, "#6fae3e");
  box(4, 1, 5, 6, "#8fd052");
  box(17, 1, 5, 6, "#8fd052");
  box(6, 2, 2, 3, "#16210f");
  box(19, 2, 2, 3, "#16210f");
  box(7, 11, 12, 1, "#23401c");
  box(8, 13, 10, 3, "#d5efa8");
  box(0, 16, 6, 4, "#4c8a2b");
  box(20, 16, 6, 4, "#4c8a2b");
});
const slab = (): SpriteRef => pic("lead-slab", 200, 26, (box) => {
  box(0, 0, 200, 26, "#2b2622");
  box(1, 1, 198, 15, "#e7dcc6");
  box(1, 16, 198, 9, "#a8967a");
  for (let i = 0; i < 5; i++) box(2 + i * 40, 2, 37, 13, i & 1 ? "#f1e8d5" : "#e0d3ba");
  box(92, 4, 16, 9, "#fff6b8");
});
const lunch = (): SpriteRef => pic("lead-lunch", 30, 20, (box) => {
  box(0, 2, 30, 18, "#1c0f10");
  box(1, 3, 28, 13, "#a8231f");
  box(3, 5, 13, 9, "#fbfbf6");
  box(8, 8, 3, 3, "#d8432f");
  box(18, 5, 9, 4, "#f2c244");
  box(18, 10, 4, 4, "#69a83c");
  box(23, 10, 4, 4, "#c7703b");
  box(1, 16, 28, 3, "#6b1512");
});
const THINGS: Readonly<Record<number, () => SpriteRef>> = { [FROG]: frog, [CEILING]: slab, [LUNCH]: lunch };
const veil = (): SpriteRef => pic("lead-veil", 26, 15, (box) => {
  box(3, 0, 20, 5, "rgba(255,255,255,0.95)");
  for (let i = 0; i < 6; i++) box(4 + i * 3, i & 1 ? 0 : 1, 3, 3, i & 1 ? "#ffb7cf" : "#fff3b0");
  box(0, 4, 5, 11, "rgba(255,255,255,0.75)");
  box(21, 4, 5, 11, "rgba(255,255,255,0.75)");
});
const extra = (text: string): SpriteRef => {
  const lines: string[] = [""];
  for (const w of text.split(" ")) (textWidth(`${lines.at(-1)} ${w}`, 2) > 118 ? lines.push(w) : (lines[lines.length - 1] = `${lines.at(-1)} ${w}`.trim()));
  const h = 30 + lines.length * 14;
  return pic(`extra:${text}`, 132, h, (box, g) => {
    box(0, 0, 132, h, "#3a3126");
    box(1, 1, 130, h - 2, "#f3ead2");
    text3x5(g, "BUNBUNMARU EXTRA", 34, 5, "#8a2f28");
    box(6, 13, 120, 1, "#3a3126");
    lines.forEach((l, i) => text3x5(g, l, (132 - textWidth(l, 2)) / 2, 19 + i * 14, "#241d18", 2));
    for (let i = 0; i < 2; i++) box(8, h - 9 + i * 3, 116 - i * 30, 1, "#a99c83");
  });
};

class LeadView implements Part {
  readonly room = PRESSROOM;
  readonly kinds = ["lead"] as const;
  /** Where each word is: on the floor, in the forme, or on somebody's head. */
  private readonly at = WORDS.map(() => ({ x: 0, y: 0, by: -1, slot: -1, since: -Infinity }));
  private known = false;
  private pulledAt = -Infinity;
  private news: News | null = null;
  private readonly nudge = new Nudge();
  private askedAt = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.news = null;
    this.nudge.stop();
  }

  private get mine(): number {
    return this.at.findIndex((w) => w.by === 0);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, w = this.at[ev.to ?? -1];
    switch (ev.a) {
      case Lead.Lift:
        if (!w) return;
        Object.assign(w, { by: id, slot: -1, since: now });
        this.known = true;
        if (id !== 0) return;
        playSfx("land");
        return this.kit.once("lead", "Heavier than it reads. There are three trays in front of the door: somebody, does something, to somebody. The red lever makes it true.", 7000);
      case Lead.Down: {
        if (!w) return;
        const was = w.by;
        Object.assign(w, { x: ev.x, y: ev.y, by: -1, slot: ev.tx ?? -1, since: now });
        this.known = true;
        if (was >= 0) playSfx((ev.tx ?? -1) >= 0 ? "stamp" : "land");
        return;
      }
      case Lead.Pull:
        this.pulledAt = now;
        playSfx("transit");
        for (let i = 0; i < 8; i++) tone(90, 60, 0.09, 0.2, "square", i * 0.2);
        return host.shake(2, 1600);
      case Lead.True:
        if (ev.list?.length === 3) this.print(ev.list, id, now);
        return;
      case Lead.Pie:
        playSfx("splash");
        this.kit.says(this.kit.resident("aya"), PIE[Math.floor(hash(now, 1) * PIE.length)]!, now, 4200);
        if (id === 0) this.kit.once("pie", "The sheets come out black, with a word here and there. It has to say who, then does what, then to whom.", 6000);
    }
  }

  // ── It is true ──

  /** Those are all of them, wherever they happen to be; or it, on the carpet. */
  private cast(noun: number, you: number, side: number): Body[] {
    const { l } = this.kit, body = (id: number): Body | null => {
      const p = l.where(id);
      return p ? { id, noun, x: p.x, y: p.y } : null;
    };
    if (noun === YOU) return [body(you)].filter((b) => b !== null);
    if (noun === EVERYBODY) return [0, ...[...l.host.entities().values()].map((e) => e.id)].map(body).filter((b) => b !== null);
    if (noun === AYA) {
      const her = this.kit.resident("aya");
      return her ? [{ id: her.id, noun, x: her.x, y: her.y }] : [{ id: -1 - noun, noun, x: 9 + side * 2.4, y: 5 }];
    }
    // On the carpet, and not on top of anybody
    const clear = [[2.4, 5], [3.4, 6], [1.4, 6], [4.6, 5], [0.6, 5]].map(([dx, y]) => ({ x: 9 + side * dx!, y: y! }));
    const taken = [0, ...[...l.host.entities().values()].map((e) => e.id)].map((id) => l.where(id));
    const at = clear.find((p) => !taken.some((q) => q && Math.hypot(p.x - q.x, p.y - q.y) < 1.1)) ?? clear[0]!;
    return [{ id: -1 - noun - (side > 0 ? 10 : 0), noun, ...at }];
  }

  private print([a, v, b]: number[], you: number, now: number): void {
    const { host } = this.kit.l, who = this.cast(a!, you, -1), whom = this.cast(b!, you, 1);
    const name = you === 0 ? host.myName() : host.nameOf(you), text = [a, v, b].map((i) => (i === YOU && name ? name.toUpperCase().slice(0, 14) : WORDS[i!]!)).join(" ");
    this.news = { verb: v!, who, whom, at: now, text };
    playSfx("schoolbell");
    this.kit.says(this.kit.resident("aya"), QUOTES[Math.floor(hash(a! * 9 + v!, b!) * QUOTES.length)]!, now + 500, 4600);
    host.toast(`EXTRA: ${text}. It is in the paper, so it is true.`, 5200);
    if (you === 0) host.note("printed");
    if (whom.some((q) => q.id === 0)) window.setTimeout(() => this.news?.at === now && host.say(SAID[v as Verb][Math.floor(hash(now, 3) * 3)]!, 2600), 1500);
    if (v === Verb.Throws) {
      whom.forEach((q) => {
        if (q.id < 0) return;
        const x = q.x < 9 ? 1 : -1;
        this.kit.l.spin(q.id, now + 1500);
        this.kit.l.hop(q.id, now);
        if (q.id === 0) this.nudge.give(x * 11, (6 - q.y) * 1.6, now, 1300);
      });
      host.shake(4, 300);
      playSfx("boing");
    } else if (v === Verb.Flattens) {
      window.setTimeout(() => {
        playSfx("land");
        host.shake(9, 420);
      }, 620);
    } else if (v === Verb.Marries) for (const [i, n] of [0, 0, 0, 7, 7, 4].entries()) tone(392 * 2 ** (n / 12), 392 * 2 ** (n / 12), 0.42, 0.13, "triangle", 0.5 + i * 0.32);
    else playSfx(v === Verb.Eats ? "boing" : "gap");
  }

  private get live(): News | null {
    return this.news && performance.now() - this.news.at < TRUE_MS ? this.news : null;
  }

  tick(now: number): void {
    this.nudge.tick(this.kit.l.host, now);
    if (this.news && now - this.news.at > TRUE_MS) {
      if (this.news.verb === Verb.Eats) playSfx("boing");
      this.news = null;
    }
    // Once it is in the paper it goes on happening
    const n = this.live;
    if (n?.verb === Verb.Throws && n.whom.some((q) => q.id === 0) && !this.nudge.on && now - n.at > 4200 && now - n.at < 4300) {
      this.nudge.give((9 - this.kit.l.host.me.x) * 2.2, 7, now, 1000);
      this.kit.l.spin(0, now + 1000);
    }
  }

  private is(id: number, side: "who" | "whom"): boolean {
    return this.live?.[side].some((b) => b.id === id) ?? false;
  }

  footing(): boolean {
    return this.nudge.on;
  }

  /** Eaten, flat, or something else. */
  hides(id: number): boolean {
    const n = this.live;
    if (!n) return false;
    const late = performance.now() - n.at > 600;
    if (n.verb === Verb.Eats) return late && this.is(id, "whom") && !this.is(id, "who");
    if (n.verb === Verb.Flattens) return late && this.is(id, "whom");
    return n.verb === Verb.Becomes && late && this.is(id, "who");
  }

  size(id: number, now: number): number {
    const n = this.live;
    if (n?.verb !== Verb.Eats || !this.is(id, "who")) return 1;
    return 1 + Math.min(0.55, n.whom.length * 0.2 + 0.25) * Math.min(1, (now - n.at) / 700);
  }

  pace(): number {
    const n = this.live;
    if (n?.verb === Verb.Flattens && this.is(0, "whom")) return 0.45;
    return this.mine >= 0 ? 0.62 : 1;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host, send = (a: Lead, to?: number) => () => {
      if (now - this.askedAt < 240) return;
      this.askedAt = now;
      host.send({ k: "lead", x: me.x, y: me.y, a, ...(to === undefined ? {} : { to }) });
    };
    if (now - this.pulledAt < 1700 || this.live) return null;
    if (this.mine >= 0) return { rank: 2, label: FORME.some((p, i) => !this.at.some((w) => w.slot === i) && Math.hypot(p.x - me.x, p.y - me.y) < PICK) ? "Into the tray" : "Put it down", run: send(Lead.Down) };
    if (Math.hypot(LEVER.x - me.x, LEVER.y - me.y) < PICK) return FORME.every((_, i) => this.at.some((w) => w.slot === i)) ? { rank: 3, label: "Print it", run: send(Lead.Pull) } : null;
    let best = -1, d = PICK;
    this.at.forEach((w, i) => {
      const e = Math.hypot(w.x - me.x, w.y - me.y);
      if (this.known && w.by < 0 && e < d) [best, d] = [i, e];
    });
    return best < 0 ? null : { rank: 4, label: `Lift ${WORDS[best]}`, run: send(Lead.Lift, best) };
  }

  slip(): string | null {
    const row: string[] = FORME.map((_, n) => WORDS[this.at.findIndex((w) => w.slot === n)] ?? "…");
    return row.some((w) => w !== "…") || this.mine >= 0 ? row.join(" · ") : null;
  }

  // ── Pictures ──

  /** One of them, or it. */
  private figure(b: Body, now: number, solids: Solid[], o: { x?: number; y?: number; z?: number; k?: number; rot?: number; flat?: boolean } = {}): void {
    const { l } = this.kit, x = o.x ?? b.x, y = o.y ?? b.y, z = o.z ?? 0, k = o.k ?? 1, thing = THINGS[b.noun];
    if (thing) {
      const ref = thing(), s = b.noun === CEILING ? 1 : 1.5;
      return void solids.push({ ref, x, y, z: o.flat ? 0 : z + (ref.h * s * k) / 2, w: ref.w * s * k, h: ref.h * s * k * (o.flat ? 0.5 : 1), rot: o.rot ?? 0, ...(o.flat ? { flat: true, bare: true } : {}) });
    }
    const sheet = b.noun === CIRNO ? "characters/cirno.png" : b.noun === AYA ? "characters/aya.png" : this.kit.sheet(b.id);
    const ref = slice(l, sheet, Dir.Down, o.flat ? 1 : stride(now, b.id < 0));
    if (ref) solids.push({ ref, x, y, z: o.flat ? 0 : z + 16 * k, w: 32 * k * (o.flat ? 1.5 : 1), h: 32 * k * (o.flat ? 0.75 : 1), rot: o.rot ?? 0, ...(o.flat ? { flat: true, bare: true } : {}) });
  }

  private paint(n: News, now: number, solids: Solid[]): void {
    const { l } = this.kit, t = now - n.at, u = Math.min(1, t / 700), fresh = (b: Body): Body => {
      const p = b.id >= 0 ? l.where(b.id) : null;
      return p ? { ...b, x: p.x, y: p.y } : { ...b, x: b.x + (b.noun === CIRNO || b.noun === FROG ? Math.sin(t / 900) * 0.8 : 0) };
    };
    const who = n.who.map(fresh), whom = n.whom.map(fresh), first = who[0], other = whom[0];
    if (!first || !other) return;
    switch (n.verb) {
      case Verb.Eats:
        for (const b of who) if (b.id < 0) this.figure(b, now, solids, { k: 1 + 0.6 * u });
        for (const [i, b] of whom.entries()) {
          if (u < 1) this.figure(b, now, solids, { x: b.x + (first.x - b.x) * u, y: b.y + (first.y - b.y) * u, z: Math.sin(u * Math.PI) * 34 + 10, k: 1 - u * 0.75, rot: u * 7 });
          // One can hear them in there
          else if (Math.floor(t / 1600 + i) % 3 === 0) l.words(["Hello?", "It is dark in here.", "Is that MY lunch?"][(i + Math.floor(t / 4800)) % 3]!, first.x, first.y, 22 + i * 7);
        }
        return;
      case Verb.Becomes:
        for (const b of who) {
          if (u < 1) this.figure(b, now, solids, { rot: u * 12, k: 1 - u * 0.4 });
          else whom.slice(0, 1).forEach((o) => this.figure({ ...o, x: b.x, y: b.y }, now, solids, { z: Math.abs(Math.sin(t / 210 + b.x)) * (o.noun === FROG ? 13 : 2), k: b.noun === CEILING ? 2.4 : 1 }));
        }
        return;
      case Verb.Marries: {
        for (const b of [...who, ...whom]) {
          if (b.id < 0) this.figure(b, now, solids);
          const top = b.id >= 0 ? (l.where(b.id)?.z ?? 0) + 30 : (THINGS[b.noun]?.().h ?? 20) * (b.noun === CEILING ? 1 : 1.5) + 4;
          l.board(veil(), b.x, b.y - 0.03, top, 26, 15);
        }
        const petal = this.kit.ref("petal", 5, 4, (box) => {
          box(0, 1, 5, 2, "#ffb7cf");
          box(1, 0, 3, 4, "#ffdbe7");
        });
        for (let i = 0; i < 26; i++) {
          const f = (t / 2600 + hash(i, 4)) % 1;
          l.board(petal, 2 + hash(i, 1) * 14 + Math.sin(f * 6 + i) * 0.3, 2 + hash(i, 2) * 7, (1 - f) * 110, 5, 4, f * 9);
        }
        return;
      }
      case Verb.Flattens:
        for (const b of whom) {
          if (t > 600) this.figure(b, now, solids, { flat: true, rot: hash(b.id + 50, 2) - 0.5 });
          else if (b.id < 0) this.figure(b, now, solids);
        }
        for (const [i, b] of who.entries()) {
          if (b.id >= 0) continue;
          const o = whom[i % whom.length]!, down = Math.min(1, t / 620), up = Math.max(0, (t - 1500) / 700);
          this.figure(b, now, solids, { x: o.x, y: o.y - 0.1, z: 130 * (1 - down ** 2) + (up > 0 ? Math.min(2, up) * 90 : 0), k: 1.4 });
        }
        return;
      case Verb.Throws:
        for (const b of who) if (b.id < 0) this.figure(b, now, solids, { rot: t < 500 ? Math.sin((t / 500) * Math.PI) * 0.5 : 0 });
        for (const b of whom) {
          if (b.id >= 0) continue;
          const f = (t / 1500) % 2, out = f < 1 ? f : 2 - f;
          this.figure(b, now, solids, { x: first.x + (15 - first.x) * out, z: Math.sin((f % 1) * Math.PI) * 60, rot: t / 180 });
        }
    }
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    for (const p of FORME) solids.push({ ref: tray(), x: p.x, y: p.y, z: 0, w: 62, h: 34, rot: 0, flat: true, bare: true });
    const down = now - this.pulledAt < 1700;
    solids.push({ ref: crank(down), x: LEVER.x + 0.5, y: LEVER.y + 0.3, z: 17, w: 22, h: 34, rot: 0 });
    if (this.known) this.at.forEach((w, i) => {
      const ref = block(i), fall = Math.max(0, 1 - (now - w.since) / 180);
      if (w.by < 0) return void solids.push({ ref, x: w.x, y: w.y, z: 12 + fall * 22, w: ref.w, h: ref.h, rot: 0 });
      const p = l.where(w.by);
      if (p) l.board(ref, p.x, p.y - 0.02, p.z + 40, ref.w, ref.h, Math.sin(now * 0.009) * 0.06);
    });
    if (this.news) this.paint(this.news, now, solids);
    // And there it is, still wet
    const t = this.news ? now - this.news.at : Infinity;
    if (t < TRUE_MS) {
      const ref = extra(this.news!.text), k = Math.min(1, t / 260);
      l.board(ref, 9, 9.4, 46, ref.w * k, ref.h * k, (1 - k) * 9 - 0.03);
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new LeadView(kit)]);
