/** Student Handbook: everything that is not needed at a glance. Its buttons are the former HUD pills, same ids and keys. */
import { appUrl } from "./base";
import { buzz } from "./haptics";
import type { SkinDef } from "./sprites";

/** Buttons that lead somewhere else, so the handbook gets out of the way. */
const LEAVES = new Set(["name-btn", "photo-btn", "passport-btn", "edit-btn", "thesis-btn", "incident-btn", "paper-btn", "wonders-btn", "spell-btn", "verify-btn", "timetable-btn"]);

/** Row of character faces cut from the sprite sheets. */
export function facePicker(skins: ReadonlyArray<SkinDef>, current: number, onPick: (idx: number) => void): HTMLElement {
  const grid = document.createElement("div");
  grid.className = "faces";
  skins.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.title = s.name;
    b.setAttribute("aria-label", s.name);
    b.setAttribute("aria-pressed", String(i === current));
    b.style.backgroundImage = `url("${appUrl(`content/sprites/${s.sprite}`)}")`;
    b.onclick = () => {
      grid.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-pressed", "true");
      onPick(i);
    };
    grid.append(b);
  });
  return grid;
}

export class Handbook {
  isOpen = false;
  private readonly panel = document.getElementById("handbook")!;
  private readonly btn = document.getElementById("handbook-btn")!;
  private readonly faces = document.getElementById("handbook-faces")!;
  private readonly skinBtn = document.getElementById("skin-btn")!;

  constructor(private readonly skins: ReadonlyArray<SkinDef>, private readonly skin: () => number, private readonly onSkin: (idx: number) => void) {
    this.btn.addEventListener("click", () => this.toggle());
    document.getElementById("handbook-close")!.addEventListener("click", () => this.close());
    this.panel.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest("button");
      if (b && LEAVES.has(b.id)) this.close();
      // Give the keyboard back to the campus, or Space would press the button again
      b?.blur();
    });
    this.skinBtn.addEventListener("click", () => {
      this.faces.hidden = !this.faces.hidden;
      this.skinBtn.setAttribute("aria-expanded", String(!this.faces.hidden));
    });
    window.addEventListener("pointerdown", (e) => {
      const t = e.target as Node;
      if (this.isOpen && !this.panel.contains(t) && !this.btn.contains(t)) this.close();
    }, true);
  }

  toggle(): void {
    if (this.isOpen) this.close();
    else this.open();
  }

  open(): void {
    this.isOpen = true;
    this.renderFaces();
    this.panel.classList.add("open");
    this.btn.setAttribute("aria-expanded", "true");
    this.btn.blur();
    buzz("light");
  }

  close(): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.panel.classList.remove("open");
    this.btn.setAttribute("aria-expanded", "false");
  }

  private renderFaces(): void {
    const card = document.getElementById("hb-face")!;
    const show = (i: number) => { card.style.backgroundImage = `url("${appUrl(`content/sprites/${this.skins[i]!.sprite}`)}")`; };
    show(this.skin());
    this.faces.replaceChildren(facePicker(this.skins, this.skin(), (i) => { this.onSkin(i); show(i); }));
  }
}
