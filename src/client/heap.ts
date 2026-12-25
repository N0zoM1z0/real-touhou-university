/** Marisa's heap (`shared/heap.ts`): what is in it, which way it leans, and whoever is under it. */
import { hash } from "../shared/field";
import { DIGS, Heap, HEAP_AT, HEAP_REACH, LAB, lean, STRAIGHT, THINGS } from "../shared/heap";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { type Box, pic } from "./pic";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

/** What it is, and whose. As many as `THINGS`. */
export const STUFF: ReadonlyArray<string> = [
  "Volume four of an encyclopaedia. There is a stamp in it: PROPERTY OF THE LIBRARY",
  "A teapot. It says “Hakurei” underneath, and also “put it BACK”",
  "Half of a kappa's arm. It waves",
  "A doll of Alice's, who looks relieved",
  "Three left socks",
  "The other volume four",
  "A chair. Somebody has been looking for this chair",
  "Something for the flu, two years old, from Eientei",
  "A sign: DO NOT TOUCH THE HEAP. It was near the middle",
  "A mushroom. It was there before the heap",
  "A letter to Marisa from the library, unopened. And nineteen more",
  "The lid of a pot nobody has seen",
  "A very small shrine, with a very small donation box. There is a coin in it",
  "A broom. She had been told it was lost",
];
const LOOKS = ["#8a3b2c", "#3a6ea5", "#c9992e", "#4c8a4a", "#7a4a9a", "#b85a7a", "#5b4636"] as const;
const WATCHES = ["I know exactly where everything is, ze.", "That one is important. Probably.", "Not THAT one! …Fine, that one.", "It has always leaned. It's a style.", "Gently. GENTLY."];
const FELL = ["I had JUST tidied that!", "…So THAT's where the cat went.", "Nobody move. I know where everybody is, ze."];
const BURIED = ["Hello?", "I have found the lid.", "There is somebody else down here.", "It is quite warm.", "Tell the library I tried."];

const thing = (i: number): SpriteRef => {
  const w = 34 + Math.floor(hash(i, 1) * 22), h = i % 4 === 0 ? 14 : 8 + Math.floor(hash(i, 2) * 6), c = LOOKS[i % LOOKS.length]!;
  return pic(`stuff${i}`, w, h, (box: Box) => {
    box(0, 0, w, h, "#241611");
    box(1, 1, w - 2, h - 2, c);
    box(1, 1, w - 2, 2, "rgba(255,255,255,0.28)");
    box(1, h - 3, w - 2, 2, "rgba(0,0,0,0.25)");
    if (i % 3 === 0) box(3, 3, w - 8, h - 6, "#f3ead2");
    else if (i % 3 === 1) {
      box(6, 1, 3, h - 2, "#f2d27a");
      box(w - 10, 1, 3, h - 2, "#f2d27a");
    } else for (let x = 5; x < w - 5; x += 7) box(x, h / 2 - 1, 3, 2, "#fff6d8");
  });
};
const RUBBLE = Array.from({ length: 26 }, (_, i) => ({ i, x: (hash(i, 5) - 0.5) * 6, y: (hash(i, 6) - 0.5) * 3.8, rot: (hash(i, 7) - 0.5) * 2.4 }));

class HeapView implements Part {
  readonly room = LAB;
  readonly kinds = ["heap"] as const;
  private pile: number[] = [];
  private fellAt = -Infinity;
  private down = false;
  private readonly under = new Map<number, number>();
  private readonly held = new Map<number, number>();
  private side = 1;
  private pressedAt = 0;
  private dugAt = 0;
  private spokeAt = 0;
  private n = 0;
  private mine = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.under.clear();
    this.held.clear();
    this.mine = 0;
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    switch (ev.a) {
      case Heap.Is:
        this.pile = [...(ev.list ?? [])];
        this.down = ev.tx === 1;
        return;
      case Heap.Pull: {
        const to = ev.to ?? 0;
        this.pile = this.pile.filter((i) => i !== to);
        this.held.set(id, to);
        playSfx("catch");
        tone(400 + (THINGS - this.pile.length) * 30, 500 + (THINGS - this.pile.length) * 30, 0.14, 0.12);
        if (now - this.spokeAt > 4500) {
          this.spokeAt = now;
          this.kit.says(this.kit.resident("marisa"), WATCHES[this.n++ % WATCHES.length]!, now, 3000);
        }
        if (id !== 0) return;
        this.mine++;
        host.note("heap");
        return host.toast(`${STUFF[to]}.`, 5200);
      }
      case Heap.Fall:
        this.fellAt = now;
        this.down = true;
        this.side = Math.sign(lean(host.clockSec(now), THINGS - this.pile.length)) || 1;
        this.under.clear();
        for (const who of ev.list ?? []) this.under.set(this.own(who), 0);
        this.held.clear();
        for (let i = 0; i < 9; i++) window.setTimeout(() => playSfx("land", 0.8), i * 70);
        host.shake(12, 900);
        this.kit.says(this.kit.resident("marisa"), FELL[this.n++ % FELL.length]!, now + 700, 4200);
        if (this.under.has(0)) host.toast(`${id === 0 ? "It leaned. You pulled. Now it is not leaning." : `${host.nameOf(ev.id) ?? "Somebody"} pulled while it leaned.`} You are under it. X to dig. It goes faster from outside.`, 6400);
        this.mine = 0;
        return;
      case Heap.Dig: {
        const who = this.own(ev.to ?? 0), n = ev.tx ?? 0;
        if (n >= DIGS) {
          this.under.delete(who);
          this.kit.l.hop(who, now);
          playSfx("boing");
          if (who === 0) host.toast(id === 0 ? "Out. There is a sock on your head, and it is not yours." : `${host.nameOf(ev.id) ?? "Somebody"} has dug you out, by one foot.`, 4200);
        } else {
          this.under.set(who, n);
          tone(140 + n * 12, 100, 0.07, 0.16, "square");
        }
        return;
      }
      case Heap.Tidy:
        this.down = false;
        this.under.clear();
        playSfx("stamp");
        return this.kit.says(this.kit.resident("marisa"), "There. Exactly where it belongs, ze.", now, 3600);
    }
  }

  private get gone(): number {
    return THINGS - this.pile.length;
  }

  tick(now: number): void {
    if (this.under.has(0) && now - this.spokeAt > 5200) {
      this.spokeAt = now;
      this.kit.l.host.say(BURIED[this.n++ % BURIED.length]!, 2200);
    }
  }

  holds(): boolean {
    return this.under.has(0);
  }

  hides(id: number): boolean {
    return this.under.has(id);
  }

  /** Somebody's foot, near enough. */
  private foot(): number | null {
    const { host } = this.kit.l;
    for (const id of this.under.keys()) {
      const p = this.kit.l.where(id);
      if (id !== 0 && p && !host.entities().get(id)?.isNpc && Math.hypot(p.x - host.me.x, p.y - host.me.y) < 1.6) return id;
    }
    return null;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host, send = (a: Heap, to = 0, wait = 440) => () => {
      if (now - this.pressedAt < wait) return;
      this.pressedAt = this.dugAt = now;
      host.send({ k: "heap", x: me.x, y: me.y, a, to });
    };
    if (this.under.has(0)) return { rank: 1, label: "Dig", run: send(Heap.Dig, 0, 125) };
    const foot = this.foot();
    if (foot !== null) return { rank: 2, label: `Pull ${host.nameOf(foot) ?? "them"} out`, run: send(Heap.Dig, foot, 125) };
    if (this.down || Math.hypot(me.x - HEAP_AT.x, me.y - HEAP_AT.y) > HEAP_REACH - 0.1) return null;
    return { rank: 4, label: "Pull something out", run: send(Heap.Pull) };
  }

  slip(now: number): string | null {
    const n = this.under.get(0), { me } = this.kit.l.host;
    if (n !== undefined) return `Under it · ${Math.round((n / DIGS) * 100)}% out`;
    if (this.down || Math.hypot(me.x - HEAP_AT.x, me.y - HEAP_AT.y) > HEAP_REACH + 0.6) return null;
    const a = lean(this.kit.l.host.clockSec(now), this.gone);
    return `${Math.abs(a) < STRAIGHT ? "It stands" : a < 0 ? "It leans to the left" : "It leans to the right"} · ${this.pile.length} left${this.mine ? ` · you have ${this.mine}` : ""}`;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit, t = now - this.fellAt;
    if (!this.down) {
      const a = lean(l.host.clockSec(now), this.gone);
      let z = 0;
      this.pile.forEach((i, n) => {
        const ref = thing(i), bend = a * (n + 1) * 0.16;
        solids.push({ ref, x: HEAP_AT.x + bend * (z / 34 + 0.4) * 1.5 + (hash(i, 3) - 0.5) * 0.12, y: HEAP_AT.y - n * 0.002, z: z + ref.h / 2, w: ref.w, h: ref.h, rot: a * (0.5 + n * 0.1), bare: n > 0 });
        z += ref.h - 1;
      });
      for (const [id, i] of this.held) {
        const p = l.where(id), ref = thing(i);
        if (p) l.board(ref, p.x, p.y - 0.02, p.z + 38, ref.w * 0.7, ref.h * 0.8, Math.sin(now * 0.006 + id) * 0.08);
      }
      return;
    }
    const u = Math.min(1, t / 620);
    for (const r of RUBBLE) {
      const ref = thing(r.i % THINGS), k = u ** 1.6;
      solids.push({ ref, x: HEAP_AT.x + r.x * k + (1 - k) * this.side * 0.4, y: HEAP_AT.y + r.y * k, z: ref.h / 2 + (1 - k) * (10 + r.i * 6) + Math.sin(k * Math.PI) * 26, w: ref.w, h: ref.h, rot: r.rot * k, flat: u >= 1, bare: true });
    }
    for (const id of this.under.keys()) {
      const p = l.where(id), legs = slice(l, this.kit.sheet(id), Dir.Down, Math.floor(now / 170) % 2 ? 0 : 2, 17, 32);
      if (!p || !legs || u < 1) continue;
      // Upside down, and still going
      const kick = id === 0 && now - this.dugAt < 120 ? 5 : 0;
      solids.push({ ref: legs, x: p.x, y: p.y - 0.1, z: 22 + kick, w: 36, h: 17, rot: Math.PI + Math.sin(now * 0.006 + id) * 0.2 });
      const heap = thing(Math.abs(id) % THINGS);
      l.board(heap, p.x, p.y - 0.15, 7, heap.w + 8, heap.h + 4, 0.1);
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new HeapView(kit)]);
