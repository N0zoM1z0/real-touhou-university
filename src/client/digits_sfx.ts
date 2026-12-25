/** Wheels, a mouthful, a stick, and somebody very small with very large lungs. `loud` runs from 0 to 1. */
import { getSharedAudioContext } from "./sfx";
import { tone } from "./tones";

export const tick = (loud: number, last: boolean): void => {
  tone(last ? 1500 : 1050, last ? 760 : 700, last ? 0.09 : 0.03, (last ? 0.16 : 0.07) * loud, "square");
};

export const gulp = (loud: number): void => {
  tone(150, 420, 0.09, 0.2 * loud, "sine");
  tone(360, 90, 0.16, 0.26 * loud, "sine", 0.12);
};

/** The one, on its way down, and three times on the floor. */
export const clatter = (loud: number): void => {
  tone(1200, 420, 0.42, 0.07 * loud, "sine");
  for (const [i, at] of [0.44, 0.66, 0.8, 0.88].entries()) tone(920 - i * 60, 520, 0.05, (0.2 - i * 0.04) * loud, "square", at);
};

export const pop = (loud: number): void => {
  tone(170, 1300, 0.07, 0.34 * loud, "sine");
  tone(900, 2100, 0.16, 0.12 * loud, "triangle", 0.06);
};

export const knock = (loud: number): void => tone(540, 330, 0.05, 0.13 * loud, "triangle");

/** Hair is stronger than one thinks. */
export const twang = (loud: number): void => {
  tone(80, 310, 0.09, 0.2 * loud, "sawtooth");
  for (let i = 0; i < 4; i++) tone(330 - i * 26, 250 - i * 26, 0.09, (0.17 - i * 0.035) * loud, "triangle", 0.09 + i * 0.09);
};

/** Den, den. */
export const drum = (loud: number, high: boolean): void => tone(high ? 460 : 390, high ? 300 : 250, 0.06, 0.14 * loud, "triangle");

/** Up, and up, and a breath, and again. */
export function cry(loud: number): void {
  const ac = getSharedAudioContext();
  if (!ac || ac.state !== "running" || loud < 0.03) return;
  const mouth = ac.createBiquadFilter(), out = ac.createGain();
  mouth.type = "bandpass";
  mouth.Q.value = 1.4;
  out.gain.value = 0.42 * loud;
  mouth.connect(out);
  out.connect(ac.destination);
  for (const [i, [at, dur, high]] of ([[0, 0.72, 620], [0.86, 0.5, 660], [1.46, 0.95, 710]] as const).entries()) {
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), shake = ac.createOscillator(), deep = ac.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(high * 0.62, t);
    o.frequency.linearRampToValueAtTime(high, t + 0.13);
    o.frequency.setValueAtTime(high, t + dur * 0.6);
    o.frequency.linearRampToValueAtTime(high * 0.7, t + dur);
    shake.frequency.value = 9 + i;
    deep.gain.value = high * 0.05;
    shake.connect(deep);
    deep.connect(o.frequency);
    mouth.frequency.setValueAtTime(700, t);
    mouth.frequency.linearRampToValueAtTime(1700, t + 0.16);
    mouth.frequency.linearRampToValueAtTime(900, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.5, t + 0.05);
    g.gain.setValueAtTime(0.5, t + dur * 0.75);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(mouth);
    for (const n of [o, shake]) {
      n.start(t);
      n.stop(t + dur + 0.02);
    }
  }
  window.setTimeout(() => out.disconnect(), 3000);
}
