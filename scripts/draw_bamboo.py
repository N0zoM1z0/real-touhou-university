#!/usr/bin/env python3
"""Draw the bamboo of the Forest of the Lost. Run pack_atlases.py afterwards.

  props/bamboo_cluster.png   a clump on one tile, taller than it is sensible to be
  props/bamboo_thin.png      five young ones with a lot of sky between them
  props/bamboo_low.png       for beside roads and in front of doors
  props/bamboo_grove.png     three tiles by two of it, going pale towards the back
  props/bamboo_mouth.png     where two clumps lean together, and it is dark behind them
"""

import math
import random
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "touhou" / "props"

# Dark side, body, light side, glint, node; near ones first
NEAR = ((22, 58, 48), (52, 112, 70), (104, 160, 84), (188, 214, 128), (212, 222, 160))
OLD = ((40, 62, 40), (104, 126, 62), (156, 170, 84), (214, 214, 136), (228, 222, 164))
MID = ((26, 74, 66), (48, 108, 84), (82, 142, 102), (134, 184, 130), (152, 196, 146))
FAR = ((52, 104, 94), (68, 124, 108), (88, 146, 122), (112, 168, 138), (124, 178, 148))
LEAF_NEAR = ((24, 66, 50), (50, 112, 64), (98, 158, 72), (160, 200, 100))
LEAF_FAR = ((44, 98, 86), (62, 122, 100), (86, 148, 114), (110, 168, 130))


BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


class Cane:
    def __init__(self, img: Image.Image, seed: int):
        self.img, self.px, self.r = img, img.load(), random.Random(seed)

    def dot(self, x: float, y: float, c) -> None:
        x, y = int(x), int(y)
        if 0 <= x < self.img.width and 0 <= y < self.img.height:
            self.px[x, y] = (*c, 255)

    def leaf(self, x: float, y: float, way: int, n: int, tones) -> None:
        """One blade: two pixels thick at the stem and none at the tip, hanging."""
        light = self.r.random() < 0.45
        for i in range(n):
            fx, fy = x + way * i, y + (i + 1) // 2 + i * i // 24
            self.dot(fx, fy, tones[2 if light else 1])
            if i < n - 1:
                self.dot(fx, fy + 1, tones[1 if light else 0])
        if light:
            self.dot(x + way * 2, y + 1, tones[3])

    def spray(self, x: float, y: float, size: int, tones) -> None:
        for way in (-1, 1):
            for k in range(size):
                self.leaf(x + way, y + k * 2 - size, way, self.r.randint(5, 8), tones)

    def stalk(self, x: float, foot: int, top: int, lean: float, w: int, tones, leaves, spray: int) -> None:
        tall = foot - top
        step = self.r.randint(13, 17)
        at = lambda u: x + lean * u + lean * 0.5 * u * u
        node = foot - self.r.randint(5, step)
        dark, body, light, glint, ring = tones
        for y in range(foot, top, -1):
            u = (foot - y) / tall
            thick = max(1, round(w * (1 - u * u * 0.55)))
            cx = round(at(u))
            for i in range(thick):
                c = body if 0 < i < thick - 1 else light if i == 0 else dark
                if thick >= 5 and i == 1:
                    c = glint if (y // 5) % 3 else light
                self.dot(cx + i, y, c)
            if y == node:
                for i in range(-1, thick + 1):
                    self.dot(cx + i, y, dark)
                    if 0 <= i < thick:
                        self.dot(cx + i, y - 1, ring)
                # A twig, and what hangs off it
                if u > 0.42:
                    way = self.r.choice((-1, 1))
                    n = self.r.randint(4, 9)
                    for i in range(n):
                        self.dot(cx + (thick if way > 0 else 0) + way * i, y - 1 - i * 0.5, dark)
                    self.spray(cx + way * (n + 1), y - 1 - n * 0.5, self.r.randint(2, 3), leaves)
                node -= round(step * (1 - u * 0.25))
        # The tip bends over with the weight of itself
        tx, ty = at(1), top
        way = 1 if lean >= 0 else -1
        for i in range(spray * 4):
            tx += way * (0.35 + i * 0.05)
            ty += -0.7 + i * 0.1
            self.dot(tx, ty, tones[1])
            if i % 3 == 1:
                self.spray(tx, ty, 2, leaves)


def ground(c: Cane, x0: int, x1: int, foot: int) -> None:
    """Fallen leaves, and a shoot or two."""
    for _ in range((x1 - x0) // 3):
        x, y = c.r.randint(x0, x1), foot + c.r.randint(-5, 3)
        col = c.r.choice(((150, 142, 82), (118, 124, 70), (176, 160, 98), (60, 96, 58)))
        for i in range(c.r.randint(2, 4)):
            c.dot(x + i, y + i // 2, col)


def clump(w: int, h: int, seed: int, rows) -> Image.Image:
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    c = Cane(img, seed)
    for tones, leaves, count, foot, x0, x1, thick, top0, top1, spray in rows:
        xs = [x0 + (x1 - x0) * (i + 0.5) / count + c.r.uniform(-3, 3) for i in range(count)]
        c.r.shuffle(xs)
        for x in xs:
            t = OLD if tones is NEAR and c.r.random() < 0.18 else tones
            c.stalk(x, h - foot - c.r.randint(0, 5), c.r.randint(top0, top1), c.r.uniform(-9, 9) + (x - w / 2) * 0.08, thick, t, leaves, spray)
    ground(c, w // 6, w - w // 6, h - 14)
    return img


def mouth() -> Image.Image:
    w, h = 176, 158
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    c = Cane(img, 5)
    # The dark, solid in the middle and ragged at the sides
    for y in range(30, h - 12):
        v = (y - 30) / (h - 42)
        half = 34 * math.sqrt(max(0, 1 - (1 - v) ** 2.4)) + 3
        for x in range(int(w / 2 - half), int(w / 2 + half)):
            edge = half - abs(x - w / 2)
            if edge < 5 and (x * 7 + y * 3) % 5 > edge:
                continue
            mist = max(0.0, (v - 0.62) / 0.38)
            if mist > BAYER[y % 4][x % 4] / 16 * 1.3 + 0.04:
                c.dot(x, y, (86, 122, 122) if v < 0.9 else (122, 156, 150))
            else:
                c.dot(x, y, (12, 28, 32) if edge > 9 else (18, 42, 42))
    for x in (66, 78, 92, 104):
        c.stalk(x, h - 40, 40, 0, 2, ((22, 52, 52),) * 5, ((20, 48, 48),) * 4, 0)
    for side in (-1, 1):
        for i in range(8):
            x = w / 2 + side * (40 + i * 5.2 + c.r.uniform(-1.5, 1.5))
            far = i % 3 == 1
            c.stalk(x, h - 14 - c.r.randint(0, 6), 20 + i * 5 + c.r.randint(0, 10), -side * (44 - i * 7), 4 if far else 5, MID if far else NEAR, LEAF_NEAR, 4)
    # A straw rope between them, and four slips of paper that ask one to think again
    for i in range(-38, 39):
        y = 78 + 9 * (1 - (i / 38) ** 2)
        for k in range(4):
            c.dot(w / 2 + i, y + k, ((226, 204, 142), (198, 168, 104), (170, 138, 80), (120, 92, 54))[k] if (i + k) % 5 else (120, 92, 54))
    for i in (-27, -9, 9, 27):
        y = int(82 + 9 * (1 - (i / 38) ** 2))
        for k, dx in enumerate((0, 0, 3, 3, 0, 0, 3, 3)):
            for q in range(5):
                for t in range(2):
                    c.dot(w / 2 + i + dx + q - 3, y + k * 2 + t, (250, 248, 236) if q < 4 else (190, 196, 200))
    ground(c, 30, w - 30, h - 13)
    return img


def main() -> None:
    clump(76, 152, 11, [
        (FAR, LEAF_FAR, 3, 22, 14, 60, 3, 14, 34, 3),
        (MID, LEAF_FAR, 3, 17, 12, 62, 4, 10, 40, 3),
        (NEAR, LEAF_NEAR, 4, 11, 16, 58, 5, 12, 46, 3),
    ]).save(OUT / "bamboo_cluster.png")
    clump(76, 168, 23, [
        (FAR, LEAF_FAR, 2, 20, 12, 62, 2, 16, 34, 3),
        (NEAR, LEAF_NEAR, 3, 12, 14, 60, 4, 12, 40, 3),
    ]).save(OUT / "bamboo_thin.png")
    clump(64, 90, 41, [
        (MID, LEAF_FAR, 3, 17, 10, 54, 3, 14, 34, 2),
        (NEAR, LEAF_NEAR, 4, 11, 10, 54, 4, 14, 46, 2),
    ]).save(OUT / "bamboo_low.png")
    clump(132, 186, 37, [
        (FAR, LEAF_FAR, 10, 46, 10, 120, 3, 10, 34, 3),
        (MID, LEAF_FAR, 8, 32, 10, 120, 4, 16, 50, 3),
        (NEAR, LEAF_NEAR, 7, 12, 14, 116, 5, 24, 66, 3),
    ]).save(OUT / "bamboo_grove.png")
    mouth().save(OUT / "bamboo_mouth.png")
    print("bamboo_cluster, bamboo_thin, bamboo_low, bamboo_grove, bamboo_mouth")


if __name__ == "__main__":
    main()
