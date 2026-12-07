#!/usr/bin/env python3
"""
Generate Batch 1 bespoke 16-bit SNES/GBA 3/4 top-down Touhou pixel-art sprites:
  Buildings/Landmarks (public/content/sprites/touhou/):
    - hakurei_onsen.png       (148x124) Hakurei Rear Hot Spring (Rotemburo)
    - sunflower_arbor.png     (136x130) Yuuka's Garden of the Sun Floral Arbor
    - festival_yagura.png     (126x154) Human Village Festival Yagura Drum Tower
    - floating_torii.png      (116x128) Misty Lake Floating Vermilion Torii
    - palanquin_anchor.png    (100x118) Palanquin Ship Golden Anchor Monument
  Props (public/content/sprites/touhou/props/):
    - geyser_vent.png         (58x64)   Former Hell Subterranean Geyser Vent
    - garden_fence.png        (56x54)   Sunflower Garden White Picket Fence & Sign
    - kingyo_stall.png        (70x78)   Summer Festival Goldfish Scooping Yatai
    - suzunaan_bookstall.png  (66x68)   Suzunaan Outdoor Bookstall Cart
    - terakoya_desk.png       (58x60)   Terakoya Chalkboard & Calligraphy Desk
    - fishing_deck.png        (70x66)   Misty Lake Angling Deck & Rod Stand
    - autumn_bonfire.png      (64x58)   Aki Sisters' Roasted Sweet-Potato Bonfire
    - witch_cauldron.png      (60x64)   Forest of Magic Bubbling Witch Cauldron
    - outside_vending.png     (48x76)   Drifted Outside-World Drink Vending Machine

Matches the exact warm dark-brown outline (#2a1319), 16-bit shading palette, and
crisp binary-alpha style of the existing Real Touhou University sprites.
"""

from __future__ import annotations

import math
import random
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
TOUHOU_DIR = ROOT / "public" / "content" / "sprites" / "touhou"
PROPS_DIR = TOUHOU_DIR / "props"
QA_DIR = ROOT / "assets_raw" / "batch1"

# Shared warm 16-bit Touhou RPG palette
OUTLINE = (42, 19, 25, 255)
DARK_WOOD = (87, 54, 40, 255)
MID_WOOD = (158, 102, 56, 255)
LIGHT_WOOD = (205, 148, 86, 255)
HI_WOOD = (232, 186, 122, 255)

RED_DARK = (112, 30, 31, 255)
RED_MID = (186, 48, 34, 255)
RED_BRIGHT = (229, 64, 38, 255)
RED_HI = (248, 114, 78, 255)

GOLD_DARK = (146, 98, 24, 255)
GOLD_MID = (218, 166, 38, 255)
GOLD_BRIGHT = (248, 214, 72, 255)
GOLD_HI = (255, 244, 164, 255)

STONE_DARK = (70, 74, 76, 255)
STONE_MID = (118, 124, 122, 255)
STONE_LIGHT = (164, 170, 166, 255)
STONE_HI = (204, 208, 202, 255)

MOSS_DARK = (48, 96, 44, 255)
MOSS_MID = (82, 146, 64, 255)
MOSS_LIGHT = (132, 192, 86, 255)

WHITE = (246, 244, 238, 255)
CREAM = (236, 224, 200, 255)
CREAM_SHADE = (196, 182, 158, 255)


def new_canvas(w: int, h: int) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def apply_outline(im: Image.Image, color: tuple[int, int, int, int] = OUTLINE) -> Image.Image:
    """Add crisp 1px pixel-art outer contour around all opaque pixels."""
    w, h = im.size
    src = im.load()
    out = im.copy()
    dst = out.load()
    for y in range(h):
        for x in range(w):
            if src[x, y][3] > 128:
                continue
            for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < w and 0 <= ny < h and src[nx, ny][3] > 128:
                    dst[x, y] = color
                    break
    return out


def crop_tight(im: Image.Image, pad: int = 1) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(im.width, x1 + pad)
    y1 = min(im.height, y1 + pad)
    return im.crop((x0, y0, x1, y1))


def draw_rock(d: ImageDraw.ImageDraw, cx: int, cy: int, rx: int, ry: int, moss: bool = True, seed: int = 0) -> None:
    rng = random.Random(seed)
    # Dark outer rim + base boulder
    d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=STONE_DARK, outline=OUTLINE)
    d.ellipse((cx - rx + 2, cy - ry + 1, cx + rx - 2, cy + ry - 2), fill=STONE_MID)
    d.ellipse((cx - rx + 3, cy - ry + 2, cx + rx - 4, cy + ry - 5), fill=STONE_LIGHT)
    d.ellipse((cx - rx + 5, cy - ry + 3, cx + max(1, rx - 8), cy - max(0, ry - 6)), fill=STONE_HI)
    # Subtle pixel cracks
    if rx >= 8:
        d.line((cx - 2, cy + 1, cx + 3, cy + 3), fill=STONE_DARK)
    if moss:
        mx = cx - rx // 3 + rng.randint(-2, 2)
        my = cy - ry + 2
        mr = max(3, rx // 2)
        d.ellipse((mx - mr, my, mx + mr, my + max(3, ry // 2)), fill=MOSS_MID)
        d.ellipse((mx - mr + 2, my, mx + mr - 2, my + max(2, ry // 3)), fill=MOSS_LIGHT)


def draw_sunflower(d: ImageDraw.ImageDraw, cx: int, cy: int, r: int = 7) -> None:
    # Green leaves behind head
    d.ellipse((cx - r - 2, cy + 2, cx - 2, cy + r + 1), fill=MOSS_DARK)
    d.ellipse((cx + 2, cy + 2, cx + r + 2, cy + r + 1), fill=MOSS_MID)
    # Radial golden petals
    for i in range(10):
        ang = i * (math.pi * 2 / 10)
        px = round(cx + math.cos(ang) * (r * 0.72))
        py = round(cy + math.sin(ang) * (r * 0.72))
        pr = max(2, r // 3)
        col = GOLD_BRIGHT if i % 2 == 0 else GOLD_MID
        d.ellipse((px - pr, py - pr, px + pr, py + pr), fill=col, outline=GOLD_DARK)
    # Highlight ring & dark seed center
    cr = max(2, int(r * 0.48))
    d.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=(104, 56, 20, 255), outline=(66, 34, 12, 255))
    d.point((cx - 1, cy - 1), fill=(150, 92, 34, 255))
    d.point((cx + 1, cy), fill=(72, 38, 14, 255))


def draw_chochin(d: ImageDraw.ImageDraw, cx: int, cy: int, rx: int = 5, ry: int = 7, color: str = "red") -> None:
    d.line((cx, cy - ry - 4, cx, cy - ry), fill=OUTLINE)
    if color == "red":
        body, mid, core = RED_DARK, RED_BRIGHT, (255, 220, 120, 255)
    else:
        body, mid, core = GOLD_DARK, GOLD_BRIGHT, (255, 250, 210, 255)
    d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=body, outline=OUTLINE)
    d.ellipse((cx - rx + 1, cy - ry + 1, cx + rx - 1, cy + ry - 1), fill=mid)
    d.ellipse((cx - max(1, rx - 3), cy - max(1, ry - 3), cx + max(1, rx - 3), cy + max(1, ry - 3)), fill=core)
    # Ribs & caps
    d.rectangle((cx - rx + 1, cy - ry - 1, cx + rx - 1, cy - ry + 1), fill=OUTLINE)
    d.rectangle((cx - rx + 2, cy + ry - 1, cx + rx - 2, cy + ry + 1), fill=OUTLINE)


def draw_wood_box(
    d: ImageDraw.ImageDraw, x1: int, y1: int, x2: int, y2: int,
    fill=MID_WOOD, top=LIGHT_WOOD, dark=DARK_WOOD, planks: int = 4
) -> None:
    d.rectangle((x1, y1, x2, y2), fill=fill, outline=OUTLINE)
    d.line((x1 + 1, y1 + 1, x2 - 1, y1 + 1), fill=top)
    d.line((x1 + 1, y2 - 1, x2 - 1, y2 - 1), fill=dark)
    if planks > 1 and (x2 - x1) > planks * 3:
        step = (x2 - x1) / planks
        for i in range(1, planks):
            px = round(x1 + i * step)
            d.line((px, y1 + 2, px, y2 - 2), fill=dark)


# ============================================================================
# 1. HAKUREI REAR HOT SPRING (ROTEMBURO) — 148x124
# ============================================================================
def make_hakurei_onsen() -> Image.Image:
    im, d = new_canvas(152, 128)

    # Back woven bamboo privacy fence (takegaki)
    fence_y1, fence_y2 = 12, 54
    for bx in range(18, 134, 6):
        col = (128, 168, 76, 255) if (bx // 6) % 2 == 0 else (106, 146, 62, 255)
        d.rectangle((bx, fence_y1, bx + 5, fence_y2), fill=col, outline=(54, 82, 34, 255))
        d.line((bx + 1, fence_y1 + 1, bx + 1, fence_y2 - 1), fill=(166, 206, 106, 255))
        # Bamboo node rings
        d.line((bx, fence_y1 + 14, bx + 5, fence_y1 + 14), fill=(68, 98, 42, 255))
        d.line((bx, fence_y1 + 29, bx + 5, fence_y1 + 29), fill=(68, 98, 42, 255))
    # Horizontal bamboo crossbeams + black twine knots
    for cy in (fence_y1 + 3, fence_y1 + 22, fence_y2 - 4):
        d.rectangle((14, cy, 137, cy + 4), fill=(142, 180, 86, 255), outline=OUTLINE)
        d.line((15, cy + 1, 136, cy + 1), fill=(186, 218, 122, 255))
        for kx in (22, 54, 96, 128):
            d.rectangle((kx, cy - 1, kx + 3, cy + 5), fill=OUTLINE)
    # Fence cedar posts
    for px in (14, 132):
        draw_wood_box(d, px, 8, px + 6, 58, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=1)

    # Warm wooden lantern post mounted on right fence corner
    d.rectangle((120, 2, 134, 18), fill=DARK_WOOD, outline=OUTLINE)
    d.polygon([(117, 5), (127, 0), (137, 5)], fill=RED_DARK, outline=OUTLINE)
    d.rectangle((123, 6, 131, 15), fill=(255, 224, 130, 255), outline=DARK_WOOD)
    d.rectangle((125, 8, 129, 13), fill=(255, 248, 200, 255))

    # Back-side flowering sakura branch peeking over left fence
    for sx, sy, sr in [(24, 14, 7), (33, 10, 8), (44, 13, 7), (18, 21, 6), (37, 17, 6)]:
        d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), fill=(238, 146, 178, 255), outline=(146, 62, 96, 255))
        d.ellipse((sx - sr + 2, sy - sr + 1, sx + sr - 3, sy + sr - 3), fill=(255, 206, 224, 255))

    # Hot spring rocky basin outer earth shadow bed
    d.ellipse((12, 42, 140, 118), fill=STONE_DARK, outline=OUTLINE)

    # Turquoise-jade geothermal spring water (layered depth!)
    d.ellipse((22, 48, 130, 108), fill=(30, 128, 136, 255), outline=(22, 88, 96, 255))
    d.ellipse((26, 51, 126, 104), fill=(54, 172, 174, 255))
    d.ellipse((32, 55, 120, 99), fill=(96, 208, 202, 255))
    d.ellipse((44, 61, 108, 92), fill=(142, 232, 222, 255))
    # Water shimmer ripples
    for rx, ry, rw in [(46, 67, 18), (82, 74, 22), (56, 86, 24), (72, 62, 14)]:
        d.line((rx, ry, rx + rw, ry), fill=(214, 252, 246, 255))
        d.line((rx + 3, ry + 2, rx + rw - 3, ry + 2), fill=(176, 242, 236, 255))

    # Back boulders framing the upper pool edge
    back_rocks = [
        (32, 50, 15, 10, True, 1),
        (54, 45, 16, 10, True, 2),
        (78, 44, 18, 10, False, 3),
        (104, 47, 16, 10, True, 4),
        (124, 56, 15, 11, True, 5),
        (22, 64, 14, 11, True, 6),
    ]
    for rx, ry, w, h, m, sd in back_rocks:
        draw_rock(d, rx, ry, w, h, moss=m, seed=sd)

    # Bamboo spring water spout (kakehi) pouring fresh foaming water at top-center
    d.rectangle((72, 34, 82, 54), fill=(116, 156, 64, 255), outline=OUTLINE)
    d.polygon([(70, 44), (92, 52), (90, 58), (68, 50)], fill=(144, 186, 84, 255), outline=OUTLINE)
    d.line((71, 46, 90, 53), fill=(192, 224, 126, 255))
    # Pouring water stream + white foam splash
    d.rectangle((88, 56, 93, 68), fill=(190, 246, 244, 255))
    d.rectangle((89, 57, 92, 68), fill=(244, 255, 255, 255))
    d.ellipse((81, 65, 100, 74), fill=(224, 252, 250, 255), outline=(112, 212, 206, 255))
    d.ellipse((85, 67, 96, 72), fill=WHITE)

    # Floating red wooden sake tray (Suika's sake saucer!)
    d.ellipse((52, 74, 72, 85), fill=RED_DARK, outline=OUTLINE)
    d.ellipse((54, 75, 70, 83), fill=RED_BRIGHT)
    # Tiny white ceramic tokkuri sake bottle & red cup
    d.rectangle((58, 70, 62, 78), fill=WHITE, outline=OUTLINE)
    d.rectangle((59, 68, 61, 71), fill=CREAM, outline=OUTLINE)
    d.ellipse((64, 75, 69, 80), fill=GOLD_BRIGHT, outline=RED_DARK)

    # Floating pink sakura petals on the hot spring water
    for px, py in [(40, 72), (44, 80), (94, 82), (105, 70), (76, 89), (112, 84), (36, 86)]:
        d.rectangle((px, py, px + 2, py + 1), fill=(255, 188, 214, 255))
        d.point((px + 1, py), fill=(255, 228, 238, 255))

    # Front boulders enclosing lower rim
    front_rocks = [
        (22, 84, 15, 11, True, 7),
        (36, 99, 16, 11, True, 8),
        (114, 98, 17, 11, True, 9),
        (128, 80, 15, 11, False, 10),
        (96, 106, 15, 10, True, 11),
    ]
    for rx, ry, w, h, m, sd in front_rocks:
        draw_rock(d, rx, ry, w, h, moss=m, seed=sd)

    # Front cedar bathhouse stepping deck (center-front entry!)
    draw_wood_box(d, 50, 96, 86, 114, fill=LIGHT_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=5)
    # Wooden bath bucket (oke) & folded white towel on the deck!
    d.ellipse((55, 92, 68, 104), fill=MID_WOOD, outline=OUTLINE)
    d.ellipse((56, 91, 67, 98), fill=HI_WOOD, outline=DARK_WOOD)
    d.line((55, 99, 68, 99), fill=GOLD_MID)
    # Folded white tenugui towel on right side of deck
    d.rectangle((72, 98, 83, 106), fill=WHITE, outline=OUTLINE)
    d.line((73, 101, 82, 101), fill=(116, 164, 216, 255))
    d.line((73, 103, 82, 103), fill=(208, 216, 224, 255))

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 2. YUUKA'S GARDEN OF THE SUN FLORAL ARBOR — 136x130
# ============================================================================
def make_sunflower_arbor() -> Image.Image:
    im, d = new_canvas(140, 134)

    # Stone flagstone garden terrace base
    d.rounded_rectangle((14, 92, 126, 124), radius=8, fill=STONE_LIGHT, outline=OUTLINE)
    d.rounded_rectangle((17, 94, 123, 121), radius=6, fill=CREAM)
    for gx in range(28, 118, 22):
        d.line((gx, 95, gx, 120), fill=CREAM_SHADE)
    d.line((18, 108, 122, 108), fill=CREAM_SHADE)

    # Back white lattice pillars
    for px in (28, 104):
        d.rectangle((px, 44, px + 8, 104), fill=CREAM, outline=OUTLINE)
        d.line((px + 2, 46, px + 2, 102), fill=WHITE)
        d.rectangle((px - 2, 98, px + 10, 105), fill=STONE_LIGHT, outline=OUTLINE)

    # Back lattice screen behind bench
    d.rectangle((36, 52, 104, 96), fill=(108, 162, 82, 255))
    for lx in range(38, 104, 10):
        d.line((lx, 52, lx, 96), fill=CREAM)
    for ly in range(56, 96, 10):
        d.line((36, ly, 104, ly), fill=CREAM)

    # Cozy cushioned wooden garden bench inside the arbor!
    draw_wood_box(d, 40, 80, 100, 96, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=4)
    # Bench legs
    d.rectangle((42, 96, 47, 108), fill=DARK_WOOD, outline=OUTLINE)
    d.rectangle((93, 96, 98, 108), fill=DARK_WOOD, outline=OUTLINE)
    # Crimson velvet bench cushion + gold trim
    d.rounded_rectangle((43, 86, 97, 95), radius=3, fill=RED_BRIGHT, outline=RED_DARK)
    d.line((45, 88, 95, 88), fill=RED_HI)
    d.line((45, 93, 95, 93), fill=GOLD_BRIGHT)

    # Front white pergola pillars (framing the entrance!)
    for px in (20, 110):
        d.rectangle((px, 40, px + 10, 114), fill=WHITE, outline=OUTLINE)
        d.rectangle((px + 6, 41, px + 9, 113), fill=CREAM_SHADE)
        # Stone plinth
        d.rectangle((px - 2, 109, px + 12, 117), fill=STONE_LIGHT, outline=OUTLINE)
        d.line((px - 1, 110, px + 11, 110), fill=STONE_HI)

    # Vintage brass watering can beside left pillar
    d.rectangle((10, 102, 21, 114), fill=GOLD_MID, outline=OUTLINE)
    d.rectangle((12, 104, 16, 112), fill=GOLD_BRIGHT)
    d.line((6, 104, 10, 108), fill=GOLD_DARK, width=2)
    d.ellipse((4, 101, 8, 106), fill=GOLD_HI, outline=OUTLINE)
    d.arc((18, 101, 26, 112), -90, 90, fill=GOLD_DARK, width=2)

    # Yuuka's signature closed red-and-white checkered parasol leaning on right pillar!
    d.line((122, 68, 114, 114), fill=DARK_WOOD, width=3)
    d.polygon([(115, 72), (128, 75), (121, 106), (112, 104)], fill=RED_BRIGHT, outline=OUTLINE)
    for py in range(76, 103, 6):
        d.line((115, py, 124, py + 2), fill=WHITE, width=2)
    # Lace ruffle at bottom of parasol
    d.line((111, 104, 122, 107), fill=WHITE, width=2)

    # Pitched white-timber pergola roof frame
    d.polygon([(10, 44), (70, 14), (130, 44), (124, 50), (70, 22), (16, 50)], fill=WHITE, outline=OUTLINE)
    # Interior roof rafters
    for rx in range(24, 118, 14):
        top_y = int(18 + abs(rx - 70) * 0.44)
        d.line((rx, top_y, rx, 46), fill=CREAM_SHADE, width=2)
    # Horizontal white frieze beam
    d.rectangle((14, 42, 126, 50), fill=WHITE, outline=OUTLINE)
    d.line((15, 48, 125, 48), fill=CREAM_SHADE)

    # Lush green climbing vines draping over roof & pillars
    vine_blobs = [
        (24, 42, 12, 8), (42, 30, 14, 9), (64, 20, 16, 9), (86, 24, 15, 9),
        (108, 36, 14, 9), (120, 46, 10, 8), (22, 58, 8, 10), (118, 60, 8, 10),
        (52, 42, 12, 7), (88, 42, 12, 7),
    ]
    for vx, vy, vrw, vrh in vine_blobs:
        d.ellipse((vx - vrw, vy - vrh, vx + vrw, vy + vrh), fill=MOSS_DARK, outline=OUTLINE)
        d.ellipse((vx - vrw + 2, vy - vrh + 1, vx + vrw - 2, vy + vrh - 2), fill=MOSS_MID)
        d.ellipse((vx - vrw + 4, vy - vrh + 2, vx + vrw - 5, vy + vrh - 4), fill=MOSS_LIGHT)

    # Radiant blooming golden sunflowers crowning the pergola!
    for sx, sy, sr in [
        (70, 18, 9), (46, 28, 8), (94, 28, 8), (26, 40, 8), (114, 40, 8),
        (58, 38, 7), (82, 38, 7), (22, 62, 6), (118, 64, 6),
    ]:
        draw_sunflower(d, sx, sy, sr)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 3. HUMAN VILLAGE FESTIVAL YAGURA DRUM TOWER — 126x154
# ============================================================================
def make_festival_yagura() -> Image.Image:
    im, d = new_canvas(130, 158)

    # Ground cedar footings & lower scaffold legs (slightly flared)
    for lx1, lx2 in [(24, 34), (96, 106), (38, 46), (84, 92)]:
        draw_wood_box(d, lx1, 96, lx2, 148, fill=MID_WOOD, top=LIGHT_WOOD, dark=DARK_WOOD, planks=1)
        d.rectangle((lx1 - 2, 144, lx2 + 2, 150), fill=STONE_MID, outline=OUTLINE)

    # Diagonal X timber bracing under the tower
    d.line((32, 104, 96, 142), fill=DARK_WOOD, width=4)
    d.line((32, 104, 96, 142), fill=MID_WOOD, width=2)
    d.line((98, 104, 34, 142), fill=DARK_WOOD, width=4)
    d.line((98, 104, 34, 142), fill=MID_WOOD, width=2)

    # Wooden festival climbing ladder on the right front side
    d.line((86, 100, 94, 148), fill=DARK_WOOD, width=3)
    d.line((98, 100, 106, 148), fill=DARK_WOOD, width=3)
    for ry in range(106, 146, 8):
        ox = int((ry - 100) * 0.16)
        d.line((86 + ox, ry, 98 + ox, ry), fill=LIGHT_WOOD, width=2)

    # Mid platform deck
    draw_wood_box(d, 16, 90, 114, 102, fill=LIGHT_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=6)

    # Classic Red & White vertical striped Kohaku-maku festival drapery around deck!
    stripe_w = 8
    for i, sx in enumerate(range(18, 112, stripe_w)):
        col = RED_BRIGHT if i % 2 == 0 else WHITE
        shade = RED_DARK if i % 2 == 0 else CREAM_SHADE
        ex = min(112, sx + stripe_w)
        d.rectangle((sx, 72, ex, 96), fill=col, outline=OUTLINE)
        d.rectangle((sx + 1, 90, ex - 1, 95), fill=shade)
    # Red top rail cap & crimson tie rope across drapery
    draw_wood_box(d, 16, 68, 114, 74, fill=RED_MID, top=RED_HI, dark=RED_DARK, planks=1)
    d.line((18, 76, 112, 76), fill=GOLD_BRIGHT, width=2)

    # Upper pavilion corner pillars supporting the pitched festival roof
    for px in (24, 98):
        draw_wood_box(d, px, 36, px + 8, 70, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=1)

    # Grand Taiko Drum mounted prominently on the platform!
    # Drum timber stand
    d.polygon([(46, 70), (54, 62), (76, 62), (84, 70)], fill=DARK_WOOD, outline=OUTLINE)
    # Barrel body (side curves)
    d.ellipse((46, 44, 84, 68), fill=MID_WOOD, outline=OUTLINE)
    d.ellipse((49, 46, 81, 66), fill=LIGHT_WOOD)
    # Front taut cream drumhead + black tomoe emblem + brass tacks
    d.ellipse((51, 46, 79, 66), fill=CREAM, outline=DARK_WOOD)
    d.ellipse((53, 48, 77, 64), fill=WHITE)
    # Three-comma tomoe pattern in center
    d.ellipse((61, 52, 69, 60), fill=OUTLINE)
    d.point((65, 56), fill=RED_BRIGHT)
    for ang_deg in range(0, 360, 45):
        a = math.radians(ang_deg)
        tx = round(65 + math.cos(a) * 12)
        ty = round(56 + math.sin(a) * 8)
        d.point((tx, ty), fill=GOLD_BRIGHT)
    # Crossed wooden bachi drumsticks resting on top
    d.line((54, 42, 74, 52), fill=HI_WOOD, width=2)
    d.line((76, 42, 56, 52), fill=HI_WOOD, width=2)

    # Curved Japanese thatched/cedar Yagura roof
    d.polygon([(6, 40), (65, 8), (124, 40), (116, 44), (65, 20), (14, 44)], fill=RED_DARK, outline=OUTLINE)
    d.polygon([(12, 38), (65, 11), (118, 38)], fill=(122, 76, 48, 255), outline=OUTLINE)
    for ry in range(17, 38, 5):
        span = int((ry - 11) * 1.9)
        d.line((65 - span, ry, 65 + span, ry), fill=DARK_WOOD)
    # Roof ridge beam + golden ornamental caps
    d.rectangle((48, 6, 82, 12), fill=RED_DARK, outline=OUTLINE)
    d.rectangle((44, 5, 50, 12), fill=GOLD_BRIGHT, outline=OUTLINE)
    d.rectangle((80, 5, 86, 12), fill=GOLD_BRIGHT, outline=OUTLINE)
    d.ellipse((61, 2, 69, 9), fill=GOLD_BRIGHT, outline=OUTLINE)

    # Festive glowing chochin lanterns hanging from roof eaves!
    draw_chochin(d, 14, 50, 6, 8, "red")
    draw_chochin(d, 116, 50, 6, 8, "red")
    draw_chochin(d, 42, 46, 5, 6, "gold")
    draw_chochin(d, 88, 46, 5, 6, "gold")
    # Decorative hanging lantern under center arch
    draw_chochin(d, 65, 108, 6, 8, "red")

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 4. MISTY LAKE FLOATING VERMILION TORII — 116x128
# ============================================================================
def make_floating_torii() -> Image.Image:
    im, d = new_canvas(120, 132)

    # Twin lake-standing stone base pedestals (mossy + pale water foam at bottom)
    for bx in (24, 80):
        # Waterline foam ripples
        d.ellipse((bx - 8, 112, bx + 24, 126), fill=(116, 198, 232, 255), outline=(64, 136, 178, 255))
        d.ellipse((bx - 4, 115, bx + 20, 124), fill=(214, 246, 255, 255))
        # Stone plinth
        d.rectangle((bx - 1, 98, bx + 17, 118), fill=STONE_MID, outline=OUTLINE)
        d.rectangle((bx + 1, 99, bx + 15, 106), fill=STONE_LIGHT)
        d.rectangle((bx + 1, 108, bx + 15, 113), fill=MOSS_MID)
        # Black-lacquered Torii pillar collar (nemaki)
        d.rectangle((bx + 1, 88, bx + 15, 100), fill=(48, 38, 44, 255), outline=OUTLINE)
        d.line((bx + 3, 90, bx + 3, 98), fill=(96, 84, 92, 255))

    # Twin tall vermilion main pillars (slightly tapered)
    for px in (27, 83):
        d.rectangle((px, 24, px + 10, 90), fill=RED_MID, outline=OUTLINE)
        d.rectangle((px + 2, 26, px + 5, 88), fill=RED_BRIGHT)
        d.line((px + 3, 27, px + 3, 87), fill=RED_HI)
        d.rectangle((px + 8, 26, px + 9, 88), fill=RED_DARK)

    # Lower horizontal tie beam (nuki) extending past pillars with black wedges
    d.rectangle((14, 34, 106, 43), fill=RED_MID, outline=OUTLINE)
    d.line((15, 36, 105, 36), fill=RED_HI)
    d.line((15, 41, 105, 41), fill=RED_DARK)
    for wx in (25, 37, 81, 93):
        d.rectangle((wx, 33, wx + 3, 44), fill=OUTLINE)

    # Curved upper Myojin top lintel (kasagi + shimaki)
    # Upturned outer wing tips
    d.polygon([(4, 14), (20, 19), (100, 19), (116, 14), (112, 27), (8, 27)], fill=RED_BRIGHT, outline=OUTLINE)
    d.polygon([(2, 11), (20, 16), (100, 16), (118, 11), (115, 19), (5, 19)], fill=(44, 34, 42, 255), outline=OUTLINE)
    d.line((8, 14, 112, 14), fill=(96, 82, 94, 255))
    d.line((12, 21, 108, 21), fill=RED_HI)

    # Central golden plaque (gakuzuka) between kasagi and nuki
    d.rectangle((53, 24, 67, 42), fill=GOLD_MID, outline=OUTLINE)
    d.rectangle((55, 26, 65, 40), fill=(36, 22, 28, 255))
    # Stylized golden shrine glyph inside plaque
    d.rectangle((58, 29, 62, 31), fill=GOLD_BRIGHT)
    d.line((60, 29, 60, 38), fill=GOLD_BRIGHT)
    d.line((57, 34, 63, 34), fill=GOLD_BRIGHT)

    # Braided golden shimenawa rope + 4 crisp white shide paper zigzags!
    for rx in range(37, 84):
        sag = int(5 * math.sin((rx - 37) / 46.0 * math.pi))
        thick = 3 + int(2.5 * math.sin((rx - 37) / 46.0 * math.pi))
        d.line((rx, 43 + sag, rx, 43 + sag + thick), fill=GOLD_MID)
        d.point((rx, 43 + sag), fill=GOLD_HI)
        if rx % 3 == 0:
            d.point((rx, 43 + sag + thick - 1), fill=GOLD_DARK)
    for sx in (44, 54, 66, 76):
        sy = 46 + int(4 * math.sin((sx - 37) / 46.0 * math.pi))
        d.polygon([(sx, sy), (sx + 4, sy + 2), (sx + 1, sy + 6), (sx + 5, sy + 9), (sx + 1, sy + 13), (sx - 2, sy + 8)], fill=WHITE, outline=OUTLINE)

    # Tiny stone lantern perched on the left lakeside pedestal
    d.rectangle((10, 90, 22, 108), fill=STONE_MID, outline=OUTLINE)
    d.polygon([(7, 92), (16, 84), (25, 92)], fill=STONE_LIGHT, outline=OUTLINE)
    d.rectangle((13, 93, 19, 99), fill=(255, 222, 128, 255), outline=STONE_DARK)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 5. PALANQUIN SHIP GOLDEN ANCHOR MONUMENT (SEIRENSEN) — 100x118
# ============================================================================
def make_palanquin_anchor() -> Image.Image:
    im, d = new_canvas(104, 122)

    # Stepped octagonal mossy mountain stone pedestal
    d.rounded_rectangle((12, 92, 92, 114), radius=6, fill=STONE_DARK, outline=OUTLINE)
    d.rounded_rectangle((15, 90, 89, 109), radius=5, fill=STONE_MID, outline=OUTLINE)
    d.rounded_rectangle((22, 82, 82, 98), radius=4, fill=STONE_LIGHT, outline=OUTLINE)
    d.line((25, 84, 79, 84), fill=STONE_HI)
    # Moss tufts on pedestal corners
    d.ellipse((16, 94, 30, 104), fill=MOSS_MID)
    d.ellipse((74, 92, 88, 102), fill=MOSS_MID)
    d.ellipse((18, 95, 26, 100), fill=MOSS_LIGHT)
    # Carved lotus medallion on front of pedestal
    d.ellipse((46, 96, 58, 106), fill=GOLD_DARK, outline=OUTLINE)
    d.ellipse((48, 98, 56, 104), fill=GOLD_BRIGHT)

    # Coiled bronze-gold heavy anchor chain around stone base
    for i, (cx, cy) in enumerate([(26, 86), (34, 88), (42, 90), (62, 90), (70, 88), (78, 86), (30, 82), (72, 82)]):
        col = GOLD_BRIGHT if i % 2 == 0 else GOLD_MID
        d.ellipse((cx - 5, cy - 3, cx + 5, cy + 3), fill=col, outline=OUTLINE)
        d.ellipse((cx - 2, cy - 1, cx + 2, cy + 1), fill=STONE_DARK)

    # Monumental Seirensen Ship Anchor (subtle heroic diagonal presence)
    # Thick curved iron-and-gold lower flukes (arms)
    d.arc((18, 42, 86, 94), 10, 170, fill=OUTLINE, width=14)
    d.arc((20, 44, 84, 92), 14, 166, fill=(74, 82, 98, 255), width=10)
    d.arc((22, 46, 82, 90), 18, 162, fill=(116, 128, 148, 255), width=5)
    # Pointed gold-tipped anchor flukes (seated cleanly onto the curved arms)
    d.polygon([(14, 58), (29, 51), (32, 70)], fill=GOLD_MID, outline=OUTLINE)
    d.polygon([(17, 58), (28, 54), (29, 66)], fill=GOLD_BRIGHT)
    d.polygon([(90, 58), (75, 51), (72, 70)], fill=GOLD_MID, outline=OUTLINE)
    d.polygon([(87, 58), (76, 54), (75, 66)], fill=GOLD_BRIGHT)

    # Vertical main shaft (shank)
    d.rectangle((46, 20, 58, 88), fill=(76, 84, 100, 255), outline=OUTLINE)
    d.rectangle((48, 22, 53, 86), fill=(128, 140, 160, 255))
    d.line((49, 23, 49, 85), fill=(182, 194, 212, 255))

    # Horizontal ornate timber & gold stock crossbar near top
    d.rectangle((26, 28, 78, 37), fill=GOLD_MID, outline=OUTLINE)
    d.rectangle((28, 30, 76, 34), fill=GOLD_BRIGHT)
    for ex in (24, 74):
        d.ellipse((ex, 26, ex + 8, 38), fill=GOLD_HI, outline=OUTLINE)

    # Top anchor shackle ring
    d.ellipse((42, 6, 62, 24), outline=OUTLINE, width=6)
    d.ellipse((44, 8, 60, 22), outline=GOLD_BRIGHT, width=3)

    # Glowing sapphire Buddhist lotus crest at anchor crown
    d.ellipse((43, 74, 61, 90), fill=GOLD_MID, outline=OUTLINE)
    d.ellipse((46, 77, 58, 87), fill=(68, 184, 248, 255), outline=(28, 92, 152, 255))
    d.ellipse((49, 79, 55, 85), fill=(196, 242, 255, 255))

    # Fluttering crimson-and-gold Myouren temple prayer ribbons tied to the ring!
    d.polygon([(58, 16), (82, 12), (88, 22), (62, 22)], fill=RED_BRIGHT, outline=OUTLINE)
    d.line((60, 18, 84, 16), fill=GOLD_BRIGHT)
    d.polygon([(60, 22), (78, 28), (82, 36), (62, 28)], fill=RED_MID, outline=OUTLINE)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 6. FORMER HELL GEYSER VENT — 58x64
# ============================================================================
def make_geyser_vent() -> Image.Image:
    im, d = new_canvas(62, 68)

    # Dark volcanic basalt crater mound
    d.ellipse((6, 30, 56, 62), fill=(52, 46, 52, 255), outline=OUTLINE)
    d.ellipse((10, 32, 52, 58), fill=(82, 74, 82, 255))
    draw_rock(d, 16, 46, 10, 8, moss=False, seed=21)
    draw_rock(d, 44, 48, 10, 8, moss=False, seed=22)
    draw_rock(d, 30, 52, 12, 8, moss=False, seed=23)

    # Glowing subterranean Former Hell amber-crimson fissure core!
    d.ellipse((19, 34, 43, 48), fill=(116, 28, 22, 255), outline=OUTLINE)
    d.ellipse((23, 36, 39, 46), fill=(236, 98, 34, 255))
    d.ellipse((27, 38, 35, 44), fill=(255, 222, 112, 255))

    # Rising stylized pixel steam plume
    for cx, cy, rx, ry in [(31, 27, 8, 6), (26, 18, 7, 5), (35, 13, 6, 5), (30, 7, 5, 4)]:
        d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=(228, 240, 246, 255), outline=(146, 164, 178, 255))
        d.ellipse((cx - rx + 2, cy - ry + 1, cx + rx - 2, cy + ry - 2), fill=WHITE)

    # Tiny wooden caution stake on right
    d.rectangle((46, 28, 50, 54), fill=MID_WOOD, outline=OUTLINE)
    d.rectangle((41, 22, 56, 33), fill=GOLD_BRIGHT, outline=OUTLINE)
    d.line((48, 24, 48, 29), fill=RED_DARK, width=2)
    d.point((48, 31), fill=RED_DARK)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 7. YUUKA'S SUNFLOWER GARDEN WHITE FENCE & SIGN — 56x54
# ============================================================================
def make_garden_fence() -> Image.Image:
    im, d = new_canvas(60, 58)

    # Grass & sunflower stems behind fence
    d.ellipse((6, 34, 54, 52), fill=MOSS_DARK)
    d.ellipse((10, 36, 50, 50), fill=MOSS_MID)
    for sx in (14, 30, 46):
        d.line((sx, 20, sx, 44), fill=MOSS_DARK, width=3)
        d.line((sx + 1, 20, sx + 1, 44), fill=MOSS_LIGHT, width=1)
    # 3 blooming golden sunflowers peeking over fence!
    draw_sunflower(d, 14, 18, 8)
    draw_sunflower(d, 30, 14, 9)
    draw_sunflower(d, 46, 19, 8)

    # Crisp white wooden picket fence in front
    d.rectangle((6, 32, 54, 36), fill=CREAM, outline=OUTLINE)
    d.rectangle((6, 44, 54, 48), fill=CREAM, outline=OUTLINE)
    for px in range(8, 52, 9):
        d.polygon([(px, 28), (px + 3, 24), (px + 6, 28), (px + 6, 50), (px, 50)], fill=WHITE, outline=OUTLINE)
        d.line((px + 5, 29, px + 5, 49), fill=CREAM_SHADE)

    # Tiny wooden garden placard ("Do Not Pick!")
    d.rectangle((22, 33, 38, 44), fill=LIGHT_WOOD, outline=OUTLINE)
    d.line((25, 36, 35, 36), fill=RED_DARK)
    d.line((25, 39, 34, 39), fill=DARK_WOOD)
    d.line((25, 42, 31, 42), fill=DARK_WOOD)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 8. SUMMER FESTIVAL GOLDFISH SCOOPING YATAI (KINGYO-SUKUI) — 70x78
# ============================================================================
def make_kingyo_stall() -> Image.Image:
    im, d = new_canvas(74, 82)

    # Stall legs & wooden counter base
    draw_wood_box(d, 10, 44, 64, 74, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=5)
    # Wooden wheels at bottom corners
    for wx in (14, 54):
        d.ellipse((wx, 70, wx + 8, 78), fill=STONE_DARK, outline=OUTLINE)
        d.ellipse((wx + 2, 72, wx + 6, 76), fill=STONE_LIGHT)

    # Bright cyan goldfish water tank sitting on top of counter!
    d.rectangle((12, 34, 62, 52), fill=LIGHT_WOOD, outline=OUTLINE)
    d.rectangle((15, 37, 59, 49), fill=(42, 184, 224, 255), outline=(24, 114, 152, 255))
    d.rectangle((17, 39, 57, 47), fill=(96, 222, 248, 255))
    # Tiny darting orange & white pixel goldfish!
    for fx, fy, fc in [(22, 42, (250, 96, 36, 255)), (34, 45, (255, 138, 48, 255)), (45, 41, (244, 66, 36, 255)), (29, 40, WHITE), (51, 45, (250, 96, 36, 255))]:
        d.rectangle((fx, fy, fx + 3, fy + 1), fill=fc)
        d.point((fx - 1, fy), fill=GOLD_BRIGHT)
    # Cute pink/blue paper poi scoops on front rim
    d.ellipse((18, 49, 25, 54), fill=(255, 174, 204, 255), outline=RED_DARK)
    d.ellipse((27, 49, 34, 54), fill=(174, 220, 255, 255), outline=(44, 96, 168, 255))

    # Corner wooden awning poles
    for px in (10, 60):
        d.rectangle((px, 18, px + 4, 46), fill=MID_WOOD, outline=OUTLINE)

    # Classic Summer Festival Blue-and-White striped sloped awning!
    d.polygon([(4, 22), (10, 8), (64, 8), (70, 22)], fill=WHITE, outline=OUTLINE)
    for i, sx in enumerate(range(8, 66, 8)):
        col = (44, 122, 212, 255) if i % 2 == 0 else WHITE
        d.polygon([(sx, 9), (sx + 7, 9), (sx + 5, 22), (sx - 2, 22)], fill=col)
    # Scalloped valance fringe
    for sx in range(5, 67, 8):
        col = (34, 98, 178, 255) if ((sx - 5) // 8) % 2 == 0 else CREAM
        d.ellipse((sx, 19, sx + 8, 26), fill=col, outline=OUTLINE)
    # Wooden ridge pole
    d.rectangle((8, 6, 66, 10), fill=LIGHT_WOOD, outline=OUTLINE)

    # Two glowing red chochin lanterns hanging from corners
    draw_chochin(d, 8, 32, 5, 7, "red")
    draw_chochin(d, 66, 32, 5, 7, "red")

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 9. SUZUNAAN OUTDOOR BOOKSTALL CART — 66x68
# ============================================================================
def make_suzunaan_bookstall() -> Image.Image:
    im, d = new_canvas(70, 72)

    # Cart base & wooden spoke wheels
    draw_wood_box(d, 10, 44, 60, 62, fill=MID_WOOD, top=LIGHT_WOOD, dark=DARK_WOOD, planks=4)
    for wx in (13, 49):
        d.ellipse((wx, 56, wx + 10, 66), fill=DARK_WOOD, outline=OUTLINE)
        d.ellipse((wx + 2, 58, wx + 8, 64), fill=LIGHT_WOOD)
        d.point((wx + 5, wx + 61 - wx), fill=OUTLINE)

    # Bookcase shelving back panel
    draw_wood_box(d, 12, 22, 58, 46, fill=DARK_WOOD, top=MID_WOOD, dark=OUTLINE, planks=1)
    # 2 packed rows of colorful Japanese thread-bound wahon books & scrolls!
    book_cols = [
        RED_BRIGHT, (56, 118, 198, 255), GOLD_MID, (78, 152, 82, 255),
        (164, 86, 188, 255), CREAM, RED_MID, (66, 162, 168, 255),
    ]
    for row_y in (25, 36):
        d.rectangle((14, row_y + 8, 56, row_y + 10), fill=LIGHT_WOOD)
        x = 15
        idx = row_y
        while x < 53:
            bw = 4 if idx % 3 != 0 else 5
            bh = 8 if idx % 2 == 0 else 7
            col = book_cols[idx % len(book_cols)]
            d.rectangle((x, row_y + (8 - bh), x + bw - 1, row_y + 8), fill=col, outline=OUTLINE)
            d.point((x + 1, row_y + (8 - bh) + 2), fill=WHITE)
            x += bw
            idx += 1

    # Rolled white & gold scrolls on counter ledge
    for rx in (18, 28, 44):
        d.rectangle((rx, 46, rx + 8, 50), fill=CREAM, outline=OUTLINE)
        d.line((rx + 4, 46, rx + 4, 50), fill=RED_BRIGHT)

    # Indigo Japanese noren-style cloth canopy roof!
    d.polygon([(6, 20), (12, 8), (58, 8), (64, 20)], fill=(48, 66, 124, 255), outline=OUTLINE)
    d.line((12, 10, 58, 10), fill=(92, 118, 186, 255))
    # Hanging split indigo noren flaps with gold crest dots
    for nx in range(10, 58, 12):
        d.rectangle((nx, 19, nx + 10, 26), fill=(38, 54, 104, 255), outline=OUTLINE)
        d.ellipse((nx + 3, 21, nx + 7, 24), fill=GOLD_BRIGHT)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 10. TERAKOYA CHALKBOARD & CALLIGRAPHY DESK — 58x60
# ============================================================================
def make_terakoya_desk() -> Image.Image:
    im, d = new_canvas(62, 64)

    # Wooden easel legs behind chalkboard
    d.line((18, 10, 10, 54), fill=DARK_WOOD, width=3)
    d.line((44, 10, 52, 54), fill=DARK_WOOD, width=3)
    d.line((31, 6, 31, 50), fill=DARK_WOOD, width=3)

    # Dark forest-green wooden-framed chalkboard
    draw_wood_box(d, 8, 8, 54, 38, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=1)
    d.rectangle((12, 12, 50, 34), fill=(36, 68, 52, 255), outline=OUTLINE)
    # Crisp white chalk notes & Gensokyo diagram!
    d.line((16, 16, 28, 16), fill=WHITE)
    d.line((16, 20, 25, 20), fill=CREAM)
    d.line((16, 24, 30, 24), fill=WHITE)
    # Cute yin-yang / orbit chalk sketch on right of board
    d.ellipse((35, 16, 46, 27), outline=(255, 236, 174, 255))
    d.point((40, 21), fill=(255, 164, 174, 255))
    # Chalk ledge + white chalk & eraser
    d.rectangle((10, 35, 52, 39), fill=LIGHT_WOOD, outline=OUTLINE)
    d.rectangle((16, 33, 22, 35), fill=WHITE)
    d.rectangle((38, 32, 46, 35), fill=RED_MID, outline=OUTLINE)

    # Low Terakoya wooden calligraphy desk in front
    draw_wood_box(d, 12, 42, 50, 54, fill=LIGHT_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=3)
    d.rectangle((14, 54, 18, 60), fill=DARK_WOOD, outline=OUTLINE)
    d.rectangle((44, 54, 48, 60), fill=DARK_WOOD, outline=OUTLINE)
    # White washi paper sheet + black inkstone + brush
    d.rectangle((18, 44, 34, 52), fill=WHITE, outline=CREAM_SHADE)
    d.line((22, 46, 22, 50), fill=OUTLINE)
    d.line((26, 46, 28, 50), fill=OUTLINE)
    d.rectangle((38, 45, 45, 50), fill=(46, 46, 54, 255), outline=OUTLINE)
    d.line((34, 51, 46, 44), fill=MID_WOOD, width=2)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 11. MISTY LAKE ANGLING DECK & BAMBOO ROD STAND — 70x66
# ============================================================================
def make_fishing_deck() -> Image.Image:
    im, d = new_canvas(74, 70)

    # Submerged timber pier stilts
    for sx in (10, 58):
        d.rectangle((sx, 48, sx + 6, 64), fill=DARK_WOOD, outline=OUTLINE)
        d.ellipse((sx - 3, 59, sx + 9, 66), fill=(190, 238, 252, 255), outline=(92, 158, 198, 255))

    # Main weathered cedar fishing deck planks
    draw_wood_box(d, 6, 30, 68, 54, fill=MID_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=7)
    # Front timber rim
    d.rectangle((6, 51, 68, 56), fill=DARK_WOOD, outline=OUTLINE)

    # Corner railing bollards + rope rail along left side
    draw_wood_box(d, 8, 16, 15, 42, fill=LIGHT_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=1)
    draw_wood_box(d, 59, 20, 65, 42, fill=LIGHT_WOOD, top=HI_WOOD, dark=DARK_WOOD, planks=1)

    # Warm hanging lantern on left bollard
    draw_chochin(d, 11, 14, 5, 6, "gold")

    # Long angled bamboo fishing pole leaning out over the lake!
    d.line((20, 44, 56, 6), fill=(96, 138, 54, 255), width=3)
    d.line((20, 44, 56, 6), fill=(154, 198, 86, 255), width=1)
    # Fishing line dangling with red-and-white bobber!
    d.line((56, 6, 60, 28), fill=(224, 240, 250, 255), width=1)
    d.ellipse((57, 27, 63, 33), fill=RED_BRIGHT, outline=OUTLINE)
    d.rectangle((58, 30, 62, 32), fill=WHITE)

    # Woven wicker fishing creel basket on deck
    d.rounded_rectangle((22, 34, 38, 48), radius=4, fill=(198, 154, 82, 255), outline=OUTLINE)
    for wy in (38, 42, 45):
        d.line((24, wy, 36, wy), fill=DARK_WOOD)
    d.rectangle((24, 33, 36, 36), fill=HI_WOOD, outline=DARK_WOOD)

    # Blue wooden fish bucket beside basket
    d.ellipse((42, 36, 54, 48), fill=(72, 134, 196, 255), outline=OUTLINE)
    d.ellipse((43, 35, 53, 41), fill=(132, 212, 242, 255), outline=DARK_WOOD)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 12. AKI SISTERS' ROASTED SWEET-POTATO BONFIRE — 64x58
# ============================================================================
def make_autumn_bonfire() -> Image.Image:
    im, d = new_canvas(68, 62)

    # Rustic cedar log stool on the right side
    d.rounded_rectangle((46, 38, 64, 52), radius=4, fill=MID_WOOD, outline=OUTLINE)
    d.ellipse((46, 38, 53, 52), fill=HI_WOOD, outline=DARK_WOOD)
    d.line((53, 42, 62, 42), fill=DARK_WOOD)
    d.line((53, 47, 62, 47), fill=DARK_WOOD)

    # Ring of mossy river stones enclosing firepit
    for rx, ry, sd in [(12, 44, 31), (22, 49, 32), (34, 49, 33), (44, 44, 34), (16, 35, 35), (40, 35, 36)]:
        draw_rock(d, rx, ry, 7, 5, moss=(sd % 2 == 0), seed=sd)

    # Glowing crimson-orange autumn maple leaf pile
    d.ellipse((14, 32, 44, 48), fill=(142, 38, 24, 255), outline=OUTLINE)
    for lx, ly, col in [
        (18, 39, RED_MID), (24, 36, (226, 98, 32, 255)), (34, 37, RED_BRIGHT),
        (38, 41, (238, 128, 36, 255)), (28, 43, RED_MID), (22, 42, GOLD_MID),
    ]:
        d.ellipse((lx - 4, ly - 3, lx + 4, ly + 3), fill=col)

    # Crackling bright golden-orange bonfire flames!
    d.polygon([(20, 38), (28, 12), (38, 38)], fill=(238, 92, 28, 255), outline=RED_DARK)
    d.polygon([(23, 38), (29, 17), (35, 38)], fill=(252, 168, 44, 255))
    d.polygon([(26, 38), (29, 24), (32, 38)], fill=(255, 244, 168, 255))
    # Floating tiny sparks
    for sx, sy in [(22, 14), (35, 16), (29, 7)]:
        d.rectangle((sx, sy, sx + 1, sy + 1), fill=GOLD_HI)

    # Two silver foil-wrapped yaki-imo sweet potatoes roasting at front edge!
    d.ellipse((18, 44, 28, 50), fill=(214, 222, 232, 255), outline=STONE_DARK)
    d.line((20, 46, 26, 46), fill=WHITE)
    d.ellipse((30, 45, 40, 51), fill=(204, 212, 224, 255), outline=STONE_DARK)
    d.line((32, 47, 38, 47), fill=WHITE)

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 13. FOREST OF MAGIC BUBBLING WITCH CAULDRON — 60x64
# ============================================================================
def make_witch_cauldron() -> Image.Image:
    im, d = new_canvas(64, 68)

    # Rustic timber tripod legs
    d.line((32, 6, 10, 58), fill=DARK_WOOD, width=4)
    d.line((32, 6, 54, 58), fill=DARK_WOOD, width=4)
    d.line((32, 6, 32, 54), fill=MID_WOOD, width=3)
    d.line((32, 6, 10, 58), fill=MID_WOOD, width=2)
    d.line((32, 6, 54, 58), fill=MID_WOOD, width=2)
    # Chain hook from tripod apex
    d.line((32, 10, 32, 26), fill=STONE_LIGHT, width=2)

    # Violet-blue arcane embers under cauldron
    d.ellipse((20, 48, 44, 58), fill=(88, 38, 152, 255), outline=OUTLINE)
    d.ellipse((24, 49, 40, 56), fill=(154, 92, 246, 255))
    d.ellipse((28, 51, 36, 55), fill=(138, 224, 255, 255))

    # Heavy cast-iron witch cauldron pot
    d.ellipse((15, 26, 49, 52), fill=(46, 48, 60, 255), outline=OUTLINE)
    d.ellipse((18, 29, 44, 48), fill=(68, 72, 88, 255))
    d.arc((19, 30, 36, 44), 130, 230, fill=(124, 132, 154, 255), width=2)
    # Rim & handles
    d.ellipse((16, 23, 48, 33), fill=(58, 62, 76, 255), outline=OUTLINE)

    # Glowing emerald-cyan bubbling potion surface!
    d.ellipse((19, 25, 45, 32), fill=(36, 198, 134, 255))
    d.ellipse((22, 26, 42, 31), fill=(104, 248, 178, 255))
    # Floating potion bubbles
    for bx, by, br in [(26, 24, 3), (35, 22, 4), (30, 17, 3), (38, 15, 2)]:
        d.ellipse((bx - br, by - br, bx + br, by + br), fill=(126, 252, 194, 255), outline=(28, 146, 98, 255))
        d.point((bx - 1, by - 1), fill=WHITE)

    # Stacked spellbooks on left & crystal potion vial on right
    d.rectangle((6, 52, 19, 59), fill=(138, 42, 68, 255), outline=OUTLINE)
    d.rectangle((8, 47, 20, 53), fill=(54, 86, 168, 255), outline=OUTLINE)
    d.line((9, 49, 19, 49), fill=GOLD_BRIGHT)
    # Tiny glowing magenta flask
    d.ellipse((46, 51, 56, 60), fill=(224, 78, 176, 255), outline=OUTLINE)
    d.rectangle((49, 47, 53, 52), fill=(198, 236, 255, 255), outline=OUTLINE)
    d.point((49, 54), fill=(255, 194, 238, 255))

    return crop_tight(apply_outline(im), pad=1)


# ============================================================================
# 14. DRIFTED OUTSIDE-WORLD DRINK VENDING MACHINE — 48x76
# ============================================================================
def make_outside_vending() -> Image.Image:
    im, d = new_canvas(52, 80)

    # Retro Japanese cream & vermilion metal vending machine chassis
    d.rounded_rectangle((6, 6, 46, 72), radius=3, fill=RED_MID, outline=OUTLINE)
    # Cream upper body & red base skirt
    d.rectangle((8, 8, 44, 52), fill=WHITE, outline=OUTLINE)
    d.rectangle((8, 52, 44, 70), fill=RED_BRIGHT, outline=OUTLINE)
    d.line((43, 9, 43, 69), fill=RED_DARK)
    # Metal feet
    d.rectangle((10, 71, 16, 75), fill=STONE_DARK, outline=OUTLINE)
    d.rectangle((36, 71, 42, 75), fill=STONE_DARK, outline=OUTLINE)

    # Brightly illuminated glass beverage display showcase!
    d.rectangle((11, 12, 41, 42), fill=(214, 242, 255, 255), outline=OUTLINE)
    d.rectangle((12, 13, 40, 41), fill=(236, 250, 255, 255))
    # 3 display shelves packed with colorful pixel Touhou drinks!
    drink_rows = [
        [(64, 198, 248, 255), (64, 198, 248, 255), (96, 198, 86, 255), (96, 198, 86, 255), (244, 78, 66, 255)],
        [(248, 192, 54, 255), (178, 98, 234, 255), (244, 122, 164, 255), (64, 198, 248, 255), (96, 198, 86, 255)],
        [(136, 76, 46, 255), (136, 76, 46, 255), (244, 78, 66, 255), (248, 192, 54, 255), (68, 154, 232, 255)],
    ]
    for r_idx, row in enumerate(drink_rows):
        sy = 15 + r_idx * 9
        d.line((12, sy + 6, 40, sy + 6), fill=(158, 178, 196, 255))
        for c_idx, col in enumerate(row):
            cx = 14 + c_idx * 5
            d.rectangle((cx, sy, cx + 3, sy + 5), fill=col, outline=OUTLINE)
            d.point((cx + 1, sy + 1), fill=WHITE)
        # Tiny blue/red selection buttons under each shelf
        for c_idx in range(5):
            bx = 14 + c_idx * 5
            bcol = (58, 162, 252, 255) if r_idx < 2 else (246, 86, 68, 255)
            d.rectangle((bx, sy + 7, bx + 3, sy + 8), fill=bcol)

    # Coin slot + glowing price display panel
    d.rectangle((31, 45, 41, 51), fill=STONE_DARK, outline=OUTLINE)
    d.rectangle((33, 46, 39, 49), fill=(96, 248, 144, 255))
    d.rectangle((12, 46, 26, 50), fill=RED_MID, outline=OUTLINE)

    # Lower recessed dark drink pickup flap
    d.rectangle((11, 56, 37, 67), fill=(44, 38, 46, 255), outline=OUTLINE)
    d.rectangle((13, 58, 35, 62), fill=(72, 66, 78, 255))

    # Cute green Forest of Magic moss tuft growing on top-left corner!
    d.ellipse((4, 3, 18, 12), fill=MOSS_DARK, outline=OUTLINE)
    d.ellipse((6, 4, 16, 10), fill=MOSS_MID)
    d.ellipse((8, 5, 13, 8), fill=MOSS_LIGHT)

    # Crisp white-and-red Hakurei paper ofuda talisman taped neatly on upper-right!
    d.rectangle((39, 10, 45, 22), fill=WHITE, outline=OUTLINE)
    d.line((42, 12, 42, 20), fill=RED_BRIGHT)
    d.line((40, 15, 44, 15), fill=RED_BRIGHT)

    return crop_tight(apply_outline(im), pad=1)


def main() -> None:
    TOUHOU_DIR.mkdir(parents=True, exist_ok=True)
    PROPS_DIR.mkdir(parents=True, exist_ok=True)
    QA_DIR.mkdir(parents=True, exist_ok=True)

    buildings = [
        ("hakurei_onsen.png", make_hakurei_onsen()),
        ("sunflower_arbor.png", make_sunflower_arbor()),
        ("festival_yagura.png", make_festival_yagura()),
        ("floating_torii.png", make_floating_torii()),
        ("palanquin_anchor.png", make_palanquin_anchor()),
    ]
    props = [
        ("geyser_vent.png", make_geyser_vent()),
        ("garden_fence.png", make_garden_fence()),
        ("kingyo_stall.png", make_kingyo_stall()),
        ("suzunaan_bookstall.png", make_suzunaan_bookstall()),
        ("terakoya_desk.png", make_terakoya_desk()),
        ("fishing_deck.png", make_fishing_deck()),
        ("autumn_bonfire.png", make_autumn_bonfire()),
        ("witch_cauldron.png", make_witch_cauldron()),
        ("outside_vending.png", make_outside_vending()),
    ]

    all_saved: list[tuple[str, Image.Image]] = []
    for name, im in buildings:
        p = TOUHOU_DIR / name
        im.save(p, optimize=True)
        print(f"Saved {p.relative_to(ROOT)} ({im.size[0]}x{im.size[1]})")
        all_saved.append((name, im))

    for name, im in props:
        p = PROPS_DIR / name
        im.save(p, optimize=True)
        print(f"Saved {p.relative_to(ROOT)} ({im.size[0]}x{im.size[1]})")
        all_saved.append((name, im))

    # Render a 2x-zoomed QA contact sheet on soft meadow green so we can inspect every pixel!
    sheet_w, sheet_h = 840, 420
    sheet = Image.new("RGBA", (sheet_w, sheet_h), (124, 178, 104, 255))
    x, y, row_h = 16, 16, 0
    for name, im in all_saved:
        if x + im.width + 16 > sheet_w:
            x = 16
            y += row_h + 18
            row_h = 0
        sheet.alpha_composite(im, (x, y))
        x += im.width + 18
        row_h = max(row_h, im.height)
    sheet_2x = sheet.resize((sheet_w * 2, sheet_h * 2), Image.Resampling.NEAREST)
    qa_path = QA_DIR / "batch1_sprites_qa.png"
    sheet_2x.save(qa_path, optimize=True)
    print(f"Saved QA contact sheet: {qa_path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
