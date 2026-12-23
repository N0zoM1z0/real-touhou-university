/**
 * Lightweight Slow-Frame Profiler & Compositor Degradation Watchdog
 * (Modeled on Tweetcraft's frametime.js & gpuwatch.js).
 */
export const enum FramePhase {
  Net = 0,
  Sim = 1,
  Render = 2,
  Hud = 3,
  Other = 4,
  Browser = 5,
}

const PHASE_NAMES = ["net", "sim", "render", "hud", "other", "browser"] as const;
const PHASE_COUNT = PHASE_NAMES.length;

export interface SlowFrameRecord {
  at: number;
  ms: number;
  ph: number[];
}

export class FrameTimeProfiler {
  readonly slow: SlowFrameRecord[] = [];
  private readonly cur = new Float64Array(PHASE_COUNT);
  private at = 0;
  private mark = 0;
  private phase = -1;
  private readonly slowMs: number;
  private readonly cap: number;

  constructor(slowMs = 50, cap = 20) {
    this.slowMs = slowMs;
    this.cap = cap;
  }

  begin(now: number): void {
    if (this.phase >= 0) this.end(now);
    const gap = this.at > 0 ? now - this.at : 0;
    if (this.at > 0 && gap > this.slowMs && gap < 5000) {
      const ph = Array.from(this.cur);
      let accounted = 0;
      for (let i = 0; i < PHASE_COUNT - 1; i++) accounted += ph[i];
      ph[FramePhase.Browser] = Math.max(0, gap - accounted);
      this.slow.push({ at: this.at, ms: gap, ph });
      if (this.slow.length > this.cap) this.slow.shift();
    }
    this.cur.fill(0);
    this.at = now;
    this.mark = now;
    this.phase = FramePhase.Other;
  }

  to(next: FramePhase, now: number): void {
    if (this.phase >= 0) this.cur[this.phase] += Math.max(0, now - this.mark);
    this.mark = now;
    this.phase = next;
  }

  end(now: number): void {
    if (this.phase >= 0) this.cur[this.phase] += Math.max(0, now - this.mark);
    this.mark = now;
    this.phase = -1;
  }

  lastSummary(now: number): string {
    const s = this.slow[this.slow.length - 1];
    if (!s) return "";
    const top = s.ph
      .map((v, i) => [v, i] as const)
      .filter(([v]) => v >= 1)
      .sort((a, b) => b[0] - a[0])
      .slice(0, 3)
      .map(([v, i]) => `${PHASE_NAMES[i]} ${Math.round(v)}ms`)
      .join(", ");
    return `slow ${Math.round(s.ms)}ms (${Math.round((now - s.at) / 1000)}s ago): ${top || "-"}`;
  }
}

const CRAWL_FPS = 20;
const CRAWL_SEC = 10;

export class SlowFrameWatchdog {
  private readonly good: number[] = [];
  private run = 0;
  private tries = 0;
  private lastAction = -Infinity;
  private readonly ratio: number;
  private readonly minBaseline: number;
  private readonly need: number;
  private readonly keep: number;
  private readonly cooldown: number;
  private readonly maxTries: number;

  constructor({ ratio = 1.8, minBaseline = 24, need = 4, keep = 120, cooldown = 20000, maxTries = 2 } = {}) {
    this.ratio = ratio;
    this.minBaseline = minBaseline;
    this.need = need;
    this.keep = keep;
    this.cooldown = cooldown;
    this.maxTries = maxTries;
  }

  baseline(): number {
    if (this.good.length < 8) return 0;
    const sorted = [...this.good].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length * 0.75)];
  }

  /** Sample once per second; returns "stepdown" when sustained compositor/GPU slowdown is detected. */
  sample(fps: number, steady: boolean, now: number): "" | "stepdown" {
    if (!steady) {
      this.run = 0;
      return "";
    }
    const base = this.baseline();
    // Slower than it was, or slow from the start
    const worse = base >= this.minBaseline && fps < base / this.ratio;
    if (worse || fps < CRAWL_FPS) {
      if (++this.run < (worse ? this.need : CRAWL_SEC)) return "";
      this.run = 0;
      if (now - this.lastAction < this.cooldown || this.tries >= this.maxTries) return "";
      this.lastAction = now;
      this.tries++;
      this.good.length = 0;
      return "stepdown";
    }
    this.run = 0;
    this.good.push(fps);
    if (this.good.length > this.keep) this.good.shift();
    return "";
  }
}
