"""Soft and organic models of the game (duvet, pillow, curtain, armchair, plant) -> src/world/models/*.glb

blender --background --factory-startup --python scripts/blender/soft_models.py -- <out dir> <all|bed,curtain,armchair,plant> [preview.png]

Units in meters, Blender axes (z up). Export turns them into the game axes: game (x, y, z) = blender (x, z, -y).
Meshes carry no material: colors and fabrics are applied in React (world/furniture/SoftMesh.tsx).
"""
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
ONLY = argv[1].split(",") if len(argv) > 1 and argv[1] != "all" else ["bed", "curtain", "armchair", "plant"]
PREVIEW = argv[2] if len(argv) > 2 else None
random.seed(7)


def add(name, bm, smooth=True):
    me = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = smooth
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob


def bake(ob):
    """Applies every modifier at the current frame."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = me
    for p in me.polygons:
        p.use_smooth = True
    return ob


def simulate(frames):
    sc = bpy.context.scene
    sc.frame_start, sc.frame_end = 1, frames
    for f in range(1, frames + 1):
        sc.frame_set(f)


def cloth(ob, mass=0.35, bend=0.8, pressure=None, gravity=1.0):
    m = ob.modifiers.new("cloth", "CLOTH")
    m.point_cache.frame_end = 300
    s = m.settings
    s.quality, s.mass, s.air_damping = 8, mass, 2.0
    s.tension_stiffness = s.compression_stiffness = 18
    s.shear_stiffness, s.bending_stiffness = 6, bend
    s.effector_weights.gravity = gravity
    if pressure is not None:
        s.use_pressure, s.uniform_pressure_force = True, pressure
    m.collision_settings.distance_min = 0.008
    return m


def rounded_box(size, bevel, segments=4):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=segments, profile=0.5, affect="EDGES")
    return bm


def grid_box(size, cuts):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    return bm


def cushion(name, size, puff, cuts=17):
    """Plump cushion: thickness swells to the middle, corners stay pinched, with light dents."""
    bm = grid_box((size[0], size[1], size[2]), cuts)
    for v in bm.verts:
        u, w = 2 * v.co.x / size[0], 2 * v.co.y / size[1]
        full = max(0.0, (1 - u ** 4) * (1 - w ** 4)) ** 0.5
        side = v.co.z / (size[2] / 2)
        dent = 0.004 * math.sin(9 * u + 2) * math.sin(7 * w + 1)
        v.co.z = side * (size[2] * 0.1 + (size[2] * 0.4 + puff) * full + dent * full)
        v.co.x *= 1 - 0.035 * w * w
        v.co.y *= 1 - 0.035 * u * u
    return add(name, bm)


# ---------------------------------------------------------------- bed: mattress top at z 0.48
def make_duvet():
    mattress = add("mattress", rounded_box((1.32, 1.8, 0.22), 0.05))
    mattress.location = (0, -0.01, 0.37)
    c = mattress.modifiers.new("col", "COLLISION")
    mattress.collision.thickness_outer = 0.012
    mattress.collision.cloth_friction = 30
    nx, ny, w, y0, y1 = 56, 46, 1.82, -1.16, 0.4
    bm = bmesh.new()
    rows = [[bm.verts.new((w * (i / nx - 0.5), y0 + (y1 - y0) * j / ny,
                           0.57 + 0.035 * math.sin(i * 0.42 + j * 0.3) * math.sin(j * 0.33 - i * 0.12) + random.uniform(-0.003, 0.003)))
             for i in range(nx + 1)] for j in range(ny + 1)]
    for j in range(ny):
        for i in range(nx):
            bm.faces.new((rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]))
    ob = add("Duvet", bm)
    cloth(ob, mass=0.4, bend=0.35)
    simulate(70)
    bake(ob)
    s = ob.modifiers.new("thick", "SOLIDIFY")
    s.thickness, s.offset = 0.028, 1
    sm = ob.modifiers.new("smooth", "SMOOTH")
    sm.factor, sm.iterations = 0.5, 2
    bake(ob)
    bpy.data.objects.remove(mattress)
    return ob


# ---------------------------------------------------------------- curtain panel: 1 x 1, hanging from z 0 to -1
def make_curtain():
    nx, nz, folds = 56, 14, 6
    bm = bmesh.new()
    rows = []
    for j in range(nz + 1):
        t = j / nz
        row = []
        for i in range(nx + 1):
            u = i / nx
            a = u * folds * 2 * math.pi
            depth = 0.024 + 0.012 * t
            y = depth * math.sin(a + 0.5 * math.sin(3 * u + 2 * t)) + 0.006 * math.sin(2.3 * a + 4 * t)
            x = (u - 0.5) * (1 + 0.05 * t) + 0.012 * math.cos(a) * t
            row.append(bm.verts.new((x, y, -t)))
        rows.append(row)
    for j in range(nz):
        for i in range(nx):
            bm.faces.new((rows[j][i], rows[j + 1][i], rows[j + 1][i + 1], rows[j][i + 1]))
    return add("Curtain", bm)


# ---------------------------------------------------------------- armchair: 0.78 x 0.78, front to game +z (blender -y)
def make_armchair():
    parts = []

    def block(size, at, bevel=0.05, rot=0.0):
        ob = add("b", rounded_box(size, bevel, 5))
        ob.matrix_world = Matrix.Translation(at) @ Matrix.Rotation(rot, 4, "X")
        parts.append(ob)

    block((0.76, 0.72, 0.18), (0, 0, 0.23))
    for s in (-1, 1):
        block((0.14, 0.74, 0.42), (s * 0.32, 0, 0.37), 0.06)
    block((0.76, 0.17, 0.66), (0, 0.29, 0.5), 0.07, math.radians(-7))
    frame = join("ArmchairFrame", parts)
    seat = cushion("ArmchairSeat", (0.5, 0.54, 0.15), 0.02)
    seat.location = (0, -0.09, 0.4)
    back = cushion("ArmchairBack", (0.48, 0.42, 0.13), 0.025)
    back.matrix_world = Matrix.Translation((0, 0.17, 0.65)) @ Matrix.Rotation(math.radians(80), 4, "X")
    return [frame, seat, back]


def join(name, obs):
    bm = bmesh.new()
    for ob in obs:
        bpy.context.view_layer.update()
        me = ob.data.copy()
        me.transform(ob.matrix_world)
        bm.from_mesh(me)
        bpy.data.objects.remove(ob)
    return add(name, bm)


# ---------------------------------------------------------------- plant: broad arching leaves and stems, from z 0 (soil) to ~1
def make_plant():
    leaves, stems = bmesh.new(), bmesh.new()
    golden = math.pi * (3 - math.sqrt(5))
    n = 27
    for k in range(n):
        f = k / (n - 1)
        az = k * golden
        reach = 0.12 + 0.2 * (1 - f) + random.uniform(-0.02, 0.03)
        height = 0.24 + 0.55 * f + random.uniform(-0.03, 0.03)
        length, width = 0.36 - 0.1 * f, 0.17 - 0.05 * f
        out = Vector((math.cos(az), math.sin(az), 0))
        side = Vector((-out.y, out.x, 0))
        tip = out * reach + Vector((0, 0, height))
        prev = None
        for i in range(7):  # stem
            t = i / 6
            p = out * (0.02 + (reach - 0.02) * t ** 1.8) + Vector((0, 0, height * t))
            ring = [stems.verts.new(p + (out * math.cos(a) + side * math.sin(a)) * (0.006 - 0.003 * t))
                    for a in (0, 2.094, 4.189)]
            if prev:
                for q in range(3):
                    stems.faces.new((prev[q], prev[(q + 1) % 3], ring[(q + 1) % 3], ring[q]))
            prev = ring
        rows, p = [], tip.copy()
        pitch = 0.9 - 0.5 * (1 - f)
        steps = 9
        for i in range(steps + 1):  # leaf blade, bending down
            t = i / steps
            half = width * math.sin(math.pi * min(1, 0.06 + 0.94 * t) ** 0.72) * 0.5
            row = []
            for q in (-1, -0.5, 0, 0.5, 1):
                lift = 0.32 * abs(q) * half + 0.006 * math.sin(t * 14 + q * 2) * abs(q)
                row.append(leaves.verts.new(p + side * (q * half) + Vector((0, 0, lift))))
            rows.append(row)
            ang = pitch - 1.9 * t
            p = p + (out * math.cos(ang) + Vector((0, 0, math.sin(ang)))) * (length / steps)
        for i in range(steps):
            for q in range(4):
                leaves.faces.new((rows[i][q], rows[i + 1][q], rows[i + 1][q + 1], rows[i][q + 1]))
    return [add("PlantLeaves", leaves), add("PlantStems", stems)]


def export(name, obs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_yup=True, export_apply=True,
                              export_materials="NONE", export_animations=False, export_texcoords=False)
    tris = sum(len(p.vertices) - 2 for o in obs for p in o.data.polygons)
    lo = [min((o.matrix_world @ v.co)[a] for o in obs for v in o.data.vertices) for a in range(3)]
    hi = [max((o.matrix_world @ v.co)[a] for o in obs for v in o.data.vertices) for a in range(3)]
    print("MODEL", name, "tris", tris, "kB", os.path.getsize(path) // 1024, "min", [round(v, 3) for v in lo], "max", [round(v, 3) for v in hi])


def preview(groups):
    """Contact sheet of the models only, to check the shapes."""
    x = 0
    for obs, width in groups:
        for o in obs:
            o.matrix_world = Matrix.Translation((x + width / 2, 0, 0)) @ o.matrix_world
        x += width
    floor = add("floor", grid_box((40, 40, 0.01), 1))
    floor.location.z = -0.005
    sc = bpy.context.scene
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
    sun.data.energy, sun.rotation_euler = 3, (0.8, 0.3, -0.6)
    sc.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.location, cam.rotation_euler = (x / 2, -2.6 - x, 1.4 + x * 0.35), (math.radians(72), 0, 0)
    cam.data.lens = 46
    sc.collection.objects.link(cam)
    sc.camera = cam
    sc.render.engine = "BLENDER_WORKBENCH"
    sc.display.shading.light = "STUDIO"
    sc.display.shading.show_cavity = True
    sc.display.shading.show_shadows = True
    sc.render.resolution_x, sc.render.resolution_y = 1500, 700
    sc.render.filepath = PREVIEW
    bpy.ops.render.render(write_still=True)


for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
os.makedirs(OUT, exist_ok=True)
sheet = []
if "bed" in ONLY:
    duvet, pillow = make_duvet(), cushion("Pillow", (0.58, 0.38, 0.12), 0.015)
    export("bed", [duvet, pillow])
    pillow.location = (0, 0.65, 0.57)
    sheet.append(([duvet, pillow], 2.1))
for name, build, width in (("curtain", make_curtain, 1.4), ("armchair", make_armchair, 1.2), ("plant", make_plant, 1.2)):
    if name in ONLY:
        made = build()
        made = made if isinstance(made, list) else [made]
        bpy.context.view_layer.update()
        export(name, made)
        if name == "curtain":
            made[0].location.z = 1.1
        sheet.append((made, width))
bpy.context.view_layer.update()
if PREVIEW:
    preview(sheet)
