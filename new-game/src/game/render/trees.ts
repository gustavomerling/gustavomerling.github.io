// Árvores procedurais: tronco e galhos são cilindros instanciados, folhagem são icosaedros instanciados.
// Cada árvore guarda o intervalo das suas instâncias (para sumir ao ser cortada e voltar ao crescer).
import * as THREE from 'three';
import { LEAVES, TRUNK } from '../config';
import type { Ctx } from '../ctx';
import { TREE_TRUNK_H } from '../world';

export interface TreeOcc {
  cell: number;
  w0: number;
  w1: number;
  l0: number;
  l1: number;
}

export function createTrees(ctx: Ctx) {
  const { cols, N, scene } = ctx;
  const cells: number[] = [];
  for (let i = 0; i < N; i++) if (cols[i].deco === 'tree') cells.push(i);
  const count = Math.max(1, cells.reduce((s, i) => s + 1 + cols[i].tree!.branches.length, 0));
  const woodGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
  woodGeo.translate(0, 0.5, 0);
  const leafGeo = new THREE.IcosahedronGeometry(1, 0);
  const wood = new THREE.InstancedMesh(woodGeo, new THREE.MeshLambertMaterial({ color: TRUNK }), count);
  const leaf = new THREE.InstancedMesh(leafGeo, new THREE.MeshLambertMaterial(), count);
  /** Instância → célula da árvore (para clicar numa copa). */
  const woodOwner: number[] = [];
  const leafOwner: number[] = [];
  const m = new THREE.Matrix4();
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const color = new THREE.Color();
  const occ: TreeOcc[] = [];
  const byCell = new Map<number, TreeOcc>();
  let w = 0;
  let l = 0;
  for (const i of cells) {
    const tree = cols[i].tree!;
    const s = tree.scale;
    const x = ctx.cellX(i);
    const z = ctx.cellZ(i);
    const y = cols[i].h;
    const w0 = w;
    const l0 = l;
    const trunkTop = y + TREE_TRUNK_H * s;
    const stick = (by: number, dx: number, dy: number, dz: number, len: number, r: number) => {
      quat.setFromUnitVectors(up, dir.set(dx, dy, dz).normalize());
      m.compose(pos.set(x, by, z), quat, scale.set(r, len, r));
      woodOwner[w] = i;
      wood.setMatrixAt(w++, m);
    };
    const blob = (bx: number, by: number, bz: number, r: number) => {
      m.compose(pos.set(bx, by, bz), quat.identity(), scale.set(r, r, r));
      leafOwner[l] = i;
      leaf.setMatrixAt(l, m);
      leaf.setColorAt(l++, color.setHex(LEAVES).multiplyScalar(tree.tint));
    };
    stick(y, 0, 1, 0, TREE_TRUNK_H * s, 0.08 * s);
    blob(x, trunkTop + 0.45 * s, z, tree.crown * s);
    for (const b of tree.branches) {
      const by = y + TREE_TRUNK_H * s * b.at;
      const dx = Math.sin(b.tilt) * Math.cos(b.yaw);
      const dz = Math.sin(b.tilt) * Math.sin(b.yaw);
      const dy = Math.cos(b.tilt);
      const len = b.len * s;
      stick(by, dx, dy, dz, len, 0.05 * s);
      blob(x + dx * len, by + dy * len, z + dz * len, b.leaf * s);
    }
    const o = { cell: i, w0, w1: w, l0, l1: l };
    occ.push(o);
    byCell.set(i, o);
  }
  wood.count = w;
  leaf.count = l;
  for (const mesh of [wood, leaf]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  // Cópia das matrizes originais: a árvore cortada volta a crescer igual.
  const woodOrig = wood.instanceMatrix.array.slice();
  const leafOrig = leaf.instanceMatrix.array.slice();

  return {
    wood,
    leaf,
    occ,
    ownerOf(mesh: THREE.Object3D, instance: number): number {
      return mesh === wood ? woodOwner[instance] : mesh === leaf ? leafOwner[instance] : -1;
    },
    setVisible(cell: number, on: boolean) {
      const o = byCell.get(cell);
      if (!o) return;
      const wa = wood.instanceMatrix.array as Float32Array;
      const la = leaf.instanceMatrix.array as Float32Array;
      if (on) {
        wa.set(woodOrig.subarray(o.w0 * 16, o.w1 * 16), o.w0 * 16);
        la.set(leafOrig.subarray(o.l0 * 16, o.l1 * 16), o.l0 * 16);
      } else {
        m.makeScale(0, 0, 0);
        for (let k = o.w0; k < o.w1; k++) wood.setMatrixAt(k, m);
        for (let k = o.l0; k < o.l1; k++) leaf.setMatrixAt(k, m);
      }
      wood.instanceMatrix.needsUpdate = true;
      leaf.instanceMatrix.needsUpdate = true;
    },
  };
}
