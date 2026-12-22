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


# ── A tea bowl, for anybody thumb-sized ──

GLAZE, GLAZE_D, GLAZE_L = (92, 128, 150), (56, 84, 112), (160, 196, 208)


def bowl(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if not front:
        p.oval(32, 33, 16, 4.4, GLAZE_D)
        p.oval(32, 34, 13, 3, (150, 176, 96))
        return p
    for i in range(12):
        w = 16 - (i * i) // 13
        p.box(32 - w, 34 + i, 2 * w + 1, 1, GLAZE_L if i < 2 else GLAZE if i < 8 else GLAZE_D)
    # A crane on the glaze, more or less
    p.box(26, 39, 7, 1, WHITE)
    p.box(28, 37, 2, 3, WHITE)
    p.box(33, 38, 2, 1, RED)
    p.box(28, 45, 9, 2, GLAZE_D)
    # The needle
    d = -1 if face == "up" else 1
    for i in range(24):
        p.box(int(41 + d * (i * 0.42 - 2 + f * 2)), 24 + i, 1, 1, STEEL_L if i < 20 else STEEL)
    p.box(int(41 + d * (-2 + f * 2)), 22, 2, 3, STEEL)
    return p


# ── Unzan ──

CLOUD, CLOUD_D, CLOUD_L = (244, 176, 190), (208, 126, 156), (255, 218, 222)


def unzan(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)

    def puff(x: float, y: float, r: float) -> None:
        p.oval(x, y, r, r * 0.86, lambda u, v: CLOUD_L if v < -0.45 else CLOUD_D if v > 0.5 else CLOUD)

    if not front:
        # His face, over the shoulder, unimpressed
        if face != "up":
            cx = 14 if face == "right" else 50
            for x, y, r in ((cx - 5, 18, 7), (cx + 5, 17, 8), (cx, 23, 9), (cx - 3, 12, 6)):
                puff(x, y + f, r)
            for s in (-1, 1):
                p.box(cx + s * 4 - 2 + (s < 0), 15 + f + (s > 0), 4, 2, (120, 62, 96))
                p.box(cx + s * 4 - 1, 18 + f, 2, 2, INK)
            p.box(cx - 5, 23 + f, 11, 3, WHITE)
            p.box(cx - 7, 25 + f, 4, 4, WHITE)
            p.box(cx + 4, 25 + f, 4, 4, WHITE)
        for x, y, r in ((18, 40, 8), (46, 40, 8), (32, 41, 10)):
            puff(x, y, r)
        return p
    # The palm, and four fingers curled up at the edge
    p.oval(32, 42, 16, 5, lambda u, v: CLOUD_L if v < -0.5 else CLOUD_D if v > 0.4 else CLOUD)
    for k in range(4):
        x = 20 + k * 8
        p.oval(x, 39 - (k % 2) * f, 3.6, 4.6, lambda u, v: CLOUD_L if v < -0.4 else CLOUD)
        p.box(x - 3, 42, 6, 1, CLOUD_D)
    return p


# ── Byakuren's motorcycle ──

BLACK, BLACK_L = (46, 40, 58), (92, 84, 112)
VIOLET, VIOLET_D, VIOLET_L = (128, 70, 176), (86, 44, 128), (178, 128, 216)


def motorcycle(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if face == "right":
        if not front:
            wheel(p, 13, 40, 7, f, STEEL_L)
            wheel(p, 51, 40, 7, f, STEEL_L)
            for i in range(15):
                p.box(42 + int(i * 0.55), 24 + i, 2, 1, STEEL_L)
            p.box(38, 21, 7, 2, STEEL)
            p.box(36, 20, 4, 3, RUBBER)
            p.oval(47, 25, 3.6, 3.6, GOLD)
            p.oval(48, 25, 2, 2.4, GOLD_L if f else WHITE)
            # Tail, up like a wasp
            for i in range(12):
                p.box(8 + i, 29 + i // 4, 2, 4, VIOLET if i > 3 else VIOLET_D)
            p.box(7, 30, 2, 2, RED)
            p.box(18, 31, 14, 3, BLACK)
        else:
            p.oval(37, 32, 8, 4.6, lambda u, v: VIOLET_L if v < -0.4 else VIOLET_D if v > 0.5 else VIOLET)
            p.box(35, 31, 5, 2, GOLD)
            # Engine and two long pipes
            p.box(25, 36, 14, 7, BLACK)
            for k in range(3):
                p.box(26 + k * 4, 37, 2, 5, STEEL)
            p.box(4, 43, 24, 2, STEEL_L)
            p.box(4, 45, 24, 1, STEEL_D)
            if f:
                p.box(0, 42, 4, 3, (255, 160, 60))
                p.box(2, 43, 2, 1, GOLD_L)
    elif face == "down":
        if not front:
            p.box(20, 24, 25, 2, STEEL)
            p.box(18, 23, 5, 3, RUBBER)
            p.box(42, 23, 5, 3, RUBBER)
        else:
            p.oval(32, 43, 3.4, 7, lambda u, v: RUBBER_L if (v * 5 + f * 0.5) % 1 < 0.3 else RUBBER)
            p.oval(32, 34, 8, 6, lambda u, v: VIOLET_L if v < -0.4 else VIOLET_D if v > 0.5 else VIOLET)
            p.box(26, 38, 2, 8, STEEL_L)
            p.box(37, 38, 2, 8, STEEL_L)
            p.oval(32, 32, 4.4, 4.4, GOLD)
            p.oval(32, 32, 3, 3, GOLD_L if f else WHITE)
    else:
        if not front:
            p.box(20, 24, 25, 2, STEEL)
            p.box(18, 23, 5, 3, RUBBER)
            p.box(42, 23, 5, 3, RUBBER)
        else:
            p.oval(32, 44, 3.6, 6, lambda u, v: RUBBER_L if (v * 5 + f * 0.5) % 1 < 0.3 else RUBBER)
            p.oval(32, 36, 8, 5, lambda u, v: VIOLET_L if v < -0.4 else VIOLET_D if v > 0.5 else VIOLET)
            p.box(28, 37, 9, 2, RED)
            for x in (23, 39):
                p.oval(x + 1, 43, 2.4, 2.4, STEEL_L)
                p.oval(x + 1, 43, 1.2, 1.2, (255, 160, 60) if f else INK)
    return p


# ── The rowboat, as other people see it ──


def boat(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if face == "right":
        if not front:
            p.box(10, 34, 44, 4, WOOD_D)
            return p
        for i in range(10):
            a, b = 6 + i // 2, 60 - i
            p.box(a, 36 + i, b - a, 1, WOOD_L if i < 2 else WOOD if i % 4 else WOOD_D)
        p.box(57, 32, 3, 5, WOOD_D)
        p.oval(59, 30, 3, 2.6, (249, 168, 212))
        for i in range(20):
            p.box(int(34 - i * (0.7 if f else 0.2)), 31 + i, 2, 1, WOOD_L)
        p.box(int(32 - 20 * (0.7 if f else 0.2)), 48, 5, 5, WOOD)
    else:
        if not front:
            for i in range(9):
                p.box(22 - i // 3, 26 + i, 21 + 2 * (i // 3), 1, WOOD_D)
            return p
        for i in range(13):
            w = 13 - (i * i) // 22
            p.box(32 - w, 36 + i, 2 * w + 1, 1, WOOD_L if i < 2 else WOOD if i % 4 else WOOD_D)
        for s in (-1, 1):
            for i in range(14):
                p.box(32 + s * (12 + i), 35 + int(i * (0.75 if f else 0.35)), 1, 2, WOOD_L)
        if face == "down":
            p.oval(32, 36, 3.4, 2.6, (249, 168, 212))
    return p


def ski(face: str, front: bool, f: int) -> Pad:
    p = Pad(W, H)
    if front:
        return p
    if face == "right":
        for y in (41, 44):
            p.box(17, y, 30, 2, RED)
            p.box(17, y, 30, 1, RED_L)
            p.box(46, y - 2, 3, 2, RED)
    else:
        for x in (25, 36):
            p.box(x, 33, 4, 15, RED)
            p.box(x, 33, 1, 15, RED_L)
            p.box(x, 46 if face == "down" else 32, 4, 3, WHITE)
    return p


def train() -> Image.Image:
    """The abandoned train: a front and a carriage, 104 x 62 each, moss, broken lamps and one passenger too many."""
    out = Image.new("RGBA", (208, 62), (0, 0, 0, 0))
    body, body_d, body_l = (62, 104, 92), (40, 70, 68), (104, 150, 126)
    for k in range(2):
        p = Pad(104, 62)
        for x in (14, 30, 72, 88):
            wheel(p, x, 54, 6, 0, STEEL)
        p.box(2, 12, 100, 40, body)
        p.box(2, 12, 100, 3, body_l)
        p.box(2, 32, 100, 4, (206, 176, 104))
        p.box(2, 48, 100, 4, body_d)
        p.box(5, 7, 94, 5, body_d)
        p.box(5, 7, 94, 1, body_l)
        for i in range(7 if k else 5):
            x = 8 + i * 13
            p.box(x, 18, 9, 11, INK)
            p.box(x + 1, 19, 7, 9, (246, 206, 110) if (i + k) % 3 else (54, 62, 88))
        # Whoever that is, in the window
        p.box(35, 23, 4, 5, INK)
        p.box(34, 22, 6, 2, INK)
        # Rust, moss, a vine
        for i in range(46):
            x, y = (i * 37 + k * 11) % 98 + 3, (i * 23) % 34 + 15
            p.box(x, y, 2, 1, (150, 86, 54) if i % 3 else MOSS)
        for i in range(20):
            p.box(56 + i, 8 + int(math.sin(i * 0.9) * 2 + i * 0.2), 2, 2, MOSS_L if i % 4 == 0 else MOSS)
        if k == 0:
            p.box(76, 15, 23, 17, INK)
            p.box(78, 17, 19, 13, (120, 158, 176))
            p.box(80, 18, 4, 8, (196, 222, 230))
            p.oval(97, 42, 4.6, 4.6, GOLD)
            p.oval(97, 42, 3, 3, GOLD_L)
            p.box(100, 47, 4, 7, STEEL_D)
        out.alpha_composite(p.outline(), (k * 104, 0))
    return out


RIDES = {
    "bowl": bowl, "unzan": unzan, "motorcycle": motorcycle, "boat": boat, "ski": ski,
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


def nitori_garage() -> Image.Image:
    """An awning on four pipes, a lift with a half-painted scooter on it, tins, and a cucumber for the workers."""
    p = Pad(96, 70)
    p.box(8, 22, 80, 40, (74, 84, 96))
    for x in range(8, 88, 8):
        p.box(x, 22, 1, 40, (58, 66, 80))
    # Tools on the back wall
    for x, h in ((16, 9), (21, 7), (26, 10)):
        p.box(x, 28, 2, h, STEEL_L)
        p.box(x - 1, 27, 4, 2, STEEL)
    p.box(66, 27, 16, 1, WOOD_L)
    p.box(66, 28, 16, 1, WOOD_D)
    for i, c in enumerate(((214, 60, 74), (242, 194, 74), (32, 158, 150), (128, 70, 176))):
        p.box(67 + i * 4, 23, 3, 4, c)
    # The lift, and the scooter up on it
    p.box(30, 54, 36, 3, GOLD)
    p.box(30, 57, 36, 1, (178, 122, 36))
    p.box(46, 57, 4, 7, STEEL)
    wheel(p, 38, 50, 4, 0, STEEL_L)
    wheel(p, 58, 50, 4, 0, STEEL_L)
    p.box(37, 42, 12, 6, (32, 158, 150))
    p.box(49, 42, 8, 6, (214, 60, 74))
    p.box(36, 39, 10, 3, RUBBER)
    p.box(55, 34, 2, 12, STEEL_L)
    p.box(52, 33, 5, 2, RUBBER)
    # Drips
    p.box(50, 48, 1, 2, (214, 60, 74))
    p.box(54, 48, 1, 3, (214, 60, 74))
    # Tins on the floor, a brush, the cucumber
    p.box(12, 55, 7, 8, STEEL_L)
    p.box(12, 55, 7, 2, (214, 60, 74))
    p.box(20, 58, 6, 6, STEEL)
    p.box(20, 58, 6, 2, (32, 158, 150))
    p.box(15, 49, 1, 7, WOOD_L)
    p.box(74, 60, 9, 3, (90, 160, 72))
    p.box(74, 60, 9, 1, (168, 216, 120))
    # Pipes and awning
    for x in (5, 88):
        p.box(x, 14, 3, 52, STEEL)
        p.box(x, 14, 1, 52, STEEL_L)
    for i in range(12):
        c = (32, 158, 150) if i % 2 == 0 else WHITE
        d = (18, 104, 104) if i % 2 == 0 else (206, 204, 212)
        p.box(i * 8, 4, 8, 13, c)
        p.box(i * 8, 15, 8, 3, d)
        p.box(i * 8 + 1, 18, 6, 1, d)
    p.box(0, 3, 96, 1, STEEL_L)
    # A spanner for a sign
    p.box(38, 7, 20, 7, INK)
    p.box(42, 9, 12, 3, GOLD)
    p.box(40, 8, 4, 5, GOLD)
    p.box(40, 10, 2, 1, INK)
    p.box(53, 8, 3, 5, GOLD)
    return p.outline()


if __name__ == "__main__":
    nitori_garage().save(OUT.parent / "touhou" / "props" / "nitori_garage.png", optimize=True)
    train().save(OUT / "train.png", optimize=True)
    circuit_sign().save(OUT.parent / "touhou" / "props" / "circuit_sign.png", optimize=True)
    OUT.mkdir(parents=True, exist_ok=True)
    for name, paint in RIDES.items():
        sheet(paint).save(OUT / f"{name}.png", optimize=True)
        print(name)
