/** Paper, a small bell, and a nose. */
import { getSharedAudioContext } from "./sfx";

/** One step after another up a koto. */
const KOTO = [523.25, 587.33, 698.46, 783.99, 880, 1046.5, 1174.66, 1396.91, 1567.98, 1760] as const;

function out(loud: number, ms: number): { ac: AudioContext; to: GainNode } | null {
  const ac = getSharedAudioContext();
  if (!ac || ac.state !== "running" || loud < 0.04) return null;
  const to = ac.createGain();
  to.gain.value = 0.3 * loud;
  to.connect(ac.destination);
  window.setTimeout(() => to.disconnect(), ms + 400);
  return { ac, to };
}

function tone(ac: AudioContext, to: AudioNode, type: OscillatorType, from: number, till: number, at: number, dur: number, gain: number): void {
  const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(till, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(to);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let hiss: AudioBuffer | null = null;

function rustle(ac: AudioContext, to: AudioNode, from: number, till: number, at: number, dur: number, gain: number, q = 1.1): void {
  if (!hiss || hiss.sampleRate !== ac.sampleRate) {
    hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t = ac.currentTime + at, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  n.buffer = hiss;
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(till, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + Math.min(0.02, dur / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  n.connect(f);
  f.connect(g);
  g.connect(to);
  n.start(t, Math.random() * 0.4);
  n.stop(t + dur + 0.02);
}

export type SlipSound = "brush" | "take" | "slap" | "peel" | "bell" | "bow" | "whirl" | "step" | "ah" | "choo" | "copy" | "stand" | "home" | "drip";

/** `n` is which one in a row: every bell is a step higher than the one before. */
export function slipSound(kind: SlipSound, loud = 1, n = 0): void {
  const o = out(loud, 1600);
  if (!o) return;
  const { ac, to } = o, note = KOTO[Math.min(KOTO.length - 1, n)]!;
  switch (kind) {
    case "brush":
      rustle(ac, to, 900, 2600, 0, 0.16, 0.3, 0.8);
      rustle(ac, to, 1500, 700, 0.17, 0.2, 0.24, 0.8);
      break;
    case "take":
      rustle(ac, to, 2400, 5200, 0, 0.09, 0.5);
      tone(ac, to, "triangle", 784, 784, 0.05, 0.3, 0.3);
      break;
    case "slap":
      rustle(ac, to, 1900, 700, 0, 0.07, 1.6, 0.6);
      tone(ac, to, "triangle", 230, 84, 0, 0.12, 0.9);
      break;
    case "peel":
      rustle(ac, to, 1200, 6200, 0, 0.3, 0.8, 1.6);
      break;
    case "bell":
      tone(ac, to, "sine", note * 2, note * 2, 0, 0.75, 0.42);
      tone(ac, to, "sine", note * 5.4, note * 5.4, 0, 0.22, 0.12);
      break;
    case "bow":
      tone(ac, to, "triangle", 392, 262, 0, 0.32, 0.42);
      rustle(ac, to, 700, 400, 0, 0.2, 0.16);
      break;
    case "whirl":
      for (let i = 0; i < 4; i++) rustle(ac, to, 500 + i * 160, 1500 + i * 200, i * 0.13, 0.12, 0.4, 2);
      break;
    case "step":
      tone(ac, to, "sine", n % 2 ? 300 : 340, 150, 0, 0.07, 0.9);
      rustle(ac, to, 900, 500, 0, 0.04, 0.4);
      break;
    case "ah":
      tone(ac, to, "sawtooth", 370, 560, 0, 0.32, 0.11);
      rustle(ac, to, 900, 2200, 0, 0.32, 0.16);
      break;
    case "choo":
      rustle(ac, to, 3600, 700, 0, 0.3, 1.5, 0.7);
      tone(ac, to, "sawtooth", 720, 170, 0, 0.17, 0.26);
      break;
    case "copy":
      tone(ac, to, "square", 523, 523, 0, 0.09, 0.08);
      tone(ac, to, "square", 523, 523, 0.13, 0.12, 0.08);
      rustle(ac, to, 1800, 4400, 0.1, 0.18, 0.4);
      break;
    case "stand":
      for (let i = 0; i < 5; i++) tone(ac, to, "sine", KOTO[i]! * 2, KOTO[i]! * 2, i * 0.06, 0.6, 0.16);
      rustle(ac, to, 700, 4800, 0, 0.5, 0.5, 0.8);
      break;
    case "home":
      tone(ac, to, "sine", note * 2, note * 2, 0, 0.5, 0.3);
      rustle(ac, to, 3200, 1400, 0, 0.08, 0.5);
      break;
    case "drip":
      for (let i = 0; i < 3; i++) tone(ac, to, "sine", 500 + i * 90, 1100 + i * 120, i * 0.1, 0.09, 0.3);
      break;
  }
}
