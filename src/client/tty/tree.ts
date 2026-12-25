/** How one piece of glass becomes several (`tree.ts`): cuts, and cuts in cuts. Nothing in here has ever seen a screen. */
export type Cut<P> = { leaf: P } | { row: boolean; a: Cut<P>; b: Cut<P>; /** How much of it `a` has. */ r: number };
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** The line between two halves. */
export interface Seam<P> extends Box {
  of: Extract<Cut<P>, { row: boolean }>;
  /** What it is a cut of. */
  all: Box;
}
export type Way = "left" | "right" | "up" | "down";
const WHOLE: Box = { x: 0, y: 0, w: 1, h: 1 };

export const leaves = <P>(n: Cut<P>): P[] => ("leaf" in n ? [n.leaf] : [...leaves(n.a), ...leaves(n.b)]);

/** `fresh` is to the right of `at`, or under it. */
export function divide<P>(n: Cut<P>, at: P, row: boolean, fresh: P, r = 0.5): Cut<P> {
  if ("leaf" in n) return n.leaf === at ? { row, a: n, b: { leaf: fresh }, r: bound(r) } : n;
  return { ...n, a: divide(n.a, at, row, fresh, r), b: divide(n.b, at, row, fresh, r) };
}

/** Whoever was next to it has the room now. Null: there was nobody else. */
export function without<P>(n: Cut<P>, gone: P): Cut<P> | null {
  if ("leaf" in n) return n.leaf === gone ? null : n;
  const a = without(n.a, gone), b = without(n.b, gone);
  return a && b ? { ...n, a, b } : (a ?? b);
}

export function swapped<P>(n: Cut<P>, p: P, q: P): Cut<P> {
  if ("leaf" in n) return { leaf: n.leaf === p ? q : n.leaf === q ? p : n.leaf };
  return { ...n, a: swapped(n.a, p, q), b: swapped(n.b, p, q) };
}

const halves = <P>(n: Extract<Cut<P>, { row: boolean }>, at: Box): [Box, Box] => (n.row
  ? [{ ...at, w: at.w * n.r }, { ...at, x: at.x + at.w * n.r, w: at.w * (1 - n.r) }]
  : [{ ...at, h: at.h * n.r }, { ...at, y: at.y + at.h * n.r, h: at.h * (1 - n.r) }]);

export function boxes<P>(n: Cut<P>, at = WHOLE, into = new Map<P, Box>()): Map<P, Box> {
  if ("leaf" in n) return into.set(n.leaf, at);
  const [a, b] = halves(n, at);
  boxes(n.a, a, into);
  return boxes(n.b, b, into);
}

export function seams<P>(n: Cut<P>, at = WHOLE): Array<Seam<P>> {
  if ("leaf" in n) return [];
  const [a, b] = halves(n, at);
  return [{ x: b.x, y: b.y, w: n.row ? 0 : at.w, h: n.row ? at.h : 0, of: n, all: at }, ...seams(n.a, a), ...seams(n.b, b)];
}

/** The next one that way, the nearest if there are several, and round the edge if there is none. */
export function beside<P>(n: Cut<P>, from: P, way: Way): P | null {
  const all = boxes(n), me = all.get(from), flat = way === "left" || way === "right", back = way === "left" || way === "up";
  if (!me) return null;
  let best: P | null = null, least = Infinity;
  for (const [p, b] of all) {
    if (p === from) continue;
    const over = flat ? Math.min(b.y + b.h, me.y + me.h) - Math.max(b.y, me.y) : Math.min(b.x + b.w, me.x + me.w) - Math.max(b.x, me.x);
    if (over < 1e-6) continue;
    const gap = flat ? (back ? me.x - b.x - b.w : b.x - me.x - me.w) : back ? me.y - b.y - b.h : b.y - me.y - me.h;
    const far = (gap < -1e-6 ? gap + 2 : gap) - over * 0.001;
    if (far < least) {
      least = far;
      best = p;
    }
  }
  return best;
}

/** Moves the seam that is next to it on that side, or failing that the one on the other. */
export function grow<P>(n: Cut<P>, at: P, way: Way, by = 0.06): boolean {
  if ("leaf" in n) return false;
  const inA = leaves(n.a).includes(at);
  if (!inA && !leaves(n.b).includes(at)) return false;
  if (grow(inA ? n.a : n.b, at, way, by)) return true;
  if (n.row !== (way === "left" || way === "right")) return false;
  n.r = bound(n.r + (way === "right" || way === "down" ? by : -by));
  return true;
}

export const bound = (r: number): number => Math.max(0.15, Math.min(0.85, r));

/** Everybody the same, side by side or as tiles. */
export function even<P>(all: readonly P[], row: boolean, tiles = false): Cut<P> {
  if (all.length === 1) return { leaf: all[0]! };
  const half = tiles ? Math.ceil(all.length / 2) : 1;
  return { row, a: even(all.slice(0, half), tiles ? !row : row, tiles), b: even(all.slice(half), tiles ? !row : row, tiles), r: half / all.length };
}

/** A line as `tmux` reads it: words, and quotes round some of them. */
export function wordsOf(line: string): string[] {
  const out: string[] = [];
  for (const m of line.matchAll(/"((?:\\.|[^"])*)"|'([^']*)'|(\\?\S+)/g)) {
    if (m[3]?.startsWith("#") && !/^#[SHWI]/.test(m[3])) break;
    out.push(m[1]?.replace(/\\(.)/g, "$1") ?? m[2] ?? m[3]!.replace(/^\\/, ""));
  }
  return out;
}
