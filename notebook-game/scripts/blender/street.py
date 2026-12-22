"""Trees, cars and street furniture -> src/world/models/*.glb

blender --background --factory-startup --python scripts/blender/street.py -- <all|treeRound,sedan,...> [sheet.png]
Origin on the ground, front to +z. Trees are modeled 5 m tall and scaled by the game.
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(__file__))
from lib import PI, run  # noqa: E402

ALONG_Z = (0, -PI / 2, 0)  # what is written along x ends up along z


def trunk(m, top, r, branches):
    m.tube("bark", [(0.02, -0.1, 0), (0, 0.35, 0.02), (0.05, top * 0.55, -0.03), (0.0, top, 0.02)], (r, r * 0.45), seg=10, steps=4)
    for i in range(5):  # root flare
        a = i * 1.26 + 0.3
        m.tube("bark", [(math.cos(a) * r * 2.1, -0.06, math.sin(a) * r * 2.1), (math.cos(a) * r * 0.9, 0.06, math.sin(a) * r * 0.9), (0, 0.4, 0)], (r * 0.35, r * 0.6), seg=6, steps=3)
    for (x, y, z), y0 in branches:
        m.tube("bark", [(0.02, y0, 0), (x * 0.45, y0 + (y - y0) * 0.6, z * 0.45), (x, y, z)], (r * 0.5, r * 0.16), seg=7, steps=4)


def crown(m, blobs, leaves, size=0.36):
    for c, r in blobs:
        m.blob("leafDark", [k * 0.86 for k in r], c)
    m.leaves("leaf", blobs, leaves, size)
    up = [((c[0], c[1] + r[1] * 0.12, c[2]), (r[0] * 0.98, r[1], r[2] * 0.98)) for c, r in blobs]
    m.leaves("leafLight", up, leaves // 3, size * 0.9)


def tree_round(m):
    trunk(m, 2.7, 0.13, [((0.9, 2.9, 0.4), 1.6), ((-0.8, 3.1, 0.3), 1.8), ((0.1, 3.0, -0.9), 1.7)])
    crown(m, [((0, 3.75, 0), (1.25, 1.1, 1.25)), ((0.95, 3.2, 0.45), (0.85, 0.7, 0.8)), ((-0.85, 3.35, 0.35), (0.85, 0.75, 0.85)),
              ((0.15, 3.15, -0.95), (0.85, 0.7, 0.75)), ((-0.2, 4.35, -0.1), (0.8, 0.62, 0.8))], 1150)


def tree_tall(m):
    trunk(m, 3.4, 0.11, [((0.35, 2.6, 0.2), 1.3), ((-0.35, 3.0, -0.15), 1.6)])
    crown(m, [((0, 2.0, 0), (0.62, 0.75, 0.62)), ((0.05, 2.85, 0.05), (0.72, 0.95, 0.7)), ((-0.05, 3.8, 0), (0.56, 0.9, 0.56)), ((0, 4.55, 0), (0.3, 0.5, 0.3))], 950, 0.3)


def tree_wide(m):
    ends = [((1.5, 3.1, 0.3), 1.5), ((-1.45, 3.2, 0.45), 1.6), ((0.25, 3.3, 1.4), 1.7), ((-0.2, 3.25, -1.45), 1.5), ((0.9, 3.5, -0.9), 1.9)]
    trunk(m, 2.6, 0.17, ends)
    blobs = [((x, y + 0.35, z), (0.95, 0.6, 0.95)) for (x, y, z), _ in ends] + [((0, 4.15, 0), (1.35, 0.8, 1.35))]
    crown(m, blobs, 1500, 0.36)


def bush(m):
    blobs = [((0, 0.42, 0), (0.55, 0.45, 0.5)), ((0.42, 0.32, 0.1), (0.4, 0.34, 0.38)), ((-0.4, 0.34, -0.06), (0.42, 0.36, 0.4))]
    crown(m, blobs, 600, 0.17)


# ------------------------------------------------------------ cars (length in x, then turned to z)
def arch(cx, r, y):
    a0 = math.asin(max(-1, min(1, (y - 0.34) / r)))
    return [(cx + math.cos(PI - a0 - (PI - 2 * a0) * i / 8) * r, 0.34 + math.sin(PI - a0 - (PI - 2 * a0) * i / 8) * r) for i in range(9)]


def wheel(m, x, z, r=0.33):
    s = 1 if z > 0 else -1
    with m.at((x, r, z), (s * PI / 2, 0, 0)):
        m.lathe("rubber", [(r * 0.62, -0.1), (r * 0.93, -0.1), (r, -0.07), (r, 0.07), (r * 0.93, 0.1), (r * 0.66, 0.1), (r * 0.62, 0.07)], seg=28)
        m.lathe("steel", [(0, 0.06), (0.05, 0.065), (0.06, 0.045), (r * 0.5, 0.05), (r * 0.6, 0.085), (r * 0.66, 0.085), (r * 0.64, -0.05)], seg=28)
        for i in range(6):
            a = i * PI / 3
            m.box("black", (0.05, 0.004, 0.07), (math.cos(a) * r * 0.42, 0.053, math.sin(a) * r * 0.42), 0.0, (0, -a, 0))


def well(m, x, y, r, z):
    """Dark wheel arch, cut flat just above the ground."""
    ring = [(x + r * math.cos(i * PI / 10), max(0.05, y + r * math.sin(i * PI / 10))) for i in range(20)]
    m.slab("black", ring, 0.3, (0, 0, z))


def car(m, body, glass, roof, width, wheels, belt, pillars, nose, tail, doors):
    with m.at(rot=ALONG_Z):
        m.slab("carPaint", body, width, r=0.055, seg=3)
        m.slab("carGlass", glass, width * 0.89, r=0.02, top=0.83)
        m.slab("carPaint", roof, width * 0.74, r=0.03, seg=3)
        hi = max(p[1] for p in glass)
        for s in (-1, 1):
            zb, zt = width * 0.445, width * 0.445 * 0.83
            for (x0, x1) in pillars:
                m.tube("carPaint", [(x0, belt, s * zb), (x1, hi - 0.01, s * zt)], 0.036, seg=6, steps=1)
            for x in wheels:
                wheel(m, x, s * (width / 2 - 0.1))
                well(m, x, 0.36, 0.4, s * (width / 2 - 0.22))
            z = s * (width / 2 + 0.0015)
            for x in doors:
                m.box("black", (0.008, belt - 0.4, 0.004), (x, (belt + 0.36) / 2, z))
            for x in doors[:-1]:
                m.box("steel", (0.14, 0.022, 0.02), (x + 0.75 if False else x - 0.18, belt - 0.13, z), 0.008)
            m.box("black", (wheels[1] - wheels[0] - 0.85, 0.05, 0.03), (sum(wheels) / 2, 0.27, s * width / 2 * 0.985), 0.01)
            m.box("carPaint", (0.12, 0.11, 0.17), (pillars[0][0] - 0.12, belt + 0.09, s * (width / 2 + 0.05)), 0.04, seg=3)
            m.box("headlight", (0.1, 0.13, 0.36), (nose - 0.07, 0.62, s * (width / 2 - 0.24)), 0.035, seg=3)
            m.box("taillight", (0.08, 0.16, 0.3), (tail + 0.05, 0.74, s * (width / 2 - 0.2)), 0.03, seg=3)
        m.box("black", (0.08, 0.13, width * 0.46), (nose - 0.04, 0.6, 0), 0.03)
        m.box("black", (0.1, 0.12, width * 0.94), (nose - 0.03, 0.36, 0), 0.04, seg=3)
        m.box("black", (0.1, 0.12, width * 0.94), (tail + 0.03, 0.4, 0), 0.04, seg=3)
        for x, y in ((nose + 0.022, 0.42), (tail - 0.022, 0.56)):
            m.box("paper", (0.01, 0.11, 0.4), (x, y, 0), 0.002)
        for s in (-1, 1):  # wipers
            m.tube("black", [(glass[0][0] - 0.02, belt + 0.02, s * 0.3 - 0.1), (glass[0][0] - 0.28, belt + 0.2, s * 0.3 + 0.12)], 0.008, seg=5, steps=1)


def sedan(m):
    body = [(-2.1, 0.27)] + arch(-1.32, 0.37, 0.27) + arch(1.33, 0.37, 0.27) + [(2.08, 0.27), (2.16, 0.45), (2.12, 0.66), (1.9, 0.76), (1.0, 0.88), (-1.55, 0.94), (-2.08, 0.92), (-2.17, 0.75), (-2.16, 0.4)]
    car(m, body, [(1.08, 0.86), (0.36, 1.36), (-0.95, 1.4), (-1.72, 0.92)], [(0.42, 1.35), (0.3, 1.41), (-0.88, 1.45), (-1.04, 1.38)],
        1.74, (-1.32, 1.33), 0.9, [(1.06, 0.38), (-0.32, -0.3), (-1.7, -0.98)], 2.16, -2.17, (0.72, -0.34, -1.15))


def hatch(m):
    body = [(-1.72, 0.27)] + arch(-1.12, 0.36, 0.27) + arch(1.2, 0.36, 0.27) + [(1.86, 0.27), (1.94, 0.45), (1.9, 0.7), (1.68, 0.82), (0.95, 0.94), (-1.6, 0.98), (-1.82, 0.92), (-1.84, 0.4)]
    car(m, body, [(1.08, 0.92), (0.4, 1.45), (-1.3, 1.47), (-1.76, 0.95)], [(0.48, 1.43), (0.36, 1.5), (-1.3, 1.52), (-1.44, 1.45)],
        1.68, (-1.12, 1.2), 0.96, [(1.06, 0.42), (-0.22, -0.2), (-1.74, -1.33)], 1.93, -1.84, (0.68, -0.24, -0.95))


def van(m):
    body = [(-2.5, 0.3)] + arch(-1.6, 0.4, 0.3) + arch(1.65, 0.4, 0.3) + [(2.42, 0.3), (2.52, 0.5), (2.46, 0.85), (2.2, 1.05), (1.78, 1.14), (1.18, 1.95), (1.0, 2.12), (-2.4, 2.16), (-2.54, 2.05), (-2.56, 0.45)]
    with m.at(rot=ALONG_Z):
        m.slab("carPaint", body, 1.86, r=0.07, seg=3)
        m.slab("carGlass", [(1.8, 1.17), (1.25, 1.9), (1.21, 1.88), (1.76, 1.13)], 1.6, r=0.0)
        for s in (-1, 1):
            z = s * 0.931
            m.slab("carGlass", [(1.55, 1.2), (1.13, 1.78), (0.62, 1.78), (0.62, 1.2)], 0.012, (0, 0, z))
            for x in (0.5, -0.95):
                m.box("black", (0.01, 1.5, 0.006), (x, 1.2, z))
            m.box("black", (2.9, 0.03, 0.02), (-0.95, 1.02, z), 0.005)
            m.box("steel", (0.16, 0.03, 0.03), (0.72, 1.02, z), 0.01)
            m.box("black", (0.12, 0.28, 0.12), (1.72, 1.32, s * 1.04), 0.04, seg=3)
            m.box("headlight", (0.1, 0.18, 0.34), (2.42, 0.82, s * 0.68), 0.04, seg=3)
            m.box("taillight", (0.05, 0.42, 0.12), (-2.54, 1.0, s * 0.82), 0.02)
            for x in (-1.6, 1.65):
                wheel(m, x, s * 0.84, 0.36)
                well(m, x, 0.38, 0.43, s * 0.72)
        m.box("black", (0.1, 0.2, 1.8), (2.47, 0.42, 0), 0.05, seg=3)
        m.box("black", (0.06, 0.16, 0.9), (2.47, 0.75, 0), 0.02)
        m.box("black", (0.1, 0.16, 1.8), (-2.54, 0.42, 0), 0.04, seg=3)
        m.box("black", (0.006, 1.6, 0.012), (-2.561, 1.25, 0))
        for s in (-1, 1):
            m.box("carGlass", (0.012, 0.5, 0.62), (-2.557, 1.62, s * 0.42), 0.0)
        for x in (2.525, -2.6):
            m.box("paper", (0.01, 0.11, 0.4), (x, 0.44, 0), 0.002)


# ------------------------------------------------------------ street furniture
def street_lamp(m):  # 5.3 m, arm to +x
    m.lathe("iron", [(0, 0), (0.17, 0), (0.175, 0.04), (0.12, 0.09), (0.1, 0.5), (0.085, 0.56), (0.07, 0.6), (0.05, 5.0), (0, 5.02)], seg=18)
    for y in (0.62, 2.9):
        m.lathe("iron", [(0.05, 0), (0.085, 0.015), (0.085, 0.045), (0.05, 0.06)], (0, y, 0), seg=18)
    m.tube("iron", [(0, 4.7, 0), (0.05, 5.1, 0), (0.35, 5.3, 0), (0.8, 5.28, 0)], (0.045, 0.034), seg=10)
    m.tube("iron", [(0.02, 4.55, 0), (0.25, 4.85, 0), (0.42, 5.28, 0)], 0.016, seg=6)
    m.slab("iron", [(0.72, 5.2), (0.74, 5.3), (0.95, 5.36), (1.35, 5.28), (1.42, 5.2)], 0.24, r=0.03)
    m.box("streetBulb", (0.5, 0.03, 0.17), (1.08, 5.19, 0), 0.012)
    m.box("paper", (0.22, 0.3, 0.004), (0, 1.7, 0.075), 0.0, (0, 0, 0.03))


def street_bench(m):  # 1.7 wide, back at -z
    for x in (-0.68, 0, 0.68):
        m.tube("iron", [(x, 0, 0.24), (x, 0.2, 0.18), (x, 0.42, 0.22)], 0.022, seg=8)
        m.tube("iron", [(x, 0, -0.24), (x, 0.3, -0.18), (x, 0.45, -0.2), (x, 0.86, -0.3)], 0.022, seg=8)
        m.tube("iron", [(x, 0.4, 0.22), (x, 0.41, -0.2)], 0.018, seg=8, steps=1)
    for z in (-0.13, -0.04, 0.05, 0.14, 0.23):
        m.box("wood", (1.7, 0.032, 0.075), (0, 0.437, z), 0.009)
    for i, y in enumerate((0.56, 0.67, 0.78)):
        m.box("wood", (1.7, 0.08, 0.028), (0, y, -0.205 - i * 0.027), 0.009, (-0.24, 0, 0))
    for x in (-0.68, 0.68):
        m.tube("iron", [(x, 0.66, -0.25), (x, 0.68, 0.0), (x, 0.64, 0.2), (x, 0.42, 0.22)], 0.016, seg=8)


def bin_(m):
    m.lathe("iron", [(0, 0.05), (0.2, 0.05), (0.22, 0.1), (0.25, 0.82), (0.235, 0.82), (0.21, 0.12), (0, 0.1)], seg=26)
    for i in range(22):
        a = i / 22 * 2 * PI
        m.tube("green", [(math.cos(a) * 0.235, 0.08, math.sin(a) * 0.235), (math.cos(a) * 0.265, 0.8, math.sin(a) * 0.265)], 0.016, seg=5, steps=1)
    m.lathe("iron", [(0.25, 0.8), (0.285, 0.81), (0.285, 0.85), (0.25, 0.86)], seg=30)
    for i in range(3):
        a = i * 2.09
        m.tube("iron", [(math.cos(a) * 0.25, 0.84, math.sin(a) * 0.25), (math.cos(a) * 0.23, 1.0, math.sin(a) * 0.23)], 0.012, seg=6, steps=1)
    m.lathe("iron", [(0, 1.09), (0.1, 1.075), (0.24, 1.02), (0.27, 0.99), (0.25, 0.985), (0, 1.03)], seg=30)
    m.cyl("iron", (0.05, 0.09, 0.06), (0, 0.03, 0))


def hydrant(m):
    m.lathe("red", [(0, 0), (0.17, 0), (0.17, 0.035), (0.12, 0.04), (0.115, 0.09), (0.11, 0.48), (0.14, 0.49), (0.14, 0.53), (0.12, 0.54), (0.105, 0.62), (0.05, 0.68), (0.03, 0.685), (0.03, 0.72), (0, 0.725)], seg=24)
    for a in (0, PI):
        m.lathe("red", [(0.06, 0), (0.06, 0.07), (0.075, 0.075), (0.075, 0.12), (0.03, 0.13), (0.025, 0.155), (0, 0.155)], (math.cos(a) * 0.09, 0.38, 0), (0, 0, -PI / 2 if a == 0 else PI / 2), seg=16)
    m.lathe("red", [(0.075, 0), (0.075, 0.07), (0.092, 0.075), (0.092, 0.125), (0.035, 0.135), (0.03, 0.16), (0, 0.16)], (0, 0.33, 0.09), (PI / 2, 0, 0), seg=18)
    for i in range(6):
        a = i * PI / 3
        m.cyl("steel", (0.012, 0.012, 0.02), (math.cos(a) * 0.148, 0.045, math.sin(a) * 0.148), seg=6)


def bus_stop(m):  # 3.4 x 1.4 x 2.5, open to +z
    for x in (-1.6, 1.6):
        for z in (-0.6, 0.45):
            m.box("iron", (0.07, 2.4, 0.07), (x, 1.2, z), 0.01)
    m.box("iron", (3.5, 0.09, 1.55), (0, 2.44, 0), 0.03, seg=3)
    m.box("white", (3.36, 0.04, 1.4), (0, 2.385, 0))
    m.box("streetBulb", (2.6, 0.02, 0.1), (0, 2.355, 0.1))
    for x in (-0.78, 0.78):
        m.box("glass", (1.5, 1.85, 0.012), (x, 1.3, -0.6))
    m.box("iron", (3.2, 0.05, 0.05), (0, 0.36, -0.6), 0.008)
    m.box("iron", (0.05, 1.95, 0.05), (0, 1.3, -0.6), 0.008)
    m.box("glass", (0.012, 1.85, 0.95), (-1.6, 1.3, -0.08))
    # lit ad panel on the other side
    m.box("iron", (0.14, 2.0, 1.1), (1.6, 1.25, -0.08), 0.02)
    m.box("shopLit", (0.15, 1.7, 0.92), (1.6, 1.27, -0.08))
    for x, c in ((1.678, "blue"), (1.522, "terracotta")):
        m.box(c, (0.006, 0.7, 0.8), (x, 1.62, -0.08))
        m.box("paper", (0.006, 0.09, 0.62), (x, 1.05, -0.08))
        m.box("paper", (0.006, 0.05, 0.44), (x, 0.9, -0.08))
    for z in (-0.4, -0.3, -0.2):
        m.box("wood", (2.4, 0.03, 0.085), (-0.2, 0.47, z), 0.008)
    for x in (-1.2, 0.8):
        m.tube("iron", [(x, 0.45, -0.2), (x, 0.35, -0.4), (x, 0.34, -0.6)], 0.02, seg=8)
    # pole with the route sign
    m.cyl("steel", (0.03, 0.03, 2.9), (-2.1, 1.45, 0.4), seg=12)
    m.box("blue", (0.5, 0.5, 0.03), (-2.1, 2.65, 0.42), 0.04, seg=3)
    m.box("paper", (0.28, 0.2, 0.006), (-2.1, 2.69, 0.438), 0.02)
    m.box("paper", (0.36, 0.05, 0.006), (-2.1, 2.5, 0.438))


def mailbox(m):
    for x in (-0.18, 0.18):
        for z in (-0.16, 0.16):
            m.box("blue", (0.05, 0.2, 0.05), (x, 0.1, z), 0.006)
    out = [(-0.24, 0.0), (0.24, 0.0), (0.24, 0.72)] + [(math.cos(i * PI / 10) * 0.24, 0.72 + math.sin(i * PI / 10) * 0.24) for i in range(1, 10)] + [(-0.24, 0.72)]
    m.slab("blue", out, 0.5, (0, 0.18, 0), ALONG_Z, r=0.012)
    m.box("blue", (0.42, 0.2, 0.03), (0, 0.93, 0.235), 0.01, (-0.3, 0, 0))
    m.box("steel", (0.24, 0.02, 0.03), (0, 0.97, 0.262), 0.006, (-0.3, 0, 0))
    m.box("paper", (0.26, 0.16, 0.004), (0, 0.62, 0.242), 0.004)


def planter(m):  # 1.6 x 0.5 with shrubs
    m.box("concrete", (1.6, 0.46, 0.5), (0, 0.23, 0), 0.03, seg=3)
    m.box("soil", (1.48, 0.02, 0.38), (0, 0.455, 0))
    blobs = [((x, 0.66 + 0.05 * (i % 2), 0), (0.34, 0.28, 0.26)) for i, x in enumerate((-0.52, -0.05, 0.45))]
    crown(m, blobs, 620, 0.13)


def bike(m):  # along x, 1.7 long
    for x in (-0.52, 0.52):
        ring = [(x + math.cos(a) * 0.33, 0.34 + math.sin(a) * 0.33, 0) for a in [k * PI / 6 for k in range(13)]]
        m.tube("rubber", ring, 0.019, seg=8, steps=3, closed=True)
        m.tube("steel", [(x + (p[0] - x) * 0.94, 0.34 + (p[1] - 0.34) * 0.94, 0) for p in ring], 0.008, seg=5, steps=3, closed=True)
        for i in range(10):
            a = i * PI / 10
            m.tube("steel", [(x - math.cos(a) * 0.31, 0.34 - math.sin(a) * 0.31, 0), (x + math.cos(a) * 0.31, 0.34 + math.sin(a) * 0.31, 0)], 0.0018, seg=4, steps=1)
        m.cyl("steel", (0.024, 0.024, 0.1), (x, 0.34, 0), (PI / 2, 0, 0), seg=12)
    pts = {"rear": (-0.52, 0.34, 0), "crank": (-0.08, 0.3, 0), "seat": (-0.2, 0.78, 0), "head": (0.36, 0.82, 0), "low": (0.38, 0.7, 0)}
    for a, b, r in (("crank", "seat", 0.016), ("seat", "head", 0.015), ("crank", "low", 0.018), ("rear", "seat", 0.01), ("rear", "crank", 0.01)):
        m.tube("teal", [pts[a], pts[b]], r, seg=8, steps=1)
    m.tube("teal", [(0.35, 0.9, 0), (0.39, 0.66, 0), (0.52, 0.34, 0)], 0.014, seg=8)
    m.tube("steel", [(0.3, 0.98, -0.27), (0.36, 0.98, -0.12), (0.36, 0.95, 0), (0.36, 0.98, 0.12), (0.3, 0.98, 0.27)], 0.011, seg=8)
    for s in (-1, 1):
        m.tube("black", [(0.31, 0.98, s * 0.2), (0.27, 0.98, s * 0.29)], 0.017, seg=8, steps=1)
        m.tube("steel", [(-0.08, 0.3, s * 0.05), (-0.08 + s * 0.12, 0.3 - s * 0.1, s * 0.07)], 0.009, seg=6, steps=1)
        m.box("black", (0.09, 0.02, 0.07), (-0.08 + s * 0.12, 0.3 - s * 0.1, s * 0.11), 0.005)
    m.tube("steel", [(-0.2, 0.76, 0), (-0.225, 0.9, 0)], 0.011, seg=8, steps=1)
    m.box("black", (0.26, 0.05, 0.13), (-0.23, 0.92, 0), 0.022, seg=3, taper=(0.9, 0.8))
    m.lathe("steel", [(0, -0.004), (0.085, -0.004), (0.085, 0.004), (0, 0.004)], (-0.08, 0.3, 0.035), (PI / 2, 0, 0), seg=24)


def traffic_sign(m):
    m.cyl("steel", (0.028, 0.028, 2.7), (0, 1.35, 0), seg=12)
    m.lathe("red", [(0, 0.008), (0.3, 0.008), (0.31, 0), (0.3, -0.008), (0, -0.008)], (0, 2.4, 0.036), (PI / 2, 0, 0), seg=36)
    m.lathe("paper", [(0, 0.011), (0.24, 0.011), (0.24, 0.008)], (0, 2.4, 0.036), (PI / 2, 0, 0), seg=36)
    m.box("black", (0.055, 0.25, 0.004), (-0.055, 2.4, 0.049))  # P
    m.tube("black", [(-0.05, 2.5, 0.049), (0.06, 2.49, 0.049), (0.06, 2.41, 0.049), (-0.05, 2.4, 0.049)], 0.024, seg=6, flat=1)
    m.box("red", (0.6, 0.05, 0.006), (0, 2.4, 0.052), 0, (0, 0, -PI / 4))


def railing(m):  # 2 m stretch, 0.95 high
    m.box("iron", (2.0, 0.035, 0.05), (0, 0.95, 0), 0.008)
    m.box("iron", (2.0, 0.025, 0.03), (0, 0.1, 0), 0.004)
    for i in range(16):
        m.box("iron", (0.014, 0.84, 0.014), (-0.9375 + i * 0.125, 0.52, 0))
    for x in (-0.985, 0.985):
        m.box("iron", (0.035, 0.97, 0.035), (x, 0.485, 0), 0.005)


def condenser(m):  # outdoor unit, 0.8 x 0.3 x 0.62, fan to +z
    m.box("white", (0.8, 0.56, 0.3), (0, 0.34, 0), 0.02, seg=3)
    for x in (-0.3, 0.3):
        m.box("black", (0.05, 0.06, 0.34), (x, 0.03, 0), 0.006)
    m.lathe("black", [(0, 0.003), (0.23, 0.003), (0.24, 0)], (-0.1, 0.34, 0.15), (PI / 2, 0, 0), seg=32)
    for r in (0.07, 0.115, 0.16, 0.205):
        m.lathe("steel", [(r, 0.012), (r + 0.006, 0.016), (r + 0.012, 0.012)], (-0.1, 0.34, 0.15), (PI / 2, 0, 0), seg=28)
    for i in range(4):
        m.box("steel", (0.46, 0.008, 0.008), (-0.1, 0.34, 0.166), 0, (0, 0, i * PI / 4))
    for i in range(8):
        m.box("cream", (0.14, 0.012, 0.004), (0.29, 0.18 + i * 0.04, 0.151))
    m.tube("rubber", [(0.4, 0.16, -0.05), (0.46, 0.15, -0.08), (0.47, 0.05, -0.2), (0.47, 0.02, -0.5)], 0.016, seg=7)


def column(m):  # 0.44 square, 2.8 high
    m.box("trim", (0.52, 0.22, 0.52), (0, 0.11, 0), 0.02)
    m.box("stucco", (0.4, 2.8, 0.4), (0, 1.4, 0), 0.025, seg=3)
    m.box("trim", (0.44, 0.05, 0.44), (0, 0.25, 0), 0.015)
    m.box("trim", (0.46, 0.06, 0.46), (0, 2.55, 0), 0.015)
    m.box("trim", (0.54, 0.16, 0.54), (0, 2.71, 0), 0.03)


run({
    "treeRound": tree_round, "treeTall": tree_tall, "treeWide": tree_wide, "bush": bush, "planter": planter,
    "sedan": sedan, "hatch": hatch, "van": van, "bike": bike,
    "streetLamp": street_lamp, "streetBench": street_bench, "bin": bin_, "hydrant": hydrant, "busStop": bus_stop,
    "mailbox": mailbox, "trafficSign": traffic_sign, "railing": railing, "condenser": condenser, "column": column,
})
