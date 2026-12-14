"""Make the website's logo files from the original artwork in assets/visitvtr.png.

Run from the project root (needs Pillow):  python3 -I scripts/make-logo-assets.py
Every file is the whole logo as a square on its own cream background. The square is
cut a little inside the original's empty margin, which also leaves out the image
generator's mark in the bottom-right corner.
"""
from PIL import Image

SRC, OUT = "assets/visitvtr.png", "public"
im = Image.open(SRC).convert("RGB")

cx, cy, half = 1024, 1050, 770
logo = im.crop((cx - half, cy - half, cx + half, cy + half))


def square(size):
    return logo.resize((size, size), Image.LANCZOS)


# Header and menu (shown at 48px), browser tab, home-screen icons.
square(144).save(f"{OUT}/brand/mark.webp", quality=90, method=6)
square(64).save(f"{OUT}/favicon.png", optimize=True)
square(180).save(f"{OUT}/apple-touch-icon.png", optimize=True)
square(192).save(f"{OUT}/brand/icon-192.png", optimize=True)
square(512).save(f"{OUT}/brand/icon-512.png", optimize=True)

# Footer (shown at 180px).
for w in (480, 960):
    square(w).save(f"{OUT}/brand/badge-{w}.webp", quality=86, method=6)
