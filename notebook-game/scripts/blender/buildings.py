"""Buildings around the block and the windows of the player's own building -> src/world/models/*.glb

blender --background --factory-startup --python scripts/blender/buildings.py -- <all|brickBlock,...> [sheet.png]
Front to +z, centered, on the ground. `paneLit` and `shopLit` light up at night (see slots.json).
Depth comes from real piers and slabs over a glass core, which costs few triangles.
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
from lib import PI, run  # noqa: E402

LIT = 0.3
OFF = 0.035  # distance between layers: enough not to flicker from across the street


def sides(m, w, d, only=(0, 1, 2, 3)):
    """Yields (index, length) with the group turned so that each face looks at +z and sits at its depth."""
    for i in only:
        length, depth = (w, d) if i % 2 == 0 else (d, w)
        with m.at(rot=(0, i * PI / 2, 0)):
            with m.at((0, 0, depth / 2)):
                yield i, length


def dress(m, w, h, x, y, z=0.0, lit=LIT, bars=1, frame="trim"):
    """What is seen in a window: curtain, light or dark glass, plus the bars."""
    r = random.random()
    if r < lit:
        m.quad("paneLit", w, h, (x, y, z + OFF))
    elif r < lit + 0.3:
        k = random.choice((0.35, 0.55, 1.0))
        m.quad("blind", w, h * k, (x, y + h * (1 - k) / 2, z + OFF))
    for i in range(bars):
        m.box(frame, (0.06, h, 0.06), (x - w / 2 + w * (i + 1) / (bars + 1), y, z + OFF + 0.02))
    if h > 1.2:
        m.box(frame, (w, 0.05, 0.06), (x, y + h * 0.18, z + OFF + 0.02))


def window(m, w, h, x, y, lit=LIT, sill=True, frame="trim", bars=1):
    """Window applied on a flat wall."""
    m.box(frame, (w + 0.22, h + 0.22, 0.1), (x, y, 0.02))
    m.quad("pane", w, h, (x, y, 0.105))
    dress(m, w, h, x, y, 0.1, lit, bars, frame)
    if sill:
        m.box(frame, (w + 0.4, 0.09, 0.26), (x, y - h / 2 - 0.13, 0.1))


def grid(m, w, d, y0, floors, fh, bays, wall, pier=0.7, slab=1.1, out=0.28, lit=LIT, bars=1, faces=(0, 1, 2, 3), trim="trim"):
    """Glass core wrapped by piers and slabs. `bays` = (front, side)."""
    h = floors * fh
    m.box("pane", (w - out * 2, h, d - out * 2), (0, y0 + h / 2, 0))
    for i, length in sides(m, w, d, faces):
        n = bays[i % 2]
        corner = pier * 1.4
        span = length - 2 * corner + pier  # between the axes of the end piers: every window gets the same width
        step = span / n
        for k in range(n + 1):
            pw = corner if k in (0, n) else pier
            x = -length / 2 + corner / 2 if k == 0 else length / 2 - corner / 2 if k == n else -span / 2 + k * step
            m.box(wall, (pw, h, out), (x, y0 + h / 2, -out / 2))
        for f in range(floors + 1):
            sh = slab if 0 < f < floors else slab / 2
            y = y0 + f * fh + (sh / 2 if f == 0 else -sh / 2 if f == floors else 0)
            m.box(wall, (length, sh, out * 0.86), (0, y, -out / 2 - out * 0.07))
            if f < floors:
                bottom = y0 + f * fh + slab / 2
                m.box(trim, (length, 0.08, out + 0.1), (0, bottom + 0.0, -out / 2 + 0.05))
                for k in range(n):
                    x = -span / 2 + (k + 0.5) * step
                    dress(m, step - pier, fh - slab, x, bottom + (fh - slab) / 2, -out, lit, bars)


def roof(m, w, d, y, wall="stucco", parapet=0.8, junk=4):
    m.box("roof", (w - 0.3, 0.12, d - 0.3), (0, y + 0.06, 0))
    for i, length in sides(m, w, d):
        m.box(wall, (length, parapet, 0.25), (0, y + parapet / 2, -0.125))
        m.box("trim", (length + 0.16, 0.1, 0.41), (0, y + parapet, -0.125))
    m.box(wall, (3, 2.5, 2.6), (-w * 0.2, y + 1.25, -d * 0.18), 0.03)  # stair house
    m.box("trim", (3.3, 0.14, 2.9), (-w * 0.2, y + 2.55, -d * 0.18))
    m.box("iron", (0.9, 2, 0.06), (-w * 0.2, y + 1.05, -d * 0.18 + 1.32))
    for _ in range(junk):
        x, z = random.uniform(-0.38, 0.38) * w, random.uniform(0.05, 0.38) * d
        s = random.uniform(0.9, 1.5)
        m.box("steel", (s, 0.9, s * 0.8), (x, y + 0.6, z), 0.04)
        m.cyl("black", (s * 0.3, s * 0.3, 0.06), (x, y + 1.08, z), seg=16)
    m.tube("iron", [(w * 0.36, y, -d * 0.3), (w * 0.36, y + 4, -d * 0.3)], 0.035, seg=6, steps=1)
    for k in range(4):
        m.box("iron", (1.3 - k * 0.22, 0.03, 0.03), (w * 0.36, y + 2.6 + k * 0.38, -d * 0.3))


def shops(m, w, h, count, wall):
    """Ground floor stores on the current face."""
    step = w / count
    m.box(wall, (w, 0.75, 0.34), (0, h - 0.375, -0.13))
    m.box("trim", (w + 0.2, 0.16, 0.5), (0, h, -0.1))
    for k in range(count + 1):
        m.box(wall, (0.55, h, 0.36), (-w / 2 + k * step + (0.275 if k == 0 else -0.275 if k == count else 0), h / 2, -0.12))
    for k in range(count):
        x = -w / 2 + (k + 0.5) * step
        iw = step - 0.6
        m.box("iron", (iw, 0.45, 0.2), (x, 0.225, -0.14))
        door = x + iw * 0.32
        m.quad("shopLit", iw, h - 1.2, (x, 0.45 + (h - 1.2) / 2, -0.12))
        for bx in (-0.5, -0.16, 0.16, 0.5):
            m.box("iron", (0.07, h - 0.8, 0.1), (x + bx * iw, (h - 0.75) / 2, -0.07))
        m.box("iron", (iw, 0.07, 0.1), (x, 2.35, -0.07))
        m.box("woodDark", (iw * 0.3, 2.3, 0.06), (door, 1.15, -0.09), 0.01)
        m.quad("shopLit", iw * 0.2, 1.3, (door, 1.4, -0.05))
        for g in range(4):  # goods in the window
            c = random.choice(("red", "ochre", "green", "blue", "cream"))
            s = random.uniform(0.2, 0.42)
            m.box(c, (s, s * random.uniform(0.8, 1.8), 0.1), (x - iw * 0.4 + g * iw * 0.17, 0.65 + s * 0.3, -0.06), 0.02, seg=1)
        color = ("awning", "green", "blue", "ochre")[k % 4]
        m.slab(color, [(0, 0), (1.25, -0.5), (1.25, -0.72), (1.2, -0.72), (1.2, -0.52), (0, -0.05)], iw, (x, h - 0.72, 0.02), (0, -PI / 2, 0))
        m.box("cream", (iw * 0.7, 0.34, 0.05), (x, h - 0.36, 0.065), 0.01)
        for c in range(7):  # letters, as blocks
            m.box("iron", (iw * 0.045, 0.17 + 0.05 * (c % 2), 0.03), (x - iw * 0.24 + c * iw * 0.08, h - 0.36, 0.1))


def entrance(m, w=2.2, h=2.7):
    m.box("trim", (w + 0.7, h + 0.45, 0.3), (0, h / 2 + 0.2, 0.05), 0.02)
    m.quad("shopLit", w, h, (0, h / 2 + 0.05, 0.24))
    for x in (-w / 2, 0, w / 2):
        m.box("iron", (0.09, h, 0.1), (x, h / 2 + 0.05, 0.26))
    m.box("iron", (w + 1.3, 0.14, 1.5), (0, h + 0.5, 0.8), 0.02)
    m.box("trim", (w + 1.0, 0.16, 1.2), (0, 0.08, 0.7), 0.02)


# ------------------------------------------------------------ the five buildings
def brick_block(m):  # 12 x 12, 5 floors, 17 m: shops, fire escape and water tank
    grid(m, 12, 12, 4, 4, 3.1, (5, 4), "brick", pier=0.95, slab=1.35, out=0.3)
    top = 4 + 4 * 3.1
    m.box("brick", (11.6, 4, 11.6), (0, 2, 0))
    for i, length in sides(m, 12, 12):
        if i == 0:
            shops(m, length, 4, 3, "brick")
        else:
            m.box("brick", (length, 4, 0.3), (0, 2, -0.15))
            m.box("trim", (length + 0.2, 0.16, 0.4), (0, 4, -0.1))
        # cornice with brackets
        m.box("trim", (length + 1.0, 0.22, 0.75), (0, top + 0.62, 0.12))
        m.box("trim", (length + 0.3, 0.3, 0.3), (0, top + 0.35, 0.0))
        for k in range(13):
            m.box("trim", (0.16, 0.36, 0.5), (-length / 2 + 0.2 + k * (length - 0.4) / 12, top + 0.35, 0.1))
    roof(m, 12, 12, top, "brick")
    with m.at((-2.06, 0, 6)):  # fire escape
        for f in range(1, 5):
            y = 4 + (f - 1) * 3.1 + 0.55
            m.box("iron", (3.4, 0.05, 1.15), (0, y, 0.6))
            for h in (0.5, 0.95):
                m.box("iron", (3.4, 0.035, 0.035), (0, y + h, 1.16))
                for x in (-1.7, 1.7):
                    m.box("iron", (0.035, 0.035, 1.15), (x, y + h, 0.6))
            for k in range(10):
                m.box("iron", (0.025, 0.95, 0.025), (-1.7 + k * 0.378, y + 0.475, 1.16))
            if f < 4:
                s = 1 if f % 2 else -1
                for z in (0.55, 0.95):
                    m.tube("iron", [(-1.35 * s, y, z), (1.15 * s, y + 3.1, z)], 0.035, seg=4, steps=1)
                for k in range(10):
                    m.box("iron", (0.2, 0.025, 0.4), ((-1.35 + 0.25 * k + 0.12) * s, y + 0.31 * k + 0.16, 0.75))
    with m.at((3, top + 0.1, -2.6)):  # water tank
        for x in (-0.9, 0.9):
            for z in (-0.9, 0.9):
                m.tube("iron", [(x, 0, z), (x * 0.85, 2.2, z * 0.85)], 0.06, seg=6, steps=1)
        m.box("iron", (2.3, 0.1, 2.3), (0, 2.2, 0))
        m.cyl("woodDark", (1.15, 1.2, 2.3), (0, 3.4, 0), seg=22)
        for y in (2.6, 3.4, 4.2):
            m.lathe("iron", [(1.2, y - 0.03), (1.23, y), (1.2, y + 0.03)], seg=22)
        m.lathe("roof", [(1.32, 4.52), (0, 5.4)], seg=22)


def balcony_block(m):  # 12 x 13, 7 floors, 22 m: stucco with balconies
    w, d, fh, base = 12, 13, 3.0, 3.4
    top = base + 6 * fh
    m.box("stucco", (w, top, d), (0, top / 2, 0))
    for i, length in sides(m, w, d):
        m.box("trim", (length + 0.16, 0.2, 0.2), (0, base, 0))
        if i == 0:
            entrance(m)
            for x in (-4, 4):
                window(m, 2.4, 1.7, x, 1.75, 0.5, bars=2)
        cols = (-4.2, -1.4, 1.4, 4.2)
        for f in range(6):
            y = base + f * fh + 1.6
            for k, x in enumerate(cols):
                if i == 0 and k in (0, 3):
                    window(m, 2.1, 2.2, x, y - 0.25, sill=False)
                    with m.at((x, base + f * fh, 0)):
                        m.box("trim", (3.0, 0.16, 1.35), (0, 0.1, 0.62), 0.02)
                        m.box("iron", (3.0, 0.05, 0.06), (0, 1.15, 1.26))
                        for s in (-1, 1):
                            m.box("iron", (0.05, 0.05, 1.3), (s * 1.48, 1.15, 0.62))
                        for b in range(15):
                            m.box("iron", (0.025, 0.95, 0.025), (-1.47 + b * 0.21, 0.66, 1.26))
                        r = random.random()
                        if r < 0.45:
                            m.box("clay", (0.8, 0.26, 0.28), (-0.8, 0.32, 1.0), 0.02)
                            m.blob("green", (0.5, 0.26, 0.22), (-0.8, 0.6, 1.0), sub=1)
                        elif r < 0.75:
                            m.box("white", (0.75, 0.55, 0.3), (0.95, 0.47, 0.3), 0.02)
                            m.cyl("black", (0.2, 0.2, 0.02), (0.88, 0.47, 0.46), (PI / 2, 0, 0), seg=14)
                else:
                    window(m, 1.3 if i % 2 == 0 else 1.5, 1.45, x, y)
                    if i % 2 and random.random() < 0.22:
                        m.box("white", (0.75, 0.5, 0.32), (x + 0.1, y - 1.2, 0.2), 0.02)
    for x in (-6.0, 6.0):
        m.box("trim", (0.3, top, 0.3), (x * 0.985, top / 2, 6.42))
    roof(m, w, d, top, "stucco", 0.9)


def deco_tower(m):  # 13 x 13, 38 m: setbacks and vertical piers
    y = 0
    for w, floors, bays in ((13, 5, 6), (10.4, 4, 5), (7.6, 2, 4)):
        first = y == 0
        base = 4.2 if first else 0
        if first:
            m.box("concrete", (w - 0.2, base, w - 0.2), (0, base / 2, 0))
            for i, length in sides(m, w, w):
                m.box("concrete", (length, 0.5, 0.5), (0, base, 0))
                if i == 0:
                    entrance(m, 2.8, 3.2)
                for x in (-4.6, 4.6) if i == 0 else (-4, 0, 4):
                    m.box("trim", (2.6, 2.9, 0.12), (x, 1.9, 0))
                    m.quad("shopLit", 2.3, 2.6, (x, 1.9, 0.1))
                    m.box("iron", (0.07, 2.6, 0.08), (x, 1.9, 0.12))
        grid(m, w, w, y + base, floors, 3.15, (bays, bays), "concrete", pier=0.62, slab=0.95, out=0.32)
        h = floors * 3.15
        for i, length in sides(m, w, w):  # piers rising past the edge
            for k in range(bays + 1):
                m.box("trim", (0.3, h + 0.9, 0.24), (-length / 2 + 0.25 + k * (length - 0.5) / bays, y + base + h / 2 + 0.45, 0.06))
            m.box("concrete", (length, 0.7, 0.3), (0, y + base + h + 0.3, -0.15))
        m.box("roof", (w - 0.4, 0.2, w - 0.4), (0, y + base + h + 0.05, 0))
        y += base + h
    for w, h in ((5.2, 1.1), (3.6, 1.0), (2.0, 1.2)):
        m.box("concrete", (w, h, w), (0, y + h / 2, 0), 0.06)
        y += h
    m.tube("steel", [(0, y, 0), (0, y + 5, 0)], (0.12, 0.02), seg=8, steps=1)
    m.lathe("streetBulb", [(0, 0.12), (0.12, 0), (0, -0.12)], (0, y + 5, 0), seg=10)


def glass_office(m):  # 14 x 12, 28 m: curtain wall
    w, d, fh, floors, base = 14, 12, 3.5, 6, 4.6
    h = floors * fh
    m.box("concrete", (w - 2.4, base, d - 2.4), (0, base / 2, 0))
    for i, length in sides(m, w - 2.4, d - 2.4):
        m.quad("shopLit" if i == 0 else "pane", length - 0.8, base - 0.9, (0, base / 2 - 0.2, OFF))
        for k in range(9):
            m.box("steel", (0.07, base, 0.1), (-length / 2 + 0.4 + k * (length - 0.8) / 8, base / 2, 0.06))
    for x in (-w / 2 + 0.6, 0, w / 2 - 0.6):
        for z in (-d / 2 + 0.6, d / 2 - 0.6):
            m.cyl("concrete", (0.34, 0.34, base), (x, base / 2, z), seg=18)
    m.box("pane", (w - 0.2, h, d - 0.2), (0, base + h / 2, 0))
    for i, length in sides(m, w, d):
        n = 10 if i % 2 == 0 else 8
        for f in range(floors + 1):
            m.box("steel", (length + 0.1, 0.42 if f % floors else 0.7, 0.16), (0, base + f * fh, -0.04))
        for k in range(n + 1):
            m.box("steel", (0.09, h, 0.26), (-length / 2 + k * length / n, base + h / 2, 0.02))
        for f in range(floors):
            on = random.random() < 0.55  # whole stretches of a floor stay on
            for k in range(n):
                x, y = -length / 2 + (k + 0.5) * length / n, base + (f + 0.5) * fh
                if on and random.random() < 0.6:
                    m.quad("paneLit", length / n - 0.09, fh - 0.42, (x, y, -0.1 + OFF))
                elif random.random() < 0.18:
                    m.quad("blind", length / n - 0.09, 1.4, (x, y + 0.8, -0.1 + OFF))
    m.box("concrete", (w - 0.2, 0.4, d - 0.2), (0, base - 0.2, 0))
    roof(m, w, d, base + h, "steel", 1.1, 6)


def concrete_block(m):  # 14 x 12, 19 m: deep brutalist grid
    w, d, fh, base = 14, 12, 3.2, 3.6
    m.box("concrete", (w - 1.2, base, d - 1.2), (0, base / 2, 0))
    for i, length in sides(m, w - 1.2, d - 1.2):
        if i == 0:
            entrance(m, 2.4, 2.6)
            for x in (-4.4, 4.4):
                m.quad("shopLit", 3.0, 1.9, (x, 1.7, OFF))
                for k in range(5):
                    m.box("iron", (0.06, 1.9, 0.08), (x - 1.5 + k * 0.75, 1.7, 0.06))
        else:
            for k in range(3):
                m.box("iron", (2.6, 2.4, 0.06), (-4 + k * 4, 1.2, 0.02))
    grid(m, w, d, base, 4, fh, (7, 6), "concrete", pier=0.42, slab=0.8, out=0.85, trim="concrete")
    for i, length in sides(m, w, d):  # slanted sills in each cell
        n = 7 if i % 2 == 0 else 6
        for f in range(4):
            for k in range(n):
                m.box("trim", (length / n - 0.45, 0.5, 0.1), (-length / 2 + (k + 0.5) * length / n, base + f * fh + 0.66, -0.5), 0, (-0.5, 0, 0))
    roof(m, w, d, base + 4 * fh, "concrete", 1.0, 5)


def home(m):
    """Windows and moldings of the player's building, in world coordinates over BUILDING_MASS (outside/layout.ts)."""
    x0, x1, z0, z1 = -0.09, 14.09, -5.09, 2.09
    with m.at(((x0 + x1) / 2, 0, (z0 + z1) / 2)):
        w, d = x1 - x0, z1 - z0
        for i, length in sides(m, w, d):
            for y in (2.86, 5.8, 8.74):
                m.box("trim", (length + 0.24, 0.16 if y != 5.8 else 0.1, 0.24), (0, y, 0))
            xs = [-5.4, -2.7, 0, 2.7, 5.4] if i % 2 == 0 else [-2.1, 0, 2.1]
            for f in (4.4, 7.35):
                for x in xs:
                    window(m, 1.3, 1.45, x, f)
                    if random.random() < 0.2:
                        m.box("white", (0.75, 0.5, 0.32), (x, f - 1.15, 0.2), 0.02)
    with m.at(((7.59 + x1) / 2, 0, z0), (0, PI, 0)):  # neighbors on the 3rd floor, back face
        for x in (-2, 0.1, 2.2):
            window(m, 1.2, 1.3, x, 10.6)


run({"brickBlock": brick_block, "balconyBlock": balcony_block, "decoTower": deco_tower, "glassOffice": glass_office, "concreteBlock": concrete_block, "home": home})
