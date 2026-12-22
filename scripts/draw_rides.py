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


# ── Nue's UFO: nobody agrees on it ──

MIST, MIST_D = (232, 238, 246), (168, 182, 204)


def ufo_saucer(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if front:
        p.oval(32, 39, 19, 4.4, lambda u, v: RED_L if v < -0.4 else RED_D if v > 0.35 else RED)
        for k in range(5):
            on = (k + f) % 2
            p.box(17 + k * 7, 39, 3, 2, GOLD_L if on else (110, 226, 170))
        return p
    p.oval(32, 37, 19, 5, RED_D)
    p.oval(32, 44, 7, 2.6, STEEL_D)
    p.oval(32, 44, 4, 1.4, GOLD_L if f else GOLD)
    return p


def ufo_kettle(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if not front:
        for i in range(15):
            a = math.pi * i / 14
            p.box(int(32 - math.cos(a) * 15), int(33 - math.sin(a) * 19), 2, 2, STEEL_D)
        return p
    p.oval(32, 38, 14, 7.5, lambda u, v: WOOD_L if v < -0.5 else WOOD_D if v > 0.5 else (178, 104, 58))
    p.box(20, 33, 25, 2, GOLD)
    if face != "up":
        for i in range(9):
            p.box(44 + i, 39 - i, 4, 4, (178, 104, 58))
            p.box(44 + i, 39 - i, 4, 1, WOOD_L)
        p.box(53, 27 - f * 2, 3, 2, MIST)
        p.box(55, 23 - f, 4, 3, MIST)
    p.box(29, 45, 7, 2, RED if f else GOLD)
    return p


def ufo_tub(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if not front:
        p.oval(32, 33, 18, 4, MIST_D)
        for k, x in enumerate((17, 22, 42, 46)):
            p.oval(x, 30 - (k + f) % 2, 3, 3, (255, 255, 255))
        return p
    for i in range(12):
        w = 18 - (i * i) // 22
        p.box(32 - w, 33 + i, 2 * w + 1, 1, (255, 255, 255) if i < 2 else WHITE if i < 8 else SHADE)
    p.box(18, 45, 4, 2, GOLD)
    p.box(43, 45, 4, 2, GOLD)
    p.oval(46, 30, 4, 3, STRAW)
    p.oval(49, 27, 2.4, 2.4, STRAW_L)
    p.box(51, 27, 3, 1, (240, 120, 40))
    p.box(49, 26, 1, 1, INK)
    return p


def ufo_carp(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if not front:
        for i in range(9):
            p.box(6 + i, 37 - (8 - i) // 2 - f, 1, 2 + (8 - i), RED if i % 3 else WHITE)
        return p
    p.oval(32, 39, 19, 6.4, lambda u, v: RED if (math.sin(u * 7) + v) > 0.45 else (255, 255, 255) if v < 0.3 else SHADE)
    p.oval(47, 37, 2.6, 2.6, (255, 255, 255))
    p.box(47, 36, 2, 2, INK)
    p.box(50, 41, 2, 1, RED_D)
    p.box(29, 44 + f, 6, 3, RED_L)
    return p


def ufo_box(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if not front:
        p.box(16, 31, 33, 5, WOOD_D)
        p.box(12, 29 + f, 6, 3, WOOD_L)
        p.box(47, 30 - f, 6, 3, WOOD_L)
        return p
    p.box(17, 34, 31, 13, WOOD)
    p.box(17, 34, 31, 2, WOOD_L)
    p.box(45, 36, 3, 11, WOOD_D)
    # UFO, in marker pen
    for x, rows in ((21, ("1.1", "1.1", "1.1", "1.1", "111")), (28, ("111", "1..", "11.", "1..", "1..")), (35, ("111", "1.1", "1.1", "1.1", "111"))):
        for y, r in enumerate(rows):
            for k, c in enumerate(r):
                if c == "1":
                    p.box(x + k * 2, 37 + y * 2 - (y > 2), 2, 2, INK)
    return p


def ufo_moon(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if front:
        return p
    for y in range(20, 49):
        for x in range(8, 58):
            u, v = (x - 32) / 21, (y - 29) / 17
            if u * u + v * v < 1 and ((x - 32) / 19) ** 2 + ((y - 21) / 16.5) ** 2 > 1:
                p.dot(x, y, GOLD_L if v < 0.55 else GOLD)
    p.box(23, 42, 3, 2, GOLD)
    p.box(39, 41, 2, 2, GOLD)
    p.box(31, 44 - f, 2, 1, WHITE)
    return p


# ── Genjii ──

MOSS, MOSS_D, MOSS_L = (98, 140, 82), (62, 98, 62), (146, 184, 112)
SHELL, SHELL_D, SHELL_L = (134, 98, 62), (92, 64, 46), (182, 142, 92)


def genjii(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)

    def shell(rx: float, ry: float, cy: float) -> None:
        def shade(u: float, v: float):
            if v > 0.62:
                return SHELL_L
            line = abs(math.sin(u * 4.4)) < 0.13 or abs(v + 0.15) < 0.07
            return SHELL_D if line else SHELL_L if v < -0.62 else SHELL

        p.oval(32, cy, rx, ry, shade)

    if face == "right":
        if front:
            return p
        for x, k in ((18, 0), (42, 1)):
            p.oval(x + (f if k else -f), 44, 5, 3, MOSS_D)
        p.oval(13, 41, 3, 2, MOSS)
        shell(17, 9, 38)
        # Neck, head, brows and a beard that has seen things
        p.box(47, 35, 5, 6, MOSS)
        p.oval(54, 33 + f, 5, 4.4, lambda u, v: MOSS_L if v < -0.4 else MOSS)
        p.box(55, 32 + f, 2, 2, INK)
        p.box(53, 29 + f, 5, 2, WHITE)
        p.box(54, 37 + f, 5, 3, WHITE)
        p.box(55, 40 + f, 3, 3, WHITE)
    elif face == "down":
        if not front:
            for s in (-1, 1):
                p.oval(32 + s * 14, 43, 4, 3, MOSS_D)
            shell(16, 9, 36)
        else:
            p.oval(32, 43 + f, 6, 5, lambda u, v: MOSS_L if v < -0.4 else MOSS)
            for s in (-1, 1):
                p.box(32 + s * 3 - (s < 0), 42 + f, 2, 2, INK)
                p.box(32 + s * 3 - 1 - (s < 0), 39 + f, 4, 2, WHITE)
            p.box(29, 46 + f, 7, 3, WHITE)
            p.box(31, 49 + f, 3, 2, WHITE)
    else:
        if not front:
            p.oval(32, 24, 5, 4.4, MOSS)
            p.box(28, 22, 9, 2, WHITE)
        else:
            for s in (-1, 1):
                p.oval(32 + s * 13, 44 - (f if s > 0 else 0), 4, 3, MOSS_D)
            p.oval(32, 47, 2, 2, MOSS)
            shell(16, 7, 40)
    return p


# ── Orin's barrow ──


def barrow(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)

    def flame(x: int, y: int) -> None:
        p.box(x, y - 4 - f, 2, 5, (120, 190, 255))
        p.box(x - 1, y - 2, 4, 3, (120, 190, 255))
        p.box(x, y - 1, 2, 2, (232, 246, 255))

    if face == "right":
        if front:
            # Handles over the hands
            for i in range(14):
                p.box(28 + i, 35 + i // 7, 1, 2, WOOD_D)
            p.box(27, 34, 3, 3, INK)
        else:
            p.box(43, 41, 2, 5, WOOD_D)
            for i in range(10):
                p.box(40 - i // 5, 31 + i, 21 - i // 2, 1, WOOD_L if i < 2 else WOOD if i % 4 else WOOD_D)
            p.box(41, 33, 17, 1, RED)
            wheel(p, 53, 42, 4, f, RED_L)
            flame(60, 32)
    elif face == "down":
        if front:
            for i in range(11):
                p.box(22 + i // 4, 36 + i, 21 - i // 2, 1, WOOD_L if i < 2 else WOOD if i % 4 else WOOD_D)
            p.box(23, 38, 19, 1, RED)
            wheel(p, 32, 48, 4, f, RED_L)
            flame(19, 40)
            flame(44, 40)
    else:
        if not front:
            for i in range(9):
                p.box(22 + i // 4, 22 + i, 21 - i // 2, 1, WOOD_L if i < 2 else WOOD if i % 4 else WOOD_D)
            flame(20, 24)
            flame(43, 24)
        else:
            p.box(24, 30, 2, 8, WOOD_D)
            p.box(39, 30, 2, 8, WOOD_D)
    return p


RIDES = {
    "broom": broom, "scooter": scooter, "orb": orb, "cushion": cushion, "genjii": genjii, "barrow": barrow,
    "ufo0": ufo_saucer, "ufo1": ufo_kettle, "ufo2": ufo_tub, "ufo3": ufo_carp, "ufo4": ufo_box, "ufo5": ufo_moon,
}


def sheet(paint) -> Image.Image:
    im = Image.new("RGBA", (W * 4, H * 3), (0, 0, 0, 0))
    for row, face in enumerate(("right", "down", "up")):
        for col in range(4):
            im.alpha_composite(paint(face, col >= 2, col & 1).outline(), (col * W, row * H))
    return im


def circuit_sign() -> Image.Image:
    """The start of the campus circuit: a chequered board on two posts, and somebody's lost hat."""
    p = Pad(40, 44)
    for x in (6, 31):
        p.box(x, 10, 3, 33, WOOD_D)
        p.box(x, 10, 1, 33, WOOD_L)
    p.box(2, 6, 36, 20, WOOD)
    p.box(2, 6, 36, 1, WOOD_L)
    p.box(2, 25, 36, 1, WOOD_D)
    for y in range(3):
        for x in range(8):
            p.box(4 + x * 4, 8 + y * 4, 4, 4, WHITE if (x + y) % 2 else INK)
    p.box(9, 22, 22, 2, RED)
    # The hat
    p.box(25, 5, 13, 2, INK)
    p.box(28, 1, 7, 4, INK)
    p.box(28, 4, 7, 1, WHITE)
    return p.outline()


if __name__ == "__main__":
    circuit_sign().save(OUT.parent / "touhou" / "props" / "circuit_sign.png", optimize=True)
    OUT.mkdir(parents=True, exist_ok=True)
    for name, paint in RIDES.items():
        sheet(paint).save(OUT / f"{name}.png", optimize=True)
        print(name)
