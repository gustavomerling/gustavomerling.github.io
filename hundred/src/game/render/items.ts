// Itens soltos: galhos (cilindro deitado) e pedrinhas (dodecaedro), um InstancedMesh por tipo.
import * as THREE from 'three';
import type { Ctx } from '../ctx';

export function createItems(ctx: Ctx, woodMat: THREE.Material, stoneMat: THREE.Material) {
  const { cols, N, scene } = ctx;
  const branchCells: number[] = [];
  const stoneCells: number[] = [];
  for (let i = 0; i < N; i++) {
    const it = cols[i].item;
    if (it) (it.kind === 'branch' ? branchCells : stoneCells).push(i);
  }
  const branchGeo = new THREE.CylinderGeometry(1, 1, 1, 5);
  branchGeo.rotateZ(Math.PI / 2); // eixo ao longo de x
  const stoneGeo = new THREE.DodecahedronGeometry(1, 0);
  const branches = new THREE.InstancedMesh(branchGeo, woodMat, Math.max(1, branchCells.length));
  const stones = new THREE.InstancedMesh(stoneGeo, stoneMat, Math.max(1, stoneCells.length));
  branches.count = branchCells.length;
  stones.count = stoneCells.length;
  const slots = new Map<number, { mesh: THREE.InstancedMesh; k: number }>();
  const m = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const yAxis = new THREE.Vector3(0, 1, 0);
  branchCells.forEach((cell, k) => {
    quat.setFromAxisAngle(yAxis, cols[cell].item!.yaw);
    m.compose(pos.set(ctx.cellX(cell), cols[cell].h + 0.05, ctx.cellZ(cell)), quat, scale.set(0.7, 0.05, 0.05));
    branches.setMatrixAt(k, m);
    slots.set(cell, { mesh: branches, k });
  });
  stoneCells.forEach((cell, k) => {
    const yaw = cols[cell].item!.yaw;
    const s = 0.2 + 0.1 * ((yaw / (Math.PI * 2)) % 1);
    quat.setFromAxisAngle(yAxis, yaw);
    m.compose(pos.set(ctx.cellX(cell), cols[cell].h + s * 0.3, ctx.cellZ(cell)), quat, scale.set(s, s * 0.55, s * 0.8));
    stones.setMatrixAt(k, m);
    slots.set(cell, { mesh: stones, k });
  });
  for (const mesh of [branches, stones]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  return {
    branchGeo,
    stoneGeo,
    hide(cell: number) {
      const slot = slots.get(cell);
      if (!slot) return;
      m.makeScale(0, 0, 0);
      slot.mesh.setMatrixAt(slot.k, m);
      slot.mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
