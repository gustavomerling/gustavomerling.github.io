// Constantes do jogo (economia, tempos, cores) e os tipos que a interface (App) enxerga.
import type { FurnitureKind } from './house';
import type { GroundKind } from './world';

export const COLORS: Record<GroundKind, number> = {
  grass: 0x7cb34f,
  dirt: 0xa0784a,
  sand: 0xe4d08a,
  water: 0x3f8fd2,
  rock: 0x8b8f97,
  wood: 0xe0a85c,
  path: 0xb9a37e,
};
export const WALL_COLOR = 0xd9c7a0;
export const ROOF_COLOR = 0x9a4a32;
export const WINDOW_COLOR = 0x9fd0e8;
export const TRUNK = 0x7a4f2a;
export const LEAVES = 0x2f7d3a;
export const FISH = 0xf2862e;
export const STONE = 0x7d8189;

// ---------- Economia ----------
export type Res = 'branch' | 'stone' | 'wood' | 'fish' | 'cooked';
export type Inventory = Record<Res, number>;
export type Cost = Partial<Inventory>;
/** Quanto de cada coisa um humano carrega. */
export const BAG_MAX: Inventory = { branch: 10, stone: 20, wood: 60, fish: 5, cooked: 5 };
export const COST = {
  fire: { branch: 3, stone: 2 },
  rod: { branch: 2 },
  axe: { branch: 2, stone: 2 },
  pickaxe: { branch: 2, stone: 3, wood: 4 },
  torch: { branch: 1, wood: 1 },
  path: { stone: 1 },
  bridge: { wood: 2 },
} satisfies Record<string, Cost>;
export const FURNITURE_COST: Record<FurnitureKind, number> = { bed: 10, table: 6, chair: 3, chest: 5 };
export const FURNITURE_NAME: Record<FurnitureKind, string> = { bed: 'cama', table: 'mesa', chair: 'cadeira', chest: 'baú' };
export const ROOF_COST = 8;
export const DOOR_COST = 2;
/** Fileiras de parede (blocos de 1 de altura). O humano tem ~1,8. */
export const WALL_ROWS = 2;
export const WOOD_PER_TREE = 25;
export const BRANCH_PER_TREE = 2;
export const STONE_PER_MINE = 3;

// ---------- Tempos (segundos de simulação) ----------
export const CHOP_TIME = 2;
export const MINE_TIME = 3;
export const FISH_TIME = 2.5;
export const CATCH_CHANCE = 0.5;
export const COOK_TIME = 3;
export const EAT_TIME = 1.5;
export const BUILD_TIME = 0.6;
export const CRAFT_TIME = 1.2;
export const GATHER_TIME = 0.5;
/** Simulação x tempo real na velocidade 1. */
export const SIM_SPEED = 5;
/** Células por segundo de simulação. */
export const WALK_SPEED = 2.5;
/** Caminho de pedra: anda mais rápido. */
export const PATH_BONUS = 1.6;
/** Um dia inteiro (2 min reais na velocidade 1). */
export const DAY_LEN = 600;
/** Fração do dia em que começa a noite (0 = 6h, 0,625 = 21h). */
export const NIGHT_START = 0.625;
export const TREE_REGROW = 2 * DAY_LEN;
export const FISH_RESPAWN = DAY_LEN;
/** Fome cheia → vazia em 1,5 dia. */
export const HUNGER_RATE = 100 / (1.5 * DAY_LEN);
export const ENERGY_RATE = 100 / DAY_LEN;
export const STARVE_RATE = 100 / DAY_LEN;

export const NAMES = ['Ana', 'Bruno', 'Carla', 'Davi', 'Elisa', 'Felipe', 'Gabi', 'Heitor', 'Iara', 'João', 'Lia', 'Marcos', 'Nina', 'Otto', 'Paula', 'Rui', 'Sofia', 'Téo', 'Vera', 'Yuri'];

// ---------- Tipos públicos ----------
export type ToolKind = 'select' | 'human' | 'chop' | 'mine' | 'path' | 'torch' | 'erase';
export type Tone = 'info' | 'good' | 'bad';

export interface HumanInfo {
  id: number;
  name: string;
  shirt: string;
  status: string;
  alive: boolean;
  hunger: number;
  energy: number;
  health: number;
  inv: Inventory;
  tools: { axe: boolean; pickaxe: boolean; rod: boolean };
  house: string;
}

export interface Objective {
  id: string;
  label: string;
  done: boolean;
  progress: string;
}

export interface Snapshot {
  day: number;
  clock: string;
  night: boolean;
  speed: number;
  humans: HumanInfo[];
  alive: number;
  popCap: number;
  objectives: Objective[];
  won: boolean;
  lost: boolean;
  selected: number | null;
  following: boolean;
}

export interface WorldScene {
  setTool(tool: ToolKind): void;
  /** 0 = pausado, 1, 2 ou 4. */
  setSpeed(speed: number): void;
  /** Menu: simulação parada, câmera passeando, sem entrada do mouse. */
  setMenu(on: boolean): void;
  select(id: number | null): void;
  setFollow(on: boolean): void;
  snapshot(): Snapshot;
  dispose(): void;
}

export interface WorldOptions {
  /** Aviso para o jogador (aparece como notificação). */
  onEvent(text: string, tone: Tone): void;
  /** O jogador clicou num humano (ou no vazio). */
  onSelect(id: number | null): void;
  /** A ferramenta de uma vez (soltar humano) foi usada: volta para a seleção. */
  onToolDone(): void;
}
