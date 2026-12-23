/** What the campus tells you in passing: notices on slips of paper, and the name of the place you walk into. */
import { inHand } from "./touch";
import { sealLabel } from "./seal";

const MAX_NOTICES = 2;

const box = document.getElementById("notices");
const place = document.getElementById("place");
let placeTimer = 0;

/** At most two slips at a time; a third pushes out the oldest. */
export function showNotice(text: string, ms = 3000): void {
  if (!box) return;
  const key = inHand(text.trim());
  let slip = Array.from(box.children).find((c) => (c as HTMLElement).dataset.key === key) as HTMLElement | undefined;
  if (!slip) {
    while (box.children.length >= MAX_NOTICES) box.firstElementChild!.remove();
    slip = document.createElement("p");
    slip.dataset.key = key;
    sealLabel(slip, key);
    box.append(slip);
  }
  window.clearTimeout(Number(slip.dataset.timer));
  const current = slip;
  slip.dataset.timer = String(window.setTimeout(() => current.remove(), ms));
}

/** Large title in the corner, like the name of a stage. */
export function showPlace(title: string, sub = "", ms = 2800): void {
  if (!place) return;
  const [b, small] = place.children as unknown as [HTMLElement, HTMLElement];
  b.textContent = title;
  small.textContent = sub;
  place.classList.add("show");
  window.clearTimeout(placeTimer);
  placeTimer = window.setTimeout(() => place.classList.remove("show"), ms);
}
