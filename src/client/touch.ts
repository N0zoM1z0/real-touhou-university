/** Fingers. A second finger never makes a `click`, and there is no X on glass. */
const asks = (q: string): boolean => typeof matchMedia === "function" && matchMedia(q).matches;
/** Somebody whom a shaking screen makes unwell. */
export const CALM = asks("(prefers-reduced-motion: reduce)");
export const HANDS = asks("(pointer: coarse)");

const HOLD_MS = 650;

/** Press a button, with whichever finger is free. `held` is for keeping it down, and then lifting does nothing more. */
export function onPress(btn: HTMLButtonElement, press: () => void, held?: () => void): void {
  let finger = -1;
  let timer = 0;
  let liftedAt = -Infinity;
  const drop = () => {
    window.clearTimeout(timer);
    finger = -1;
  };
  btn.addEventListener("pointerdown", (e) => {
    if (finger >= 0 || e.button !== 0) return;
    finger = e.pointerId;
    if (held) {
      timer = window.setTimeout(() => {
        finger = -1;
        held();
      }, HOLD_MS);
    }
  });
  btn.addEventListener("pointerup", (e) => {
    liftedAt = performance.now();
    if (e.pointerId !== finger) return;
    drop();
    const r = btn.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) press();
  });
  for (const k of ["pointercancel", "pointerleave"] as const) btn.addEventListener(k, (e) => {
    if (e.pointerId === finger) drop();
  });
  btn.addEventListener("contextmenu", (e) => e.preventDefault());
  // A keyboard, or a screen reader: the finger has been seen to already
  btn.addEventListener("click", () => {
    if (performance.now() - liftedAt > 500) press();
  });
}

const upper = (s: string, at: number, all: string): string => (at === 0 || /[.!?(]\s*$/.test(all.slice(0, at)) ? s[0]!.toUpperCase() + s.slice(1) : s);

/** What we say to somebody with a keyboard, said to somebody without. */
export function inHand(text: string, hands = HANDS): string {
  if (!hands) return text;
  const trick = document.getElementById("trick-btn")?.firstChild?.textContent;
  return text
    .replace(/ ?\((?:Shift\+G or ↻ to switch|Press G to cast!)\)/g, "")
    .replace(/\bEsc(?=:| takes)/g, "“Go outside”")
    .replace(/WASD(?:\/| or )E\b/g, "An arrow")
    .replace(/\bR to (jump off|let go)/g, "“Let go” to $1")
    .replace(/\bShift\+X\b/g, (_, at: number, all: string) => upper("holding the button down", at, all))
    .replace(/\bX\b/g, (_, at: number, all: string) => upper("the button", at, all))
    .replace(/\bSpace\b/g, trick ? `“${trick}”` : "the red button");
}
