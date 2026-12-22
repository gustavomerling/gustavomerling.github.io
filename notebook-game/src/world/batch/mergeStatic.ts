import { BufferAttribute, BufferGeometry, Matrix3, Matrix4, Mesh, MeshStandardMaterial, Vector3, type Object3D } from 'three';

// Joins the still meshes of a group that look the same into one mesh each: a room goes from hundreds of draw calls to a few dozen.
// The originals stay in the scene, invisible, because the E ray still needs to know what it hit.

export interface Merged {
  /** What is really drawn now: the joined meshes and the ones that could not be joined. */
  drawn: Object3D[];
  /** Parts that move by themselves (`userData.live`). */
  live: Object3D[];
  undo: () => void;
}

const NO_RAY = () => null;
const v = new Vector3();

const canMerge = (o: Object3D): o is Mesh<BufferGeometry, MeshStandardMaterial> => {
  const m = (o as Mesh).material;
  return (o as Mesh).isMesh && o.type === 'Mesh' && o.visible && m instanceof MeshStandardMaterial && !m.transparent && !m.emissiveMap;
};

// Same look and same shadow. A material that changes during the game (`userData.shared`) only joins itself.
function lookOf({ material: m, castShadow, receiveShadow }: Mesh<BufferGeometry, MeshStandardMaterial>) {
  if (m.userData.shared) return `${m.uuid} ${castShadow} ${receiveShadow}`;
  const glow = m.emissive.getHex() ? `${m.emissive.getHex()} ${m.emissiveIntensity}` : '';
  return [m.color.getHex(), m.roughness, m.metalness, m.map?.uuid, glow, m.side, castShadow, receiveShadow].join(' ');
}

function join(meshes: Mesh<BufferGeometry, MeshStandardMaterial>[], toRoot: Matrix4) {
  const textured = !!meshes[0].material.map;
  let vertices = 0;
  let corners = 0;
  for (const { geometry: g } of meshes) {
    vertices += g.attributes.position.count;
    corners += g.index?.count ?? g.attributes.position.count;
  }
  const position = new Float32Array(vertices * 3);
  const normal = new Float32Array(vertices * 3);
  const uv = textured ? new Float32Array(vertices * 2) : null;
  const index = vertices > 65535 ? new Uint32Array(corners) : new Uint16Array(corners);
  const matrix = new Matrix4();
  const normals = new Matrix3();
  let at = 0;
  let corner = 0;
  for (const mesh of meshes) {
    const { position: p, normal: n, uv: t } = mesh.geometry.attributes;
    matrix.multiplyMatrices(toRoot, mesh.matrixWorld);
    normals.getNormalMatrix(matrix);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(matrix).toArray(position, (at + i) * 3);
      v.fromBufferAttribute(n, i).applyMatrix3(normals).normalize().toArray(normal, (at + i) * 3);
      if (uv && t) uv.set([t.getX(i), t.getY(i)], (at + i) * 2);
    }
    const idx = mesh.geometry.index;
    const count = idx?.count ?? p.count;
    // a mirrored piece (negative scale) turns its faces inside out
    const flip = matrix.determinant() < 0;
    for (let i = 0; i < count; i++) {
      const k = flip ? i - (i % 3) + (2 - (i % 3)) : i;
      index[corner + i] = at + (idx ? idx.getX(k) : k);
    }
    at += p.count;
    corner += count;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  geometry.setAttribute('normal', new BufferAttribute(normal, 3));
  if (uv) geometry.setAttribute('uv', new BufferAttribute(uv, 2));
  geometry.setIndex(new BufferAttribute(index, 1));
  const [first] = meshes;
  const mesh = new Mesh(geometry, first.material);
  mesh.castShadow = first.castShadow;
  mesh.receiveShadow = first.receiveShadow;
  mesh.raycast = NO_RAY;
  return mesh;
}

/**
 * Merges everything still under `root`. A subtree with `userData.live` is left as it is.
 * With `frozen`, nothing under `root` recalculates its position anymore (only the live parts).
 */
export function mergeStatic(root: Object3D, frozen: boolean): Merged {
  root.updateWorldMatrix(true, true);
  const toRoot = new Matrix4().copy(root.matrixWorld).invert();
  const alike = new Map<string, Mesh<BufferGeometry, MeshStandardMaterial>[]>();
  const drawn: Object3D[] = [];
  const live: Object3D[] = [];

  const visit = (o: Object3D, alive: boolean) => {
    const moves = alive || !!o.userData.live;
    if (moves && !alive) live.push(o);
    if (!moves && canMerge(o)) {
      const look = lookOf(o);
      const list = alike.get(look);
      if (list) list.push(o);
      else alike.set(look, [o]);
    } else if ('material' in o) drawn.push(o);
    for (const c of o.children) visit(c, moves);
  };
  for (const c of root.children) visit(c, false);

  const merged: Mesh[] = [];
  const hidden: Object3D[] = [];
  for (const list of alike.values()) {
    if (list.length === 1) {
      drawn.push(list[0]);
      continue;
    }
    merged.push(join(list, toRoot));
    for (const m of list) {
      m.visible = false;
      hidden.push(m);
    }
  }
  if (merged.length) root.add(...merged);
  root.updateWorldMatrix(false, true);
  if (frozen) root.updateMatrixWorld = () => live.forEach((o) => o.updateMatrixWorld(true));

  return {
    drawn: [...drawn, ...merged],
    live,
    undo() {
      // gives the method of the class back
      if (frozen) delete (root as Partial<Object3D>).updateMatrixWorld;
      for (const m of hidden) m.visible = true;
      for (const m of merged) {
        root.remove(m);
        m.geometry.dispose();
      }
    },
  };
}
