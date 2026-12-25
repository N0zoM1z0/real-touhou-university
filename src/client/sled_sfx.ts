/** Wood on wood, a cork, and ice (`sled_sfx.ts`). */
import { getSharedAudioContext, playSfx } from "./sfx";

let hush: AudioBuffer | null = null;

function noise(ac: AudioContext): AudioBuffer {
  if (hush?.sampleRate === ac.sampleRate) return hush;
  hush = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = hush.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return hush;
}

function live(): AudioContext | null {
  const ac = getSharedAudioContext();
  return ac?.state === "running" ? ac : null;
}

function note(ac: AudioContext, type: OscillatorType, from: number, to: number, at: number, dur: number, gain: number): void {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function burst(ac: AudioContext, hz: number, q: number, at: number, dur: number, gain: number): void {
  const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise(ac);
  f.type = "bandpass";
  f.frequency.value = hz;
  f.Q.value = q;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(ac.destination);
  s.start(t, Math.random() * 0.5, dur + 0.02);
}

/** Somebody's hip against somebody else's: a step higher with every one it is passed on to. */
export function knock(n: number, loud: number): void {
  const ac = live();
  if (!ac || loud < 0.05) return;
  const hz = 330 * 2 ** ((n * 2) / 12);
  note(ac, "triangle", hz, hz * 0.8, 0, 0.09, 0.34 * loud);
  note(ac, "sine", hz * 2.7, hz * 2.4, 0, 0.035, 0.12 * loud);
  burst(ac, 1700, 1.4, 0, 0.025, 0.2 * loud);
}

/** More and more people on the same plank. */
export function creak(loud: number): void {
  const ac = live();
  if (!ac || loud < 0.05) return;
  for (let i = 0; i < 11; i++) note(ac, "sawtooth", 150 + i * 21, 118 + i * 24, i * 0.085 - i * i * 0.0018, 0.04, 0.055 * loud);
}

export function cork(loud: number): void {
  const ac = live();
  if (!ac) return playSfx("boing", loud);
  if (loud < 0.05) return;
  note(ac, "sine", 240, 1250, 0, 0.055, 0.7 * loud);
  note(ac, "sine", 170, 70, 0.045, 0.2, 0.5 * loud);
  burst(ac, 2300, 0.7, 0.03, 0.06, 0.6 * loud);
}

/** A stone, on grass. */
export function thud(loud: number): void {
  const ac = live();
  if (!ac || loud < 0.05) return;
  note(ac, "sine", 120, 44, 0, 0.24, 0.8 * loud);
  burst(ac, 420, 0.8, 0, 0.09, 0.5 * loud);
}

/** A thin sound, with a crack in it. */
export function freeze(loud: number): void {
  const ac = live();
  if (!ac || loud < 0.05) return;
  const hz = 1900 + Math.random() * 1700;
  note(ac, "sine", hz, hz * 1.02, 0, 0.22, 0.05 * loud);
  note(ac, "sine", hz * 1.5, hz * 1.5, 0.03, 0.14, 0.03 * loud);
  burst(ac, 5200, 3, 0, 0.03, 0.12 * loud);
}

export function shriek(loud: number): void {
  const ac = live();
  if (!ac) return playSfx("gong", loud);
  if (loud < 0.05) return;
  const t = ac.currentTime, out = ac.createGain(), soft = ac.createBiquadFilter(), wob = ac.createOscillator(), deep = ac.createGain();
  soft.type = "bandpass";
  soft.frequency.value = 2500;
  soft.Q.value = 0.8;
  out.gain.setValueAtTime(0.0001, t);
  out.gain.linearRampToValueAtTime(0.42 * loud, t + 0.04);
  out.gain.setValueAtTime(0.42 * loud, t + 0.75);
  out.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
  wob.frequency.value = 23;
  deep.gain.value = 120;
  wob.connect(deep);
  for (const k of [1, 1.506]) {
    const o = ac.createOscillator();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(900 * k, t);
    o.frequency.exponentialRampToValueAtTime(2050 * k, t + 0.16);
    o.frequency.linearRampToValueAtTime(1800 * k, t + 1.2);
    deep.connect(o.frequency);
    o.connect(soft);
    o.start(t);
    o.stop(t + 1.3);
  }
  soft.connect(out).connect(ac.destination);
  wob.start(t);
  wob.stop(t + 1.3);
}

/** Runners on ice, for as long as they run. */
export class Hiss {
  private src: AudioBufferSourceNode | null = null;
  private gain: GainNode | null = null;
  private tone: BiquadFilterNode | null = null;

  /** From 0 to 1, both of them. */
  set(loud: number, fast: number): void {
    const ac = live();
    if (!ac || loud < 0.03) return this.stop();
    if (!this.src) {
      this.src = ac.createBufferSource();
      this.src.buffer = noise(ac);
      this.src.loop = true;
      this.tone = ac.createBiquadFilter();
      this.tone.type = "bandpass";
      this.tone.Q.value = 0.9;
      this.gain = ac.createGain();
      this.gain.gain.value = 0.0001;
      this.src.connect(this.tone).connect(this.gain).connect(ac.destination);
      this.src.start();
    }
    this.tone!.frequency.setTargetAtTime(700 + fast * 2600, ac.currentTime, 0.08);
    this.gain!.gain.setTargetAtTime(0.26 * loud * fast, ac.currentTime, 0.06);
  }

  stop(): void {
    this.src?.stop();
    this.gain?.disconnect();
    this.src = this.gain = this.tone = null;
  }
}
