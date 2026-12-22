/** The sound a ride makes while it moves (`ride_sound.ts`): one quiet voice, pitched by speed. */
import { getSharedAudioContext, setRideActive } from "./sfx";

interface Voice {
  /** Noise through a narrow filter, or an oscillator. */
  type: "noise" | OscillatorType;
  base: number;
  perTile: number;
  q: number;
  gain: number;
  /** Beats a second for each tile a second: the putt-putt of an engine. */
  chop: number;
}

const VOICES: ReadonlyArray<Voice | null> = [
  null,
  { type: "noise", base: 320, perTile: 95, q: 1.4, gain: 0.05, chop: 0 },
  { type: "square", base: 46, perTile: 5, q: 0.7, gain: 0.016, chop: 2.1 },
  { type: "sine", base: 150, perTile: 22, q: 0.7, gain: 0.022, chop: 0.7 },
  { type: "triangle", base: 300, perTile: 60, q: 0.7, gain: 0.018, chop: 1.3 },
  { type: "noise", base: 420, perTile: 40, q: 0.8, gain: 0.03, chop: 0.25 },
  { type: "square", base: 190, perTile: 14, q: 3, gain: 0.006, chop: 0.9 },
  { type: "noise", base: 700, perTile: 40, q: 1.2, gain: 0.02, chop: 0.3 },
  { type: "noise", base: 180, perTile: 30, q: 1, gain: 0.05, chop: 0.2 },
  { type: "sawtooth", base: 40, perTile: 5.5, q: 0.8, gain: 0.02, chop: 2.4 },
];

export class RideSound {
  private ride = 0;
  private src: AudioScheduledSourceNode | null = null;
  private osc: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private out: GainNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lastAt = 0;

  set(ride: number, speed: number, now: number): void {
    const v = speed > 0.6 ? (VOICES[ride] ?? null) : null;
    if (!v) {
      if (this.src) this.stop();
      return;
    }
    if (ride !== this.ride || !this.src) this.start(ride, v);
    if (!this.out || !this.filter || now - this.lastAt < 60) return;
    this.lastAt = now;
    const t = this.out.context.currentTime;
    const f = v.base + v.perTile * speed;
    if (this.osc) this.osc.frequency.setTargetAtTime(f, t, 0.08);
    this.filter.frequency.setTargetAtTime(this.osc ? f * 6 : f, t, 0.08);
    this.out.gain.setTargetAtTime(v.gain * Math.min(1, speed / 5), t, 0.1);
    this.lfo?.frequency.setTargetAtTime(Math.max(1, v.chop * speed), t, 0.1);
  }

  private start(ride: number, v: Voice): void {
    this.stop();
    const ac = getSharedAudioContext();
    if (!ac || ac.state !== "running") return;
    this.ride = ride;
    const out = (this.out = ac.createGain());
    out.gain.value = 0;
    const filter = (this.filter = ac.createBiquadFilter());
    filter.type = v.type === "noise" ? "bandpass" : "lowpass";
    filter.Q.value = v.q;
    let src: AudioScheduledSourceNode;
    if (v.type === "noise") {
      const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = ac.createBufferSource();
      n.buffer = buf;
      n.loop = true;
      src = n;
    } else {
      src = this.osc = ac.createOscillator();
      this.osc.type = v.type;
    }
    const chop = ac.createGain();
    src.connect(filter);
    filter.connect(chop);
    chop.connect(out);
    out.connect(ac.destination);
    if (v.chop > 0) {
      const lfo = (this.lfo = ac.createOscillator());
      const depth = ac.createGain();
      depth.gain.value = 0.45;
      lfo.connect(depth);
      depth.connect(chop.gain);
      lfo.start();
    }
    src.start();
    this.src = src;
    setRideActive(true);
  }

  stop(): void {
    const { src, out, lfo } = this;
    this.src = this.osc = this.out = this.filter = this.lfo = null;
    this.ride = 0;
    if (!src || !out) return;
    setRideActive(false);
    const t = out.context.currentTime;
    out.gain.setTargetAtTime(0, t, 0.08);
    src.stop(t + 0.5);
    lfo?.stop(t + 0.5);
    src.onended = () => out.disconnect();
  }
}
