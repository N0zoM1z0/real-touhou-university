#!/usr/bin/env python3
"""
Generate the 16-tile (512x32) 16-bit pixel-art terrain tileset for Real Touhou University:
  0  W  Misty Lake Water       (serene Gensokyo cobalt-teal water with gentle wave glints)
  1  S  Mossy Lake Embankment  (weathered granite masonry seawall with subtle moss)
  2  B  Vermilion Bridge Deck  (warm weathered cedar planks with crimson edge accent)
  3  R  Vermilion Bridge Rail  (vermilion lacquered bridge balustrade with brass giboshi post)
  4  G  Gensokyo Meadow Grass  (vibrant sunlit pixel grass with tiny tufts)
  5  F  Sakura Petal Grass     (grass dusted with fallen pale-pink cherry petals & wildflowers)
  6  P  Shrine Gravel Path     (warm cream-ochre raked shrine gravel path)
  7  K  Stone Flagstone Walk   (traditional warm slate-ochre Japanese cobblestone walkway)
  8  Q  Boundary Plaza Stone   (pale sandstone courtyard tiles with subtle carved seams)
  9  A  Village Slate Road     (dark charcoal-slate village intersection stone)
 10  H  Horiz Stone Avenue     (main horizontal avenue with subtle stone borders)
 11  V  Vert Stone Avenue      (main vertical avenue with subtle stone borders)
 12  X  Shrine Stone Crossing  (horizontal stone stepping crosswalk)
 13  Y  Shrine Stone Crossing  (vertical stone stepping crosswalk)
 14  C  Bamboo Moss Floor      (deep emerald-jade bamboo forest mossy ground)
 15  D  Sand & Lotus Courtyard (warm pale temple courtyard sand with subtle rake lines)
"""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "content" / "world" / "tileset.png"
TS = 32


def h(x: int, y: int, seed: int = 0) -> int:
    n = (x * 374761393 + y * 668265263 + seed * 1442695041) & 0xFFFFFFFF
    n = ((n ^ (n >> 13)) * 1274126177) & 0xFFFFFFFF
    return (n ^ (n >> 16)) & 0xFF


def make_tileset() -> None:
    img = Image.new("RGBA", (16 * TS, TS), (0, 0, 0, 255))
    px = img.load()

    def setp(tile_idx: int, x: int, y: int, rgb: tuple[int, int, int]) -> None:
        if 0 <= x < TS and 0 <= y < TS:
            px[tile_idx * TS + x, y] = (*rgb, 255)

    def fill(tile_idx: int, rgb: tuple[int, int, int]) -> None:
        for y in range(TS):
            for x in range(TS):
                setp(tile_idx, x, y, rgb)

    # 0: W — Misty Lake Water
    fill(0, (70, 146, 196))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 1)
            if y % 8 == 2 and 4 <= (x + (y // 8) * 9) % 16 <= 9:
                setp(0, x, y, (104, 178, 222))
            elif y % 8 == 3 and 5 <= (x + (y // 8) * 9) % 16 <= 8:
                setp(0, x, y, (58, 128, 178))
            elif v < 18:
                setp(0, x, y, (84, 160, 208))

    # 1: S — Mossy Lake Embankment (Granite Seawall)
    fill(1, (124, 122, 114))
    for y in range(TS):
        for x in range(TS):
            if y == 0 or y == 1:
                setp(1, x, y, (162, 158, 146))
            elif y == 2:
                setp(1, x, y, (86, 84, 78))
            elif y == TS - 1:
                setp(1, x, y, (72, 76, 70))
            else:
                row = (y - 3) // 7
                if (y - 3) % 7 == 0:
                    setp(1, x, y, (88, 86, 80))
                else:
                    off = (row % 2) * 8
                    if (x + off) % 16 == 0:
                        setp(1, x, y, (88, 86, 80))
                    elif (x + off) % 16 == 1:
                        setp(1, x, y, (144, 142, 132))
                    elif h(x, y, 2) < 28:
                        setp(1, x, y, (98, 124, 88))  # subtle moss
                    elif h(x, y, 3) < 25:
                        setp(1, x, y, (112, 110, 102))

    # 2: B — Vermilion Shrine Bridge Deck (warm cedar planks)
    fill(2, (196, 158, 112))
    for y in range(TS):
        for x in range(TS):
            if y % 8 == 0:
                setp(2, x, y, (128, 92, 62))
            elif y % 8 == 1:
                setp(2, x, y, (216, 180, 132))
            else:
                plank = y // 8
                if (x + plank * 11) % 16 == 0:
                    setp(2, x, y, (144, 106, 74))
                elif h(x, y, 4) < 22:
                    setp(2, x, y, (182, 144, 100))
            if x in (0, TS - 1):
                setp(2, x, y, (176, 62, 54))

    # 3: R — Vermilion Bridge Rail
    fill(3, (70, 146, 196))  # water peek around rail
    for y in range(TS):
        for x in range(8, 24):
            setp(3, x, y, (194, 58, 48))
        for x in (8, 23):
            setp(3, x, y, (110, 30, 26))
        for x in (10, 11):
            setp(3, x, y, (226, 88, 72))
        if y in (0, 1, 15, 16, 30, 31):
            for x in range(6, 26):
                setp(3, x, y, (152, 40, 34))
        # Brass giboshi cap in center
        if 11 <= y <= 20:
            for x in range(11, 21):
                if 13 <= y <= 18 and 13 <= x <= 18:
                    setp(3, x, y, (238, 198, 86))
                elif y in (12, 19) or x in (12, 19):
                    setp(3, x, y, (132, 92, 34))

    # 4: G — Gensokyo Meadow Grass
    fill(4, (112, 178, 88))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 5)
            if v < 22:
                setp(4, x, y, (96, 160, 74))
            elif v < 36:
                setp(4, x, y, (130, 194, 102))
    # Cute 2px grass blades
    for bx, by in ((5, 7), (19, 4), (25, 18), (9, 23), (15, 14)):
        setp(4, bx, by, (84, 144, 64))
        setp(4, bx + 1, by - 1, (142, 206, 112))

    # 5: F — Sakura Petal Grass
    fill(5, (116, 182, 92))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 6)
            if v < 20:
                setp(5, x, y, (98, 164, 76))
            elif v < 34:
                setp(5, x, y, (134, 198, 106))
    # Fallen pink cherry petals + tiny white blossoms
    petals = [(5, 6), (14, 10), (24, 7), (9, 20), (21, 24), (27, 16), (4, 27)]
    for px0, py0 in petals:
        setp(5, px0, py0, (248, 178, 198))
        setp(5, px0 + 1, py0, (254, 214, 226))
        setp(5, px0, py0 + 1, (232, 142, 172))
    for fx, fy in ((17, 17), (12, 4)):
        setp(5, fx, fy, (255, 244, 186))
        setp(5, fx + 1, fy, (255, 255, 255))

    # 6: P — Shrine Gravel Path
    fill(6, (226, 206, 170))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 7)
            if v < 30:
                setp(6, x, y, (208, 186, 148))
            elif v < 52:
                setp(6, x, y, (238, 222, 190))
            elif v < 60:
                setp(6, x, y, (186, 164, 128))

    # 7: K — Stone Flagstone Walk (traditional warm Gensokyo stone pavement)
    fill(7, (198, 174, 152))
    for y in range(TS):
        for x in range(TS):
            row = y // 8
            off = (row % 2) * 8
            if y % 8 == 0 or (x + off) % 16 == 0:
                setp(7, x, y, (142, 122, 106))
            elif y % 8 == 1:
                setp(7, x, y, (214, 192, 170))
            else:
                tone = h(row, (x + off) // 16, 8)
                if tone < 80:
                    setp(7, x, y, (188, 164, 144))
                elif tone > 180:
                    setp(7, x, y, (206, 182, 160))

    # 8: Q — Boundary Plaza Stone
    fill(8, (222, 214, 198))
    for y in range(TS):
        for x in range(TS):
            if y % 16 == 0 or x % 16 == 0:
                setp(8, x, y, (166, 158, 144))
            elif y % 16 == 1 or x % 16 == 1:
                setp(8, x, y, (238, 232, 218))
            elif h(x, y, 9) < 18:
                setp(8, x, y, (208, 200, 184))

    # 9: A — Village Slate Road Intersection
    fill(9, (132, 136, 144))
    for y in range(TS):
        for x in range(TS):
            if (x in (0, 15, 31) and y % 4 < 2) or (y in (0, 15, 31) and x % 4 < 2):
                setp(9, x, y, (112, 116, 124))
            elif h(x, y, 10) < 28:
                setp(9, x, y, (146, 150, 158))
            elif h(x, y, 11) < 24:
                setp(9, x, y, (118, 122, 130))

    # 10: H — Horizontal Stone Avenue (with pale center pavers)
    fill(10, (136, 140, 148))
    for y in range(TS):
        for x in range(TS):
            if y in (0, 1, 30, 31):
                setp(10, x, y, (172, 166, 154))
            elif y in (2, 29):
                setp(10, x, y, (104, 108, 116))
            elif y in (15, 16) and (x % 12 < 6):
                setp(10, x, y, (210, 198, 174))
            elif h(x, y, 12) < 22:
                setp(10, x, y, (124, 128, 136))

    # 11: V — Vertical Stone Avenue
    fill(11, (136, 140, 148))
    for y in range(TS):
        for x in range(TS):
            if x in (0, 1, 30, 31):
                setp(11, x, y, (172, 166, 154))
            elif x in (2, 29):
                setp(11, x, y, (104, 108, 116))
            elif x in (15, 16) and (y % 12 < 6):
                setp(11, x, y, (210, 198, 174))
            elif h(x, y, 13) < 22:
                setp(11, x, y, (124, 128, 136))

    # 12: X — Shrine Stone Crossing Horizontal
    fill(12, (136, 140, 148))
    for y in range(TS):
        for x in range(TS):
            if 3 <= x <= 28 and (y % 8) in (1, 2, 3, 4):
                setp(12, x, y, (226, 218, 202))
            elif 3 <= x <= 28 and (y % 8) == 5:
                setp(12, x, y, (108, 112, 120))

    # 13: Y — Shrine Stone Crossing Vertical
    fill(13, (136, 140, 148))
    for y in range(TS):
        for x in range(TS):
            if 3 <= y <= 28 and (x % 8) in (1, 2, 3, 4):
                setp(13, x, y, (226, 218, 202))
            elif 3 <= y <= 28 and (x % 8) == 5:
                setp(13, x, y, (108, 112, 120))

    # 14: C — Bamboo Grove Moss Floor (deep lush jade-green moss)
    fill(14, (82, 142, 86))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 14)
            if v < 30:
                setp(14, x, y, (68, 124, 72))
            elif v < 52:
                setp(14, x, y, (98, 158, 98))
            elif v < 60:
                setp(14, x, y, (122, 174, 108))

    # 15: D — Temple Sand / Raked Zen Garden
    fill(15, (234, 218, 182))
    for y in range(TS):
        for x in range(TS):
            if y % 4 == 0:
                setp(15, x, y, (216, 198, 162))
            elif y % 4 == 1:
                setp(15, x, y, (242, 228, 194))
            elif h(x, y, 15) < 18:
                setp(15, x, y, (222, 204, 168))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, optimize=True)
    print(f"Wrote Touhou University tileset: {OUT} ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    make_tileset()
