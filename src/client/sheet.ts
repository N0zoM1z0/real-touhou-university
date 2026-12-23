/** A sheet of paper over the campus: the timetable and the stamp card. */
let open: { root: HTMLElement; key: (e: KeyboardEvent) => void; onClose?: () => void } | null = null;

export function isSheetOpen(): boolean {
  return open !== null;
}

export function closeSheet(): void {
  if (!open) return;
  const o = open;
  open = null;
  window.removeEventListener("keydown", o.key, true);
  o.root.remove();
  for (const el of document.body.children) el.removeAttribute("inert");
  o.onClose?.();
}

export function openSheet(o: { label: string; className?: string; body: HTMLElement; shutKey?: string; onClose?: () => void }): void {
  closeSheet();
  const root = document.createElement("div");
  root.className = "sheet-back";
  const card = document.createElement("article");
  card.className = `sheet paper ${o.className ?? ""}`;
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "true");
  card.setAttribute("aria-label", o.label);
  card.tabIndex = -1;
  const x = document.createElement("button");
  x.type = "button";
  x.className = "x";
  x.setAttribute("aria-label", "Close");
  x.textContent = "✕";
  x.onclick = closeSheet;
  card.append(x, o.body);
  root.append(card);
  root.addEventListener("pointerdown", (e) => { if (e.target === root) closeSheet(); });
  const key = (e: KeyboardEvent) => {
    if (e.key === "Tab" || e.key === "Enter" || e.key === " ") return;
    e.stopPropagation();
    if (e.key === "Escape" || e.key.toLowerCase() === o.shutKey) { e.preventDefault(); closeSheet(); }
  };
  window.addEventListener("keydown", key, true);
  open = { root, key, onClose: o.onClose };
  // The campus is still there, but not to be touched
  for (const el of document.body.children) if (el.id !== "notices") el.toggleAttribute("inert", true);
  document.body.append(root);
  card.focus();
}
