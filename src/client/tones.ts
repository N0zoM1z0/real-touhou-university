/** One note at a time, for toys that want to play their own tune. */
import { getSharedAudioContext } from "./sfx";

/** From one pitch to another in `dur` seconds, `after` seconds from now. */
export function tone(from: number, to: number, dur: number, gain = 0.2, type: OscillatorType = "triangle", after = 0): void {
  const ac = getSharedAudioContext();
  if (!ac || ac.state !== "running") return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + after;
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0002, t + dur);
  o.connect(g);
  g.connect(ac.destination);
  o.onended = () => {
    o.disconnect();
    g.disconnect();
  };
  o.start(t);
  o.stop(t + dur + 0.02);
}

/** Step `n` of five to the octave: nothing in it can sound wrong. */
export const five = (n: number, root = 440): number => root * 2 ** (Math.floor(n / 5) + [0, 2, 4, 7, 9][((n % 5) + 5) % 5]! / 12);
