/**
 * A window on the page that is moved by its frame and made bigger by its edges (`movable.ts`): the terminal and the
 * television. A double click on the frame puts it back where the page would have it. Where it is left is kept.
 * The box wants a 9px border, 25px along the top, and the class "movable".
 */
import { type Box, EDGES, fit, pull } from "./box";

export const MOVABLE_STYLE = `
.movable { cursor: move; }
.movable > div { cursor: auto; }
.movable > i { position: absolute; z-index: 1; touch-action: none; }
.movable > .n, .movable > .s { left: 6px; right: 6px; height: 7px; cursor: ns-resize; }
.movable > .e, .movable > .w { top: 6px; bottom: 6px; width: 9px; cursor: ew-resize; }
.movable > .n, .movable > .ne, .movable > .nw { top: -25px; }
.movable > .s, .movable > .se, .movable > .sw { bottom: -9px; }
.movable > .e, .movable > .ne, .movable > .se { right: -9px; }
.movable > .w, .movable > .nw, .movable > .sw { left: -9px; }
.movable > .ne, .movable > .nw, .movable > .se, .movable > .sw { width: 15px; height: 15px; }
.movable > .ne, .movable > .sw { cursor: nesw-resize; }
.movable > .nw, .movable > .se { cursor: nwse-resize; }
.movable > .se { background: repeating-linear-gradient(135deg, transparent 0 3px, #20301f 3px 4px); clip-path: polygon(100% 0, 100% 100%, 0 100%); }
@media (pointer: coarse) { .movable > .s { height: 18px; bottom: -14px; } .movable > .se { width: 28px; height: 28px; bottom: -14px; } }`;

/**
 * Puts the edges on `root`. `title` is whatever else than the frame itself it may be held by, `key` where it is kept,
 * `settle` is called whenever it has changed. What is returned puts it where it was left: call it on showing.
 */
export function movable(root: HTMLElement, title: Element, key: string, settle: () => void): () => void {
  /** Where it has been put, if it has been. */
  let put: Box | null = null;
  /** `null` puts it back. What is asked for is kept, though a small window shows less. */
  const place = (box: Box | null, keep = false): void => {
    put = box;
    const s = root.style, at = box && fit(box, { w: innerWidth, h: innerHeight });
    for (const [k, v] of [["left", at?.x], ["top", at?.y], ["width", at?.w], ["height", at?.h]] as const) s.setProperty(k, v === undefined ? "" : `${v}px`);
    s.right = s.bottom = at ? "auto" : "";
    settle();
    if (!keep) return;
    try {
      if (box) localStorage.setItem(key, JSON.stringify(box));
      else localStorage.removeItem(key);
    } catch { /* then it is forgotten */ }
  };
  /** Held by the frame or an edge, until it is let go. */
  const haul = (down: PointerEvent, how: string): void => {
    down.preventDefault();
    const r = root.getBoundingClientRect(), from: Box = { x: r.left, y: r.top, w: r.width, h: r.height };
    const move = (e: PointerEvent): void => place(pull(from, how, e.clientX - down.clientX, e.clientY - down.clientY, { w: innerWidth, h: innerHeight }));
    const up = (): void => {
      for (const t of ["pointerup", "pointercancel"]) window.removeEventListener(t, up, true);
      window.removeEventListener("pointermove", move, true);
      if (put) place(put, true);
    };
    // On the way down: nothing that is let go over such a box ever gets back up to the window
    window.addEventListener("pointermove", move, true);
    for (const t of ["pointerup", "pointercancel"]) window.addEventListener(t, up, true);
  };

  const edges = EDGES.map((e) => {
    const i = document.createElement("i");
    i.className = e;
    return i;
  });
  root.classList.add("movable");
  root.prepend(...edges);
  const frame = (e: Event): boolean => e.target === root || e.target === title;
  root.addEventListener("pointerdown", (e) => {
    const at = e.target as HTMLElement, how = frame(e) ? "move" : edges.includes(at) ? at.className : "";
    if (how && e.button === 0) haul(e, how);
  });
  root.addEventListener("dblclick", (e) => {
    if (frame(e)) place(null, true);
  });
  window.addEventListener("resize", () => place(put));
  try {
    const was = JSON.parse(localStorage.getItem(key) ?? "null") as Box | null;
    if (was && [was.x, was.y, was.w, was.h].every(Number.isFinite)) put = was;
  } catch { /* not allowed, or not what was left there */ }
  return () => place(put);
}
