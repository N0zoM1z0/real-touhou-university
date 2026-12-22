/** What a horn sounds like (`horns.ts`), softer the further off it is. */
import { getSharedAudioContext, playSfx } from "./sfx";

type Tone = [type: OscillatorType, from: number, to: number, at: number, dur: number, gain: number];

/** In the order of `HORNS` in `shared/kit.ts`. */
const TONES: ReadonlyArray<ReadonlyArray<Tone>> = [
  [["sine", 1760, 1760, 0, 0.16, 0.5], ["sine", 1760, 1760, 0.15, 0.3, 0.5]],
  [["square", 311, 311, 0, 0.16, 0.16], ["square", 415, 415, 0, 0.16, 0.12], ["square", 311, 296, 0.22, 0.34, 0.16], ["square", 415, 395, 0.22, 0.34, 0.12]],
  [["sine", 131, 130, 0, 2.2, 0.6], ["sine", 311, 309, 0, 1.3, 0.24], ["triangle", 526, 522, 0, 0.6, 0.1]],
  [["sawtooth", 720, 460, 0, 0.2, 0.16], ["sawtooth", 700, 430, 0.27, 0.26, 0.16]],
  [["triangle", 520, 900, 0, 0.14, 0.4], ["triangle", 900, 480, 0.13, 0.32, 0.36]],
  [["triangle", 294, 290, 0, 0.34, 0.5], ["triangle", 440, 435, 0.14, 0.34, 0.45], ["triangle", 392, 380, 0.3, 0.6, 0.45]],
];

export function honk(horn: number, loud = 1): void {
  const ac = getSharedAudioContext();
  if (!ac || loud < 0.04) return;
  if (ac.state !== "running") {
    playSfx("bike");
    return;
  }
  const out = ac.createGain();
  const soft = ac.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 1400 + 2600 * loud;
  out.gain.value = 0.32 * loud;
  soft.connect(out);
  out.connect(ac.destination);
  let end = 0;
  for (const [type, from, to, at, dur, gain] of TONES[horn] ?? TONES[0]!) {
    const t = ac.currentTime + at;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(soft);
    o.start(t);
    o.stop(t + dur + 0.02);
    end = Math.max(end, at + dur);
  }
  window.setTimeout(() => out.disconnect(), end * 1000 + 300);
}
