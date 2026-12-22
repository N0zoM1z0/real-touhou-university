/**
 * Original campus score, synthesised live: no audio files.
 *
 * Every district shares one tempo and one eight-bar progression, so their melodies can overlap. Walking towards a
 * border blends the neighbour in, and the hour decides how much of the band is awake. Loaded when BGM is switched on.
 */
import { getSharedAudioContext, setMusicActive } from "./sfx";

export const BPM = 88;
const EIGHTH = 60 / BPM / 2;
const BARS = 8;
/** VI VII i i / VI VII III V in A minor, as MIDI roots. */
export const ROOTS: ReadonlyArray<number> = [53, 55, 57, 57, 53, 55, 60, 52];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const REST = 99;
const HOLD = 98;

export type Voice = "flute" | "koto" | "box" | "chip" | "pluck" | "brass";

export interface Theme {
  district: string;
  voice: Voice;
  octave: number;
  /** Phrases in scale steps above the chord root, eight eighths each */
  phrases: Readonly<Record<"a" | "b" | "c" | "d", ReadonlyArray<number>>>;
  /** Broken-chord pattern, in the same steps */
  arp: ReadonlyArray<number>;
}

const _ = REST;
const H = HOLD;
/** Evens out how loud each instrument comes across. */
const TRIM: Record<Voice, number> = { flute: 0.78, koto: 1, box: 1, chip: 1, pluck: 1.15, brass: 1.35 };
const FORM = ["a", "b", "a", "c", "a", "b", "d", "c"] as const;

export const THEMES: ReadonlyArray<Theme> = [
  // Shrine: long breaths, falling at the end like a bow
  { district: "Hakurei Gate & Shrine Sanctuary", voice: "flute", octave: 12, phrases: { a: [4, H, H, 7, 6, H, 4, H], b: [4, H, 2, 4, 6, H, H, _], c: [7, H, 6, 4, 2, H, 0, H], d: [7, 8, 9, H, 7, H, 6, H] }, arp: [0, _, 4, _, 7, _, 4, _] },
  // Village: a busy street, off-beat and cheerful
  { district: "Human Village & History Quarter", voice: "koto", octave: 12, phrases: { a: [0, 2, 4, _, 4, 2, 4, 7], b: [6, 4, 2, _, 2, 4, 2, 0], c: [4, _, 2, 0, _, 2, 0, _], d: [7, 7, 9, 7, _, 6, 4, 2] }, arp: [0, 4, _, 4, 2, 4, _, 4] },
  // Lake: a music box with one note missing
  { district: "Misty Lake & Forest of Magic", voice: "box", octave: 24, phrases: { a: [0, _, 4, _, 2, _, 7, _], b: [6, _, 4, _, 2, _, _, _], c: [4, _, 2, _, 0, _, _, 4], d: [7, _, 9, _, 8, _, 4, _] }, arp: [0, 4, 7, 4, 9, 7, 4, 7] },
  // Hall: ceremony, slightly out of joint
  { district: "Boundary Hall & Phantasm Mist", voice: "brass", octave: 0, phrases: { a: [4, H, 4, 5, 4, H, 2, H], b: [0, H, 2, 4, 6, H, H, H], c: [4, H, 2, H, 0, H, H, _], d: [7, H, 6, 7, 9, H, 7, H] }, arp: [0, _, _, 4, _, _, 7, _] },
  // Mountain: machinery and wind, always climbing
  { district: "Youkai Mountain & Genbu Ravine", voice: "chip", octave: 12, phrases: { a: [0, 0, 4, 0, 6, 4, 2, 4], b: [2, 2, 6, 2, 7, 6, 4, 2], c: [4, 6, 7, 6, 4, 2, 0, _], d: [7, 9, 11, 9, 7, 6, 4, 6] }, arp: [0, 7, 4, 7, 0, 7, 4, 7] },
  // Bamboo: few notes, plenty of room to get lost
  { district: "Bamboo Forest of the Lost & Eientei", voice: "pluck", octave: 0, phrases: { a: [0, _, _, 4, _, 3, _, _], b: [4, _, _, _, 7, _, 6, _], c: [2, _, 0, _, _, _, _, _], d: [7, _, _, 9, _, 7, _, 4] }, arp: [0, _, _, _, 4, _, _, _] },
];

/** MIDI note `step` scale steps above the root of `bar`. The dominant chord gets its leading note. */
export function pitch(bar: number, step: number): number {
  const root = ROOTS[bar % BARS]!;
  const degree = MINOR.indexOf((((root - 57) % 12) + 12) % 12);
  const total = degree + step;
  const midi = root - MINOR[degree]! + Math.floor(total / 7) * 12 + MINOR[total % 7]!;
  return bar % BARS === 7 && midi % 12 === 7 ? midi + 1 : midi;
}

export interface Hour {
  lead: number;
  arp: number;
  pad: number;
  bass: number;
  drum: number;
  cutoff: number;
}

/** How the band plays through the campus day. */
export function hourMix(minute: number): Hour {
  if (minute < 360) return { lead: 0, arp: 0.5, pad: 0.75, bass: 0.2, drum: 0, cutoff: 900 };
  if (minute < 510) return { lead: 0.8, arp: 0.6, pad: 0.7, bass: 0.5, drum: 0, cutoff: 2600 };
  if (minute < 900) return { lead: 0.9, arp: 0.8, pad: 0.5, bass: 0.85, drum: 0.5, cutoff: 3800 };
  if (minute < 1080) return { lead: 1, arp: 1, pad: 0.5, bass: 1, drum: 0.85, cutoff: 4400 };
  if (minute < 1260) return { lead: 0.9, arp: 0.55, pad: 0.9, bass: 0.7, drum: 0.3, cutoff: 2200 };
  return { lead: 0.6, arp: 0.6, pad: 1, bass: 0.4, drum: 0, cutoff: 1500 };
}

export interface Area {
  name: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const BLEND_TILES = 6;

/** Share of each theme at a spot: 1 deep inside a district, blending over the last few tiles. Sums to 1. */
export function districtBlend(areas: ReadonlyArray<Area>, x: number, y: number): number[] {
  const raw = THEMES.map((t) => {
    const a = areas.find((q) => q.name === t.district);
    if (!a) return 0;
    const d = Math.hypot(Math.max(a.x1 - x, 0, x - a.x2), Math.max(a.y1 - y, 0, y - a.y2));
    return Math.max(0, 1 - d / BLEND_TILES) ** 2;
  });
  const sum = raw.reduce((p, q) => p + q, 0);
  if (sum === 0) return THEMES.map((_t, i) => (i === 0 ? 1 : 0));
  return raw.map((v) => v / sum);
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export class CampusMusic {
  private readonly master: GainNode;
  private readonly tone: BiquadFilterNode;
  private readonly send: GainNode;
  private readonly leads: GainNode[];
  private readonly arps: GainNode[];
  private readonly pad: GainNode;
  private readonly bass: GainNode;
  private readonly drum: GainNode;
  private noise: AudioBuffer | null = null;
  private weights = THEMES.map(() => 0);
  private mix: Hour = hourMix(480);
  private step = 0;
  private nextAt = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private wanted = false;
  private ducked = false;

  constructor(private readonly ac: BaseAudioContext) {
    const gain = (v: number, to: AudioNode) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
    this.master = gain(0, ac.destination);
    this.tone = ac.createBiquadFilter();
    this.tone.type = "lowpass";
    this.tone.frequency.value = 2600;
    this.tone.connect(this.master);
    // One shared dotted-eighth echo gives every instrument the same room
    const echo = ac.createDelay(1);
    echo.delayTime.value = EIGHTH * 1.5;
    const back = gain(0.3, echo);
    echo.connect(back);
    echo.connect(this.tone);
    this.send = gain(0.3, echo);
    this.leads = THEMES.map(() => { const g = gain(0, this.tone); g.connect(this.send); return g; });
    this.arps = THEMES.map(() => { const g = gain(0, this.tone); g.connect(this.send); return g; });
    this.pad = gain(0, this.tone);
    this.bass = gain(0, this.tone);
    this.drum = gain(0, this.tone);
  }

  static create(): CampusMusic | null {
    const ac = getSharedAudioContext();
    return ac ? new CampusMusic(ac) : null;
  }

  setEnabled(on: boolean): void {
    this.wanted = on;
    this.apply();
  }

  /** Something else is playing: the jukebox, or nobody is listening. */
  setDucked(on: boolean): void {
    if (this.ducked === on) return;
    this.ducked = on;
    this.apply();
  }

  private apply(): void {
    const play = this.wanted && !this.ducked;
    this.master.gain.setTargetAtTime(play ? 0.85 : 0, this.ac.currentTime, play ? 0.8 : 0.25);
    setMusicActive(play);
    if (play && this.timer === null) {
      this.nextAt = this.ac.currentTime + 0.1;
      this.timer = setInterval(() => this.schedule(this.ac.currentTime + 0.35), 120);
    } else if (!play && this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  /** Follow the player. Cheap enough to call a few times a second. */
  follow(weights: ReadonlyArray<number>, minute: number, indoors: boolean, battle: boolean): void {
    const m = hourMix(battle ? 960 : minute);
    // Indoors the band is heard through the wall
    this.mix = indoors && !battle ? { ...m, lead: m.lead * 0.35, arp: m.arp * 0.6, drum: 0, cutoff: 750 } : m;
    this.weights = [...weights];
    const t = this.ac.currentTime;
    const to = (p: AudioParam, v: number) => p.setTargetAtTime(v, t, 0.9);
    this.leads.forEach((g, i) => to(g.gain, this.mix.lead * weights[i]! * TRIM[THEMES[i]!.voice] * 0.2));
    this.arps.forEach((g, i) => to(g.gain, this.mix.arp * weights[i]! * 0.09));
    to(this.pad.gain, this.mix.pad * 0.075);
    to(this.bass.gain, this.mix.bass * 0.2);
    to(this.drum.gain, this.mix.drum * (battle ? 0.22 : 0.12));
    to(this.tone.frequency, this.mix.cutoff);
  }

  /** Queue everything due before `until` (seconds on the audio clock). */
  schedule(until: number): void {
    // After a long sleep, rejoin the beat instead of playing the backlog at once
    if (this.nextAt < this.ac.currentTime - 0.5) this.nextAt = this.ac.currentTime + 0.05;
    while (this.nextAt < until) {
      this.beat(this.nextAt, this.step);
      this.nextAt += EIGHTH;
      this.step = (this.step + 1) % (BARS * 8);
    }
  }

  private beat(at: number, step: number): void {
    const bar = Math.floor(step / 8);
    const e = step % 8;
    THEMES.forEach((th, i) => {
      if (this.weights[i]! < 0.03) return;
      const phrase = th.phrases[FORM[bar]!];
      const n = phrase[e]!;
      if (n < HOLD && this.mix.lead > 0) {
        let len = 1;
        while (e + len < 8 && phrase[e + len] === HOLD) len++;
        this.play(th.voice, pitch(bar, n) + th.octave, at, len * EIGHTH, this.leads[i]!);
      }
      const a = th.arp[e]!;
      if (a < HOLD && this.mix.arp > 0) this.play("box", pitch(bar, a) + 12, at, EIGHTH, this.arps[i]!);
    });
    if (e === 0) for (const s of [0, 2, 4]) this.chord(pitch(bar, s), at);
    if (this.mix.bass > 0 && (e === 0 || e === 3 || e === 6)) this.low(pitch(bar, e === 6 ? 4 : 0) - 12, at);
    if (this.mix.drum > 0) {
      if (e === 0 || e === 5) this.thump(at);
      if (e % 2 === 1 || e === 4) this.brush(at, e === 4 ? 1 : 0.4);
    }
  }

  private osc(type: OscillatorType, f: number, at: number, end: number, to: AudioNode): OscillatorNode {
    const o = this.ac.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.connect(to);
    o.start(at);
    o.stop(end);
    return o;
  }

  private env(at: number, attack: number, peak: number, end: number, to: AudioNode, sustain = 0): GainNode {
    const g = this.ac.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(peak, at + attack);
    if (sustain > 0) g.gain.setTargetAtTime(peak * 0.7, at + attack, 0.2);
    g.gain.setTargetAtTime(0.0001, sustain > 0 ? at + sustain : at + attack, sustain > 0 ? 0.07 : (end - at) / 5);
    g.connect(to);
    return g;
  }

  private play(voice: Voice, midi: number, at: number, len: number, to: AudioNode): void {
    const f = hz(midi);
    if (voice === "flute" || voice === "brass") {
      const flute = voice === "flute";
      const end = at + len + 0.35;
      const g = this.env(at, flute ? 0.06 : 0.035, flute ? 0.8 : 0.3, end, to, len * 0.9);
      const o = this.osc(flute ? "triangle" : "sawtooth", f, at, end, g);
      const vib = this.ac.createGain();
      vib.gain.setValueAtTime(0, at);
      vib.gain.linearRampToValueAtTime(f * 0.006, at + Math.min(len, 0.4));
      vib.connect(o.frequency);
      this.osc("sine", 5.2, at, end, vib);
      return;
    }
    if (voice === "chip") {
      this.osc("square", f, at, at + len + 0.2, this.env(at, 0.006, 0.26, at + len + 0.2, to, len * 0.6));
      return;
    }
    const ring = voice === "box" ? 1.3 : voice === "koto" ? 0.7 : 1.1;
    const end = at + ring;
    const g = this.env(at, 0.004, voice === "box" ? 0.6 : 0.75, end, to);
    this.osc(voice === "box" ? "sine" : "triangle", f, at, end, g);
    this.osc("sine", f * (voice === "box" ? 4.01 : voice === "koto" ? 3 : 2.01), at, at + ring * 0.4, this.env(at, 0.003, 0.18, at + ring * 0.4, to));
  }

  private chord(midi: number, at: number): void {
    const len = EIGHTH * 8;
    const g = this.ac.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(0.7, at + len * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, at + len * 1.25);
    g.connect(this.pad);
    this.osc("triangle", hz(midi), at, at + len * 1.25, g);
    this.osc("sine", hz(midi) * 2.004, at, at + len * 1.25, g);
  }

  private low(midi: number, at: number): void {
    this.osc("triangle", hz(midi), at, at + 0.6, this.env(at, 0.01, 0.9, at + 0.6, this.bass));
  }

  private thump(at: number): void {
    const o = this.osc("sine", 120, at, at + 0.25, this.env(at, 0.003, 1, at + 0.25, this.drum));
    o.frequency.setValueAtTime(120, at);
    o.frequency.exponentialRampToValueAtTime(46, at + 0.12);
  }

  private brush(at: number, level: number): void {
    if (!this.noise) {
      this.noise = this.ac.createBuffer(1, Math.floor(this.ac.sampleRate * 0.12), this.ac.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
    }
    const s = this.ac.createBufferSource();
    s.buffer = this.noise;
    const g = this.ac.createGain();
    g.gain.value = 0.35 * level;
    s.connect(g);
    g.connect(this.drum);
    s.start(at);
  }
}
