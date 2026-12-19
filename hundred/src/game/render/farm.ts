// Roça: terra molhada mais escura, brotos que crescem e legumes (abóbora laranja) quando a planta amadurece.
import * as THREE from 'three';
import { WET_TIME } from '../config';
import type { Ctx } from '../ctx';
import type { State } from '../sim/state';

const CAP = 2000;

export function createFarmView(ctx: Ctx, st: State) {
  const { cols, scene } = ctx;
  const m = new THREE.Matrix4();
  const box = new THREE.BoxGeometry(1, 1, 1);
  box.translate(0, 0.5, 0);
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow: boolean) => {
    const im = new THREE.InstancedMesh(geo, mat, CAP);
    im.count = 0;
    im.frustumCulled = false;
    im.castShadow = shadow;
    im.receiveShadow = true;
    scene.add(im);
    return im;
  };
  const wetGeo = new THREE.PlaneGeometry(0.96, 0.96);
  wetGeo.rotateX(-Math.PI / 2);
  const wet = mesh(wetGeo, new THREE.MeshLambertMaterial({ color: 0x3a2616, transparent: true, opacity: 0.55, depthWrite: false }), false);
  const leaves = mesh(box, new THREE.MeshLambertMaterial({ color: 0x4f9a3a }), true);
  const fruitGeo = new THREE.SphereGeometry(1, 7, 5);
  const fruit = mesh(fruitGeo, new THREE.MeshLambertMaterial({ color: 0xe8862a }), true);

  let version = -1;
  function rebuild() {
    version = st.plotsVersion;
    let w = 0;
    let l = 0;
    let f = 0;
    for (const [c, p] of st.plots) {
      const x = ctx.cellX(c);
      const z = ctx.cellZ(c);
      const y = cols[c].h;
      if (ctx.time.sim - p.wetAt < WET_TIME && w < CAP) {
        m.makeTranslation(x, y + 0.02, z);
        wet.setMatrixAt(w++, m);
      }
      if (p.state === 'empty') continue;
      // Duas fileiras de brotos por canteiro.
      const g = p.state === 'ripe' ? 1 : 0.15 + 0.85 * p.t;
      for (const dz of [-0.22, 0.22]) {
        if (l >= CAP) break;
        m.makeScale(0.7, 0.45 * g, 0.16);
        m.setPosition(x, y, z + dz);
        leaves.setMatrixAt(l++, m);
      }
      if (p.state === 'ripe') {
        for (const [dx, dz] of [[-0.2, -0.22], [0.2, 0.22]]) {
          if (f >= CAP) break;
          m.makeScale(0.16, 0.13, 0.16);
          m.setPosition(x + dx, y + 0.13, z + dz);
          fruit.setMatrixAt(f++, m);
        }
      }
    }
    for (const [im, k] of [[wet, w], [leaves, l], [fruit, f]] as const) {
      im.count = k;
      im.instanceMatrix.needsUpdate = true;
    }
  }

  return {
    update() {
      if (version !== st.plotsVersion) rebuild();
    },
  };
}
