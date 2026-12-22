#!/usr/bin/env python3
"""
Remove background colour left inside sprite cut-outs, then repack with pack_atlases.py.

The original key removal only flooded in from the image edges, so holes that a sprite encloses (the gap in a torii,
the bars of a gate, the space under a deck) kept their white or magenta. White is legitimate on other sprites
(foam, rice, ice), so this works from an explicit list. Safe to run twice.
"""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "touhou"
DECK = (42, 28, 26, 255)

# sprite -> boxes (x0, y0, x1, y1) in which near-white is background
WHITE = {
    "props/torii_gate.png": [(20, 14, 61, 25)],
    "props/autumn_maple.png": [(0, 0, 68, 69)],
    "props/wooden_bench.png": [(3, 0, 53, 38)],
    "scarlet_gatehouse.png": [(54, 55, 94, 107)],
}
# sprite -> what the magenta key becomes: a dark deck in shadow, or nothing
MAGENTA = {
    "props/kappa_cable_tower.png": DECK,
    "props/kappa_catapult.png": DECK,
    "dragon_statue.png": (0, 0, 0, 0),
}


def is_key(r: int, g: int, b: int) -> bool:
    return min(r, b) > 45 and min(r, b) > g * 1.7 and abs(r - b) < 80


def main() -> None:
    for name, boxes in WHITE.items():
        im = Image.open(ROOT / name).convert("RGBA")
        px, n = im.load(), 0
        for x0, y0, x1, y1 in boxes:
            for y in range(max(0, y0), min(im.height, y1)):
                for x in range(max(0, x0), min(im.width, x1)):
                    r, g, b, a = px[x, y]
                    if a and min(r, g, b) >= 205 and max(r, g, b) - min(r, g, b) < 28:
                        px[x, y] = (0, 0, 0, 0)
                        n += 1
        im.save(ROOT / name)
        print(f"{name}: {n} white pixels cleared")
    for name, to in MAGENTA.items():
        im = Image.open(ROOT / name).convert("RGBA")
        px, n = im.load(), 0
        for y in range(im.height):
            for x in range(im.width):
                r, g, b, a = px[x, y]
                if a and is_key(r, g, b):
                    px[x, y] = to
                    n += 1
        im.save(ROOT / name)
        print(f"{name}: {n} key pixels replaced")


if __name__ == "__main__":
    main()
