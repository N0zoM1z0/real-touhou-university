#!/usr/bin/env python3
"""The two who cannot agree whose year it is. Saki Kurokoma, cut from Tenshi: hair of a black horse, a tail to match, a
cowboy hat and black wings. Yuuma Toutetsu, cut from Sakuya: the white curls stay, the apron becomes a face with teeth, and
there are ram's horns and a napkin."""

from pathlib import Path

from PIL import Image

DIR = Path(__file__).resolve().parent.parent / "public" / "content" / "sprites" / "characters"
INK = (22, 16, 22)


def lum(c) -> float:
    return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11


def stamp(px, rows, x, y, colours, flip=False, under=False) -> None:
    for j, row in enumerate(rows):
        for i, k in enumerate(reversed(row) if flip else row):
            if k in colours and 0 <= x + i < 32 and 0 <= y + j < 32 and not (under and px[x + i, y + j][3]):
                px[x + i, y + j] = (*colours[k], 255)


# ── Saki ──

MANE = {(44, 74, 168): (30, 22, 30), (70, 112, 214): (48, 37, 46), (104, 152, 238): (70, 55, 64), (168, 204, 252): (98, 78, 86)}
SHIRT = {(252, 242, 231): (134, 152, 226), (181, 202, 207): (108, 124, 204), (145, 149, 166): (78, 90, 166), (106, 107, 114): (60, 66, 128)}
HAT = {"#": INK, "h": (134, 84, 48), "H": (170, 112, 66), "d": (98, 58, 34), "b": (196, 48, 52)}
CROWN = (
    "....####..####....",
    "...#HHHh##hhhd#...",
    "..#HHHhhddhhhdd#..",
    "..#HHhhhhhhhhdd#..",
    "..#bbbbbbbbbbbb#..",
)
BRIM = (
    ".##................##.",
    "#HH##............##dd#",
    "#HHHh##############hd#",
    ".#HHHhhhhhhhhhhhhhhd#.",
    "..##dddddddddddddd##..",
    "....##############....",
)
FEATHER = {"#": INK, "f": (52, 46, 62), "F": (84, 76, 98)}
WING = (
    "......##",
    "....##F#",
    "..##FFf#",
    ".#FFfff#",
    "#FFffff#",
    "#Fffffff",
    "#f#ffff#",
    ".##f#ff#",
    "...##f#.",
    ".....#..",
)
TAIL = (
    ".##.",
    "#Ff#",
    "#Ff#",
    "#ff#",
    "#ff#",
    "#Ff#",
    ".#f#",
    "..##",
)


def saki(px, row, col) -> None:
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            c = (r, g, b)
            if not a:
                continue
            if y < 8:
                px[x, y] = (0, 0, 0, 0)
            elif c in MANE and y < 25:
                px[x, y] = (*MANE[c], 255)
            elif y >= 28:
                px[x, y] = (*(INK if lum(c) < 40 else (150, 92, 52) if y < 30 else (112, 66, 38)), 255)
            elif c in SHIRT:
                px[x, y] = (*(SHIRT[c] if y > 16 else (48, 37, 46)), 255)
            elif y >= 20 and b > r + 30 and lum(c) > 40:
                px[x, y] = (*((238, 214, 190) if (x + y) % 4 == 0 else (142, 32, 42) if (x - y) % 4 == 0 else (196, 52, 56)), 255)
            elif y >= 23 and g > r and max(c) - min(c) > 60 or y >= 25 and max(c) - min(c) > 90:
                px[x, y] = (108, 24, 36, 255)
            elif c == (20, 20, 40):
                px[x, y] = (*INK, 255)
    # Hair, where the hat was
    xs = [x for x in range(32) if px[x, 8][3]]
    mid = (min(xs) + max(xs)) // 2
    stamp(px, CROWN, mid - 8, 0, HAT)
    stamp(px, BRIM, mid - 10, 3, HAT)
    stamp(px, [CROWN[4]], mid - 8, 4, HAT)
    flap = (0, 1, 0)[col]
    if row in (0, 3):
        stamp(px, WING, mid - 14, 13 - flap, FEATHER, under=True)
        stamp(px, WING, mid + 8, 13 - flap, FEATHER, flip=True, under=True)
        if row == 3:
            stamp(px, TAIL, mid - 1 + (col - 1), 22, FEATHER)
        else:
            stamp(px, TAIL, mid + 6 + (col - 1), 22, FEATHER, under=True)
    else:
        back = 1 if row == 1 else -1
        stamp(px, WING, mid + (6 if back > 0 else -12), 14 - flap, FEATHER, flip=back > 0)
        stamp(px, TAIL, mid + (5 if back > 0 else -7) + (col - 1), 22, FEATHER, flip=back > 0)


# ── Yuuma ──

HORN = {"#": INK, "r": (176, 40, 52), "R": (226, 84, 82), "d": (116, 22, 40)}
CURL = (
    "..####..",
    ".#RRRr#.",
    "#Rr##rr#",
    "#r#RR#r#",
    "#r##r#d#",
    "#rd##dd#",
    ".#dddd#.",
    "..####..",
)
FACE = {"y": (250, 206, 74), "k": INK, "w": (250, 244, 232), "r": (196, 40, 52)}
MASK = ("y.......y", ".yy...yy.", ".yk...ky.", "kwkwkwkwk", ".kwkwkwk.")
BIB = ("wwwww", "wrwrw", "wwwww", ".wrw.", "..w..")


def yuuma(px, row, col) -> None:
    top = min(y for y in range(32) for x in range(32) if px[x, y][3])
    xs = [x for x in range(32) if px[x, top + 5][3]]
    left, right = min(xs), max(xs)
    mid = (left + right + 1) // 2
    for y in range(32):
        for x in range(32):
            r, g, b, a = px[x, y]
            if not a:
                continue
            l, grey = lum((r, g, b)), max(r, g, b) - min(r, g, b) < 26
            if y < top + 15:
                # Whiter, and no headdress
                if grey and l > 95:
                    k = 0.62 * l + 92 if y > top + 2 else 214
                    px[x, y] = (min(255, int(k)), min(255, int(k - 1)), min(255, int(k + 8)), 255)
            elif y < top + 27:
                if grey and l > 120:
                    px[x, y] = (50, 82, 170, 255) if y >= top + 18 else (196, 48, 58, 255)
                elif r > b + 14 and l > 90 and y < top + 21:
                    px[x, y] = (164, 34, 48, 255)
    if row != 3:
        eyes = [(x, y) for x in range(left + 1, right) for y in range(top + 10, top + 14) if px[x, y][3] and lum(px[x, y]) < 30 and all(lum(px[x + d, y]) > 60 for d in (-1, 1))]
        for x, y in eyes:
            px[x, y] = (110, 8, 24, 255) if (x, y - 1) not in eyes else (222, 30, 44, 255)
    if row == 0:
        stamp(px, MASK, mid - 4, top + 20, FACE)
        stamp(px, BIB, mid - 2, top + 15, FACE)
        # A tooth, on one side
        px[mid - 1, top + 14] = (120, 34, 40, 255)
        px[mid, top + 14] = (120, 34, 40, 255)
        px[mid + 1, top + 14] = (255, 255, 255, 255)
    if row in (0, 3):
        stamp(px, CURL, left - 5, top + 3, HORN)
        stamp(px, CURL, right - 2, top + 3, HORN, flip=True)
    elif row == 1:
        stamp(px, CURL, mid, top + 4, HORN, flip=True)
        stamp(px, BIB[:3], mid - 4, top + 15, FACE)
    else:
        stamp(px, CURL, mid - 8, top + 4, HORN)
        stamp(px, BIB[:3], mid, top + 15, FACE)


def main() -> None:
    for name, base, draw in (("saki", "tenshi", saki), ("yuuma", "sakuya", yuuma)):
        src = Image.open(DIR / f"{base}.png").convert("RGBA")
        out = Image.new("RGBA", src.size, (0, 0, 0, 0))
        for row in range(4):
            for col in range(3):
                box = (col * 32, row * 32, col * 32 + 32, row * 32 + 32)
                im = src.crop(box)
                draw(im.load(), row, col)
                out.paste(im, box[:2], im)
        out.save(DIR / f"{name}.png")
        print(f"characters/{name}.png")


if __name__ == "__main__":
    main()
