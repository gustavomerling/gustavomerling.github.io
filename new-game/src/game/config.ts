// Constantes do jogo (economia, tempos, cores) e os tipos que a interface (App) enxerga.
import type { FurnitureKind } from './house';
import type { GroundKind } from './world';
import { tr } from '../i18n';

export const COLORS: Record<GroundKind, number> = {
  grass: 0x7cb34f,
  dirt: 0xa0784a,
  sand: 0xe4d08a,
  water: 0x3f8fd2,
  rock: 0x8b8f97,
  wood: 0xe0a85c,
  path: 0xb9a37e,
  soil: 0x6e4a2c,
};
export const WALL_COLOR = 0xd9c7a0;
export const ROOF_COLOR = 0x9a4a32;
export const WINDOW_COLOR = 0x9fd0e8;
export const TRUNK = 0x7a4f2a;
export const LEAVES = 0x2f7d3a;
export const FISH = 0xf2862e;
export const STONE = 0x7d8189;

// ---------- Economia ----------
export type Res = 'branch' | 'stone' | 'wood' | 'fish' | 'cooked' | 'veg' | 'egg';
export type Inventory = Record<Res, number>;
export type Cost = Partial<Inventory>;
export const emptyInventory = (): Inventory => ({ branch: 0, stone: 0, wood: 0, fish: 0, cooked: 0, veg: 0, egg: 0 });
/** Quanto de cada coisa um humano carrega. */
export const BAG_MAX: Inventory = { branch: 10, stone: 20, wood: 60, fish: 5, cooked: 5, veg: 10, egg: 6 };
/** Quanto cada comida enche a fome. */
export const FOOD_VALUE = { cooked: 55, fish: 22, veg: 30, egg: 28 } as const;
export type Food = keyof typeof FOOD_VALUE;
export type ToolName = 'rod' | 'axe' | 'pickaxe' | 'hoe' | 'shovel' | 'bucket';
export type Tools = Record<ToolName, boolean>;
export const noTools = (): Tools => ({ rod: false, axe: false, pickaxe: false, hoe: false, shovel: false, bucket: false });
export const TOOL_NAME: Record<ToolName, string> = {
  get rod() { return tr('uma vara de pesca', 'a fishing rod'); },
  get axe() { return tr('um machado', 'an axe'); },
  get pickaxe() { return tr('uma picareta', 'a pickaxe'); },
  get hoe() { return tr('uma enxada', 'a hoe'); },
  get shovel() { return tr('uma pá', 'a shovel'); },
  get bucket() { return tr('um balde', 'a bucket'); },
};
export const COST = {
  fire: { branch: 3, stone: 2 },
  rod: { branch: 2 },
  axe: { branch: 2, stone: 2 },
  pickaxe: { branch: 2, stone: 3, wood: 4 },
  hoe: { branch: 2, stone: 1, wood: 2 },
  shovel: { branch: 2, stone: 1, wood: 3 },
  bucket: { wood: 3 },
  torch: { branch: 1, wood: 1 },
  path: { stone: 1 },
  bridge: { wood: 2 },
  fence: { wood: 1 },
  gate: { wood: 2 },
  /** Subir um bloco de terreno (aterro de pedra). */
  raise: { stone: 2 },
} satisfies Record<string, Cost>;

export const FURNITURE_COST: Record<FurnitureKind, number> = { bed: 10, table: 6, chair: 3, chest: 5 };
export const FURNITURE_NAME: Record<FurnitureKind, string> = {
  get bed() { return tr('cama', 'bed'); },
  get table() { return tr('mesa', 'table'); },
  get chair() { return tr('cadeira', 'chair'); },
  get chest() { return tr('baú', 'chest'); },
};
export const ROOF_COST = 8;
export const DOOR_COST = 2;
/** Fileiras de parede (blocos de 1 de altura). O humano tem ~1,8. */
export const WALL_ROWS = 2;
/** Prédio: no máximo 4 andares (térreo + 3). */
export const MAX_LEVELS = 4;
export const STAIR_COST = 4;
/** Espessura do piso de um andar de cima. */
export const SLAB_T = 0.1;
/** Altura do chão do andar `level` de uma casa com chão em `base`. */
export const levelY = (base: number, level: number) => base + level * WALL_ROWS + (level ? SLAB_T : 0);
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
/** Segundos de simulação por segundo real em cada velocidade (0 = pausado, 1 a 4). */
export const SPEED_MULT = [0, 1, 5, 10, 20];
/** Células por segundo de simulação. */
export const WALK_SPEED = 2.5;
/** Caminho de pedra: anda mais rápido. */
export const PATH_BONUS = 1.6;
/** Um dia inteiro (10 min reais na velocidade 1, 2 min na 2). */
export const DAY_LEN = 600;
/** Fração do dia em que começa a noite (0 = 6h, 0,625 = 21h). */
export const NIGHT_START = 0.625;
export const TREE_REGROW = 2 * DAY_LEN;
export const FISH_RESPAWN = DAY_LEN;
/** Fome cheia → vazia em 1,5 dia. */
export const HUNGER_RATE = 100 / (1.5 * DAY_LEN);
export const ENERGY_RATE = 100 / DAY_LEN;
export const STARVE_RATE = 100 / DAY_LEN;

// ---------- Roça, cercado e animais ----------
/** Tempo para a planta ficar madura se estiver regada (seca cresce a 35%). */
export const FARM_GROW = DAY_LEN;
export const FARM_DRY_RATE = 0.35;
/** Quanto tempo a terra fica molhada depois de regar. */
export const WET_TIME = 0.5 * DAY_LEN;
export const VEG_PER_HARVEST = 3;
export const WATER_CHARGES = 4;
/** Cercado: 5×5 (anel de cerca com porteira e 3×3 por dentro). */
export const PEN_SIZE = 5;
export const PEN_CAP = 4;
export const EGG_TIME = 0.4 * DAY_LEN;
export const EGG_MAX = 12;
export const WILD_CHICKENS = 10;

// ---------- Família e visitantes ----------
/** Criança vira adulto depois disso. */
export const GROW_UP = 2 * DAY_LEN;
/** Intervalo mínimo entre filhos de uma casa. */
export const BIRTH_GAP = 2 * DAY_LEN;
/** Um visitante chega mais ou menos a cada tanto. */
export const VISIT_GAP = 1.2 * DAY_LEN;

export type Profession = 'lenhador' | 'agricultor' | 'pastor' | 'pedreiro' | 'pescador';
export const PROFESSIONS: Profession[] = ['agricultor', 'lenhador', 'pedreiro', 'pastor', 'pescador'];
export const PROFESSION_NAME: Record<Profession, string> = {
  get lenhador() { return tr('Lenhador', 'Woodcutter'); },
  get agricultor() { return tr('Agricultor', 'Farmer'); },
  get pastor() { return tr('Pastor', 'Herder'); },
  get pedreiro() { return tr('Pedreiro', 'Mason'); },
  get pescador() { return tr('Pescador', 'Fisher'); },
};
/** Quem é do ofício faz a ação mais rápido. */
export const TRADE_BONUS = 1.5;

export const NAMES = ['Ana', 'Bruno', 'Carla', 'Davi', 'Elisa', 'Felipe', 'Gabi', 'Heitor', 'Iara', 'João', 'Lia', 'Marcos', 'Nina', 'Otto', 'Paula', 'Rui', 'Sofia', 'Téo', 'Vera', 'Yuri'];

// ---------- Tipos públicos ----------
export type ToolKind = 'select' | 'human' | 'chop' | 'mine' | 'path' | 'torch' | 'farm' | 'pen' | 'level' | 'storey' | 'erase';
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
  tools: Tools;
  house: string;
  /** Ofício, "Criança" ou "Visitante". */
  role: string;
  child: boolean;
  visitor: boolean;
}

/** Números da vila para a barra de cima. */
export interface VillageInfo {
  chickens: number;
  plots: number;
  ripe: number;
  eggs: number;
}

export interface Objective {
  id: string;
  label: string;
  /** O que o jogador fez (texto da conquista). */
  feat: string;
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
  village: VillageInfo;
  objectives: Objective[];
  won: boolean;
  lost: boolean;
  selected: number | null;
  following: boolean;
  /** Casa completa ou casa de boneca (sem telhado e sem as paredes da frente). */
  houseView: HouseViewMode;
  /** Ângulo da câmera (0 a 3, de 90 em 90°). */
  camAngle: number;
}

export type HouseViewMode = 'full' | 'doll';

export interface WorldScene {
  setTool(tool: ToolKind): void;
  /** 0 = pausado, 1 a 4 (ver `SPEED_MULT`). */
  setSpeed(speed: number): void;
  /** Menu: simulação parada, câmera passeando, sem entrada do mouse. */
  setMenu(on: boolean): void;
  select(id: number | null): void;
  setFollow(on: boolean): void;
  /** Gira a câmera 90° (+1 = mundo no sentido horário). */
  rotateCamera(dir: number): void;
  setHouseView(mode: HouseViewMode): void;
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
