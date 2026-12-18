// Renderização 3D com Three.js: câmera ortográfica isométrica (2:1) e sombras reais de uma luz do noroeste.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WORLD_SIZE, TREE_TRUNK_H, WATER_H, idx, type World, type GroundKind } from './world';

const COLORS: Record<GroundKind, number> = {
  grass: 0x7cb34f,
  dirt: 0xa0784a,
  sand: 0xe4d08a,
  water: 0x3f8fd2,
  rock: 0x8b8f97,
};
const TRUNK = 0x7a4f2a;
const LEAVES = 0x2f7d3a;
const FISH = 0xf2862e;
const VIEW_HALF_H = 36;
/** Resolução reduzida: cada pixel da cena vira SCALE×SCALE pixels da tela (visual de pixel art). */
const PIXEL_SCALE = 3 / 1.75; // era 3; resolução 75% maior

/** Monta o mundo dentro de `container`. Devolve a função de limpeza. */
export function mountWorld(container: HTMLElement, world: World): () => void {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // borda mais firme: o Soft espalhava a sombra e abria um halo junto à base
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.imageRendering = 'pixelated';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1d2a33');

  // Luz do noroeste: a sombra de um bloco de altura 1 cai ~0,93 casa para o sudeste.
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.7);
  const L = 80;
  sun.position.set(-0.92 * L, 1.07 * L, 0.39 * L);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const sc = sun.shadow.camera;
  sc.left = -WORLD_SIZE * 0.8;
  sc.right = WORLD_SIZE * 0.8;
  sc.top = WORLD_SIZE * 0.8;
  sc.bottom = -WORLD_SIZE * 0.8;
  sc.near = 20;
  sc.far = 240;
  // Bias pequeno: o antigo (-0.0008 num alcance de 400) empurrava a sombra ~0,3 bloco para longe
  // do objeto ("peter panning"). O normalBias (~1 texel) segura a acne sem descolar a sombra.
  sun.shadow.bias = 0;
  sun.shadow.normalBias = 0.012;
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xdfeeff, 0x4a6b3a, 0.9));

  const n = WORLD_SIZE;
  const half = n / 2;
  const cols = world.columns;

  // Terreno: uma caixa por coluna, altura = h, instanciadas.
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  boxGeo.translate(0, 0.5, 0);
  const terrain = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial(), n * n);
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = idx(x, y);
      const c = cols[i];
      m.makeScale(1, c.h, 1);
      m.setPosition(x - half + 0.5, 0, y - half + 0.5);
      terrain.setMatrixAt(i, m);
      terrain.setColorAt(i, col.setHex(COLORS[c.ground]));
    }
  }
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Árvores procedurais: tronco e galhos são cilindros instanciados (mesma geometria,
  // esticados entre dois pontos); a copa e a ponta de cada galho são blocos de folhagem.
  const trees: { i: number; x: number; y: number; z: number }[] = [];
  for (let i = 0; i < cols.length; i++) {
    if (cols[i].deco !== 'tree') continue;
    trees.push({ i, x: (i % n) - half + 0.5, y: cols[i].h, z: Math.floor(i / n) - half + 0.5 });
  }
  const woodCount = trees.reduce((sum, t) => sum + 1 + cols[t.i].tree!.branches.length, 0);
  const leafCount = trees.reduce((sum, t) => sum + 1 + cols[t.i].tree!.branches.length, 0);
  const woodGeo = new THREE.CylinderGeometry(1, 1, 1, 6);
  woodGeo.translate(0, 0.5, 0); // base na origem, cresce para +y
  const leafGeo = new THREE.IcosahedronGeometry(1, 0); // facetado: combina com o visual de pixel art
  const woodMesh = new THREE.InstancedMesh(woodGeo, new THREE.MeshLambertMaterial({ color: TRUNK }), woodCount);
  const leafMesh = new THREE.InstancedMesh(leafGeo, new THREE.MeshLambertMaterial(), leafCount);
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const pos = new THREE.Vector3();
  const scaleV = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  let w = 0;
  let l = 0;
  const wood = (bx: number, by: number, bz: number, dx: number, dy: number, dz: number, len: number, r: number) => {
    dir.set(dx, dy, dz).normalize();
    quat.setFromUnitVectors(up, dir);
    pos.set(bx, by, bz);
    scaleV.set(r, len, r);
    m.compose(pos, quat, scaleV);
    woodMesh.setMatrixAt(w++, m);
  };
  const leafBlob = (x: number, y: number, z: number, r: number, tint: number) => {
    pos.set(x, y, z);
    scaleV.set(r, r, r);
    quat.identity();
    m.compose(pos, quat, scaleV);
    leafMesh.setMatrixAt(l, m);
    leafMesh.setColorAt(l++, leaf.setHex(LEAVES).multiplyScalar(tint));
  };
  const leaf = new THREE.Color();
  for (const t of trees) {
    const tree = cols[t.i].tree!;
    const s = tree.scale;
    const trunkTop = t.y + TREE_TRUNK_H * s;
    wood(t.x, t.y, t.z, 0, 1, 0, TREE_TRUNK_H * s, 0.08 * s);
    leafBlob(t.x, trunkTop + 0.45 * s, t.z, tree.crown * s, tree.tint);
    for (const b of tree.branches) {
      const by = t.y + TREE_TRUNK_H * s * b.at;
      const dx = Math.sin(b.tilt) * Math.cos(b.yaw);
      const dz = Math.sin(b.tilt) * Math.sin(b.yaw);
      const dy = Math.cos(b.tilt);
      const len = b.len * s;
      wood(t.x, by, t.z, dx, dy, dz, len, 0.05 * s);
      leafBlob(t.x + dx * len, by + dy * len, t.z + dz * len, b.leaf * s, tree.tint);
    }
  }
  // Peixes: boiam na superfície da água. Corpo elipsoide e cauda cônica, orientados pela direção sorteada.
  const fishIdx: number[] = [];
  for (let i = 0; i < cols.length; i++) if (cols[i].fish !== undefined) fishIdx.push(i);
  const fishBodyGeo = new THREE.SphereGeometry(1, 8, 6);
  const fishTailGeo = new THREE.ConeGeometry(1, 1, 4);
  fishTailGeo.rotateZ(Math.PI / 2); // ponta para -x (cauda)
  fishTailGeo.translate(-0.5, 0, 0); // base encostada na origem
  const fishMat = new THREE.MeshLambertMaterial({ color: FISH });
  const fishBody = new THREE.InstancedMesh(fishBodyGeo, fishMat, fishIdx.length);
  const fishTail = new THREE.InstancedMesh(fishTailGeo, fishMat, fishIdx.length);
  const yAxis = new THREE.Vector3(0, 1, 0);
  fishIdx.forEach((i, k) => {
    const fx = (i % n) - half + 0.5;
    const fz = Math.floor(i / n) - half + 0.5;
    const yaw = cols[i].fish!;
    const ux = Math.cos(yaw);
    const uz = Math.sin(yaw);
    quat.setFromAxisAngle(yAxis, -yaw); // eixo +x local aponta para (cos yaw, 0, sin yaw)
    pos.set(fx, WATER_H + 0.01, fz);
    scaleV.set(0.16, 0.05, 0.06);
    m.compose(pos, quat, scaleV);
    fishBody.setMatrixAt(k, m);
    pos.set(fx - ux * 0.16, WATER_H + 0.01, fz - uz * 0.16);
    scaleV.set(0.1, 0.07, 0.07);
    m.compose(pos, quat, scaleV);
    fishTail.setMatrixAt(k, m);
  });
  scene.add(fishBody, fishTail);
  for (const mesh of [fishBody, fishTail]) {
    mesh.castShadow = true;
  }

  woodMesh.count = w;
  leafMesh.count = l;
  for (const mesh of [woodMesh, leafMesh]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // Câmera isométrica 2:1 (elevação atan(0.5), azimute 45°).
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
  const el = Math.atan(0.5);
  const az = Math.PI / 4;
  const d = 200;
  camera.position.set(Math.cos(el) * Math.cos(az) * d, Math.sin(el) * d, Math.cos(el) * Math.sin(az) * d);
  camera.lookAt(0, 0, 0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableRotate = false;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minZoom = 0.4;
  controls.maxZoom = 4;
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };

  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(Math.max(1, Math.floor(w / PIXEL_SCALE)), Math.max(1, Math.floor(h / PIXEL_SCALE)), false);
    renderer.domElement.style.width = `${w}px`;
    renderer.domElement.style.height = `${h}px`;
    const aspect = w / h;
    camera.left = -VIEW_HALF_H * aspect;
    camera.right = VIEW_HALF_H * aspect;
    camera.top = VIEW_HALF_H;
    camera.bottom = -VIEW_HALF_H;
    camera.updateProjectionMatrix();
    render();
  }

  function render() {
    renderer.render(scene, camera);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  controls.addEventListener('change', render);
  resize();

  return () => {
    ro.disconnect();
    controls.removeEventListener('change', render);
    controls.dispose();
    boxGeo.dispose();
    woodGeo.dispose();
    leafGeo.dispose();
    terrain.dispose();
    woodMesh.dispose();
    leafMesh.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
