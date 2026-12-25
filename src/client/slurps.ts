/** A noodle going in, and a noodle giving up (`noodle.ts`). */
import { getSharedAudioContext } from "./sfx";
import { tone } from "./tones";

let air: AudioBuffer | null = null;

/** Wet, and going up at the end: that is how one tells that it was good. `full` runs from 0 to 1. */
export function slurp(loud: number, full: number): void {
  const ac = getSharedAudioContext();
  if (ac?.state !== "running" || loud < 0.05) return;
  if (air?.sampleRate !== ac.sampleRate) {
    air = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = air.getChannelData(0);
    // It flutters, as lips do
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.sin((i / ac.sampleRate) * Math.PI * 2 * 46));
  }
  const t = ac.currentTime, dur = 0.3 - full * 0.08, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), from = 420 + full * 380;
  s.buffer = air;
  f.type = "bandpass";
  f.Q.value = 3.2;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(from * 1.25, t + dur * 0.6);
  f.frequency.exponentialRampToValueAtTime(from * 4.2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.75 * loud, t + 0.04);
  g.gain.setValueAtTime(0.75 * loud, t + dur * 0.8);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
  s.connect(f).connect(g).connect(ac.destination);
  s.start(t, Math.random() * 0.5, dur + 0.05);
  tone(from * 1.4, from * 2.6, 0.05, 0.06 * loud, "sine", dur);
}

/** In two. */
export function twang(loud: number): void {
  if (loud < 0.05) return;
  tone(620, 90, 0.42, 0.24 * loud, "sawtooth");
  tone(930, 140, 0.3, 0.12 * loud, "triangle", 0.02);
}
