#!/usr/bin/env python3
"""
Visual QA renderer for regame/public/content/world/.
Composites ground.png + entities.json using the exact same coordinate & pivot
math as regame/src/client/sprites.ts, flags any props/cars clipping buildings,
and writes full + close-up PNG previews into regame/assets_raw/qa/.
"""

import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "public" / "content"
OUT = ROOT / "assets_raw" / "qa"


def get_rect(e: dict, img: Image.Image, ox: int, max_y: int, ts: int) -> tuple[int, int, int, int]:
    piv_x = e.get("pivotX", img.width / 2)
    piv_y = e.get("pivotY", img.height / 2)
    wx = (e["x"] + 0.5 + e.get("offX", 0) - ox) * ts
    wy = (max_y - (e["y"] + 0.5 + e.get("offY", 0)) + 1.0) * ts
    dy = round(wy - (img.height - piv_y))
    dx = round(wx - (img.width - piv_x)) if e.get("flipX") else round(wx - piv_x)
    return dx, dy, img.width, img.height


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    wdata = json.loads((CONTENT / "world" / "walkable.json").read_text())
    ents = json.loads((CONTENT / "world" / "entities.json").read_text())
    ground = Image.open(CONTENT / "world" / "ground.png").convert("RGBA")

    ox = wdata["origin"]["x"]
    oy = wdata["origin"]["y"]
    ts = wdata["tileSize"]
    max_y = oy + wdata["height"] - 1

    cache: dict[str, Image.Image] = {}
    draw_items = []
    building_boxes = []
    prop_boxes = []

    for e in ents:
        sp = e.get("sprite")
        if not sp:
            continue
        p = CONTENT / "sprites" / sp
        if not p.exists():
            continue
        if sp not in cache:
            cache[sp] = Image.open(p).convert("RGBA")
        img = cache[sp]
        dx, dy, w, h = get_rect(e, img, ox, max_y, ts)
        if e.get("flipX"):
            img = img.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        # Unified bottom-baseline Y-sort (matches proper 3/4 RPG depth!)
        bottom_y = dy + h
        draw_items.append((bottom_y, e.get("layer", 19), dx, dy, img, e))
        if e.get("kind") == "building" or sp.startswith(("buildings/", "boston/")) and "/props/" not in sp and "sign_" not in sp:
            building_boxes.append((e["id"], sp, dx, dy, dx + w, dy + h, e["x"], e["y"]))
        else:
            prop_boxes.append((e["id"], sp, dx, dy, dx + w, dy + h, e["x"], e["y"]))

    draw_items.sort(key=lambda t: (t[0], t[1]))
    canvas = ground.copy()
    for _, _, dx, dy, img, _ in draw_items:
        canvas.alpha_composite(img, (dx, dy))

    # Save overview (50% scale)
    overview = canvas.resize((canvas.width // 2, canvas.height // 2), Image.Resampling.NEAREST)
    overview.save(OUT / "qa_overview.png", optimize=True)

    # Save 1:1 close-up crops around all 4 Boston/MIT/Harvard districts
    CROPS = [
        ("qa_harvard_yard.png",   -22, 18, 960, 640),
        ("qa_mit_killian.png",     22, 18, 960, 640),
        ("qa_charles_bridge.png",   0,  0, 960, 600),
        ("qa_back_bay.png",       -14,-18, 960, 600),
    ]
    for fname, gx, gy, cw, ch in CROPS:
        cx = round((gx + 0.5 - ox) * ts)
        cy = round((max_y - (gy + 0.5) + 1.0) * ts)
        x0 = max(0, cx - cw // 2)
        y0 = max(0, cy - ch // 2)
        crop = canvas.crop((x0, y0, min(canvas.width, x0 + cw), min(canvas.height, y0 + ch)))
        crop.save(OUT / fname, optimize=True)

    # Check for props whose center lies inside a building's bottom-half doorway/wall zone
    clips = []
    for pid, psp, px1, py1, px2, py2, pgx, pgy in prop_boxes:
        pcx, pcy = (px1 + px2) / 2, (py1 + py2) / 2
        for bid, bsp, bx1, by1, bx2, by2, bgx, bgy in building_boxes:
            # Check bottom 60% of building facade (where doors/walls are)
            if bx1 + 8 < pcx < bx2 - 8 and (by1 + (by2 - by1) * 0.45) < pcy < by2 - 4:
                clips.append((pid, psp, (pgx, pgy), bid, bsp, (bgx, bgy)))

    print(f"Rendered QA previews into {OUT}")
    print(f"Found {len(clips)} props overlapping building facades/doorways:")
    for c in clips[:25]:
        print(" ", c)


if __name__ == "__main__":
    main()
