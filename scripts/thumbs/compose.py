#!/usr/bin/env python3
"""Turn a photo (or generated art) plus a hook and a real number into a loud 1600x900 thumbnail. Many layouts, so a listing never repeats.

    python3 -I scripts/thumbs/compose.py jobs.json OUT_DIR [--sheet sheet.png]      (needs Pillow)

jobs.json is a list, newest post first. Each job:
  {"name": "slug",                      output is OUT_DIR/<name>.jpg
   "art": "a.png"  or ["a.png","b.png"],  relative to jobs.json; "versus" needs two
   "hook": "FURNACES ARE LOSING",        2-6 words, curiosity, true
   "number": "48%",                      a figure the post states
   "sub": "of new U.S. houses had a heat pump in 2025",  short, plain, says what the number is
   "bars": [["2021", 389, "$389B"], ["2026", 1070, "$1.07T"]],   only for "bars"
   "labels": ["HEAT PUMP 48%", "FURNACE 49%"],                    only for "versus"
   "layout": "...", "theme": "...",      optional: omit and they rotate by position so neighbors always differ
   "index": 37}                          optional: global position in the archive, to keep rotating across batches
Text stays inside the middle 1380px: listing cards crop 16:9 to 16:10. Look at --sheet before committing.
"""
import argparse
import json
import math
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H, PAD = 1600, 900, 112
FONT_DIR = next((d for d in (Path(__file__).resolve().parent / "fonts", ROOT / "fonts") if d.is_dir()), ROOT / "fonts")
FONTS = {k: FONT_DIR / f"{k}.woff" for k in ("anton", "archivo", "bebas")}
# accent, text on accent, dark
THEMES = {
    "sun": ((255, 214, 10), (12, 12, 16), (14, 14, 20)),
    "alarm": ((239, 35, 60), (255, 255, 255), (20, 6, 10)),
    "acid": ((180, 255, 57), (10, 22, 6), (8, 20, 14)),
    "ice": ((0, 224, 255), (4, 18, 34), (5, 14, 34)),
    "ember": ((255, 112, 20), (20, 8, 0), (28, 12, 4)),
    "punch": ((255, 46, 147), (255, 255, 255), (30, 4, 28)),
    "violet": ((124, 77, 255), (255, 255, 255), (16, 8, 40)),
    "paper": ((255, 250, 235), (190, 18, 30), (24, 20, 16)),
}
LAYOUTS = ["slam", "split", "banner", "lens", "tape", "giant", "bars", "versus", "card"]
THEME_ORDER = ["sun", "ice", "alarm", "acid", "violet", "ember", "punch", "paper"]
WHITE = (255, 255, 255)


def font(name, size):
    return ImageFont.truetype(str(FONTS[name]), int(size))


def cover(img, w, h, zoom=1.0, fx=0.5, fy=0.5):
    s = max(w / img.width, h / img.height) * zoom
    big = img.resize((max(w, round(img.width * s)), max(h, round(img.height * s))), Image.LANCZOS)
    x, y = round((big.width - w) * fx), round((big.height - h) * fy)
    return big.crop((x, y, x + w, y + h))


def load_art(path):
    img = Image.open(path).convert("RGB")
    img = ImageEnhance.Color(img).enhance(1.22)
    img = ImageEnhance.Contrast(img).enhance(1.12)
    return cover(img, W, H).filter(ImageFilter.UnsharpMask(radius=2.4, percent=90, threshold=2))


def scrim(canvas, color, direction, start, end, alpha=235):
    """Fade `color` in from `start` to `end` (fractions of width or height)."""
    n = W if direction in ("left", "right") else H
    ramp = Image.new("L", (n, 1))
    for i in range(n):
        t = i / (n - 1)
        if direction in ("left", "top"):
            t = 1 - t
        a = 0 if t <= start else 1 if t >= end else (t - start) / (end - start)
        ramp.putpixel((i, 0), int(alpha * a))
    mask = ramp.resize((W, H)) if direction in ("left", "right") else ramp.transpose(Image.ROTATE_270).resize((W, H))
    canvas.paste(Image.new("RGB", (W, H), color), (0, 0), mask)


def wrap(text, fnt, width, max_lines):
    lines, cur = [], ""
    for word in text.split():
        trial = f"{cur} {word}".strip()
        if fnt.getlength(trial) <= width or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    ok = len(lines) <= max_lines and all(fnt.getlength(x) <= width for x in lines)
    return lines, ok


def fit(text, face, width, height, max_lines, start=230, floor=34, leading=1.04):
    for size in range(start, floor - 1, -4):
        fnt = font(face, size)
        lines, ok = wrap(text, fnt, width, max_lines)
        step = size * (1.16 if face != "archivo" else 1.08) * leading
        if ok and step * len(lines) <= height:
            return fnt, lines, step
    raise ValueError(f"text does not fit, shorten it: {text!r}")


def draw_lines(d, x, y, fnt, lines, step, fill, stroke=0, stroke_fill=(0, 0, 0), align="left", width=0):
    for line in lines:
        dx = 0 if align == "left" else (width - fnt.getlength(line)) / (2 if align == "center" else 1)
        d.text((x + dx, y), line, font=fnt, fill=fill, stroke_width=stroke, stroke_fill=stroke_fill)
        y += step
    return y


def big_number(d, text, x, y_bottom, width, height, fill, stroke, anchor="ls"):
    size = int(height * 1.25)
    while size > 40:
        f = font("anton", size)
        box = d.textbbox((0, 0), text, font=f, anchor="ls", stroke_width=max(4, size // 28))
        if box[2] - box[0] <= width and -box[1] <= height:
            break
        size -= 6
    f = font("anton", size)
    sw = max(4, size // 28)
    d.text((x, y_bottom), text, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)
    return d.textbbox((x, y_bottom), text, font=f, anchor=anchor, stroke_width=sw)


def chip(d, text, x, y, fill, ink, size=62, face="anton", pad=26, max_width=W - 2 * PAD):
    while font(face, size).getlength(text) + 2 * pad > max_width and size > 30:
        size -= 3
    f = font(face, size)
    w = f.getlength(text) + 2 * pad
    h = size * 1.42
    d.rectangle([x, y, x + w, y + h], fill=fill)
    d.text((x + pad, y + h / 2), text, font=f, fill=ink, anchor="lm")
    return w, h


def arrow(d, start, end, color, width=28, outline=(0, 0, 0)):
    ang = math.atan2(end[1] - start[1], end[0] - start[0])

    def shape(grow):
        L, hw = 92 + grow, width / 2 + grow
        ux, uy = math.cos(ang), math.sin(ang)
        px, py = -uy, ux
        tip = (end[0] + ux * grow, end[1] + uy * grow)
        base = (tip[0] - ux * L * 1.1, tip[1] - uy * L * 1.1)
        tail = (start[0] - ux * grow, start[1] - uy * grow)
        return [(tail[0] + px * hw, tail[1] + py * hw), (base[0] + px * hw, base[1] + py * hw),
                (base[0] + px * (hw + 46), base[1] + py * (hw + 46)), tip,
                (base[0] - px * (hw + 46), base[1] - py * (hw + 46)), (base[0] - px * hw, base[1] - py * hw),
                (tail[0] - px * hw, tail[1] - py * hw)]

    d.polygon(shape(9), fill=outline)
    d.polygon(shape(0), fill=color)


def rotated_strip(canvas, text, center, angle, fill, ink, size):
    f = font("anton", size)
    while f.getlength(text) > 1120 and size > 40:
        size -= 4
        f = font("anton", size)
    w, h = int(f.getlength(text) + 70), int(size * 1.45)
    strip = Image.new("RGBA", (w, h), fill + (255,))
    ImageDraw.Draw(strip).text((w / 2, h / 2), text, font=f, fill=ink + (255,), anchor="mm")
    strip = strip.rotate(angle, expand=True, resample=Image.BICUBIC)
    pos = (min(max(PAD - 4, int(center[0] - strip.width / 2)), W - PAD - strip.width), int(center[1] - strip.height / 2))
    shadow = Image.new("RGBA", strip.size, (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 120), (0, 0), strip.getchannel("A"))
    canvas.paste(shadow, (pos[0] + 14, pos[1] + 16), shadow)
    canvas.paste(strip, pos, strip)


def slam(c, art, job, A, I, D):
    scrim(c, D, "left", 0.25, 0.9)
    scrim(c, D, "bottom", 0.45, 1.0, 170)
    d = ImageDraw.Draw(c)
    f, lines, step = fit(job["hook"].upper(), "anton", 900, 330, 3, 150)
    y = draw_lines(d, PAD, 70, f, lines, step, WHITE, 5)
    top = max(y + 16, 400)
    big_number(d, job["number"], PAD, 760, 1000, 760 - top, A, (0, 0, 0))
    chip(d, job["sub"], PAD, 788, A, I, 46, "archivo", max_width=1360)


def split(c, art, job, A, I, D):
    c.paste(cover(art, 900, H, 1.04), (700, 0))
    d = ImageDraw.Draw(c)
    d.polygon([(0, 0), (900, 0), (740, H), (0, H)], fill=A)
    d.polygon([(900, 0), (926, 0), (766, H), (740, H)], fill=(0, 0, 0))
    f, lines, step = fit(job["hook"].upper(), "anton", 640, 440, 3, 190)
    y = draw_lines(d, PAD, 74, f, lines, step, I)
    top = max(y + 10, 530)
    big_number(d, job["number"], PAD, 750, 620, 750 - top, I, A)
    f2, l2, s2 = fit(job["sub"], "archivo", 610, 108, 2, 40, 26)
    draw_lines(d, PAD, 772, f2, l2, s2, I)


def banner(c, art, job, A, I, D):
    d = ImageDraw.Draw(c)
    d.rectangle([0, 632, W, H], fill=A)
    d.rectangle([0, 612, W, 632], fill=(0, 0, 0))
    f, lines, step = fit(job["hook"].upper(), "anton", 1376, 170, 1, 150, 60)
    draw_lines(d, PAD, 642, f, lines, step, I, align="center", width=1376)
    f2, l2, s2 = fit(job["sub"], "archivo", 1376, 60, 1, 42, 26)
    draw_lines(d, PAD, 822, f2, l2, s2, I, align="center", width=1376)
    nf = font("anton", 150)
    w = min(int(nf.getlength(job["number"])) + 90, 900)
    badge = Image.new("RGBA", (w, 232), D + (255,))
    bd = ImageDraw.Draw(badge)
    bd.rectangle([6, 6, w - 7, 225], outline=A, width=10)
    big_number(bd, job["number"], w / 2, 184, w - 60, 140, WHITE, D, anchor="ms")
    badge = badge.rotate(-4, expand=True, resample=Image.BICUBIC)
    c.paste(badge, (W - PAD - badge.width + 20, 40), badge)


def lens(c, art, job, A, I, D):
    back = ImageEnhance.Brightness(art.filter(ImageFilter.GaussianBlur(9))).enhance(0.38)
    c.paste(back)
    d = ImageDraw.Draw(c)
    size, cx, cy = 640, 1150, 430
    spot = cover(art, size, size, 1.45, 0.5, 0.45)
    mask = Image.new("L", (size * 3, size * 3), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, size * 3 - 1, size * 3 - 1], fill=255)
    d.ellipse([cx - 346, cy - 346, cx + 346, cy + 346], fill=A)
    c.paste(spot, (cx - size // 2, cy - size // 2), mask.resize((size, size), Image.LANCZOS))
    f, lines, step = fit(job["hook"].upper(), "anton", 640, 370, 3, 160)
    y = draw_lines(d, PAD, 66, f, lines, step, WHITE, 4)
    top = max(y + 14, 460)
    big_number(d, job["number"], PAD, 720, 600, 720 - top, A, (0, 0, 0))
    f2, l2, s2 = fit(job["sub"], "archivo", 680, 112, 2, 42, 26)
    draw_lines(d, PAD, 752, f2, l2, s2, WHITE, 3)
    arrow(d, (720, 650), (862, 548), WHITE, 30)


def tape(c, art, job, A, I, D):
    scrim(c, D, "bottom", 0.3, 1.0, 215)
    words = job["hook"].upper().split()
    cut = max(1, math.ceil(len(words) / 2))
    rows = [" ".join(words[:cut]), " ".join(words[cut:])]
    rotated_strip(c, rows[0], (560, 160), 4, A, I, 132)
    if rows[1]:
        rotated_strip(c, rows[1], (700, 330), -3, (12, 12, 14), WHITE, 132)
    d = ImageDraw.Draw(c)
    big_number(d, job["number"], W / 2, 750, 1300, 290, WHITE, (0, 0, 0), anchor="ms")
    f2, l2, s2 = fit(job["sub"], "archivo", 1340, 60, 1, 46, 26)
    draw_lines(d, 130, 790, f2, l2, s2, A, 4, align="center", width=1340)


def giant(c, art, job, A, I, D):
    c.paste(ImageEnhance.Brightness(art).enhance(0.72))
    scrim(c, D, "top", 0.6, 1.0, 190)
    scrim(c, D, "bottom", 0.6, 1.0, 210)
    d = ImageDraw.Draw(c)
    f, lines, step = fit(job["hook"].upper(), "bebas", 1376, 170, 1, 190, 70)
    draw_lines(d, PAD, 40, f, lines, step, WHITE, 5, align="center", width=1376)
    big_number(d, job["number"], W / 2, 700, 1376, 440, A, (0, 0, 0), anchor="ms")
    f2, l2, s2 = fit(job["sub"], "archivo", 1376, 70, 1, 52, 28)
    draw_lines(d, PAD, 752, f2, l2, s2, WHITE, 4, align="center", width=1376)
    d.rectangle([0, 868, W, H], fill=A)


def bars(c, art, job, A, I, D):
    c.paste(ImageEnhance.Brightness(art).enhance(0.55))
    scrim(c, D, "left", 0.3, 0.95)
    d = ImageDraw.Draw(c)
    f, lines, step = fit(job["hook"].upper(), "anton", 700, 420, 3, 165)
    y = draw_lines(d, PAD, 80, f, lines, step, WHITE, 4)
    f2, l2, s2 = fit(job["sub"], "archivo", 690, 200, 4, 48, 28)
    draw_lines(d, PAD, max(y + 30, 560), f2, l2, s2, A, 3)
    data = job["bars"]
    top = max(v for _, v, _ in data)
    n, gap, x0, x1, base = len(data), 40, 880, 1488, 800
    bw = (x1 - x0 - gap * (n - 1)) / n
    for i, (label, value, shown) in enumerate(data):
        h = max(14, 560 * value / top)
        x = x0 + i * (bw + gap)
        fill = A if i == n - 1 else (205, 208, 214)
        d.rectangle([x - 6, base - h - 6, x + bw + 6, base], fill=(0, 0, 0))
        d.rectangle([x, base - h, x + bw, base], fill=fill)
        big_number(d, shown, x + bw / 2, base - h - 24, bw + 30, 100, fill, (0, 0, 0), anchor="ms")
        d.text((x + bw / 2, base + 16), str(label), font=font("anton", 54), fill=WHITE, anchor="ma",
               stroke_width=4, stroke_fill=(0, 0, 0))


def versus(c, art, job, A, I, D, art2=None):
    c.paste(cover(art, 800, H, 1.0, 0.5), (0, 0))
    c.paste(cover(art2, 800, H, 1.0, 0.5), (800, 0))
    scrim(c, D, "top", 0.55, 1.0, 225)
    scrim(c, D, "bottom", 0.55, 1.0, 225)
    d = ImageDraw.Draw(c)
    d.rectangle([790, 0, 810, H], fill=A)
    f, lines, step = fit(job["hook"].upper(), "anton", 1376, 170, 1, 150, 60)
    draw_lines(d, PAD, 34, f, lines, step, WHITE, 5, align="center", width=1376)
    d.ellipse([695, 330, 905, 540], fill=A, outline=(0, 0, 0), width=10)
    d.text((800, 436), "VS", font=font("anton", 110), fill=I, anchor="mm")
    for text, cx, color in ((job["labels"][0], 456, WHITE), (job["labels"][1], 1144, A)):
        big_number(d, text.upper(), cx, 750, 620, 130, color, (0, 0, 0), anchor="ms")
    f2, l2, s2 = fit(job["sub"], "archivo", 1376, 60, 1, 46, 26)
    draw_lines(d, PAD, 792, f2, l2, s2, WHITE, 4, align="center", width=1376)


def card(c, art, job, A, I, D):
    c.paste(Image.new("RGB", (W, H), A))
    photo = cover(art, 940, 748, 1.06)
    frame = Image.new("RGBA", (988, 796), (255, 255, 255, 255))
    frame.paste(photo, (24, 24))
    frame = frame.rotate(-3.5, expand=True, resample=Image.BICUBIC)
    shadow = Image.new("RGBA", frame.size, (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 110), (0, 0), frame.getchannel("A"))
    c.paste(shadow, (650, 44), shadow)
    c.paste(frame, (624, 14), frame)
    d = ImageDraw.Draw(c)
    f, lines, step = fit(job["hook"].upper(), "anton", 540, 440, 4, 160, 48)
    widths = [f.getlength(x) for x in lines]
    y = 84
    for line, width in zip(lines, widths):
        d.rectangle([PAD - 18, y - 2, PAD + width + 18, y + step - 6], fill=D)
        d.text((PAD, y), line, font=f, fill=WHITE)
        y += step + 8
    top = max(y + 16, 540)
    big_number(d, job["number"], PAD, 748, 660, 748 - top, I, A)
    f2, l2, s2 = fit(job["sub"], "archivo", 640, 100, 2, 40, 26)
    w = max(f2.getlength(x) for x in l2)
    d.rectangle([PAD - 18, 766, PAD + w + 18, 766 + s2 * len(l2) + 18], fill=D)
    draw_lines(d, PAD, 774, f2, l2, s2, WHITE)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jobs", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--sheet", type=Path)
    args = ap.parse_args()
    jobs = json.loads(args.jobs.read_text())
    args.out.mkdir(parents=True, exist_ok=True)
    made, failed = [], []
    for pos, job in enumerate(jobs):
        try:
            if not re.fullmatch(r"[A-Za-z0-9._-]{1,150}", job["name"]):
                raise ValueError("bad name")
            idx = job.get("index", pos)
            arts = job["art"] if isinstance(job["art"], list) else [job["art"]]
            layout = job.get("layout") or LAYOUTS[idx % len(LAYOUTS)]
            if layout == "bars" and not job.get("bars"):
                layout = "giant"
            if layout == "versus" and (len(arts) < 2 or not job.get("labels")):
                layout = "slam"
            theme = job.get("theme") or THEME_ORDER[(idx * 3 + idx // 8) % len(THEME_ORDER)]
            A, I, D = THEMES[theme]
            art = load_art(args.jobs.parent / arts[0])
            canvas = art.copy()
            extra = {"art2": load_art(args.jobs.parent / arts[1])} if layout == "versus" else {}
            globals()[layout](canvas, art, job, A, I, D, **extra)
            out = args.out / f"{job['name']}.jpg"
            canvas.save(out, "JPEG", quality=86, optimize=True, progressive=True)
            made.append(out)
            print(f"{out.name}: {layout}/{theme} {out.stat().st_size // 1024} KB")
        except Exception as e:  # one bad job must not lose the batch
            failed.append(job.get("name"))
            print(f"FAILED {job.get('name')}: {type(e).__name__}: {e}")
    if args.sheet and made:
        tw, th, gap = 480, 300, 16
        sheet = Image.new("RGB", (3 * tw + 4 * gap, math.ceil(len(made) / 3) * (th + gap) + gap), "white")
        for i, path in enumerate(made):
            im = Image.open(path).crop((80, 0, 1520, 900)).resize((tw, th), Image.LANCZOS)  # the 16:10 card crop
            sheet.paste(im, (gap + (i % 3) * (tw + gap), gap + (i // 3) * (th + gap)))
        sheet.save(args.sheet)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
