/** Nitori's garage (`garage.ts`): three shelves and a mirror. Fetched when the shutter goes up. */
import { CHARMS, charmOf, HORNS, hornOf, packKit, PAINTS, paintOf } from "../shared/kit";
import { hang } from "./vehicles";
import { honk } from "./horns";
import { openSheet } from "./sheet";

/** About what each paint looks like in the tin. */
const TINS = ["", "#d63c4a", "#ecb83c", "#5f9a50", "#209e96", "#3f86cf", "#8046b0", "#3a3244"];

export interface GarageHost {
  kit: number;
  /** Something to look at: the ride and whoever is on it, facing right (0) or down (1). */
  paint(ctx: CanvasRenderingContext2D, kit: number, view: 0 | 1): void;
  rideName: string;
  change(kit: number): void;
}

export function openGarage(host: GarageHost): void {
  let kit = host.kit;
  const body = document.createElement("div");
  body.className = "garage";
  const title = document.createElement("h2");
  title.textContent = "Nitori's Garage";
  const sub = document.createElement("p");
  sub.className = "sub";
  sub.textContent = `On the lift: ${host.rideName}. The same coat goes on everything you ride.`;
  const mirror = document.createElement("canvas");
  mirror.width = 176;
  mirror.height = 76;
  mirror.setAttribute("role", "img");
  const g = mirror.getContext("2d")!;
  body.append(title, sub, mirror);

  const show = () => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = "#c9b48c";
    g.fillRect(0, 0, 176, 76);
    g.fillStyle = "#b39c74";
    for (let x = 0; x < 176; x += 22) g.fillRect(x, 0, 1, 76);
    g.fillStyle = "#8d7858";
    g.fillRect(0, 58, 176, 18);
    g.imageSmoothingEnabled = false;
    g.setTransform(1, 0, 0, 1, 50, 44);
    host.paint(g, kit, 0);
    g.setTransform(1, 0, 0, 1, 130, 44);
    host.paint(g, kit, 1);
    mirror.setAttribute("aria-label", `${host.rideName}: ${PAINTS[paintOf(kit)]}, charm ${CHARMS[charmOf(kit)]}`);
  };

  const shelf = (name: string, items: ReadonlyArray<string>, get: () => number, set: (i: number) => void, face: (b: HTMLButtonElement, i: number) => void) => {
    const row = document.createElement("fieldset");
    const legend = document.createElement("legend");
    legend.textContent = name;
    row.append(legend);
    const all = items.map((label, i) => {
      const b = document.createElement("button");
      b.type = "button";
      face(b, i);
      const t = document.createElement("span");
      t.textContent = label;
      b.append(t);
      b.onclick = () => {
        set(i);
        mark();
        show();
        host.change(kit);
      };
      row.append(b);
      return b;
    });
    const mark = () => all.forEach((b, i) => b.setAttribute("aria-pressed", String(i === get())));
    mark();
    body.append(row);
  };

  shelf("Paint", PAINTS, () => paintOf(kit), (i) => (kit = packKit(i, charmOf(kit), hornOf(kit))), (b, i) => {
    const tin = document.createElement("i");
    if (TINS[i]) tin.style.background = TINS[i]!;
    else tin.className = "bare";
    b.append(tin);
  });
  shelf("Charm", CHARMS, () => charmOf(kit), (i) => (kit = packKit(paintOf(kit), i, hornOf(kit))), (b, i) => {
    if (i === 0) return;
    const c = document.createElement("canvas");
    c.width = 10;
    c.height = 13;
    hang(c.getContext("2d")!, i, 5, 0, 0);
    b.append(c);
  });
  shelf("Horn", HORNS, () => hornOf(kit), (i) => {
    kit = packKit(paintOf(kit), charmOf(kit), i);
    honk(i);
  }, () => {});

  show();
  openSheet({ label: "Nitori's Garage", body });
}
