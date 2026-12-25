/** The returns trolley (`trolley.ts`, rules in `shared/trolley.ts`): Koakuma, what she says you are, and where that goes. */
import { STACKS } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { Return, SHELF_Y, shelfX, STOPS, trolleyAt, TROLLEY_REACH } from "../shared/trolley";
import { slice } from "./crowd";
import { koakuma } from "./maid_art";
import { type Act, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** In the wall, and how high the shelf is above that. */
const WALL_Y = 19.6;
const BOARD_Z = 42;

const MARK: Readonly<Record<string, string>> = {
  reimu: "332.7: Charity, Want of",
  marisa: "364.1: Theft, Practical",
  yukari: "000: Do Not Shelve Next to Anything",
  keine: "900: History, Annotated",
  patchouli: "…Lady Patchouli?! Please get off the trolley",
  eirin: "615.9: Poisons, and How They Mean Well",
  nitori: "621: Engineering, Damp",
  aya: "070.4: News, Unverified",
  sakuya: "529: Time, Overdue by None",
  remilia: "920: Biography, Unauthorised by Nobody",
  flandre: "363.1: Hazards. Two Hands",
  cirno: "510: Mathematics, Humour",
  alice: "688.7: Dolls, with Instructions",
  youmu: "712: Gardening, One Half",
  yuyuko: "641.5: Cookery, Eaten",
  reisen: "535: Light, Do Not Look Directly At",
  kaguya: "398.2: Fairy Tales, First Edition",
  mokou: "Not to Be Kept with Paper",
  sanae: "299: Religion, New",
  suwako: "597.8: Frogs, Large",
  akyuu: "Reference Only. Not for Loan",
  kosuzu: "025: Librarians, Small",
  rinnosuke: "739: Antiques, Not for Sale",
  mystia: "598.8: Songbirds, Grilled Nothing Of",
  meiling: "154.6: Sleep",
  ran: "511.3: Foxes, Applied",
  chen: "636.8: Cats, Loose",
  koishi: "…There was something here a moment ago",
  wriggle: "595.7: Insects, Offended",
  yuuka: "635.9: Flowers, and What Became of People",
};
const PLAIN = ["Miscellaneous", "Fiction, Presumably", "Oversize", "Returned Without Its Cover"];
const CHAT = ["Excuse me. Sorry. Is this yours? Are *you* yours?", "Everything has a place. Mine is behind the trolley.", "Please do not stand about. I am very thorough.", "Who keeps talking? I have only just swept."];

interface Volume {
  sheet: string;
  charId: string;
  seat: number;
  stop: number;
  place: number;
  since: number;
}

export class TrolleyView implements Part {
  readonly room = STACKS;
  readonly kinds = ["shelf"] as const;
  private readonly out = new Map<number, Volume>();
  private readonly nudge = new Nudge();
  private said: { text: string; until: number } | null = null;
  private spokeAt = -Infinity;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.out.clear();
    this.nudge.stop();
    this.said = null;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0;
    if (ev.a === Return.On) {
      const who = host.skins[ev.skin % Math.max(1, host.skins.length)];
      this.out.set(id, { sheet: who?.sprite ?? "characters/player.png", charId: who?.id ?? "", seat: to, stop: -1, place: 0, since: now });
      playSfx("stamp");
      this.say(`“${MARK[who?.id ?? ""] ?? PLAIN[id % PLAIN.length]!}.”`, now, 4600);
      if (id !== 0) return;
      host.settle();
      host.note("shelf");
      host.toast("Koakuma finds you lying about, looks for your label, and writes you a new one.", 4600);
    } else if (ev.a === Return.Shelved) {
      const v = this.out.get(id);
      if (!v) return;
      Object.assign(v, { stop: to, place: ev.tx ?? 0, since: now });
      playSfx("step");
      if (id === 0) host.toast("You have been put back where you belong. It is rather snug.", 4400);
    } else if (ev.a === Return.Off) {
      const v = this.out.get(id);
      this.out.delete(id);
      l.hop(id, now);
      if (!v) return;
      if (v.stop >= 0) this.tumble(shelfX(v.stop, v.place), now);
      const by = to === host.myId() ? 0 : to;
      if (id === 0) {
        this.nudge.give(0, -5, now, 500);
        if (to === 0) host.toast("You have been withdrawn from the collection.", 3400);
        else if (by !== 0) host.toast(`${host.nameOf(to) ?? "Somebody"} has borrowed you. You are due back on Thursday.`, 4200);
        else this.kit.once("fell", "You fall off the shelf, with the rest of your row.", 3200);
      } else if (by === 0) host.toast(`You borrow ${host.nameOf(ev.id) ?? "somebody"}. The date is stamped on them.`, 3600);
    }
  }

  private say(text: string, now: number, ms: number): void {
    this.said = { text, until: now + ms };
    this.spokeAt = now;
  }

  private tumble(x: number, now: number): void {
    const { book } = this;
    playSfx("land");
    this.kit.l.addFx(1300, now, (u, s, put) => {
      for (let i = 0; i < 5; i++) {
        const t = Math.min(1, s / (0.42 + i * 0.07));
        put(book, x + (i - 2) * 0.35 * t, WALL_Y - t * (1.1 + (i % 3) * 0.3), (BOARD_Z + 10) * (1 - t * t) + 5, 13, 16, t < 1 ? s * 7 + i : i, u > 0.75 ? (1 - u) * 4 : 1);
      }
    });
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    this.nudge.tick(host, now);
    const t = trolleyAt(host.clockSec(now));
    const mine = this.out.get(0);
    if (mine) {
      const x = mine.stop < 0 ? t.x : shelfX(mine.stop, mine.place), y = mine.stop < 0 ? t.y : SHELF_Y;
      const dx = x - me.x, dy = y - me.y, d = Math.hypot(dx, dy);
      if (d > 0.12) host.tug((dx / d) * Math.min(60, d * 34) * dt, (dy / d) * Math.min(60, d * 34) * dt, true);
    } else if (now - this.spokeAt > 14_000 && Math.hypot(t.x - me.x, t.y - me.y) < 3.2) this.say(CHAT[this.n++ % CHAT.length]!, now, 3600);
  }

  footing(): boolean {
    return this.nudge.on || this.out.has(0);
  }

  holds(): boolean {
    // Only once there: feet that are held cannot be towed
    const mine = this.out.get(0), { me } = this.kit.l.host;
    return mine !== undefined && mine.stop >= 0 && Math.hypot(shelfX(mine.stop, mine.place) - me.x, SHELF_Y - me.y) < 0.2;
  }

  hides(id: number): boolean {
    return this.out.has(id);
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Return, to = 0) => () => host.send({ k: "shelf", x: me.x, y: me.y, a, to });
    const mine = this.out.get(0);
    if (mine) return { rank: 1, label: mine.stop < 0 ? "Climb off" : "Fall off the shelf", run: send(Return.Off) };
    for (const [id, v] of this.out) if (v.stop >= 0 && Math.hypot(shelfX(v.stop, v.place) - me.x, SHELF_Y - me.y) < 1.8) return { rank: 3, label: `Borrow ${host.nameOf(id) ?? "them"}`, run: send(Return.Off, id) };
    const t = trolleyAt(host.clockSec(now));
    return Math.hypot(t.x - me.x, t.y - me.y) < TROLLEY_REACH ? { rank: 5, label: "Get on the trolley", run: send(Return.On) } : null;
  }

  slip(): string | null {
    const mine = this.out.get(0);
    return !mine ? null : mine.stop < 0 ? "To be returned" : "Available for loan";
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const t = trolleyAt(l.host.clockSec(now));
    const rolling = t.stop < 0, jolt = rolling ? Math.abs(Math.sin(now * 0.02)) * 1.2 : 0;
    // In front of what she is pushing, or behind it, by which way it goes
    const at = (dx: number, dy: number) => ({ x: t.x + dx, y: t.y + dy });
    const across = t.dx !== 0, cart = across ? this.cart : this.end;
    solids.push({ ref: cart, ...at(0, 0), z: cart.h / 2 + jolt, w: cart.w, h: cart.h, rot: 0 });
    for (const v of this.out.values()) {
      if (v.stop >= 0) {
        const body = slice(l, v.sheet, Dir.Down, 1, 0, 30, 3);
        const x = shelfX(v.stop, v.place);
        if (body) solids.push({ ref: body, x, y: WALL_Y, z: BOARD_Z + 16 + Math.max(0, Math.sin(now * 0.0021 + v.place)) * 1.2, w: 21, h: 32, rot: Math.sin(now * 0.0016 + v.place) * 0.03, bare: true });
        solids.push({ ref: this.tag, x, y: WALL_Y - 0.03, z: BOARD_Z + 5, w: 13, h: 9, rot: 0, bare: true });
        continue;
      }
      const body = slice(l, v.sheet, Dir.Down, 1, 0, 26), o = across ? (v.seat - 1) * 0.44 : (v.seat - 1) * 0.24;
      if (body) solids.push({ ref: body, ...at(o, 0.02 - v.seat * 0.01), z: 41 + jolt, w: 32, h: 26, rot: 0, bare: true });
    }
    const step = rolling ? 1 + (Math.floor(now / 150) & 1) : 0;
    const her = koakuma(rolling ? t.dir : Dir.Up, step);
    const p = rolling ? at(-t.dx * 1.15, -t.dy * 0.95) : { x: STOPS[t.stop]! - 1.4, y: t.y + 0.9 };
    solids.push({ ref: her, ...p, z: her.h / 2 + (rolling ? 0 : Math.abs(Math.sin(now * 0.008)) * 4), w: her.w, h: her.h, rot: 0 });
    if (this.said && now < this.said.until) l.words(this.said.text, p.x, p.y, 32);
  }

  private get cart(): SpriteRef {
    return this.kit.ref("cart", 56, 38, (box) => {
      box(4, 34, 8, 4, "#1c1024");
      box(44, 34, 8, 4, "#1c1024");
      for (const y of [10, 27]) {
        box(0, y, 56, 7, "#24110f");
        box(1, y + 1, 54, 4, "#70402b");
        box(1, y + 1, 54, 1, "#c08a58");
      }
      for (const x of [1, 52]) box(x, 2, 3, 32, "#a06c22");
      const c = ["#a03a48", "#3a5a9a", "#3f7a52", "#c09a3a", "#6a4a9a", "#d8ccb0"];
      for (let i = 0; i < 9; i++) {
        const h = 7 + ((i * 5) % 4);
        box(6 + i * 5, 27 - h, 4, h, c[i % 6]!);
        box(6 + i * 5, 27 - h, 1, h, "#ffffff44");
      }
    });
  }
  private get end(): SpriteRef {
    return this.kit.ref("cartend", 34, 38, (box) => {
      box(3, 34, 6, 4, "#1c1024");
      box(25, 34, 6, 4, "#1c1024");
      for (const y of [10, 27]) {
        box(0, y, 34, 7, "#24110f");
        box(1, y + 1, 32, 4, "#70402b");
        box(1, y + 1, 32, 1, "#c08a58");
      }
      for (const x of [1, 30]) box(x, 2, 3, 32, "#a06c22");
      box(7, 18, 20, 4, "#a03a48");
      box(8, 22, 18, 5, "#3a5a9a");
    });
  }
  private get tag(): SpriteRef {
    return this.kit.ref("tag", 13, 9, (box) => {
      box(0, 0, 13, 9, "#3a2430");
      box(1, 1, 11, 7, "#fff6dc");
      box(3, 3, 7, 1, "#a03a48");
      box(3, 5, 5, 1, "#3a2430");
    });
  }
  private get book(): SpriteRef {
    return this.kit.ref("tumble", 13, 16, (box) => {
      box(0, 0, 13, 16, "#24110f");
      box(1, 1, 10, 14, "#3a5a9a");
      box(1, 1, 2, 14, "#6a8aca");
      box(11, 2, 1, 12, "#f6ebcc");
      box(4, 4, 5, 2, "#f5cf6e");
    });
  }
}
