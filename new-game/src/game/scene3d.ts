// Monta o jogo: renderer, módulos de render (render/), simulação (sim/) e entrada (input.ts), e roda o loop.
// Os detalhes moram nos módulos; aqui só a ligação entre eles.
import * as THREE from 'three';
import { DAY_LEN, SPEED_MULT, STONE, TRUNK, type Snapshot, type WorldOptions, type WorldScene } from './config';
import { createCtx } from './ctx';
import { createHumanAssets, createHumanModel } from './humanModel';
import { createInput } from './input';
import { createAnimalsView } from './render/animals';
import { createBuildings } from './render/buildings';
import { createCamera } from './render/camera';
import { createFarmView } from './render/farm';
import { createFences } from './render/fences';
import { createFires } from './render/fires';
import { createHouseView } from './render/houseView';
import { createItems } from './render/items';
import { createMarks } from './render/marks';
import { createSky } from './render/sky';
import { createTerrain } from './render/terrain';
import { createTrees } from './render/trees';
import { createWater } from './render/water';
import { createSimulation } from './sim/simulation';
import type { View } from './sim/types';
import type { World } from './world';

export type { Snapshot, WorldScene, ToolKind, HumanInfo, Objective, Res } from './config';

const VIEW_HALF_H = 36;
/** Resolução reduzida: cada pixel da cena vira SCALE×SCALE pixels da tela (visual de pixel art). */
const PIXEL_SCALE = 3 / 1.75;

export function mountWorld(container: HTMLElement, world: World, opts: WorldOptions): WorldScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // borda firme: o Soft abria halo junto à base
  // Sombra só no passe principal (não no reflexo) e a cada 2 quadros: é o passe mais caro.
  renderer.shadowMap.autoUpdate = false;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.imageRendering = 'pixelated';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const ctx = createCtx(scene, world, opts.onEvent);
  const { camera, screen } = createCamera();
  const sky = createSky(ctx);
  const terrain = createTerrain(ctx);
  const woodMat = new THREE.MeshLambertMaterial({ color: TRUNK });
  const stoneMat = new THREE.MeshLambertMaterial({ color: STONE });
  const items = createItems(ctx, woodMat, stoneMat);
  const trees = createTrees(ctx);
  const buildings = createBuildings(ctx, terrain.boxGeo);
  const fires = createFires(ctx, woodMat, stoneMat, items.branchGeo, items.stoneGeo);
  const humanAssets = createHumanAssets(woodMat, stoneMat);
  const fences = createFences(ctx, terrain.boxGeo);

  const view: View = {
    refreshColumn: terrain.refresh,
    hideItem: items.hide,
    setTreeVisible: trees.setVisible,
    addFire: fires.addFire,
    addTorch: fires.addTorch,
    addBridge: (cell) => {
      // Atravessa no eixo em que há terra ou ponte dos lados.
      const solid = (c: number) => c >= 0 && c < ctx.N && (world.columns[c].ground !== 'water' || sim.st.bridgeCells.has(c));
      const x = cell % ctx.n;
      const alongX = (x > 0 && solid(cell - 1)) || (x < ctx.n - 1 && solid(cell + 1));
      buildings.addBridge(cell, alongX);
    },
    addWall: buildings.addWall,
    removeWall: buildings.removeWall,
    addFence: fences.addFence,
    addDoor: buildings.addDoor,
    addRoof: buildings.addRoof,
    addFurniture: buildings.addFurniture,
    addStair: buildings.addStair,
    addSlab: buildings.addSlab,
    raiseRoofs: buildings.raiseRoofs,
    addHouse: buildings.addHouse,
  };
  const sim = createSimulation(ctx, view, (shirt, kind) => createHumanModel(humanAssets, shirt, kind === 'visitor'));
  const farm = createFarmView(ctx, sim.st);
  const animals = createAnimalsView(ctx, sim.st);
  const water = createWater(ctx, sim.st.fishGone);
  const marks = createMarks(ctx, sim.st);
  const houseView = createHouseView(ctx, screen, sim.st.humans, buildings);
  const input = createInput({
    ctx, camera, canvas: renderer.domElement, screen, sim, opts,
    terrain: terrain.mesh, floor: terrain.floor,
    treeMeshes: [trees.wood, trees.leaf], treeOwner: trees.ownerOf,
    setHover: marks.setHover,
    toggleHouseView: () => houseView.setMode(houseView.mode === 'full' ? 'doll' : 'full'),
  });

  let speed = 1;
  let menu = false;

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(Math.max(1, Math.floor(w / PIXEL_SCALE)), Math.max(1, Math.floor(h / PIXEL_SCALE)), false);
    renderer.domElement.style.width = `${w}px`;
    renderer.domElement.style.height = `${h}px`;
    camera.left = -VIEW_HALF_H * (w / h);
    camera.right = VIEW_HALF_H * (w / h);
    camera.top = VIEW_HALF_H;
    camera.bottom = -VIEW_HALF_H;
    camera.updateProjectionMatrix();
  }

  const start = performance.now();
  let last = start;
  let frame = 0;
  function step() {
    const now = performance.now();
    const realDt = Math.min(0.05, (now - last) / 1000);
    last = now;
    frame++;
    const t = (now - start) / 1000;
    sim.update(menu ? 0 : realDt * SPEED_MULT[speed]);
    sim.pose(realDt * SPEED_MULT[Math.max(speed, 1)], input.selected);
    input.update(realDt);
    const dayF = sky.update();
    buildings.windowMat.emissive.setHex(0xffb24a).multiplyScalar(0.9 * (1 - dayF));
    fires.update(t, realDt, 1 - dayF, input.controls.target);
    water.update(t, 0.3 + 0.7 * dayF);
    marks.update(t);
    farm.update();
    animals.update(t);
    houseView.update(realDt);
    // Reflexo e sombra em quadros alternados.
    if (frame % 2 === 0) water.renderReflection(renderer, camera, input.controls.target);
    if (frame % 2 === 1 || frame < 3) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  }

  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    step();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  loop();

  function snapshot(): Snapshot {
    const mins = Math.floor(((6 + ctx.tod() * 24) % 24) * 60);
    return {
      day: Math.floor(ctx.time.sim / DAY_LEN) + 1,
      clock: `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`,
      night: ctx.isNight(),
      speed,
      humans: sim.st.humans.map(sim.humanInfo),
      alive: sim.st.aliveCount(),
      popCap: sim.st.popCap(),
      village: sim.villageInfo(),
      objectives: sim.objectives(),
      won: sim.won(),
      lost: sim.lost(),
      selected: input.selected,
      following: input.following,
      houseView: houseView.mode,
      camAngle: input.angle,
    };
  }

  function dispose() {
    cancelAnimationFrame(raf);
    ro.disconnect();
    input.dispose();
    // Libera tudo que está na cena (inclusive o que foi criado durante o jogo).
    const geos = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (mesh.geometry) geos.add(mesh.geometry);
      if (mesh.material) (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => mats.add(m));
      if (o instanceof THREE.InstancedMesh) o.dispose();
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    humanAssets.dispose();
    fires.dispose();
    water.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return {
    setTool: input.setTool,
    setSpeed(s) {
      speed = s;
    },
    setMenu(on) {
      menu = on;
      input.setMenu(on);
    },
    select: input.select,
    setFollow: input.setFollow,
    rotateCamera: input.rotate,
    setHouseView: houseView.setMode,
    snapshot,
    dispose,
  };
}
