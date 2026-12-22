#!/usr/bin/env python3
"""Draw the props of the toys. Run pack_atlases.py afterwards.

  props/kogasa_umbrella.png   Kogasa's umbrella, shut and leaning, pretending to be lost property
  props/kogasa_open.png       the same, open: one eye, one tongue
  props/tanuki_leaves.png     a Shigaraki tanuki beside a heap of suspicious leaves
  props/miracle_mallet.png    Shinmyoumaru's, on its cushion
  props/tewi_shovel.png       free to a good home
  props/tanuki_tail.png       what gives the disguise away
"""

import math
import random
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "touhou" / "props"
INK = (30, 18, 40)
PLUM, PLUM_D, PLUM_L = (112, 74, 158), (80, 50, 122), (150, 112, 196)
RED, RED_D, RED_L = (214, 60, 74), (160, 34, 56), (240, 128, 132)
WOOD, WOOD_D = (190, 140, 82), (126, 84, 50)


class Pad:
    def __init__(self, w: int, h: int):
        self.img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        self.px = self.img.load()
        self.w, self.h = w, h

    def dot(self, x: float, y: float, c) -> None:
        x, y = int(x), int(y)
        if 0 <= x < self.w and 0 <= y < self.h:
            self.px[x, y] = (*c, 255)

    def box(self, x: int, y: int, w: int, h: int, c) -> None:
        for j in range(h):
            for i in range(w):
                self.dot(x + i, y + j, c)

    def oval(self, cx: float, cy: float, rx: float, ry: float, shade) -> None:
        """`shade` is a colour or f(u, v) with u, v in -1..1."""
        for y in range(int(cy - ry) - 1, int(cy + ry) + 2):
            for x in range(int(cx - rx) - 1, int(cx + rx) + 2):
                u, v = (x - cx) / rx, (y - cy) / ry
                if u * u + v * v <= 1:
                    self.dot(x, y, shade(u, v) if callable(shade) else shade)

    def outline(self) -> Image.Image:
        solid = {(x, y) for y in range(self.h) for x in range(self.w) if self.px[x, y][3]}
        for x, y in solid:
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if (x + dx, y + dy) not in solid:
                    self.dot(x + dx, y + dy, INK)
        return self.img


def shut() -> Image.Image:
    p = Pad(30, 52)
    # Leaning: everything slides right as it goes down
    lean = lambda y: 9 + y * 0.16
    for y in range(3, 8):
        p.dot(lean(y) + 2, y, WOOD_D)
    for y in range(7, 36):
        t = (y - 7) / 29
        half = 1.2 + 6.2 * math.sin(min(1, t * 1.12) * math.pi * 0.62)
        for i in range(-int(half), int(half) + 1):
            fold = (i + int(half)) % 4
            p.dot(lean(y) + 3 + i, y, PLUM_D if fold == 0 else PLUM_L if fold == 2 and i < 1 else PLUM)
    # Eye, half shut, watching who comes by
    ex, ey = lean(20) + 3, 20
    p.oval(ex, ey, 4.2, 3.2, (250, 244, 236))
    p.box(int(ex) - 4, ey - 3, 9, 2, PLUM_D)
    p.box(int(ex), ey - 1, 2, 3, RED_D)
    # Tongue
    for y in range(27, 37):
        for i in range(3):
            p.dot(lean(27) + 1 + i, y, RED_L if i == 0 else RED if y < 35 or i == 1 else RED_D)
    # One leg, one geta
    for y in range(36, 45):
        p.box(int(lean(y)) + 3, y, 2, 1, WOOD)
    p.box(13, 45, 10, 2, RED_D)
    p.box(14, 47, 2, 2, WOOD_D)
    p.box(19, 47, 2, 2, WOOD_D)
    return p.outline()


def opened() -> Image.Image:
    p = Pad(52, 56)
    p.box(25, 1, 2, 4, WOOD_D)
    for y in range(4, 25):
        half = 24 * math.sqrt(max(0, 1 - (1 - (y - 3) / 22) ** 2))
        for i in range(-int(half), int(half)):
            u = i / max(1, half)
            rib = abs((u * 3.5) % 1 - 0.5)
            c = PLUM_D if rib > 0.42 else PLUM_L if u < -0.2 and y < 14 else PLUM
            p.dot(26 + i, y, c)
    # Scalloped edge
    for k in range(7):
        x0 = 2 + k * 7
        for i in range(6):
            for j in range(3 if 0 < i < 5 else 1):
                p.dot(x0 + i, 24 + j, PLUM_D if j else PLUM)
    # The eye
    p.oval(26, 14, 8.6, 6.6, (252, 247, 240))
    p.oval(27, 15, 3.6, 4.2, RED)
    p.oval(27, 15, 1.6, 2.4, INK)
    p.box(25, 12, 2, 2, (255, 255, 255))
    # The tongue, very long
    for y in range(24, 46):
        s = math.sin((y - 24) * 0.24) * 2.6
        half = 3.4 if y < 41 else 3.4 - (y - 40) * 0.6
        for i in range(-int(half), int(half) + 1):
            p.dot(20 + s + i, y, RED_D if i == 0 else RED_L if i < 0 else RED)
    p.box(28, 26, 2, 28, WOOD)
    p.box(29, 26, 1, 28, WOOD_D)
    return p.outline()


LEAF = [(214, 142, 48), (184, 92, 40), (232, 178, 74), (146, 150, 58), (198, 110, 44)]


def leaf(p: Pad, x: int, y: int, k: int) -> None:
    a, b = LEAF[k % 5], LEAF[(k + 1) % 5]
    for dx, dy in ((0, 0), (1, 0), (2, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2), (2, 2)):
        p.dot(x + dx, y + dy, b if dx == 1 else a)


def tanuki() -> Image.Image:
    p = Pad(58, 54)
    fur = lambda u, v: (112, 80, 58) if u > 0.45 else (164, 122, 86) if u < -0.35 and v < 0.2 else (138, 102, 72)
    # Heap of leaves behind and to the right
    rng = random.Random(9)
    for k in range(110):
        a = rng.random()
        leaf(p, int(30 + a * 23), int(49 - math.sin(a * math.pi) ** 0.8 * 15 * rng.random()), k)
    # Tail, body, belly
    p.oval(7, 40, 6, 5, lambda u, v: (86, 60, 46) if int((u + 1) * 3) % 2 else (150, 112, 78))
    p.oval(20, 37, 13, 12.5, fur)
    p.oval(20, 38, 9.4, 9.4, lambda u, v: (246, 234, 208) if u + v < 0.7 else (218, 200, 168))
    p.box(19, 41, 3, 1, (184, 160, 128))
    p.oval(13, 49, 5, 2.6, (112, 80, 58))
    p.oval(27, 49, 5, 2.6, (112, 80, 58))
    # Head
    p.oval(11, 13, 3, 3, (112, 80, 58))
    p.oval(29, 13, 3, 3, (112, 80, 58))
    p.oval(20, 19, 10.5, 8.5, fur)
    for x in (14, 26):
        p.oval(x, 19, 3.6, 3, (74, 50, 42))
        p.box(x - 1, 18, 2, 2, (255, 252, 240))
        p.dot(x, 19, INK)
    p.oval(20, 23, 4.6, 3.2, (246, 234, 208))
    p.box(19, 21, 3, 2, INK)
    p.box(18, 25, 5, 1, (150, 60, 50))
    # Straw hat, a leaf on top
    for y in range(6, 14):
        half = 3 + (y - 6) * 1.75
        for i in range(-int(half), int(half) + 1):
            p.dot(20 + i, y, (206, 170, 96) if (i + y) % 3 else (164, 126, 66))
    for dx, dy in ((0, 0), (1, 0), (2, 0), (1, 1), (2, 1), (3, 1), (-1, -1), (0, -1), (1, -1)):
        p.dot(19 + dx, 4 + dy, (110, 160, 66) if dx != 1 else (74, 118, 48))
    # Sake flask and an unpaid tab
    p.oval(35, 40, 4, 5, lambda u, v: (240, 238, 230) if u < 0.4 else (204, 200, 196))
    p.box(34, 33, 3, 3, (222, 220, 214))
    p.box(34, 39, 3, 3, (60, 84, 150))
    p.box(5, 29, 5, 8, (236, 224, 190))
    p.box(6, 31, 3, 1, (110, 90, 80))
    p.box(6, 33, 3, 1, (110, 90, 80))
    for k, (x, y) in enumerate(((38, 47), (43, 49), (31, 49), (49, 48), (46, 45))):
        leaf(p, x, y, k)
    return p.outline()


def mallet() -> Image.Image:
    p = Pad(40, 40)
    # Cushion on a little stand
    p.box(6, 31, 28, 6, (150, 40, 60))
    p.oval(20, 31, 15, 4, lambda u, v: (206, 70, 92) if v < 0 else (176, 50, 74))
    for x in (5, 34):
        p.box(x, 29, 2, 3, (240, 196, 80))
    p.box(8, 37, 4, 2, WOOD_D)
    p.box(28, 37, 4, 2, WOOD_D)
    # Handle, up to the right
    for i in range(17):
        p.box(18 + i, 28 - i, 3, 2, WOOD if i % 5 else RED)
    # Head: a small gold barrel, tilted
    for t in range(-9, 10):
        for s in range(-6, 7):
            x, y = 17 + t * 0.72 + s * 0.7, 15 + t * 0.7 - s * 0.72
            band = abs(t) in (4, 5) or abs(t) == 9
            p.box(int(x), int(y), 2, 2, (250, 224, 130) if s < -3 else (196, 60, 60) if band else (232, 182, 60) if s < 3 else (186, 130, 40))
    for x, y in ((6, 6), (33, 20), (9, 24)):
        p.box(x, y - 1, 1, 3, (255, 250, 220))
        p.box(x - 1, y, 3, 1, (255, 250, 220))
    return p.outline()


def shovel() -> Image.Image:
    p = Pad(30, 46)
    # A mound, freshly turned
    p.oval(15, 41, 12, 4, lambda u, v: (120, 84, 56) if v < 0 else (88, 60, 44))
    for x, y in ((7, 38), (12, 36), (21, 39), (24, 41)):
        p.box(x, y, 2, 2, (150, 108, 72))
    p.box(14, 8, 3, 26, WOOD)
    p.box(16, 8, 1, 26, WOOD_D)
    p.box(9, 4, 13, 3, RED)
    p.box(9, 7, 2, 2, RED_D)
    p.box(20, 7, 2, 2, RED_D)
    p.box(11, 28, 9, 9, (170, 180, 196))
    p.box(12, 29, 2, 8, (214, 222, 234))
    # The carrot charm, so that nobody can say they did not know
    for i in range(6):
        p.box(20 + i // 3, 15 + i, max(1, 4 - i // 2), 1, (238, 130, 46))
    p.box(20, 12, 1, 3, (110, 160, 66))
    p.box(22, 12, 1, 3, (110, 160, 66))
    return p.outline()


def tail() -> Image.Image:
    p = Pad(22, 18)
    for k in range(40):
        t = k / 39
        x, y = 3 + t * 13, 14 - math.sin(t * 2.2) * 8
        r = 1.6 + 3.2 * math.sin(math.pi * min(1, t * 0.95 + 0.12))
        band = int(t * 5) % 2
        p.oval(x, y, r, r, (84, 58, 44) if band else (160, 118, 80))
    return p.outline()


if __name__ == "__main__":
    for name, fn in (("kogasa_umbrella", shut), ("kogasa_open", opened), ("tanuki_leaves", tanuki), ("tanuki_tail", tail), ("miracle_mallet", mallet), ("tewi_shovel", shovel)):
        im = fn()
        im.save(OUT / f"{name}.png")
        print(name, im.size)
