// Geração procedural do mapa: terreno, rio, árvores e pedras.
import { createRng, hashString } from './rng';
import { fbm } from './noise';

export const WORLD_SIZE = 100;

/** Altura do terreno (chão, areia, pedra) em blocos. */
export const LAND_H = 1;
/** Altura da água do rio em blocos. */
export const WATER_H = 0.9; // 10% abaixo da margem (LAND_H)

/** Elevação acima da qual o chão vira pedra. */
const ROCK_ELEV = 0.64;
/** Elevação abaixo da qual o terreno fica no nível base (sem relevo). */
const RELIEF_BASE = 0.45;
/** Blocos extras de altura por degrau de relevo. */
const RELIEF_MAX = 3;

/** Quantos blocos extras de relevo a elevação dá (0 até RELIEF_MAX, em degraus inteiros). */
function reliefSteps(e: number): number {
  const s = Math.floor((e - RELIEF_BASE) * 10);
  return Math.min(RELIEF_MAX, Math.max(0, s));
}

export type GroundKind = 'grass' | 'sand' | 'dirt' | 'rock' | 'water' | 'wood' | 'path';
export type Deco = 'none' | 'tree';
/** Galho de uma árvore: sai do tronco e termina numa folhagem. */
export interface Branch {
  /** Ponto de saída no tronco (0 = base, 1 = topo). */
  at: number;
  /** Direção horizontal (radianos). */
  yaw: number;
  /** Inclinação a partir da vertical (radianos). */
  tilt: number;
  /** Comprimento em blocos, antes da escala da árvore. */
  len: number;
  /** Raio da folhagem na ponta, antes da escala. */
  leaf: number;
}

/** Variação procedural de uma árvore (sorteada na semente). */
export interface Tree {
  /** Multiplicador de tamanho (tronco, galhos e copa). */
  scale: number;
  /** Multiplicador de brilho da copa. */
  tint: number;
  /** Raio da copa principal no topo, antes da escala. */
  crown: number;
  branches: Branch[];
}

/** Altura do tronco em blocos, antes da escala da árvore. */
export const TREE_TRUNK_H = 1.2;

/** Chance de uma célula de grama úmida ter árvore (18% antes, −25% −25%, −50%: 5,0625%). */
const TREE_CHANCE = 0.050625;

/** Chance de uma célula de água ter um peixe. */
const FISH_CHANCE = 0.12;

/** Itens soltos no chão: chance de galho e de pedrinha por célula livre. */
const BRANCH_CHANCE = 0.03;
const STONE_CHANCE = 0.02;

/** Item solto no chão (um humano pode coletar). */
export type ItemKind = 'branch' | 'stone';
export interface Item {
  kind: ItemKind;
  /** Rotação em torno do eixo vertical (radianos). */
  yaw: number;
}

export interface Column {
  /** Altura da coluna em blocos (1x1x1). */
  h: number;
  ground: GroundKind;
  deco: Deco;
  /** Só existe quando deco === 'tree'. */
  tree?: Tree;
  /** Peixe na superfície da água: direção (radianos). Só existe em água. */
  fish?: number;
  /** Galho ou pedrinha solta sobre o chão (só em célula sem árvore). */
  item?: Item;
}

export interface World {
  seed: string;
  size: number;
  columns: Column[]; // índice = y * size + x
}

export function idx(x: number, y: number): number {
  return y * WORLD_SIZE + x;
}

export function generateWorld(seedText: string): World {
  const size = WORLD_SIZE;
  const seed = hashString(seedText);
  const rng = createRng(seed ^ 0x9e3779b9);
  const n = size * size;

  const elev = new Float32Array(n);
  const moist = new Float32Array(n);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = idx(x, y);
      elev[i] = fbm(x / 26, y / 26, seed, 4);
      moist[i] = fbm(x / 20, y / 20, seed + 7, 3);
    }
  }

  // Rio: nasce numa borda e termina na borda oposta, então sempre cruza o mapa.
  const river = carveRiver(elev, rng, size);

  // Um trecho de lagoa onde o rio alarga (o caminho continua de borda a borda).
  addLagoon(river, rng, size);

  // Dá largura ao rio: vizinhos do caminho viram água com chance de 50%.
  const water = new Uint8Array(river);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!river[idx(x, y)]) continue;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const ax = x + dx;
          const ay = y + dy;
          if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
          if (rng() < 0.5) water[idx(ax, ay)] = 1;
        }
      }
    }
  }

  // Nenhuma água pode tocar outra só na diagonal: célula sem vizinho lateral de água sai.
  dropDiagonalOnly(water, size);

  const columns: Column[] = new Array(n);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = idx(x, y);
      if (water[i]) {
        columns[i] = { h: WATER_H, ground: 'water', deco: 'none' };
        continue;
      }
      let ground: GroundKind = 'grass';
      if (elev[i] > ROCK_ELEV) ground = 'rock';
      else if (moist[i] < 0.36) ground = 'dirt';
      columns[i] = { h: LAND_H + reliefSteps(elev[i]), ground, deco: 'none' };
    }
  }

  // Areia nas margens da água. Encostada na água sempre; mais larga onde o rio
  // curva ou alarga (muita água por perto) e o ruído dá uma borda irregular.
  // A areia não passa do nível da terra, para a margem não ficar alta sobre a água.
  const bank = new Uint8Array(n);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = idx(x, y);
      if (water[i]) continue;
      if (hasNeighborGround(columns, x, y, size, 'water')) bank[i] = 1;
      else if (countWater(water, x, y, size, 2) >= 9 && fbm(x / 5, y / 5, seed + 11, 2) > 0.5) bank[i] = 1;
    }
  }
  for (let i = 0; i < n; i++) {
    if (!bank[i]) continue;
    const c = columns[i];
    c.ground = 'sand';
    c.h = Math.min(c.h, LAND_H);
  }

  // Árvores: só no chão de grama, em regiões úmidas, sem encostar em outra árvore.
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = idx(x, y);
      const c = columns[i];
      if (c.ground !== 'grass' || c.deco !== 'none') continue;
      if (hasNeighborDeco(columns, x, y, size)) continue;
      if (moist[i] > 0.52 && rng() < TREE_CHANCE) {
        c.deco = 'tree';
        c.tree = makeTree(rng);
      }
    }
  }

  // Peixes: só na água, com semente própria para não mudar o resto do mapa.
  const fishRng = createRng(seed ^ 0x2f1c3b);
  for (let i = 0; i < n; i++) {
    if (water[i] && fishRng() < FISH_CHANCE) columns[i].fish = fishRng() * Math.PI * 2;
  }

  // Itens soltos: galhos e pedrinhas em grama, terra ou areia livres. Semente própria, então não mudam o resto.
  const itemRng = createRng(seed ^ 0x6a09e667);
  for (let i = 0; i < n; i++) {
    const c = columns[i];
    if (c.deco !== 'none' || (c.ground !== 'grass' && c.ground !== 'dirt' && c.ground !== 'sand')) continue;
    const r = itemRng();
    if (r < BRANCH_CHANCE) c.item = { kind: 'branch', yaw: itemRng() * Math.PI * 2 };
    else if (r < BRANCH_CHANCE + STONE_CHANCE) c.item = { kind: 'stone', yaw: itemRng() * Math.PI * 2 };
  }

  return { seed: seedText, size, columns };
}

/** Sorteia uma árvore com galhos (3 a 5), todos saindo do tronco. */
function makeTree(rng: () => number): Tree {
  // Altura total (~5.5 a 7.1 blocos) = 3 a 4 vezes o humano (~1.8 blocos, ver spawnHuman).
  const scale = 2.55 + rng() * 0.55;
  const tint = 0.85 + rng() * 0.3;
  const crown = 0.5 + rng() * 0.15;
  const n = 3 + Math.floor(rng() * 3);
  const branches: Branch[] = [];
  for (let k = 0; k < n; k++) {
    branches.push({
      at: 0.35 + rng() * 0.5,
      yaw: rng() * Math.PI * 2,
      tilt: 0.6 + rng() * 0.5,
      len: 0.5 + rng() * 0.4,
      leaf: 0.28 + rng() * 0.1,
    });
  }
  return { scale, tint, crown, branches };
}

/**
 * Caminha da borda de partida até a borda oposta, seguindo o vale (menor elevação)
 * e puxado em direção a um ponto da borda de chegada. Tenta várias vezes até chegar.
 */
function carveRiver(elev: Float32Array, rng: () => number, size: number): Uint8Array {
  const far = size - 1;
  const margin = 6;
  for (let attempt = 0; attempt < 40; attempt++) {
    const side = Math.floor(rng() * 4); // 0: topo→base, 1: base→topo, 2: esquerda→direita, 3: direita→esquerda
    const along = margin + Math.floor(rng() * (size - 2 * margin));
    const alongEnd = margin + Math.floor(rng() * (size - 2 * margin));
    let sx: number, sy: number, tx: number, ty: number;
    let reached: (x: number, y: number) => boolean;
    if (side === 0) {
      sx = along; sy = 0; tx = alongEnd; ty = far;
      reached = (_x, y) => y >= far;
    } else if (side === 1) {
      sx = along; sy = far; tx = alongEnd; ty = 0;
      reached = (_x, y) => y <= 0;
    } else if (side === 2) {
      sx = 0; sy = along; tx = far; ty = alongEnd;
      reached = (x) => x >= far;
    } else {
      sx = far; sy = along; tx = 0; ty = alongEnd;
      reached = (x) => x <= 0;
    }

    const river = new Uint8Array(size * size);
    let cx = sx;
    let cy = sy;
    let ok = false;
    for (let step = 0; step < size * 4; step++) {
      river[idx(cx, cy)] = 1;
      if (reached(cx, cy)) {
        ok = true;
        break;
      }
      let nx = -1;
      let ny = -1;
      let best = Infinity;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const ax = cx + dx;
          const ay = cy + dy;
          if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
          if (river[idx(ax, ay)]) continue;
          const dist = Math.hypot(ax - tx, ay - ty);
          const cost = elev[idx(ax, ay)] * 0.3 + dist * 0.02 + rng() * 0.005;
          if (cost < best) {
            best = cost;
            nx = ax;
            ny = ay;
          }
        }
      }
      if (nx < 0) break; // preso num beco: tenta de novo com outro ponto
      // Passo na diagonal: marca também a célula de canto, para o rio ficar ligado lateralmente.
      if (nx !== cx && ny !== cy) river[idx(nx, cy)] = 1;
      cx = nx;
      cy = ny;
    }
    if (ok) return river;
  }
  return new Uint8Array(size * size);
}

/** Remove água que não tem vizinho de água nas 4 direções (só encosta na diagonal). */
function dropDiagonalOnly(water: Uint8Array, size: number): void {
  const lonely: number[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = idx(x, y);
      if (!water[i]) continue;
      const lateral =
        (x > 0 && water[idx(x - 1, y)]) ||
        (x < size - 1 && water[idx(x + 1, y)]) ||
        (y > 0 && water[idx(x, y - 1)]) ||
        (y < size - 1 && water[idx(x, y + 1)]);
      if (!lateral) lonely.push(i);
    }
  }
  // Tirar uma célula sem vizinho lateral não muda o vizinho lateral de nenhuma outra.
  for (const i of lonely) water[i] = 0;
}

/** Conta células de água num quadrado de raio `r` em volta de (x, y). */
function countWater(water: Uint8Array, x: number, y: number, size: number, r: number): number {
  let total = 0;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
      if (water[idx(ax, ay)]) total++;
    }
  }
  return total;
}

/**
 * Acrescenta ao rio um trecho de lagoa: um disco irregular em torno de um ponto do
 * caminho, longe das bordas. Não remove nada do caminho, então o rio segue cruzando o mapa.
 */
function addLagoon(river: Uint8Array, rng: () => number, size: number): void {
  const inner = 14;
  const cells: number[] = [];
  for (let y = inner; y < size - inner; y++) {
    for (let x = inner; x < size - inner; x++) {
      if (river[idx(x, y)]) cells.push(idx(x, y));
    }
  }
  if (cells.length === 0) return;
  const center = cells[Math.floor(rng() * cells.length)];
  const cx = center % size;
  const cy = Math.floor(center / size);
  const radius = 2.5 + rng() * 1.5;
  const phase = rng() * Math.PI * 2;
  const reach = Math.ceil(radius * 1.5) + 1;
  for (let dy = -reach; dy <= reach; dy++) {
    for (let dx = -reach; dx <= reach; dx++) {
      const ax = cx + dx;
      const ay = cy + dy;
      if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
      const d = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);
      const lim = radius * (1 + 0.25 * Math.sin(3 * ang + phase));
      if (d <= lim) river[idx(ax, ay)] = 1;
    }
  }
}

function hasNeighborGround(columns: Column[], x: number, y: number, size: number, kind: GroundKind): boolean {
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
      if (columns[idx(ax, ay)].ground === kind) return true;
    }
  }
  return false;
}

function hasNeighborDeco(columns: Column[], x: number, y: number, size: number): boolean {
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue;
      const ax = x + dx;
      const ay = y + dy;
      if (ax < 0 || ay < 0 || ax >= size || ay >= size) continue;
      if (columns[idx(ax, ay)].deco !== 'none') return true;
    }
  }
  return false;
}

export function countBy(world: World) {
  const stats = { water: 0, trees: 0, rocks: 0, sand: 0 };
  for (const c of world.columns) {
    if (c.ground === 'water') stats.water++;
    if (c.ground === 'sand') stats.sand++;
    if (c.ground === 'rock') stats.rocks++;
    if (c.deco === 'tree') stats.trees++;
  }
  return stats;
}
