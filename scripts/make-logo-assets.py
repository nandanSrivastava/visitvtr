"""Make the website's logo files from the original artwork in assets/visitvtr.png.

Run from the project root (needs Pillow):  python3 -I scripts/make-logo-assets.py
The logo is a round medallion. Every file is the whole medallion, cut exactly at its
outer gold rim with a transparent outside (this drops the grey backdrop and the image
generator's mark in the corner; nothing of the medallion itself is cut). The home-screen
icons put it on a square of the site's dark green, because phones shape those icons themselves.
"""
from PIL import Image, ImageDraw

SRC, OUT = "assets/visitvtr.png", "public"
DARK = (14, 22, 18)
im = Image.open(SRC).convert("RGB")

# Outer edge of the gold rim, measured on the artwork: centre (1023.5, 1023.5), radius 974.
cx, cy, r = 1023.5, 1023.5, 975
box = (round(cx - r), round(cy - r), round(cx + r), round(cy + r))
art = im.crop(box)


def medallion(size):
    img = art.resize((size, size), Image.LANCZOS).convert("RGBA")
    s = 4
    mask = Image.new("L", (size * s, size * s), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * s - 1, size * s - 1), fill=255)
    img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


def on_square(size, pad):
    canvas = Image.new("RGBA", (size, size), DARK + (255,))
    m = medallion(size - 2 * pad)
    canvas.alpha_composite(m, (pad, pad))
    return canvas.convert("RGB")


# Header and menu (shown at 48px) and the browser tab.
medallion(144).save(f"{OUT}/brand/mark.webp", quality=90, method=6)
medallion(64).save(f"{OUT}/favicon.png", optimize=True)

# Home-screen icons.
on_square(180, 10).save(f"{OUT}/apple-touch-icon.png", optimize=True)
on_square(192, 12).save(f"{OUT}/brand/icon-192.png", optimize=True)
on_square(512, 30).save(f"{OUT}/brand/icon-512.png", optimize=True)

# Footer (shown at 180px) and the share card.
for w in (480, 960):
    medallion(w).save(f"{OUT}/brand/badge-{w}.webp", quality=86, method=6)
