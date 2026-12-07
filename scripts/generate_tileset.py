#!/usr/bin/env python3
"""
Generate the 16-tile (512x32) 16-bit Gensokyo pixel-art terrain tileset for
Real Touhou University (ZERO modern asphalt roads or city crosswalks!):

  0  W  Misty Lake & Genbu River   (serene misty cobalt-teal water with silver shimmer)
  1  S  Mossy Riverside Stonework  (organic Kyoto mossy granite embankment & timber edge)
  2  B  Vermilion Bridge Deck      (warm hinoki cedar planks with vermilion lacquer trim)
  3  R  Vermilion Bridge Rail      (lacquered vermilion bridge rail + brass giboshi cap)
  4  G  Gensokyo Sunlit Meadow     (rich layered sunlit pixel grass with organic tufts)
  5  F  Sakura Petal Meadow        (sunlit meadow dusted with fallen pink cherry petals)
  6  P  Bamboo & Mountain Earth    (warm ochre packed-earth trail with pebbles & leaves)
  7  K  Village Cobblestone Lane   (cozy warm Kyoto staggered granite pavers with moss)
  8  Q  Boundary Terrace Stone     (stately pale sandstone courtyard slabs with seams)
  9  A  Barrier Medallion Plaza    (ornate carved stone junction with subtle Yin-Yang ring)
 10  H  Horizontal Shrine Sando    (Kyoto stone-flagged horizontal shrine avenue, no dashes!)
 11  V  Vertical Shrine Sando      (Kyoto stone-flagged vertical shrine avenue, no dashes!)
 12  X  Forest of Magic Moss       (twilight indigo-teal moss with tiny glowing spores)
 13  Y  Youkai Mountain Maple Turf (highland green moss dusted with crimson autumn maples)
 14  C  Bamboo Forest Jade Moss    (deep emerald-jade bamboo floor with fallen leaves)
 15  D  Raked Zen Shrine Sand      (pale cream shrine courtyard sand with zen wave lines)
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

    # 0: W — Misty Lake & Genbu Mountain River (serene dreamy misty sapphire-teal)
    fill(0, (66, 138, 188))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 1)
            if y % 8 == 2 and 3 <= (x + (y // 8) * 11) % 16 <= 9:
                setp(0, x, y, (118, 192, 232))
            elif y % 8 == 3 and 4 <= (x + (y // 8) * 11) % 16 <= 8:
                setp(0, x, y, (52, 118, 168))
            elif y % 16 == 11 and 7 <= (x + 5) % 16 <= 11:
                setp(0, x, y, (146, 212, 240))  # silver mist glint
            elif v < 22:
                setp(0, x, y, (80, 154, 202))
            elif v < 34:
                setp(0, x, y, (56, 124, 174))

    # 1: S — Organic Mossy Riverside Stonework & Cedar Edge
    fill(1, (118, 116, 106))
    for y in range(TS):
        for x in range(TS):
            if y == 0:
                setp(1, x, y, (158, 152, 136))
            elif y == 1:
                setp(1, x, y, (132, 148, 108) if h(x, y, 21) < 110 else (146, 140, 126))
            elif y == 2:
                setp(1, x, y, (78, 76, 68))
            elif y == TS - 1:
                setp(1, x, y, (62, 82, 88))
            else:
                row = (y - 3) // 7
                off = (row % 2) * 8 + (row % 3) * 3
                if (y - 3) % 7 == 0 or (x + off) % 14 == 0:
                    setp(1, x, y, (78, 76, 70))
                elif (x + off) % 14 == 1:
                    setp(1, x, y, (142, 138, 126))
                elif h(x, y, 2) < 52:
                    setp(1, x, y, (92, 132, 84))  # rich riverside moss
                elif h(x, y, 3) < 28:
                    setp(1, x, y, (104, 102, 94))

    # 2: B — Vermilion Shrine Bridge Deck (warm hinoki cedar planks)
    fill(2, (196, 156, 108))
    for y in range(TS):
        for x in range(TS):
            if y % 8 == 0:
                setp(2, x, y, (124, 86, 56))
            elif y % 8 == 1:
                setp(2, x, y, (218, 182, 132))
            else:
                plank = y // 8
                if (x + plank * 11) % 16 == 0:
                    setp(2, x, y, (142, 102, 68))
                elif h(x, y, 4) < 24:
                    setp(2, x, y, (180, 140, 96))
            if x in (0, TS - 1):
                setp(2, x, y, (176, 56, 48))

    # 3: R — Vermilion Bridge Rail with Brass Giboshi Cap
    fill(3, (66, 138, 188))
    for y in range(TS):
        for x in range(8, 24):
            setp(3, x, y, (196, 56, 46))
        for x in (8, 23):
            setp(3, x, y, (108, 28, 24))
        for x in (10, 11):
            setp(3, x, y, (228, 88, 72))
        if y in (0, 1, 15, 16, 30, 31):
            for x in range(6, 26):
                setp(3, x, y, (152, 38, 32))
        if 11 <= y <= 20:
            for x in range(11, 21):
                if 13 <= y <= 18 and 13 <= x <= 18:
                    setp(3, x, y, (242, 202, 86))
                elif y in (12, 19) or x in (12, 19):
                    setp(3, x, y, (132, 92, 34))

    # 4: G — Gensokyo Sunlit Meadow Grass
    fill(4, (106, 172, 84))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 5)
            if v < 26:
                setp(4, x, y, (90, 154, 70))
            elif v < 42:
                setp(4, x, y, (124, 188, 98))
    for bx, by in ((4, 7), (18, 5), (26, 17), (9, 24), (15, 14), (22, 27)):
        setp(4, bx, by, (78, 138, 60))
        setp(4, bx + 1, by - 1, (138, 202, 108))

    # 5: F — Sakura Petal Meadow
    fill(5, (112, 178, 88))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 6)
            if v < 22:
                setp(5, x, y, (94, 158, 72))
            elif v < 36:
                setp(5, x, y, (130, 194, 104))
    petals = [(5, 6), (14, 10), (24, 7), (9, 20), (21, 24), (27, 16), (4, 27), (16, 28)]
    for px0, py0 in petals:
        setp(5, px0, py0, (248, 178, 200))
        setp(5, px0 + 1, py0, (255, 220, 232))
        setp(5, px0, py0 + 1, (230, 142, 172))
    for fx, fy in ((17, 17), (12, 4)):
        setp(5, fx, fy, (255, 244, 186))
        setp(5, fx + 1, fy, (255, 255, 255))

    # 6: P — Bamboo & Mountain Packed Earth Trail
    fill(6, (214, 186, 140))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 7)
            if v < 32:
                setp(6, x, y, (194, 164, 120))
            elif v < 54:
                setp(6, x, y, (228, 204, 162))
            elif v < 62:
                setp(6, x, y, (168, 142, 102))
    # Tiny fallen bamboo leaves / pebbles
    for lx, ly in ((6, 9), (21, 15), (12, 25)):
        setp(6, lx, ly, (118, 158, 88))
        setp(6, lx + 1, ly, (96, 136, 72))

    # 7: K — Human Village Cobblestone Lane (cozy warm Kyoto granite pavers)
    fill(7, (198, 176, 150))
    for y in range(TS):
        for x in range(TS):
            row = y // 8
            off = (row % 2) * 8
            if y % 8 == 0 or (x + off) % 16 == 0:
                setp(7, x, y, (138, 122, 104))
                if h(x, y, 27) < 42:
                    setp(7, x, y, (108, 134, 88))  # subtle moss in mortar
            elif y % 8 == 1:
                setp(7, x, y, (216, 196, 170))
            else:
                tone = h(row, (x + off) // 16, 8)
                if tone < 80:
                    setp(7, x, y, (186, 164, 140))
                elif tone > 180:
                    setp(7, x, y, (208, 186, 162))

    # 8: Q — Boundary Hall Carved Granite Terrace
    fill(8, (224, 214, 194))
    for y in range(TS):
        for x in range(TS):
            if y % 16 == 0 or x % 16 == 0:
                setp(8, x, y, (162, 150, 134))
            elif y % 16 == 1 or x % 16 == 1:
                setp(8, x, y, (240, 234, 218))
            elif h(x, y, 9) < 18:
                setp(8, x, y, (210, 200, 180))

    # 9: A — Shrine & Academy Barrier Medallion Junction (replaces asphalt intersection!)
    fill(9, (206, 190, 164))
    for y in range(TS):
        for x in range(TS):
            dx, dy = x - 15.5, y - 15.5
            d2 = dx * dx + dy * dy
            if x in (0, 31) or y in (0, 31):
                setp(9, x, y, (140, 124, 106))
            elif 120 <= d2 <= 156:
                setp(9, x, y, (166, 98, 86))  # subtle vermilion-terracotta inlaid barrier ring
            elif 42 <= d2 <= 62:
                setp(9, x, y, (226, 212, 186))
            elif d2 <= 16:
                setp(9, x, y, (196, 148, 88) if dx + dy < 0 else (234, 224, 202))
            elif (x % 16 == 0 or y % 16 == 0) and d2 > 156:
                setp(9, x, y, (162, 148, 128))
            elif h(x, y, 10) < 22:
                setp(9, x, y, (192, 176, 150))

    # 10: H — Horizontal Kyoto Flagstone Sandō (ZERO asphalt or highway dashes!)
    fill(10, (208, 192, 168))
    for y in range(TS):
        for x in range(TS):
            if y in (0, 31):
                setp(10, x, y, (118, 106, 92))  # outer slate curb
            elif y in (1, 2, 29, 30):
                setp(10, x, y, (166, 152, 134) if y in (1, 29) else (142, 130, 114))
                if h(x, y, 31) < 34:
                    setp(10, x, y, (108, 140, 86))  # mossy curb edge
            elif y in (3, 28):
                setp(10, x, y, (132, 118, 102))
            else:
                # Large hand-laid ceremonial stone slabs running horizontally
                band = (y - 4) // 8
                off = (band % 2) * 8
                if (y - 4) % 8 == 0 or (x + off) % 16 == 0:
                    setp(10, x, y, (152, 138, 118))
                elif (y - 4) % 8 == 1:
                    setp(10, x, y, (224, 210, 186))
                else:
                    tone = h(band, (x + off) // 16, 12)
                    if tone < 75:
                        setp(10, x, y, (198, 182, 158))
                    elif tone > 185:
                        setp(10, x, y, (218, 204, 180))
    # Subtle fallen sakura petals along the stone sandō
    for px0, py0 in ((6, 7), (22, 22)):
        setp(10, px0, py0, (246, 186, 204))

    # 11: V — Vertical Kyoto Flagstone Sandō (ZERO asphalt or highway dashes!)
    fill(11, (208, 192, 168))
    for y in range(TS):
        for x in range(TS):
            if x in (0, 31):
                setp(11, x, y, (118, 106, 92))
            elif x in (1, 2, 29, 30):
                setp(11, x, y, (166, 152, 134) if x in (1, 29) else (142, 130, 114))
                if h(x, y, 32) < 34:
                    setp(11, x, y, (108, 140, 86))
            elif x in (3, 28):
                setp(11, x, y, (132, 118, 102))
            else:
                band = (x - 4) // 8
                off = (band % 2) * 8
                if (x - 4) % 8 == 0 or (y + off) % 16 == 0:
                    setp(11, x, y, (152, 138, 118))
                elif (x - 4) % 8 == 1:
                    setp(11, x, y, (224, 210, 186))
                else:
                    tone = h((y + off) // 16, band, 13)
                    if tone < 75:
                        setp(11, x, y, (198, 182, 158))
                    elif tone > 185:
                        setp(11, x, y, (218, 204, 180))
    for px0, py0 in ((9, 11), (20, 24)):
        setp(11, px0, py0, (246, 186, 204))

    # 12: X — Forest of Magic Starry Moss Floor (enchanted deep teal-emerald moss + tiny glowing spores!)
    fill(12, (62, 116, 102))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 14)
            if v < 30:
                setp(12, x, y, (48, 96, 86))
            elif v < 52:
                setp(12, x, y, (78, 136, 118))
            elif v < 62:
                setp(12, x, y, (68, 104, 118))
    # Tiny glowing magical cyan/lavender spores & clover
    for sx, sy, col in ((6, 8, (146, 224, 248)), (22, 6, (206, 168, 246)), (14, 21, (146, 224, 248)), (26, 25, (238, 218, 136))):
        setp(12, sx, sy, col)
        setp(12, sx + 1, sy, (236, 248, 255))

    # 13: Y — Youkai Mountain Autumn Maple Turf (highland grass dusted with crimson & amber maple leaves!)
    fill(13, (96, 148, 78))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 15)
            if v < 26:
                setp(13, x, y, (80, 130, 66))
            elif v < 44:
                setp(13, x, y, (114, 164, 90))
    # Fallen crimson & amber Youkai Mountain maple leaves!
    leaves = [
        (5, 5, (216, 68, 52)), (15, 9, (238, 146, 52)), (25, 6, (198, 52, 46)),
        (8, 21, (234, 114, 46)), (19, 18, (216, 68, 52)), (26, 25, (242, 168, 62)),
        (11, 28, (196, 50, 44)),
    ]
    for lx, ly, col in leaves:
        setp(13, lx, ly, col)
        setp(13, lx + 1, ly, (min(255, col[0] + 22), min(255, col[1] + 24), min(255, col[2] + 12)))
        setp(13, lx, ly + 1, (max(0, col[0] - 32), max(0, col[1] - 20), max(0, col[2] - 12)))

    # 14: C — Bamboo Forest of the Lost Jade Moss Floor
    fill(14, (74, 136, 80))
    for y in range(TS):
        for x in range(TS):
            v = h(x, y, 16)
            if v < 30:
                setp(14, x, y, (60, 116, 66))
            elif v < 52:
                setp(14, x, y, (92, 154, 94))
            elif v < 62:
                setp(14, x, y, (118, 174, 106))
    for lx, ly in ((6, 12), (20, 7), (14, 24), (25, 19)):
        setp(14, lx, ly, (152, 194, 114))
        setp(14, lx + 1, ly + 1, (124, 168, 92))

    # 15: D — Raked Zen Shrine Sand (Hakurei / Moriya / Eientei courtyards)
    fill(15, (234, 218, 182))
    for y in range(TS):
        for x in range(TS):
            if y % 4 == 0:
                setp(15, x, y, (214, 196, 160))
            elif y % 4 == 1:
                setp(15, x, y, (244, 230, 196))
            elif h(x, y, 17) < 18:
                setp(15, x, y, (222, 204, 168))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, optimize=True)
    print(f"Wrote pure-Gensokyo Touhou University tileset: {OUT} ({img.size[0]}x{img.size[1]})")


if __name__ == "__main__":
    make_tileset()
