/**
 * The ballroom's orchestra (`waltz_band.ts`): one tune, in three, by four players who are all the same person. Every note
 * falls where `shared/waltz.ts` says the beat is, so the band and the dancers get out of hand together.
 */
import { beatAt, beatOf } from "../shared/waltz";
import { getSharedAudioContext } from "./sfx";

/** One number a beat, 0 for a rest. */
const TUNE = [69, 72, 76, 81, 0, 80, 71, 74, 80, 83, 0, 81, 84, 83, 81, 77, 0, 81, 80, 77, 76, 81, 0, 0, 84, 0, 81, 79, 76, 79, 83, 0, 79, 76, 74, 72, 81, 84, 77, 77, 74, 77, 76, 80, 83, 81, 0, 0];
/** Root, and the two notes that go with it. One a bar. */
const BARS = [[45, 60, 64], [45, 60, 64], [40, 59, 68], [40, 59, 68], [45, 60, 64], [50, 62, 65], [40, 59, 68], [45, 60, 64], [41, 60, 69], [48, 64, 67], [43, 59, 62], [48, 64, 67], [41, 60, 69], [50, 62, 65], [40, 59, 68], [45, 60, 64]] as const;
const AHEAD = 0.25;
const STROKES = 12;
const STROKE_SEC = 0.5;

const hz = (n: number): number => 440 * 2 ** ((n - 69) / 12);

export class Band {
  private out: GainNode | null = null;
  private beat = 0;
  private stroke = 0;

  constructor(private readonly sec: (now: number) => number) {}

  private note(ac: AudioContext, type: OscillatorType, n: number, at: number, dur: number, gain: number): void {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.value = hz(n);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0002, at + dur);
    o.connect(g);
    g.connect(this.out!);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
    };
    o.start(at);
    o.stop(at + dur + 0.02);
  }

  private open(ac: AudioContext): void {
    if (this.out) return;
    const soft = ac.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 2600;
    this.out = ac.createGain();
    this.out.gain.value = 0.2;
    this.out.connect(soft);
    soft.connect(ac.destination);
  }

  /** The clock on the wall, and then the band. `t` is from the first step, and `gather` the seconds before it. */
  tick(now: number, gather: number): void {
    const ac = getSharedAudioContext();
    if (!ac || ac.state !== "running") return;
    this.open(ac);
    const t = this.sec(now);
    for (; this.stroke < STROKES && this.stroke * STROKE_SEC - gather < t + AHEAD; this.stroke++) {
      const late = t - (this.stroke * STROKE_SEC - gather);
      if (late > 0.1) continue;
      const at = ac.currentTime + Math.max(0, -late);
      this.note(ac, "sine", 57, at, 1.6, 0.5);
      this.note(ac, "sine", 69.2, at, 0.9, 0.22);
      this.note(ac, "triangle", 76.4, at, 0.3, 0.1);
    }
    if (t < -AHEAD) return;
    // Whatever was missed on the way in stays missed
    this.beat = Math.max(this.beat, Math.ceil(beatOf(t)));
    for (let k = 0; k < 8 && beatAt(this.beat) < t + AHEAD; k++, this.beat++) this.play(ac, this.beat, ac.currentTime + Math.max(0, beatAt(this.beat) - t));
  }

  private play(ac: AudioContext, n: number, at: number): void {
    const i = n % TUNE.length, len = beatAt(n + 1) - beatAt(n);
    // Up a tone each time round. It seemed a good idea to all four of her
    const up = Math.floor(n / TUNE.length) * 2, m = TUNE[i]!, bar = BARS[Math.floor(i / 3)]!;
    if (m) this.note(ac, "sawtooth", m + up, at, Math.max(0.07, len * (TUNE[(i + 1) % TUNE.length] ? 0.95 : 1.8)), 0.17);
    if (i % 3 === 0) this.note(ac, "triangle", bar[0] + up, at, Math.max(0.09, len * 1.4), 0.55);
    else if (len > 0.13) for (const c of [bar[1], bar[2]]) this.note(ac, "triangle", c + up, at, Math.max(0.05, len * 0.5), 0.14);
    if (i === 0 && n) this.note(ac, "sine", 100 + up, at, 0.5, 0.12);
  }

  stop(): void {
    this.beat = this.stroke = 0;
    this.out?.disconnect();
    this.out = null;
  }
}
