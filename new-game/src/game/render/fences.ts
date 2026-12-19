// Cerca dos cercados: um poste por célula e duas travessas até cada vizinho pronto (cerca ou porteira).
// A porteira é um arco (dois postes altos e uma trave em cima) que os humanos atravessam.
import * as THREE from 'three';
import type { Ctx } from '../ctx';
import type { Pen } from '../sim/types';

const CAP = 3000;

export function createFences(ctx: Ctx, boxGeo: THREE.BufferGeometry) {
  const { cols, n, scene } = ctx;
  const mat = new THREE.MeshLambertMaterial({ color: 0x8a6238 });
  const parts = new THREE.InstancedMesh(boxGeo, mat, CAP);
  parts.count = 0;
  parts.castShadow = true;
  parts.receiveShadow = true;
  parts.frustumCulled = false;
  scene.add(parts);
  const m = new THREE.Matrix4();
  /** Células prontas (cerca ou porteira). */
  const done = new Set<number>();

  function put(x: number, y: number, z: number, sx: number, sy: number, sz: number) {
    if (parts.count >= CAP) return;
    m.makeScale(sx, sy, sz);
    m.setPosition(x, y, z);
    parts.setMatrixAt(parts.count++, m);
  }

  /** Travessas da célula `a` até o vizinho `b` (meio caminho de cada lado, então cada par só uma vez). */
  function rails(a: number, b: number) {
    const ax = ctx.cellX(a);
    const az = ctx.cellZ(a);
    const bx = ctx.cellX(b);
    const bz = ctx.cellZ(b);
    const y = Math.max(cols[a].h, cols[b].h);
    const alongX = Math.abs(bx - ax) > 0;
    for (const ry of [0.35, 0.7]) put((ax + bx) / 2, y + ry, (az + bz) / 2, alongX ? 1 : 0.07, 0.08, alongX ? 0.07 : 1);
  }

  return {
    addFence(pen: Pen, cell: number, gate: boolean) {
      done.add(cell);
      const x = ctx.cellX(cell);
      const z = ctx.cellZ(cell);
      const y = cols[cell].h;
      if (gate) {
        // Arco: postes nos dois lados do vão e trave em cima (o vão fica livre para passar).
        const inside = [...pen.interior].find((c) => Math.abs(c - cell) === 1 || Math.abs(c - cell) === n)!;
        const alongX = Math.abs(inside - cell) === n; // entra no eixo z → vão se abre no eixo x
        for (const s of [-0.45, 0.45]) put(alongX ? x + s : x, y, alongX ? z : z + s, 0.12, 2.1, 0.12);
        put(x, y + 2.05, z, alongX ? 1.05 : 0.14, 0.12, alongX ? 0.14 : 1.05);
      } else put(x, y, z, 0.14, 0.95, 0.14);
      for (const nb of gate ? [] : [cell - 1, cell + 1, cell - n, cell + n]) {
        if (nb < 0 || nb >= ctx.N || !done.has(nb) || nb === pen.gate) continue;
        if (Math.abs((nb % n) - (cell % n)) > 1) continue;
        rails(cell, nb);
      }
      parts.instanceMatrix.needsUpdate = true;
    },
  };
}
