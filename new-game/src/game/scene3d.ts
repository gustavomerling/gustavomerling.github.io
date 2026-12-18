// Renderização 3D com Three.js: câmera ortográfica isométrica (2:1) e sombras reais de uma luz do noroeste.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { WORLD_SIZE, TREE_TRUNK_H, WATER_H, idx, type World, type GroundKind, type ItemKind } from './world';
import { generateHousePlan, type HousePlan } from './house';

const COLORS: Record<GroundKind, number> = {
  grass: 0x7cb34f,
  dirt: 0xa0784a,
  sand: 0xe4d08a,
  water: 0x3f8fd2,
  rock: 0x8b8f97,
  wood: 0xe0a85c,
};
const WALL_COLOR = 0xd9c7a0;
const DOOR_COLOR = 0xff8a1f;
const TRUNK = 0x7a4f2a;
const LEAVES = 0x2f7d3a;
const FISH = 0xf2862e;
const STONE = 0x7d8189;
/** Quantos galhos e quantas pedras cada humano carrega. */
const BAG_MAX = 10;
/** Custo de uma fogueira, tirado da bolsa do humano que a monta. */
export const FIRE_COST = { branch: 3, stone: 2 };
/** Custo da vara de pesca, tirado da bolsa do humano que a faz. A vara não vai para a bolsa: fica na beirada do lago. */
const ROD_COST = { branch: 2 };
/** Custo do machado, tirado da bolsa do humano que o faz. Fica na mão só enquanto corta. */
const AXE_COST = { branch: 2, stone: 2 };
/** Duração de um corte (uma árvore), em s. */
const CHOP_TIME = 2;
/** Madeira que cada árvore cortada dá ao humano. */
const WOOD_PER_TREE = 50;
/** Máximo de madeira que um humano guarda. Sem espaço, ele não corta mais. */
const WOOD_MAX = 50;
/** Tronco inclinado para a frente enquanto corta, em rad. */
const CHOP_BEND = 0.3;
/** Duração de uma tentativa de pesca, em s. */
const FISH_TIME = 2.5;
/** Chance de fisgar a cada tentativa, enquanto houver peixe ao lado da vara. */
const CATCH_CHANCE = 0.5;
/** Velocidade da simulação dos humanos (andar, coletar, pescar, cortar): 5 = cinco vezes o tempo real. */
const SIM_SPEED = 5;
/** Velocidade de caminhada, em células por segundo. */
const WALK_SPEED = 2.5;

/** Um bloco da construção: chão de madeira, parede ou só nivelar a célula da porta. */
interface BuildStep {
  i: number;
  kind: 'floor' | 'wall' | 'door';
}

/** Tempo entre um bloco e o próximo, em segundos. */
const BUILD_TIME = 0.15;

/** Humano em cena: cai até o topo, depois anda até um item e guarda na bolsa. */
/** Sítio de casa: origem (canto de cima-esquerda da planta), planta e caminho até a porta. */
interface HouseSite {
  ox: number;
  oy: number;
  plan: HousePlan;
  path: number[];
}

interface Human {
  group: THREE.Group;
  target: number;
  vy: number;
  landed: boolean;
  /** Célula atual (última que o humano pisou). */
  cur: number;
  /** Células a percorrer até o item-alvo; null = procurando. */
  path: number[] | null;
  goal: number;
  /** Progresso (0 a 1) até a próxima célula do caminho. */
  prog: number;
  /** Tempo até nova busca quando não há item disponível. */
  wait: number;
  bag: Record<ItemKind, number>;
  /** Pivôs das pernas (quadril) e dos braços (ombro), balançados na caminhada. */
  legs: THREE.Group[];
  arms: THREE.Group[];
  /** Fase do passo; avança enquanto anda. */
  phase: number;
  /** Amplitude atual do balanço (0 parado, 1 andando), suavizada. */
  swing: number;
  /** Tronco (tudo que não é perna), girando no quadril. */
  torso: THREE.Group;
  /** Tempo restante parado depois de pegar um item (0 = livre). */
  gather: number;
  /** Quanto do gesto de pegar está aplicado (0 em pé, 1 abaixado), suavizado. */
  bend: number;
  /** Tempo restante de subida com o item na mão, depois de pegar (0 = fora). */
  lift: number;
  /** Item segurado na mão direita (só um fica visível por vez). */
  held: Record<ItemKind, THREE.Mesh>;
  /** Já montou a sua fogueira (cada humano monta no máximo uma). */
  fired: boolean;
  /** Caminho atual é até um item ('item'), até a beirada do lago para fazer a vara ('rod'), até uma célula ao lado de árvore ('chop') ou até um lugar para sentar ('sit'). */
  task: 'item' | 'rod' | 'chop' | 'sit' | 'house' | 'build';
  /** Já tem a sua casa planejada e construída (cada humano faz uma). */
  housed: boolean;
  /** Sítio escolhido para a casa, enquanto ele anda até a porta. */
  house: HouseSite | null;
  /** Blocos que ainda faltam para terminar a casa (um por vez). */
  build: BuildStep[];
  /** Altura do chão da casa (nível do terreno nivelado). */
  buildBase: number;
  /** Tempo até colocar o próximo bloco. */
  buildT: number;
  /** Já fez a sua vara (cada humano faz no máximo uma). */
  rodded: boolean;
  /** Célula onde está a sua vara (-1 = ainda não fez). */
  rodCell: number;
  /** Já pescou o seu peixe (depois disso para de pescar). */
  caught: boolean;
  /** Sentado ao lado da fogueira ou do rio, quando não tem nada para fazer. */
  seated: boolean;
  /** Quanto está sentado (0 em pé, 1 sentado), suavizado. */
  seat: number;
  /** Tempo restante da tentativa de pesca atual (0 = não está pescando). */
  cast: number;
  /** Pose de pesca (0 fora, 1 com o braço estendido para a água), suavizada. */
  castPose: number;
  /** Vara na beirada (visível fora da pesca) e vara na mão direita (visível durante a pesca). */
  rodShore: THREE.Object3D | null;
  rodHand: THREE.Object3D | null;
  /** Já fez o seu machado (cada humano faz no máximo um). */
  axe: boolean;
  /** Tempo restante do golpe de corte atual (0 = não está cortando). */
  chop: number;
  /** Pose de corte (0 fora, 1 cortando), suavizada. */
  chopPose: number;
  /** Árvore que está cortando (-1 = nenhuma). */
  chopTree: number;
  /** Madeira acumulada (50 por árvore cortada). */
  wood: number;
  /** Machado na mão direita (visível só enquanto corta). */
  axeHand: THREE.Object3D | null;
}
/** Altura em que os peixes nadam (entre o leito e a superfície). */
const FISH_Y = 0.5;
/** Camada só da água e dos peixes: fica fora da câmera espelho e da sombra. */
const WATER_LAYER = 1;
const REFLECT_SIZE = 512;
const VIEW_HALF_H = 36;
/** Resolução reduzida: cada pixel da cena vira SCALE×SCALE pixels da tela (visual de pixel art). */
const PIXEL_SCALE = 3 / 1.75; // era 3; resolução 75% maior

export interface WorldScene {
  /** Modo de soltar: ligado, o tile sob o ponteiro ganha destaque e o clique chama `onPick`. */
  setPlacing(on: boolean): void;
  /** Solta um humano na célula: cai do alto e fica em pé no topo da coluna. */
  spawnHuman(cell: number): void;
  dispose(): void;
}

export interface WorldOptions {
  /** Clique válido no modo de soltar. */
  onPick(cell: number): void;
  /** Diz se a célula aceita um humano (destaque e clique só valem nela). */
  canPick(cell: number): boolean;
  /** Um humano guardou um item na bolsa. */
  onCollect(kind: ItemKind): void;
  /** Um humano montou uma fogueira (os itens do custo já saíram da bolsa). */
  onFire(): void;
  /** Um humano fisgou um peixe. */
  onCatch(): void;
  /** Um humano cortou uma árvore e ganhou essa madeira. */
  onWood(amount: number): void;
  /** Um humano fez um machado (os itens do custo já saíram da bolsa). */
  onAxe(): void;
}

/** Monta o mundo dentro de `container`. */
export function mountWorld(container: HTMLElement, world: World, opts: WorldOptions): WorldScene {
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
  const start = performance.now();

  // Terreno: uma caixa por coluna, altura = h, instanciadas. Célula de água fica de fora (escala zero): a água é o próprio bloco.
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  boxGeo.translate(0, 0.5, 0);
  const terrain = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial(), n * n);
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = idx(x, y);
      const c = cols[i];
      const isWater = c.ground === 'water';
      m.makeScale(1, isWater ? 0 : c.h, 1);
      m.setPosition(x - half + 0.5, 0, y - half + 0.5);
      terrain.setMatrixAt(i, m);
      terrain.setColorAt(i, col.setHex(COLORS[c.ground]));
    }
  }
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Base do mapa: chão de terra em y = 0.02, por cima do preto (aparece por baixo da água, onde não há terreno).
  const floorGeo = new THREE.PlaneGeometry(n, n);
  floorGeo.rotateX(-Math.PI / 2);
  floorGeo.translate(0, 0.02, 0); // um pouco acima de y=0, por cima do que está preto
  const floor = new THREE.Mesh(floorGeo, new THREE.MeshLambertMaterial({ color: COLORS.dirt }));
  floor.receiveShadow = true;
  scene.add(floor);

  // Água: uma placa transparente de 99,6×99,6×WATER_H cobrindo o mapa. O terreno opaco atravessa a placa,
  // então ela só aparece onde não há terreno (o rio).
  const waterCells: number[] = [];
  for (let i = 0; i < cols.length; i++) if (cols[i].ground === 'water') waterCells.push(i);
  const waterMat = new THREE.MeshLambertMaterial({ color: COLORS.water, transparent: true, opacity: 0.4, depthWrite: false });
  const waterGeo = new THREE.BoxGeometry(n - 0.4, WATER_H, n - 0.4); // 99.6: não encosta na borda do terreno, evita clipping
  waterGeo.translate(0, WATER_H / 2, 0);
  const waterBox = new THREE.Mesh(waterGeo, waterMat);
  waterBox.layers.set(WATER_LAYER);
  waterBox.receiveShadow = true;
  scene.add(waterBox);

  // Máscara de água (uma texel por célula) para o plano de reflexo só aparecer sobre a água.
  const maskData = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) maskData.fill(cols[i].ground === 'water' ? 255 : 0, i * 4, i * 4 + 4);
  const mask = new THREE.DataTexture(maskData, n, n);
  mask.magFilter = THREE.NearestFilter;
  mask.minFilter = THREE.NearestFilter;
  mask.needsUpdate = true;

  // Reflexo: uma câmera espelho (refletida em y = WATER_H) renderiza o que está acima da água
  // para uma textura; o plano da água amostra essa textura pela projeção da própria câmera espelho.
  const reflectRT = new THREE.WebGLRenderTarget(REFLECT_SIZE, REFLECT_SIZE);
  const mirror = new THREE.OrthographicCamera();
  const texMatrix = new THREE.Matrix4();
  const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const clipAbove = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_H); // só o que está acima da água entra no reflexo
  const planeGeo = new THREE.PlaneGeometry(n, n);
  planeGeo.rotateX(-Math.PI / 2);
  planeGeo.translate(0, WATER_H, 0);
  const waterMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tReflect: { value: reflectRT.texture },
      texMatrix: { value: texMatrix },
      mask: { value: mask },
      tint: { value: new THREE.Color(COLORS.water) },
      time: { value: 0 },
      uHalf: { value: half },
      uN: { value: n },
    },
    vertexShader: `
      uniform mat4 texMatrix;
      uniform float uHalf;
      uniform float uN;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        vWorld = position;
        vRefl = texMatrix * vec4(position, 1.0);
        vCell = (position.xz + uHalf) / uN;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tReflect;
      uniform sampler2D mask;
      uniform vec3 tint;
      uniform float time;
      varying vec4 vRefl;
      varying vec2 vCell;
      varying vec3 vWorld;
      void main() {
        if (texture2D(mask, vCell).r < 0.5) discard;
        vec2 uv = vRefl.xy / vRefl.w;
        uv += 0.004 * vec2(sin(vWorld.z * 4.0 + time * 1.5), cos(vWorld.x * 3.5 - time * 1.2));
        vec3 refl = texture2D(tReflect, uv).rgb;
        gl_FragColor = vec4(mix(tint, refl, 0.5), 0.45);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  const waterPlane = new THREE.Mesh(planeGeo, waterMaterial);
  waterPlane.layers.set(WATER_LAYER);
  scene.add(waterPlane);

  // Árvores procedurais: tronco e galhos são cilindros instanciados (mesma geometria,
  // esticados entre dois pontos); a copa e a ponta de cada galho são blocos de folhagem.
  const trees: { i: number; x: number; y: number; z: number }[] = [];
  for (let i = 0; i < cols.length; i++) {
    if (cols[i].deco !== 'tree') continue;
    trees.push({ i, x: (i % n) - half + 0.5, y: cols[i].h, z: Math.floor(i / n) - half + 0.5 });
  }
  // Árvores cortadas: cada uma guarda o intervalo de instâncias do tronco e da copa (para esconder ao cortar).
  const treeSlots = new Map<number, { w0: number; w1: number; l0: number; l1: number }>();
  const choppedTrees = new Set<number>(); // árvores já cortadas (não bloqueiam mais)
  const claimedTrees = new Set<number>(); // árvores que um humano está indo cortar
  const solidTree = (a: number): boolean => cols[a].deco === 'tree' && !choppedTrees.has(a);
  // Casas: células reservadas (planta escolhida ou construída), paredes construídas (bloqueiam a passagem).
  const housed = new Set<number>();
  const wallCells = new Set<number>();
  const blocked = (a: number): boolean => cols[a].ground === 'water' || solidTree(a) || wallCells.has(a);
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
    const w0 = w;
    const l0 = l;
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
    treeSlots.set(t.i, { w0, w1: w, l0, l1: l });
  }

  // Peixes: nadam dentro da célula de água, de um lado para o outro, com a cabeça acompanhando o movimento.
  // Cada peixe tem velocidade e fase derivadas do índice da célula (sem sorteio extra).
  const fishIdx: number[] = [];
  for (let i = 0; i < cols.length; i++) if (cols[i].fish !== undefined) fishIdx.push(i);
  const fishGone = new Set<number>(); // peixes já fisgados (somem da água)
  const fish = fishIdx.map((i) => ({
    cell: i,
    x: (i % n) - half + 0.5,
    z: Math.floor(i / n) - half + 0.5,
    yaw: cols[i].fish!,
    phase: ((i * 0.618) % 1) * Math.PI * 2,
    speed: 0.7 + ((i * 0.377) % 1) * 0.6,
  }));
  const fishBodyGeo = new THREE.SphereGeometry(1, 8, 6);
  const fishTailGeo = new THREE.ConeGeometry(1, 1, 4);
  fishTailGeo.rotateZ(Math.PI / 2); // ponta para -x (cauda)
  fishTailGeo.translate(-0.5, 0, 0); // base encostada na origem
  const fishMat = new THREE.MeshLambertMaterial({ color: FISH });
  const fishBody = new THREE.InstancedMesh(fishBodyGeo, fishMat, fish.length);
  const fishTail = new THREE.InstancedMesh(fishTailGeo, fishMat, fish.length);
  const yAxis = new THREE.Vector3(0, 1, 0);
  fishBody.layers.set(WATER_LAYER);
  fishTail.layers.set(WATER_LAYER);
  // Instâncias movem a cada quadro: o culling pela caixa inicial poderia esconder todos os peixes.
  fishBody.frustumCulled = false;
  fishTail.frustumCulled = false;
  scene.add(fishBody, fishTail);

  function updateFish(t: number) {
    fish.forEach((f, k) => {
      if (fishGone.has(f.cell)) {
        m.makeScale(0, 0, 0);
        fishBody.setMatrixAt(k, m);
        fishTail.setMatrixAt(k, m);
        return;
      }
      const a = t * f.speed + f.phase;
      const off = Math.sin(a) * 0.25; // vai e volta sobre a direção sorteada
      const heading = f.yaw + (Math.cos(a) >= 0 ? 0 : Math.PI) + 0.25 * Math.sin(a * 2); // ondulação da cabeça
      const hx = Math.cos(heading);
      const hz = Math.sin(heading);
      const x = f.x + Math.cos(f.yaw) * off;
      const z = f.z + Math.sin(f.yaw) * off;
      const y = FISH_Y + 0.03 * Math.sin(a * 2);
      quat.setFromAxisAngle(yAxis, -heading); // eixo +x local aponta para (cos heading, 0, sin heading)
      pos.set(x, y, z);
      scaleV.set(0.16, 0.05, 0.06);
      m.compose(pos, quat, scaleV);
      fishBody.setMatrixAt(k, m);
      pos.set(x - hx * 0.16, y, z - hz * 0.16);
      scaleV.set(0.1, 0.07, 0.07);
      m.compose(pos, quat, scaleV);
      fishTail.setMatrixAt(k, m);
    });
    fishBody.instanceMatrix.needsUpdate = true;
    fishTail.instanceMatrix.needsUpdate = true;
  }

  // Itens soltos: galhos (cilindro deitado) e pedrinhas (dodecaedro), uma instância por item.
  const cellX = (c: number) => (c % n) - half + 0.5;
  const cellZ = (c: number) => Math.floor(c / n) - half + 0.5;
  const itemSlots = new Map<number, { mesh: THREE.InstancedMesh; k: number }>();
  const gone = new Set<number>(); // itens já guardados
  const claimed = new Set<number>(); // itens que um humano está indo pegar
  const branchCells: number[] = [];
  const stoneCells: number[] = [];
  for (let i = 0; i < cols.length; i++) {
    const it = cols[i].item;
    if (it) (it.kind === 'branch' ? branchCells : stoneCells).push(i);
  }
  const branchGeo = new THREE.CylinderGeometry(1, 1, 1, 5);
  branchGeo.rotateZ(Math.PI / 2); // eixo ao longo de x, comprimento 1 centrado na origem
  const stoneGeo = new THREE.DodecahedronGeometry(1, 0);
  const branchMesh = new THREE.InstancedMesh(branchGeo, new THREE.MeshLambertMaterial({ color: TRUNK }), branchCells.length);
  const stoneMesh = new THREE.InstancedMesh(stoneGeo, new THREE.MeshLambertMaterial({ color: STONE }), stoneCells.length);
  branchCells.forEach((cell, k) => {
    const r = 0.05;
    quat.setFromAxisAngle(yAxis, cols[cell].item!.yaw);
    pos.set(cellX(cell), cols[cell].h + r, cellZ(cell));
    scaleV.set(0.7, r, r);
    m.compose(pos, quat, scaleV);
    branchMesh.setMatrixAt(k, m);
    itemSlots.set(cell, { mesh: branchMesh, k });
  });
  stoneCells.forEach((cell, k) => {
    const yaw = cols[cell].item!.yaw;
    const s = 0.2 + 0.1 * ((yaw / (Math.PI * 2)) % 1);
    quat.setFromAxisAngle(yAxis, yaw);
    pos.set(cellX(cell), cols[cell].h + s * 0.3, cellZ(cell));
    scaleV.set(s, s * 0.55, s * 0.8);
    m.compose(pos, quat, scaleV);
    stoneMesh.setMatrixAt(k, m);
    itemSlots.set(cell, { mesh: stoneMesh, k });
  });
  for (const mesh of [branchMesh, stoneMesh]) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // Tudo que não é água nem peixe: sombras reais e sombreamento normal.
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
  camera.layers.enable(WATER_LAYER);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableRotate = false;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minZoom = 0.4;
  controls.maxZoom = 4;
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };

  // Humanos: bonecos de blocos. Caem com gravidade simples até o topo da coluna e ficam ali.
  const HUMAN_FALL = 3;
  const GRAVITY = 40;
  const humanGeo = new THREE.BoxGeometry(1, 1, 1);
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf1c27d });
  const shirtMat = new THREE.MeshLambertMaterial({ color: 0x2f6fb0 });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x3b3f4a });
  // Partes: material, centro (x, y) no plano do boneco, tamanho (largura, altura, profundidade). Base em y = 0.
  const HUMAN_PARTS: { mat: THREE.Material; x: number; y: number; size: [number, number, number] }[] = [
    { mat: pantsMat, x: -0.15, y: 0.35, size: [0.26, 0.7, 0.26] },
    { mat: pantsMat, x: 0.15, y: 0.35, size: [0.26, 0.7, 0.26] },
    { mat: shirtMat, x: 0, y: 1.05, size: [0.5, 0.7, 0.3] },
    { mat: shirtMat, x: -0.35, y: 1.025, size: [0.2, 0.65, 0.2] },
    { mat: shirtMat, x: 0.35, y: 1.025, size: [0.2, 0.65, 0.2] },
    { mat: skinMat, x: 0, y: 1.59, size: [0.38, 0.38, 0.38] },
  ];
  const humans: Human[] = [];
  // Membros: pivô na junta (quadril ou ombro) e a peça desenhada pendurada abaixo dele.
  const HUMAN_LIMB_SWING = 0.7; // rad de balanço máximo das pernas e dos braços
  // Coleta: tempo parado, inclinação do tronco no quadril e braço direito (relativo ao tronco) esticado para o chão.
  const GATHER_TIME = 0.45; // s
  const PICK_DIST = 0.5; // células: a que distância do item o humano para para pegar
  const GATHER_BEND = 1.4; // rad, tronco quase na horizontal
  const GATHER_ARM = -1.65; // rad, braço direito estendido para baixo e à frente
  const LIFT_TIME = 0.35; // s, depois de pegar: o braço sobe com o item na mão antes de andar
  const HIP_Y = 0.7; // altura do quadril (pivô das pernas e do tronco)
  const SIT_LEG = Math.PI / 2; // rad, pernas na horizontal para a frente ao sentar (quadril a 90°)
  const SIT_DROP = 0.4; // blocos, quanto o corpo desce ao sentar
  function spawnHuman(i: number) {
    const group = new THREE.Group();
    const legs: THREE.Group[] = [];
    const arms: THREE.Group[] = [];
    // Tronco: cabeça, camisa e braços giram juntos no quadril. Pernas ficam direto no grupo.
    const torso = new THREE.Group();
    torso.position.set(0, HIP_Y, 0);
    group.add(torso);
    // Membro sobe LIMB_OVERLAP acima da junta, por dentro do tronco: girar a peça não abre folga no encaixe.
    const LIMB_OVERLAP = 0.12;
    const addPart = (parent: THREE.Object3D, p: (typeof HUMAN_PARTS)[number], pivotY: number) => {
      const part = new THREE.Mesh(humanGeo, p.mat);
      part.position.set(0, p.y - pivotY + LIMB_OVERLAP / 2, 0); // x já vem do pivô
      part.scale.set(p.size[0], p.size[1] + LIMB_OVERLAP, p.size[2]);
      part.castShadow = true;
      part.receiveShadow = true;
      parent.add(part);
    };
    for (const p of HUMAN_PARTS) {
      const isLeg = p.mat === pantsMat;
      const isArm = p.mat === shirtMat && p.y < 1.2 && p.x !== 0;
      if (isLeg) {
        const pivot = new THREE.Group();
        pivot.position.set(p.x, HIP_Y, 0);
        addPart(pivot, p, HIP_Y);
        group.add(pivot);
        legs.push(pivot);
      } else if (isArm) {
        const pivot = new THREE.Group();
        pivot.position.set(p.x, 1.35 - HIP_Y, 0); // relativo ao tronco
        addPart(pivot, p, 1.35);
        torso.add(pivot);
        arms.push(pivot);
      } else {
        const part = new THREE.Mesh(humanGeo, p.mat);
        part.position.set(p.x, p.y - HIP_Y, 0); // relativo ao tronco
        part.scale.set(...p.size);
        part.castShadow = true;
        part.receiveShadow = true;
        torso.add(part);
      }
    }
    // Itens na mão direita: ficam escondidos até o humano pegar um. Ponta do braço = fim da peça, em y = -0.65.
    const handItem = (geo: THREE.BufferGeometry, mat: THREE.Material, scale: [number, number, number]) => {
      const item = new THREE.Mesh(geo, mat);
      item.position.set(0, -0.68, 0);
      item.scale.set(...scale);
      item.castShadow = true;
      item.visible = false;
      arms[0].add(item);
      return item;
    };
    const held = {
      branch: handItem(branchGeo, branchMesh.material as THREE.Material, [0.5, 0.06, 0.06]),
      stone: handItem(stoneGeo, stoneMesh.material as THREE.Material, [0.14, 0.08, 0.11]),
    };
    const target = cols[i].h;
    group.position.set((i % n) - half + 0.5, target + HUMAN_FALL, Math.floor(i / n) - half + 0.5);
    scene.add(group);
    humans.push({
      group, target, vy: 0, landed: false, cur: i, path: null, goal: i, prog: 0, wait: 0,
      bag: { branch: 0, stone: 0 }, legs, arms, phase: 0, swing: 0, torso, gather: 0, bend: 0,
      lift: 0, held, fired: false, task: 'item', rodded: false, rodCell: -1, caught: false, seated: false, seat: 0,
      cast: 0, castPose: 0, rodShore: null, rodHand: null,
      axe: false, chop: 0, chopPose: 0, chopTree: -1, wood: 0, axeHand: null,
      housed: false, house: null, build: [], buildBase: 0, buildT: 0,
    });
  }
  // Fogueiras: dois galhos cruzados, três pedras em volta e uma chama que oscila. Uma por célula.
  const flameGeo = new THREE.ConeGeometry(0.16, 0.5, 6);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xff8a1f });
  const fires: { flame: THREE.Mesh; phase: number }[] = [];
  const fireCells = new Set<number>();
  function canBuildFire(h: Human): boolean {
    return !h.fired && h.bag.branch >= FIRE_COST.branch && h.bag.stone >= FIRE_COST.stone && !fireCells.has(h.cur);
  }
  // Monta a fogueira na célula do humano: tira o custo da bolsa e ele abaixa (gesto de coleta, sem item na mão).
  function buildFire(h: Human) {
    const cell = h.cur;
    h.bag.branch -= FIRE_COST.branch;
    h.bag.stone -= FIRE_COST.stone;
    fireCells.add(cell);
    h.fired = true;
    const g = new THREE.Group();
    g.position.set(cellX(cell), cols[cell].h, cellZ(cell));
    for (const yaw of [0.6, -0.6]) {
      const log = new THREE.Mesh(branchGeo, branchMesh.material);
      log.position.y = 0.07;
      log.rotation.y = yaw;
      log.scale.set(0.75, 0.07, 0.07);
      log.castShadow = true;
      g.add(log);
    }
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.5;
      const stone = new THREE.Mesh(stoneGeo, stoneMesh.material);
      stone.position.set(Math.cos(a) * 0.4, 0.05, Math.sin(a) * 0.4);
      stone.scale.set(0.14, 0.08, 0.11);
      stone.castShadow = true;
      g.add(stone);
    }
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.y = 0.36;
    g.add(flame);
    scene.add(g);
    fires.push({ flame, phase: cell * 0.7 });
    h.goal = cell;
    h.path = null;
    h.prog = 0;
    h.gather = GATHER_TIME;
    h.lift = 0;
    opts.onFire();
  }
  function updateFires(t: number) {
    for (const f of fires) {
      const a = t * 9 + f.phase;
      f.flame.scale.set(1 + 0.12 * Math.sin(a * 1.3), 1 + 0.18 * Math.sin(a) + 0.06 * Math.sin(a * 2.7), 1 + 0.12 * Math.cos(a * 1.1));
    }
  }

  // Vara de pesca: fica fixa na beirada do lago, inclinada sobre a água. Quem a fez pesca ali até acabar o peixe ao alcance.
  const CAST_ARM = -1.3; // rad, braço direito estendido para a frente, na direção da água
  const ROD_TILT = 1.0; // rad, inclinação da vara para fora da beirada
  const HAND_ROD_TILT = 1.2; // rad, vara na mão apontando para a frente e para cima
  const rodGeo = new THREE.CylinderGeometry(0.035, 0.035, 2.2, 5);
  rodGeo.translate(0, 1.1, 0); // base na origem, ponta para cima
  const axeHandleGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.7, 5); // cabo (centro em y = 0.35 na mão)
  const axeHeadGeo = new THREE.BoxGeometry(0.14, 0.12, 0.05); // lâmina na ponta do cabo
  const rodCells = new Set<number>();
  const NEIGH: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  // Célula de água vizinha com peixe ainda vivo, ou -1.
  function fishAround(cell: number): number {
    const x = cell % n;
    const y = Math.floor(cell / n);
    for (const [dx, dy] of NEIGH) {
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
      const a = idx(ax, ay);
      if (cols[a].fish !== undefined && !fishGone.has(a)) return a;
    }
    return -1;
  }
  // Beirada livre mais próxima com peixe ao alcance. BFS em grade, como o de itens (sem água nem árvore).
  function findRodSpot(h: Human): number[] | null {
    const prev = new Int32Array(n * n).fill(-1);
    const seen = new Uint8Array(n * n);
    const queue: number[] = [h.cur];
    seen[h.cur] = 1;
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      if (!rodCells.has(c) && !claimed.has(c) && !fireCells.has(c) && fishAround(c) >= 0) {
        const path: number[] = [];
        for (let p = c; p !== h.cur; p = prev[p]) path.push(p);
        return path.reverse();
      }
      const x = c % n;
      const y = Math.floor(c / n);
      for (const [dx, dy] of NEIGH) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = idx(ax, ay);
        if (seen[a] || blocked(a)) continue;
        seen[a] = 1;
        prev[a] = c;
        queue.push(a);
      }
    }
    return null;
  }
  // Chegou à beirada: faz a vara com os galhos da bolsa, fixa a vara na célula, vira para a água e começa a pescar.
  function makeRod(h: Human) {
    const cell = h.cur;
    const water = fishAround(cell);
    if (water < 0) return; // outro humano já pescou o peixe desta beirada: não faz a vara
    const dx = cellX(water) - cellX(cell);
    const dz = cellZ(water) - cellZ(cell);
    h.bag.branch -= ROD_COST.branch;
    h.rodded = true;
    rodCells.add(cell);
    const g = new THREE.Group();
    g.position.set(cellX(cell) + dx * 0.2, cols[cell].h, cellZ(cell) + dz * 0.2);
    g.rotation.y = Math.atan2(dx, dz); // a vara (e o humano) apontam para a água
    const rod = new THREE.Mesh(rodGeo, branchMesh.material);
    rod.rotation.x = ROD_TILT;
    rod.castShadow = true;
    g.add(rod);
    scene.add(g);
    // Mesma vara, na mão direita: aparece só durante a pesca (ver updateHumans).
    const hand = new THREE.Mesh(rodGeo, branchMesh.material);
    hand.position.set(0, -0.68, 0); // ponta da mão, como os itens
    hand.rotation.x = HAND_ROD_TILT;
    hand.castShadow = true;
    hand.visible = false;
    h.arms[0].add(hand);
    h.rodShore = g;
    h.rodHand = hand;
    h.rodCell = cell;
    h.group.rotation.y = Math.atan2(dx, dz);
    h.cast = FISH_TIME;
  }
  // Fim de uma tentativa: pode fisgar um peixe ao alcance. Continua pescando enquanto houver peixe ao lado.
  function castEnd(h: Human) {
    const target = fishAround(h.cur);
    if (target >= 0 && Math.random() < CATCH_CHANCE) {
      fishGone.add(target);
      h.caught = true; // um peixe basta: para de pescar
      opts.onCatch();
    }
    h.cast = !h.caught && fishAround(h.cur) >= 0 ? FISH_TIME : 0;
  }

  // Machado: feito na célula do humano (gesto de coleta), com a bolsa. Fica na mão só ao cortar.
  function canMakeAxe(h: Human): boolean {
    return !h.axe && h.bag.branch >= AXE_COST.branch && h.bag.stone >= AXE_COST.stone;
  }
  function makeAxe(h: Human) {
    h.bag.branch -= AXE_COST.branch;
    h.bag.stone -= AXE_COST.stone;
    h.axe = true;
    const hand = new THREE.Group();
    const handle = new THREE.Mesh(axeHandleGeo, branchMesh.material);
    handle.position.y = 0.35;
    handle.castShadow = true;
    const head = new THREE.Mesh(axeHeadGeo, stoneMesh.material);
    head.position.y = 0.68;
    head.castShadow = true;
    hand.add(handle, head);
    hand.position.set(0, -0.68, 0);
    hand.rotation.x = HAND_ROD_TILT;
    hand.visible = false;
    h.arms[0].add(hand);
    h.axeHand = hand;
    h.goal = h.cur;
    h.path = null;
    h.prog = 0;
    h.gather = GATHER_TIME;
    h.lift = 0;
    opts.onAxe();
  }
  // Árvore sólida ao lado de c (não cortada e não reservada por outro humano), ou -1.
  function treeNear(c: number): number {
    const x = c % n;
    const y = Math.floor(c / n);
    for (const [dx, dy] of NEIGH) {
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
      const a = idx(ax, ay);
      if (solidTree(a) && !claimedTrees.has(a)) return a;
    }
    return -1;
  }
  // Célula livre mais próxima com árvore ao lado (quem corta fica nela, virado para a árvore). BFS em grade.
  function findChopSpot(h: Human): { path: number[]; tree: number } | null {
    const prev = new Int32Array(n * n).fill(-1);
    const seen = new Uint8Array(n * n);
    const queue: number[] = [h.cur];
    seen[h.cur] = 1;
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      const tree = claimed.has(c) ? -1 : treeNear(c);
      if (tree >= 0) {
        const path: number[] = [];
        for (let p = c; p !== h.cur; p = prev[p]) path.push(p);
        return { path: path.reverse(), tree };
      }
      const x = c % n;
      const y = Math.floor(c / n);
      for (const [dx, dy] of NEIGH) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = idx(ax, ay);
        if (seen[a] || blocked(a)) continue;
        seen[a] = 1;
        prev[a] = c;
        queue.push(a);
      }
    }
    return null;
  }
  // Chegou ao lado da árvore: vira para ela e começa o corte.
  function startChop(h: Human) {
    const t = h.chopTree;
    h.group.rotation.y = Math.atan2(cellX(t) - cellX(h.cur), cellZ(t) - cellZ(h.cur));
    h.chop = CHOP_TIME;
  }
  // Fim do corte: a árvore some (tronco, galhos e copa), libera o caminho e dá madeira até WOOD_MAX.
  function finishChop(h: Human) {
    const t = h.chopTree;
    const s = treeSlots.get(t)!;
    m.makeScale(0, 0, 0);
    for (let k = s.w0; k < s.w1; k++) woodMesh.setMatrixAt(k, m);
    for (let k = s.l0; k < s.l1; k++) leafMesh.setMatrixAt(k, m);
    woodMesh.instanceMatrix.needsUpdate = true;
    leafMesh.instanceMatrix.needsUpdate = true;
    choppedTrees.add(t);
    claimedTrees.delete(t);
    const gain = Math.min(WOOD_PER_TREE, WOOD_MAX - h.wood);
    h.wood += gain;
    h.chop = 0;
    h.chopTree = -1;
    opts.onWood(gain);
  }

  // Quanto falta de cada item: o que a fogueira (se ainda não montou) e a vara (se ainda não fez) pedem. Até BAG_MAX.
  function needs(h: Human, kind: ItemKind): boolean {
    let want = h.fired ? 0 : FIRE_COST[kind];
    if (kind === 'branch' && !h.rodded) want += ROD_COST.branch;
    if (!h.axe) want += AXE_COST[kind];
    return h.bag[kind] < Math.min(want, BAG_MAX);
  }
  // Alvo de quem senta em c: água ou fogueira a 2 células (uma de folga, sem encostar). -1 = não serve.
  function sitTarget(c: number): number {
    const x = c % n;
    const y = Math.floor(c / n);
    const hit = (dx: number, dy: number): number => {
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= n || ay >= n) return -1;
      const a = idx(ax, ay);
      return cols[a].ground === 'water' || fireCells.has(a) ? a : -1;
    };
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (hit(dx, dy) >= 0) return -1;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) continue;
      const a = hit(dx, dy);
      if (a >= 0) return a;
    }
    return -1;
  }
  function findSitSpot(h: Human): number[] | null {
    const prev = new Int32Array(n * n).fill(-1);
    const seen = new Uint8Array(n * n);
    const queue: number[] = [h.cur];
    seen[h.cur] = 1;
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      if (cols[c].ground !== 'water' && !fireCells.has(c) && !rodCells.has(c) && sitTarget(c) >= 0) {
        const path: number[] = [];
        for (let p = c; p !== h.cur; p = prev[p]) path.push(p);
        return path.reverse();
      }
      const x = c % n;
      const y = Math.floor(c / n);
      for (const [dx, dy] of NEIGH) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = idx(ax, ay);
        if (seen[a] || blocked(a)) continue;
        seen[a] = 1;
        prev[a] = c;
        queue.push(a);
      }
    }
    return null;
  }
  // Senta virado para a água ou para a fogueira que está a 2 células.
  function faceSeat(h: Human) {
    const t = sitTarget(h.cur);
    if (t < 0) return;
    h.group.rotation.y = Math.atan2((t % n) - (h.cur % n), Math.floor(t / n) - Math.floor(h.cur / n));
  }
  function startTask(h: Human, task: Human['task'], p: number[]) {
    h.task = task;
    h.seated = false;
    h.path = p;
    h.goal = p.length ? p[p.length - 1] : h.cur;
    if (task !== 'sit') claimed.add(h.goal);
    h.prog = 0;
  }
  // Casa: planta procedural (reta, L ou T) com chão de madeira, primeira parede e porta prevista. Acha um sítio de terreno liso e livre.
  const wallGeo = new THREE.BoxGeometry(0.96, 1, 0.96);
  wallGeo.translate(0, 0.5, 0);
  const wallMat = new THREE.MeshLambertMaterial({ color: WALL_COLOR });
  const doorGeo = new THREE.PlaneGeometry(0.5, 0.5);
  doorGeo.rotateX(-Math.PI / 2);
  const doorMat = new THREE.MeshBasicMaterial({ color: DOOR_COLOR, transparent: true, opacity: 0.85, depthWrite: false });
  // Sítio livre: todas as células são terreno (grama, terra ou areia), sem árvore, item, fogueira, vara nem outra casa.
  function siteFits(ox: number, oy: number, plan: HousePlan): boolean {
    if (ox < 0 || oy < 0 || ox + plan.w > n || oy + plan.h > n) return false;
    for (let fy = 0; fy < plan.h; fy++) {
      for (let fx = 0; fx < plan.w; fx++) {
        const i = idx(ox + fx, oy + fy);
        const c = cols[i];
        if (c.ground !== 'grass' && c.ground !== 'dirt' && c.ground !== 'sand') return false;
        if (c.deco !== 'none' || c.item || housed.has(i) || fireCells.has(i) || rodCells.has(i)) return false;
      }
    }
    return true;
  }
  // Escolhe a planta e o sítio mais perto do humano que tenha caminho até a porta. Reserva as células do sítio.
  function findHouseSite(h: Human): HouseSite | null {
    const plan = generateHousePlan();
    const hx = h.cur % n;
    const hy = Math.floor(h.cur / n);
    const origins: { ox: number; oy: number; d: number }[] = [];
    for (let oy = 0; oy + plan.h <= n; oy++) {
      for (let ox = 0; ox + plan.w <= n; ox++) {
        if (!siteFits(ox, oy, plan)) continue;
        origins.push({ ox, oy, d: (ox - hx) ** 2 + (oy - hy) ** 2 });
      }
    }
    origins.sort((a, b) => a.d - b.d);
    for (const { ox, oy } of origins.slice(0, 40)) {
      const path = findPathTo(h, idx(ox + plan.door.x, oy + plan.door.y));
      if (!path) continue;
      for (let fy = 0; fy < plan.h; fy++) for (let fx = 0; fx < plan.w; fx++) housed.add(idx(ox + fx, oy + fy));
      return { ox, oy, plan, path };
    }
    return null;
  }
  // Caminho até uma célula específica (BFS, sem água, árvore nem parede).
  function findPathTo(h: Human, goal: number): number[] | null {
    const prev = new Int32Array(n * n).fill(-1);
    const seen = new Uint8Array(n * n);
    const queue: number[] = [h.cur];
    seen[h.cur] = 1;
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      if (c === goal) {
        const path: number[] = [];
        for (let p = c; p !== h.cur; p = prev[p]) path.push(p);
        return path.reverse();
      }
      const x = c % n;
      const y = Math.floor(c / n);
      for (const [dx, dy] of NEIGH) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = idx(ax, ay);
        if (seen[a] || blocked(a)) continue;
        seen[a] = 1;
        prev[a] = c;
        queue.push(a);
      }
    }
    return null;
  }
  // Atualiza uma coluna no terreno (altura e cor) depois de mudar h ou ground.
  function refreshColumn(i: number) {
    const c = cols[i];
    m.makeScale(1, c.h, 1);
    m.setPosition(cellX(i), 0, cellZ(i));
    terrain.setMatrixAt(i, m);
    terrain.setColorAt(i, new THREE.Color(COLORS[c.ground]));
    terrain.instanceMatrix.needsUpdate = true;
    if (terrain.instanceColor) terrain.instanceColor.needsUpdate = true;
  }
  // O humano planta a casa no sítio: nivela a base, marca a porta e deixa a fila de blocos (um por vez) para o humano colocar.
  function buildHouse(h: Human) {
    const s = h.house!;
    const { plan, ox, oy } = s;
    const at = (fx: number, fy: number) => idx(ox + fx, oy + fy);
    let base = Infinity;
    for (let fy = 0; fy < plan.h; fy++) for (let fx = 0; fx < plan.w; fx++) base = Math.min(base, cols[at(fx, fy)].h);

    // Portas previstas: marcadores laranjas já no lugar (a da casa e a interna, do quarto). As células ficam livres.
    const dIdx = at(plan.door.x, plan.door.y);
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(cellX(dIdx), base + 0.03, cellZ(dIdx));
    scene.add(door);
    const iIdx = at(plan.innerDoor.x, plan.innerDoor.y);
    const innerDoor = new THREE.Mesh(doorGeo, doorMat);
    innerDoor.position.set(cellX(iIdx), base + 0.03, cellZ(iIdx));
    scene.add(innerDoor);

    // Ordem: chão de dentro, depois o anel de fora, depois o divisor do quarto, por último a célula da porta (só nivelada).
    const isDoor = (w: { x: number; y: number }) => w.x === plan.door.x && w.y === plan.door.y;
    const outer = (w: { x: number; y: number }) => w.x === 0 || w.y === 0 || w.x === plan.w - 1 || w.y === plan.h - 1;
    const steps: BuildStep[] = plan.floor.map((f) => ({ i: at(f.x, f.y), kind: 'floor' as const }));
    for (const w of plan.walls) if (!isDoor(w) && outer(w)) steps.push({ i: at(w.x, w.y), kind: 'wall' });
    for (const w of plan.walls) if (!isDoor(w) && !outer(w)) steps.push({ i: at(w.x, w.y), kind: 'wall' });
    steps.push({ i: dIdx, kind: 'door' });

    h.build = steps;
    h.buildBase = base;
    h.buildT = 0;
    h.house = null;
    h.housed = true;
    h.path = null;
    h.prog = 0;
    h.task = 'build';
    h.goal = h.cur;
  }
  // Próximo bloco da fila: anda até uma célula vizinha e só então coloca. Se já está em cima do bloco, sai dali primeiro.
  function buildNext(h: Human) {
    const s = h.build[0];
    if (h.cur === s.i) {
      for (const [dx, dy] of NEIGH) {
        const x = (s.i % n) + dx;
        const y = Math.floor(s.i / n) + dy;
        if (x < 0 || y < 0 || x >= n || y >= n) continue;
        const a = idx(x, y);
        if (blocked(a)) continue;
        const p = findPathTo(h, a);
        if (p) {
          h.path = p;
          h.prog = 0;
          return;
        }
      }
      h.build.shift();
      return;
    }
    const p = findPathTo(h, s.i);
    if (!p) {
      h.build.shift(); // sem caminho até o bloco: deixa para lá
      return;
    }
    if (p.length > 1) {
      // Vai até a célula vizinha ao bloco (o último passo é o próprio bloco, que não se entra).
      h.path = p.slice(0, -1);
      h.prog = 0;
      return;
    }
    h.build.shift();
    placeBlock(h, s);
    h.buildT = BUILD_TIME;
  }
  // Coloca um bloco da construção: nivela a célula na altura da casa e põe o chão, a parede ou só a marcação da porta.
  function placeBlock(h: Human, s: BuildStep) {
    const c = cols[s.i];
    c.h = h.buildBase;
    if (s.kind === 'floor') c.ground = 'wood';
    refreshColumn(s.i);
    if (s.kind === 'wall') {
      const mesh = new THREE.Mesh(wallGeo, wallMat);
      mesh.position.set(cellX(s.i), h.buildBase, cellZ(s.i));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      wallCells.add(s.i);
    }
  }

  // Sem nada urgente: pesca (se ainda não pescou), senão pega o que falta, senão senta junto da fogueira ou do rio.
  function planIdle(h: Human) {
    if (h.rodded && !h.caught && h.cur === h.rodCell && fishAround(h.cur) >= 0) {
      h.cast = FISH_TIME; // volta a pescar na própria vara
      return;
    }
    // Com galhos para a vara e ainda sem ela, vai à beirada com peixe; senão, vai pegar o que falta.
    const rodPath = !h.rodded && h.bag.branch >= ROD_COST.branch ? findRodSpot(h) : null;
    const p = rodPath ?? findPath(h);
    if (p) {
      startTask(h, rodPath ? 'rod' : 'item', p);
      return;
    }
    // Sem item para pegar: planta e constrói a casa (uma por humano), andando até a porta.
    if (!h.housed) {
      const site = findHouseSite(h);
      if (site) {
        h.house = site;
        startTask(h, 'house', site.path);
        return;
      }
    }
    // Sem item para pegar, com machado e espaço para madeira: corta a árvore mais próxima.
    const chop = h.axe && h.wood < WOOD_MAX ? findChopSpot(h) : null;
    if (chop) {
      h.chopTree = chop.tree;
      claimedTrees.add(chop.tree);
      startTask(h, 'chop', chop.path);
      return;
    }
    const sit = findSitSpot(h);
    if (!sit) return; // nenhum lugar para sentar: fica parado
    if (sit.length === 0) {
      h.seated = true;
      faceSeat(h);
    } else {
      startTask(h, 'sit', sit);
    }
  }

  // Caminho até o item livre mais próximo que o humano ainda precisa. BFS em grade, sem água nem árvore.
  function findPath(h: Human): number[] | null {
    const prev = new Int32Array(n * n).fill(-1);
    const seen = new Uint8Array(n * n);
    const queue: number[] = [h.cur];
    seen[h.cur] = 1;
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      const it = cols[c].item;
      if (it && !gone.has(c) && !claimed.has(c) && needs(h, it.kind)) {
        const path: number[] = [];
        for (let p = c; p !== h.cur; p = prev[p]) path.push(p);
        return path.reverse();
      }
      const x = c % n;
      const y = Math.floor(c / n);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ax = x + dx;
        const ay = y + dy;
        if (ax < 0 || ay < 0 || ax >= n || ay >= n) continue;
        const a = idx(ax, ay);
        if (seen[a] || blocked(a)) continue;
        seen[a] = 1;
        prev[a] = c;
        queue.push(a);
      }
    }
    return null;
  }

  function collect(h: Human, cell: number) {
    const kind = cols[cell].item!.kind;
    gone.add(cell);
    h.bag[kind]++;
    const slot = itemSlots.get(cell);
    if (slot) {
      m.makeScale(0, 0, 0);
      slot.mesh.setMatrixAt(slot.k, m);
      slot.mesh.instanceMatrix.needsUpdate = true;
    }
    h.gather = GATHER_TIME; // para e abaixa para pegar (ver updateHumans)
    h.lift = 0;
    h.held[kind].visible = true; // o item aparece na mão direita
    opts.onCollect(kind);
  }

  function updateHumans(dt: number) {
    for (const h of humans) {
      if (!h.landed) {
        h.vy -= GRAVITY * dt;
        const y = h.group.position.y + h.vy * dt;
        if (y <= h.target) {
          h.group.position.y = h.target;
          h.vy = 0;
          h.landed = true;
        } else {
          h.group.position.y = y;
        }
        continue;
      }
      // Depois de pegar um item, fica parado (sem procurar nem andar) até o gesto e a subida acabarem.
      const busy = h.gather > 0 || h.lift > 0 || h.cast > 0 || h.chop > 0;
      if (h.build.length > 0 && !h.path) {
        // Construindo a casa: sem caminho, espera o intervalo e vai até o próximo bloco (ou coloca, se já está ao lado).
        if (h.buildT > 0) h.buildT -= dt;
        else buildNext(h);
      } else if (h.gather > 0) {
        h.gather -= dt;
        if (h.gather <= 0) {
          // Gesto acabou: o braço sobe com o item na mão (ver a pose abaixo). Ele continua parado a PICK_DIST do item.
          h.lift = LIFT_TIME;
        }
      } else if (h.lift > 0) {
        h.lift -= dt;
        if (h.lift <= 0) {
          // Subida acabou: chegou à célula do item (a posição já estava lá, sem salto).
          h.lift = 0;
          h.held.branch.visible = false;
          h.held.stone.visible = false;
          h.cur = h.goal;
          h.path = null;
          h.prog = 0;
        } else if (h.path) {
          // Durante a subida, dá o último passo até a célula do item, suave.
          h.prog = PICK_DIST + (1 - PICK_DIST) * (1 - h.lift / LIFT_TIME);
        }
      } else if (h.chop > 0) {
        // Cortando: o golpe termina e a árvore cai (ver finishChop).
        h.chop -= dt;
        if (h.chop <= 0) finishChop(h);
      } else if (h.cast > 0) {
        // Pescando: a tentativa termina; pode fisgar um peixe e começa outra se ainda houver peixe ao lado.
        h.cast -= dt;
        if (h.cast <= 0) castEnd(h);
      } else if (!h.path) {
        if (canBuildFire(h)) {
          buildFire(h);
          continue;
        }
        if (canMakeAxe(h)) {
          makeAxe(h);
          continue;
        }
        h.wait -= dt;
        if (h.wait <= 0) {
          h.wait = 0.5; // reavalia daqui a pouco
          planIdle(h);
        }
      }
      if (h.path && !busy) {
        h.prog += WALK_SPEED * dt;
        if (h.task === 'item' && h.path.length === 1 && h.prog >= PICK_DIST) {
          // Último trecho: para a PICK_DIST do item e pega dali (não entra na célula).
          h.prog = PICK_DIST;
          claimed.delete(h.goal);
          collect(h, h.goal); // define h.gather: fica parado
        } else {
          while (h.path.length && h.prog >= 1) {
            h.prog -= 1;
            h.cur = h.path.shift()!;
          }
          if (!h.path.length) {
            // Chegou à célula do destino: faz a vara na beirada, ou pega o item na própria célula (sem andar).
            claimed.delete(h.goal);
            if (h.task === 'rod') makeRod(h);
            else if (h.task === 'chop') startChop(h);
            else if (h.task === 'sit') {
              h.seated = true;
              faceSeat(h);
            } else if (h.task === 'house') buildHouse(h);
            else if (h.task === 'build') {
              // Chegou ao lado do bloco: a fila (buildNext) coloca no próximo quadro.
            } else collect(h, h.cur);
            h.path = null;
            h.prog = 0;
          }
        }
      }
      // Posição: entre a célula atual e a próxima do caminho, com a altura interpolada.
      // Parado para pegar, o caminho fica guardado e a posição continua no meio do trecho.
      const moving = !busy && !!(h.path && h.path.length);
      let x = cellX(h.cur);
      let z = cellZ(h.cur);
      let y = cols[h.cur].h;
      if (h.path && h.path.length) {
        const nx = cellX(h.path![0]);
        const nz = cellZ(h.path![0]);
        const ny = cols[h.path![0]].h;
        x += (nx - x) * h.prog;
        z += (nz - z) * h.prog;
        y += (ny - y) * h.prog;
      }
      h.group.position.set(x, y - SIT_DROP * h.seat, z);

      // Pose: passada (pernas e braços em oposição) ou gesto de pegar (tronco abaixa, braço direito estica).
      // Os dois se misturam por `bend`, suavizado, para a transição não dar salto.
      // Depois de pegar, `bend` desce junto com `lift`: o tronco endireita e o braço (com o item) sobe.
      const reach = h.gather > 0 ? 1 : h.lift / LIFT_TIME;
      h.bend += (reach - h.bend) * Math.min(1, dt * 16);
      h.castPose += ((h.cast > 0 ? 1 : 0) - h.castPose) * Math.min(1, dt * 8);
      h.seat += ((h.seated ? 1 : 0) - h.seat) * Math.min(1, dt * 6);
      // Pescando, a vara está na mão; fora, fica fixa na beirada.
      if (h.rodHand) h.rodHand.visible = h.cast > 0;
      if (h.rodShore) h.rodShore.visible = h.cast <= 0;
      // Cortando, o machado está na mão e a pose de corte entra suave.
      h.chopPose += ((h.chop > 0 ? 1 : 0) - h.chopPose) * Math.min(1, dt * 8);
      if (h.axeHand) h.axeHand.visible = h.chop > 0;
      const b = h.bend;
      h.phase += dt * WALK_SPEED * 4;
      h.swing += ((moving ? 1 : 0) - h.swing) * Math.min(1, dt * 10);
      const s = Math.sin(h.phase) * HUMAN_LIMB_SWING * h.swing * (1 - b);
      h.torso.rotation.x = GATHER_BEND * b + CHOP_BEND * h.chopPose;
      // Sentado, as pernas vão para a frente (SIT_LEG); andando, balançam como antes.
      h.legs[0].rotation.x = s * (1 - h.seat) - SIT_LEG * h.seat;
      h.legs[1].rotation.x = -s * (1 - h.seat) - SIT_LEG * h.seat;
      // Corte: o braço balança para a frente e para trás enquanto o golpe dura.
      h.arms[0].rotation.x = -s + GATHER_ARM * b + CAST_ARM * h.castPose + h.chopPose * (-1.1 + 0.9 * Math.sin(h.chop * 9)); // arms[0] é o direito (lado -x, o humano olha para +z)
      // O esquerdo compensa o tronco (fica pendurado) e ainda gira no sentido oposto ao direito.
      h.arms[1].rotation.x = s - GATHER_BEND * b - GATHER_ARM * b;
      if (h.path && h.path.length) {
        // Vira para a próxima célula do caminho (também ao pegar e subir).
        const dx = cellX(h.path![0]) - cellX(h.cur);
        const dz = cellZ(h.path![0]) - cellZ(h.cur);
        if (dx || dz) h.group.rotation.y = Math.atan2(dx, dz);
      }
    }
  }

  // Seleção de tile: raycast no topo do terreno ou no chão da água. Só age no modo de soltar.
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let placing = false;
  const cellAt = (clientX: number, clientY: number): number => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects([terrain, floor], false)[0];
    if (!hit) return -1;
    const cx = Math.min(n - 1, Math.max(0, Math.floor(hit.point.x + half)));
    const cz = Math.min(n - 1, Math.max(0, Math.floor(hit.point.z + half)));
    return idx(cx, cz);
  };

  // Destaque do tile sob o ponteiro: placa branca translúcida em cima da coluna.
  const hoverGeo = new THREE.PlaneGeometry(1, 1);
  hoverGeo.rotateX(-Math.PI / 2);
  const hoverMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false });
  const hover = new THREE.Mesh(hoverGeo, hoverMat);
  hover.visible = false;
  scene.add(hover);
  const setHovered = (cell: number) => {
    const show = placing && cell >= 0 && opts.canPick(cell);
    hover.visible = show;
    if (show) hover.position.set((cell % n) - half + 0.5, cols[cell].h + 0.02, Math.floor(cell / n) - half + 0.5);
  };

  let downX = 0;
  let downY = 0;
  const onDown = (e: PointerEvent) => {
    downX = e.clientX;
    downY = e.clientY;
  };
  const onMove = (e: PointerEvent) => {
    if (placing) setHovered(cellAt(e.clientX, e.clientY));
  };
  const onLeave = () => setHovered(-1);
  const onUp = (e: PointerEvent) => {
    if (!placing || Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return; // arraste não é clique
    const cell = cellAt(e.clientX, e.clientY);
    if (cell >= 0 && opts.canPick(cell)) opts.onPick(cell);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerup', onUp);
  const setPlacing = (on: boolean) => {
    placing = on;
    if (!on) setHovered(-1);
  };

  function renderReflection() {
    const surfaceY = 2 * WATER_H;
    mirror.left = camera.left;
    mirror.right = camera.right;
    mirror.top = camera.top;
    mirror.bottom = camera.bottom;
    mirror.near = camera.near;
    mirror.far = camera.far;
    mirror.updateProjectionMatrix();
    mirror.position.set(camera.position.x, surfaceY - camera.position.y, camera.position.z);
    mirror.up.set(0, 1, 0);
    mirror.lookAt(controls.target.x, surfaceY - controls.target.y, controls.target.z);
    mirror.updateMatrixWorld();
    texMatrix.multiplyMatrices(bias, mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);

    renderer.clippingPlanes = [clipAbove];
    renderer.setRenderTarget(reflectRT);
    renderer.render(scene, mirror);
    renderer.setRenderTarget(null);
    renderer.clippingPlanes = [];
  }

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

  let lastT = 0;
  function render() {
    const t = (performance.now() - start) / 1000;
    updateHumans(Math.min(0.05, t - lastT) * SIM_SPEED);
    lastT = t;
    updateFish(t);
    updateFires(t);
    waterMaterial.uniforms.time.value = t;
    renderReflection();
    renderer.render(scene, camera);
  }

  // Animação contínua: peixes nadam e a água ondula.
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    render();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  loop();

  const dispose = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('pointerup', onUp);
    hoverGeo.dispose();
    hoverMat.dispose();
    humanGeo.dispose();
    rodGeo.dispose();
    axeHandleGeo.dispose();
    axeHeadGeo.dispose();
    flameGeo.dispose();
    flameMat.dispose();
    skinMat.dispose();
    shirtMat.dispose();
    pantsMat.dispose();
    controls.dispose();
    boxGeo.dispose();
    woodGeo.dispose();
    leafGeo.dispose();
    terrain.dispose();
    woodMesh.dispose();
    leafMesh.dispose();
    floorGeo.dispose();
    floor.material.dispose();
    waterGeo.dispose();
    waterMat.dispose();
    planeGeo.dispose();
    waterMaterial.dispose();
    mask.dispose();
    reflectRT.dispose();
    fishBodyGeo.dispose();
    fishTailGeo.dispose();
    fishMat.dispose();
    fishBody.dispose();
    fishTail.dispose();
    branchGeo.dispose();
    stoneGeo.dispose();
    branchMesh.dispose();
    stoneMesh.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
  return { setPlacing, spawnHuman, dispose };
}
