/**
 * Danmaku Thesis engine (`spellcard.ts`): spell-card data model, share-link codec and a deterministic simulator.
 *
 * Determinism is what makes a thesis checkable: a share link carries the author's inputs, and any browser can
 * replay them to confirm that the card was really cleared. To keep every engine in agreement the simulator only
 * uses IEEE basic arithmetic, a quantized sine table and integer random numbers, and always steps at 60 Hz.
 */

export const FIELD_W = 288;
export const FIELD_H = 384;
export const BOSS_X = FIELD_W / 2;
export const BOSS_Y = 84;
export const START_X = FIELD_W / 2;
export const START_Y = FIELD_H - 48;
export const FPS = 60;
export const MAX_BULLETS = 1000;
export const MAX_EMITTERS = 4;
export const MIN_BULLETS_TO_DEFEND = 100;
export const HIT_R = 2;
const GRAZE_R = 14;
const SPEED_NORMAL = 3;
const SPEED_FOCUS = 1.3;
const MARGIN = 26;
const MAX_LIFE = 900;

export const SHAPES = ["Ring", "Fan", "Aimed", "Rain", "Rose"] as const;
export const KINDS = ["Orb", "Rice", "Star", "Knife", "Butterfly", "Great orb"] as const;
export const COLORS = ["Scarlet", "Amber", "Gold", "Jade", "Sky", "Indigo", "Violet", "Sakura"] as const;
export const KIND_RADIUS: ReadonlyArray<number> = [4, 2.6, 3.8, 2.6, 4.2, 9.5];

/** Every emitter parameter is an integer, one byte in a share link. */
export interface Emitter {
  shape: number;
  kind: number;
  color: number;
  /** Bullets per volley */
  count: number;
  /** Frames between volleys */
  interval: number;
  /** 1/20 px per frame */
  speed: number;
  /** 1/1000 px per frame^2 */
  accel: number;
  /** Degrees added every volley */
  spin: number;
  /** Tenths of a degree by which spin itself grows every volley */
  spinAccel: number;
  /** Degrees per second each bullet bends */
  curve: number;
  /** Fan width in units of 5 degrees */
  spread: number;
  /** Horizontal offset in units of 4 px */
  offset: number;
  /** Half-seconds */
  start: number;
  /** Half-seconds */
  end: number;
  mirror: number;
}

export type EmitterKey = keyof Emitter;

/** Wire order and allowed range of each parameter. Append only: this is the share-link format. */
export const PARAM_RANGE: ReadonlyArray<readonly [EmitterKey, number, number]> = [
  ["shape", 0, 4],
  ["kind", 0, 5],
  ["color", 0, 7],
  ["count", 1, 32],
  ["interval", 4, 120],
  ["speed", 10, 80],
  ["accel", -20, 20],
  ["spin", -90, 90],
  ["spinAccel", -50, 50],
  ["curve", -90, 90],
  ["spread", 2, 72],
  ["offset", -30, 30],
  ["start", 0, 78],
  ["end", 1, 80],
  ["mirror", 0, 1],
];

export interface SpellCard {
  name: string;
  author: string;
  /** Playable character index of the author */
  skin: number;
  /** Seconds, 10-40 */
  duration: number;
  /** 0-100: how much faster volleys come by the end */
  climax: number;
  seed: number;
  emitters: Emitter[];
}

export const DEFAULT_EMITTER: Emitter = {
  shape: 0, kind: 0, color: 0, count: 12, interval: 36, speed: 32, accel: 0, spin: 9, spinAccel: 0,
  curve: 0, spread: 24, offset: 0, start: 0, end: 80, mirror: 0,
};

export function makeEmitter(p: Partial<Emitter> = {}): Emitter {
  return sanitizeEmitter({ ...DEFAULT_EMITTER, ...p });
}

export function sanitizeEmitter(e: Emitter): Emitter {
  const out = { ...DEFAULT_EMITTER };
  for (const [k, lo, hi] of PARAM_RANGE) {
    const v = Math.round(Number(e[k]));
    out[k] = Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : DEFAULT_EMITTER[k];
  }
  return out;
}

const encoder = new TextEncoder();

/** Single-line text that fits in `maxBytes` of UTF-8 without splitting a character. */
export function cleanText(raw: string, maxBytes: number): string {
  const flat = raw.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, " ").replace(/\s+/g, " ").trim();
  let out = "";
  let n = 0;
  for (const ch of flat) {
    n += encoder.encode(ch).length;
    if (n > maxBytes) break;
    out += ch;
  }
  return out.trim();
}

export const NAME_BYTES = 72;
export const AUTHOR_BYTES = 40;

export function sanitizeCard(c: SpellCard): SpellCard {
  const int = (v: number, lo: number, hi: number, d: number) =>
    Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : d;
  const emitters = c.emitters.slice(0, MAX_EMITTERS).map(sanitizeEmitter);
  return {
    name: cleanText(c.name, NAME_BYTES) || "Untitled Sign",
    author: cleanText(c.author, AUTHOR_BYTES) || "Anonymous",
    skin: int(c.skin, 0, 255, 0),
    duration: int(c.duration, 10, 40, 20),
    climax: int(c.climax, 0, 100, 0),
    seed: int(c.seed, 0, 255, 0),
    emitters: emitters.length > 0 ? emitters : [{ ...DEFAULT_EMITTER }],
  };
}

// ---------------------------------------------------------------------------------------------------------
// Share-link codec
// ---------------------------------------------------------------------------------------------------------

const CARD_VERSION = 1;
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const n = bytes.length - i;
    const v = (bytes[i]! << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    s += B64[(v >> 18) & 63]! + B64[(v >> 12) & 63]!;
    if (n > 1) s += B64[(v >> 6) & 63]!;
    if (n > 2) s += B64[v & 63]!;
  }
  return s;
}

function fromBase64Url(s: string): Uint8Array | null {
  if (s.length % 4 === 1) return null;
  const out = new Uint8Array(Math.floor((s.length * 3) / 4));
  let acc = 0;
  let bits = 0;
  let o = 0;
  for (let i = 0; i < s.length; i++) {
    const v = B64.indexOf(s[i]!);
    if (v < 0) return null;
    acc = ((acc << 6) | v) & 0xffffff;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = (acc >> bits) & 255;
    }
  }
  return out;
}

function fletcher16(bytes: Uint8Array, len: number): number {
  let a = 1;
  let b = 0;
  for (let i = 0; i < len; i++) {
    a = (a + bytes[i]!) % 255;
    b = (b + a) % 255;
  }
  return (b << 8) | a;
}

function seal(body: number[]): string {
  const bytes = new Uint8Array(body.length + 2);
  bytes.set(body);
  const sum = fletcher16(bytes, body.length);
  bytes[body.length] = sum >> 8;
  bytes[body.length + 1] = sum & 255;
  return toBase64Url(bytes);
}

function unseal(s: string, maxChars: number): Uint8Array | null {
  if (s.length === 0 || s.length > maxChars) return null;
  const bytes = fromBase64Url(s);
  if (!bytes || bytes.length < 3) return null;
  const n = bytes.length - 2;
  return fletcher16(bytes, n) === ((bytes[n]! << 8) | bytes[n + 1]!) ? bytes.subarray(0, n) : null;
}

export function encodeCard(raw: SpellCard): string {
  const c = sanitizeCard(raw);
  const out: number[] = [CARD_VERSION, c.skin, c.duration, c.climax, c.seed, c.emitters.length];
  for (const e of c.emitters) for (const [k, lo] of PARAM_RANGE) out.push(e[k] - lo);
  for (const text of [c.author, c.name]) {
    const b = encoder.encode(text);
    out.push(b.length, ...b);
  }
  return seal(out);
}

export function decodeCard(s: string): SpellCard | null {
  const b = unseal(s, 400);
  if (!b || b[0] !== CARD_VERSION) return null;
  const n = b[5] ?? 0;
  if (n < 1 || n > MAX_EMITTERS) return null;
  if (b[2]! < 10 || b[2]! > 40 || b[3]! > 100) return null;
  let o = 6;
  const emitters: Emitter[] = [];
  for (let i = 0; i < n; i++) {
    const e = { ...DEFAULT_EMITTER };
    for (const [k, lo, hi] of PARAM_RANGE) {
      const v = b[o++];
      if (v === undefined || v + lo > hi) return null;
      e[k] = v + lo;
    }
    emitters.push(e);
  }
  const texts: string[] = [];
  try {
    const dec = new TextDecoder("utf-8", { fatal: true });
    for (let i = 0; i < 2; i++) {
      const len = b[o++];
      if (len === undefined || o + len > b.length) return null;
      texts.push(dec.decode(b.subarray(o, o + len)));
      o += len;
    }
  } catch {
    return null;
  }
  if (o !== b.length) return null;
  return sanitizeCard({ author: texts[0]!, name: texts[1]!, skin: b[1]!, duration: b[2]!, climax: b[3]!, seed: b[4]!, emitters });
}

// ---------------------------------------------------------------------------------------------------------
// Inputs and replays
// ---------------------------------------------------------------------------------------------------------

/** 0 = still, 1-8 = clockwise from up; +9 while focused. */
export type InputCode = number;
export const INPUT_CODES = 18;
const DX = [0, 0, Math.SQRT1_2, 1, Math.SQRT1_2, 0, -Math.SQRT1_2, -1, -Math.SQRT1_2];
const DY = [0, -1, -Math.SQRT1_2, 0, Math.SQRT1_2, 1, Math.SQRT1_2, 0, -Math.SQRT1_2];

export function inputCode(dx: number, dy: number, focus: boolean): InputCode {
  const sx = Math.sign(dx);
  const sy = Math.sign(dy);
  let d = 0;
  for (let i = 1; i < 9; i++) if (Math.sign(DX[i]!) === sx && Math.sign(DY[i]!) === sy) d = i;
  return d + (focus ? 9 : 0);
}

/** Run-length encoded inputs: [code, run (1-255)] pairs. */
export function encodeReplay(inputs: ArrayLike<number>): string {
  const out: number[] = [];
  for (let i = 0; i < inputs.length; ) {
    const code = inputs[i]!;
    let run = 1;
    while (run < 255 && i + run < inputs.length && inputs[i + run] === code) run++;
    out.push(code, run);
    i += run;
  }
  return seal(out);
}

export function decodeReplay(s: string): Uint8Array | null {
  const b = unseal(s, 8000);
  if (!b || b.length % 2 !== 0) return null;
  let total = 0;
  for (let i = 0; i < b.length; i += 2) {
    if (b[i]! >= INPUT_CODES || b[i + 1] === 0) return null;
    total += b[i + 1]!;
  }
  if (total > 40 * FPS) return null;
  const out = new Uint8Array(total);
  let o = 0;
  for (let i = 0; i < b.length; i += 2) {
    out.fill(b[i]!, o, o + b[i + 1]!);
    o += b[i + 1]!;
  }
  return out;
}

export interface ThesisLink {
  card: SpellCard;
  /** Present only if the replay really clears the card. */
  replay: Uint8Array | null;
  graze: number;
}

export function encodeThesis(card: SpellCard, replay: ArrayLike<number> | null): string {
  return replay ? `${encodeCard(card)}.${encodeReplay(replay)}` : encodeCard(card);
}

/** Decode a shared thesis and check its proof by replaying it. */
export function decodeThesis(s: string): ThesisLink | null {
  const [a, b] = s.split(".");
  const card = a ? decodeCard(a) : null;
  if (!card) return null;
  const replay = b ? decodeReplay(b) : null;
  const res = replay ? runReplay(card, replay) : null;
  return res?.cleared ? { card, replay, graze: res.graze } : { card, replay: null, graze: 0 };
}

// ---------------------------------------------------------------------------------------------------------
// Simulator
// ---------------------------------------------------------------------------------------------------------

/** Angles are 1/4096 of a turn, 0 = right, 1024 = down. */
export const TURN = 4096;
const DEG = TURN / 360;
const SIN = new Float64Array(TURN);
for (let i = 0; i < TURN; i++) SIN[i] = Math.round(Math.sin((i / TURN) * Math.PI * 2) * 65536) / 65536;

const sinT = (a: number) => SIN[Math.floor(a) & 4095]!;
const cosT = (a: number) => SIN[(Math.floor(a) + 1024) & 4095]!;

/** atan2 in table units from basic arithmetic only (error under 0.3 units). */
export function atanT(y: number, x: number): number {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  if (ax + ay === 0) return 1024;
  const t = ax > ay ? ay / ax : ax / ay;
  const t2 = t * t;
  let r = t * (0.99997726 + t2 * (-0.33262347 + t2 * (0.19354346 + t2 * (-0.11643287 + t2 * (0.05265332 - t2 * 0.01172120)))));
  if (ay >= ax) r = 1.5707963267948966 - r;
  if (x < 0) r = 3.141592653589793 - r;
  if (y < 0) r = -r;
  return r * 651.8986469044033;
}

export class SpellSim {
  readonly total: number;
  frame = 0;
  px = START_X;
  py = START_Y;
  focus = false;
  hit = false;
  graze = 0;
  fired = 0;
  peak = 0;
  n = 0;
  readonly x = new Float64Array(MAX_BULLETS);
  readonly y = new Float64Array(MAX_BULLETS);
  readonly ang = new Float64Array(MAX_BULLETS);
  private readonly spd = new Float64Array(MAX_BULLETS);
  private readonly acc = new Float64Array(MAX_BULLETS);
  private readonly bend = new Float64Array(MAX_BULLETS);
  readonly age = new Uint16Array(MAX_BULLETS);
  readonly kind = new Uint8Array(MAX_BULLETS);
  readonly color = new Uint8Array(MAX_BULLETS);
  readonly grazed = new Uint8Array(MAX_BULLETS);
  private rng: number;
  private readonly volley: Int32Array;
  private readonly nextAt: Int32Array;

  /** `collide = false` runs the pattern as a preview. */
  constructor(readonly card: SpellCard, readonly collide = true) {
    this.total = card.duration * FPS;
    this.rng = (card.seed * 2654435761 + 0x9e3779b9) >>> 0;
    this.volley = new Int32Array(card.emitters.length);
    this.nextAt = new Int32Array(card.emitters.length);
    card.emitters.forEach((e, i) => { this.nextAt[i] = e.start * 30; });
  }

  get cleared(): boolean {
    return !this.hit && this.frame >= this.total;
  }

  get over(): boolean {
    return this.hit || this.frame >= this.total;
  }

  copyFrom(o: SpellSim): void {
    this.frame = o.frame; this.px = o.px; this.py = o.py; this.focus = o.focus; this.hit = o.hit;
    this.graze = o.graze; this.fired = o.fired; this.peak = o.peak; this.n = o.n; this.rng = o.rng;
    this.volley.set(o.volley); this.nextAt.set(o.nextAt);
    for (const k of ["x", "y", "ang", "spd", "acc", "bend"] as const) this[k].set(o[k].subarray(0, o.n));
    this.age.set(o.age.subarray(0, o.n));
    for (const k of ["kind", "color", "grazed"] as const) this[k].set(o[k].subarray(0, o.n));
  }

  private rand(): number {
    this.rng = (this.rng + 0x6d2b79f5) >>> 0;
    let t = this.rng;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  private spawn(e: Emitter, x: number, y: number, a: number, speed: number, bend: number): void {
    this.fired++;
    if (this.n >= MAX_BULLETS) return;
    const i = this.n++;
    this.x[i] = x;
    this.y[i] = y;
    this.ang[i] = a;
    this.spd[i] = speed;
    this.acc[i] = e.accel / 1000;
    this.bend[i] = bend;
    this.age[i] = 0;
    this.kind[i] = e.kind;
    this.color[i] = e.color;
    this.grazed[i] = 0;
  }

  private fire(e: Emitter, v: number): void {
    const rot = (e.spin * v + (e.spinAccel / 10) * ((v * (v - 1)) / 2)) * DEG;
    const speed = e.speed / 20;
    const bend = (e.curve * DEG) / FPS;
    const ox = e.offset * 4;
    const spread = e.spread * 5 * DEG;
    const sides = e.mirror ? 2 : 1;
    for (let side = 0; side < sides; side++) {
      const flip = side === 1;
      const bx = BOSS_X + (flip ? -ox : ox);
      const b = flip ? -bend : bend;
      const aim = e.shape === 2 ? atanT(this.py - BOSS_Y, this.px - bx) : 1024;
      for (let k = 0; k < e.count; k++) {
        let a: number;
        let s = speed;
        if (e.shape === 3) {
          const rx = this.rand() * FIELD_W;
          a = 1024 + (this.rand() - 0.5) * spread * 0.25;
          s = speed * (0.75 + this.rand() * 0.5);
          this.spawn(e, flip ? FIELD_W - rx : rx, -8, flip ? 2048 - a : a, s, b);
          continue;
        }
        if (e.shape === 0 || e.shape === 4) {
          const th = (k * TURN) / e.count;
          a = 1024 + rot + th;
          if (e.shape === 4) s = speed * (1 + 0.42 * cosT(th * 5));
        } else {
          a = (e.shape === 2 ? 1024 : aim) + rot + (e.count === 1 ? 0 : (k / (e.count - 1) - 0.5) * spread);
        }
        if (flip) a = 2048 - a;
        if (e.shape === 2) a += aim - 1024;
        this.spawn(e, bx, BOSS_Y, a, s, b);
      }
    }
  }

  step(input: InputCode): void {
    if (this.over) return;
    this.focus = input >= 9;
    const d = input % 9;
    const sp = this.focus ? SPEED_FOCUS : SPEED_NORMAL;
    this.px = Math.max(8, Math.min(FIELD_W - 8, this.px + DX[d]! * sp));
    this.py = Math.max(16, Math.min(FIELD_H - 12, this.py + DY[d]! * sp));

    const t = this.frame;
    const hurry = 1 - (this.card.climax / 100) * 0.6 * (t / this.total);
    for (let i = 0; i < this.card.emitters.length; i++) {
      const e = this.card.emitters[i]!;
      if (t !== this.nextAt[i] || t >= e.end * 30) continue;
      this.fire(e, this.volley[i]!);
      this.volley[i]!++;
      this.nextAt[i] = t + Math.max(3, Math.round(e.interval * hurry));
    }

    const px = this.px;
    const py = this.py;
    for (let i = this.n - 1; i >= 0; i--) {
      const s = Math.max(0.3, Math.min(6, this.spd[i]! + this.acc[i]!));
      this.spd[i] = s;
      const a = this.ang[i]! + this.bend[i]!;
      this.ang[i] = a;
      const x = this.x[i]! + cosT(a) * s;
      const y = this.y[i]! + sinT(a) * s;
      this.x[i] = x;
      this.y[i] = y;
      if (++this.age[i]! > MAX_LIFE || x < -MARGIN || x > FIELD_W + MARGIN || y < -MARGIN || y > FIELD_H + MARGIN) {
        this.remove(i);
        continue;
      }
      if (!this.collide) continue;
      const dx = x - px;
      const dy = y - py;
      const d2 = dx * dx + dy * dy;
      const r = KIND_RADIUS[this.kind[i]!]!;
      if (d2 < (r + HIT_R) * (r + HIT_R)) this.hit = true;
      else if (!this.grazed[i] && d2 < (r + GRAZE_R) * (r + GRAZE_R)) {
        this.grazed[i] = 1;
        this.graze++;
      }
    }
    if (this.n > this.peak) this.peak = this.n;
    this.frame++;
  }

  private remove(i: number): void {
    const j = --this.n;
    if (i === j) return;
    this.x[i] = this.x[j]!; this.y[i] = this.y[j]!; this.ang[i] = this.ang[j]!; this.spd[i] = this.spd[j]!;
    this.acc[i] = this.acc[j]!; this.bend[i] = this.bend[j]!; this.age[i] = this.age[j]!; this.kind[i] = this.kind[j]!;
    this.color[i] = this.color[j]!; this.grazed[i] = this.grazed[j]!;
  }
}

export function runReplay(card: SpellCard, inputs: ArrayLike<number>): { cleared: boolean; graze: number } {
  const sim = new SpellSim(card);
  if (inputs.length !== sim.total) return { cleared: false, graze: 0 };
  for (let i = 0; i < inputs.length && !sim.hit; i++) sim.step(inputs[i]!);
  return { cleared: sim.cleared && sim.fired >= MIN_BULLETS_TO_DEFEND, graze: sim.graze };
}

// ---------------------------------------------------------------------------------------------------------
// The panel
// ---------------------------------------------------------------------------------------------------------

export interface PanelScore {
  examiner: "Patchouli" | "Marisa" | "Yukari";
  subject: string;
  score: number;
  remark: string;
}

export interface Verdict {
  panel: PanelScore[];
  average: number;
  grade: "秀" | "優" | "良" | "可";
  honours: string;
}

const REMARKS: Record<PanelScore["examiner"], ReadonlyArray<readonly [number, string]>> = {
  Patchouli: [
    [85, "Rigorous. I shall shelve it where Marisa cannot reach."],
    [70, "Sound structure. The footnotes could rotate more."],
    [50, "The theory is thin, but it does exist."],
    [0, "This is not a thesis. This is weather."],
  ],
  Marisa: [
    [85, "Now THAT'S firepower! I'm borrowin' this one, ze."],
    [70, "Good and loud! Needs a bigger laser, though."],
    [50, "Kinda polite for danmaku, ain't it?"],
    [0, "I've had scarier tea, ze."],
  ],
  Yukari: [
    [85, "I knew how it would end, and still I leaned forward."],
    [70, "Charming. I read the ending first, naturally."],
    [50, "It stays politely on this side of the boundary."],
    [0, "I dozed off in the second half. And the first."],
  ],
};

/** Marks depend only on the card and how closely its author grazed it, so every reader sees the same verdict. */
export function judgeThesis(card: SpellCard, graze: number): Verdict {
  const sim = new SpellSim(card, false);
  let load = 0;
  while (!sim.over) {
    sim.step(0);
    load += sim.n;
  }
  const mean = load / sim.total;
  const em = card.emitters;
  const any = (f: (e: Emitter) => boolean) => em.some(f);
  const kinds = new Set(em.map((e) => e.kind)).size;
  const hues = new Set(em.map((e) => e.color)).size;
  const shapes = new Set(em.map((e) => e.shape)).size;
  const pct = (v: number) => Math.max(20, Math.min(100, Math.round(v)));

  const theory = pct(
    38 + em.length * 6 + shapes * 6 + (any((e) => e.mirror === 1) ? 12 : 0) + (any((e) => e.spin !== 0) ? 7 : 0) +
      (any((e) => e.spinAccel !== 0) ? 12 : 0) + kinds * 3 - (em.every((e) => e.shape === 3) ? 25 : 0)
  );
  const power = pct(24 + Math.sqrt(mean) * 3.6 + Math.sqrt(sim.fired) * 0.55 + (any((e) => e.kind === 5) ? 6 : 0));
  const wonder = pct(
    34 + (any((e) => e.curve !== 0) ? 13 : 0) + (any((e) => e.accel !== 0) ? 8 : 0) + card.climax * 0.14 + hues * 4 +
      (any((e) => e.start > 0) ? 8 : 0) + Math.min(16, Math.sqrt(graze) * 1.4)
  );
  const remark = (who: PanelScore["examiner"], s: number) => REMARKS[who].find(([min]) => s >= min)![1];
  const panel: PanelScore[] = [
    { examiner: "Patchouli", subject: "Theory", score: theory, remark: remark("Patchouli", theory) },
    { examiner: "Marisa", subject: "Firepower", score: power, remark: remark("Marisa", power) },
    { examiner: "Yukari", subject: "Boundaries", score: wonder, remark: remark("Yukari", wonder) },
  ];
  const average = Math.round((theory + power + wonder) / 3);
  const grade = average >= 88 ? "秀" : average >= 75 ? "優" : average >= 60 ? "良" : "可";
  const honours = { 秀: "Summa cum Danmaku", 優: "With Distinction", 良: "With Credit", 可: "Pass (Reimu Says Fine)" }[grade];
  return { panel, average, grade, honours };
}

// ---------------------------------------------------------------------------------------------------------
// Reference cards
// ---------------------------------------------------------------------------------------------------------

export interface PresetCard {
  /** Character id of the author */
  charId: string;
  card: SpellCard;
}

const preset = (charId: string, author: string, name: string, duration: number, climax: number, ems: Partial<Emitter>[]): PresetCard => ({
  charId,
  card: sanitizeCard({ name, author, skin: 0, duration, climax, seed: 9, emitters: ems.map(makeEmitter) }),
});

/** The department's reading list. Tests prove that each one can be cleared. */
export const PRESETS: ReadonlyArray<PresetCard> = [
  preset("cirno", "Cirno", "Ice Sign “Blind Spot (Peer Reviewed)”", 15, 20, [
    { shape: 1, kind: 1, color: 4, count: 5, interval: 26, speed: 38, spread: 12, spin: 0, offset: 14, curve: 14, mirror: 1 },
    { shape: 1, kind: 0, color: 5, count: 7, interval: 70, speed: 28, spread: 40, spin: 0, start: 8 },
  ]),
  preset("marisa", "Marisa Kirisame", "Magic Sign “Borrowed Stardust”", 20, 30, [
    { shape: 0, kind: 2, color: 2, count: 7, interval: 22, speed: 34, spin: 11, mirror: 1 },
    { shape: 0, kind: 2, color: 4, count: 10, interval: 90, speed: 24, spin: 18, start: 12, accel: 6 },
  ]),
  preset("yukari", "Yukari Yakumo", "Boundary “Wave and Particle, Abridged”", 22, 0, [
    { shape: 0, kind: 1, color: 6, count: 5, interval: 7, speed: 44, spin: 3, spinAccel: 7 },
  ]),
  preset("sakuya", "Sakuya Izayoi", "Time Sign “Office Hours Are Over”", 20, 20, [
    { shape: 2, kind: 3, color: 4, count: 7, interval: 64, speed: 14, accel: 18, spread: 16, spin: 0 },
    { shape: 0, kind: 3, color: 0, count: 14, interval: 80, speed: 26, spin: 13, start: 6 },
  ]),
  preset("yuyuko", "Yuyuko Saigyouji", "Resurrection Butterfly “Reduced Portion”", 24, 25, [
    { shape: 4, kind: 4, color: 7, count: 20, interval: 48, speed: 26, spin: 7 },
    { shape: 0, kind: 4, color: 6, count: 8, interval: 60, speed: 24, spin: -11, curve: 16, mirror: 1, start: 10 },
  ]),
  preset("koishi", "Koishi Komeiji", "Subconscious “Rose Seminar, Room Unknown”", 22, 35, [
    { shape: 4, kind: 0, color: 3, count: 15, interval: 44, speed: 30, spin: 12, curve: 22 },
    { shape: 4, kind: 1, color: 7, count: 15, interval: 44, speed: 26, spin: -12, curve: -22, start: 8 },
    { shape: 2, kind: 4, color: 6, count: 3, interval: 100, speed: 28, spread: 8, spin: 0, start: 5 },
  ]),
];

/** What a first-time author finds on the desk. */
export function starterCard(author: string, skin: number): SpellCard {
  return sanitizeCard({
    name: "Dream Sign “First Draft”", author, skin, duration: 20, climax: 20, seed: 9,
    emitters: [
      makeEmitter({ shape: 0, kind: 0, color: 0, count: 10, interval: 40, speed: 30, spin: 11 }),
      makeEmitter({ shape: 4, kind: 4, color: 6, count: 15, interval: 80, speed: 26, spin: -7, curve: 12, start: 6 }),
    ],
  });
}

/** A tasteful random draft: two or three layers with related colours. */
export function randomCard(author: string, skin: number, rnd: () => number = Math.random): SpellCard {
  const pick = <T>(a: ReadonlyArray<T>) => a[Math.floor(rnd() * a.length)]!;
  const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
  const hue = int(0, 7);
  const layers = int(2, 3);
  const emitters: Emitter[] = [];
  for (let i = 0; i < layers; i++) {
    const shape = pick([0, 0, 4, 1, 2, i > 0 ? 3 : 0]);
    const dense = shape === 0 || shape === 4;
    emitters.push(makeEmitter({
      shape,
      kind: int(0, 4),
      color: (hue + i * pick([1, 3, 4])) % 8,
      count: shape === 3 ? int(1, 3) : dense ? int(7, 16) : int(3, 7),
      interval: shape === 3 ? int(12, 24) : int(30, 72),
      speed: int(22, 40),
      accel: pick([0, 0, 0, 6, -4]),
      spin: shape === 2 ? 0 : int(-18, 18),
      spinAccel: pick([0, 0, 0, 5]),
      curve: pick([0, 0, 14, -14, 24]),
      spread: int(8, 30),
      mirror: pick([0, 0, 1]),
      start: i * int(3, 8),
    }));
  }
  const adjectives = ["Overdue", "Perfect", "Scarlet", "Forbidden", "Unpublished", "Sleepless", "Tenured", "Imperishable", "Footnoted"];
  const nouns = ["Seminar", "Blossom", "Midterm", "Moon", "Bibliography", "Snowfall", "Hypothesis", "Parade", "Cucumber"];
  const signs = ["Dream", "Star", "Moon", "Ice", "Heart", "Wind", "Boundary", "Flower", "Study"];
  return sanitizeCard({
    name: `${pick(signs)} Sign “${pick(adjectives)} ${pick(nouns)}”`,
    author, skin, duration: 20, climax: int(0, 40), seed: int(0, 255), emitters,
  });
}
