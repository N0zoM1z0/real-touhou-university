/**
 * Procedural interior ambience (zero audio assets): a looped noise bed shaped per preset plus sparse
 * one-shot details. Follows the HUD music toggle, shares the SFX AudioContext, fades between presets,
 * and goes silent while the tab is hidden.
 *
 *   hall     corridor room tone + distant, echoing footsteps
 *   library  near-silent room tone + the occasional page turn
 *   roof     wind with slow gusts
 *   bamboo   the same wind in leaves, stalks knocking together, and far off a shishi-odoshi
 */
import { getSharedAudioContext, setAmbientActive } from "./sfx";

type Preset = "hall" | "library" | "roof" | "bamboo";

interface Bed {
  src: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  lfo?: OscillatorNode;
  lfoGain?: GainNode;
}

const PRESETS: Record<Preset, { type: BiquadFilterType; freq: number; q: number; level: number }> = {
  hall: { type: "lowpass", freq: 700, q: 0.4, level: 0.05 },
  library: { type: "lowpass", freq: 420, q: 0.3, level: 0.022 },
  roof: { type: "bandpass", freq: 380, q: 0.6, level: 0.11 },
  bamboo: { type: "bandpass", freq: 2100, q: 0.35, level: 0.03 },
};

/** Valid `InteriorDef.ambient` values. */
export const AMBIENT_PRESET_NAMES: readonly string[] = Object.keys(PRESETS);

let enabled = false;
let wanted: Preset | null = null;
let current: { preset: Preset; bed: Bed } | null = null;
let noise: AudioBuffer | null = null;
let detailTimer: ReturnType<typeof setTimeout> | null = null;
let hidden = typeof document !== "undefined" ? document.hidden : false;

function noiseBuffer(ac: AudioContext): AudioBuffer {
  if (noise) return noise;
  // 3 s of pinkish noise (Paul Kellet's filter) so the loop seam is inaudible
  const len = ac.sampleRate * 3;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + w * 0.099046;
    b1 = 0.963 * b1 + w * 0.2965164;
    b2 = 0.57 * b2 + w * 1.0526913;
    d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.18;
  }
  noise = buf;
  return buf;
}

function startBed(ac: AudioContext, preset: Preset): Bed {
  const cfg = PRESETS[preset];
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = cfg.type;
  filter.frequency.value = cfg.freq;
  filter.Q.value = cfg.q;
  const gain = ac.createGain();
  gain.gain.value = 0;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  const bed: Bed = { src, filter, gain };
  if (preset === "roof" || preset === "bamboo") {
    // Slow gusts: modulate the band-pass center frequency
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = preset === "bamboo" ? 900 : 170;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    bed.lfo = lfo;
    bed.lfoGain = lfoGain;
  }
  src.start();
  gain.gain.setTargetAtTime(cfg.level, ac.currentTime, 0.6);
  return bed;
}

function stopBed(ac: AudioContext, bed: Bed): void {
  bed.gain.gain.setTargetAtTime(0, ac.currentTime, 0.35);
  setTimeout(() => {
    try {
      bed.src.stop();
      bed.lfo?.stop();
      bed.src.disconnect();
      bed.filter.disconnect();
      bed.gain.disconnect();
      bed.lfoGain?.disconnect();
    } catch {}
  }, 1800);
}

/** Hollow wood: a short sine that falls a little, once low and slow for the shishi-odoshi, or two or three small ones. */
function knock(ac: AudioContext, t: number): void {
  const far = Math.random() < 0.45;
  const n = far ? 1 : 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < n; i++) {
    const at = t + i * (0.09 + Math.random() * 0.07);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const f = far ? 410 : 620 + Math.random() * 380;
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, at);
    osc.frequency.exponentialRampToValueAtTime(f * 0.82, at + 0.12);
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(far ? 0.07 : 0.022, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0004, at + (far ? 0.4 : 0.11));
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(at);
    osc.stop(at + 0.45);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }
}

/** Short filtered noise burst: footstep (hall, with a slap-back echo) or page turn (library). */
function detail(ac: AudioContext, preset: Preset): void {
  const t = ac.currentTime;
  if (preset === "bamboo") return knock(ac, t);
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();
  if (preset === "hall") {
    filter.type = "bandpass";
    filter.frequency.value = 260 + Math.random() * 120;
    filter.Q.value = 2;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.05, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.12);
    const echo = ac.createDelay(1);
    echo.delayTime.value = 0.23;
    const fb = ac.createGain();
    fb.gain.value = 0.32;
    gain.connect(echo);
    echo.connect(fb);
    fb.connect(echo);
    echo.connect(ac.destination);
    setTimeout(() => {
      try {
        echo.disconnect();
        fb.disconnect();
      } catch {}
    }, 2500);
  } else {
    filter.type = "highpass";
    filter.frequency.value = 2400;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.018, t + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.28);
  }
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  src.start(t, Math.random() * 2, 0.4);
  src.onended = () => {
    try {
      src.disconnect();
      filter.disconnect();
      gain.disconnect();
    } catch {}
  };
}

function scheduleDetails(): void {
  if (detailTimer !== null) clearTimeout(detailTimer);
  detailTimer = null;
  const preset = current?.preset;
  if (!preset || preset === "roof") return;
  const delay = preset === "hall" ? 1800 + Math.random() * 3500 : preset === "bamboo" ? 3500 + Math.random() * 6500 : 6000 + Math.random() * 9000;
  detailTimer = setTimeout(() => {
    const ac = getSharedAudioContext();
    if (ac && current && enabled && !hidden) {
      // Footsteps come in little runs of 2-4 steps; each step re-checks that the same bed is still playing
      const bed = current;
      const steps = bed.preset === "hall" ? 2 + Math.floor(Math.random() * 3) : 1;
      for (let i = 0; i < steps; i++) {
        setTimeout(() => {
          if (current === bed && enabled && !hidden) detail(ac, bed.preset);
        }, i * 430);
      }
    }
    scheduleDetails();
  }, delay);
}

function apply(): void {
  const target = enabled && !hidden ? wanted : null;
  if ((current?.preset ?? null) === target) return;
  const ac = getSharedAudioContext();
  if (!ac) return;
  if (current) {
    stopBed(ac, current.bed);
    current = null;
  }
  if (target) current = { preset: target, bed: startBed(ac, target) };
  setAmbientActive(current !== null);
  scheduleDetails();
}

/** Turn ambience on/off (wired to the HUD music toggle). */
export function setAmbientEnabled(on: boolean): void {
  enabled = on;
  apply();
}

/** Select the ambience preset for the current interior (null = outdoors / none). */
export function setAmbientPreset(name: string | null | undefined): void {
  wanted = name && AMBIENT_PRESET_NAMES.includes(name) ? (name as Preset) : null;
  apply();
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
    apply();
  });
}
