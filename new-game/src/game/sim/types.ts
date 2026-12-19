// Tipos da simulação: humano, tarefa (lista de passos), casa, roça, cercado, animal, e o que a simulação pede ao visual (View).
import type { Inventory, Profession, Tools } from '../config';
import type { FurnitureSpot, HousePlan } from '../house';
import type { Anim, HandItem, HumanModel } from '../humanModel';

/** Um passo de tarefa: andar por um caminho ou fazer uma ação parado (com duração ou até uma condição). */
export interface Step {
  kind: 'walk' | 'act';
  status: string;
  path?: number[];
  anim?: Anim;
  dur?: number;
  hold?: HandItem | null;
  /** Ofício da ação: quem é do ofício faz mais rápido. */
  trade?: Profession;
  /** Célula para onde vira ao começar a ação. */
  face?: number;
  /** Posição fixa durante a ação (deitar na cama). */
  at?: { x: number; y: number; z: number; yaw: number; lift: number };
  /** Ao começar; `false` cancela a tarefa. */
  start?: (h: Human) => boolean | void;
  until?: (h: Human) => boolean;
  /** Ao terminar; pode empilhar outro passo (`h.job.steps.unshift`). `false` cancela. */
  done?: (h: Human) => boolean | void;
}

export interface Job {
  steps: Step[];
  /** Reservas (ex.: `tree:123`) liberadas quando a tarefa acaba. */
  keys: string[];
}

export interface Human {
  id: number;
  name: string;
  shirt: number;
  m: HumanModel;
  cur: number;
  /** Progresso (0 a 1) até a próxima célula do caminho. */
  prog: number;
  falling: boolean;
  vy: number;
  fallY: number;
  inv: Inventory;
  tools: Tools;
  /** Cargas de água no balde. */
  water: number;
  hunger: number;
  energy: number;
  health: number;
  alive: boolean;
  job: Job | null;
  actT: number;
  started: boolean;
  thinkT: number;
  /** Espera até tentar achar outro lugar para a casa. */
  siteT: number;
  status: string;
  house: House | null;
  fire: number;
  sleeping: boolean;
  inBed: boolean;
  prof: Profession | null;
  /** Hora em que nasceu (criança) ou -1 (adulto). */
  bornAt: number;
  parents: number[];
  /** Visitante: chega, visita a fogueira e vai embora (ou fica). */
  visitor: { leaveAt: number; gift: boolean; stays: boolean; leaving: boolean } | null;
  /** Saiu do mapa (visitante): some da lista. */
  gone: boolean;
}

export interface BuildStep {
  i: number;
  /** stair = escada do andar `level` para o de cima; slab = piso do andar `level`; bed = cama do andar `level`. */
  kind: 'floor' | 'wall' | 'window' | 'door' | 'roof' | 'open' | 'stair' | 'slab' | 'bed';
  /** Fileira absoluta da parede (andar × WALL_ROWS + fileira no andar). */
  row: number;
  room: number;
  cost: number;
  /** Andar do passo (0 = térreo). */
  level?: number;
  /** Cama de andar de cima: as duas células e para onde olha. */
  bed?: { cells: number[]; yaw: number };
}

export interface Bed {
  cells: number[];
  x: number;
  y: number;
  z: number;
  yaw: number;
  /** Andar da cama (0 = térreo; acima disso sobe pela escada). */
  level: number;
}

/** Prédio: andares de cima sobre a planta da casa, ligados por uma escada interna (mesma célula em todos os andares). */
export interface Storeys {
  /** Andares prontos ou em obra, contando o térreo (1 a MAX_LEVELS). */
  levels: number;
  /** Célula da escada (o poço) e a célula de onde se sobe. */
  stair: number;
  landing: number;
  /** Chão e paredes da planta (repetidos em cada andar). */
  floor: number[];
  walls: number[];
}

export interface House {
  id: number;
  owner: number;
  /** Moradores (o dono primeiro). Cada um dorme na cama de mesmo índice. */
  residents: number[];
  ox: number;
  oy: number;
  plan: HousePlan;
  /** Altura do chão da casa (terreno nivelado). */
  base: number;
  steps: BuildStep[];
  next: number;
  finished: boolean;
  /** Os passos que faltam são da ampliação (quarto novo). */
  expanding: boolean;
  expanded: boolean;
  /** Os passos que faltam são de um andar novo. */
  raising: boolean;
  storeys: Storeys | null;
  /** Célula do último bloco colocado (o próximo é o vizinho mais perto dele). */
  last: number;
  furnIdx: number;
  furnished: boolean;
  floor: Set<number>;
  doorCell: number;
  insideCell: number;
  outsideCell: number;
  beds: Bed[];
  torch: boolean;
  /** Projetos da vila já marcados a partir desta casa (roça, cercado, caminho). */
  farm: boolean;
  road: boolean;
  lastBirth: number;
}

/** Canteiro da roça. */
export interface Plot {
  state: 'empty' | 'growing' | 'ripe';
  /** Crescimento de 0 a 1. */
  t: number;
  /** Hora em que foi regado (-Infinity = nunca). */
  wetAt: number;
}

export interface Pen {
  id: number;
  /** Canto de cima/esquerda do 5×5. */
  x0: number;
  y0: number;
  interior: Set<number>;
  /** Anel de cerca, sem a porteira. */
  fence: number[];
  gate: number;
  built: Set<number>;
  gateBuilt: boolean;
  finished: boolean;
  eggs: number;
  animals: number;
}

export interface Animal {
  id: number;
  cell: number;
  /** Célula para onde está andando (-1 = parado). */
  next: number;
  prog: number;
  yaw: number;
  state: 'wild' | 'carried' | 'penned';
  pen: Pen | null;
  carrier: Human | null;
  moveT: number;
  layT: number;
}

/** O que a simulação muda no visual. Implementado em `scene3d.ts` com os módulos de `render/`. */
export interface View {
  refreshColumn(i: number): void;
  hideItem(c: number): void;
  setTreeVisible(t: number, on: boolean): void;
  addFire(cell: number): void;
  addTorch(cell: number): void;
  addBridge(cell: number): void;
  /** Bloco de parede ou janela (fileira `row`). */
  addWall(H: House, cell: number, row: number, window: boolean): void;
  /** Tira todas as fileiras de parede da célula (abertura para o quarto novo). */
  removeWall(cell: number): void;
  addDoor(H: House): void;
  addRoof(H: House, room: number): void;
  /** Móvel; `level` = andar (0 = térreo). */
  addFurniture(H: House, f: FurnitureSpot, cells: number[], level?: number): void;
  /** Escada da célula `cell` no andar `level` até o de cima; sobe para longe de `from` (o patamar). */
  addStair(H: House, cell: number, from: number, level: number): void;
  /** Piso do andar `level` (todas as células menos o poço da escada). */
  addSlab(H: House, level: number, cells: number[]): void;
  /** Põe os telhados em cima do último andar. */
  raiseRoofs(H: House, levels: number): void;
  /** Uma casa nova (para o visual registrar telhado e porta). */
  addHouse(H: House): void;
  /** Poste de cerca ou porteira do cercado. */
  addFence(pen: Pen, cell: number, gate: boolean): void;
}
