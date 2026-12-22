"""Modeling helpers for the game assets.

Everything is written in GAME axes (x right, y up, z to the front, meters) and one mesh is made per material slot.
The slot names are the keys of src/world/models/slots.json, which holds the colors for Blender's preview and the game.
UVs leave here in meters: the game divides them by the size of each texture tile.
"""
import json
import math
import os
import random
import struct
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "src", "world", "models")
SLOTS = json.load(open(os.path.join(OUT, "slots.json"), encoding="utf-8"))
TO_BLENDER = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
PI = math.pi


def place(at=(0, 0, 0), rot=(0, 0, 0)):
    """Same matrix as three.js position + Euler XYZ."""
    return (Matrix.Translation(at) @ Matrix.Rotation(rot[0], 4, "X") @ Matrix.Rotation(rot[1], 4, "Y")
            @ Matrix.Rotation(rot[2], 4, "Z"))


def spline(points, steps=6):
    """Catmull-Rom through the points."""
    p = [Vector(q) for q in points]
    if len(p) < 3 or steps < 2:
        return p
    ext = [p[0] * 2 - p[1]] + p + [p[-1] * 2 - p[-2]]
    out = []
    for i in range(1, len(ext) - 2):
        a, b, c, d = ext[i - 1:i + 3]
        for k in range(steps):
            t = k / steps
            out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out + [p[-1]]


class Model:
    def __init__(self, name, sharp=38):
        self.name, self.sharp, self.slots, self.base = name, sharp, {}, [Matrix.Identity(4)]
        self.normals = {}  # slots shaded with given normals (foliage)

    # -- groups: everything added inside `with m.at(...)` moves together
    def at(self, at=(0, 0, 0), rot=(0, 0, 0), scale=1.0):
        model = self

        class Group:
            def __enter__(self):
                model.base.append(model.base[-1] @ place(at, rot) @ Matrix.Scale(scale, 4))

            def __exit__(self, *_):
                model.base.pop()
        return Group()

    def commit(self, slot, bm, at=(0, 0, 0), rot=(0, 0, 0), grain=None):
        if slot not in SLOTS:
            raise KeyError(f"slot {slot} is not in slots.json")
        bm.normal_update()
        uv = bm.loops.layers.uv.verify()
        if grain is None:
            co = [v.co for v in bm.verts]
            ext = [max(c[a] for c in co) - min(c[a] for c in co) for a in range(3)]
            grain = ext.index(max(ext))
        shift = random.random() * 3, random.random() * 3
        for f in bm.faces:
            n = [abs(c) for c in f.normal]
            k = n.index(max(n))
            u, v = (2, 1) if k == 0 else (0, 2) if k == 1 else (0, 1)
            if grain == v:
                u, v = v, u
            for lp in f.loops:
                lp[uv].uv = (lp.vert.co[u] + shift[0], lp.vert.co[v] + shift[1])
        bm.transform(self.base[-1] @ place(at, rot))
        tmp = bpy.data.meshes.new("tmp")
        bm.to_mesh(tmp)
        bm.free()
        if slot not in self.slots:
            self.slots[slot] = bmesh.new()
            self.slots[slot].loops.layers.uv.verify()
        self.slots[slot].from_mesh(tmp)
        bpy.data.meshes.remove(tmp)

    # -- shapes
    def box(self, slot, size, at=(0, 0, 0), r=0.0, rot=(0, 0, 0), seg=2, bend=0.0, taper=None):
        """Block with rounded edges. `bend` curves it along x (z grows to the ends); `taper` scales the top (x, z)."""
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.scale(bm, vec=size, verts=bm.verts)
        if taper:
            for v in bm.verts:
                if v.co.y > 0:
                    v.co.x *= taper[0]
                    v.co.z *= taper[1]
        r = min(r, min(size) * 0.49)
        if r > 0.0004:
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=seg, profile=0.5, affect="EDGES")
        if bend:
            half = size[0] / 2
            for i in range(1, 12):
                x = -half + size[0] * i / 12
                bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(x, 0, 0), plane_no=(1, 0, 0))
            for v in bm.verts:
                v.co.z += bend * (v.co.x / half) ** 2
        self.commit(slot, bm, at, rot)

    def cyl(self, slot, r, at=(0, 0, 0), rot=(0, 0, 0), seg=20, bevel=0.0):
        """r = (top radius, bottom radius, height), axis y."""
        rt, rb, h = r
        b = min(bevel, h * 0.45, max(rt, rb) * 0.9)
        prof = [(0, -h / 2), (rb - b, -h / 2)] + ([(rb, -h / 2 + b)] if b else []) + ([(rt, h / 2 - b)] if b else []) + [(rt - b, h / 2), (0, h / 2)]
        self.lathe(slot, prof, at, rot, seg)

    def lathe(self, slot, profile, at=(0, 0, 0), rot=(0, 0, 0), seg=28, scale=(1, 1)):
        """Turns the (radius, y) profile around y. `scale` flattens it in x, z."""
        bm = bmesh.new()
        rings = []
        for rad, y in profile:
            if rad < 1e-5:
                rings.append([bm.verts.new((0, y, 0))])
            else:
                rings.append([bm.verts.new((math.cos(2 * PI * i / seg) * rad * scale[0], y, math.sin(2 * PI * i / seg) * rad * scale[1]))
                              for i in range(seg)])
        for a, b in zip(rings, rings[1:]):
            for i in range(seg):
                j = (i + 1) % seg
                if len(a) == 1 and len(b) == 1:
                    break
                if len(a) == 1:
                    bm.faces.new((a[0], b[i], b[j]))
                elif len(b) == 1:
                    bm.faces.new((a[i], b[0], a[j]))
                else:
                    bm.faces.new((a[i], b[i], b[j], a[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        self.commit(slot, bm, at, rot, grain=1)

    def tube(self, slot, points, r, seg=8, steps=6, at=(0, 0, 0), rot=(0, 0, 0), closed=False, flat=1.0):
        """Round bar along the points. `r` is a radius or (start, end)."""
        path = spline(points, steps)
        r0, r1 = r if isinstance(r, tuple) else (r, r)
        bm = bmesh.new()
        rings, up = [], None
        n = len(path)
        for i, p in enumerate(path):
            a = path[i - 1] if i else (path[-2] if closed else p)
            b = path[i + 1] if i < n - 1 else (path[1] if closed else p)
            d = (b - a).normalized()
            if up is None:
                up = d.orthogonal().normalized()
            up = (up - d * up.dot(d)).normalized()
            side = d.cross(up)
            rad = r0 + (r1 - r0) * i / (n - 1)
            rings.append([bm.verts.new(p + (up * math.cos(2 * PI * k / seg) * flat + side * math.sin(2 * PI * k / seg)) * rad) for k in range(seg)])
        for a, b in zip(rings, rings[1:]):
            for k in range(seg):
                bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
        if not closed:
            bm.faces.new(rings[0][::-1])
            bm.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        self.commit(slot, bm, at, rot)

    def slab(self, slot, outline, depth, at=(0, 0, 0), rot=(0, 0, 0), r=0.0, seg=2, top=1.0):
        """Polygon (x, y) extruded along z. `top` narrows the depth of the highest points (car cabins)."""
        bm = bmesh.new()
        lo, hi = min(p[1] for p in outline), max(p[1] for p in outline)
        def z(y):
            return depth / 2 * (1 + (top - 1) * (y - lo) / (hi - lo))
        a = [bm.verts.new((x, y, -z(y))) for x, y in outline]
        b = [bm.verts.new((x, y, z(y))) for x, y in outline]
        bm.faces.new(a)
        bm.faces.new(b[::-1])
        for i in range(len(a)):
            j = (i + 1) % len(a)
            bm.faces.new((a[i], b[i], b[j], a[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if r:
            edges = [e for e in bm.edges if e.calc_face_angle(0) > 0.5]
            bmesh.ops.bevel(bm, geom=edges, offset=r, segments=seg, profile=0.5, affect="EDGES", clamp_overlap=True)
        self.commit(slot, bm, at, rot)

    def cushion(self, slot, size, at=(0, 0, 0), rot=(0, 0, 0), puff=0.02, cuts=9, pinch=0.3):
        """Soft block, thicker in the middle: seats, pads and folded cloth. Thickness is y."""
        w, h, d = size
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
        for v in bm.verts:
            u, t, q = v.co.x * 2, v.co.y * 2, v.co.z * 2
            full = max(0.0, (1 - u ** 4) * (1 - q ** 4)) ** 0.5
            v.co = (u * w / 2 * (1 - 0.03 * q * q) * (1 - 0.02 * t * t), t * (h / 2 * (pinch + (1 - pinch) * full) + puff * full),
                    q * d / 2 * (1 - 0.03 * u * u) * (1 - 0.02 * t * t))
        self.commit(slot, bm, at, rot)

    def quad(self, slot, w, h, at=(0, 0, 0), rot=(0, 0, 0)):
        """Single face looking at +z."""
        bm = bmesh.new()
        bm.faces.new([bm.verts.new(p) for p in ((-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0))])
        self.commit(slot, bm, at, rot)

    def leaves(self, slot, blobs, count, size):
        """Leaf cards spread over ellipsoids (center, radii). Shaded as the volume they cover, so the crown looks soft."""
        bm = bmesh.new()
        uv = bm.loops.layers.uv.verify()
        normals = self.normals.setdefault(slot, [])
        area = [r[0] * r[1] + r[1] * r[2] + r[0] * r[2] for _, r in blobs]
        base = self.base[-1]
        for _ in range(count):
            c, r = random.choices(blobs, area)[0]
            n = Vector([random.gauss(0, 1) for _ in range(3)]).normalized()
            p = Vector(c) + Vector((n.x * r[0], n.y * r[1], n.z * r[2])) * random.uniform(0.86, 1.1)
            out = Vector((n.x / r[0], n.y / r[1], n.z / r[2])).normalized()
            face = (out + Vector([random.gauss(0, 0.55) for _ in range(3)])).normalized()
            if face.dot(out) < 0:  # front of the leaf always outwards: the back side is shaded inverted
                face = -face
            a = face.orthogonal().normalized()
            a = Matrix.Rotation(random.uniform(0, 6.28), 3, face) @ a
            b = face.cross(a)
            k = size * random.uniform(0.7, 1.25)
            tip = -0.25 * k * face
            f = bm.faces.new([bm.verts.new(p + q) for q in (-a * k * 0.55, -b * k * 0.3, a * k * 0.6 + tip, b * k * 0.3)])
            for lp in f.loops:
                lp[uv].uv = (0, 0)
            shade = (out * 0.75 + face * 0.25).normalized()
            normals += [base.to_3x3() @ shade] * 4
        bm.transform(base)
        tmp = bpy.data.meshes.new("tmp")
        bm.to_mesh(tmp)
        bm.free()
        if slot not in self.slots:
            self.slots[slot] = bmesh.new()
            self.slots[slot].loops.layers.uv.verify()
        self.slots[slot].from_mesh(tmp)
        bpy.data.meshes.remove(tmp)

    def blob(self, slot, r, at, noise=0.12, sub=2):
        """Lumpy ball: core of a tree crown."""
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
        for v in bm.verts:
            v.co = Vector((v.co.x * r[0], v.co.y * r[1], v.co.z * r[2])) * (1 + random.uniform(-noise, noise))
        self.commit(slot, bm, at)

    # -- output
    def finish(self):
        obs = []
        for slot, bm in self.slots.items():
            bm.transform(TO_BLENDER)
            me = bpy.data.meshes.new(f"{self.name}.{slot}")
            bm.to_mesh(me)
            bm.free()
            for p in me.polygons:
                p.use_smooth = True
            me.set_sharp_from_angle(angle=math.radians(self.sharp))
            ob = bpy.data.objects.new(slot, me)
            bpy.context.collection.objects.link(ob)
            if slot in self.normals:
                me.normals_split_custom_set_from_vertices([(TO_BLENDER.to_3x3() @ n).normalized() for n in self.normals[slot]])
            else:
                w = ob.modifiers.new("w", "WEIGHTED_NORMAL")
                w.keep_sharp = True
            ob.color = (*[int(SLOTS[slot]["color"][i:i + 2], 16) / 255 for i in (1, 3, 5)], 1)
            obs.append(ob)
        return obs


DONE = []


def compact(path):
    """Shrinks a GLB: UVs only where the slot has a texture, normals in 8 bits (KHR_mesh_quantization)."""
    raw = open(path, "rb").read()
    n = struct.unpack("<I", raw[12:16])[0]
    doc, blob = json.loads(raw[20:20 + n]), raw[28 + n:]
    views, accs, out = [], [], bytearray()

    def keep(index, small=False):
        a = dict(doc["accessors"][index])
        v = doc["bufferViews"][a["bufferView"]]
        size = {5123: 2, 5125: 4, 5126: 4}[a["componentType"]] * {"SCALAR": 1, "VEC2": 2, "VEC3": 3}[a["type"]]
        start = v.get("byteOffset", 0) + a.pop("byteOffset", 0)
        data = blob[start:start + size * a["count"]]
        view = {"buffer": 0, "target": v.get("target", 34962)}
        if small:
            f = struct.unpack(f"<{a['count'] * 3}f", data)
            data = b"".join(struct.pack("<4b", *[max(-127, min(127, round(c * 127))) for c in f[i:i + 3]], 0) for i in range(0, len(f), 3))
            a.update(componentType=5120, normalized=True)
            view["byteStride"] = 4
        view.update(byteOffset=len(out), byteLength=len(data))
        out.extend(data + b"\0" * (-len(data) % 4))
        views.append(view)
        accs.append({**a, "bufferView": len(views) - 1})
        return len(accs) - 1

    for node in doc["nodes"]:
        if "mesh" not in node:
            continue
        for prim in doc["meshes"][node["mesh"]]["primitives"]:
            at = prim["attributes"]
            prim["indices"] = keep(prim["indices"])
            prim["attributes"] = {"POSITION": keep(at["POSITION"]), "NORMAL": keep(at["NORMAL"], True)}
            if "texture" in SLOTS[node["name"]]:
                prim["attributes"]["TEXCOORD_0"] = keep(at["TEXCOORD_0"])
    doc.update(bufferViews=views, accessors=accs, buffers=[{"byteLength": len(out)}],
               extensionsUsed=["KHR_mesh_quantization"], extensionsRequired=["KHR_mesh_quantization"])
    text = json.dumps(doc, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    with open(path, "wb") as f:
        f.write(struct.pack("<4sII", b"glTF", 2, 28 + len(text) + len(out)))
        f.write(struct.pack("<I4s", len(text), b"JSON") + text + struct.pack("<I4s", len(out), b"BIN\0") + out)


def export(model, keep=None):
    obs = model.finish()
    bpy.ops.object.select_all(action="DESELECT")
    for o in obs:
        o.select_set(True)
        # the node name is the slot, which must not get a .001 suffix
        o.name = o.data.name.split(".")[1]
    path = os.path.join(OUT, model.name + ".glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_yup=True, export_apply=True,
                              export_materials="NONE", export_animations=False, export_texcoords=True)
    compact(path)
    dg = bpy.context.evaluated_depsgraph_get()
    vs = [v.co for o in obs for v in o.data.vertices]
    lo = [min(v[a] for v in vs) for a in range(3)]
    hi = [max(v[a] for v in vs) for a in range(3)]
    tris = sum(len(p.vertices) - 2 for o in obs for p in o.evaluated_get(dg).data.polygons)
    print(f"MODEL {model.name:14} tris {tris:6} kB {os.path.getsize(path) // 1024:4}  x {lo[0]:.2f}..{hi[0]:.2f}  y {lo[2]:.2f}..{hi[2]:.2f}  z {-hi[1]:.2f}..{-lo[1]:.2f}")
    for o in obs:
        o.name = "done"
    DONE.append((obs, lo, hi))


def sheet(path, cols=6, turn=-0.6):
    """Contact sheet of everything exported in this run, each model scaled to fill its cell."""
    sc = bpy.context.scene
    cols = min(cols, len(DONE))
    rows = math.ceil(len(DONE) / cols)
    tilt = math.radians(66)
    up = Vector((0, math.cos(tilt), math.sin(tilt)))
    for i, (obs, lo, hi) in enumerate(DONE):
        size = Vector(hi) - Vector(lo)
        k = 0.92 / max(math.hypot(size.x, size.y) * 0.95, size.z * 0.95 + 0.3 * math.hypot(size.x, size.y))
        at = Vector((i % cols, 0, 0)) - up * (i // cols)
        for o in obs:
            o.matrix_world = Matrix.Translation(at) @ Matrix.Rotation(turn, 4, "Z") @ Matrix.Scale(k, 4) @ Matrix.Translation(-(Vector(lo) + Vector(hi)) / 2)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = max(cols, rows)
    cam.location = Vector(((cols - 1) / 2, 0, 0)) - up * ((rows - 1) / 2) + Vector((0, -math.sin(tilt), math.cos(tilt))) * 50
    cam.rotation_euler = (tilt, 0, 0)
    sc.collection.objects.link(cam)
    sc.camera = cam
    sc.world = sc.world or bpy.data.worlds.new("w")
    sc.render.engine = "BLENDER_WORKBENCH"
    sh = sc.display.shading
    sh.light, sh.color_type, sh.show_cavity, sh.cavity_type = "STUDIO", "OBJECT", True, "BOTH"
    sh.background_type, sh.background_color = "VIEWPORT", (0.8, 0.8, 0.78)
    sc.view_settings.view_transform = "Standard"
    sc.render.resolution_x, sc.render.resolution_y = 260 * cols, 260 * rows
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)


def run(builders):
    """args: <all|name,name> [sheet.png]"""
    argv = sys.argv[sys.argv.index("--") + 1:]
    only = None if argv[0] == "all" else argv[0].split(",")
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    for name, build in builders.items():
        if only and name not in only:
            continue
        random.seed(name)
        m = Model(name)
        build(m)
        export(m)
    if len(argv) > 1:
        sheet(argv[1])
