"""Make the website's logo files from the original artwork in assets/visitvtr.png.

Run from the project root (needs Pillow):  python3 -I scripts/make-logo-assets.py
Every file is the whole logo badge cut as a circle (transparent outside) around its
outer ring, except the home-screen icons, which stay square because the phone shapes
them itself. The cut leaves out the image generator's mark in the bottom-right corner.
"""
from PIL import Image, ImageDraw

SRC, OUT = "assets/visitvtr.png", "public"
im = Image.open(SRC).convert("RGB")

cx, cy, half = 1024, 1050, 800
logo = im.crop((cx - half, cy - half, cx + half, cy + half))


def square(size):
    return logo.resize((size, size), Image.LANCZOS)


def circle(size):
    img = square(size).convert("RGBA")
    s = 4
    mask = Image.new("L", (size * s, size * s), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * s - 1, size * s - 1), fill=255)
    img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


# Header and menu (shown at 48px), browser tab, home-screen icons.
circle(144).save(f"{OUT}/brand/mark.webp", quality=90, method=6)
circle(64).save(f"{OUT}/favicon.png", optimize=True)
square(180).save(f"{OUT}/apple-touch-icon.png", optimize=True)
square(192).save(f"{OUT}/brand/icon-192.png", optimize=True)
square(512).save(f"{OUT}/brand/icon-512.png", optimize=True)

# Footer (shown at 180px).
for w in (480, 960):
    circle(w).save(f"{OUT}/brand/badge-{w}.webp", quality=86, method=6)
