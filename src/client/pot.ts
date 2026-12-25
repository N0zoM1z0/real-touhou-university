/** Something in the dark, in a pot (`shared/pot.ts`), and then in us. */
import { DINER, EACH, EAT_MS, Food, FULL_MS, Pot, POT, POT_REACH, PUT_MS } from "../shared/pot";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { mood } from "./interiorart/mood";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

/** What it is when one can see it, and what it is when one cannot. */
export const MENU: Record<Food, { name: string; feels: string; after: string }> = {
  [Food.Lamprey]: { name: "a lamprey", feels: "long, and it was not expecting you", after: "Lamprey. It is only delicious. You are almost disappointed." },
  [Food.Boot]: { name: "a boot", feels: "chewy. There are laces", after: "A boot. One of your legs now has two." },
  [Food.Big]: { name: "one of Marisa's mushrooms", feels: "soft. It gets larger as you chew", after: "One of Marisa's. The one side makes you taller." },
  [Food.Small]: { name: "the other side of the mushroom", feels: "soft. It gets larger. No. Everything does", after: "The other side of it. The chopsticks are taller than you are." },
  [Food.Ice]: { name: "ice, out of the lake", feels: "cold, and there is a frog in it", after: "It was Cirno's. The floor has become very smooth." },
  [Food.Pepper]: { name: "a pepper from Former Hell", feels: "quite mild, at fi—", after: "It is from Former Hell. Keep away from the paper walls." },
  [Food.Puffer]: { name: "a puffer fish", feels: "round. You feel round", after: "A puffer fish. The ceiling is quite clean, from up here." },
  [Food.Toad]: { name: "a toad (it was asleep)", feels: "warm. It says “ribbit”, from inside", after: "Ribbit. Excuse you." },
  [Food.Sake]: { name: "a whole bottle of Suika's", feels: "wet, and then the room is", after: "That was Suika's. The door is over there. And there." },
  [Food.Natto]: { name: "natto", feels: "it will not let go of you", after: "Natto. It goes with you everywhere. It has threads." },
};
/** What it does to one, up and down. */
const SIZES: Partial<Record<Food, number>> = { [Food.Big]: 1.9, [Food.Small]: 0.45, [Food.Puffer]: 1.25 };
const REGULAR = ["Yuyuko", "Youmu", "Mystia"] as const;
const SONG = ["♪ Can you see? Can you see? ♪", "♪ A little bird has got your eyes ♪", "♪ And what is in the pot tonight? ♪", "♪ Somebody's shoe is missing ♪"];
const TEETH = ["Is it supposed to MOVE?", "I think I know this shoe.", "…Seconds?", "Do not turn the light on.", "It winked. It is dark, and it winked."];

class PotView implements Part {
  readonly room = DINER;
  readonly kinds = ["pot"] as const;
  private phase: "light" | "put" | "eat" = "light";
  private at = 0;
  private hand: Food = Food.Lamprey;
  private puts = 0;
  private bites = 0;
  private readonly mouths = new Map<number, number>();
  /** What has got into each of them, and until when. */
  private readonly full = new Map<number, Array<{ food: Food; until: number; at: number }>>();
  private told: string[] = [];
  private toldAt = 0;
  private pressedAt = 0;
  private plopAt = -Infinity;
  private sang = 0;
  private gloom = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.phase = "light";
    this.gloom = mood.gloom = 0;
    this.full.clear();
    this.mouths.clear();
    this.told = [];
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l;
    switch (ev.a) {
      case Pot.Dark:
        this.phase = "put";
        this.at = this.sang = now;
        this.puts = this.bites = 0;
        this.full.clear();
        this.told = [];
        this.gloom = 1;
        playSfx("timestop");
        this.kit.says(this.kit.resident("mystia"), SONG[0]!, now, 3000);
        return host.toast("Mystia sings, and nobody can see a thing. That is how one has this. Everybody puts something in. Everybody eats what they find. Nobody asks.", 7000);
      case Pot.Hand:
        this.hand = (ev.to ?? 0) as Food;
        return;
      case Pot.Put:
        this.plopAt = now;
        playSfx("splash", 0.7);
        if (id === 0) this.puts++;
        return;
      case Pot.Eat:
        this.phase = "eat";
        this.at = now;
        playSfx("schoolbell");
        return host.toast("It has come to the boil. Chopsticks. What one has taken, one has to eat.", 4600);
      case Pot.Bite:
        this.mouths.set(id, now);
        playSfx("crunch", 0.8);
        if (id !== 0) return;
        this.bites++;
        return host.say(TEETH[Math.floor(now) % TEETH.length]!, 2200);
      case Pot.Light:
        return this.light(ev.list ?? [], now);
    }
  }

  private name(id: number): string {
    const { host } = this.kit.l;
    return id < 0 ? (REGULAR[-1 - id] ?? "Somebody") : id === host.myId() ? "you" : (host.nameOf(id) ?? "somebody");
  }

  private light(list: number[], now: number): void {
    const { host } = this.kit.l;
    this.phase = "light";
    this.gloom = 0;
    this.toldAt = now;
    this.told = [];
    playSfx("shutter");
    let left = 0;
    for (let i = 0; i + 2 < list.length; i += 3) {
      const by = list[i]!, food = list[i + 1]! as Food, eater = list[i + 2]!;
      if (!eater) {
        left++;
        continue;
      }
      const who = eater === host.myId() ? 0 : eater;
      this.full.set(who, [...(this.full.get(who) ?? []).filter((f) => f.food !== food), { food, until: now + FULL_MS, at: now }]);
      this.told.push(`${this.name(eater)} had ${MENU[food].name}, from ${by === eater ? (who === 0 ? "yourself" : "themselves") : this.name(by)}`);
      if (who === 0) {
        host.note("hotpot");
        host.toast(`${MENU[food].after} ${by === eater ? "You put it in yourself." : `It was from ${this.name(by)}.`}`, 7000);
      }
    }
    if (left) this.told.push(`Yuyuko had the other ${left}`);
    const her = this.kit.resident("yuyuko");
    if (her) this.kit.says(her, left ? "Is nobody having that? Then I shall." : "And the pot? Is anybody having the pot?", now + 1200, 4200);
  }

  private has(id: number, food: Food, now = performance.now()): boolean {
    return this.full.get(id)?.some((f) => f.food === food && now < f.until) ?? false;
  }

  tick(now: number, dt: number): void {
    mood.gloom += (this.gloom - mood.gloom) * (1 - Math.exp(-dt * 6));
    for (const [id, f] of this.full) if (f.every((b) => now > b.until)) this.full.delete(id);
    if (this.phase !== "light" && now - this.sang > 3600) {
      this.sang = now;
      const n = Math.floor(now / 3600) % SONG.length;
      this.kit.says(this.kit.resident("mystia"), SONG[n]!, now, 3000);
      for (let i = 0; i < 6; i++) tone(five(8 + ((i * 3 + n) % 6), 440), five(8 + ((i * 3 + n) % 6), 440), 0.3, 0.06, "sine", i * 0.22);
    }
    // Hot
    if (this.has(0, Food.Pepper, now) && Math.floor(now / 1700) !== Math.floor((now - dt * 1000) / 1700)) playSfx("spell", 0.3);
    if (this.has(0, Food.Toad, now) && Math.floor(now / 900) !== Math.floor((now - dt * 1000) / 900)) this.kit.l.hop(0, now);
    if (this.has(0, Food.Sake, now)) this.kit.l.host.tug(Math.sin(now * 0.0021) * 9 * dt, Math.cos(now * 0.0017) * 9 * dt, false);
  }

  size(id: number, now: number): number {
    let k = 1;
    for (const f of this.full.get(id) ?? []) {
      const u = Math.max(0, Math.min(1, (now - f.at) / 700) * Math.min(1, (f.until - now) / 700));
      k *= 1 + ((SIZES[f.food] ?? 1) - 1) * u;
    }
    return k;
  }

  z(id: number, now: number): number {
    const f = this.full.get(id)?.find((b) => b.food === Food.Puffer);
    return f === undefined || now > f.until ? 0 : Math.min(1, (now - f.at) / 2600) * Math.min(1, (f.until - now) / 1400) * (74 + Math.sin(now * 0.002) * 6);
  }

  pace(): number {
    return this.has(0, Food.Natto) ? 0.42 : this.has(0, Food.Boot) ? 0.72 : this.has(0, Food.Lamprey) ? 1.3 : this.phase === "light" ? 1 : 0.6;
  }

  footing(): boolean {
    return this.has(0, Food.Ice) || this.has(0, Food.Sake);
  }

  slick(): boolean {
    return this.has(0, Food.Ice);
  }

  quit(): boolean {
    return this.full.delete(0);
  }

  act(now: number): Act | null {
    const { host } = this.kit.l, { me } = host;
    if (Math.hypot(me.x - POT.x, me.y - POT.y) > POT_REACH - 0.1) return null;
    const send = (a: Pot) => () => {
      if (now - this.pressedAt < 420) return;
      this.pressedAt = now;
      host.send({ k: "pot", x: me.x, y: me.y, a });
    };
    if (this.phase === "put") return this.puts < EACH ? { rank: 2, label: "In it goes", run: send(Pot.Put) } : null;
    if (this.phase === "eat") return this.bites < EACH ? { rank: 2, label: "Take something", run: send(Pot.Bite) } : null;
    return now - this.toldAt > 9000 || !this.toldAt ? { rank: 6, label: "Hot pot, in the dark", run: send(Pot.Dark) } : null;
  }

  slip(now: number): string | null {
    const sec = (ms: number) => Math.max(0, Math.ceil((ms - (now - this.at)) / 1000));
    if (this.phase === "put") return this.puts < EACH ? `In your bag: ${MENU[this.hand].name}. X, and nobody will ever know. ${sec(PUT_MS)} s` : "Stir. Look innocent. Nobody can see you look innocent.";
    if (this.phase === "eat") return this.bites ? `It is ${this.bites < EACH ? "in your mouth. One more?" : "all in there now."} ${sec(EAT_MS)} s` : `Something is floating. ${sec(EAT_MS)} s`;
    if (this.told.length && now - this.toldAt < 14_000) return `${this.told[Math.floor((now - this.toldAt) / 2800) % this.told.length]!}.`;
    return null;
  }

  // ── Pictures ──

  private get pot(): SpriteRef {
    return this.kit.ref("pot", 74, 50, (box) => {
      for (let y = 0; y < 26; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 12.5) / 13) ** 2)) * 33;
        box(37 - half, y, half * 2, 1, "#1d1512");
        if (half > 5) box(37 - half + 3, y, half * 2 - 6, 1, y < 9 ? "#4a2f22" : "#a9643a");
        if (half > 10 && y > 5 && y < 22) box(37 - half + 7, y, half * 2 - 14, 1, y < 11 ? "#8f4c28" : "#c07a45");
      }
      for (const [x, y, c] of [[22, 11, "#f3ead2"], [40, 9, "#69a83c"], [48, 14, "#f2a13a"], [31, 16, "#f3ead2"], [27, 7, "#d8432f"]] as const) box(x, y, 6, 4, c);
      for (let y = 14; y < 42; y++) {
        const half = 34 - Math.max(0, y - 26) ** 1.5 * 0.35;
        box(37 - half, y, 5, 1, "#1d1512");
        box(37 + half - 5, y, 5, 1, "#1d1512");
        if (y > 24) box(37 - half, y, half * 2, 1, y > 39 ? "#1d1512" : y < 28 ? "#5b4a42" : "#33291f");
      }
      box(0, 18, 8, 7, "#1d1512");
      box(66, 18, 8, 7, "#1d1512");
      box(18, 43, 38, 7, "#e8702a");
      box(24, 45, 26, 4, "#ffd23c");
    });
  }

  private get flame(): SpriteRef {
    return this.kit.ref("flame", 30, 14, (box) => {
      box(0, 5, 10, 4, "#ffe27a");
      box(6, 3, 14, 8, "#ffb52e");
      box(16, 1, 10, 12, "#e8542a");
      box(24, 4, 6, 6, "#a8231f");
    });
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit, { host } = l, dark = this.phase !== "light", plop = Math.max(0, 1 - (now - this.plopAt) / 300);
    solids.push({ ref: this.pot, x: POT.x, y: POT.y, z: 25, w: 74 * (1 + plop * 0.06), h: 50 * (1 - plop * 0.06), rot: 0 });
    for (let i = 0; i < 4; i++) {
      const u = (now / 2600 + i / 4) % 1;
      l.board(this.kit.ref("steam", 9, 9, (box) => {
        box(1, 2, 7, 5, "rgba(255,250,240,0.6)");
        box(3, 0, 4, 9, "rgba(255,250,240,0.6)");
      }), POT.x - 0.5 + i * 0.33 + Math.sin(u * 5 + i) * 0.1, POT.y - 0.05, 44 + u * 46, 9 + u * 9, 9 + u * 9, u, (1 - u) * 0.7);
    }
    const all = [0, ...[...host.entities().values()].map((e) => e.id)];
    if (dark) {
      // Everybody is a pair of eyes, and not all of them are at the right height
      const eyes = this.kit.ref("eyes", 12, 5, (box) => {
        box(0, 0, 4, 5, "#fffbe0");
        box(8, 0, 4, 5, "#fffbe0");
        box(1, 1, 2, 3, "#2a1a22");
        box(9, 1, 2, 3, "#2a1a22");
      });
      for (const id of all) {
        const p = l.where(id);
        if (!p) continue;
        l.board(eyes, p.x, p.y - 0.03, p.z + 18, 12, (now + id * 611) % 2900 < 150 ? 1 : 5);
        if (now - (this.mouths.get(id) ?? -Infinity) < 1400) l.words("crunch", p.x, p.y, p.z + 34);
      }
      return;
    }
    for (const [id, had] of this.full) {
      const p = l.where(id);
      if (!p) continue;
      const dir = id === 0 ? host.me.dir : (host.entities().get(id)?.dir ?? Dir.Down);
      for (const f of had) {
        if (f.food === Food.Pepper && now % 1700 < 800) {
          const s = dir === Dir.Left ? -1 : dir === Dir.Right ? 1 : 0, k = Math.sin(((now % 1700) / 800) * Math.PI);
          l.board(this.flame, p.x + (s || 0.02) * (0.5 + k * 0.4), p.y - 0.04, p.z + (s ? 15 : 8), 30 * (0.6 + k), 14 * (0.6 + k), s < 0 ? Math.PI : s ? 0 : Math.PI / 2, 0.95);
        } else if (f.food === Food.Ice) l.board(this.kit.ref("rime", 30, 34, (box) => {
          box(0, 4, 30, 30, "rgba(143,216,244,0.42)");
          box(3, 0, 24, 6, "rgba(234,252,255,0.6)");
          box(4, 8, 3, 16, "rgba(255,255,255,0.7)");
        }), p.x, p.y - 0.03, p.z + 17, 30, 34);
        else if (f.food === Food.Natto) for (let i = 0; i < 5; i++) l.board(this.kit.ref("thread", 2, 30, (box) => box(0, 0, 2, 30, "rgba(244,226,170,0.8)")), p.x - 0.3 + i * 0.15, p.y - 0.03, p.z + 8, 2, 26 + Math.sin(now * 0.004 + i) * 5, (i - 2) * 0.24);
        else if (f.food === Food.Boot) l.board(this.kit.ref("boot", 14, 14, (box) => {
          box(2, 0, 7, 10, "#2a1a14");
          box(3, 1, 5, 8, "#7a4a2a");
          box(2, 8, 12, 6, "#2a1a14");
          box(3, 9, 10, 3, "#7a4a2a");
        }), p.x + 0.12, p.y - 0.04, p.z + 6, 17, 17);
        else if (f.food === Food.Sake) for (let i = 0; i < 3; i++) l.board(this.kit.ref("spark", 5, 5, (box) => {
          box(2, 0, 1, 5, "#ffd9f0");
          box(0, 2, 5, 1, "#ffd9f0");
        }), p.x + Math.cos(now * 0.005 + i * 2.1) * 0.45, p.y - 0.03, p.z + 36 + Math.sin(now * 0.005 + i * 2.1) * 4, 6, 6);
        if (f.food === Food.Toad && now % 2600 < 700) l.words("ribbit", p.x, p.y, p.z + 34);
      }
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new PotView(kit)]);
