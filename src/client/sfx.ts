/**
 * Tail-aware auto-disconnecting Web Audio SFX engine (inspired by Spawn's `kernel:sound`).
 * - Lazily unlocks AudioContext on first user gesture (safe on iOS Safari / WebKit).
 * - Reference-counts active voices and disconnects the master BiquadFilterNode + GainNode
 *   after a 500ms (~30-frame) decay tail so idle audio graphs burn zero mobile CPU/battery.
 */

export type SfxKind =
  | "chat"
  | "talk"
  | "step"
  | "transit"
  | "bike"
  | "moto"
  | "catapult"
  | "land"
  | "cablecar"
  | "gap"
  | "splash"
  | "taiko"
  | "timestop"
  | "gong"
  | "mecha"
  | "coin"
  | "boing"
  | "spell"
  | "shutter"
  | "catch"
  | "stamp"
  | "schoolbell"
  | "classbell"
  | "headbutt"
  | "crunch";

const FILTER_TAIL_MS = 500; // ~30 frames at 60 Hz for click-free filter ring-down

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let masterFilter: BiquadFilterNode | null = null;
let graphConnected = false;
let activeVoices = 0;
let disconnectTimer: ReturnType<typeof setTimeout> | null = null;
let ambientActive = false;
let musicActive = false;
let rideActive = false;

/** The interior ambience bed is playing (keeps the shared AudioContext from being suspended). */
export function setAmbientActive(on: boolean): void {
  ambientActive = on;
}

/** The campus score is playing (same effect as `setAmbientActive`). */
export function setMusicActive(on: boolean): void {
  musicActive = on;
}

/** A ride is humming along. */
export function setRideActive(on: boolean): void {
  rideActive = on;
}

/** Expose the singleton AudioContext (for CafeJukebox) so we never spawn multiple OS audio threads. */
export function getSharedAudioContext(): AudioContext | null {
  return ensureGraph();
}

/** Suspend the shared AudioContext when nothing is playing (saves mobile CPU/battery). */
export function suspendAudioIfIdle(): void {
  if (activeVoices === 0 && !ambientActive && !musicActive && !rideActive && ctx && ctx.state === "running") {
    ctx.suspend().catch(() => {});
  }
}

function ensureGraph(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) {
    try {
      ctx = new Ctor();
      masterFilter = ctx.createBiquadFilter();
      masterFilter.type = "lowpass";
      masterFilter.frequency.value = 3200;
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.14;
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

/** Opening the sound card takes a while, so do it at the first touch and not in the middle of the first ride. */
if (typeof window !== "undefined") {
  const wake = () => {
    for (const k of ["pointerdown", "keydown"] as const) window.removeEventListener(k, wake, true);
    window.setTimeout(() => {
      ensureGraph();
      suspendAudioIfIdle();
    }, 0);
  };
  for (const k of ["pointerdown", "keydown"] as const) window.addEventListener(k, wake, true);
}

function connectGraph(ac: AudioContext): void {
  if (disconnectTimer !== null) {
    clearTimeout(disconnectTimer);
    disconnectTimer = null;
  }
  if (!graphConnected && masterFilter && masterGain) {
    masterFilter.connect(masterGain);
    masterGain.connect(ac.destination);
    graphConnected = true;
  }
}

function releaseVoice(): void {
  activeVoices = Math.max(0, activeVoices - 1);
  if (activeVoices === 0 && graphConnected && disconnectTimer === null) {
    disconnectTimer = setTimeout(() => {
      disconnectTimer = null;
      if (activeVoices === 0 && graphConnected && masterFilter && masterGain) {
        try {
          masterFilter.disconnect();
          masterGain.disconnect();
        } catch {}
        graphConnected = false;
      }
    }, FILTER_TAIL_MS);
  }
}

/** Westminster Quarters, the tune of every Japanese school bell. */
const BELL_NOTES: Readonly<Record<"schoolbell" | "classbell", ReadonlyArray<number>>> = {
  schoolbell: [329.63, 261.63, 293.66, 196.0, 0, 196.0, 293.66, 329.63, 261.63],
  classbell: [329.63, 261.63, 293.66, 196.0],
};

function playBell(ac: AudioContext, notes: ReadonlyArray<number>): void {
  if (!masterFilter) return;
  connectGraph(ac);
  notes.forEach((f, i) => {
    if (f === 0) return;
    const at = ac.currentTime + i * 0.52;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.linearRampToValueAtTime(0.42, at + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, at + 1.5);
    env.connect(masterFilter!);
    const osc = ac.createOscillator();
    const over = ac.createOscillator();
    const og = ac.createGain();
    osc.type = "sine";
    over.type = "sine";
    osc.frequency.value = f * 2;
    over.frequency.value = f * 4.02;
    og.gain.value = 0.28;
    osc.connect(env);
    over.connect(og);
    og.connect(env);
    activeVoices++;
    osc.onended = () => {
      try { osc.disconnect(); over.disconnect(); og.disconnect(); env.disconnect(); } catch {}
      releaseVoice();
    };
    osc.start(at);
    over.start(at);
    osc.stop(at + 1.55);
    over.stop(at + 1.55);
  });
}

/** `level` is for things a long way off: 1 is right here. */
export function playSfx(kind: SfxKind, level = 1): void {
  const ac = ensureGraph();
  if (!ac || !masterFilter) return;
  if (ac.state === "suspended") {
    ac.resume().then(() => {
      if (ac.state === "running") playSfxRunning(ac, kind, level);
    }).catch(() => {});
    return;
  }
  if (ac.state !== "running") return;
  playSfxRunning(ac, kind, level);
}

function playSfxRunning(ac: AudioContext, kind: SfxKind, level: number): void {
  if (!masterFilter) return;
  if (kind === "schoolbell" || kind === "classbell") {
    playBell(ac, BELL_NOTES[kind]);
    return;
  }
  connectGraph(ac);

  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  let out: AudioNode = masterFilter;
  if (level < 1) {
    const far = ac.createGain();
    far.gain.value = level;
    far.connect(masterFilter);
    out = far;
  }

  let dur = 0.08;
  if (kind === "chat") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.065); // A5
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.45, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    dur = 0.095;
  } else if (kind === "talk") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.05);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.35, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    dur = 0.08;
  } else if (kind === "transit") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(329.63, now); // E4
    osc.frequency.setValueAtTime(440, now + 0.07); // A4
    osc.frequency.setValueAtTime(659.25, now + 0.14); // E5
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.5, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    dur = 0.26;
  } else if (kind === "bike") {
    // Crisp bicycle bell double-ring (ding-ding!)
    osc.type = "sine";
    osc.frequency.setValueAtTime(1760, now);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.01, now + 0.11);
    env.gain.linearRampToValueAtTime(0.55, now + 0.13);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    dur = 0.27;
  } else if (kind === "moto") {
    // Kappa Steam Scooter engine blip (vroom!)
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(125, now + 0.3);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.42, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    dur = 0.33;
  } else if (kind === "catapult") {
    // Whimsical spring BOING + rising launch whoosh!
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.28);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.42);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    dur = 0.48;
  } else if (kind === "land") {
    // Comedic landing thud + bright Touhou chime!
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.09);
    osc.frequency.setValueAtTime(880, now + 0.1);
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.26);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.18, now + 0.09);
    env.gain.linearRampToValueAtTime(0.45, now + 0.11);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    dur = 0.32;
  } else if (kind === "cablecar") {
    // Classic brass tram/gondola boarding double-chime (ding-dong!)
    osc.type = "sine";
    osc.frequency.setValueAtTime(1046.5, now); // C6
    osc.frequency.setValueAtTime(783.99, now + 0.13); // G5
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.08, now + 0.12);
    env.gain.linearRampToValueAtTime(0.55, now + 0.14);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    dur = 0.4;
  } else if (kind === "gap") {
    // Shimmering twilight Yukari boundary warp shimmer
    osc.type = "sine";
    osc.frequency.setValueAtTime(622.25, now); // Eb5
    osc.frequency.exponentialRampToValueAtTime(233.08, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(932.33, now + 0.32);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.52, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    dur = 0.38;
  } else if (kind === "splash") {
    // Crisp wooden oar water splash / plop!
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.17);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.45, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    dur = 0.2;
  } else if (kind === "taiko") {
    // Deep resonant Japanese festival Taiko drum boom (ドンッ!)
    osc.type = "triangle";
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.26);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.85, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    dur = 0.36;
  } else if (kind === "timestop") {
    // Iconic Sakuya "The World" descending clock-warp bass drop!
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.28);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.62);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.66);
    dur = 0.68;
  } else if (kind === "gong") {
    // Deep Myouren Temple Bonsho bronze bell boom + shimmering metallic overtone!
    osc.type = "sine";
    osc.frequency.setValueAtTime(138.6, now);
    osc.frequency.exponentialRampToValueAtTime(132.0, now + 1.4);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.85, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
    dur = 1.48;
    // Secondary metallic bronze overtone (2.42x inharmonic bell partial)
    const over = ac.createOscillator();
    const oenv = ac.createGain();
    over.type = "triangle";
    over.frequency.setValueAtTime(335.4, now);
    over.frequency.exponentialRampToValueAtTime(328.0, now + 0.9);
    oenv.gain.setValueAtTime(0.001, now);
    oenv.gain.linearRampToValueAtTime(0.32, now + 0.01);
    oenv.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
    activeVoices++;
    over.connect(oenv);
    oenv.connect(out);
    over.onended = () => {
      try { over.disconnect(); oenv.disconnect(); } catch {}
      releaseVoice();
    };
    over.start(now);
    over.stop(now + 0.98);
  } else if (kind === "mecha") {
    // Retro Hisoutensoku giant-robot visor power-up whine + hydraulic hiss!
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.28);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.56);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    dur = 0.65;
  } else if (kind === "coin") {
    // Bright metallic 5-yen shrine coin toss clink!
    osc.type = "sine";
    osc.frequency.setValueAtTime(1760, now);
    osc.frequency.setValueAtTime(2637, now + 0.06);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.52, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    dur = 0.3;
  } else if (kind === "boing") {
    // Playful Tewi bamboo pitfall spring BOING!
    osc.type = "triangle";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(460, now + 0.33);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.68, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    dur = 0.4;
  } else if (kind === "spell") {
    // Shimmering Touhou Spell-Card declaration chime (bright crystalline rise)
    osc.type = "triangle";
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(1760, now + 0.28);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.62, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    dur = 0.46;
  } else if (kind === "shutter") {
    // Crisp mechanical Bunbunmaru SLR camera shutter click!
    osc.type = "square";
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);
    osc.frequency.setValueAtTime(640, now + 0.055);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.095);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.6, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    dur = 0.12;
  } else if (kind === "catch") {
    // Joyful ascending 3-note fishing catch fanfare!
    osc.type = "triangle";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.08);
    osc.frequency.setValueAtTime(1046.5, now + 0.16);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.6, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    dur = 0.44;
  } else if (kind === "stamp") {
    // Warm wooden hanko stamp thump + sparkle ping!
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(96, now + 0.06);
    osc.frequency.setValueAtTime(880, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.22);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.65, now + 0.008);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    dur = 0.3;
  } else if (kind === "headbutt") {
    // Dean Keine's forehead: one very solid bonk
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.13);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.95, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    dur = 0.28;
  } else if (kind === "crunch") {
    // One neat bite: jaws shut, then two small swallows
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.07);
    osc.frequency.setValueAtTime(190, now + 0.17);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.24);
    osc.frequency.setValueAtTime(160, now + 0.3);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.38);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.7, now + 0.005);
    env.gain.exponentialRampToValueAtTime(0.01, now + 0.13);
    env.gain.linearRampToValueAtTime(0.25, now + 0.18);
    env.gain.exponentialRampToValueAtTime(0.01, now + 0.26);
    env.gain.linearRampToValueAtTime(0.2, now + 0.31);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    dur = 0.42;
  } else {
    // Subtle soft footstep tap
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.035);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.2, now + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    dur = 0.045;
  }

  activeVoices++;
  osc.connect(env);
  env.connect(out);
  osc.onended = () => {
    try {
      osc.disconnect();
      env.disconnect();
      if (out !== masterFilter) out.disconnect();
    } catch {}
    releaseVoice();
  };
  osc.start(now);
  osc.stop(now + dur);
}
