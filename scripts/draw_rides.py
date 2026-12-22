#!/usr/bin/env python3
"""Draw the rides: sprites/rides/<name>.png.

Each sheet is 4 x 3 cells of 64 x 56. Columns: behind the rider (two frames), in front of the rider (two frames).
Rows: facing right, down, up; left is the right row mirrored. The rider's centre is at (32, 30), the ground at y = 42.
"""

import math
from pathlib import Path

from PIL import Image

from draw_toys import INK, Pad, PLUM, PLUM_D, PLUM_L, RED, RED_D, RED_L, WOOD, WOOD_D

OUT = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "rides"
W, H = 64, 56
WOOD_L = (222, 176, 112)
STRAW, STRAW_D, STRAW_L = (236, 184, 60), (188, 128, 34), (255, 224, 120)
GOLD, GOLD_D, GOLD_L = (242, 194, 74), (178, 122, 36), (255, 236, 160)
STEEL, STEEL_D, STEEL_L = (150, 164, 184), (92, 104, 126), (212, 222, 236)
TEAL, TEAL_D, TEAL_L = (32, 158, 150), (18, 104, 104), (110, 218, 204)
WHITE, SHADE = (250, 246, 240), (214, 204, 212)
RUBBER, RUBBER_L = (38, 34, 46), (70, 64, 82)


def wheel(p: Pad, cx: int, cy: int, r: int, frame: int, rim=GOLD) -> None:
    p.oval(cx, cy, r, r, lambda u, v: RUBBER_L if v < -0.55 else RUBBER)
    p.oval(cx, cy, r - 1.6, r - 1.6, STEEL_D)
    for k in range(3):
        a = k * math.pi / 3 + frame * math.pi / 6
        for t in range(-int(r - 2), int(r - 1)):
            p.dot(cx + math.cos(a) * t, cy + math.sin(a) * t, rim)
    p.box(cx, cy, 1, 1, GOLD_L)


# ── Marisa's broom ──


def broom(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if face == "right":
        if not front:
            # Bristles: a long teardrop of straw that swishes
            for i in range(20):
                t = i / 19
                h = 2.2 + math.sin(min(1, t * 1.15) * math.pi * 0.72) * 5.2
                y = 38 + (f * 1.2 - 0.6) * (1 - t) + t * 0.6
                for j in range(int(-h), int(h) + 1):
                    c = STRAW_L if j < -h * 0.45 else STRAW_D if j > h * 0.5 or (i + j * 3) % 7 == 0 else STRAW
                    p.dot(3 + i, y + j, c)
            for k, (y, n) in enumerate(((33, 3), (36, 2), (40, 3), (43, 2))):
                p.box(2 - (k + f) % 2 + 1, y + (f if k % 2 else 0), n, 1, STRAW)
            # Binding, then the bow
            p.box(22, 34, 2, 8, RED_D)
            p.box(24, 35, 2, 6, GOLD)
            for i in range(32):
                y = 38 - math.sin(i / 31 * math.pi) * 1.2 - i * 0.05
                p.box(26 + i, int(y), 1, 1, WOOD_L)
                p.box(26 + i, int(y) + 1, 1, 1, WOOD)
                p.box(26 + i, int(y) + 2, 1, 1, WOOD_D)
            p.box(57, 35, 2, 3, WOOD_L)
            # A little lamp for the way home
            p.box(53, 39, 1, 2, INK)
            p.box(51, 41, 5, 5, GOLD)
            p.box(52, 42, 3, 3, GOLD_L if f else WHITE)
            p.box(51, 41, 5, 1, GOLD_D)
        else:
            p.box(29, 37, 9, 1, WOOD_L)
            p.box(29, 38, 9, 1, WOOD)
            p.box(29, 39, 9, 1, WOOD_D)
            for s in (-1, 1):
                p.oval(23 + s * 3, 35 + (s > 0), 2.4, 2, lambda u, v: RED_L if v < -0.3 else RED)
            p.box(23, 35, 2, 2, RED_D)
            p.box(20, 38, 2, 4 + f, RED)
            p.box(25, 38, 2, 5 - f, RED)
    elif face == "down":
        if not front:
            p.oval(32, 35, 7, 5, lambda u, v: STRAW_L if v < -0.4 else STRAW)
            for x in (26, 29, 34, 37):
                p.box(x, 31 + f * (x % 2), 1, 3, STRAW_D)
        else:
            p.box(31, 36, 3, 9, WOOD)
            p.box(31, 36, 1, 9, WOOD_L)
            p.box(33, 36, 1, 9, WOOD_D)
            p.oval(32, 46, 2.6, 2.6, WOOD_L)
            p.oval(32, 46, 1.2, 1.2, WOOD_D)
            p.box(36, 41, 1, 2, INK)
            p.box(34, 43, 5, 5, GOLD)
            p.box(35, 44, 3, 3, GOLD_L if f else WHITE)
    else:
        if not front:
            p.box(31, 26, 3, 12, WOOD_D)
        else:
            for i in range(12):
                w = 3.2 + math.sin(min(1, i / 10) * math.pi * 0.62) * 6
                for x in range(int(-w), int(w) + 1):
                    c = STRAW_L if x < -w * 0.4 else STRAW_D if x > w * 0.6 or (x * 3 + i) % 7 == 0 else STRAW
                    p.dot(32 + x + (f - 0.5) * i * 0.12, 36 + i, c)
            p.box(28, 34, 9, 2, GOLD)
            for s in (-1, 1):
                p.oval(32 + s * 4, 34, 3, 2.2, lambda u, v: RED_L if v < -0.3 else RED)
            p.box(31, 33, 3, 3, RED_D)
    return p


# ── Nitori's steam scooter ──


def scooter(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if face == "right":
        if not front:
            # Boiler at the back, with a gauge and a chimney
            p.box(10, 25, 3, 8, GOLD_D)
            p.box(9, 23, 5, 2, GOLD)
            p.oval(16, 34, 7, 6, lambda u, v: TEAL_L if v < -0.5 else TEAL_D if v > 0.55 else TEAL)
            for x in (12, 19):
                p.box(x, 29, 1, 11, GOLD_D)
            p.oval(16, 34, 2.6, 2.6, GOLD)
            p.oval(16, 34, 1.7, 1.7, WHITE)
            p.box(16, 33 - f, 1, 2, RED)
            wheel(p, 15, 41, 5, f)
            wheel(p, 49, 41, 5, f)
            # Mudguard over the front wheel, and the fork
            for i in range(11):
                p.box(44 + i, int(36 - math.sin((i + 1) / 12 * math.pi) * 2.6), 1, 2, TEAL)
            for i in range(14):
                p.box(int(43 + i * 0.42), 24 + i, 4, 1, TEAL_L if i < 3 else TEAL)
                p.box(int(46 + i * 0.42), 24 + i, 1, 1, TEAL_D)
            p.box(41, 21, 7, 2, STEEL_D)
            p.box(40, 20, 3, 3, RUBBER)
            p.oval(50, 26, 3.2, 3, GOLD)
            p.oval(51, 26, 1.8, 2, GOLD_L if f else WHITE)
            # Seat
            p.box(20, 31, 14, 3, (152, 88, 52))
            p.box(20, 31, 14, 1, (206, 138, 86))
        else:
            # Running board, with the kappa's crest
            p.box(22, 38, 24, 4, TEAL_D)
            p.box(22, 38, 24, 1, TEAL_L)
            p.box(24, 40, 20, 1, GOLD)
            p.oval(26, 36, 2.8, 2.8, TEAL)
            p.box(25, 35, 3, 2, WHITE)
            p.box(43, 25, 2, 12, TEAL_D)
    elif face == "down":
        if not front:
            p.box(24, 20, 17, 2, STEEL_D)
            p.oval(32, 34, 9, 6, lambda u, v: TEAL_D if v > 0 else TEAL)
        else:
            wheel(p, 32, 43, 4, f)
            p.box(30, 38, 5, 5, TEAL_D)
            for i in range(14):
                w = 6 + (i > 2) + (i > 6) - (i > 11) * 2
                p.box(32 - w, 27 + i, 2 * w + 1, 1, TEAL_L if i < 2 else TEAL)
                p.box(32 + w - 1, 27 + i, 2, 1, TEAL_D)
            p.box(31, 30, 3, 9, GOLD)
            p.oval(32, 26, 4, 3.6, GOLD)
            p.oval(32, 26, 2.6, 2.4, GOLD_L if f else WHITE)
            p.box(20, 24, 5, 3, RUBBER)
            p.box(40, 24, 5, 3, RUBBER)
            p.box(25, 25, 3, 1, STEEL)
            p.box(37, 25, 3, 1, STEEL)
    else:
        if not front:
            p.box(20, 23, 5, 3, RUBBER)
            p.box(40, 23, 5, 3, RUBBER)
            p.box(25, 24, 15, 1, STEEL)
        else:
            wheel(p, 32, 44, 4, f)
            p.oval(32, 38, 9, 6.4, lambda u, v: TEAL_L if v < -0.5 else TEAL_D if v > 0.5 or abs(u) > 0.85 else TEAL)
            p.box(25, 38, 15, 1, GOLD_D)
            p.oval(32, 38, 3, 3, GOLD)
            p.oval(32, 38, 2, 2, WHITE)
            p.box(32, 37 - f, 1, 2, RED)
            p.box(39, 30, 3, 8, GOLD_D)
            p.box(38, 28, 5, 2, GOLD)
            p.box(24, 41, 3, 2, RED)
            p.box(38, 41, 3, 2, RED)
    return p


# ── The yin-yang orb ──


def orb(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if front:
        return p
    R = 10.5
    turn = f * 0.7 + {"right": 0, "down": 1.1, "up": 2.2}[face]

    def shade(u: float, v: float):
        a, b = u * math.cos(turn) + v * math.sin(turn), -u * math.sin(turn) + v * math.cos(turn)
        # The curl: two half circles on the seam
        red = b > 0
        if (a - 0.5) ** 2 + b * b < 0.25:
            red = True
        elif (a + 0.5) ** 2 + b * b < 0.25:
            red = False
        if (a - 0.5) ** 2 + b * b < 0.03:
            red = False
        elif (a + 0.5) ** 2 + b * b < 0.03:
            red = True
        lit = u * -0.5 + v * -0.8
        if red:
            return RED_L if lit > 0.62 else RED_D if lit < -0.55 else RED
        return (255, 255, 255) if lit > 0.35 else SHADE if lit < -0.5 else WHITE

    p.oval(32, 37, R, R, shade)
    return p


# ── A cushion on a rope, for everybody behind ──


def cushion(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if front:
        # Front edge, puffed up
        for x in range(-9, 10):
            p.box(32 + x, 40 + (abs(x) > 7), 1, 2 if abs(x) < 8 else 1, PLUM_D)
        return p
    p.oval(32, 38, 12, 4.6, lambda u, v: PLUM_L if v < -0.45 else PLUM_D if v > 0.5 else PLUM)
    p.box(31, 37, 3, 1, GOLD)
    for s in (-1, 1):
        p.box(32 + s * 12, 38 + (f if s > 0 else 1 - f), 2, 3, GOLD)
    return p


RIDES = {"broom": broom, "scooter": scooter, "orb": orb, "cushion": cushion}


def sheet(paint) -> Image.Image:
    im = Image.new("RGBA", (W * 4, H * 3), (0, 0, 0, 0))
    for row, face in enumerate(("right", "down", "up")):
        for col in range(4):
            im.alpha_composite(paint(face, col >= 2, col & 1).outline(), (col * W, row * H))
    return im


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, paint in RIDES.items():
        sheet(paint).save(OUT / f"{name}.png", optimize=True)
        print(name)
