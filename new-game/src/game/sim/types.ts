// Tipos da simulação: humano, tarefa (lista de passos), casa, e o que a simulação pede ao visual (View).
import type { Inventory } from '../config';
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
  tools: { axe: boolean; pickaxe: boolean; rod: boolean };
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
}

export interface BuildStep {
  i: number;
  kind: 'floor' | 'wall' | 'window' | 'door' | 'roof';
  row: number;
  room: number;
  cost: number;
}

export interface House {
  id: number;
  owner: number;
  ox: number;
  oy: number;
  plan: HousePlan;
  /** Altura do chão da casa (terreno nivelado). */
  base: number;
  steps: BuildStep[];
  next: number;
  finished: boolean;
  furnIdx: number;
  furnished: boolean;
  floor: Set<number>;
  doorCell: number;
  insideCell: number;
  outsideCell: number;
  bed: { cells: number[]; x: number; y: number; z: number; yaw: number } | null;
  torch: boolean;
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
  addDoor(H: House): void;
  addRoof(H: House, room: number): void;
  addFurniture(H: House, f: FurnitureSpot, cells: number[]): void;
  /** Uma casa nova (para o visual registrar telhado e porta). */
  addHouse(H: House): void;
}
