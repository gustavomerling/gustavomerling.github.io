// Marcações: ladrilhos coloridos no chão (caminho = amarelo, roça = verde, cerca a fazer = marrom,
// nivelar = azul na altura alvo); cortar/minerar/tocha = losango colorido flutuando.
// E o destaque sob o ponteiro (branco = vale, vermelho = não vale), de 1 célula ou da área da ferramenta.
import * as THREE from 'three';
import type { Ctx } from '../ctx';
import type { State } from '../sim/state';
import { TREE_TRUNK_H } from '../world';

const PIN_CAP = 3000;
const TILE = { path: 0xffd34d, farm: 0x7fdc5a, fence: 0xb07a45, level: 0x5ab8ff } as const;

export function createMarks(ctx: Ctx, st: State) {
  const { cols, N, scene } = ctx;
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  const tileGeo = new THREE.PlaneGeometry(0.9, 0.9);
  tileGeo.rotateX(-Math.PI / 2);
  const tiles = new THREE.InstancedMesh(tileGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false }), N);
  tiles.count = 0;
  tiles.frustumCulled = false;
  tiles.renderOrder = 1;
  scene.add(tiles);
  const pins = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), PIN_CAP);
  pins.count = 0;
  pins.frustumCulled = false;
  scene.add(pins);

  const hoverGeo = new THREE.PlaneGeometry(1, 1);
  hoverGeo.rotateX(-Math.PI / 2);
  const hoverMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false });
  const hover = new THREE.Mesh(hoverGeo, hoverMat);
  hover.visible = false;
  hover.renderOrder = 2;
  scene.add(hover);

  let version = -1;
  let bob = 0;
  function rebuild() {
    version = st.marksVersion;
    let k = 0;
    const tile = (c: number, y: number, color: number) => {
      if (k >= N) return;
      m.makeTranslation(ctx.cellX(c), y + 0.04, ctx.cellZ(c));
      tiles.setMatrixAt(k, m);
      tiles.setColorAt(k++, col.setHex(color));
    };
    for (const c of st.pathMarks) tile(c, cols[c].h, TILE.path);
    for (const c of st.farmMarks) tile(c, cols[c].h, TILE.farm);
    for (const [c, target] of st.levelMarks) tile(c, target, TILE.level);
    for (const p of st.pens) {
      if (p.finished) continue;
      for (const c of p.fence) if (!p.built.has(c)) tile(c, cols[c].h, TILE.fence);
      if (!p.gateBuilt) tile(p.gate, cols[p.gate].h, TILE.fence);
    }
    tiles.count = k;
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
    let p = 0;
    const pin = (c: number, y: number, color: number) => {
      if (p >= PIN_CAP) return;
      m.makeTranslation(ctx.cellX(c), y + bob, ctx.cellZ(c));
      pins.setMatrixAt(p, m);
      pins.setColorAt(p++, col.setHex(color));
    };
    for (const c of st.chopMarks) {
      const tree = cols[c].tree!;
      pin(c, cols[c].h + (TREE_TRUNK_H + 0.45 + tree.crown) * tree.scale + 0.8, 0xff4d4d);
    }
    for (const c of st.mineMarks) pin(c, cols[c].h + 0.6, 0xff9a2e);
    for (const c of st.torchMarks) pin(c, cols[c].h + 0.6, 0xffe14d);
    pins.count = p;
    pins.instanceMatrix.needsUpdate = true;
    if (pins.instanceColor) pins.instanceColor.needsUpdate = true;
  }

  return {
    update(t: number) {
      const b = Math.round(Math.sin(t * 3) * 4) / 40; // sobe e desce em degraus (combina com o pixel art)
      if (b !== bob || version !== st.marksVersion) {
        bob = b;
        rebuild();
      }
    },
    /** Destaque centrado em `c` (`size` × `size` células); `c` < 0 esconde. */
    setHover(c: number, valid: boolean, size = 1) {
      hover.visible = c >= 0;
      if (c < 0) return;
      hoverMat.color.setHex(valid ? 0xffffff : 0xff5050);
      hover.scale.set(size, 1, size);
      hover.position.set(ctx.cellX(c), cols[c].h + 0.05, ctx.cellZ(c));
    },
  };
}
