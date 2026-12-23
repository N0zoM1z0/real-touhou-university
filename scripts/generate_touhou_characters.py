#!/usr/bin/env python3
"""
High-density 64x64 HD 16-bit anime chibi pixel-art sprite sheet generator for
Real Touhou University (28 Touhou characters, 192x256 3x4 sheets, 64x64/frame).

Rendered at exact 2x sub-tile density (64x64 source -> 32x32 world px, which at
cam.zoom=2 maps 1:1 to native screen pixels with zero shimmer and 4x detail):
  - Expressive anime chibi anatomy: rounded skull, tapered V-chin, slender neck,
    delicate ears, narrow shoulders, flared pleated skirts & flowing silhouettes
  - True anime pixel eyes (4x5): curved upper lashes, 3-tone vertical iris gradient,
    luminous lower gem glow, crisp white catchlights & soft cheek blush
  - Hue-shifted 5-tone cel shading (warm highlights, cool plum/indigo shadows)
  - Automatic 1px hue-tinted exterior sel-out + delicate colored internal seam lines
  - Distinct outfits, hair silhouettes, headwear, wings, tails & props for all 28 characters
  - Dynamic 3-frame walk animation (leg strides, arm swing, hair/skirt/wing secondary motion)

Row order (matches src/shared/protocol.ts Dir enum):
  Row 0: Down  | Row 1: Left | Row 2: Right | Row 3: Up
Column order:
  Col 0: Left stride | Col 1: Standing idle | Col 2: Right stride
"""

from dataclasses import dataclass
import math
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "content" / "sprites" / "characters"
QA_OUT = ROOT / "assets_raw" / "characters_qa.png"
QA_4DIR_OUT = ROOT / "assets_raw" / "characters_4dir_qa.png"
QA_WALK_OUT = ROOT / "assets_raw" / "characters_walk_qa.png"

FRAME_W = 64
FRAME_H = 64

# Base palette constants (warm anime skin & luminous highlights)
SKIN_HI = (255, 242, 228, 255)
SKIN = (254, 226, 202, 255)
SKIN_MID = (242, 200, 174, 255)
SKIN_SHADE = (218, 166, 142, 255)
SKIN_LINE = (156, 102, 86, 255)
BLUSH = (248, 154, 164, 255)
BLUSH_SOFT = (252, 186, 186, 255)
MOUTH = (196, 114, 110, 255)

WHITE_HI = (255, 254, 252, 255)
WHITE = (248, 246, 250, 255)
WHITE_SHADE = (214, 212, 228, 255)
WHITE_DEEP = (168, 166, 192, 255)

GOLD_HI = (255, 248, 186, 255)
GOLD = (246, 206, 86, 255)
GOLD_SHADE = (198, 146, 44, 255)
GOLD_DEEP = (138, 92, 28, 255)

SCLERA = (252, 250, 254, 255)
LASH_DARK = (46, 24, 34, 255)

RGBA = tuple[int, int, int, int]


def rgb(hex_str: str) -> RGBA:
    h = hex_str.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 255)


def mix(c1: RGBA, c2: RGBA, t: float) -> RGBA:
    t = max(0.0, min(1.0, t))
    return (
        int(c1[0] + (c2[0] - c1[0]) * t),
        int(c1[1] + (c2[1] - c1[1]) * t),
        int(c1[2] + (c2[2] - c1[2]) * t),
        int(c1[3] + (c2[3] - c1[3]) * t),
    )


def ramp(base: RGBA) -> tuple[RGBA, RGBA, RGBA, RGBA, RGBA]:
    """Return hue-shifted 5-tone anime cel ramp: (hi, base, mid, deep, line)."""
    hi = mix(base, (255, 252, 232, 255), 0.36)
    mid = mix(base, (58, 26, 62, 255), 0.24)
    deep = mix(base, (34, 16, 44, 255), 0.48)
    line = mix(base, (26, 12, 32, 255), 0.72)
    return hi, base, mid, deep, line


@dataclass
class TouhouChar:
    id: str
    name: str
    hair: str
    eye: str
    top: str
    skirt: str
    accent: str
    hair_style: str = "long"       # long | bob | twin | braid | short | hime | wave | buns | side_pony
    bangs: str = "parted"          # parted | hime | swept | wispy | twin_lock
    hat: str = "none"              # none | reimu_bow | witch_hat | mob_cap | keine_hat | eirin_cap | kappa_cap | tokin | maid | ribbon | frog_hat | beret | koishi_hat | hairband | fan_cap | flower_pin | sanae_pins
    hat_color: str = "#ffffff"
    hat_trim: str = "#d63838"
    wings: str = "none"            # none | bat | flandre | ice | crow | sparrow
    ears: str = "none"             # none | rabbit | fox | cat
    tail: str = "none"             # none | fox_tails | twin_cat
    outfit: str = "dress"          # miko | witch | victorian | blazer | kimono | suspenders | qipao | pinafore | overalls | scholar_robe
    accessory: str = "none"        # none | apron | tabard | tie | glasses | myon | backpack | gohei | third_eye | doll | ofuda_bow | bow_collar | ascot
    expr: str = "cheerful"         # cheerful | confident | smug_fang | playful_fang | serene | sleepy | cool | gentle | shy | cat_smile | dreamy
    shoes: str = "#4c2c2c"
    socks: str = "#faf8fc"


ROSTER: list[TouhouChar] = [
    # --- 8 Core Faculty ---
    TouhouChar("reimu", "Reimu Hakurei", "#2c1d28", "#a82430", "#d83038", "#c82630", "#f6ce4c",
               hair_style="long", bangs="parted", hat="reimu_bow", hat_color="#e02c34", hat_trim="#faf6f0",
               outfit="miko", accessory="gohei", expr="cheerful", shoes="#542828"),
    TouhouChar("marisa", "Marisa Kirisame", "#f2d660", "#b87e1c", "#2e2a3c", "#242032", "#faf6ee",
               hair_style="braid", bangs="swept", hat="witch_hat", hat_color="#2a263a", hat_trim="#faf6ee",
               outfit="witch", accessory="apron", expr="confident", shoes="#342428"),
    TouhouChar("yukari", "Yukari Yakumo", "#f8e488", "#8442ba", "#f4eefc", "#6c3ea4", "#e0344c",
               hair_style="wave", bangs="parted", hat="mob_cap", hat_color="#fcf8ff", hat_trim="#dc3448",
               outfit="victorian", accessory="tabard", expr="serene", shoes="#462844"),
    TouhouChar("keine", "Keine Kamishirasawa", "#9ec0de", "#2e5c94", "#325c98", "#244478", "#e03c44",
               hair_style="long", bangs="wispy", hat="keine_hat", hat_color="#3462a0", hat_trim="#e03c44",
               outfit="blazer", accessory="ascot", expr="gentle", shoes="#3c2a2c"),
    TouhouChar("patchouli", "Patchouli Knowledge", "#9e6ec8", "#743ca2", "#f2bad6", "#dc90b8", "#f6d872",
               hair_style="wave", bangs="parted", hat="mob_cap", hat_color="#fad2e6", hat_trim="#8c50ba",
               outfit="victorian", accessory="bow_collar", expr="sleepy", shoes="#5c364c"),
    TouhouChar("eirin", "Eirin Yagokoro", "#d0deec", "#3a5c94", "#cc3648", "#284888", "#f6da7a",
               hair_style="braid", bangs="swept", hat="eirin_cap", hat_color="#fafaff", hat_trim="#cc3648",
               outfit="kimono", accessory="bow_collar", expr="sleepy", shoes="#3a2838"),
    TouhouChar("nitori", "Nitori Kawashiro", "#468cce", "#26609c", "#3a7ec0", "#265a94", "#48b068",
               hair_style="twin", bangs="wispy", hat="kappa_cap", hat_color="#449e5a", hat_trim="#f4e66a",
               outfit="overalls", accessory="backpack", expr="cheerful", shoes="#384e36"),
    TouhouChar("aya", "Aya Shameimaru", "#2a2436", "#a42630", "#faf8f4", "#282636", "#e43034",
               hair_style="short", bangs="swept", hat="tokin", hat_color="#e42c30", hat_trim="#2a2634",
               wings="crow", outfit="blazer", accessory="tie", expr="confident", shoes="#522626"),

    # --- 20 Campus Staff, Scholars & Students ---
    TouhouChar("sakuya", "Sakuya Izayoi", "#c8d4e6", "#426696", "#3866ae", "#264c90", "#44ac6a",
               hair_style="bob", bangs="twin_lock", hat="maid", hat_color="#fcfcff", hat_trim="#40a066",
               outfit="witch", accessory="apron", expr="cool", shoes="#342a34"),
    TouhouChar("remilia", "Remilia Scarlet", "#a2caf0", "#dc2238", "#fae0ea", "#eaa8be", "#d8263e",
               hair_style="bob", bangs="parted", hat="mob_cap", hat_color="#fce8f0", hat_trim="#d8263e",
               wings="bat", outfit="victorian", accessory="bow_collar", expr="smug_fang", shoes="#5a222c"),
    TouhouChar("flandre", "Flandre Scarlet", "#f8dc6c", "#dc2638", "#de3240", "#bc202e", "#f8dc5c",
               hair_style="side_pony", bangs="wispy", hat="mob_cap", hat_color="#fcf6f2", hat_trim="#de3240",
               wings="flandre", outfit="victorian", accessory="ascot", expr="playful_fang", shoes="#522226"),
    TouhouChar("cirno", "Cirno", "#5cbaf6", "#2074d0", "#3c88de", "#2668be", "#e63648",
               hair_style="short", bangs="wispy", hat="ribbon", hat_color="#4cb4fa", hat_trim="#f8fcff",
               wings="ice", outfit="pinafore", accessory="bow_collar", expr="confident", shoes="#2e4466"),
    TouhouChar("alice", "Alice Margatroid", "#f8de6e", "#3876c2", "#3a6ebc", "#2a569e", "#e23644",
               hair_style="bob", bangs="parted", hat="hairband", hat_color="#e23644", hat_trim="#faf6f0",
               outfit="victorian", accessory="doll", expr="gentle", shoes="#462e36"),
    TouhouChar("youmu", "Youmu Konpaku", "#e0eaf2", "#3c7c64", "#287c66", "#1e5c4c", "#2a2834",
               hair_style="bob", bangs="swept", hat="ribbon", hat_color="#2a2836", hat_trim="#f6fafe",
               outfit="blazer", accessory="myon", expr="cool", shoes="#2e2a30"),
    TouhouChar("yuyuko", "Yuyuko Saigyouji", "#f8a6c4", "#c65a84", "#8cbce8", "#6694c6", "#fae0ea",
               hair_style="bob", bangs="parted", hat="fan_cap", hat_color="#98c8ee", hat_trim="#fcecf4",
               outfit="kimono", accessory="bow_collar", expr="serene", shoes="#544462"),
    TouhouChar("reisen", "Reisen U. Inaba", "#bc92d8", "#dc2838", "#2c2e44", "#a2344e", "#e43638",
               hair_style="wave", bangs="parted", hat="none", ears="rabbit",
               outfit="blazer", accessory="tie", expr="shy", shoes="#46242c"),
    TouhouChar("kaguya", "Kaguya Houraisan", "#241e30", "#52386c", "#f8aec4", "#c22638", "#f6d87a",
               hair_style="hime", bangs="hime", hat="none",
               outfit="kimono", accessory="bow_collar", expr="serene", shoes="#52222a"),
    TouhouChar("mokou", "Fujiwara no Mokou", "#eaedf6", "#d82e34", "#faf8f4", "#d02a34", "#e42e30",
               hair_style="long", bangs="swept", hat="ribbon", hat_color="#e42e30", hat_trim="#faf6f0",
               outfit="suspenders", accessory="ofuda_bow", expr="cool", shoes="#4c2424"),
    TouhouChar("sanae", "Sanae Kochiya", "#68cc8c", "#2e8a54", "#fafcfe", "#286cce", "#50b868",
               hair_style="long", bangs="parted", hat="sanae_pins", hat_color="#48ae62", hat_trim="#fafcfe",
               outfit="miko", accessory="bow_collar", expr="cheerful", shoes="#2e4468"),
    TouhouChar("suwako", "Suwako Moriya", "#f4da6a", "#3e8e56", "#7e54b2", "#603a94", "#faf8f4",
               hair_style="bob", bangs="wispy", hat="frog_hat", hat_color="#e0c492", hat_trim="#4aa250",
               outfit="pinafore", accessory="bow_collar", expr="cat_smile", shoes="#4c3858"),
    TouhouChar("akyuu", "Hieda no Akyuu", "#7c62aa", "#563e7c", "#de544a", "#8e303e", "#f6dc86",
               hair_style="bob", bangs="hime", hat="flower_pin", hat_color="#f898ae", hat_trim="#fce89e",
               outfit="kimono", accessory="bow_collar", expr="gentle", shoes="#582e34"),
    TouhouChar("kosuzu", "Kosuzu Motoori", "#c44432", "#8e3022", "#ee8a42", "#b0482a", "#f8d868",
               hair_style="buns", bangs="parted", hat="none",
               outfit="kimono", accessory="apron", expr="cheerful", shoes="#5a3224"),
    TouhouChar("rinnosuke", "Rinnosuke Morichika", "#bacae0", "#42648e", "#3a548e", "#283c68", "#e0bc6e",
               hair_style="short", bangs="swept", hat="none",
               outfit="scholar_robe", accessory="glasses", expr="cool", shoes="#34303e"),
    TouhouChar("mystia", "Mystia Lorelei", "#f298ae", "#bc4064", "#d4425a", "#a42a40", "#fce8dc",
               hair_style="bob", bangs="wispy", hat="mob_cap", hat_color="#fcccd8", hat_trim="#d4425a",
               wings="sparrow", outfit="pinafore", accessory="apron", expr="cheerful", shoes="#5c3038"),
    TouhouChar("meiling", "Hong Meiling", "#d43638", "#2a8054", "#268a56", "#1c6e44", "#f8d256",
               hair_style="braid", bangs="parted", hat="beret", hat_color="#268a56", hat_trim="#f8d256",
               outfit="qipao", accessory="none", expr="cheerful", shoes="#2e3830"),
    TouhouChar("ran", "Ran Yakumo", "#f4ce58", "#b88220", "#f4f2fc", "#3860b0", "#e43846",
               hair_style="bob", bangs="parted", hat="mob_cap", hat_color="#fcfaff", hat_trim="#e43846",
               ears="fox", tail="fox_tails", outfit="victorian", accessory="tabard", expr="serene", shoes="#363c5a"),
    TouhouChar("chen", "Chen", "#92523a", "#683628", "#e03638", "#b82228", "#368e56",
               hair_style="short", bangs="wispy", hat="mob_cap", hat_color="#368e56", hat_trim="#e03638",
               ears="cat", tail="twin_cat", outfit="pinafore", accessory="bow_collar", expr="cat_smile", shoes="#522626"),
    TouhouChar("koishi", "Koishi Komeiji", "#88be9c", "#42886a", "#f2de5c", "#2e7c58", "#3668be",
               hair_style="bob", bangs="wispy", hat="koishi_hat", hat_color="#2a2c3a", hat_trim="#f8dc4c",
               outfit="pinafore", accessory="third_eye", expr="dreamy", shoes="#2c3e36"),
]


class Canvas:
    def __init__(self, w: int = FRAME_W, h: int = FRAME_H) -> None:
        self.w = w
        self.h = h
        self.img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        self.px = self.img.load()

    def p(self, x: int, y: int, c: RGBA) -> None:
        if 0 <= x < self.w and 0 <= y < self.h and c[3] > 0:
            self.px[x, y] = c

    def get(self, x: int, y: int) -> RGBA:
        if 0 <= x < self.w and 0 <= y < self.h:
            return self.px[x, y]
        return (0, 0, 0, 0)

    def hline(self, x1: int, x2: int, y: int, c: RGBA) -> None:
        if x1 > x2:
            x1, x2 = x2, x1
        for x in range(x1, x2 + 1):
            self.p(x, y, c)

    def vline(self, x: int, y1: int, y2: int, c: RGBA) -> None:
        if y1 > y2:
            y1, y2 = y2, y1
        for y in range(y1, y2 + 1):
            self.p(x, y, c)

    def rect(self, x: int, y: int, w: int, h: int, c: RGBA) -> None:
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                self.p(xx, yy, c)

    def ellipse(self, cx: float, cy: float, rx: float, ry: float, c: RGBA) -> None:
        x0 = int(math.floor(cx - rx - 1))
        x1 = int(math.ceil(cx + rx + 1))
        y0 = int(math.floor(cy - ry - 1))
        y1 = int(math.ceil(cy + ry + 1))
        for y in range(y0, y1 + 1):
            dy = (y - cy) / max(0.5, ry)
            for x in range(x0, x1 + 1):
                dx = (x - cx) / max(0.5, rx)
                if dx * dx + dy * dy <= 1.0:
                    self.p(x, y, c)

    def line(self, x0: int, y0: int, x1: int, y1: int, c: RGBA) -> None:
        dx = abs(x1 - x0)
        dy = -abs(y1 - y0)
        sx = 1 if x0 < x1 else -1
        sy = 1 if y0 < y1 else -1
        err = dx + dy
        while True:
            self.p(x0, y0, c)
            if x0 == x1 and y0 == y1:
                break
            e2 = 2 * err
            if e2 >= dy:
                err += dy
                x0 += sx
            if e2 <= dx:
                err += dx
                y0 += sy

    def apply_sel_out(self) -> None:
        """Apply crisp 1px hue-tinted exterior anime outline around the finished silhouette."""
        src = self.img.copy()
        spx = src.load()
        for y in range(self.h):
            for x in range(self.w):
                if spx[x, y][3] > 0:
                    continue
                # Check 4-cardinal neighbors first
                best: RGBA | None = None
                for nx, ny in ((x, y - 1), (x, y + 1), (x - 1, y), (x + 1, y)):
                    if 0 <= nx < self.w and 0 <= ny < self.h:
                        nc = spx[nx, ny]
                        if nc[3] > 0:
                            best = nc
                            break
                if best is not None:
                    # Hue-shifted deep warm-plum outline (softer on bright skin/white, rich on darks)
                    lum = (best[0] * 299 + best[1] * 587 + best[2] * 114) / 1000
                    t = 0.72 if lum > 170 else 0.62
                    self.px[x, y] = mix(best, (28, 14, 30, 255), t)


# ============================================================================
# SHARED SPECIALIZED PARTS: WINGS, TAILS, EARS, HATS, PROPS
# ============================================================================

def draw_wings(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int, behind: bool = True) -> None:
    if ch.wings == "none":
        return
    flap = -1 if step == -1 else (1 if step == 1 else 0)
    cy = 42 + bob

    if ch.wings == "bat":
        # Remilia's aristocratic scalloped crimson-black bat wings
        w_hi, w_base, w_mid, w_deep, w_line = ramp(rgb("#5a2038"))
        bone = rgb("#2c1220")
        if facing in ("down", "up"):
            for side in (-1, 1):
                sx = 32 + side * 7
                # Wing upper spar
                for i in range(15):
                    wx = sx + side * i
                    wy = cy - 4 - int(math.sin(i / 14 * 2.2) * 5) + flap
                    cv.p(wx, wy, bone)
                    cv.p(wx, wy + 1, w_line)
                    # Scalloped membrane hanging down
                    mem_h = 11 - abs(i - 7) // 2 - (3 if (i in (4, 9, 13)) else 0)
                    for dy in range(2, max(2, mem_h)):
                        col = w_hi if dy < 4 else (w_base if dy < 7 else w_mid)
                        if i in (5, 10):
                            col = w_deep
                        cv.p(wx, wy + dy, col)
                    cv.p(wx, wy + max(2, mem_h), w_line)
        else:
            # Side profile (left-facing; right mirrors whole canvas later)
            sx = 36
            for i in range(15):
                wx = sx + i
                wy = cy - 5 - int(math.sin(i / 14 * 2.2) * 5) + flap
                cv.p(wx, wy, bone)
                mem_h = 11 - abs(i - 6) // 2 - (3 if i in (4, 9, 13) else 0)
                for dy in range(1, max(2, mem_h)):
                    cv.p(wx, wy + dy, w_base if dy < 6 else w_deep)
                cv.p(wx, wy + max(2, mem_h), w_line)

    elif ch.wings == "flandre":
        # Flandre's iconic 7-colored hanging crystal prism wings
        gems = [
            rgb("#66d4ff"), rgb("#4888ff"), rgb("#a05cff"),
            rgb("#ff4c68"), rgb("#ff9c38"), rgb("#ffe048"), rgb("#5ce068"),
        ]
        iron = rgb("#322a38")
        if facing in ("down", "up"):
            for side in (-1, 1):
                sx = 32 + side * 6
                for i in range(20):
                    wx = sx + side * i
                    wy = cy - 4 - (i // 5) + (flap if i > 8 else 0)
                    cv.p(wx, wy, iron)
                    cv.p(wx, wy + 1, rgb("#52465c"))
                for idx, gx_off in enumerate((3, 6, 9, 12, 15, 18)):
                    gx = sx + side * gx_off
                    gy = cy - 2 - (gx_off // 5) + (flap if gx_off > 8 else 0)
                    gc = gems[(idx + (0 if side == -1 else 1)) % len(gems)]
                    ghi = mix(gc, WHITE_HI, 0.55)
                    gsh = mix(gc, (40, 18, 48, 255), 0.35)
                    # Faceted crystal lozenge hanging from iron rod
                    cv.p(gx, gy, iron)
                    cv.p(gx, gy + 1, ghi)
                    cv.hline(gx - 1, gx + 1, gy + 2, gc)
                    cv.p(gx - 1, gy + 2, ghi)
                    cv.hline(gx - 1, gx + 1, gy + 3, gc)
                    cv.p(gx + 1, gy + 3, gsh)
                    cv.hline(gx - 1, gx + 1, gy + 4, gsh)
                    cv.p(gx, gy + 5, gsh)
        else:
            sx = 36
            for i in range(18):
                cv.p(sx + i, cy - 4 - i // 5 + (flap if i > 6 else 0), iron)
            for idx, gx_off in enumerate((3, 7, 11, 15)):
                gx = sx + gx_off
                gy = cy - 2 - gx_off // 5 + (flap if gx_off > 6 else 0)
                gc = gems[idx % len(gems)]
                cv.p(gx, gy + 1, mix(gc, WHITE_HI, 0.5))
                cv.rect(gx - 1, gy + 2, 3, 3, gc)
                cv.p(gx, gy + 5, mix(gc, (40, 18, 48, 255), 0.35))

    elif ch.wings == "ice":
        # Cirno's 6 sparkling faceted crystal icicle wings
        ice_hi = rgb("#f2fcff")
        ice_mid = rgb("#88e0ff")
        ice_deep = rgb("#469ae0")
        if facing in ("down", "up"):
            for side in (-1, 1):
                for angle, length, oy in ((-0.55, 16, -6), (0.0, 18, 0), (0.55, 15, 6)):
                    bx, by = 32 + side * 7, cy + oy + flap
                    for t in range(length):
                        wx = int(round(bx + side * t * math.cos(angle)))
                        wy = int(round(by + t * math.sin(angle)))
                        thick = 2 if 3 <= t <= length - 5 else 1
                        for dy in range(-thick, thick + 1):
                            c = ice_hi if dy == -thick else (ice_mid if dy <= 0 else ice_deep)
                            cv.p(wx, wy + dy, c)
        else:
            for angle, length, oy in ((-0.5, 15, -5), (0.05, 16, 1), (0.55, 14, 6)):
                bx, by = 36, cy + oy + flap
                for t in range(length):
                    wx = int(round(bx + t * math.cos(angle)))
                    wy = int(round(by + t * math.sin(angle)))
                    thick = 2 if 3 <= t <= length - 5 else 1
                    for dy in range(-thick, thick + 1):
                        cv.p(wx, wy + dy, ice_hi if dy == -thick else (ice_mid if dy <= 0 else ice_deep))

    elif ch.wings == "crow":
        # Aya's sleek raven-black feathered tengu wings
        c_hi, c_base, c_mid, c_deep, _ = ramp(rgb("#363248"))
        if facing in ("down", "up"):
            for side in (-1, 1):
                sx = 32 + side * 8
                for f in range(3):
                    fy = cy - 4 + f * 4 + flap
                    flen = 13 - f * 2
                    for i in range(flen):
                        wx = sx + side * i
                        wy = fy - (i // 4) + (f - 1)
                        cv.p(wx, wy, c_hi if i < flen - 3 else c_base)
                        cv.p(wx, wy + 1, c_base)
                        cv.p(wx, wy + 2, c_deep)
        else:
            for f in range(3):
                fy = cy - 4 + f * 4 + flap
                for i in range(12 - f * 2):
                    cv.p(37 + i, fy - i // 4, c_hi)
                    cv.p(37 + i, fy - i // 4 + 1, c_base)
                    cv.p(37 + i, fy - i // 4 + 2, c_deep)

    elif ch.wings == "sparrow":
        # Mystia's warm fluffy chestnut-brown songbird wings
        s_hi, s_base, s_mid, s_deep, _ = ramp(rgb("#9c644c"))
        if facing in ("down", "up"):
            for side in (-1, 1):
                sx = 32 + side * 8
                for f in range(3):
                    fy = cy - 3 + f * 4 + flap
                    for i in range(11 - f * 2):
                        wx = sx + side * i
                        wy = fy - i // 5
                        cv.p(wx, wy, s_hi)
                        cv.p(wx, wy + 1, s_base)
                        cv.p(wx, wy + 2, s_mid if i < 6 else s_deep)
        else:
            for f in range(3):
                fy = cy - 3 + f * 4 + flap
                for i in range(10 - f * 2):
                    cv.p(37 + i, fy, s_hi)
                    cv.p(37 + i, fy + 1, s_base)
                    cv.p(37 + i, fy + 2, s_deep)


def draw_tails(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    if ch.tail == "none":
        return
    sway = step * 2
    if ch.tail == "fox_tails":
        # Ran's lush fluffy golden nine-tail fan
        f_hi, f_base, f_mid, f_deep, _ = ramp(rgb("#f4d062"))
        tip = rgb("#fff8dc")
        if facing in ("down", "up"):
            for side in (-1, 1):
                for angle, oy in ((-0.45, -3), (0.05, 3)):
                    bx, by = 32 + side * 9, 49 + oy + bob
                    for t in range(13):
                        tx = int(round(bx + side * t * math.cos(angle) + sway * 0.4))
                        ty = int(round(by + t * math.sin(angle)))
                        rad = 3 if 3 <= t <= 9 else 2
                        col = tip if t >= 10 else (f_hi if t <= 4 else f_base)
                        cv.ellipse(tx, ty, rad, rad, col)
                        cv.p(tx, ty + rad - 1, f_mid)
        else:
            for oy in (-3, 2, 6):
                bx, by = 39, 48 + oy + bob
                for t in range(12):
                    tx = bx + t
                    ty = by - t // 4 + sway // 2
                    rad = 3 if 3 <= t <= 8 else 2
                    cv.ellipse(tx, ty, rad, rad, tip if t >= 9 else f_base)
                    cv.p(tx, ty - rad + 1, f_hi)
    elif ch.tail == "twin_cat":
        # Chen's twin curling bakeneko cat tails
        t_hi, t_base, t_mid, t_deep, _ = ramp(rgb("#8e503a"))
        if facing in ("down", "up"):
            for side in (-1, 1):
                for i in range(12):
                    tx = 32 + side * (9 + i // 2) + sway // 2
                    ty = 52 + bob - i + int(math.sin(i * 0.5) * 2)
                    cv.rect(tx, ty, 2, 2, t_hi if i < 4 else t_base)
                    cv.p(tx + 1, ty + 1, t_deep)
        else:
            for dy in (0, 3):
                for i in range(11):
                    tx = 38 + i
                    ty = 52 + bob + dy - i // 2 + int(math.sin(i * 0.6) * 2)
                    cv.rect(tx, ty, 2, 2, t_base if dy == 0 else t_deep)


def draw_ears(cv: Canvas, ch: TouhouChar, facing: str, bob: int) -> None:
    if ch.ears == "none":
        return
    if ch.ears == "rabbit":
        # Reisen's tall expressive lavender rabbit ears (right ear gently bent for charm!)
        e_hi, e_base, e_mid, e_deep, _ = ramp(rgb(ch.hair))
        inner = rgb("#f6c4d4")
        if facing in ("down", "up"):
            # Left ear straight up
            for y in range(2 + bob, 16 + bob):
                w = 2 if y > 4 + bob else 1
                cv.hline(24 - w, 24 + w, y, e_base)
                cv.p(24 - w, y, e_hi)
                cv.p(24 + w, y, e_mid)
                if facing == "down" and 5 + bob <= y <= 13 + bob:
                    cv.hline(23, 25, y, inner)
            # Right ear gracefully bent slightly outward at tip
            for y in range(4 + bob, 16 + bob):
                bend = max(0, (9 + bob - y) // 2)
                cx = 39 + bend
                w = 2 if y > 5 + bob else 1
                cv.hline(cx - w, cx + w, y, e_base)
                cv.p(cx - w, y, e_hi)
                cv.p(cx + w, y, e_mid)
                if facing == "down" and 7 + bob <= y <= 13 + bob:
                    cv.hline(cx - 1, cx + 1, y, inner)
        else:
            # Side view rabbit ears tilting slightly back
            for y in range(2 + bob, 16 + bob):
                shift = max(0, (14 + bob - y) // 3)
                cx = 31 + shift
                cv.hline(cx - 2, cx + 2, y, e_base)
                cv.p(cx - 2, y, e_hi)
                if 5 + bob <= y <= 13 + bob:
                    cv.p(cx - 1, y, inner)
                # Far ear peeking behind
                cv.hline(cx + 3, cx + 5, y + 1, e_mid)
    elif ch.ears == "fox":
        f_hi, f_base, f_mid, f_deep, _ = ramp(rgb("#f4ce58"))
        inner = rgb("#fce0d0")
        if facing in ("down", "up"):
            for side in (-1, 1):
                cx = 32 + side * 10
                for i in range(9):
                    w = max(1, (i + 2) // 2)
                    cv.hline(cx - w, cx + w, 3 + bob + i, f_base)
                    cv.p(cx - w, 3 + bob + i, f_hi)
                    cv.p(cx + w, 3 + bob + i, f_mid)
                    if facing == "down" and 2 <= i <= 7:
                        cv.hline(cx - max(0, w - 2), cx + max(0, w - 2), 3 + bob + i, inner)
        else:
            for i in range(9):
                w = max(1, (i + 2) // 2)
                cv.hline(32 - w, 32 + w, 3 + bob + i, f_base)
                if 2 <= i <= 7:
                    cv.p(32 - w + 1, 3 + bob + i, inner)
    elif ch.ears == "cat":
        c_hi, c_base, c_mid, _, _ = ramp(rgb(ch.hair))
        inner = rgb("#f6b8c4")
        if facing in ("down", "up"):
            for side in (-1, 1):
                cx = 32 + side * 10
                for i in range(8):
                    w = max(1, (i + 1) // 2)
                    cv.hline(cx - w, cx + w, 4 + bob + i, c_base)
                    cv.p(cx - w, 4 + bob + i, c_hi)
                    if facing == "down" and 2 <= i <= 6:
                        cv.hline(cx - max(0, w - 2), cx + max(0, w - 2), 4 + bob + i, inner)
        else:
            for i in range(8):
                w = max(1, (i + 1) // 2)
                cv.hline(31 - w, 31 + w, 4 + bob + i, c_base)


def draw_hat(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    if ch.hat == "none":
        return
    h_hi, h_base, h_mid, h_deep, h_line = ramp(rgb(ch.hat_color))
    t_hi, t_base, t_mid, t_deep, _ = ramp(rgb(ch.hat_trim))
    sway = step

    if ch.hat == "reimu_bow":
        # Reimu's lush giant scarlet twin-loop bow with trailing ribbon tails
        if facing in ("down", "up"):
            # Trailing tails (more prominent from back)
            for side in (-1, 1):
                for dy in range(10):
                    tx = 32 + side * (11 + dy // 2) + (sway if dy > 4 else 0)
                    ty = 13 + bob + dy
                    cv.hline(tx - 1, tx + 1, ty, h_base if dy < 7 else h_mid)
                    cv.p(tx - 1, ty, h_hi)
            # Giant billowing bow loops
            for side in (-1, 1):
                cx = 32 + side * 11
                cv.ellipse(cx, 11 + bob, 7.5, 5.2, h_base)
                cv.ellipse(cx - side, 9 + bob, 5.0, 2.5, h_hi)
                cv.hline(cx - 4, cx + 4, 14 + bob, h_mid)
                # Inner fold crease
                cv.line(32 + side * 4, 11 + bob, 32 + side * 10, 10 + bob, h_deep)
                cv.line(32 + side * 4, 12 + bob, 32 + side * 10, 13 + bob, h_deep)
            # Central knot
            cv.ellipse(32, 11 + bob, 3.2, 3.0, h_mid)
            cv.ellipse(32, 10 + bob, 2.0, 1.5, h_hi)
        else:
            # Side profile: bow sits gracefully at back crown!
            cv.ellipse(39, 12 + bob, 6.2, 5.0, h_base)
            cv.ellipse(38, 10 + bob, 4.0, 2.2, h_hi)
            cv.hline(35, 43, 15 + bob, h_mid)
            # Fluttering tail
            for dy in range(10):
                tx = 42 + dy // 2 + (sway if dy > 4 else 0)
                cv.hline(tx - 1, tx + 1, 16 + bob + dy, h_base if dy < 6 else h_mid)

    elif ch.hat == "witch_hat":
        # Marisa's iconic dramatic curved witch hat with white frill, ribbon & gold star
        if facing in ("down", "up"):
            # Wide sweeping brim
            cv.ellipse(32, 15 + bob, 19.5, 3.6, h_base)
            cv.ellipse(32, 14 + bob, 17.5, 2.2, h_hi)
            cv.hline(15, 49, 17 + bob, h_deep)
            # White frilled underside ribbon peek
            for x in range(17, 48, 3):
                cv.hline(x, x + 1, 17 + bob, t_base)
            # Tall curved pointed witch cone
            for dy in range(12):
                y = 14 + bob - dy
                half = max(1, int(11 - dy * 0.92))
                bend = int((dy * dy) / 28)  # cute gentle tip curve to right
                cv.hline(32 - half + bend, 32 + half + bend, y, h_base)
                cv.hline(32 - half + bend, 32 - half + bend + max(1, half // 2), y, h_hi)
                cv.p(32 + half + bend, y, h_deep)
            # Crisp white hatband & ribbon bow
            cv.hline(22, 42, 13 + bob, t_base)
            cv.hline(22, 42, 14 + bob, t_mid)
            if facing == "down":
                # Golden buckle / star accent
                cv.rect(30, 12 + bob, 4, 3, GOLD)
                cv.p(31, 12 + bob, GOLD_HI)
                cv.p(33, 14 + bob, GOLD_SHADE)
        else:
            cv.ellipse(31, 15 + bob, 18.5, 3.4, h_base)
            cv.ellipse(30, 14 + bob, 16.0, 2.0, h_hi)
            for dy in range(12):
                y = 14 + bob - dy
                half = max(1, int(10 - dy * 0.85))
                bend = int((dy * dy) / 22)  # sweeps elegantly backward!
                cv.hline(31 - half + bend, 31 + half + bend, y, h_base)
                cv.p(31 - half + bend, y, h_hi)
            cv.hline(21, 41, 13 + bob, t_base)
            cv.hline(21, 41, 14 + bob, t_mid)
            cv.rect(24, 12 + bob, 3, 3, GOLD)

    elif ch.hat == "mob_cap":
        # Aristocratic ruffled Victorian mob cap (Yukari, Patchouli, Remilia, Flandre, Mystia, Ran, Chen)
        if facing in ("down", "up"):
            # Puffy gathered crown
            cv.ellipse(32, 11 + bob, 12.2, 5.2, h_base)
            cv.ellipse(31, 9 + bob, 9.2, 2.8, h_hi)
            # Scalloped lace frill along brim
            for x in range(19, 46, 3):
                cv.ellipse(x, 15 + bob, 1.8, 1.5, h_hi)
                cv.p(x, 16 + bob, h_mid)
            # Silk ribbon band + front bow
            cv.hline(21, 43, 13 + bob, t_base)
            cv.hline(21, 43, 14 + bob, t_mid)
            if facing == "down":
                cv.ellipse(32, 13 + bob, 4.2, 2.0, t_base)
                cv.p(32, 13 + bob, t_hi)
            # Yukari / Patchouli / Remilia fluttering side ribbons
            if ch.id in ("yukari", "patchouli", "remilia", "flandre"):
                for side in (-1, 1):
                    for dy in range(7):
                        rx = 32 + side * (12 + dy // 3) + (sway if dy > 3 else 0)
                        cv.hline(rx, rx + 1, 15 + bob + dy, t_base if dy < 5 else t_mid)
        else:
            cv.ellipse(31, 11 + bob, 11.2, 5.0, h_base)
            cv.ellipse(30, 9 + bob, 8.2, 2.5, h_hi)
            for x in range(20, 43, 3):
                cv.ellipse(x, 15 + bob, 1.8, 1.4, h_hi)
            cv.hline(21, 41, 13 + bob, t_base)
            cv.hline(21, 41, 14 + bob, t_mid)
            cv.ellipse(24, 13 + bob, 2.5, 1.6, t_base)
            if ch.id in ("yukari", "patchouli", "remilia"):
                for dy in range(7):
                    cv.hline(40 + dy // 3, 41 + dy // 3, 15 + bob + dy, t_base)

    elif ch.hat == "keine_hat":
        # Keine's curved scholarly bicorne/box hat with red ribbon & crescent crest
        if facing in ("down", "up"):
            cv.rect(20, 7 + bob, 24, 8, h_base)
            cv.rect(21, 7 + bob, 22, 3, h_hi)
            # Curved corner peaks
            cv.rect(18, 6 + bob, 4, 4, h_base)
            cv.rect(42, 6 + bob, 4, 4, h_base)
            cv.p(19, 6 + bob, h_hi)
            cv.p(44, 6 + bob, h_hi)
            # Red scholarly ribbon band + white emblem
            cv.hline(20, 43, 13 + bob, t_base)
            cv.hline(20, 43, 14 + bob, t_mid)
            if facing == "down":
                cv.rect(30, 10 + bob, 4, 3, WHITE)
                cv.p(31, 10 + bob, WHITE_HI)
        else:
            cv.rect(21, 7 + bob, 20, 8, h_base)
            cv.rect(22, 7 + bob, 18, 3, h_hi)
            cv.hline(21, 40, 13 + bob, t_base)
            cv.hline(21, 40, 14 + bob, t_mid)

    elif ch.hat == "eirin_cap":
        # Eirin's crisp scalloped white pharmacist cap with crimson trim & emblem
        if facing in ("down", "up"):
            cv.ellipse(32, 11 + bob, 11.5, 5.0, h_base)
            cv.ellipse(32, 9 + bob, 8.5, 2.5, h_hi)
            cv.hline(21, 43, 14 + bob, t_base)
            cv.hline(21, 43, 15 + bob, t_mid)
            if facing == "down":
                cv.vline(32, 8 + bob, 12 + bob, t_base)
                cv.hline(30, 34, 10 + bob, t_base)
        else:
            cv.ellipse(31, 11 + bob, 10.5, 4.8, h_base)
            cv.hline(21, 41, 14 + bob, t_base)
            cv.hline(21, 41, 15 + bob, t_mid)

    elif ch.hat == "kappa_cap":
        # Nitori's green kappa explorer cap with shiny golden visor goggles
        if facing in ("down", "up"):
            cv.ellipse(32, 11 + bob, 12.0, 4.8, h_base)
            cv.ellipse(31, 9 + bob, 9.0, 2.5, h_hi)
            cv.hline(19, 45, 14 + bob, h_mid)
            cv.hline(18, 46, 15 + bob, h_deep)
            if facing == "down":
                # Brass goggles with sky-cyan lenses!
                cv.rect(24, 10 + bob, 6, 4, GOLD)
                cv.rect(34, 10 + bob, 6, 4, GOLD)
                cv.rect(25, 11 + bob, 4, 2, rgb("#9ce8ff"))
                cv.rect(35, 11 + bob, 4, 2, rgb("#9ce8ff"))
                cv.p(25, 11 + bob, WHITE_HI)
                cv.p(35, 11 + bob, WHITE_HI)
                cv.hline(30, 33, 11 + bob, GOLD_SHADE)
        else:
            cv.ellipse(31, 11 + bob, 11.5, 4.6, h_base)
            cv.hline(18, 42, 14 + bob, h_mid)
            cv.hline(17, 42, 15 + bob, h_deep)
            cv.rect(22, 10 + bob, 6, 4, GOLD)
            cv.rect(23, 11 + bob, 4, 2, rgb("#9ce8ff"))
            cv.p(23, 11 + bob, WHITE_HI)

    elif ch.hat == "tokin":
        # Aya's classic scarlet tengu tokin pillbox cap perched cleanly atop head
        if facing in ("down", "up"):
            cv.rect(28, 6 + bob, 8, 6, h_base)
            cv.hline(29, 34, 6 + bob, h_hi)
            cv.hline(28, 35, 11 + bob, t_base)
            # Slender black chin cord peeking
            cv.vline(27, 11 + bob, 14 + bob, t_base)
            cv.vline(36, 11 + bob, 14 + bob, t_base)
        else:
            cv.rect(27, 6 + bob, 8, 6, h_base)
            cv.hline(28, 33, 6 + bob, h_hi)
            cv.hline(27, 34, 11 + bob, t_base)

    elif ch.hat == "maid":
        # Sakuya's delicate frilled Victorian maid headdress with white lace & emerald ribbons
        if facing in ("down", "up"):
            for x in range(21, 44, 2):
                cv.rect(x, 12 + bob - (1 if x % 4 == 1 else 0), 2, 3, h_hi)
            cv.hline(21, 43, 15 + bob, h_mid)
            # Emerald ribbon bows on each side
            cv.rect(19, 14 + bob, 3, 3, t_base)
            cv.rect(42, 14 + bob, 3, 3, t_base)
            cv.p(20, 14 + bob, t_hi)
            cv.p(43, 14 + bob, t_hi)
        else:
            for x in range(23, 39, 2):
                cv.rect(x, 12 + bob - (1 if x % 4 == 1 else 0), 2, 3, h_hi)
            cv.rect(31, 14 + bob, 3, 3, t_base)

    elif ch.hat == "ribbon":
        # Cirno / Youmu / Mokou crisp pinched bowtie hair ribbon
        if facing in ("down", "up"):
            # Angled tapered ribbon wings (true bow silhouette, not round ovals!)
            for side in (-1, 1):
                for dx in range(2, 11):
                    x = 32 + side * dx
                    half_h = 1 + (dx - 2) // 3  # pinches tight at knot, flares out cleanly!
                    y_mid = 10 + bob - (dx // 4)
                    cv.vline(x, y_mid - half_h, y_mid + half_h, h_base)
                    cv.p(x, y_mid - half_h, h_hi)
                    cv.p(x, y_mid + half_h, h_mid)
                    if dx == 10:
                        cv.vline(x, y_mid - half_h + 1, y_mid + half_h - 1, h_deep)
                # Subtle crease line inside wing
                cv.line(32 + side * 3, 10 + bob, 32 + side * 8, 9 + bob, h_deep)
            # Crisp central knot
            cv.rect(30, 9 + bob, 4, 3, h_mid)
            cv.hline(31, 32, 9 + bob, h_hi)
            # For Youmu, add sleek black headband curving down the temples
            if ch.id == "youmu":
                for x in range(21, 44):
                    dy = int(((x - 32) / 11.5) ** 2 * 4)
                    cv.p(x, 12 + bob + dy, h_base)
        else:
            # Side profile: neat folded bow perched cleanly behind crown
            for dx in range(6):
                half_h = 1 + dx // 2
                cv.vline(34 + dx, 10 + bob - half_h, 10 + bob + half_h, h_base)
                cv.p(34 + dx, 10 + bob - half_h, h_hi)
            if ch.id == "mokou":
                for dy in range(9):
                    cv.hline(40 + dy // 3, 41 + dy // 3, 13 + bob + dy, h_base)

    elif ch.hat == "frog_hat":
        # Suwako's beloved iconic tan hat with expressive big frog eyes on top!
        if facing in ("down", "up"):
            # Wide soft brim + dome
            cv.ellipse(32, 15 + bob, 16.5, 3.2, h_base)
            cv.ellipse(32, 14 + bob, 14.5, 2.0, h_hi)
            cv.ellipse(32, 11 + bob, 11.5, 4.8, h_base)
            cv.ellipse(32, 9 + bob, 9.0, 2.5, h_hi)
            # Big cute twin frog eyes perched on top!
            for side in (-1, 1):
                ex = 32 + side * 6
                cv.ellipse(ex, 6 + bob, 3.8, 3.6, h_base)
                if facing == "down":
                    cv.ellipse(ex, 6 + bob, 2.6, 2.6, WHITE_HI)
                    cv.rect(ex - 1, 5 + bob, 2, 2, rgb("#201c24"))
                    cv.p(ex - 1, 5 + bob, WHITE_HI)
            # Thin emerald accent band
            cv.hline(21, 43, 14 + bob, t_base)
        else:
            cv.ellipse(31, 15 + bob, 15.5, 3.0, h_base)
            cv.ellipse(31, 11 + bob, 10.5, 4.6, h_base)
            cv.ellipse(28, 6 + bob, 3.6, 3.4, h_base)
            cv.ellipse(27, 6 + bob, 2.4, 2.4, WHITE_HI)
            cv.rect(25, 5 + bob, 2, 2, rgb("#201c24"))
            cv.hline(21, 41, 14 + bob, t_base)

    elif ch.hat == "beret":
        # Meiling's emerald Chinese beret with gleaming golden star crest
        if facing in ("down", "up"):
            cv.ellipse(32, 11 + bob, 13.5, 4.8, h_base)
            cv.ellipse(31, 9 + bob, 10.5, 2.6, h_hi)
            cv.hline(20, 44, 14 + bob, h_deep)
            if facing == "down":
                # Gold star plaque
                cv.rect(30, 9 + bob, 4, 4, GOLD)
                cv.p(31, 9 + bob, GOLD_HI)
                cv.p(32, 11 + bob, GOLD_SHADE)
        else:
            cv.ellipse(31, 11 + bob, 12.5, 4.6, h_base)
            cv.ellipse(30, 9 + bob, 9.5, 2.4, h_hi)
            cv.rect(23, 10 + bob, 3, 3, GOLD)

    elif ch.hat == "koishi_hat":
        # Koishi's signature slate bowler hat with sunny yellow ribbon band
        if facing in ("down", "up"):
            cv.ellipse(32, 15 + bob, 17.0, 3.0, h_base)
            cv.ellipse(32, 14 + bob, 15.0, 1.8, h_hi)
            cv.ellipse(32, 10 + bob, 11.2, 5.5, h_base)
            cv.ellipse(30, 8 + bob, 8.0, 2.8, h_hi)
            cv.hline(21, 43, 13 + bob, t_base)
            cv.hline(21, 43, 14 + bob, t_mid)
            if facing == "down":
                cv.ellipse(39, 13 + bob, 2.8, 1.8, t_base)
        else:
            cv.ellipse(31, 15 + bob, 16.0, 2.8, h_base)
            cv.ellipse(31, 10 + bob, 10.5, 5.2, h_base)
            cv.hline(21, 41, 13 + bob, t_base)
            cv.hline(21, 41, 14 + bob, t_mid)

    elif ch.hat == "fan_cap":
        # Yuyuko's pale-blue ghost mob cap with white triangle crest
        if facing in ("down", "up"):
            cv.ellipse(32, 11 + bob, 12.0, 5.2, h_base)
            cv.ellipse(32, 9 + bob, 9.0, 2.6, h_hi)
            for x in range(20, 45, 3):
                cv.ellipse(x, 15 + bob, 1.6, 1.4, t_base)
            if facing == "down":
                # White ghost hitaikakushi triangle emblem
                for i in range(5):
                    cv.hline(32 - i, 32 + i, 8 + bob + i, WHITE_HI)
                cv.hline(28, 36, 13 + bob, t_mid)
        else:
            cv.ellipse(31, 11 + bob, 11.0, 5.0, h_base)
            for i in range(5):
                cv.hline(23, 23 + i, 8 + bob + i, WHITE_HI)

    elif ch.hat == "hairband":
        # Alice's crimson Alice-band curving cleanly across the crown
        if facing in ("down", "up"):
            for x in range(21, 44):
                dy = int(((x - 32) / 11.5) ** 2 * 4)
                cv.p(x, 13 + bob + dy, h_base)
                cv.p(x, 14 + bob + dy, h_mid)
                if 26 <= x <= 38:
                    cv.p(x, 13 + bob + dy, h_hi)
        else:
            for dy in range(7):
                cv.rect(28 + dy // 2, 12 + bob + dy, 2, 2, h_base)

    elif ch.hat == "sanae_pins":
        # Sanae's signature white snake ornament (left) & green frog hairpin (right)
        if facing in ("down", "up"):
            # Frog hairpin on right crown
            cv.ellipse(40, 14 + bob, 3.2, 2.4, h_base)
            cv.p(39, 13 + bob, WHITE_HI)
            cv.p(41, 13 + bob, WHITE_HI)
            # White snake ribbon weaving down left sidelock
            for dy in range(7):
                sx = 22 + int(math.sin(dy * 1.1) * 1.5)
                cv.hline(sx, sx + 1, 16 + bob + dy, WHITE_HI if dy % 2 == 0 else WHITE_SHADE)
        else:
            cv.ellipse(28, 14 + bob, 3.0, 2.2, h_base)
            cv.p(27, 13 + bob, WHITE_HI)

    elif ch.hat == "flower_pin":
        # Akyuu's delicate sakura-and-gold hair ornament
        if facing in ("down", "up"):
            cv.ellipse(40, 14 + bob, 3.2, 2.8, h_base)
            cv.p(40, 14 + bob, GOLD_HI)
            cv.p(38, 13 + bob, h_hi)
            cv.p(42, 15 + bob, h_mid)
        else:
            cv.ellipse(30, 14 + bob, 3.0, 2.6, h_base)
            cv.p(30, 14 + bob, GOLD_HI)


# ============================================================================
# HAIR LAYERS (BACK, CROWN + SPECULAR HALO, FRONT BANGS + SIDELOCKS)
# ============================================================================

def draw_hair_back(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    h_hi, h_base, h_mid, h_deep, h_line = ramp(rgb(ch.hair))
    sway = step * 2

    if facing == "down":
        if ch.hair_style == "long":
            # Lush flowing long hair curtain behind shoulders
            for y in range(20 + bob, 50 + bob):
                spread = 12 + (y - (20 + bob)) // 7
                sh = sway if y > 38 + bob else sway // 2
                cv.hline(32 - spread + sh, 32 + spread + sh, y, h_deep if y > 35 + bob else h_mid)
                # Subtle strand ribs
                for sx in (-9, -5, 5, 9):
                    cv.p(32 + sx + sh, y, h_base if y < 44 + bob else h_mid)
        elif ch.hair_style == "hime":
            # Kaguya's ultra-long midnight straight hime hair nearly to ankles
            for y in range(20 + bob, 56 + bob):
                spread = 12 + (y - (20 + bob)) // 10
                sh = sway if y > 40 + bob else 0
                cv.hline(32 - spread + sh, 32 + spread + sh, y, h_deep if y > 38 + bob else h_mid)
                cv.p(32 - spread + 2 + sh, y, h_base)
                cv.p(32 + spread - 2 + sh, y, h_base)
        elif ch.hair_style == "wave":
            # Yukari / Patchouli / Reisen wavy voluminous golden/violet curls
            for y in range(20 + bob, 51 + bob):
                wobble = int(math.sin((y - bob) * 0.45) * 2.2)
                spread = 12 + (y - (20 + bob)) // 8 + wobble
                sh = sway if y > 38 + bob else 0
                cv.hline(32 - spread + sh, 32 + spread + sh, y, h_mid if y < 42 + bob else h_deep)
                cv.p(32 - spread + 2 + sh, y, h_base)
                cv.p(32 + spread - 2 + sh, y, h_base)
        elif ch.hair_style == "twin":
            # Nitori's bouncy braided twin pigtails flaring out symmetrically
            for side in (-1, 1):
                for dy in range(23):
                    y = 24 + bob + dy
                    cx = 32 + side * (13 + dy // 5) + (sway if dy > 10 else 0)
                    w = 3 if dy < 17 else 2
                    col = h_base if (dy // 3) % 2 == 0 else h_mid
                    cv.hline(cx - w, cx + w, y, col)
                    cv.p(cx - w, y, h_hi)
                    cv.p(cx + w, y, h_deep)
                # Cute green hair-tie bead near tip
                tx = 32 + side * 16 + sway
                cv.rect(tx - 2, 42 + bob, 4, 2, rgb(ch.accent))
        elif ch.hair_style == "buns":
            # Kosuzu's iconic twin looped hair buns with golden bells!
            for side in (-1, 1):
                bx = 32 + side * 14
                by = 23 + bob
                cv.ellipse(bx, by, 4.8, 5.2, h_base)
                cv.ellipse(bx - side, by - 2, 2.5, 2.2, h_hi)
                cv.ellipse(bx + side, by + 2, 2.5, 2.0, h_deep)
                # Hanging loop tail + golden bell
                for dy in range(11):
                    cv.hline(bx - 2, bx + 2, by + 4 + dy, h_base if dy < 7 else h_mid)
                cv.ellipse(bx, by + 5, 2.2, 2.0, GOLD)
                cv.p(bx, by + 4, GOLD_HI)
        elif ch.hair_style in ("braid", "side_pony"):
            # Marisa / Eirin / Meiling / Flandre signature side braid/ponytail
            for dy in range(22):
                y = 26 + bob + dy
                bx = 19 - dy // 7 + (sway if dy > 10 else 0)
                w = 3 if dy < 15 else 2
                cv.hline(bx - w, bx + w, y, h_base if (dy // 3) % 2 == 0 else h_mid)
                cv.p(bx - w, y, h_hi)
            # Ribbon tie near bottom of braid
            cv.rect(16 + sway, 43 + bob, 4, 2, rgb(ch.hat_trim))
        elif ch.hair_style == "bob":
            # Soft rounded organic bob tapering gently inward beneath cheeks!
            for y in range(21 + bob, 38 + bob):
                dy = y - (21 + bob)
                spread = 12 if dy < 11 else (11 if dy < 14 else 9)
                cv.hline(32 - spread, 32 + spread, y, h_mid if dy < 13 else h_deep)
                cv.p(32 - spread + 1, y, h_base)
                cv.p(32 + spread - 1, y, h_base)
        else:  # short
            for y in range(20 + bob, 34 + bob):
                dy = y - (20 + bob)
                spread = 12 if dy < 9 else (11 if dy < 12 else 9)
                cv.hline(32 - spread, 32 + spread, y, h_mid if dy < 10 else h_deep)

    elif facing == "left":
        # Back-of-head volume & flowing silhouette trailing behind (to the right)
        if ch.hair_style in ("long", "hime", "wave"):
            max_y = 55 if ch.hair_style == "hime" else 50
            for y in range(18 + bob, max_y + bob):
                wob = int(math.sin((y - bob) * 0.45) * 1.8) if ch.hair_style == "wave" else 0
                x1 = 33
                x2 = 43 + (y - (18 + bob)) // 8 + wob + (sway if y > 38 + bob else 0)
                cv.hline(x1, x2, y, h_base if y < 36 + bob else h_mid)
                cv.p(x2, y, h_deep)
                cv.p(x1 + 2, y, h_hi if y < 28 + bob else h_base)
        elif ch.hair_style in ("braid", "side_pony", "twin"):
            for dy in range(22):
                y = 25 + bob + dy
                bx = 41 + dy // 4 + (sway if dy > 8 else 0)
                w = 3 if dy < 15 else 2
                cv.hline(bx - w, bx + w, y, h_base if (dy // 3) % 2 == 0 else h_mid)
                cv.p(bx - w, y, h_hi)
            cv.rect(45 + sway, 42 + bob, 3, 2, rgb(ch.hat_trim))
        elif ch.hair_style == "buns":
            cv.ellipse(42, 24 + bob, 4.5, 4.8, h_base)
            cv.ellipse(41, 22 + bob, 2.2, 2.0, h_hi)
            cv.ellipse(42, 29 + bob, 2.0, 2.0, GOLD)
        elif ch.hair_style == "bob":
            for y in range(20 + bob, 38 + bob):
                dy = y - (20 + bob)
                x2 = 42 if dy < 12 else (41 if dy < 15 else 39)
                cv.hline(32, x2, y, h_base if dy < 12 else h_mid)
        else:
            for y in range(19 + bob, 34 + bob):
                dy = y - (19 + bob)
                x2 = 41 if dy < 10 else 39
                cv.hline(32, x2, y, h_base if dy < 10 else h_mid)


def draw_hair_front_and_crown(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    h_hi, h_base, h_mid, h_deep, h_line = ramp(rgb(ch.hair))
    sway = step

    if facing == "down":
        # Rounded anime skull dome — strictly clipped ABOVE the eyes (y <= 21 + bob)!
        for y in range(11 + bob, 22 + bob):
            dy = (y - (18.5 + bob)) / 7.5
            if abs(dy) <= 1.0:
                hw = int(round(13.0 * math.sqrt(max(0.0, 1.0 - dy * dy))))
                cv.hline(32 - hw, 32 + hw, y, h_base)
                if hw >= 3:
                    cv.p(32 - hw, y, h_mid)
                    cv.p(32 - hw + 1, y, h_mid)
                    cv.p(32 + hw, y, h_mid)
                    cv.p(32 + hw - 1, y, h_mid)

        # Glossy curved anime specular hair shine halo across upper crown (y=15..17)
        for x in range(23, 42):
            dy = int(((x - 32) / 10.0) ** 2 * 2.2)
            if x not in (28, 36):  # crisp segmented anime sheen
                cv.p(x, 15 + bob + dy, h_hi)
                if 25 <= x <= 39 and x not in (29, 35):
                    cv.p(x, 16 + bob + dy, h_hi)

        # Front bangs sculpted cleanly ABOVE the eyes (y=20..23), leaving full eye windows open!
        if ch.bangs == "hime":
            # Crisp straight hime-cut fringe ending right above eyebrows (y=22)
            cv.rect(22, 19 + bob, 20, 4, h_base)
            cv.hline(23, 41, 22 + bob, h_mid)
            cv.hline(23, 41, 23 + bob, SKIN_SHADE)
            for side in (-1, 1):
                sx = 20 if side == -1 else 41
                cv.rect(sx, 21 + bob, 3, 18, h_base)
                cv.vline(sx + (0 if side == -1 else 2), 21 + bob, 38 + bob, h_mid)
                cv.vline(sx + 1, 22 + bob, 36 + bob, h_hi)
        elif ch.bangs == "swept":
            # Asymmetric diagonal swept anime bangs dipping gracefully between eyes
            depths = [5, 4, 3, 2, 2, 2, 3, 3, 4, 5, 5, 4, 3, 2, 2, 2, 2, 3, 3, 4, 5, 5]
            for i, d in enumerate(depths):
                x = 21 + i
                for y in range(19 + bob, 19 + bob + d):
                    cv.p(x, y, h_base if y < 19 + bob + d - 1 else h_mid)
                if 23 <= x <= 41 and 19 + d <= 23:
                    cv.p(x, 19 + bob + d, SKIN_SHADE)
        elif ch.bangs == "wispy":
            # Playful wispy tapered locks dipping cleanly at center & temples, open over eyes!
            depths = [5, 4, 3, 2, 2, 3, 2, 2, 3, 5, 4, 3, 5, 3, 2, 2, 3, 2, 2, 3, 4, 5]
            for i, d in enumerate(depths):
                x = 21 + i
                for y in range(19 + bob, 19 + bob + d):
                    cv.p(x, y, h_base if y < 19 + bob + d - 1 else h_mid)
                if 23 <= x <= 41 and 19 + d <= 23:
                    cv.p(x, 19 + bob + d, SKIN_SHADE)
        else:
            # Classic graceful parted anime bangs with sculpted center lock + open eye arches!
            depths = [5, 4, 3, 2, 2, 2, 2, 3, 4, 5, 6, 5, 4, 3, 2, 2, 2, 2, 3, 4, 5, 5]
            for i, d in enumerate(depths):
                x = 21 + i
                for y in range(19 + bob, 19 + bob + d):
                    cv.p(x, y, h_base if y < 19 + bob + d - 1 else h_mid)
                if 23 <= x <= 41 and 19 + d <= 23:
                    cv.p(x, 19 + bob + d, SKIN_SHADE)

        # Cheek-framing sidelocks curving organically inward past cheeks!
        lock_len = 16 if ch.hair_style in ("long", "wave", "hime") else (13 if ch.hair_style in ("bob", "twin", "braid", "buns", "side_pony") else 10)
        for side in (-1, 1):
            for dy in range(lock_len):
                y = 21 + bob + dy
                curve = 0 if dy < lock_len - 5 else (1 if dy < lock_len - 2 else 2)
                lx = (20 + curve) if side == -1 else (43 - curve)
                w_in = 1 if dy < lock_len - 2 else 0
                cv.p(lx, y, h_mid if dy > lock_len - 4 else h_base)
                if w_in:
                    cv.p(lx + (1 if side == -1 else -1), y, h_base if dy < 9 else h_hi)
                # Reimu's iconic white miko hair tubes on sidelocks!
                if ch.id == "reimu" and 11 <= dy <= 14:
                    cv.hline(lx - 1, lx + 1, y, WHITE_HI if dy % 2 == 0 else WHITE_SHADE)
                # Sakuya's emerald ribbon ties on her twin sidelocks!
                if ch.id == "sakuya" and 9 <= dy <= 10:
                    cv.hline(lx - 1, lx + 1, y, rgb(ch.accent))

    elif facing == "left":
        # Side-view anime crown clipped above eye (y <= 21) + graceful forward bangs!
        for y in range(11 + bob, 22 + bob):
            dy = (y - (18.5 + bob)) / 7.5
            if abs(dy) <= 1.0:
                hw = int(round(11.5 * math.sqrt(max(0.0, 1.0 - dy * dy))))
                cv.hline(32 - hw, 32 + hw, y, h_base)
        # Curved glossy shine
        for x in range(25, 39):
            dy = int(((x - 31) / 8.0) ** 2 * 2.2)
            if x != 31:
                cv.p(x, 15 + bob + dy, h_hi)
                cv.p(x, 16 + bob + dy, h_hi)
        # Forward bangs stopping cleanly above the profile eye (y <= 23)
        cv.hline(21, 27, 20 + bob, h_base)
        cv.hline(21, 26, 21 + bob, h_base)
        cv.hline(21, 25, 22 + bob, h_mid)
        cv.hline(21, 24, 23 + bob, SKIN_SHADE)
        # Curved cheek sidelock framing ear & temple
        for dy in range(14):
            y = 21 + bob + dy
            lx = 29 + (1 if dy > 10 else 0)
            cv.hline(lx, lx + 2, y, h_base if dy < 10 else h_mid)
            cv.p(lx, y, h_hi)
            if ch.id == "reimu" and 10 <= dy <= 12:
                cv.hline(lx, lx + 2, y, WHITE_HI)

    elif facing == "up":
        # Full lush back-of-head hair dome + flowing rear silhouette!
        cv.ellipse(32, 22 + bob, 13.0, 10.2, h_base)
        # Curved back halo shine
        for x in range(23, 42):
            dy = int(((x - 32) / 10.0) ** 2 * 2.4)
            if x not in (28, 36):
                cv.p(x, 16 + bob + dy, h_hi)
                if 25 <= x <= 39:
                    cv.p(x, 17 + bob + dy, h_hi)

        if ch.hair_style in ("long", "hime", "wave"):
            max_y = 55 if ch.hair_style == "hime" else 49
            for y in range(26 + bob, max_y + bob):
                wob = int(math.sin((y - bob) * 0.45) * 1.8) if ch.hair_style == "wave" else 0
                spread = 12 + (y - (26 + bob)) // 10 + wob
                sh = sway if y > 38 + bob else 0
                cv.hline(32 - spread + sh, 32 + spread + sh, y, h_base if y < 38 + bob else h_mid)
                for sx in (-8, -3, 3, 8):
                    cv.p(32 + sx + sh, y, h_hi if y < 35 + bob else h_base)
                cv.p(32 - spread + sh, y, h_deep)
                cv.p(32 + spread + sh, y, h_deep)
            if ch.id == "mokou":
                cv.rect(28 + sway, 40 + bob, 8, 3, rgb("#e42e30"))
                cv.rect(30 + sway, 43 + bob, 4, 6, WHITE_HI)
                cv.p(32 + sway, 45 + bob, rgb("#e42e30"))
        elif ch.hair_style == "braid":
            for y in range(26 + bob, 36 + bob):
                spread = 12 if y < 33 + bob else 10
                cv.hline(32 - spread, 32 + spread, y, h_base if y < 32 + bob else h_mid)
            bx0 = 32 if ch.id in ("eirin", "meiling") else 25
            for dy in range(20):
                y = 33 + bob + dy
                bx = bx0 + (sway if dy > 8 else 0)
                w = 3 if dy < 15 else 2
                cv.hline(bx - w, bx + w, y, h_base if (dy // 3) % 2 == 0 else h_mid)
                cv.p(bx - w, y, h_hi)
                cv.p(bx + w, y, h_deep)
            cv.rect(bx0 - 2 + sway, 48 + bob, 5, 2, rgb(ch.hat_trim))
        elif ch.hair_style == "twin":
            for y in range(26 + bob, 36 + bob):
                spread = 12 if y < 33 + bob else 10
                cv.hline(32 - spread, 32 + spread, y, h_base if y < 32 + bob else h_mid)
            for side in (-1, 1):
                for dy in range(21):
                    y = 26 + bob + dy
                    cx = 32 + side * (13 + dy // 6) + (sway if dy > 10 else 0)
                    w = 3 if dy < 15 else 2
                    cv.hline(cx - w, cx + w, y, h_base if (dy // 3) % 2 == 0 else h_mid)
                    cv.p(cx - w, y, h_hi)
        elif ch.hair_style == "buns":
            for y in range(26 + bob, 37 + bob):
                spread = 12 if y < 33 + bob else 10
                cv.hline(32 - spread, 32 + spread, y, h_base if y < 33 + bob else h_mid)
            for side in (-1, 1):
                bx = 32 + side * 14
                cv.ellipse(bx, 23 + bob, 4.8, 5.2, h_base)
                cv.ellipse(bx, 28 + bob, 2.2, 2.0, GOLD)
        elif ch.hair_style == "side_pony":
            for y in range(26 + bob, 37 + bob):
                spread = 12 if y < 33 + bob else 10
                cv.hline(32 - spread, 32 + spread, y, h_base if y < 33 + bob else h_mid)
            for dy in range(18):
                bx = 22 - dy // 6 + (sway if dy > 8 else 0)
                cv.hline(bx - 2, bx + 2, 29 + bob + dy, h_base if dy < 12 else h_mid)
        elif ch.hair_style == "bob":
            for y in range(26 + bob, 38 + bob):
                dy = y - (26 + bob)
                spread = 12 if dy < 8 else (11 if dy < 10 else 9)
                cv.hline(32 - spread, 32 + spread, y, h_base if dy < 8 else h_mid)
            cv.hline(23, 41, 37 + bob, h_deep)
        else:
            for y in range(26 + bob, 35 + bob):
                dy = y - (26 + bob)
                spread = 12 if dy < 6 else (10 if dy < 8 else 8)
                cv.hline(32 - spread, 32 + spread, y, h_base if dy < 6 else h_mid)
            cv.hline(24, 40, 34 + bob, h_deep)


# ============================================================================
# HEAD & EXPRESSIVE ANIME FACE (11 NATURAL, IN-CHARACTER TOUHOU EXPRESSIONS)
# ============================================================================

def draw_head_and_face(cv: Canvas, ch: TouhouChar, facing: str, bob: int) -> None:
    if facing == "up":
        cv.rect(30, 35 + bob, 4, 4, SKIN_SHADE)
        return

    e_hi, e_base, e_mid, e_deep, _ = ramp(rgb(ch.eye))
    eye_glow = mix(rgb(ch.eye), WHITE_HI, 0.58)
    hair_c = rgb(ch.hair)
    # Soft hair-harmonized lash & eyebrow colors (avoids harsh pure-black bars on blondes/silvers!)
    lash_c = mix(hair_c, (34, 18, 28, 255), 0.72)
    brow_c = mix(hair_c, (72, 42, 46, 255), 0.48)
    lip_soft = (206, 126, 122, 255)
    lip_open = (232, 134, 140, 255)
    lip_deep = (174, 88, 92, 255)

    if facing == "down":
        # Clean luminous anime chibi face tapering softly to a gentle rounded chin!
        face_widths = {
            19: 10, 20: 11, 21: 11, 22: 11, 23: 11, 24: 11, 25: 11,
            26: 11, 27: 11, 28: 10, 29: 10, 30: 9, 31: 8, 32: 7, 33: 5, 34: 3,
        }
        for y0, w in face_widths.items():
            y = y0 + bob
            cv.hline(32 - w, 32 + w, y, SKIN)
            # Warm luminous center highlight across forehead, cheeks & chin (NO dark chin beard!)
            if 22 <= y0 <= 32 and w >= 5:
                cv.hline(32 - w + 2, 32 + w - 2, y, SKIN_HI if y0 <= 30 else SKIN)
            # Delicate 1px outer jaw contour shading
            cv.p(32 - w, y, SKIN_MID)
            cv.p(32 + w, y, SKIN_MID)
            if y0 == 34:
                cv.hline(32 - w, 32 + w, y, SKIN_MID)
        # Warm soft chin outline
        cv.hline(29, 35, 35 + bob, SKIN_LINE)
        cv.p(28, 34 + bob, SKIN_LINE)
        cv.p(36, 34 + bob, SKIN_LINE)

        # Delicate little ears peeking at cheek height
        for side in (-1, 1):
            ex = 32 + side * 12
            cv.vline(ex, 26 + bob, 29 + bob, SKIN)
            cv.p(ex, 29 + bob, SKIN_MID)

        # Slender neck with soft under-chin cast shadow
        cv.rect(30, 35 + bob, 4, 4, SKIN)
        cv.hline(30, 33, 36 + bob, SKIN_SHADE)

        # === EXPRESSIVE ANIME EYES (5x5 / 4x5 tailored per expression!) ===
        # Left eye: x=24..28, Right eye: x=36..40 (natural balanced 7px bridge!)
        for side, ex in ((-1, 24), (1, 36)):
            ey = 24 + bob
            outer_x = ex if side == -1 else ex + 4
            inner_x = ex + 4 if side == -1 else ex
            ix0 = ex + 1 if side == -1 else ex  # 4px iris block: [25..28] or [36..39]

            if ch.expr == "sleepy":
                # Patchouli / Eirin: calm, refined half-lidded (jito-me) eyes!
                cv.hline(ex, ex + 4, ey + 1, lash_c)
                cv.hline(ix0, ix0 + 3, ey + 2, e_deep)
                cv.vline(outer_x, ey + 2, ey + 4, SCLERA)
                for ix in range(ix0, ix0 + 4):
                    cv.p(ix, ey + 3, e_base)
                    cv.p(ix, ey + 4, eye_glow)
                px = ix0 + 2 if side == -1 else ix0 + 1
                cv.p(px, ey + 3, lash_c)
                cv.p(ix0 + 1, ey + 2, WHITE_HI)
                # Subtle relaxed upper lid fold above lash
                cv.hline(ex + 1, ex + 3, ey, SKIN_MID)

            elif ch.expr == "serene":
                # Yukari / Yuyuko / Kaguya / Ran: graceful softly arched aristocratic eyes!
                cv.hline(ex + 1, ex + 3, ey, lash_c)
                cv.p(outer_x, ey + 1, lash_c)
                cv.p(inner_x, ey + 1, lash_c)
                cv.vline(outer_x, ey + 2, ey + 4, SCLERA)
                for ix in range(ix0, ix0 + 4):
                    if ix == inner_x:
                        continue
                    cv.p(ix, ey + 1, e_deep)
                    cv.p(ix, ey + 2, e_base)
                    cv.p(ix, ey + 3, e_base)
                    cv.p(ix, ey + 4, eye_glow)
                px = ix0 + 1 if side == -1 else ix0 + 2
                cv.p(px, ey + 2, lash_c)
                cv.p(ix0 + 1, ey + 1, WHITE_HI)
                cv.p(ix0 + 2, ey + 3, WHITE_HI)

            elif ch.expr in ("cool", "smug_fang"):
                # Sakuya / Youmu / Mokou / Rinnosuke / Remilia: sleek confident almond anime eyes!
                cv.hline(ex, ex + 4, ey + 1, lash_c)
                # Subtle winged outer lash taper (smooth, NEVER an antenna!)
                cv.p(outer_x, ey, mix(lash_c, SKIN, 0.35))
                cv.vline(outer_x, ey + 2, ey + 4, SCLERA)
                for ix in range(ix0, ix0 + 4):
                    cv.p(ix, ey + 2, e_deep)
                    cv.p(ix, ey + 3, e_base)
                    cv.p(ix, ey + 4, eye_glow)
                px = ix0 + 2 if side == -1 else ix0 + 1
                cv.p(px, ey + 2, lash_c)
                cv.p(px, ey + 3, e_deep)
                cv.p(ix0 + 1, ey + 2, WHITE_HI)

            elif ch.expr == "dreamy":
                # Koishi: wide pure luminous subconscious eyes with soft glassy reflection!
                cv.hline(ex + 1, ex + 3, ey, lash_c)
                cv.p(outer_x, ey + 1, lash_c)
                cv.vline(outer_x, ey + 2, ey + 4, SCLERA)
                for ix in range(ix0, ix0 + 4):
                    cv.p(ix, ey + 1, e_mid)
                    cv.p(ix, ey + 2, e_base)
                    cv.p(ix, ey + 3, eye_glow)
                    cv.p(ix, ey + 4, WHITE_HI if ix in (ix0 + 1, ix0 + 2) else eye_glow)
                cv.p(ix0 + 1, ey + 1, WHITE_HI)
                cv.p(ix0 + 2, ey + 2, e_deep)

            else:
                # cheerful / confident / playful_fang / gentle / shy / cat_smile: bright moist anime eyes!
                cv.hline(ex + 1, ex + 3, ey, lash_c)
                cv.p(outer_x, ey + 1, lash_c)
                if ch.expr in ("confident", "playful_fang"):
                    cv.p(inner_x, ey + 1, lash_c)
                cv.vline(outer_x, ey + 1 if ch.expr == "gentle" else ey + 2, ey + 4, SCLERA)
                for ix in range(ix0, ix0 + 4):
                    if ix == outer_x:
                        continue
                    cv.p(ix, ey + 1, e_deep)
                    cv.p(ix, ey + 2, e_base)
                    cv.p(ix, ey + 3, e_base)
                    cv.p(ix, ey + 4, eye_glow)
                px = ix0 + 2 if side == -1 else ix0 + 1
                cv.p(px, ey + 2, lash_c)
                # Bright dual anime sparkle catchlights!
                cv.p(ix0 + 1, ey + 1, WHITE_HI)
                if ch.expr in ("cheerful", "playful_fang", "cat_smile", "shy"):
                    cv.p(ix0 + 2 if side == -1 else ix0 + 1, ey + 3, WHITE_HI)

        # === DELICATE HAIR-TINTED EYEBROWS (huge personality boost, drawn cleanly at y=22..23!) ===
        for side, bx in ((-1, 25), (1, 37)):
            by = 22 + bob
            if ch.expr in ("confident", "smug_fang"):
                # Spirited slightly inward-slanted confident brows
                if side == -1:
                    cv.hline(bx, bx + 1, by, brow_c)
                    cv.p(bx + 2, by + 1, brow_c)
                else:
                    cv.p(bx, by + 1, brow_c)
                    cv.hline(bx + 1, bx + 2, by, brow_c)
            elif ch.expr == "shy":
                # Reisen's signature earnest slightly upturned inner brows!
                if side == -1:
                    cv.p(bx, by + 1, brow_c)
                    cv.hline(bx + 1, bx + 2, by, brow_c)
                else:
                    cv.hline(bx, bx + 1, by, brow_c)
                    cv.p(bx + 2, by + 1, brow_c)
            elif ch.expr in ("cool", "sleepy"):
                # Calm composed level brows
                cv.hline(bx, bx + 2, by + 1, brow_c)
            else:
                # Soft gentle curved brows
                cv.hline(bx, bx + 2, by, brow_c)

        # Rinnosuke's sleek refined round scholar glasses (drawn cleanly around his cool eyes!)
        if ch.accessory == "glasses":
            frame = rgb("#324a72")
            frame_hi = rgb("#6486b8")
            for gx in (23, 35):
                cv.hline(gx + 1, gx + 5, 23 + bob, frame)
                cv.hline(gx + 1, gx + 5, 29 + bob, frame)
                cv.vline(gx, 24 + bob, 28 + bob, frame)
                cv.vline(gx + 6, 24 + bob, 28 + bob, frame)
                cv.p(gx + 1, 24 + bob, frame_hi)
            cv.hline(30, 34, 25 + bob, frame)

        # Soft natural anime cheek blush (lighter for cool/composed characters, warmer for cheerful/shy!)
        if ch.id == "rinnosuke":
            cv.p(23, 30 + bob, BLUSH_SOFT)
            cv.p(41, 30 + bob, BLUSH_SOFT)
        elif ch.expr in ("shy", "cheerful", "cat_smile", "playful_fang") or ch.id == "yuyuko":
            cv.hline(22, 24, 30 + bob, BLUSH)
            cv.p(23, 30 + bob, BLUSH)
            cv.hline(40, 42, 30 + bob, BLUSH)
            cv.p(41, 30 + bob, BLUSH)
        else:
            cv.hline(22, 23, 30 + bob, BLUSH_SOFT)
            cv.hline(41, 42, 30 + bob, BLUSH_SOFT)

        # === NATURAL, DIVERSE CHARACTER-MATCHED MOUTHS (y=31..32, zero weird chin dots!) ===
        my = 31 + bob
        if ch.expr == "cheerful":
            # Warm open gentle anime smile (natural curved smile!)
            cv.p(30, my, lip_soft)
            cv.hline(31, 33, my + 1, lip_soft)
            cv.p(34, my, lip_soft)
        elif ch.expr == "confident":
            # Spirited lively grin (Marisa, Aya, Cirno!)
            cv.p(30, my, lip_deep)
            cv.hline(31, 33, my, lip_soft)
            cv.p(34, my, lip_deep)
            cv.hline(31, 33, my + 1, lip_open)
        elif ch.expr == "smug_fang":
            # Remilia's charming aristocratic smile with tiny 1px white vampire fang!
            cv.p(30, my, lip_soft)
            cv.hline(31, 33, my + 1, lip_soft)
            cv.p(34, my, lip_soft)
            cv.p(33, my + 1, WHITE_HI)  # adorable tiny vampire fang!
        elif ch.expr == "playful_fang":
            # Flandre's bright mischievous open laugh with tiny fang!
            cv.hline(30, 34, my, lip_deep)
            cv.hline(31, 33, my + 1, lip_open)
            cv.p(33, my, WHITE_HI)
        elif ch.expr == "cat_smile":
            # Suwako / Chen's adorable subtle `:3` / `w` cat-smile!
            cv.p(30, my, lip_soft)
            cv.p(31, my + 1, lip_deep)
            cv.p(32, my, lip_soft)
            cv.p(33, my + 1, lip_deep)
            cv.p(34, my, lip_soft)
        elif ch.expr == "serene":
            # Yukari / Yuyuko / Kaguya / Ran: graceful calm closed smile
            cv.p(30, my, mix(lip_soft, SKIN, 0.35))
            cv.hline(31, 33, my + 1, lip_soft)
            cv.p(34, my, mix(lip_soft, SKIN, 0.35))
        elif ch.expr == "shy":
            # Reisen's delicate cute flustered tiny 'o' mouth
            cv.hline(31, 32, my, lip_soft)
            cv.hline(31, 32, my + 1, lip_open)
        elif ch.expr == "dreamy":
            # Koishi's pure soft floating smile
            cv.p(30, my, lip_soft)
            cv.hline(31, 33, my + 1, lip_soft)
            cv.p(34, my, lip_soft)
        elif ch.expr == "gentle":
            # Keine / Alice / Akyuu: tender tiny soft smile
            cv.hline(31, 33, my + 1, lip_soft)
            cv.p(34, my, mix(lip_soft, SKIN, 0.4))
        elif ch.expr == "sleepy":
            # Patchouli / Eirin: quiet peaceful 2px mouth
            cv.hline(31, 33, my + 1, mix(lip_soft, SKIN, 0.25))
        else:  # cool (Sakuya, Youmu, Mokou, Rinnosuke)
            # Clean composed cool expression
            cv.hline(31, 33, my + 1, lip_soft)

    elif facing == "left":
        # Clean luminous anime side profile head with upturned nose & smooth jaw!
        for y0 in range(19, 35):
            y = y0 + bob
            x1 = 22
            if y0 in (26, 27):
                x1 = 20  # cute upturned anime nose
            elif y0 == 28:
                x1 = 21
            elif y0 >= 32:
                x1 = 22 + (y0 - 31)
            x2 = 34 - max(0, (y0 - 31))
            cv.hline(x1, x2, y, SKIN)
            if 22 <= y0 <= 31:
                cv.hline(x1 + 1, x2 - 2, y, SKIN_HI if y0 <= 29 else SKIN)
            cv.p(x1, y, SKIN_MID)
            if y0 == 34:
                cv.hline(x1, x2, y, SKIN_MID)
        cv.hline(24, 32, 35 + bob, SKIN_LINE)
        # Neck
        cv.rect(29, 35 + bob, 4, 4, SKIN)
        cv.hline(29, 32, 36 + bob, SKIN_SHADE)

        # Profile anime eye tailored to character expression!
        ey = 24 + bob
        if ch.expr == "sleepy":
            cv.hline(22, 25, ey + 1, lash_c)
            cv.vline(22, ey + 2, ey + 4, SCLERA)
            for ix in (23, 24):
                cv.p(ix, ey + 2, e_deep)
                cv.p(ix, ey + 3, e_base)
                cv.p(ix, ey + 4, eye_glow)
            cv.p(23, ey + 2, WHITE_HI)
        elif ch.expr in ("cool", "smug_fang"):
            cv.hline(22, 25, ey + 1, lash_c)
            cv.vline(22, ey + 2, ey + 4, SCLERA)
            for ix in (23, 24):
                cv.p(ix, ey + 2, e_deep)
                cv.p(ix, ey + 3, e_base)
                cv.p(ix, ey + 4, eye_glow)
            cv.p(23, ey + 2, WHITE_HI)
        else:
            cv.hline(22, 25, ey, lash_c)
            cv.p(25, ey + 1, lash_c)
            cv.vline(22, ey + 1, ey + 4, SCLERA)
            for ix in (23, 24):
                cv.p(ix, ey + 1, e_deep)
                cv.p(ix, ey + 2, e_base)
                cv.p(ix, ey + 3, e_base)
                cv.p(ix, ey + 4, eye_glow)
            cv.p(23, ey + 2, lash_c)
            cv.p(23, ey + 1, WHITE_HI)

        # Subtle profile eyebrow
        cv.hline(22, 24, 22 + bob + (1 if ch.expr in ("cool", "sleepy") else 0), brow_c)

        # Profile cheek blush & expression-matched mouth
        if ch.id != "rinnosuke":
            cv.hline(25, 27, 30 + bob, BLUSH if ch.expr in ("shy", "cheerful", "cat_smile") else BLUSH_SOFT)
        if ch.expr in ("cheerful", "confident", "playful_fang", "cat_smile", "serene", "dreamy"):
            cv.p(22, 31 + bob, lip_soft)
            cv.p(23, 30 + bob, mix(lip_soft, SKIN, 0.3))
        else:
            cv.hline(22, 23, 31 + bob, lip_soft)

        if ch.accessory == "glasses":
            frame = rgb("#324a72")
            cv.hline(21, 26, 23 + bob, frame)
            cv.hline(21, 26, 29 + bob, frame)
            cv.vline(21, 24 + bob, 28 + bob, frame)
            cv.vline(26, 24 + bob, 28 + bob, frame)
            cv.hline(27, 32, 25 + bob, frame)


# ============================================================================
# BODY, LEGS, SHOES, DISTINCT OUTFIT SILHOUETTES & PROPS
# ============================================================================

def draw_legs_and_shoes(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    s_hi, s_base, s_mid, s_deep, _ = ramp(rgb(ch.shoes))
    sock = rgb(ch.socks)
    sock_sh = mix(sock, (140, 130, 168, 255), 0.25)

    if facing in ("down", "up"):
        # Left & right leg with crisp walking height & depth offset!
        l_dy = -2 if step == -1 else (1 if step == 1 else 0)
        r_dy = 1 if step == -1 else (-2 if step == 1 else 0)
        l_col = sock_sh if step == 1 else sock
        r_col = sock_sh if step == -1 else sock

        # Left leg (x=27..30)
        cv.rect(27, 54 + bob + l_dy, 3, 4, l_col)
        cv.vline(27, 54 + bob + l_dy, 57 + bob + l_dy, sock_sh)
        # Left shoe
        sy = 58 + bob + l_dy
        cv.rect(26, sy, 5, 3, s_base)
        cv.hline(27, 29, sy, s_hi)
        cv.hline(26, 30, sy + 2, s_deep)

        # Right leg (x=34..36)
        cv.rect(34, 54 + bob + r_dy, 3, 4, r_col)
        cv.vline(36, 54 + bob + r_dy, 57 + bob + r_dy, sock_sh)
        # Right shoe
        sy = 58 + bob + r_dy
        cv.rect(33, sy, 5, 3, s_base)
        cv.hline(34, 36, sy, s_hi)
        cv.hline(33, 37, sy + 2, s_deep)
    else:
        # Side profile: true diagonal walking stride (far leg dark-shaded behind, near leg crisp front!)
        if step == 0:
            # Standing neat
            cv.rect(30, 54 + bob, 4, 4, sock)
            cv.vline(33, 54 + bob, 57 + bob, sock_sh)
            cv.rect(28, 58 + bob, 6, 3, s_base)
            cv.hline(29, 32, 58 + bob, s_hi)
            cv.hline(28, 33, 60 + bob, s_deep)
        else:
            # Diagonal stride!
            front_x = 26 if step == -1 else 34
            back_x = 34 if step == -1 else 26
            # Far/back leg
            cv.rect(back_x, 54 + bob, 3, 4, sock_sh)
            cv.rect(back_x - 1, 58 + bob - 1, 5, 3, s_deep)
            # Near/front leg
            cv.rect(front_x, 54 + bob, 4, 4, sock)
            cv.rect(front_x - 2, 58 + bob, 6, 3, s_base)
            cv.hline(front_x - 1, front_x + 2, 58 + bob, s_hi)
            cv.hline(front_x - 2, front_x + 3, 60 + bob, s_deep)


def draw_body_and_outfit(cv: Canvas, ch: TouhouChar, facing: str, step: int, bob: int) -> None:
    t_hi, t_base, t_mid, t_deep, t_line = ramp(rgb(ch.top))
    sk_hi, sk_base, sk_mid, sk_deep, sk_line = ramp(rgb(ch.skirt))
    a_hi, a_base, a_mid, a_deep, _ = ramp(rgb(ch.accent))
    sway = step

    if facing in ("down", "up"):
        # === FLARED SKIRT / HAKAMA / KIMONO LOWER BODY (y=46..56) ===
        if ch.outfit == "scholar_robe":
            # Rinnosuke's straight traditional tailored Kourindou trousers/robe
            for y in range(46 + bob, 56 + bob):
                w = 8 + (y - (46 + bob)) // 5
                cv.hline(32 - w, 32 + w, y, sk_base)
                cv.vline(32 - w, y, y, sk_deep)
                cv.vline(32 + w, y, y, sk_deep)
                cv.p(32, y, sk_deep)
        elif ch.outfit == "suspenders":
            # Mokou's puffy flared crimson hakama-trousers with talisman ribbons
            for y in range(46 + bob, 56 + bob):
                w = 8 + (y - (46 + bob)) // 3
                cv.hline(32 - w, 32 + w, y, sk_base)
                cv.hline(32 - w + 2, 32 - 2, y, sk_hi if y < 50 + bob else sk_base)
                cv.p(32, y, sk_deep)
                cv.p(32 - w, y, sk_mid)
                cv.p(32 + w, y, sk_mid)
            # Crisp white ofuda talisman fluttering on right hip
            if facing == "down":
                cv.rect(38, 48 + bob, 3, 5, WHITE_HI)
                cv.p(39, 50 + bob, rgb("#e03030"))
        else:
            # Pleated flared anime skirt / Victorian dress / miko hakama
            flare_extra = 2 if ch.outfit in ("victorian", "witch", "pinafore") else 0
            for i in range(10):
                y = 46 + bob + i
                w = 7 + i // 2 + (flare_extra if i > 4 else 0)
                sh = sway if i > 5 else 0
                cv.hline(32 - w + sh, 32 + w + sh, y, sk_base)
                # Left sunlight highlight + crisp vertical anime skirt pleat folds!
                cv.hline(32 - w + 2 + sh, 32 - w + 4 + sh, y, sk_hi)
                for px_off in (-5, -1, 3, 6):
                    if abs(px_off) < w - 1:
                        cv.p(32 + px_off + sh, y, sk_mid if i < 6 else sk_deep)
                cv.p(32 - w + sh, y, sk_mid)
                cv.p(32 + w + sh, y, sk_deep)
            # Scalloped white lace petticoat hem (for dresses/aprons/miko/pinafore)
            if ch.outfit in ("victorian", "witch", "pinafore", "miko", "blazer"):
                y_hem = 55 + bob
                for x in range(21 + sway, 44 + sway, 2):
                    cv.p(x, y_hem, WHITE_HI)
                    cv.p(x + 1, y_hem, WHITE_SHADE)
                    if ch.outfit in ("victorian", "witch"):
                        cv.p(x, y_hem + 1, WHITE)

        # === UPPER TORSO / BODICE (y=38..47) ===
        for i in range(9):
            y = 38 + bob + i
            w = 6 + (1 if i < 3 else 0)
            cv.hline(32 - w, 32 + w, y, t_base)
            cv.hline(32 - w + 1, 32 - w + 3, y, t_hi)
            cv.p(32 + w, y, t_mid)
            cv.p(32 + w - 1, y, t_mid)

        # Crisp white collar / neckline details
        if facing == "down":
            cv.hline(29, 35, 38 + bob, WHITE_HI)
            cv.hline(30, 34, 39 + bob, WHITE)
            if ch.outfit == "miko":
                # Miko V-neck & golden/colored collar trim
                cv.line(28, 38 + bob, 32, 42 + bob, WHITE_HI)
                cv.line(36, 38 + bob, 32, 42 + bob, WHITE_HI)
                cv.rect(31, 42 + bob, 2, 2, a_base)
            elif ch.outfit == "kimono":
                # Overlapping traditional kimono Y-collar + golden obi sash!
                cv.line(27, 38 + bob, 33, 44 + bob, WHITE_HI)
                cv.line(37, 38 + bob, 32, 43 + bob, WHITE_SHADE)
                cv.rect(26, 44 + bob, 13, 3, a_base)
                cv.hline(26, 38, 44 + bob, a_hi)
                cv.hline(26, 38, 46 + bob, a_mid)
                cv.rect(31, 44 + bob, 3, 3, GOLD if ch.id != "eirin" else WHITE_HI)
            elif ch.outfit == "qipao":
                # Meiling's golden frog-button qipao collar & sash
                cv.hline(29, 35, 38 + bob, GOLD)
                cv.vline(32, 39 + bob, 44 + bob, GOLD)
                cv.rect(26, 44 + bob, 13, 3, GOLD)
                cv.hline(26, 38, 46 + bob, GOLD_SHADE)
            elif ch.outfit == "blazer":
                # Crisp tailored blazer lapels + white shirt triangle
                cv.rect(30, 39 + bob, 4, 5, WHITE_HI)
                cv.line(28, 39 + bob, 31, 44 + bob, t_deep)
                cv.line(36, 39 + bob, 33, 44 + bob, t_deep)
            elif ch.outfit == "suspenders":
                # Mokou's iconic crimson suspenders over white shirt
                cv.vline(28, 38 + bob, 46 + bob, a_base)
                cv.vline(29, 38 + bob, 46 + bob, a_mid)
                cv.vline(35, 38 + bob, 46 + bob, a_base)
                cv.vline(36, 38 + bob, 46 + bob, a_mid)
            elif ch.outfit == "overalls":
                # Nitori's kappa blue overalls + front tool pocket + golden buttons
                cv.rect(27, 41 + bob, 10, 6, sk_base)
                cv.rect(29, 43 + bob, 6, 3, sk_mid)
                cv.p(28, 41 + bob, GOLD_HI)
                cv.p(36, 41 + bob, GOLD_HI)
                cv.hline(26, 38, 46 + bob, a_base)
            elif ch.outfit == "victorian":
                # Ruffled high neckline + corset lacing / gold trim
                cv.hline(28, 36, 39 + bob, WHITE_HI)
                cv.hline(29, 35, 40 + bob, WHITE_SHADE)
                cv.vline(32, 41 + bob, 46 + bob, t_mid)
                cv.p(32, 42 + bob, GOLD)
                cv.p(32, 44 + bob, GOLD)
            elif ch.outfit == "pinafore":
                # Crisp white ruffled blouse under colored pinafore dress
                cv.rect(29, 39 + bob, 6, 3, WHITE_HI)
                cv.p(31, 43 + bob, GOLD_HI)
                cv.p(33, 43 + bob, GOLD_HI)
        else:
            # Back waist sash / bow tie!
            cv.hline(26, 38, 45 + bob, a_base)
            cv.hline(26, 38, 46 + bob, a_mid)
            if ch.outfit in ("victorian", "witch", "miko", "pinafore", "kimono"):
                # Cute back waist bow!
                cv.ellipse(30, 46 + bob, 2.5, 1.8, a_base)
                cv.ellipse(34, 46 + bob, 2.5, 1.8, a_base)
                cv.p(32, 46 + bob, a_hi)

        # === ACCESSORIES OVER TORSO ===
        if ch.accessory == "apron" and facing == "down":
            # Crisp frilled white waist apron (Marisa, Sakuya, Kosuzu, Mystia)
            for i in range(9):
                w = 5 + i // 3
                cv.hline(32 - w + sway // 2, 32 + w + sway // 2, 46 + bob + i, WHITE_HI if i < 6 else WHITE)
                cv.p(32 - w + sway // 2, 46 + bob + i, WHITE_SHADE)
                cv.p(32 + w + sway // 2, 46 + bob + i, WHITE_SHADE)
            cv.hline(27, 37, 45 + bob, WHITE_SHADE)
        elif ch.accessory == "tabard":
            # Yukari / Ran signature embroidered central tabard with gold trim!
            for i in range(13):
                y = 40 + bob + i
                w = 4 if i < 6 else 5
                cv.hline(32 - w, 32 + w, y, sk_base)
                cv.p(32 - w, y, GOLD)
                cv.p(32 + w, y, GOLD)
            cv.hline(27, 37, 52 + bob, GOLD)
            if facing == "down":
                # Tiny Yin-Yang / gap emblem on chest
                cv.rect(31, 43 + bob, 3, 3, a_base)
                cv.p(32, 44 + bob, GOLD_HI)
        elif ch.accessory in ("tie", "ascot", "bow_collar") and facing == "down":
            if ch.accessory == "tie":
                cv.vline(32, 40 + bob, 45 + bob, a_base)
                cv.p(32, 40 + bob, a_hi)
                cv.p(32, 45 + bob, a_deep)
            elif ch.accessory == "ascot":
                cv.rect(31, 40 + bob, 3, 4, a_base)
                cv.p(32, 40 + bob, a_hi)
            else:
                cv.hline(29, 35, 40 + bob, a_base)
                cv.p(32, 40 + bob, a_hi)
                cv.p(30, 41 + bob, a_mid)
                cv.p(34, 41 + bob, a_mid)
        elif ch.accessory == "third_eye" and facing == "down":
            # Koishi's iconic closed crimson Third Eye + looping dark cords!
            cord = rgb("#24222c")
            cv.line(27, 41 + bob, 31, 45 + bob, cord)
            cv.line(37, 41 + bob, 33, 45 + bob, cord)
            cv.line(32, 48 + bob, 26, 52 + bob, cord)
            cv.line(32, 48 + bob, 38, 52 + bob, cord)
            cv.ellipse(32, 46 + bob, 3.0, 2.4, rgb("#dc283c"))
            cv.hline(30, 34, 46 + bob, rgb("#48101c"))  # closed eye slit!
            cv.p(31, 45 + bob, rgb("#ff8896"))
        elif ch.accessory == "backpack" and facing == "up":
            # Nitori's iconic kappa explorer backpack!
            bp_hi, bp_base, bp_mid, bp_deep, _ = ramp(rgb("#367c4a"))
            cv.rect(25, 39 + bob, 14, 11, bp_base)
            cv.rect(26, 39 + bob, 12, 3, bp_hi)
            cv.hline(25, 38, 44 + bob, bp_deep)
            cv.rect(28, 42 + bob, 2, 3, GOLD)
            cv.rect(34, 42 + bob, 2, 3, GOLD)
        elif ch.accessory == "backpack" and facing == "down":
            # Explorer backpack straps over shoulders!
            cv.vline(27, 39 + bob, 46 + bob, rgb("#367c4a"))
            cv.vline(37, 39 + bob, 46 + bob, rgb("#367c4a"))

        # === SLEEVES & EXPRESSIVE SWINGING ARMS ===
        l_arm_dy = 1 if step == -1 else (-1 if step == 1 else 0)
        r_arm_dy = -1 if step == -1 else (1 if step == 1 else 0)
        wide_sleeve = ch.outfit in ("miko", "kimono")
        puffy_sleeve = ch.outfit in ("victorian", "witch", "pinafore")
        sleeve_col = WHITE_HI if ch.id in ("reimu", "marisa", "sakuya", "cirno", "chen") else t_base
        sl_hi, sl_base, sl_mid, sl_deep, _ = ramp(sleeve_col)

        for side, ady in ((-1, l_arm_dy), (1, r_arm_dy)):
            ax = 23 if side == -1 else 39
            if wide_sleeve:
                # Billowing miko / kimono furisode sleeves!
                for dy in range(9):
                    w = 3 + dy // 3
                    sx = (25 - w) if side == -1 else 39
                    cv.hline(sx, sx + w, 39 + bob + dy + ady, sl_base if dy < 6 else sl_mid)
                    if dy == 8:
                        cv.hline(sx, sx + w, 39 + bob + dy + ady, a_base if ch.id == "reimu" else t_base)
                # Little hand peeking below sleeve
                hx = 23 if side == -1 else 40
                cv.rect(hx, 48 + bob + ady, 2, 2, SKIN)
            elif puffy_sleeve:
                # Cute Victorian puffed upper sleeve + sleek cuff + hand
                cv.ellipse(ax + (1 if side == -1 else 1), 41 + bob + ady, 3.0, 2.8, sl_base)
                cv.p(ax + 1, 39 + bob + ady, sl_hi)
                cv.rect(ax, 44 + bob + ady, 3, 3, sl_mid)
                cv.hline(ax, ax + 2, 46 + bob + ady, WHITE_HI)
                cv.rect(ax, 47 + bob + ady, 3, 2, SKIN)
            else:
                # Tailored sleeve + cute hand
                cv.rect(ax, 39 + bob + ady, 3, 8, sl_base)
                cv.vline(ax + (0 if side == -1 else 2), 39 + bob + ady, 46 + bob + ady, sl_hi if side == -1 else sl_mid)
                cv.rect(ax, 47 + bob + ady, 3, 2, SKIN)

        # === SIGNATURE HANDHELD / FLOATING PROPS ===
        if ch.accessory == "gohei" and facing == "down":
            # Reimu's iconic wooden Gohei purification wand with white zigzag shide paper!
            gx = 44
            cv.vline(gx, 32 + bob + r_arm_dy, 49 + bob + r_arm_dy, rgb("#8e5430"))
            cv.vline(gx + 1, 33 + bob + r_arm_dy, 49 + bob + r_arm_dy, rgb("#b87444"))
            # White zigzag shide paper streamers fluttering off wand!
            for dy in range(9):
                zig = (dy // 2) % 2
                cv.hline(gx - 2 + zig, gx + 2 + zig, 30 + bob + r_arm_dy + dy, WHITE_HI if dy % 2 == 0 else WHITE_SHADE)
        elif ch.accessory == "doll" and facing == "down":
            # Alice's tiny blonde Shanghai doll floating/held at her side!
            dx, dy = 45, 43 + bob + r_arm_dy
            cv.ellipse(dx, dy, 2.5, 2.5, rgb("#f8de6e"))
            cv.p(dx, dy, SKIN)
            cv.rect(dx - 2, dy + 2, 4, 4, rgb("#3a6ebc"))
            cv.hline(dx - 2, dx + 1, dy - 2, rgb("#e23644"))
        elif ch.accessory == "myon":
            # Youmu's adorable floating white Myon half-phantom wisp!
            mx = 48 if facing == "down" else 16
            my = 38 + bob + (-1 if step == -1 else 1)
            cv.ellipse(mx, my, 4.2, 3.6, WHITE_HI)
            cv.ellipse(mx + 1, my + 1, 2.8, 2.0, WHITE_SHADE)
            # Tapered phantom tail wisp
            for i in range(6):
                cv.hline(mx + 2 + i // 2, mx + 3 + i // 2, my - 2 - i, WHITE_HI if i < 3 else WHITE_SHADE)

    elif facing == "left":
        # === SIDE PROFILE BODY, FLARED SKIRT & SWINGING ARM ===
        # Flared A-line skirt
        for i in range(10):
            y = 46 + bob + i
            w_f = 5 + i // 2
            w_b = 6 + i // 2
            sh = sway if i > 5 else 0
            cv.hline(31 - w_f + sh, 31 + w_b + sh, y, sk_base)
            cv.hline(31 - w_f + sh, 31 - w_f + 2 + sh, y, sk_hi)
            cv.p(31 + w_b + sh, y, sk_deep)
            cv.p(31 + sh, y, sk_mid)
        if ch.outfit in ("victorian", "witch", "pinafore", "miko", "blazer"):
            for x in range(22 + sway, 41 + sway, 2):
                cv.p(x, 55 + bob, WHITE_HI)
                cv.p(x + 1, 55 + bob, WHITE_SHADE)

        # Torso profile
        for i in range(9):
            y = 38 + bob + i
            cv.hline(26, 36, y, t_base)
            cv.hline(26, 28, y, t_hi)
            cv.p(36, y, t_mid)
        # Collar & waist sash
        cv.hline(26, 33, 38 + bob, WHITE_HI)
        cv.hline(26, 36, 45 + bob, a_base)
        if ch.accessory == "apron":
            for i in range(8):
                cv.hline(23 - i // 3, 28, 46 + bob + i, WHITE_HI)
        elif ch.accessory == "backpack":
            cv.rect(36, 39 + bob, 6, 10, rgb("#367c4a"))
            cv.rect(37, 39 + bob, 4, 3, rgb("#54a868"))
            cv.rect(38, 43 + bob, 2, 2, GOLD)

        # Swinging near arm
        sleeve_col = WHITE_HI if ch.id in ("reimu", "marisa", "sakuya", "cirno", "chen") else t_base
        sl_hi, sl_base, sl_mid, _, _ = ramp(sleeve_col)
        arm_swing = step * 3
        for dy in range(8):
            ax = 30 + (arm_swing * dy) // 7
            cv.hline(ax - 1, ax + 2, 39 + bob + dy, sl_base)
            cv.p(ax - 1, 39 + bob + dy, sl_hi)
            cv.p(ax + 2, 39 + bob + dy, sl_mid)
        hx = 30 + arm_swing
        cv.rect(hx - 1, 47 + bob, 3, 2, SKIN)

        # Profile props
        if ch.accessory == "gohei":
            gx = hx - 2
            cv.vline(gx, 32 + bob, 48 + bob, rgb("#8e5430"))
            for dy in range(8):
                cv.hline(gx - 2, gx + 1, 30 + bob + dy, WHITE_HI if dy % 2 == 0 else WHITE_SHADE)
        elif ch.accessory == "myon":
            mx, my = 46, 38 + bob + (-1 if step == -1 else 1)
            cv.ellipse(mx, my, 4.0, 3.2, WHITE_HI)
            cv.ellipse(mx + 1, my + 1, 2.5, 1.8, WHITE_SHADE)


# ============================================================================
# FULL FRAME COMPOSITOR & SHEET GENERATOR
# ============================================================================

def render_frame(ch: TouhouChar, facing: str, col: int) -> Image.Image:
    """Render one 64x64 frame. col: 0=left stride, 1=idle, 2=right stride."""
    # Render Right by mirroring Left horizontally (keeps 100% anatomical consistency)
    if facing == "right":
        return render_frame(ch, "left", 2 - col).transpose(Image.FLIP_LEFT_RIGHT)

    step = -1 if col == 0 else (1 if col == 2 else 0)
    bob = -1 if step != 0 else 0

    cv = Canvas(FRAME_W, FRAME_H)

    # Layer 1: Wings & tails behind character (for down & left)
    if facing in ("down", "left"):
        draw_wings(cv, ch, facing, step, bob, behind=True)
        draw_tails(cv, ch, facing, step, bob)

    # Layer 2: Back hair curtain (behind shoulders/torso)
    if facing in ("down", "left"):
        draw_hair_back(cv, ch, facing, step, bob)

    # Layer 3: Legs & shoes
    draw_legs_and_shoes(cv, ch, facing, step, bob)

    # Layer 4: Body, skirt, torso, sleeves & handheld props
    draw_body_and_outfit(cv, ch, facing, step, bob)

    # Layer 5: Head & expressive anime face
    draw_head_and_face(cv, ch, facing, bob)

    # Layer 6: Front hair crown, bangs, sidelocks (or full back hair for 'up')
    draw_hair_front_and_crown(cv, ch, facing, step, bob)

    # Layer 7: Headwear & Ears (fox/cat ears pop crisply above mob caps!)
    if ch.ears == "rabbit":
        draw_ears(cv, ch, facing, bob)
        draw_hat(cv, ch, facing, step, bob)
    else:
        draw_hat(cv, ch, facing, step, bob)
        draw_ears(cv, ch, facing, bob)

    # Layer 8: Wings & tails in front of back-body on 'up' facing
    if facing == "up":
        draw_tails(cv, ch, facing, step, bob)
        draw_wings(cv, ch, facing, step, bob, behind=False)

    # Final pass: Crisp 1px hue-tinted exterior anime sel-out!
    cv.apply_sel_out()
    return cv.img


def generate_sheet(ch: TouhouChar) -> Image.Image:
    sheet = Image.new("RGBA", (FRAME_W * 3, FRAME_H * 4), (0, 0, 0, 0))
    rows = ["down", "left", "right", "up"]
    for r, facing in enumerate(rows):
        for c in range(3):
            frame = render_frame(ch, facing, c)
            sheet.paste(frame, (c * FRAME_W, r * FRAME_H))
    return sheet


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    QA_OUT.parent.mkdir(parents=True, exist_ok=True)

    sheets: list[tuple[TouhouChar, Image.Image]] = []
    for ch in ROSTER:
        sheet = generate_sheet(ch)
        out_path = OUT_DIR / f"{ch.id}.png"
        sheet.save(out_path)
        sheets.append((ch, sheet))

    # --- QA 1: 28-character 2x zoomed front-idle contact sheet ---
    cols, scale = 7, 2
    rows_n = (len(sheets) + cols - 1) // cols
    cell = FRAME_W * scale
    pad = 8
    qa = Image.new("RGBA", (cols * (cell + pad) + pad, rows_n * (cell + pad) + pad), (244, 240, 232, 255))
    for i, (_ch, sheet) in enumerate(sheets):
        frame = sheet.crop((FRAME_W, 0, FRAME_W * 2, FRAME_H)).resize((cell, cell), Image.NEAREST)
        cx = pad + (i % cols) * (cell + pad)
        cy = pad + (i // cols) * (cell + pad)
        qa.paste(frame, (cx, cy), frame)
    qa.save(QA_OUT)

    # --- QA 2: 8-faculty 4-direction 2x zoomed turnaround ---
    qa4 = Image.new("RGBA", (4 * (cell + pad) + pad, 8 * (cell + pad) + pad), (244, 240, 232, 255))
    for r_idx, (_ch, sheet) in enumerate(sheets[:8]):
        for d_idx in range(4):
            frame = sheet.crop((FRAME_W, d_idx * FRAME_H, FRAME_W * 2, (d_idx + 1) * FRAME_H)).resize((cell, cell), Image.NEAREST)
            qa4.paste(frame, (pad + d_idx * (cell + pad), pad + r_idx * (cell + pad)), frame)
    qa4.save(QA_4DIR_OUT)

    # --- QA 3: 4 iconic characters x 3-frame walk strip (Down + Left) ---
    walk_ids = {"reimu", "marisa", "flandre", "youmu"}
    walk_sheets = [(c, s) for c, s in sheets if c.id in walk_ids]
    qaw = Image.new("RGBA", (6 * (cell + pad) + pad, len(walk_sheets) * (cell + pad) + pad), (244, 240, 232, 255))
    for r_idx, (_ch, sheet) in enumerate(walk_sheets):
        for c_idx in range(3):
            fd = sheet.crop((c_idx * FRAME_W, 0, (c_idx + 1) * FRAME_W, FRAME_H)).resize((cell, cell), Image.NEAREST)
            fl = sheet.crop((c_idx * FRAME_W, FRAME_H, (c_idx + 1) * FRAME_W, FRAME_H * 2)).resize((cell, cell), Image.NEAREST)
            qaw.paste(fd, (pad + c_idx * (cell + pad), pad + r_idx * (cell + pad)), fd)
            qaw.paste(fl, (pad + (c_idx + 3) * (cell + pad), pad + r_idx * (cell + pad)), fl)
    qaw.save(QA_WALK_OUT)

    print(f"Generated {len(sheets)} 64x64 HD Touhou character sheets (192x256 each) in {OUT_DIR}")


if __name__ == "__main__":
    if "--force" not in sys.argv[1:]:
        sys.exit("This would replace all 28 character sheets with their first drafts. Pass --force if that is what you want.")
    main()
