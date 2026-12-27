/** Up on the stand (`shared/price.ts`): what one is for, what one is worth, and to whom. */
import { CALL_MS, KOURINDOU, loot, MARISA_MS, OWNED_MS, Price, STAND_AT, STAND_NEAR } from "../shared/price";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { stride } from "./crowd";
import { text3x5, textWidth } from "./interiorart/pixel";
import { type Act, type HouseLender, HouseView, type Kit, type Part } from "./parts";
import { pic } from "./pic";
import { BOUGHT, FLAWS, HIM, LOOT, PLAIN, USES, VOICES } from "./price_lines";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const MARISA = -1;

const tag = (price: number): SpriteRef => {
  const text = `${price} YEN`, w = textWidth(text, 2) + 22;
  return pic(`tag${price}`, w, 20, (box, g) => {
    box(6, 0, w - 6, 20, "#5b3a22");
    box(0, 7, 8, 6, "#5b3a22");
    box(7, 1, w - 8, 18, "#fff6d8");
    box(2, 8, 7, 4, "#fff6d8");
    box(7, 8, 4, 4, "#5b3a22");
    text3x5(g, text, 15, 5, "#a8231f", 2);
  });
};

class PriceView implements Part {
  readonly room = KOURINDOU;
  readonly kinds = ["price"] as const;
  private lot = -1;
  private price = 0;
  private calls = 0;
  private bidAt = -Infinity;
  private shown = "";
  private readonly owned = new Map<number, { by: number; at: number }>();
  private pressedAt = 0;
  private spokeAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.lot = -1;
    this.price = 0;
    this.owned.clear();
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  private name(id: number): string {
    const { host } = this.kit.l;
    return id === 0 ? host.myName() : (host.nameOf(id) ?? "Somebody");
  }

  /** What that is for. */
  private use(id: number): string {
    const { host } = this.kit.l, skin = id === 0 ? host.mySkin() : (host.entities().get(id)?.skinIdx ?? -1);
    return USES[host.skins[skin]?.id ?? ""] ?? PLAIN;
  }

  private him(text: string, now: number, ms = 5200): void {
    const he = this.kit.resident("rinnosuke");
    if (he) this.kit.says(he, text, now, ms);
    else this.kit.l.host.toast(`Rinnosuke: “${text}”`, ms);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    switch (ev.a) {
      case Price.Up:
        this.lot = id;
        this.price = this.calls = 0;
        this.shown = "";
        playSfx("land");
        this.him("Hm. Do stand still.", now, 3600);
        if (id === 0) host.toast("He looks at you for some time, from close by, over his glasses. He can tell the name and the use of anything.", 5200);
        return;
      case Price.Label: {
        this.price = ev.to ?? 100;
        const use = this.use(id), flaw = ev.tx === 1 ? ` ${FLAWS[Math.abs(ev.id) % FLAWS.length]!}` : "";
        this.shown = `${this.name(id)}: ${use}.${flaw}`;
        playSfx("stamp");
        this.him(`“${this.name(id)}.” That is ${use}.${flaw} ${this.price} yen.`, now, 7600);
        return;
      }
      case Price.Bid:
        this.price = ev.to ?? 0;
        this.calls = 0;
        this.bidAt = now;
        tone(520 + Math.min(500, this.price * 0.15), 700 + Math.min(500, this.price * 0.15), 0.12, 0.16);
        if (id < 0) host.toast(`${VOICES[-2 - id] ?? VOICES[0]!}: ${this.price}!`, 2400);
        else if (id !== 0) host.toast(`${this.name(id)}: ${this.price}!`, 2400);
        else host.say(`${this.price}!`, 1500);
        return;
      case Price.Going:
        this.calls = ev.to ?? 1;
        playSfx("taiko", 0.6);
        return this.him(this.calls === 1 ? "Going once." : "Going twice.", now, 2200);
      case Price.Sold:
        return this.sold(ev, id, now);
      case Price.Free: {
        const o = this.owned.get(id);
        this.owned.delete(id);
        if (this.lot === id) {
          this.lot = -1;
          if (id === 0) host.toast("Not for sale, then. He puts the label in a drawer, with your name on it, in case.", 4200);
          return;
        }
        if (!o) return;
        playSfx("boing");
        if (id === 0) host.toast(o.by === MARISA ? "Put back. She will be along for you again. You are on a list." : "Within seven days, with the label still on. You belong to yourself again.", 5200);
        return;
      }
    }
  }

  private sold(ev: ToyEvent, by: number, now: number): void {
    const { host } = this.kit.l, id = this.own(ev.to ?? 0), price = ev.tx;
    this.lot = -1;
    this.owned.set(id, { by, at: now });
    this.spokeAt = now;
    if (price === undefined) return;
    playSfx("coin");
    this.him(by === MARISA ? "SOLD, to… Marisa. Marisa, that is not what a wallet looks like." : `Sold, to ${this.name(by)}. It was a pleasure to have it.`, now, 4200);
    if (id === 0) {
      host.note("sold");
      host.toast(by === MARISA ? "Marisa has you, by the collar. She will pay later." : `You belong to ${this.name(by)}, who has paid ${price} yen for you. You go where they go. Shift+X returns you.`, 6000);
    } else if (by === 0) host.toast(`${this.name(id)} is yours, for ${price} yen. They go where you go.`, 5200);
  }

  private get mine(): { by: number; at: number } | undefined {
    return this.owned.get(0);
  }

  /** Where whoever has bought them is just now. */
  private keeper(o: { by: number; at: number }, now: number): { x: number; y: number } | null {
    return o.by === MARISA ? loot((now - o.at) / MARISA_MS) : this.kit.l.where(o.by);
  }

  tick(now: number): void {
    const { host } = this.kit.l, o = this.mine;
    for (const [id, q] of this.owned) if (now - q.at > OWNED_MS + 4000) this.owned.delete(id);
    if (this.lot === 0) return host.drift((STAND_AT.x - host.me.x) * 6, (STAND_AT.y - host.me.y) * 6);
    if (!o) return;
    const p = this.keeper(o, now);
    if (!p) return;
    const dx = p.x - host.me.x, dy = p.y - host.me.y, d = Math.hypot(dx, dy), v = Math.min(8.5, d * 9);
    host.drift(d > 0.03 ? (dx / d) * v : 0, d > 0.03 ? (dy / d) * v : 0);
    if (now - this.spokeAt < 3600) return;
    this.spokeAt = now;
    if (o.by === MARISA) this.him(HIM[this.n++ % HIM.length]!, now, 3000);
    else host.say(BOUGHT[this.n++ % BOUGHT.length]!, 2600);
  }

  deaf(): boolean {
    return this.lot === 0 || this.mine !== undefined;
  }

  footing(): boolean {
    return this.deaf();
  }

  z(id: number): number {
    if (this.lot === id) return 14;
    return this.owned.has(id) ? 27 : 0;
  }

  quit(): boolean {
    if (!this.deaf()) return false;
    this.send(Price.Free);
    return true;
  }

  private send(a: Price): void {
    const { host } = this.kit.l;
    host.send({ k: "price", x: host.me.x, y: host.me.y, a });
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host, press = (a: Price, wait: number) => () => {
      if (now - this.pressedAt < wait) return;
      this.pressedAt = now;
      this.send(a);
    };
    if (this.deaf()) return null;
    if (this.lot > 0) return this.price ? { rank: 2, label: `Bid ${this.price + 100}`, run: press(Price.Bid, 300) } : null;
    return this.lot < 0 && Math.hypot(me.x - STAND_AT.x, me.y - STAND_AT.y) < STAND_NEAR ? { rank: 5, label: "Be valued", run: press(Price.Up, 700) } : null;
  }

  slip(now: number): string | null {
    const o = this.mine;
    if (o) return o.by === MARISA ? "Borrowed · Shift+X, if you would rather not be" : `Property of ${this.name(o.by)} · ${Math.max(0, Math.ceil((OWNED_MS - (now - o.at)) / 1000))} s · Shift+X returns you`;
    if (this.lot < 0) return null;
    if (!this.price) return this.lot === 0 ? "Stand still. He is looking." : "He is looking at it.";
    const left = Math.max(0, Math.ceil((CALL_MS * 3 - (now - this.bidAt)) / 1000));
    return `${this.shown} · ${this.price} yen${this.calls ? (this.calls === 1 ? " · going once" : " · going twice") : left && this.lot !== 0 ? " · X bids" : ""}`;
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const stand = this.kit.ref("stand", 58, 26, (box) => {
      box(0, 4, 58, 22, "#2a1a14");
      box(2, 0, 54, 12, "#2a1a14");
      box(3, 1, 52, 10, "#a8232f");
      box(3, 1, 52, 3, "#d8485a");
      box(2, 12, 54, 12, "#6b4128");
      box(2, 12, 54, 2, "#c9992e");
      for (const x of [10, 28, 46]) box(x, 15, 2, 8, "#4a2c1a");
    });
    solids.push({ ref: stand, x: STAND_AT.x, y: STAND_AT.y + 0.12, z: 9, w: 58, h: 26, rot: 0 });
    if (this.lot >= 0) {
      const p = l.where(this.lot);
      if (p) {
        // From close by
        const glass = this.kit.ref("glass", 22, 26, (box) => {
          for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) {
            const r = Math.hypot(x - 8.5, y - 8.5);
            if (r < 9) box(x, y, 1, 1, r > 6.8 ? "#c9992e" : "rgba(206,240,250,0.5)");
          }
          box(13, 15, 5, 5, "#5b3a22");
          box(16, 19, 6, 7, "#5b3a22");
        });
        if (!this.price) l.board(glass, p.x + Math.sin(now * 0.0021) * 0.5, p.y - 0.05, p.z + 16 + Math.sin(now * 0.0034) * 12, 26, 30);
        else {
          const ref = tag(this.price), hop = Math.max(0, 1 - (now - this.bidAt) / 240);
          l.board(ref, p.x + 0.75, p.y - 0.05, p.z + 12 + hop * 8, ref.w, ref.h, Math.sin(now * 0.004) * 0.14 + hop * 0.3);
        }
      }
    }
    for (const [id, o] of this.owned) {
      const p = l.where(id);
      if (!p) continue;
      const bow = this.kit.ref("bow", 20, 12, (box) => {
        box(0, 1, 8, 10, "#a8231f");
        box(12, 1, 8, 10, "#a8231f");
        box(1, 2, 6, 7, "#e8485a");
        box(13, 2, 6, 7, "#e8485a");
        box(8, 3, 4, 6, "#ffd9e0");
      });
      l.board(bow, p.x, p.y - 0.04, p.z + 33, 20, 12, Math.sin(now * 0.004) * 0.05);
      if (o.by !== MARISA) continue;
      const t = (now - o.at) / MARISA_MS, a = loot(t), b = loot(t + 0.01);
      const dir = Math.abs(b.x - a.x) > Math.abs(b.y - a.y) ? (b.x < a.x ? Dir.Left : Dir.Right) : b.y > a.y ? Dir.Up : Dir.Down;
      l.standing("characters/marisa.png", a.x, a.y + 0.01, stride(now, true) ? 2 : 0, dir, 1, true);
      if (Math.floor(now / 2400) % 2 === 0) l.words(LOOT[Math.floor(now / 4800) % LOOT.length]!, a.x, a.y, 68);
    }
  }
}

export const open = (l: HouseLender): HouseView => new HouseView(l, (kit) => [new PriceView(kit)]);
