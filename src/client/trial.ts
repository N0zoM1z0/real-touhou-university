/**
 * Eirin's clinical trial (`trial.ts`): four beakers, no labels, and hiccups that are catching. Who has drunk what is a
 * "dose" on the wire. Catching something is up to whoever catches it.
 */
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { DialogueOption } from "./dialogue";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const enum Dose {
  None = 0,
  Butterfly = 1,
  Ears = 2,
  Glow = 3,
  Hiccups = 4,
}

const LASTS = 150_000;
/** Once is enough for a while. */
const IMMUNE = 60_000;
const CATCHING = 1.7;
const BEAKERS = ["The blue one", "The green one", "The one that is fizzing", "The one that is looking at me"];
const SAID: Readonly<Record<number, string>> = {
  [Dose.Butterfly]: "You feel light. You feel *extremely* light. You are a butterfly. Eirin writes “as expected”.",
  [Dose.Ears]: "Your hearing improves enormously. So does your silhouette.",
  [Dose.Glow]: "You are now visible from the Mountain. Eirin asks you to stand by the filing cabinet for a moment.",
  [Dose.Hiccups]: "Hic. Eirin takes three steps back and writes “catching”. A good fright is said to cure it.",
};
const OVER: Readonly<Record<number, string>> = {
  [Dose.Butterfly]: "You are a person again. You dreamt you were. One of you did.",
  [Dose.Ears]: "The ears are gone. The world sounds a little further away.",
  [Dose.Glow]: "You go out.",
  [Dose.Hiccups]: "…No. No, it has stopped.",
};
const HIC = ["Hic!", "Hic.", "…hic!", "HIC!", "Hic! Excuse me."];

interface Patient {
  kind: Dose;
  until: number;
  next: number;
  n: number;
}

export class Trial {
  /** 0 is us. Residents catch things too, in the eyes of whoever is watching. */
  private readonly ward = new Map<number, Patient>();
  private readonly well = new Map<number, number>();

  constructor(private readonly l: PartyLender & { lift(id: number, now: number): number }) {}

  private wingRef: SpriteRef | null = null;
  private get wing(): SpriteRef {
    return (this.wingRef ??= this.l.art(24, 20, (box) => {
      for (const s of [0, 1]) {
        const m = (x: number, w: number) => (s ? 24 - x - w : x);
        for (let y = 0; y < 11; y++) {
          const w = Math.round(Math.sin(((y + 1) / 12) * Math.PI) * 9) + 1;
          box(m(11 - w, w), y, w, 1, "#241c48");
          if (w > 3) box(m(12 - w, w - 2), y, w - 2, 1, y < 5 ? "#8a6cf0" : "#5ec8f0");
        }
        for (let y = 0; y < 8; y++) {
          const w = Math.round(Math.sin(((y + 1) / 9) * Math.PI) * 6) + 1;
          box(m(11 - w, w), 10 + y, w, 1, "#241c48");
          if (w > 3) box(m(12 - w, w - 2), 10 + y, w - 2, 1, "#f0a0d8");
        }
        box(m(4, 2), 4, 2, 2, "#fff6c0");
      }
      box(11, 3, 2, 14, "#241c48");
    }));
  }
  private earRef: SpriteRef | null = null;
  private get ear(): SpriteRef {
    return (this.earRef ??= this.l.art(7, 17, (box) => {
      box(1, 1, 5, 15, "#3a2c44");
      box(2, 0, 3, 17, "#3a2c44");
      box(2, 1, 3, 15, "#fbf6f0");
      box(3, 3, 1, 11, "#f0a8b8");
    }));
  }
  private haloRef: SpriteRef | null = null;
  private get halo(): SpriteRef {
    return (this.haloRef ??= this.l.art(48, 48, (box) => {
      for (let y = 0; y < 48; y += 2) for (let x = 0; x < 48; x += 2) {
        const d = Math.hypot(x - 23, y - 23) / 24;
        if (d < 1) box(x, y, 2, 2, `rgba(170,255,140,${(0.42 * (1 - d) ** 1.4).toFixed(3)})`);
      }
    }));
  }

  options(): DialogueOption[] {
    const { host } = this.l;
    const has = this.ward.get(0);
    return [
      ...BEAKERS.map((prompt, i) => ({
        prompt,
        answer: "",
        // Nobody is told, but it is not the same from day to day
        onSelect: () => {
          const kind = 1 + ((i * 3 + host.day()) % 4);
          this.take(kind, performance.now());
          host.toast(SAID[kind]!, 5200);
          host.note("beaker");
        },
      })),
      ...(has ? [{ prompt: "I would like to stop now", answer: "", onSelect: () => this.end(0, performance.now()) }] : []),
      { prompt: "Is it safe?", answer: "“It is *informative*. Side effects last a few minutes. Side effects are the point.”" },
    ];
  }

  private take(kind: Dose, now: number): void {
    const { host } = this.l;
    host.send({ k: "dose", x: host.me.x, y: host.me.y, a: kind });
    this.dose(0, kind, now, LASTS);
    playSfx("splash");
  }

  private dose(id: number, kind: Dose, now: number, ms: number): void {
    if (this.ward.size > 40 && id !== 0) return;
    this.ward.set(id, { kind, until: now + ms, next: now + 1800 + ((id * 613) % 1700), n: 0 });
  }

  private end(id: number, now: number): void {
    const p = this.ward.get(id);
    if (!p) return;
    this.ward.delete(id);
    this.well.set(id, now + IMMUNE);
    if (id !== 0) return;
    this.l.host.send({ k: "dose", x: this.l.host.me.x, y: this.l.host.me.y, a: 0 });
    this.l.host.toast(OVER[p.kind]!, 3200);
  }

  on(ev: ToyEvent, now: number): void {
    if (ev.id === this.l.host.myId()) return;
    if (!ev.a) this.ward.delete(ev.id);
    else this.dose(ev.id, Math.min(4, ev.a) as Dose, now, LASTS);
  }

  /** A fright is the only known cure. `of` is what it was a dose of. */
  fright(id: number, now: number, of: string): void {
    const p = this.ward.get(id);
    if (p?.kind !== Dose.Hiccups) return;
    this.end(id, now);
    if (id === 0) this.l.host.toast(`Cured. Eirin will want to know the dose of ${of}.`, 3600);
  }

  alpha(id: number): number {
    return this.ward.size > 0 && this.ward.get(id)?.kind === Dose.Butterfly ? 0 : 1;
  }

  tick(now: number): void {
    const { host } = this.l;
    for (const [id, p] of this.ward) {
      if (now > p.until) {
        this.end(id, now);
        continue;
      }
      if (p.kind !== Dose.Hiccups || now < p.next) continue;
      const at = this.l.where(id);
      if (!at) {
        this.ward.delete(id);
        continue;
      }
      p.n++;
      p.next = now + 3600 + ((id * 977 + p.n * 1361) % 3800);
      this.l.hop(id, now);
      const near = Math.hypot(at.x - host.me.x, at.y - host.me.y);
      if (near < 9) playSfx("boing");
      const line = HIC[(id + p.n) % HIC.length]!;
      const e = host.entities().get(id);
      if (id === 0) host.say(line, 1300);
      else if (e && now > e.chatUntil) {
        e.chatText = line;
        e.chatUntil = now + 1300;
      }
      if (id !== 0 && near < CATCHING && !this.ward.has(0) && now > (this.well.get(0) ?? 0)) {
        this.take(Dose.Hiccups, now);
        host.toast("Hic. Oh no. It is catching.", 3400);
      }
      for (const o of host.entities().values()) {
        if (!o.isNpc || this.ward.has(o.id) || now < (this.well.get(o.id) ?? 0) || Math.hypot(o.x - at.x, o.y - at.y) > CATCHING) continue;
        this.dose(o.id, Dose.Hiccups, now, 45_000);
      }
    }
    if (this.well.size > 80) this.well.clear();
  }

  collect(now: number): void {
    const t = now * 0.001;
    for (const [id, p] of this.ward) {
      if (p.kind === Dose.Hiccups) continue;
      const at = this.l.where(id);
      if (!at) continue;
      const z = at.z + this.l.lift(id, now);
      const k = this.l.sizeOf(id, now);
      const e = id ? this.l.host.entities().get(id) : null;
      const y = at.y - 0.03;
      if (p.kind === Dose.Butterfly) {
        const flap = 0.25 + 0.75 * Math.abs(Math.sin(t * 9 + id));
        this.l.board(this.wing, at.x + Math.sin(t * 2.1 + id) * 0.16, y, z + 24 + Math.sin(t * 3.3 + id) * 7, 24 * flap * k, 20 * k, Math.sin(t * 2.1 + id) * 0.25);
      } else if (p.kind === Dose.Ears) {
        const moving = e ? e.moving : this.l.host.me.moving;
        const dir = e ? e.dir : this.l.host.me.dir;
        const flop = moving ? Math.sin(t * 13) * 0.16 : Math.sin(t * 1.3 + id) * 0.05;
        const apart = dir === Dir.Left || dir === Dir.Right ? 2.5 : 5;
        for (const s of [-1, 1]) this.l.board(this.ear, at.x + (s * apart * k) / 32, y, z + 38 * k, 7 * k, 17 * k, s * 0.14 + flop);
      } else {
        const pulse = 1 + Math.sin(t * 2.6) * 0.08;
        this.l.board(this.halo, at.x, y, z + 16 * k, 58 * k * pulse, 58 * k * pulse);
        this.l.light(at.x, at.y, z + 16);
        this.l.light(at.x, at.y, z + 22);
      }
    }
  }
}
