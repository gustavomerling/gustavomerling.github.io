// Galinhas (bloquinhos: corpo, cabeça, crista, bico, rabo, pernas) e ovos dentro dos cercados.
// Só lê o estado da simulação: posição entre células, pulinho ao andar e colo de quem carrega.
import * as THREE from 'three';
import type { Ctx } from '../ctx';
import type { State } from '../sim/state';
import type { Animal } from '../sim/types';

const EGG_CAP = 400;

export function createAnimalsView(ctx: Ctx, st: State) {
  const { cols, scene } = ctx;
  const box = new THREE.BoxGeometry(1, 1, 1);
  const mats = {
    body: new THREE.MeshLambertMaterial({ color: 0xf3efe6 }),
    comb: new THREE.MeshLambertMaterial({ color: 0xd23a2a }),
    beak: new THREE.MeshLambertMaterial({ color: 0xf0b030 }),
    eye: new THREE.MeshLambertMaterial({ color: 0x1a1a1a }),
  };
  const models = new Map<Animal, THREE.Group>();

  function makeChicken(): THREE.Group {
    const g = new THREE.Group();
    const part = (mat: THREE.Material, s: [number, number, number], p: [number, number, number]) => {
      const m = new THREE.Mesh(box, mat);
      m.scale.set(...s);
      m.position.set(...p);
      m.castShadow = true;
      g.add(m);
    };
    part(mats.body, [0.3, 0.26, 0.4], [0, 0.3, 0]);
    part(mats.body, [0.1, 0.2, 0.12], [0, 0.43, -0.22]); // rabo
    part(mats.body, [0.18, 0.2, 0.18], [0, 0.5, 0.2]); // cabeça
    part(mats.comb, [0.05, 0.08, 0.12], [0, 0.63, 0.2]);
    part(mats.beak, [0.07, 0.05, 0.08], [0, 0.5, 0.32]);
    part(mats.comb, [0.05, 0.06, 0.03], [0, 0.43, 0.29]);
    part(mats.eye, [0.19, 0.035, 0.035], [0, 0.54, 0.25]);
    for (const x of [-0.07, 0.07]) part(mats.beak, [0.04, 0.17, 0.04], [x, 0.085, 0]);
    scene.add(g);
    return g;
  }

  const eggGeo = new THREE.SphereGeometry(1, 7, 5);
  const eggs = new THREE.InstancedMesh(eggGeo, new THREE.MeshLambertMaterial({ color: 0xf4eedc }), EGG_CAP);
  eggs.count = 0;
  eggs.castShadow = true;
  eggs.frustumCulled = false;
  scene.add(eggs);
  const m = new THREE.Matrix4();
  let eggKey = '';

  function placeEggs() {
    const key = st.pens.map((p) => p.eggs).join(',');
    if (key === eggKey) return;
    eggKey = key;
    let k = 0;
    for (const p of st.pens) {
      const spots = [...p.interior];
      for (let i = 0; i < p.eggs && k < EGG_CAP; i++) {
        const c = spots[i % spots.length];
        const a = i * 2.4;
        m.makeScale(0.07, 0.09, 0.07);
        m.setPosition(ctx.cellX(c) + Math.cos(a) * 0.25, cols[c].h + 0.08, ctx.cellZ(c) + Math.sin(a) * 0.25);
        eggs.setMatrixAt(k++, m);
      }
    }
    eggs.count = k;
    eggs.instanceMatrix.needsUpdate = true;
  }

  return {
    update(t: number) {
      for (const an of st.animals) {
        let g = models.get(an);
        if (!g) {
          g = makeChicken();
          models.set(an, g);
        }
        if (an.state === 'carried' && an.carrier) {
          // No colo: na frente do peito de quem carrega.
          const hg = an.carrier.m.group;
          const yaw = hg.rotation.y;
          g.position.set(hg.position.x + Math.sin(yaw) * 0.35, hg.position.y + 0.75, hg.position.z + Math.cos(yaw) * 0.35);
          g.rotation.y = yaw;
          continue;
        }
        let x = ctx.cellX(an.cell);
        let z = ctx.cellZ(an.cell);
        let y = cols[an.cell].h;
        let hop = 0;
        if (an.next >= 0) {
          x += (ctx.cellX(an.next) - x) * an.prog;
          z += (ctx.cellZ(an.next) - z) * an.prog;
          y += (cols[an.next].h - y) * an.prog;
          hop = Math.abs(Math.sin(an.prog * Math.PI * 3)) * 0.12;
        } else hop = Math.max(0, Math.sin(t * 7 + an.id)) > 0.97 ? 0.05 : 0; // bica o chão de vez em quando
        // Desvia um pouco do centro para não ficar tudo alinhado.
        g.position.set(x + Math.sin(an.id * 1.7) * 0.2, y + hop, z + Math.cos(an.id * 2.3) * 0.2);
        g.rotation.y = an.yaw;
      }
      placeEggs();
    },
  };
}
