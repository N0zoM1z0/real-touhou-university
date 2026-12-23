/**
 * Toys for more than one (`toys_party.ts`): hide and seek with Mamizou's leaves, and Suika's tiny night parade.
 * The rules live in `shared/hideseek.ts` and `shared/parade.ts`; this is what they look like.
 */
import { Dir } from "../shared/protocol";
import { FEAST, FEAST_END, inParade, isFeast, paradeAt, PARADE_GAP, paradePoint } from "../shared/parade";
import { COUNT_MS, Seek, SEEK_MS, SEEK_RANGE } from "../shared/hideseek";
import { DISGUISE_BASE } from "../shared/toys";
import type { DialogueOption } from "./dialogue";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Lender } from "./toys_rough";

export interface PartyLender extends Lender {
  /** Somebody on their feet, `k` times life size, `z` pixels up. */
  standing(sheet: string, x: number, y: number, z: number, dir: Dir, k: number, moving: boolean, rot?: number): void;
  /** Anybody holding a lantern this frame. */
  light(x: number, y: number, z: number): void;
  disguised(): boolean;
  leafOff(): void;
}

const SUIKA = "characters/suika.png";
const MARCH = ["Is there food at the end of this?", "I was only going to the library.", "Left, right, left… hic.", "Mind the horns.", "Who is carrying the drink?", "I love this. What is it?", "Nobody tell Reimu.", "My lantern has a face on it."];
const TABLE = ["Lamprey! LAMPREY!", "One more song, Mystia!", "Who ordered nine?", "I can see three Suikas. Is that normal?", "This is my sixth stick.", "To Suika! Whoever invited her!", "Best Tuesday ever. Is it Tuesday?"];
const COUNTED = ["One!", "Two!", "Three!", "Four!", "Five!", "Six!", "Seven!", "Eight!", "NINE! Ready or not!"];

interface Game {
  seeker: number;
  phase: Seek;
  since: number;
  said: number;
}

export class PartyToys {
  /** Hide and seek, as far as we have been told. */
  game: Game | null = null;
  private found = false;
  private pointedAt = -Infinity;
  private wasIn = false;
  private toldDay = -1;
  private feastDay = -1;
  private chatter = 0;
  private rocket = 0;
  private lantern: SpriteRef | null = null;
  private stick: SpriteRef | null = null;

  constructor(private readonly l: PartyLender) {}

  // ── Hide and seek ──

  /** On the sign in front of Mamizou's leaves. */
  options(): DialogueOption[] {
    const { host } = this.l;
    if (this.game) return [];
    const friends = [...host.entities().values()].some((e) => !e.isNpc && Math.hypot(e.x - host.me.x, e.y - host.me.y) < SEEK_RANGE);
    const ask = (a: number) => () => host.send({ k: "seek", x: host.me.x, y: host.me.y, a });
    return [
      { prompt: "Hide and seek", answer: "", onSelect: ask(1) },
      ...(friends ? [{ prompt: "I'll seek", answer: "", onSelect: ask(2) }] : []),
    ];
  }

  private get seeking(): boolean {
    return this.game !== null && this.game.seeker === this.l.host.myId();
  }

  /** Eyes shut while counting. */
  get blind(): boolean {
    return this.seeking && this.game!.phase === Seek.Count;
  }

  onSeek(phase: Seek, seeker: number, skin: number, x: number, y: number, now: number): void {
    const { host } = this.l;
    if (Math.hypot(x - host.me.x, y - host.me.y) > SEEK_RANGE + 8 && !this.game) return;
    const who = seeker === host.myId() ? "You" : (host.nameOf(seeker) ?? host.skins[skin]?.name ?? "Somebody");
    if (phase === Seek.Count) {
      this.game = { seeker, phase, since: now, said: 0 };
      this.found = false;
      playSfx("schoolbell");
      host.toast(this.seeking ? "Eyes shut. Count to nine. No peeking." : `${who} is counting to nine. Get a leaf on your head and stand somewhere sensible.`, 5200);
      return;
    }
    const played = this.game !== null && (this.seeking || this.l.disguised() || this.found);
    if (phase === Seek.Go) {
      this.game = { seeker, phase, since: now, said: 9 };
      if (this.seeking) host.toast("Somebody here is not what they seem. Stand next to a thing and press X.", 4600);
      else if (this.l.disguised()) host.toast("Do not move. Moving is how people get found.", 3600);
      return;
    }
    this.game = null;
    if (phase === Seek.Off) {
      if (seeker === 0) host.toast("Everybody is busy just now. Ask again in a moment.", 3000);
      if (played) host.toast("Nobody was hiding. A very quick game.", 3000);
      return;
    }
    const e = host.entities().get(seeker);
    if (phase === Seek.Hidden) {
      if (e?.isNpc) {
        e.chatText = "I give up!! Come out, come out!";
        e.chatUntil = now + 4600;
      }
      playSfx("coin");
      if (this.l.disguised() && !this.found) {
        host.toast("Time! Nobody found you. You make a very convincing thing.", 5200);
        host.fireworks(host.me.x, host.me.y, 3);
      } else if (played) host.toast("Time! Somebody is still furniture.", 4200);
    } else if (played) host.toast(this.seeking ? "Everybody found. Mamizou marks you down as promising." : `${who} found everybody.`, 4200);
  }

  onTag(seeker: number, victim: number, now: number): void {
    const { host } = this.l;
    const e = host.entities().get(seeker);
    if (e?.isNpc) {
      e.chatText = "Found you!! Lanterns don't smell like people!";
      e.chatUntil = now + 3600;
    }
    this.l.hop(victim === host.myId() ? 0 : victim, now);
    playSfx("boing");
    if (victim === host.myId()) {
      this.found = true;
      this.l.leafOff();
      host.toast(`${host.nameOf(seeker) ?? "Somebody"} found you.`, 3600);
    } else if (seeker === host.myId()) host.toast(`Found ${host.nameOf(victim) ?? "somebody"}!`, 2800);
  }

  /** The seeker points at the nearest thing that might be somebody. */
  private point(now: number): void {
    if (now - this.pointedAt < 900) return;
    this.pointedAt = now;
    const { host } = this.l;
    let best = 2;
    let who = 0;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - host.me.x, e.y - host.me.y);
      if (e.isNpc || e.skinIdx < DISGUISE_BASE || d >= best) continue;
      best = d;
      who = e.id;
    }
    if (who) return host.send({ k: "tag", x: host.me.x, y: host.me.y, to: who });
    playSfx("step");
    host.toast(`${host.thing() ?? "Thin air"}. It really is.`, 1800);
  }

  label(): string | null {
    return this.seeking && this.game!.phase === Seek.Go ? "Found you!" : null;
  }

  use(now: number): boolean {
    if (this.label() === null) return false;
    this.point(now);
    return true;
  }

  /** The strip at the foot of the screen. */
  slip(now: number): string | null {
    const g = this.game;
    if (!g) return null;
    if (g.phase === Seek.Count) return this.seeking ? `${Math.min(9, 1 + Math.floor(((now - g.since) / COUNT_MS) * 9))}…` : null;
    if (!this.seeking && !this.l.disguised()) return null;
    return `${Math.max(0, Math.ceil((SEEK_MS - (now - g.since)) / 1000))} seconds left`;
  }

  // ── The parade ──

  private eveningTick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const minute = host.minute();
    const d = paradeAt(minute);
    if (d < 0 || !outdoors) {
      this.wasIn = false;
      return;
    }
    const day = host.day();
    const feast = isFeast(minute);
    const s = paradePoint(d);
    const near = Math.hypot(s.x - host.me.x, s.y - host.me.y);
    if (!feast && this.toldDay !== day) {
      this.toldDay = day;
      host.toast("Suika has left the shrine with a lantern and is going the long way round to Mystia's. Fall in behind.", 5600);
    }
    const inside = inParade(host.me.x, host.me.y, minute);
    if (inside && !this.wasIn && !feast) {
      playSfx("talk");
      host.toast("Suika: “Another one! Here, take a lantern. Do not ask what is in the gourd.”", 4200);
    }
    if (inside && feast && this.feastDay !== day) {
      this.feastDay = day;
      playSfx("gong");
      host.toast("Grilled lamprey for everybody. Mystia is singing. Suika is on her second gourd, and there are more of her than before.", 5600);
      host.hurry(12_000, "Lamprey");
    }
    this.wasIn = inside;
    if (near > 16) return;
    if (now >= this.chatter) {
      this.chatter = now + 3600 + Math.random() * 2600;
      const at = feast ? FEAST : paradePoint(d - PARADE_GAP * (1 + Math.floor(Math.random() * 6)));
      this.l.react(at.x, at.y, feast ? 5 : 1.6, 1, feast ? TABLE : MARCH, now);
    }
    if (feast && now >= this.rocket) {
      // By the clock, so that everybody looks up at once
      const beat = Math.floor((FEAST_END - minute) / 9);
      this.rocket = now + 5800;
      host.fireworks(FEAST.x + ((beat * 7) % 9) - 4, FEAST.y + 3 + ((beat * 5) % 3), beat % 4);
    }
  }

  tick(now: number, outdoors: boolean): void {
    this.eveningTick(now, outdoors);
    const g = this.game;
    if (!g) return;
    if (now - g.since > (g.phase === Seek.Count ? COUNT_MS : SEEK_MS) + 6000) {
      this.game = null;
      return;
    }
    if (g.phase !== Seek.Count) return;
    const n = Math.min(9, 1 + Math.floor(((now - g.since) / COUNT_MS) * 9));
    if (n <= g.said) return;
    g.said = n;
    const e = this.l.host.entities().get(g.seeker);
    if (!e) return;
    e.chatText = COUNTED[n - 1]!;
    e.chatUntil = now + 1500;
  }

  // ── Pictures ──

  private lanternRef(): SpriteRef {
    return (this.lantern ??= this.l.art(9, 19, (box) => {
      box(4, 0, 1, 5, "#5b3a22");
      box(2, 5, 5, 1, "#1c1420");
      box(1, 6, 7, 9, "#1c1420");
      box(0, 7, 9, 7, "#1c1420");
      box(2, 6, 5, 9, "#ef5a3c");
      box(1, 7, 7, 7, "#ef5a3c");
      box(3, 7, 3, 7, "#ffd98a");
      box(4, 8, 1, 5, "#fff6d6");
      box(1, 10, 7, 1, "#c23a2a");
      box(2, 15, 5, 1, "#1c1420");
      box(4, 16, 1, 3, "#d8a23a");
    }));
  }

  private stickRef(): SpriteRef {
    return (this.stick ??= this.l.art(16, 6, (box) => {
      box(0, 3, 16, 1, "#d9b382");
      box(3, 1, 10, 4, "#4a2414");
      box(4, 1, 8, 2, "#a3562a");
      box(5, 1, 2, 1, "#e6a45c");
      box(9, 1, 2, 1, "#e6a45c");
    }));
  }

  private carry(id: number, x: number, y: number, z: number, now: number): void {
    const sway = Math.sin(now * 0.004 + id) * 0.14;
    const k = this.l.sizeOf(id, now);
    this.l.board(this.lanternRef(), x + 0.36 * k, y - 0.02, z + 15 * k, 9 * k, 19 * k, sway);
    this.l.light(x + 0.36 * k, y, z + 13 * k);
  }

  collect(now: number): void {
    const { l } = this;
    const { host } = l;
    const minute = host.minute();
    const d = paradeAt(minute);
    if (d < 0) return;
    const s = paradePoint(d);
    if (Math.hypot(s.x - host.me.x, s.y - host.me.y) > 34) return;
    const feast = isFeast(minute);
    const t = now * 0.001;
    for (const e of host.entities().values()) if (!e.sitting && e.skinIdx < DISGUISE_BASE && inParade(e.x, e.y, minute)) this.carry(e.id, e.x, e.y, 0, now);
    if (inParade(host.me.x, host.me.y, minute) && !l.disguised()) {
      const me = l.where(0);
      if (me) this.carry(0, me.x, me.y, me.z, now);
    }
    l.standing(SUIKA, s.x, s.y, feast ? Math.abs(Math.sin(t * 5)) * 7 : 0, feast ? ((Math.floor(t * 1.6) % 4) as Dir) : s.dir, 1, !feast);
    this.carry(9, s.x, s.y, 0, now);
    // She is made of mist and comes in any number
    const small = feast ? 7 : 2;
    for (let i = 0; i < small; i++) {
      if (feast) {
        const a = t * 0.9 + (i / small) * Math.PI * 2;
        l.standing(SUIKA, s.x + Math.cos(a) * 1.9, s.y + Math.sin(a) * 1.15, Math.abs(Math.sin(t * 7 + i)) * 9, Math.sin(a) > 0 ? Dir.Right : Dir.Left, 0.45, true);
      } else {
        const p = paradePoint(d - 0.55 - i * 0.4);
        l.standing(SUIKA, p.x + (i ? 0.2 : -0.2), p.y, Math.abs(Math.sin(t * 8 + i)) * 5, p.dir, 0.42, true);
      }
    }
    if (feast) for (let i = 0; i < 6; i++) l.board(this.stickRef(), s.x + Math.cos(i * 1.05) * 2.8, s.y + Math.sin(i * 1.05) * 1.5, 10 + Math.sin(t * 2 + i) * 3, 16, 6, 0.3 * Math.sin(t + i));
  }
}
