// Fogueiras e tochas: chama que oscila, brilho (sprite aditivo) e um pool fixo de luzes pontuais que
// acompanha as fontes mais perto do centro da tela. O número de luzes nunca muda: nada de recompilar shaders.
import * as THREE from 'three';
import type { Ctx } from '../ctx';

const LIGHT_POOL = 8;

interface Source {
  x: number;
  y: number;
  z: number;
  flame: THREE.Mesh;
  phase: number;
  power: number;
}

export function createFires(ctx: Ctx, woodMat: THREE.Material, stoneMat: THREE.Material, branchGeo: THREE.BufferGeometry, stoneGeo: THREE.BufferGeometry) {
  const { scene, cols } = ctx;
  const flameGeo = new THREE.ConeGeometry(0.16, 0.5, 6);
  const torchFlameGeo = new THREE.ConeGeometry(0.1, 0.3, 6);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a1f });
  const stickGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.3, 5);
  stickGeo.translate(0, 0.65, 0);
  const glowTex = makeGlowTexture();
  const glowMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffa040, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const sources: Source[] = [];
  const pool: THREE.PointLight[] = [];
  for (let k = 0; k < LIGHT_POOL; k++) {
    const pl = new THREE.PointLight(0xff9a40, 0, 9, 1.6);
    pl.position.set(0, -100, 0);
    scene.add(pl);
    pool.push(pl);
  }
  const order: number[] = [];
  let pickT = 0;

  function addSource(cell: number, g: THREE.Group, flame: THREE.Mesh, y: number, power: number) {
    const glow = new THREE.Sprite(glowMat);
    glow.position.y = y;
    glow.scale.setScalar(power > 1 ? 3 : 2.2);
    glow.renderOrder = 3;
    g.add(glow);
    sources.push({ x: ctx.cellX(cell), y: cols[cell].h + y, z: ctx.cellZ(cell), flame, phase: cell * 0.7, power });
  }
  const group = (cell: number) => {
    const g = new THREE.Group();
    g.position.set(ctx.cellX(cell), cols[cell].h, ctx.cellZ(cell));
    scene.add(g);
    return g;
  };

  return {
    /** Dois galhos cruzados, três pedras em volta e a chama. */
    addFire(cell: number) {
      const g = group(cell);
      for (const yaw of [0.6, -0.6]) {
        const log = new THREE.Mesh(branchGeo, woodMat);
        log.position.y = 0.07;
        log.rotation.y = yaw;
        log.scale.set(0.75, 0.07, 0.07);
        log.castShadow = true;
        g.add(log);
      }
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + 0.5;
        const stone = new THREE.Mesh(stoneGeo, stoneMat);
        stone.position.set(Math.cos(a) * 0.4, 0.05, Math.sin(a) * 0.4);
        stone.scale.set(0.14, 0.08, 0.11);
        stone.castShadow = true;
        g.add(stone);
      }
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.y = 0.36;
      g.add(flame);
      addSource(cell, g, flame, 0.5, 1.4);
    },
    addTorch(cell: number) {
      const g = group(cell);
      const stick = new THREE.Mesh(stickGeo, woodMat);
      stick.castShadow = true;
      g.add(stick);
      const flame = new THREE.Mesh(torchFlameGeo, flameMat);
      flame.position.y = 1.45;
      g.add(flame);
      addSource(cell, g, flame, 1.5, 1);
    },
    /** `night` de 0 a 1; `center` = alvo da câmera (as luzes vão para as fontes mais perto dele). */
    update(t: number, dt: number, night: number, center: THREE.Vector3) {
      for (const s of sources) {
        const a = t * 9 + s.phase;
        s.flame.scale.set(1 + 0.12 * Math.sin(a * 1.3), 1 + 0.18 * Math.sin(a) + 0.06 * Math.sin(a * 2.7), 1 + 0.12 * Math.cos(a * 1.1));
      }
      glowMat.opacity = 0.25 + 0.75 * night;
      pickT -= dt;
      if (pickT <= 0) {
        pickT = 0.5;
        const d2 = (s: Source) => (s.x - center.x) ** 2 + (s.z - center.z) ** 2;
        order.length = 0;
        sources.forEach((_, i) => order.push(i));
        order.sort((a, b) => d2(sources[a]) - d2(sources[b]));
      }
      pool.forEach((pl, k) => {
        const s = sources[order[k] ?? -1];
        if (!s || night <= 0.01) {
          pl.intensity = 0;
          return;
        }
        pl.position.set(s.x, s.y + 0.3, s.z);
        pl.intensity = night * 9 * s.power * (0.9 + 0.1 * Math.sin(t * 13 + s.phase));
      });
    },
    dispose() {
      glowTex.dispose();
    },
  };
}

/** Textura radial para o brilho das chamas. */
function makeGlowTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,200,120,0.9)');
  grad.addColorStop(0.4, 'rgba(255,140,40,0.35)');
  grad.addColorStop(1, 'rgba(255,120,20,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
