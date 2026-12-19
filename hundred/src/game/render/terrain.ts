// Terreno: uma caixa por coluna (altura = h, cor pelo tipo de chão), instanciadas. Água fica sem caixa.
import * as THREE from 'three';
import { COLORS } from '../config';
import type { Ctx } from '../ctx';

export function createTerrain(ctx: Ctx) {
  const { cols, N, n } = ctx;
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  boxGeo.translate(0, 0.5, 0);
  const mesh = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial(), N);
  const set = (i: number) => {
    const c = cols[i];
    m.makeScale(1, c.ground === 'water' ? 0 : c.h, 1);
    m.setPosition(ctx.cellX(i), 0, ctx.cellZ(i));
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, col.setHex(COLORS[c.ground]));
  };
  for (let i = 0; i < N; i++) set(i);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  ctx.scene.add(mesh);

  // Base do mapa: chão de terra por baixo da água.
  const floorGeo = new THREE.PlaneGeometry(n, n);
  floorGeo.rotateX(-Math.PI / 2);
  floorGeo.translate(0, 0.02, 0);
  const floor = new THREE.Mesh(floorGeo, new THREE.MeshLambertMaterial({ color: COLORS.dirt }));
  floor.receiveShadow = true;
  ctx.scene.add(floor);

  return {
    mesh,
    floor,
    /** Boxe genérica de 1×1×1 com base na origem (os móveis reaproveitam). */
    boxGeo,
    /** Atualiza a coluna depois de mudar h ou ground. */
    refresh(i: number) {
      set(i);
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    },
  };
}
