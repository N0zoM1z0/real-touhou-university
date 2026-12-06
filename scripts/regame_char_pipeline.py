#!/usr/bin/env python3
"""
Reusable 16-bit pixel-art sprite post-processing & atlas CLI for Boston & MIT Town (regame/).

Supports:
  - prop / cut:   Single outdoor 3/4 building/prop or flat-orthogonal interior prop
                  (edge flood-fill bg removal, optional trapped white-hole cleanup for stool/table legs,
                   BOX or NEAREST scaling, MEDIANCUT quantization, optional 1px #120c0a outline)
  - grid2x2:      2x2 prop sheet slicer
  - character:    96x128 (3x4, 32x32/frame) Simile-style walk-cycle character sprite sheet
                  (per-cell flood-fill, BOX downsample to 30px height, y=31 feet pin,
                   optional Row 2 <-> Row 1 mirror, 48-color MEDIANCUT, crisp 1px #120c0a outline)
  - pack-atlas:   Update or append sprites into a lossless WebP atlas + JSON manifest
  - qa-sheet:     Render an Nx nearest-neighbor contact sheet on dark slate for visual QA

Examples:
  python3 scripts/sprite_pipeline.py prop assets_raw/stool_raw.png public/content/sprites/interiors/stool.png --max-w 32 --max-h 32 --clean-holes --outline
  python3 scripts/sprite_pipeline.py character assets_raw/will_raw.png public/content/sprites/characters/will_janitor.png --mirror-right-to-left
  python3 scripts/sprite_pipeline.py pack-atlas public/content/world/boston_atlas.webp public/content/world/boston_atlas.json --sprite characters/will_janitor.png=public/content/sprites/characters/will_janitor.png
  python3 scripts/sprite_pipeline.py qa-sheet assets_raw/qa/check.png --scale 4 public/content/sprites/characters/will_janitor.png
"""

import argparse
from collections import deque
import json
from pathlib import Path
from PIL import Image, ImageDraw

OUTLINE_RGBA = (18, 12, 10, 255)  # #120c0a warm dark brown-black


def flood_remove_white(im: Image.Image, thresh: int = 235) -> Image.Image:
    """Remove solid white/near-white background connected to outer edges (preserves interior whites)."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def is_bg(r: int, g: int, b: int, a: int) -> bool:
        return a == 0 or (r >= thresh and g >= thresh and b >= thresh)

    def seed(x: int, y: int) -> None:
        idx = y * w + x
        if visited[idx]:
            return
        if is_bg(*px[x, y]):
            visited[idx] = 1
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        cx, cy = q.popleft()
        px[cx, cy] = (0, 0, 0, 0)
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx] and is_bg(*px[nx, ny]):
                    visited[idx] = 1
                    q.append((nx, ny))
    return im


def clean_trapped_white_holes(im: Image.Image, thresh: int = 244, min_area: int = 6) -> Image.Image:
    """Remove pure-white enclosed regions (e.g., gaps between chair/table/stool legs)."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    visited = bytearray(w * h)

    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if visited[idx]:
                continue
            r, g, b, a = px[x, y]
            if a > 0 and r >= thresh and g >= thresh and b >= thresh:
                comp: list[tuple[int, int]] = []
                q: deque[tuple[int, int]] = deque([(x, y)])
                visited[idx] = 1
                while q:
                    cx, cy = q.popleft()
                    comp.append((cx, cy))
                    for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                        if 0 <= nx < w and 0 <= ny < h:
                            nidx = ny * w + nx
                            if not visited[nidx]:
                                nr, ng, nb, na = px[nx, ny]
                                if na > 0 and nr >= thresh and ng >= thresh and nb >= thresh:
                                    visited[nidx] = 1
                                    q.append((nx, ny))
                if len(comp) >= min_area:
                    for cx, cy in comp:
                        px[cx, cy] = (0, 0, 0, 0)
    return im


def quantize_binary_alpha(im: Image.Image, colors: int = 28, alpha_cut: int = 128) -> Image.Image:
    """Quantize opaque pixels via MEDIANCUT (no dither) and enforce strict 0/255 alpha."""
    im = im.convert("RGBA")
    w, h = im.size
    alpha = im.getchannel("A")
    rgb = (
        im.convert("RGB")
        .quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        .convert("RGBA")
    )
    r_px, a_px = rgb.load(), alpha.load()
    for y in range(h):
        for x in range(w):
            if a_px[x, y] < alpha_cut:
                r_px[x, y] = (0, 0, 0, 0)
            else:
                r, g, b, _ = r_px[x, y]
                r_px[x, y] = (r, g, b, 255)
    return rgb


def stamp_outer_outline(im: Image.Image, color: tuple[int, int, int, int] = OUTLINE_RGBA) -> Image.Image:
    """Stamp a crisp 1px dark outer outline on opaque pixels adjacent to transparency."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    edge_pixels: list[tuple[int, int]] = []
    for y in range(h):
        for x in range(w):
            if px[x, y][3] == 0:
                continue
            is_edge = False
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if nx < 0 or nx >= w or ny < 0 or ny >= h or px[nx, ny][3] == 0:
                    is_edge = True
                    break
            if is_edge:
                edge_pixels.append((x, y))
    for x, y in edge_pixels:
        px[x, y] = color
    return im


def process_image(
    im: Image.Image,
    max_w: int,
    max_h: int,
    colors: int = 26,
    thresh: int = 238,
    resample: Image.Resampling = Image.Resampling.BOX,
    clean_holes: bool = False,
    outline: bool = False,
) -> Image.Image:
    im = flood_remove_white(im, thresh=thresh)
    if clean_holes:
        im = clean_trapped_white_holes(im)
    bbox = im.getbbox()
    if not bbox:
        raise RuntimeError("Sprite is completely transparent after background removal")
    im = im.crop(bbox)
    w, h = im.size
    scale = min(max_w / w, max_h / h)
    nw, nh = max(8, round(w * scale)), max(8, round(h * scale))
    im = im.resize((nw, nh), resample)
    im = quantize_binary_alpha(im, colors=colors, alpha_cut=135)
    if outline:
        im = stamp_outer_outline(im)
    return im


def keep_main_components(im: Image.Image, min_ratio: float = 0.08) -> Image.Image:
    """Drop tiny stray slivers at cell borders (e.g., cap brim bleeding from adjacent grid row)."""
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    visited = bytearray(w * h)
    comps: list[list[tuple[int, int]]] = []
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if visited[idx] or px[x, y][3] == 0:
                continue
            comp: list[tuple[int, int]] = []
            q: deque[tuple[int, int]] = deque([(x, y)])
            visited[idx] = 1
            while q:
                cx, cy = q.popleft()
                comp.append((cx, cy))
                for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                    if 0 <= nx < w and 0 <= ny < h:
                        nidx = ny * w + nx
                        if not visited[nidx] and px[nx, ny][3] > 0:
                            visited[nidx] = 1
                            q.append((nx, ny))
            comps.append(comp)
    if len(comps) <= 1:
        return im
    max_len = max(len(c) for c in comps)
    for comp in comps:
        if len(comp) < max_len * min_ratio:
            for cx, cy in comp:
                px[cx, cy] = (0, 0, 0, 0)
    return im


def process_character_sheet(
    src: Image.Image,
    thresh: int = 230,
    target_h: int = 30,
    colors: int = 48,
    mirror_r2_to_r1: bool = False,
    mirror_r1_to_r2: bool = False,
    outline: bool = True,
) -> Image.Image:
    """Process a raw 3x4 AI character sheet into a crisp 96x128 (32x32/frame) Simile sheet."""
    src = src.convert("RGBA")
    sw, sh = src.size
    cw, ch = sw / 3.0, sh / 4.0
    sheet = Image.new("RGBA", (96, 128), (0, 0, 0, 0))

    for row in range(4):
        for col in range(3):
            cell = src.crop((round(col * cw), round(row * ch), round((col + 1) * cw), round((row + 1) * ch)))
            cell = flood_remove_white(cell, thresh=thresh)
            cell = keep_main_components(cell)
            bb = cell.getbbox()
            if not bb:
                continue
            cropped = cell.crop(bb)
            w, h = cropped.size
            scale = min(30 / w, target_h / h)
            nw, nh = max(8, round(w * scale)), max(8, round(h * scale))
            small = cropped.resize((nw, nh), Image.Resampling.BOX)
            # Binary alpha
            s_px = small.load()
            for y in range(nh):
                for x in range(nw):
                    r, g, b, a = s_px[x, y]
                    s_px[x, y] = (r, g, b, 255) if a >= 140 else (0, 0, 0, 0)
            frame = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
            ox = (32 - nw) // 2
            oy = 32 - nh  # feet pinned to y=31
            frame.paste(small, (ox, oy), small)
            sheet.paste(frame, (col * 32, row * 32))

    if mirror_r2_to_r1:
        for col in range(3):
            src_col = 2 - col
            f = sheet.crop((src_col * 32, 64, (src_col + 1) * 32, 96)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            sheet.paste(f, (col * 32, 32))
    elif mirror_r1_to_r2:
        for col in range(3):
            src_col = 2 - col
            f = sheet.crop((src_col * 32, 32, (src_col + 1) * 32, 64)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            sheet.paste(f, (col * 32, 64))

    sheet = quantize_binary_alpha(sheet, colors=colors, alpha_cut=128)
    if outline:
        for row in range(4):
            for col in range(3):
                cell = sheet.crop((col * 32, row * 32, (col + 1) * 32, (row + 1) * 32))
                cell = stamp_outer_outline(cell)
                sheet.paste(cell, (col * 32, row * 32))
    return sheet


def pack_atlas(atlas_webp: Path, atlas_json: Path, sprite_specs: list[str], pad: int = 2) -> None:
    """Update existing rects in-place (if same size) or shelf-append new sprites into lossless WebP."""
    im = Image.open(atlas_webp).convert("RGBA")
    manifest = json.loads(atlas_json.read_text())
    sprites_map: dict[str, list[int]] = manifest["sprites"] if "sprites" in manifest else manifest

    to_append: list[tuple[str, Image.Image]] = []
    for spec in sprite_specs:
        if "=" not in spec:
            raise ValueError(f"Expected key=path, got: {spec}")
        key, path_str = spec.split("=", 1)
        sp = Image.open(path_str).convert("RGBA")
        sw, sh = sp.size
        if key in sprites_map and sprites_map[key][2] == sw and sprites_map[key][3] == sh:
            x, y, _, _ = sprites_map[key]
            # Clear rect then paste cleanly
            im.paste(Image.new("RGBA", (sw, sh), (0, 0, 0, 0)), (x, y))
            im.paste(sp, (x, y))
            print(f"Updated in-place: {key} at ({x}, {y}, {sw}, {sh})")
        else:
            to_append.append((key, sp))

    if to_append:
        aw, ah = im.size
        cur_x = pad
        cur_y = ah + pad
        row_h = 0
        placements: list[tuple[str, Image.Image, int, int]] = []
        for key, sp in to_append:
            sw, sh = sp.size
            if cur_x + sw + pad > aw:
                cur_x = pad
                cur_y += row_h + pad
                row_h = 0
            placements.append((key, sp, cur_x, cur_y))
            cur_x += sw + pad
            row_h = max(row_h, sh)
        new_h = cur_y + row_h + pad
        expanded = Image.new("RGBA", (aw, new_h), (0, 0, 0, 0))
        expanded.paste(im, (0, 0))
        for key, sp, x, y in placements:
            expanded.paste(sp, (x, y))
            sprites_map[key] = [x, y, sp.size[0], sp.size[1]]
            print(f"Appended: {key} at ({x}, {y}, {sp.size[0]}, {sp.size[1]})")
        im = expanded
        if "height" in manifest:
            manifest["height"] = new_h

    im.save(atlas_webp, format="WEBP", lossless=True, quality=100, method=6)
    atlas_json.write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Saved {atlas_webp} ({im.size[0]}x{im.size[1]}, {atlas_webp.stat().st_size // 1024} KB)")


def validate_character_sheet(path: Path) -> list[str]:
    """Check 96x128 character sheet invariants: grid, feet pin, side-facing, feet-together C1 idle, crisp eyes."""
    issues: list[str] = []
    im = Image.open(path).convert("RGBA")
    if im.size != (96, 128):
        return [f"size={im.size}, expected (96, 128)"]

    def cell(c: int, r: int) -> Image.Image:
        return im.crop((c * 32, r * 32, (c + 1) * 32, (r + 1) * 32))

    # 1. All 12 cells non-empty & feet pinned to y=30..31
    for r in range(4):
        for c in range(3):
            bb = cell(c, r).getbbox()
            if not bb:
                issues.append(f"r{r}c{c}: empty frame")
            elif bb[3] < 30:
                issues.append(f"r{r}c{c}: feet floating at y={bb[3]-1} (expected 30..31)")

    # 2. Catch Seedream front-facing Row 1 Col 1 quirk (high symmetry or near-identical to Row 0 Col 1)
    r0c1 = cell(1, 0)
    r1c1 = cell(1, 1)
    same_px = 0
    opaque_px = 0
    for y in range(6, 26):
        for x in range(8, 24):
            p0 = r0c1.getpixel((x, y))
            p1 = r1c1.getpixel((x, y))
            if p0[3] > 0 or p1[3] > 0:
                opaque_px += 1
                if abs(p0[0] - p1[0]) + abs(p0[1] - p1[1]) + abs(p0[2] - p1[2]) < 45 and (p0[3] > 0) == (p1[3] > 0):
                    same_px += 1
    if opaque_px > 0 and same_px / opaque_px > 0.78:
        issues.append(f"r1c1 looks front-facing ({same_px/opaque_px:.0%} identical to r0c1) — use --mirror-right-to-left")

    # 3. Walk-cycle feet-together C1 idle vs C0/C2 stride width check on Row 1 & Row 2 (y=26..31)
    for r, label in ((1, "Left"), (2, "Right")):
        widths = []
        for c in range(3):
            legs = cell(c, r).crop((0, 26, 32, 32))
            bb = legs.getbbox()
            widths.append((bb[2] - bb[0]) if bb else 0)
        # Idle (c=1) should be noticeably narrower than the wider stride frame (or <= 9px)
        max_stride = max(widths[0], widths[2])
        if widths[1] > 9 and widths[1] >= max_stride - 1:
            issues.append(f"r{r}({label}) split-legged C1 idle: leg widths C0={widths[0]} C1={widths[1]} C2={widths[2]}")

    # 4. Crisp near-black eye check on Front Idle (r0c1, y=11..15, x=10..21)
    dark_eye_px = 0
    for y in range(11, 16):
        for x in range(10, 22):
            r_, g_, b_, a_ = r0c1.getpixel((x, y))
            if a_ > 0 and r_ < 35 and g_ < 35 and b_ < 35:
                dark_eye_px += 1
    if dark_eye_px < 4:
        issues.append(f"r0c1 muddy eyes: only {dark_eye_px} dark (<35) pixels in face region (need crisp 1x2 #0e0808 eyes)")

    return issues


def make_qa_sheet(out_path: Path, paths: list[Path], scale: int = 4, cols: int = 4) -> None:
    """Render an Nx nearest-neighbor contact sheet on dark slate for visual QA."""
    imgs = [(p.stem, Image.open(p).convert("RGBA")) for p in paths]
    cell_w = max(im.size[0] for _, im in imgs) * scale
    cell_h = max(im.size[1] for _, im in imgs) * scale
    pad = 16
    label_h = 18
    cols = min(cols, len(imgs))
    rows = (len(imgs) + cols - 1) // cols
    out = Image.new("RGBA", (cols * (cell_w + pad) + pad, rows * (cell_h + label_h + pad) + pad), (30, 34, 42, 255))
    draw = ImageDraw.Draw(out)

    for i, (name, im) in enumerate(imgs):
        r, c = divmod(i, cols)
        x0 = pad + c * (cell_w + pad)
        y0 = pad + r * (cell_h + label_h + pad)
        bg = Image.new("RGBA", (cell_w, cell_h), (52, 58, 70, 255))
        out.paste(bg, (x0, y0 + label_h))
        big = im.resize((im.size[0] * scale, im.size[1] * scale), Image.Resampling.NEAREST)
        out.paste(big, (x0 + (cell_w - big.size[0]) // 2, y0 + label_h + (cell_h - big.size[1]) // 2), big)
        draw.text((x0 + 2, y0 + 2), f"{name} ({im.size[0]}x{im.size[1]})", fill=(235, 240, 248, 255))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out.save(out_path)
    print(f"Saved QA sheet: {out_path} ({out.size[0]}x{out.size[1]})")


def main() -> None:
    p = argparse.ArgumentParser(description="16-bit pixel-art sprite & atlas pipeline for regame")
    sub = p.add_subparsers(dest="cmd", required=True)

    for cmd_name in ("cut", "prop"):
        c = sub.add_parser(cmd_name, help="Process a single outdoor/interior prop or building sprite")
        c.add_argument("src", type=Path)
        c.add_argument("dst", type=Path)
        c.add_argument("--max-w", type=int, default=64)
        c.add_argument("--max-h", type=int, default=64)
        c.add_argument("--colors", type=int, default=32)
        c.add_argument("--thresh", type=int, default=235)
        c.add_argument("--nearest", action="store_true", help="Use NEAREST instead of BOX downsampling")
        c.add_argument("--clean-holes", action="store_true", help="Remove trapped interior white holes (chair/table legs)")
        c.add_argument("--outline", action="store_true", help="Stamp crisp 1px #120c0a outer outline")

    g = sub.add_parser("grid2x2", help="Slice and quantize a 2x2 prop sheet")
    g.add_argument("src", type=Path)
    g.add_argument("out_dir", type=Path)
    g.add_argument("names", nargs=4, help="4 output filenames: top-left top-right bottom-left bottom-right")
    g.add_argument("--max-w", type=int, default=56)
    g.add_argument("--max-h", type=int, default=62)
    g.add_argument("--colors", type=int, default=24)
    g.add_argument("--thresh", type=int, default=236)

    ch = sub.add_parser("character", help="Process a 3x4 AI character sheet into a 96x128 Simile sprite sheet")
    ch.add_argument("src", type=Path)
    ch.add_argument("dst", type=Path)
    ch.add_argument("--thresh", type=int, default=230)
    ch.add_argument("--target-h", type=int, default=30)
    ch.add_argument("--colors", type=int, default=48)
    ch.add_argument("--mirror-right-to-left", action="store_true")
    ch.add_argument("--mirror-left-to-right", action="store_true")
    ch.add_argument("--no-outline", action="store_true")

    pk = sub.add_parser("pack-atlas", help="Update or append sprites into a lossless WebP atlas + JSON")
    pk.add_argument("atlas_webp", type=Path)
    pk.add_argument("atlas_json", type=Path)
    pk.add_argument("--sprite", action="append", required=True, help="key=path (repeatable)")
    pk.add_argument("--pad", type=int, default=2)

    qa = sub.add_parser("qa-sheet", help="Render an Nx nearest-neighbor QA contact sheet")
    qa.add_argument("out", type=Path)
    qa.add_argument("sprites", nargs="+", type=Path)
    qa.add_argument("--scale", type=int, default=4)
    qa.add_argument("--cols", type=int, default=4)

    val = sub.add_parser("validate", help="Validate 96x128 character sheets (walk-cycle, facing, eyes, feet)")
    val.add_argument("sprites", nargs="+", type=Path)

    args = p.parse_args()
    if args.cmd in ("cut", "prop"):
        args.dst.parent.mkdir(parents=True, exist_ok=True)
        resample = Image.Resampling.NEAREST if args.nearest else Image.Resampling.BOX
        out = process_image(
            Image.open(args.src),
            args.max_w,
            args.max_h,
            colors=args.colors,
            thresh=args.thresh,
            resample=resample,
            clean_holes=args.clean_holes,
            outline=args.outline,
        )
        out.save(args.dst, optimize=True)
        print(f"Saved {args.dst} ({out.size[0]}x{out.size[1]})")
    elif args.cmd == "grid2x2":
        args.out_dir.mkdir(parents=True, exist_ok=True)
        sheet = Image.open(args.src)
        sw, sh = sheet.size
        mx, my = sw // 2, sh // 2
        boxes = [(0, 0, mx, my), (mx, 0, sw, my), (0, my, mx, sh), (mx, my, sw, sh)]
        for name, box in zip(args.names, boxes):
            out = process_image(sheet.crop(box), args.max_w, args.max_h, args.colors, args.thresh, resample=Image.Resampling.NEAREST)
            dest = args.out_dir / name
            out.save(dest, optimize=True)
            print(f"Saved {dest} ({out.size[0]}x{out.size[1]})")
    elif args.cmd == "character":
        args.dst.parent.mkdir(parents=True, exist_ok=True)
        out = process_character_sheet(
            Image.open(args.src),
            thresh=args.thresh,
            target_h=args.target_h,
            colors=args.colors,
            mirror_r2_to_r1=args.mirror_right_to_left,
            mirror_r1_to_r2=args.mirror_left_to_right,
            outline=not args.no_outline,
        )
        out.save(args.dst, optimize=True)
        print(f"Saved {args.dst} ({out.size[0]}x{out.size[1]})")
    elif args.cmd == "pack-atlas":
        pack_atlas(args.atlas_webp, args.atlas_json, args.sprite, pad=args.pad)
    elif args.cmd == "qa-sheet":
        make_qa_sheet(args.out, args.sprites, scale=args.scale, cols=args.cols)
    elif args.cmd == "validate":
        failed = 0
        for sp in args.sprites:
            errs = validate_character_sheet(sp)
            if errs:
                failed += 1
                print(f"FAIL {sp.name}: " + "; ".join(errs))
            else:
                print(f"PASS {sp.name}")
        if failed:
            raise SystemExit(1)


if __name__ == "__main__":
    main()
