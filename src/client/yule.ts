/**
 * Christmas on campus (`shared/yule.ts`), three days a year: the snow globe we are all in, a turtle with the beard for
 * it, and Marisa's one honest night.
 */
import { nightAmount } from "../shared/campus_clock";
import { hash } from "../shared/field";
import { tumble } from "../shared/ram";
import { Season, seasonNow } from "../shared/season";
import { springAt } from "../shared/spring";
import { JIZO } from "../shared/strays";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { dropSec, FALL_SEC, givingBack, GLOBE, GLOBE_REACH, PARCEL_REACH, PARCELS, SETTLE_MS, sleighAt, Yule } from "../shared/yule";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { Globe, goods, hat, lights, parcel, sleigh } from "./yule_art";
import { GlobeSky, GONE, GRIP, TOLD } from "./yule_sky";

const SNOW_MS = 75_000;
/** Pixels over the ground. */
const HEIGHT = 72;
const HOME_SEC = 5;
/** Tiles before whatever it is hung on. Less, and it is behind it. */
const FRONT = 0.1;

const SHAKEN = ["WHO is doing that?!", "Hold on to something! Not me!", "My TEA!", "The sky has THUMBS.", "Again! AGAIN!", "I knew it. I knew we were in something.", "Down is over there now!", "Is this in the syllabus?"];
const BACK = ["It is BACK. I had already bought another one.", "It came home by itself. Good… thing?", "Eleven years! It has not even been dusted."];
const REINS = ["Coming through, ze!", "Whose was this again?", "Faster, Genjii. No? No. All right.", "I SAID I would give it back when I died. This is early!", "One night only!", "Is that the right house? It has a door. Good enough."];
const TAGS = [
  "“To Alice, who I am fairly sure lives here. — M.” It is one of Alice's dolls. It gets out, bows, and walks home.",
  "“For the kappa. Fixed nothing with it. — M.” It is Nitori's good spanner. It has been to the library before, and knows a short cut.",
  "“Patchouli: finished it. — M.” The bookmark is on page four. The book flaps off north-west, at great speed.",
  "“Eirin, I took this and then I didn't take it. — M.” The bottle hops away to the clinic. It says to keep upright.",
  "“Reimu. We are even. — M.” It is five yen. It rolls off to the shrine on its edge, and people get out of its way.",
  "“Kourin, I only borrowed the pot. The tea was a present. — M.” The teapot sets off for Kourindou. It is still warm.",
];

/** What they have to say about it. */
const LINES: Readonly<Record<string, string>> = {
  reimu: "This is a shrine. We do not do Christmas. …Is that cake?",
  marisa: "I'm giving it all back tonight. One night only, ze.",
  yukari: "Please do not tap on the glass. It frightens them.",
  keine: "Strictly speaking, this is a history lesson. Strictly speaking, nobody is listening.",
  patchouli: "If a book of mine should turn up on a doorstep, I was never worried.",
  eirin: "One of these is medicine and one is peppermint. They have the same stripes. That was an oversight.",
  nitori: "All the lights are on one wire. If one goes out, touch NOTHING.",
  aya: "EXTRA! Elderly turtle seen on forty rooftops! He declined to comment, slowly.",
  sakuya: "I have wrapped four hundred presents. It took no time at all.",
  remilia: "He may walk into any house without being asked? ANY house? Who does one speak to about that?",
  flandre: "Every year I ask for something that doesn't break. So far, none of them.",
  cirno: "I told him I was good. I told him NINE times.",
  alice: "I am not waiting for anybody. The table is always laid for two.",
  youmu: "I cut the cake. And the table. I have apologised to the table.",
  yuyuko: "There is a cake that is a log! So I have been trying the logs.",
  reisen: "The antlers are not mine. The ears are. Please stop pulling to check.",
  kaguya: "I asked five people for presents once. It spoiled it for everybody.",
  mokou: "Thirteen hundred of these. The strawberries are new.",
  sanae: "In the outside world one has this with fried chicken! …Why is Mystia looking at me?",
  suwako: "Snow in a glass ball. I remember when it was mountains in a glass ball.",
  akyuu: "I have written “white Christmas” in the chronicle. Somebody had better see to it.",
  kosuzu: "The tag says “do not open until the 25th”. It is a book. It is GROWLING.",
  rinnosuke: "It is called a snow globe. Its use is to keep a place in. I have not worked out from which side.",
  mystia: "No. We do not do the chicken. Not today. ESPECIALLY not today.",
  meiling: "Nobody came past me. There is a present in my hat, but nobody came past me.",
  ran: "I have worked out his route. It cannot be done in one night. It can be done by one turtle in sixty-four seconds.",
  chen: "They said he comes down the chimney. I have been watching the chimney since NOVEMBER.",
  koishi: "I queued for him all day. He gave mine to the person behind me.",
  wriggle: "Everyone sings about the bells. Nobody sings about the moths round the lights.",
  yuuka: "They have cut down a tree and put it in a pot. I should like to know who. I am in no hurry.",
};

interface Homing {
  i: number;
  at: number;
}

export class YuleView implements Outing {
  readonly solids: Solid[] = [];
  private readonly sky: GlobeSky;
  private readonly globe: Globe;
  private readonly hat: SpriteRef;
  private readonly crown: SpriteRef;
  private readonly strings: readonly [SpriteRef, SpriteRef];
  private readonly boxes: SpriteRef[];
  private readonly things: SpriteRef[];
  private readonly team: Array<SpriteRef | null> = [null, null];
  private shake: { id: number; look: string; way: number; at: number; done: number } | null = null;
  private readyAt = 0;
  private snowUntil = 0;
  private night = -1;
  private gone = 0;
  private readonly homing: Homing[] = [];
  private seen = false;
  private heardNight = -1;
  private jingleAt = 0;
  private spokeAt = 0;
  private readonly spoken = new Set<string>();

  constructor(private readonly l: OutingLender) {
    this.sky = new GlobeSky(l);
    this.globe = new Globe(l);
    this.hat = hat(l, 17);
    this.crown = hat(l, 24);
    this.strings = [lights(l, 0), lights(l, 1)];
    this.boxes = PARCELS.map((_, i) => parcel(l, i));
    this.things = PARCELS.map((_, i) => goods(l, i));
  }

  private far(p: { x: number; y: number }): number {
    const { me } = this.l.host;
    return Math.hypot(me.x - p.x, me.y - p.y);
  }

  private get today(): boolean {
    return seasonNow() === Season.Christmas;
  }

  /** The parcel at our feet, or -1. */
  private get here(): number {
    const g = this.today ? givingBack(this.l.host.clockSec(performance.now())) : null;
    if (!g || g.night !== this.night) return -1;
    return PARCELS.findIndex((p, i) => !(this.gone & (1 << i)) && g.sec > dropSec(i) + FALL_SEC && this.far(p) <= PARCEL_REACH);
  }

  private get atGlobe(): boolean {
    return this.today && this.far(GLOBE) <= GLOBE_REACH;
  }

  label(): string | null {
    const { host } = this.l;
    if (host.room() !== "outside" || !host.free()) return null;
    if (this.here >= 0) return "Read the tag";
    return this.atGlobe && performance.now() >= this.readyAt ? "Shake it" : null;
  }

  use(): boolean {
    const { host } = this.l;
    const i = this.here;
    if (i >= 0) host.send({ k: "yule", x: host.me.x, y: host.me.y, a: Yule.Open, to: i });
    else host.send({ k: "yule", x: host.me.x, y: host.me.y, a: Yule.Shake });
    return true;
  }

  slip(now: number): string | null {
    return this.atGlobe && this.l.host.room() === "outside" && !this.shake && now < this.readyAt ? "The snow has not settled yet" : null;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const clock = host.clockSec(now), at = ev.at ?? clock;
    if (ev.a === Yule.Shake) {
      this.readyAt = now + SETTLE_MS;
      if (clock - at > 2) return;
      const look = ev.id === 0 ? "characters/yukari.png" : lookSprite(host.skins, ev.skin);
      this.shake = { id: ev.id, look, way: ev.to ? 1 : -1, at, done: 0 };
      return;
    }
    this.night = givingBack(clock)?.night ?? -1;
    this.gone = ev.tx ?? 0;
    const p = PARCELS[ev.to ?? -1];
    if (ev.a !== Yule.Open || !p) return;
    this.homing.push({ i: ev.to!, at });
    if (host.room() !== "outside" || this.far(p) > 9) return;
    playSfx("stamp");
    host.toast(TAGS[ev.to!]!, 7500);
    if (ev.id === host.myId()) host.note("globe");
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    this.world(clock, now, outdoors);
    this.weather(clock, now);
    if (!this.today) return;
    const g = givingBack(clock);
    if ((g?.night ?? -1) !== this.night) {
      if (!g && outdoors && this.night >= 0) this.morning();
      this.night = g?.night ?? -1;
      this.gone = 0;
    }
    if (!outdoors) return;
    if (this.far(GLOBE) < 16) this.globe.tick(now, this.shake && clock > this.shake.at ? this.sky.face : null, this.stirred(now));
    if (this.atGlobe && !this.seen) {
      this.seen = true;
      host.toast("A snow globe. There is a campus in it, and in the middle of the campus somebody very small is looking at a snow globe.", 7000);
    }
    if (g) this.follow(g, now);
    this.chat(now);
  }

  private stirred(now: number): number {
    return Math.max(0, Math.min(1, (this.readyAt - now) / SETTLE_MS));
  }

  // ── Somebody picks it up ──

  private world(clock: number, now: number, outdoors: boolean): void {
    const q = this.shake;
    if (!q) return;
    const s = clock - q.at;
    if (s < 0) return;
    if (!outdoors || s >= GONE) {
      this.sky.hide();
      if (s >= GONE) this.shake = null;
      if (s >= GRIP && q.done === 0) this.snowUntil = now + SNOW_MS;
      q.done = 9;
      return;
    }
    this.sky.draw(s, q.look, q.way, now);
    if (q.done === 0) {
      q.done = 1;
      playSfx("land");
    }
    if (q.done === 4 && s > TOLD) {
      q.done = 5;
      this.name(q.id);
    }
    // To one side, to the other, and back
    const beats = [GRIP + 0.2, GRIP + 0.75, GRIP + 1.3];
    if (q.done > 3 || s < beats[q.done - 1]!) return;
    if (q.done === 1) {
      this.snowUntil = now + SNOW_MS;
      this.tip(q, now);
    }
    playSfx(q.done === 1 ? "boing" : "land", q.done === 1 ? 1 : 0.6);
    const { me } = this.l.host;
    for (const e of this.l.host.entities().values()) if (!e.sitting && Math.hypot(e.x - me.x, e.y - me.y) < 16) this.l.hop(e.id, now);
    if (q.done === 1) this.l.react(me.x, me.y, 12, 4, SHAKEN, now);
    q.done++;
  }

  private name(id: number): void {
    const { host } = this.l;
    if (id === 0) host.toast("Those were hands, on the sky. Yukari: “So THAT is where I put you all.”", 6000);
    else if (id === host.myId()) {
      host.note("globe");
      host.toast("Those were hands, on the sky. You know those hands. They are holding this.", 6000);
    } else host.toast(`Those were hands, on the sky, and they were ${host.nameOf(id) ?? "somebody"}'s.`, 5000);
  }

  /** The ground is not where it was. Two or three steps, whichever way it went. */
  private tip(q: { way: number }, now: number): void {
    const { host } = this.l;
    const { me } = host;
    this.l.jolt();
    if (!host.free() || !host.onFoot() || host.carried() || host.transport.isActive()) return this.l.hop(0, now);
    const to = tumble(me.x, me.y, q.way, 0, 3, (x, y) => host.isFree(x, y)) ?? tumble(me.x, me.y, -q.way, 0, 2, (x, y) => host.isFree(x, y));
    if (to) host.transport.throwPlayer(Flight.Kick, me.x, me.y, to.x, to.y, host.grid, now, [], "Please do not shake the students.");
    else this.l.hop(0, now);
  }

  /** It comes down for a while. If spring has been stolen as well, it was snowing already. */
  private weather(clock: number, now: number): void {
    if (this.snowUntil === 0 || springAt(clock) !== null) return;
    if (now < this.snowUntil) return this.l.host.weather(true);
    this.snowUntil = 0;
    this.l.host.weather(false);
  }

  // ── One night only ──

  private follow(g: { night: number; sec: number }, now: number): void {
    const { host } = this.l;
    if (this.heardNight !== g.night && g.sec < 12) {
      this.heardNight = g.night;
      host.toast("Something is jingling in the west. It is coming this way, quite slowly.", 5200);
    }
    const at = sleighAt(g.sec);
    if (!at || now < this.jingleAt) return;
    const d = this.far(at);
    this.jingleAt = now + 520;
    if (d < 20) playSfx("coin", 0.3 * (1 - d / 20));
  }

  private morning(): void {
    const all = (1 << PARCELS.length) - 1;
    if (this.gone !== all && this.gone !== 0) this.l.host.toast("Marisa has been round for the ones nobody opened. She did say one night.", 5200);
  }

  // ── Everybody has something to say ──

  private chat(now: number): void {
    if (now < this.spokeAt || this.shake) return;
    this.spokeAt = now + 2500;
    const { host } = this.l;
    for (const e of host.entities().values()) {
      const who = e.isNpc ? (host.skins[e.skinIdx]?.id ?? "") : "";
      const line = LINES[who];
      if (!line || this.spoken.has(who) || e.talking || now < e.chatUntil || this.far(e) > 5.5) continue;
      this.spoken.add(who);
      e.chatText = line;
      e.chatUntil = now + 5600;
      this.spokeAt = now + 11_000;
      return;
    }
    // They have all said it. In a while they will have forgotten that they did
    if (this.spoken.size > 12) this.spoken.clear();
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const clock = host.clockSec(now);
    this.goHome(clock, now);
    if (!this.today) return;
    const dark = nightAmount(host.minute()) > 0.3;
    if (this.far(GLOBE) < 30) {
      const jig = this.shake && clock > this.shake.at + 0.5 && clock < this.shake.at + 3 ? Math.sin(now / 45) : 0;
      this.solids.push({ ref: this.globe.ref, x: GLOBE.x + jig * 0.08, y: GLOBE.y, z: 30 + Math.abs(jig) * 4, w: 50, h: 60, rot: jig * 0.16 });
      if (dark) this.l.light(GLOBE.x, GLOBE.y, 34);
    }
    this.dress(now, dark);
    const g = givingBack(clock);
    if (g) this.deliver(g.sec, now);
  }

  private dress(now: number, dark: boolean): void {
    for (let i = 0; i < JIZO.length; i++) {
      const at = this.l.jizo(i);
      if (this.far(at) < 30) this.solids.push({ ref: this.hat, x: at.x + 0.04, y: at.y - FRONT, z: at.z + 48, w: this.hat.w, h: this.hat.h, rot: 0, bare: true });
    }
    for (const e of this.l.host.things()) {
      if (this.far(e) > 26) continue;
      if (e.sprite === "touhou/dragon_statue.png") this.solids.push({ ref: this.crown, x: e.x, y: e.y - FRONT, z: 121, w: this.crown.w, h: this.crown.h, rot: -0.06, bare: true });
      if (e.sprite !== "touhou/props/cedar_tree.png") continue;
      this.solids.push({ ref: this.strings[Math.floor(now / 700 + hash(e.x, e.y) * 2) & 1]!, x: e.x, y: e.y - FRONT, z: 43, w: 49, h: 84, rot: 0, bare: true });
      if (dark) this.l.light(e.x, e.y, 46);
    }
  }

  private deliver(sec: number, now: number): void {
    PARCELS.forEach((p, i) => {
      const s = sec - dropSec(i);
      if (s < 0 || this.gone & (1 << i) || this.far(p) > 30) return;
      const u = Math.min(1, s / FALL_SEC);
      const z = (1 - u * u) * HEIGHT + (u === 1 && s < FALL_SEC + 0.4 ? Math.sin(((s - FALL_SEC) / 0.4) * Math.PI) * 10 : 0);
      this.solids.push({ ref: this.boxes[i]!, x: p.x, y: p.y, z: 11 + z, w: 22, h: 22, rot: u < 1 ? s * 5 : 0 });
    });
    const at = sleighAt(sec);
    if (!at || this.far(at) > 34) return;
    const foot = Math.floor(now / 340) & 1;
    const ref = (this.team[foot] ??= sleigh(this.l, foot));
    // Nobody up there is holding on, either
    const jig = this.shake && this.shake.done > 1 ? Math.sin(now / 90) * 0.35 : 0;
    const z = HEIGHT + 30 + Math.sin(now / 520) * 6;
    if (ref) this.l.board(ref, at.x, at.y, z, ref.w * 1.25, ref.h * 1.25, Math.sin(now / 700) * 0.04 + jig);
    this.l.light(at.x + 2.2, at.y, z);
    if (this.far(at) < 11 && Math.floor(sec) % 7 < 3) this.l.words(REINS[Math.floor(sec / 7) % REINS.length]!, at.x, at.y, z + 44);
  }

  /** Everything knows its own way. */
  private goHome(clock: number, now: number): void {
    for (let k = this.homing.length - 1; k >= 0; k--) {
      const h = this.homing[k]!, p = PARCELS[h.i]!, s = clock - h.at;
      if (s > HOME_SEC + 1) {
        this.homing.splice(k, 1);
        if (this.far({ x: p.hx, y: p.hy }) < 10) this.l.react(p.hx, p.hy, 6, 1, BACK, now);
        continue;
      }
      // Up, a look round, and off
      const u = Math.max(0, (s - 1.4) / (HOME_SEC - 0.4)), v = u * u;
      const x = p.x + (p.hx - p.x) * v, y = p.y + (p.hy - p.y) * v;
      if (this.far({ x, y }) > 30) continue;
      const z = 12 + Math.abs(Math.sin(s * 7)) * 14 + Math.sin(Math.min(1, u) * Math.PI) * 60;
      this.solids.push({ ref: this.things[h.i]!, x, y, z, w: 27, h: 27, rot: u > 0 ? Math.sin(s * 9) * 0.4 : 0 });
      this.l.light(x, y, z);
    }
  }
}
