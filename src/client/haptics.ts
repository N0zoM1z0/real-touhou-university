/**
 * Semantic haptics helper (inspired by Spawn's `kernel:buzz`).
 * Maps semantic interaction patterns to `navigator.vibrate` on supported devices.
 */
export type HapticKind = "selection" | "light" | "medium" | "heavy" | "success" | "warning" | "error";

const PATTERNS: Record<HapticKind, number | number[]> = {
  selection: 8,
  light: 12,
  medium: 22,
  heavy: 36,
  success: [12, 35, 18],
  warning: [18, 40, 18],
  error: [25, 30, 25, 30, 35],
};

const PRIORITY: Record<HapticKind, number> = {
  selection: 1,
  light: 2,
  medium: 3,
  heavy: 4,
  success: 5,
  warning: 6,
  error: 7,
};

let lastBuzzAt = -60;
let lastPriority = 0;

export function buzz(kind: HapticKind): void {
  try {
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
    if ("userActivation" in navigator && !(navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive) {
      return;
    }
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const prio = PRIORITY[kind];
    // Spawn `kernel:buzz`-style 60ms cooldown with priority preemption
    if (now - lastBuzzAt < 60 && prio <= lastPriority) return;
    lastBuzzAt = now;
    lastPriority = prio;
    navigator.vibrate(PATTERNS[kind]);
  } catch {}
}
