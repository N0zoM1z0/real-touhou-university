/** At Ran's table: one row says when, one row says what, and the brush does it in front of you. */
import { Do, DOS, HAND_MAX, type Strip, When, WHENS } from "../shared/slips";
import { closeSheet, openSheet } from "./sheet";
import { drawDo, drawWhen } from "./slip_art";
import { slipSound } from "./slip_sound";

const DRAW_MS = 460;
const CSS = `
.slip-desk h2 { margin-bottom: 2px; }
.slip-desk .sub { margin-bottom: 8px; }
.slip-desk .slip-work { display: grid; grid-template-columns: minmax(0, 1fr) 132px; gap: 4px 22px; align-items: end; }
.slip-desk h3 { font: 600 15px/1.3 var(--serif); color: var(--ink-2); margin: 8px 0 5px; }
.slip-row { display: grid; gap: 7px; grid-template-columns: repeat(6, minmax(0, 1fr)); }
.slip-row button { position: relative; display: grid; justify-items: center; align-content: space-between; min-width: 0; padding: 5px 1px 7px; border: 1px solid var(--rule); border-radius: 1px; background: #fdf8ea; box-shadow: 1px 2px 0 rgba(43, 32, 32, 0.18); transition: transform 0.12s, box-shadow 0.12s; }
.slip-row button canvas { width: 100%; max-width: 66px; }
.slip-row button span { font: 600 14px/1.15 var(--serif); min-height: 32px; display: grid; place-items: center; text-align: center; }
.slip-row button:hover { background: #fffdf4; }
.slip-row button[aria-pressed="true"] { transform: translateY(-5px); border-color: var(--seal); box-shadow: 0 0 0 1px var(--seal), 2px 7px 0 rgba(43, 32, 32, 0.22); }
.slip-row button[aria-pressed="true"]::before { content: ""; position: absolute; top: 0; left: 26%; right: 26%; height: 4px; background: var(--seal); }
.slip-desk .slip-made { grid-column: 2; grid-row: 1 / span 4; display: grid; justify-items: center; gap: 9px; }
.slip-paper { position: relative; width: 116px; padding: 14px 8px 10px; background: #fdf8ea; border: 1px solid var(--ink); box-shadow: 3px 4px 0 rgba(43, 32, 32, 0.28); display: grid; justify-items: center; transform-origin: 50% 0; }
.slip-paper::before { content: ""; position: absolute; top: 5px; width: 40px; height: 5px; background: var(--seal); }
.slip-paper canvas { width: 98px; height: 98px; }
.slip-paper hr { width: 60%; border: 0; border-top: 1px dashed var(--rule); margin: 2px 0; }
.slip-paper.off { animation: slip-off 0.3s ease-in; }
@keyframes slip-off { to { transform: translate(-30px, 90px) rotate(-16deg) scale(0.4); opacity: 0; } }
.slip-desk .slip-made .btn { width: 100%; }
.slip-hand { display: flex; justify-content: center; gap: 4px; min-height: 24px; }
.slip-hand i { width: 13px; height: 22px; border: 1px dashed var(--rule); }
.slip-hand i.full { border: 1px solid var(--ink); background: linear-gradient(var(--seal) 3px, #fdf8ea 3px); }
.sheet.slip-sheet { width: min(720px, 100%); }
@media (max-width: 560px) {
  .sheet.slip-sheet { padding: 14px 14px 12px; }
  .slip-desk h2 { font-size: 20px; }
  .slip-desk .sub { font-size: 14px; line-height: 1.3; }
  .slip-desk .slip-work { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .slip-desk .slip-made { grid-column: 1; grid-row: auto; grid-template-columns: auto minmax(0, 1fr); align-items: center; margin-top: 10px; gap: 6px 14px; }
  .slip-paper { grid-row: 1 / span 2; width: auto; grid-template-columns: auto auto; padding: 10px 6px 4px; }
  .slip-paper canvas { width: 74px; height: 74px; }
  .slip-paper hr { display: none; }
  .slip-row { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .slip-row button { grid-template-columns: 40px minmax(0, 1fr); align-items: center; padding: 4px 2px; }
  .slip-row button canvas { width: 40px; }
  .slip-row button span { font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) { .slip-paper.off { animation: none; } }`;

export interface DeskHost {
  /** How many we hold already. */
  held(): number;
  take(s: Strip): void;
  /** Whatever she has to say about it. */
  onClose(): void;
}

let last: { when: When; act: Do } = { when: When.Noise, act: Do.Hop };

function sheetOf(size: number, draw: (g: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const c = document.createElement("canvas"), k = Math.min(3, Math.ceil(window.devicePixelRatio || 1));
  c.width = c.height = size * k;
  c.setAttribute("aria-hidden", "true");
  const g = c.getContext("2d")!;
  g.scale((size * k) / 100, (size * k) / 100);
  draw(g);
  return c;
}

export function openDesk(host: DeskHost): void {
  if (!document.getElementById("slip-css")) {
    const css = document.createElement("style");
    css.id = "slip-css";
    css.textContent = CSS;
    document.head.append(css);
  }
  let { when, act } = last, row = 0, frame = 0, taken = host.held();
  const body = document.createElement("div"), work = document.createElement("div");
  body.className = "slip-desk";
  work.className = "slip-work";
  const title = document.createElement("h2"), sub = document.createElement("p");
  title.textContent = "Ran's slips (式神の札)";
  sub.className = "sub";
  sub.textContent = "One for when, one for what. It goes on somebody's back, where nobody can reach.";

  const made = document.createElement("div"), slip = document.createElement("div"), take = document.createElement("button"), hand = document.createElement("div");
  made.className = "slip-made";
  slip.className = "slip-paper";
  hand.className = "slip-hand";
  take.type = "button";
  take.className = "btn red";
  const top = sheetOf(98, () => {}), low = sheetOf(98, () => {});
  slip.append(top, document.createElement("hr"), low);
  slip.setAttribute("role", "img");
  made.append(slip, take, hand);

  /** Which halves are being drawn, since when. */
  const wet = { top: 0, low: 0 };
  const paint = (now: number): void => {
    frame = 0;
    let more = false;
    for (const [c, at, draw] of [[top, wet.top, (g: CanvasRenderingContext2D, u: number) => drawWhen(g, when, u)], [low, wet.low, (g: CanvasRenderingContext2D, u: number) => drawDo(g, act, u)]] as const) {
      const u = Math.max(0, Math.min(1, (now - at) / DRAW_MS)), g = c.getContext("2d")!;
      g.clearRect(0, 0, 100, 100);
      draw(g, u);
      if (u < 1) more = true;
    }
    if (more && body.isConnected) frame = requestAnimationFrame(paint);
  };
  const again = (which: "top" | "low" | "both"): void => {
    const now = performance.now();
    if (which !== "low") wet.top = now;
    if (which !== "top") wet.low = now + (which === "both" ? DRAW_MS : 0);
    slip.setAttribute("aria-label", `When ${WHENS[when]}, ${DOS[act]}`);
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const mark = (): void => {
    whens.forEach((b, i) => b.setAttribute("aria-pressed", String(i === when)));
    dos.forEach((b, i) => b.setAttribute("aria-pressed", String(i === act)));
    take.textContent = taken >= HAND_MAX ? "Both hands full" : "Take it";
    take.disabled = taken >= HAND_MAX;
    hand.setAttribute("aria-label", `${taken} of ${HAND_MAX} in your hand`);
    hand.replaceChildren(...Array.from({ length: HAND_MAX }, (_, i) => {
      const s = document.createElement("i");
      s.className = i < taken ? "full" : "";
      return s;
    }));
  };
  const choose = (r: number, i: number): void => {
    row = r;
    if (r === 0) when = i;
    else act = i;
    last = { when, act };
    slipSound("brush", 0.8);
    again(r === 0 ? "top" : "low");
    mark();
  };
  const shelf = (r: number, name: string, words: readonly string[], draw: (g: CanvasRenderingContext2D, i: number) => void): HTMLButtonElement[] => {
    const head = document.createElement("h3"), all = document.createElement("div");
    head.textContent = name;
    all.className = "slip-row";
    all.setAttribute("role", "group");
    all.setAttribute("aria-label", name);
    const list = words.map((w, i) => {
      const b = document.createElement("button"), t = document.createElement("span");
      b.type = "button";
      t.textContent = w;
      b.append(sheetOf(66, (g) => draw(g, i)), t);
      b.onclick = () => choose(r, i);
      return b;
    });
    all.append(...list);
    work.append(head, all);
    return list;
  };
  const whens = shelf(0, "When", WHENS, (g, i) => drawWhen(g, i as When));
  const dos = shelf(1, "Then", DOS, (g, i) => drawDo(g, i as Do));
  work.append(made);
  body.append(title, sub, work);

  const grab = (): void => {
    if (taken >= HAND_MAX || slip.classList.contains("off")) return;
    host.take({ when, act, gen: 0, slant: false });
    taken++;
    slipSound("take");
    slip.classList.add("off");
    window.setTimeout(() => {
      slip.classList.remove("off");
      again("both");
      mark();
      if (taken >= HAND_MAX) closeSheet();
    }, 290);
  };
  take.onclick = grab;

  const key = (e: KeyboardEvent): void => {
    const way = e.key === "ArrowLeft" || e.key === "a" ? -1 : e.key === "ArrowRight" || e.key === "d" ? 1 : 0;
    if (way) {
      const n = row ? DOS.length : WHENS.length;
      choose(row, ((row ? act : when) + way + n) % n);
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "w" || e.key === "s") {
      row = e.key === "ArrowUp" || e.key === "w" ? 0 : 1;
      (row ? dos[act] : whens[when])!.focus();
    } else if (e.key === "Enter" || e.key.toLowerCase() === "x") {
      if (!e.repeat) grab();
    } else return;
    e.preventDefault();
  };
  window.addEventListener("keydown", key, true);
  mark();
  openSheet({ label: "Ran's slips", className: "slip-sheet", body, onClose: () => {
    window.removeEventListener("keydown", key, true);
    cancelAnimationFrame(frame);
    host.onClose();
  } });
  again("both");
}
