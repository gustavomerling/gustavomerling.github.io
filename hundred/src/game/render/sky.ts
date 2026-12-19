// Ciclo do dia: o sol vem do noroeste, gira ±0,5 rad em volta dessa direção durante o dia e sobe ao meio-dia;
// no fim da tarde fica alaranjado; de noite vira a lua (azulada e fraca). Sombras reais via shadow map.
import * as THREE from 'three';
import { NIGHT_START } from '../config';
import type { Ctx } from '../ctx';
import { WORLD_SIZE } from '../world';

const DAY_BG = new THREE.Color('#1d2a33');
const NIGHT_BG = new THREE.Color('#070b12');
const MOON = new THREE.Color(0x8aa6ff);
const DUSK = new THREE.Color(0xffa060);
const NOON = new THREE.Color(0xfff4e0);
const SKY = new THREE.Color(0xdfeeff);

export function createSky(ctx: Ctx) {
  const { scene } = ctx;
  scene.background = DAY_BG.clone();
  const L = 80;
  // Luz do noroeste: a sombra de um bloco de altura 1 cai ~0,93 casa para o sudeste (cai para +x).
  const base = new THREE.Vector3(-0.92, 1.07, 0.39).multiplyScalar(L);
  const az0 = Math.atan2(base.z, base.x);
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.7);
  sun.position.copy(base);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const sc = sun.shadow.camera;
  sc.left = sc.bottom = -WORLD_SIZE * 0.8;
  sc.right = sc.top = WORLD_SIZE * 0.8;
  sc.near = 20;
  sc.far = 240;
  // Bias pequeno: o normalBias (~1 texel) segura a acne sem descolar a sombra.
  sun.shadow.bias = 0;
  sun.shadow.normalBias = 0.012;
  scene.add(sun);
  const hemi = new THREE.HemisphereLight(0xdfeeff, 0x4a6b3a, 0.9);
  scene.add(hemi);

  return {
    update() {
      const dayF = ctx.dayFactor();
      const dayT = Math.min(1, ctx.tod() / NIGHT_START); // 0 amanhecer → 1 anoitecer
      const e = Math.sin(Math.PI * dayT); // altura do sol
      if (dayF > 0) {
        const azm = az0 + (dayT - 0.5);
        const elev = 0.35 + 0.55 * e;
        const r = L * 1.4;
        sun.position.set(Math.cos(azm) * Math.cos(elev) * r, Math.sin(elev) * r, Math.sin(azm) * Math.cos(elev) * r);
      } else sun.position.copy(base);
      sun.color.copy(DUSK).lerp(NOON, Math.min(1, e * 1.6)).lerp(MOON, 1 - dayF);
      sun.intensity = 0.3 + (1.7 * (0.55 + 0.45 * e) - 0.3) * dayF;
      hemi.intensity = 0.22 + 0.68 * dayF;
      hemi.color.copy(SKY).lerp(MOON, (1 - dayF) * 0.7);
      (scene.background as THREE.Color).copy(NIGHT_BG).lerp(DAY_BG, dayF);
      return dayF;
    },
  };
}
