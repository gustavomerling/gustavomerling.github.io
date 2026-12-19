import type { TextureKind } from '../materials/textures';
import type { WorldBox } from '../plan/types';
import { WALL_T } from '../../game/constants';

const H = WALL_T / 2; // meia parede: o volume encosta na face de fora das paredes

// Área externa, em coordenadas do mundo. A recepção abre para oeste (porta de vidro em x = 6):
// calçada, faixa de grama, rua e a calçada do outro lado. Os andares de cima avançam sobre pilotis (x 0–6).

const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): WorldBox => ({
  center: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2],
  size: [x1 - x0, y1 - y0, z1 - z0],
});

/** Chão: cada pedaço com sua textura. */
export const GROUND: { box: WorldBox; texture: TextureKind }[] = [
  { box: box(-200, 200, -0.24, -0.16, -200, 200), texture: 'grass' },
  { box: box(-3, 2, -0.2, -0.03, -60, 60), texture: 'grass' }, // faixa de grama entre a calçada e a rua
  { box: box(2, 6, -0.12, 0, -60, 60), texture: 'pavement' }, // calçada da frente
  { box: box(-0.5, 2, -0.12, 0, -5.5, 2.5), texture: 'pavement' }, // piso sob os pilotis
  { box: box(6, 14.5, -0.12, 0, -5.5, -0.56), texture: 'pavement' },
  { box: box(-11, -3, -0.2, -0.12, -60, 60), texture: 'asphalt' }, // rua
  { box: box(-14.5, -11, -0.12, 0, -60, 60), texture: 'pavement' }, // calçada de lá
];

/** Meio-fio: bordas um pouco mais altas entre calçada e rua. */
export const CURBS: WorldBox[] = [box(-3.15, -3, -0.12, 0.02, -60, 60), box(-11, -10.85, -0.12, 0.02, -60, 60)];

/** Faixa tracejada no meio da rua. */
export const LANE_DASHES: WorldBox[] = Array.from({ length: 24 }, (_, i) => box(-7.08, -6.92, -0.12, -0.115, -58 + i * 5, -56 + i * 5));

/** Volume do prédio que não é visitado: 1º e 2º andares sobre os pilotis e as unidades vizinhas do 3º. */
export const BUILDING_MASS: WorldBox[] = [
  box(-H, 14 + H, 2.8, 8.8, -5 - H, 2 + H),
  box(7.5 + H, 14 + H, 8.8, 12.1, -5 - H, -H), // topo = teto do 3º (9 + 2,7 + 0,4),
];

/** Telhado único sobre todo o topo do prédio (com beiral), cobrindo o vão do elevador e as emendas das lajes. */
const ROOF_MARGIN = 0.6;
export const ROOF: WorldBox = box(-H - ROOF_MARGIN, 14 + H + ROOF_MARGIN, 12.08, 12.5, -5 - H - ROOF_MARGIN, 2 + H + ROOF_MARGIN);

/** Pilares sob o prédio. */
export const COLUMNS: [number, number][] = [
  [0.25, -4.8], [0.25, -1.5], [0.25, 1.8], [3, -4.8], [3, -1.5], [3, 1.8], [5.75, -4.8], [5.75, -2.6], [9, -4.8], [13.8, -4.8],
];

/** Árvores: x, z, altura. */
export const TREES: [number, number, number][] = [
  [-1, -15, 5.5], [-0.5, -7, 4.5], [-1.2, 6.5, 5], [-0.8, 14, 6], [-1, 23, 4.8],
  [-16, -11, 6], [-16.5, 3, 5.2], [-15.8, 16, 6.5],
  [4, -13, 4.6], [10, -16, 5.8], [16, -9, 5], [18, 6, 6.2], [9, 12, 4.4],
];

/** Postes de luz: x, z e para onde o braço aponta (+1 = leste, −1 = oeste). */
export const LAMPS: [number, number, number][] = [
  [2.35, -6, -1], [2.35, 10, -1], [-11.4, 2, 1], [-11.4, 18, 1],
];

/** Prédios ao longe: x, z, largura (x), profundidade (z), altura, cor. */
export const CITY: [number, number, number, number, number, string][] = [
  [-24, -34, 12, 12, 24, '#8d8478'],
  [-24, -18, 12, 14, 15, '#9a9a92'],
  [-23, -2, 10, 12, 30, '#7b7f86'],
  [-25, 13, 14, 12, 12, '#a39885'],
  [-24, 28, 12, 14, 21, '#857a70'],
  [-24, 44, 12, 12, 33, '#8f9497'],
  [6, -34, 16, 12, 18, '#9b9384'],
  [26, -30, 12, 14, 27, '#7f8789'],
  [30, -8, 12, 14, 14, '#a0978a'],
  [30, 10, 12, 12, 36, '#858b92'],
  [24, 30, 14, 12, 20, '#978c7e'],
  [6, 32, 14, 12, 12, '#8e8a80'],
];
