/** Dinner is served (`dinner.ts`, rules in `shared/dinner.ts`): a small lift, a silver dome, and an apple. */
import { Dish, HATCH_DOWN, HATCH_REACH, HATCH_UP, plateX, PLATE_Y, SLIDE_SEC } from "../shared/dinner";
import { DINING, KITCHEN } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Maids } from "./maids";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** The top of the table, in pixels. */
const TOP = 30;
const CLIMB_MS = 900;
const LID_MS = 700;

/** What she has to say about it, by what it is. */
const COURSE: Readonly<Record<string, string>> = {
  reimu: "The shrine maiden. She will be dry. There is nothing on her.",
  marisa: "This one has eaten here before. We did not know at the time.",
  yukari: "I am not touching that. It was here before the plate was.",
  keine: "Is it a full moon? Then no. It would eat *me*.",
  patchouli: "Patchy, you live here. If you want to come up, use the stairs.",
  eirin: "Take it away. It will turn out to have been good for me.",
  nitori: "Cucumber. All the way through, I expect.",
  aya: "Game bird. Check it for cameras.",
  sakuya: "…Sakuya? Then who is *serving*?",
  remilia: "Finally, something worthy of the table.",
  flandre: "Flan. We have talked about this.",
  cirno: "The sorbet. It is early, but very well.",
  alice: "It has brought its own little cutlery.",
  youmu: "Half portions? In MY house?",
  yuyuko: "Take it back at once. It has eaten the garnish.",
  reisen: "Do not look it in the eye. That goes for any rabbit, but this one especially.",
  kaguya: "Best before… it doesn't say. It doesn't *say*, Sakuya.",
  mokou: "Flambé! It has done itself!",
  sanae: "“Organic. Outside World.” It is terribly pleased to be here.",
  suwako: "Frog. How very French.",
  akyuu: "It will remember this. It will write it *down*.",
  kosuzu: "Quail. It is trembling. How sweet.",
  rinnosuke: "What is it called, and what is it for? It will tell you. Do not ask.",
  mystia: "…I am told she runs a restaurant. This is awkward.",
  meiling: "Then who is on the gate? …Nobody has ever been on the gate, have they.",
  ran: "Nine tails. That is nine courses. Fetch the good forks.",
  chen: "It's a CAT. Put it down. No. Put it on my lap.",
  koishi: "It's empty. Why is it empty? Why is the apple *moving*?",
  wriggle: "Sakuya. There is an insect in my dinner. Sakuya, my dinner is an insect.",
  yuuka: "There are edible flowers on this. Were, I should say. Whose idea was that?",
};
const PLAIN = ["And what, precisely, is this?", "It is looking at me, Sakuya.", "Did it come with a sauce?"];
const SHRIEK = ["There is a PERSON in it!", "That's not the soup!", "It's LOOKING at me! It has an APPLE!"];

interface Guest {
  look: string;
  charId: string;
  slot: number;
  at: number;
  lifted: number;
  liftedMs: number;
  knock: number;
}

/** In the kitchen, where one gets in. */
export class Hatch implements Part {
  readonly room = KITCHEN;
  readonly kinds = ["dinner"] as const;
  private climbing = 0;
  private rang = false;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.climbing = 0;
    this.rang = false;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    if (ev.a !== Dish.In) return;
    playSfx("cablecar");
    if (id !== 0) return this.kit.l.hop(id, now);
    this.climbing = now;
    this.kit.l.host.toast("You fold yourself into the dumbwaiter. It was built for a soup tureen. It rings a small bell.", 4200);
  }

  tick(now: number): void {
    if (!this.climbing || now - this.climbing < CLIMB_MS) return;
    if (!this.rang) this.kit.l.door("hatch");
    this.rang = true;
    // Stuck between floors: out again the way one came
    if (now - this.climbing > CLIMB_MS + 3000) this.reset();
  }

  hides(id: number): boolean {
    return id === 0 && this.climbing > 0;
  }

  holds(): boolean {
    return this.climbing > 0;
  }

  act(): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    if (this.climbing || Math.hypot(me.x - HATCH_DOWN.x, me.y - HATCH_DOWN.y) > HATCH_REACH) return null;
    return { rank: 3, label: "Climb in", run: () => host.send({ k: "dinner", x: me.x, y: me.y, a: Dish.In }) };
  }

  draw(now: number, solids: Solid[]): void {
    if (!this.climbing) return;
    const u = Math.min(1, (now - this.climbing) / CLIMB_MS);
    const head = slice(this.kit.l, this.kit.sheet(0), Dir.Down, 1, 0, 26);
    if (head) solids.push({ ref: head, x: HATCH_DOWN.x, y: HATCH_DOWN.y + 0.62, z: 32 + u * u * 22, w: 28, h: 23, rot: 0, bare: true, alpha: 1 - Math.max(0, u - 0.75) * 4 });
  }
}

/** Upstairs, where one gets out. */
export class Table implements Part {
  readonly room = DINING;
  readonly kinds = ["dinner"] as const;
  private readonly guests = new Map<number, Guest>();
  private asked = 0;

  constructor(private readonly kit: Kit, private readonly maids: Maids) {}

  reset(): void {
    this.guests.clear();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const g = this.guests.get(id);
    switch (ev.a) {
      case Dish.Serve:
        if (g?.at === ev.at) return;
        this.guests.set(id, { look: lookSprite(host.skins, ev.skin), charId: host.skins[ev.skin % host.skins.length]?.id ?? "", slot: ev.to ?? 0, at: ev.at ?? 0, lifted: Infinity, liftedMs: 0, knock: 0 });
        if (host.clockSec(now) - (ev.at ?? 0) < 1) playSfx("classbell");
        if (id === 0) host.toast("It is dark, and it smells of silver polish. You are being slid along something.", 4200);
        return;
      case Dish.Lift:
        if (!g) return;
        g.lifted = ev.at ?? 0;
        g.liftedMs = now;
        if (host.clockSec(now) - g.lifted < 1) this.reveal(id, g, ev.to === host.myId() ? 0 : (ev.to ?? -1), now);
        return;
      case Dish.Knock:
        if (g) g.knock = now;
        return playSfx("coin");
      case Dish.Off:
        if (this.guests.delete(id)) l.hop(id, now);
    }
  }

  private reveal(id: number, g: Guest, by: number, now: number): void {
    const { host } = this.kit.l;
    playSfx("gong");
    const lady = this.kit.resident("remilia");
    if (lady) this.kit.says(lady, COURSE[g.charId] ?? PLAIN[id % PLAIN.length]!, now + 500, 5200);
    else this.maids.say(5, SHRIEK[id % SHRIEK.length]!, now, 3400);
    if (id === 0) {
      host.note("dome");
      host.toast(by === -1 ? "The dome goes up. You are on a silver dish, on a bed of parsley. There is an apple in your mouth. You do not remember the apple." : by === -2 ? "A maid lifts the dome, looks at you for some time, and tells everybody." : `${host.nameOf(by) ?? "Somebody"} has lifted the lid. There is an apple in your mouth. You had hoped to explain.`, 6000);
    } else if (by === 0) host.toast(`You lift the lid. It is ${host.nameOf(id) ?? "somebody"}, with parsley.`, 3800);
  }

  tick(): void {}

  hides(id: number): boolean {
    return this.guests.has(id);
  }

  holds(): boolean {
    return this.guests.has(0);
  }

  act(): Act | null {
    const { l } = this.kit;
    const { host } = l;
    const { me } = host;
    const send = (a: Dish, to = 0) => () => host.send({ k: "dinner", x: me.x, y: me.y, a, to });
    const mine = this.guests.get(0);
    if (mine) return mine.lifted === Infinity ? { rank: 1, label: "Knock", run: send(Dish.Knock) } : { rank: 1, label: "Get down", run: send(Dish.Off) };
    const clock = host.clockSec(performance.now());
    for (const [id, g] of this.guests) if (g.lifted === Infinity && clock > g.at + SLIDE_SEC && Math.hypot(me.x - plateX(g.slot), me.y - PLATE_Y) < 3) return { rank: 2, label: "Lift the lid", run: send(Dish.Lift, id) };
    if (Math.hypot(me.x - HATCH_UP.x, me.y - HATCH_UP.y) > HATCH_REACH) return null;
    return { rank: 4, label: "Climb in", run: () => {
      playSfx("cablecar");
      l.door("chute");
      const n = this.asked++ % 3;
      host.toast(["You have been sent back to the kitchen. There is a note on you: “More salt.”", "You have been sent back to the kitchen. The note says “Less.”", "You have been sent back. The cook looks hurt, and puts a sprig of something behind your ear."][n]!, 5000);
      window.setTimeout(() => l.hop(0, performance.now()), 500);
    } };
  }

  slip(): string | null {
    const g = this.guests.get(0);
    return g && g.lifted === Infinity ? "Somebody is out there with a fork" : null;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now);
    for (const [id, g] of this.guests) {
      const s = clock - g.at;
      if (s < 0) continue;
      const u = Math.min(1, s / SLIDE_SEC);
      // Out of the wall, on to the table, and all the way along it
      const hop = Math.min(1, u / 0.3), go = Math.max(0, (u - 0.3) / 0.7);
      const ease = 1 - (1 - go) ** 3;
      const x = HATCH_UP.x + (19.2 - HATCH_UP.x) * hop + (plateX(g.slot) - 19.2) * ease;
      const y = HATCH_UP.y - 0.2 + (PLATE_Y - HATCH_UP.y + 0.08) * hop;
      const z = 24 + (TOP - 24) * hop + Math.sin(hop * Math.PI) * 26;
      const rattle = now - g.knock < 420 ? Math.sin(now * 0.07) * 0.12 : go > 0 && go < 1 ? Math.sin(now * 0.05) * 0.03 : 0;
      const put = (ref: SpriteRef, dx: number, up: number, front: number, rot = 0, alpha = 1, w = ref.w, h = ref.h) => solids.push({ ref, x: x + dx / 32, y: y - front, z: z + up, w, h, rot, alpha, bare: true });
      put(this.dish, 0, 3, 0.01);
      const open = g.lifted !== Infinity;
      if (open) {
        const body = slice(l, g.look, Dir.Down, 1, 0, 27);
        if (body) put(body, 0, 17 + Math.abs(Math.sin(now * 0.004)) * 0.8, 0.02, 0, 1, 32, 27);
        for (const [dx, r] of [[-17, 0.2], [-10, -0.3], [11, 0.3], [18, -0.2]] as const) put(this.parsley, dx, 6, 0.03, r);
        put(this.apple, 0, 14, 0.04);
      } else if (id === 0) {
        // One knows it is there because one is in it
        const eyes = slice(l, g.look, Dir.Down, 1, 0, 24);
        if (eyes) put(eyes, 0, 16, 0.02, 0, 1, 32, 24);
      }
      const v = open ? Math.min(1, (now - g.liftedMs) / LID_MS) : 0;
      if (v < 1) put(this.dome, v * 16, 18 + v * 46, 0.05, rattle + v * 0.5, open ? 1 - v : id === 0 ? 0.62 : 1);
    }
  }

  private get dish(): SpriteRef {
    return this.kit.ref("dish", 48, 10, (box) => {
      box(4, 0, 40, 10, "#4c566a");
      box(0, 2, 48, 6, "#4c566a");
      box(4, 1, 40, 7, "#b4c0d0");
      box(1, 3, 46, 3, "#b4c0d0");
      box(6, 1, 36, 2, "#ffffff");
      box(8, 5, 32, 2, "#7d8a9e");
    });
  }
  private get dome(): SpriteRef {
    return this.kit.ref("dome", 42, 34, (box) => {
      for (let y = 6; y < 34; y++) {
        const half = Math.round(20.5 * Math.sqrt(1 - ((33 - y) / 28) ** 2 * 0.96));
        box(21 - half, y, half * 2, 1, "#3a4456");
        box(22 - half, y, half * 2 - 2, 1, y > 29 ? "#7d8a9e" : "#b4c0d0");
        box(24 - half + Math.round(half * 0.25), y, Math.round(half * 0.4), 1, "#eef6ff");
        box(21 + Math.round(half * 0.45), y, Math.round(half * 0.4), 1, "#8a98ae");
      }
      box(0, 31, 42, 3, "#3a4456");
      box(1, 31, 40, 1, "#ffffff");
      box(17, 0, 8, 7, "#3a4456");
      box(18, 1, 6, 5, "#f5cf6e");
      box(19, 1, 2, 2, "#fff8d8");
    });
  }
  private get apple(): SpriteRef {
    return this.kit.ref("apple", 8, 8, (box) => {
      box(1, 1, 6, 7, "#5c0e1a");
      box(0, 2, 8, 5, "#5c0e1a");
      box(1, 2, 6, 5, "#e0304a");
      box(2, 3, 2, 2, "#ffb0b8");
      box(4, 0, 1, 2, "#3a1d18");
      box(5, 0, 2, 1, "#5aa04a");
    });
  }
  private get parsley(): SpriteRef {
    return this.kit.ref("parsley", 11, 9, (box) => {
      box(5, 4, 1, 5, "#2a5a2a");
      for (const [x, y] of [[0, 2], [3, 0], [7, 1], [8, 4], [1, 5], [4, 3]] as const) {
        box(x, y, 3, 3, "#2f7a3a");
        box(x, y, 2, 1, "#7ac86a");
      }
    });
  }
}
