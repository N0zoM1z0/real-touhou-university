#!/usr/bin/env python3
"""Draw the Gap Stations and the bamboo groves. Run pack_atlases.py afterwards.

  gap_station.png          two cedar posts holding a rift open, a bow on each corner, eyes looking out
  props/bamboo_grove.png   the bamboo cluster massed seven deep, darker towards the back
"""

import math
from pathlib import Path

from PIL import Image

SPRITES = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "touhou"
INK = (24, 14, 34, 255)


def grove() -> Image.Image:
    src = Image.open(SPRITES / "props" / "bamboo_cluster.png").convert("RGBA")
    flip = src.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    img = Image.new("RGBA", (112, 118), (0, 0, 0, 0))

    def layer(copy: Image.Image, x: int, y: int, k: float) -> None:
        c = copy.copy()
        px = c.load()
        for j in range(c.height):
            for i in range(c.width):
                r, g, b, a = px[i, j]
                # Stalks sink into shade towards the ground
                s = k * (1 - 0.35 * max(0, (j - 48) / 34))
                px[i, j] = (int(r * s + 10 * (1 - k)), int(g * s + 20 * (1 - k)), int(b * s + 26 * (1 - k)), 255 if a > 127 else 0)
        img.alpha_composite(c, (x, y))

    for x, y, k, copy in (
        (-2 + 4, 0, 0.4, flip), (38, 2, 0.4, src), (20, 6, 0.48, flip),
        (0, 14, 0.62, src), (42, 16, 0.62, flip),
        (22, 26, 0.8, src), (0, 35, 0.95, flip), (44, 36, 0.95, src),
    ):
        layer(copy, x, y, k)
    return img


def gap_station() -> Image.Image:
    W, H = 128, 104
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = img.load()

    def rect(x: int, y: int, w: int, h: int, c) -> None:
        for j in range(max(0, y), min(H, y + h)):
            for i in range(max(0, x), min(W, x + w)):
                px[i, j] = (*c[:3], 255)

    # The rift: a lens between the posts, its edge torn a little
    cx, cy, rx, ry = 64, 50, 46, 27
    half = lambda x: ry * max(0.0, 1 - (abs(x - cx) / rx) ** 1.7) ** 0.8 + 1.4 * math.sin(x * 0.55) * (1 - abs(x - cx) / rx)
    for x in range(cx - rx, cx + rx + 1):
        hh = half(x)
        for y in range(int(cy - hh) - 3, int(cy + hh) + 4):
            d = hh - abs(y - cy)
            if d < -3:
                continue
            if d < -1.5:
                c = INK
            elif d < 0.6:
                c = (226, 190, 255, 255)
            elif d < 2.6:
                c = (150, 84, 214, 255)
            else:
                # Folds of violet, slower towards the middle
                v = math.sin(x * 0.11 + 2.2 * math.sin(y * 0.13)) + math.sin((x - cx) * 0.05 - y * 0.17)
                c = (74, 32, 122, 255) if v > 0.75 else (54, 22, 96, 255) if v > -0.35 else (36, 14, 70, 255)
            if 0 <= y < H:
                px[x, y] = c

    def eye(ex: int, ey: int, w: int, h: int, look: int = 0) -> None:
        for x in range(-w - 1, w + 2):
            lid = h * (1 - (abs(x) / (w + 0.6)) ** 1.8) if abs(x) <= w else -0.5
            for y in range(-h - 1, h + 2):
                d = lid - abs(y)
                if d < -1:
                    continue
                q = (ex + x, ey + y)
                if d < 0:
                    px[q] = INK
                elif math.hypot(x - look, y) <= h * 0.42:
                    px[q] = INK
                elif math.hypot(x - look, y) <= h * 0.85:
                    px[q] = (200, 30, 58, 255)
                else:
                    px[q] = (250, 238, 224, 255)

    eye(64, 50, 12, 7)
    for args in ((44, 40, 6, 3, 1), (85, 41, 6, 3, -1), (42, 59, 5, 3, 1), (87, 60, 6, 3, -1), (64, 33, 6, 3, 0), (65, 67, 6, 3, 0), (31, 50, 4, 2, 0), (98, 50, 4, 2, 0)):
        eye(*args)

    # Posts
    for x in (10, 108):
        rect(x - 1, 6, 12, 88, INK)
        rect(x, 7, 10, 86, (96, 62, 48))
        rect(x, 7, 3, 86, (136, 94, 70))
        rect(x + 8, 7, 2, 86, (66, 40, 36))
        for y in range(16, 88, 13):
            rect(x + 3 + (y // 13) % 3, y, 1, 7, (74, 46, 40))
        rect(x - 3, 3, 16, 6, INK)          # cap
        rect(x - 2, 4, 14, 3, (74, 78, 96))
        rect(x - 5, 91, 20, 11, INK)        # stone foot
        rect(x - 4, 92, 18, 9, (132, 130, 136))
        rect(x - 4, 92, 18, 3, (170, 168, 170))

    # Bows where the rift is tied to each post
    red, hi, lo = (206, 34, 62), (240, 92, 108), (140, 20, 48)
    for bx in (15, 113):
        for side in (-1, 1):
            for i in range(1, 13):
                h = 2 + round(i * 0.62) if i < 11 else 6
                x = bx + side * i
                for y in range(50 - h - 1, 50 + h + 2):
                    if 0 <= x < W:
                        edge = abs(y - 50) == h + 1 or i == 12
                        px[x, y] = INK if edge else (*(hi if y < 50 - h * 0.35 else lo if y > 50 + h * 0.5 else red), 255)
            for i in range(17):             # tails
                x = bx + side * (2 + i // 4)
                rect(x - 2, 53 + i, 5, 1, INK)
                rect(x - 1, 53 + i, 3, 1, red if i % 6 else lo)
        rect(bx - 3, 46, 7, 9, INK)
        rect(bx - 2, 47, 5, 7, red)
        rect(bx - 2, 47, 5, 2, hi)
    return img


if __name__ == "__main__":
    gap_station().save(SPRITES / "gap_station.png")
    grove().save(SPRITES / "props" / "bamboo_grove.png")
    print("gap_station.png, props/bamboo_grove.png")
