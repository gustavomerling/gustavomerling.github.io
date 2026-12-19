import { FLOOR_Y } from './constants';

// Pontos fixos da rotina, em coordenadas do mundo (ver docs/WORLD.md).
export type Vec3 = [number, number, number];
export type SeatId = 'work' | 'case';
export interface Placed {
  pos: Vec3;
  rotY: number;
  /** Normal da parede (x, z) quando o item foi grudado nela. */
  wall?: [number, number];
}

const APT_Y = FLOOR_Y.apt;

/** Apartamento: x 1,5–7,5, z −5–0, 3º andar. */
export function inApartment([x, y, z]: Vec3) {
  return x > 1.5 && x < 7.5 && z > -5 && z < 0 && y > APT_Y - 0.5 && y < APT_Y + 2.7;
}

/** Notebooks sobre a escrivaninha (tampo a 0,74 m). A tela olha para oeste (−x). */
export const LAPTOPS: Record<SeatId, Vec3> = {
  work: [7.1, APT_Y + 0.74, -2.15],
  case: [7.1, APT_Y + 0.74, -1.25],
};
export const LAPTOP_YAW = -Math.PI / 2;

/** Tela do notebook: 16:9, em metros e em pixels CSS do HTML. */
export const SCREEN = { w: 0.29, h: 0.163, px: 640 } as const;
/** Parte da vista do jogo que a tela ocupa quando se está sentado. */
export const SCREEN_FILL = 0.8;
/** Centro da tela aberta e a direção para onde ela olha (a tampa inclina 0,22 rad para trás). */
const SCREEN_CENTER = { back: 0.133, up: 0.1236 };
const LID_TILT = 0.22;

/** Sentado: olhos na frente da tela, na distância em que ela ocupa SCREEN_FILL da vista. */
export function seatPose(id: SeatId, fovDeg: number, aspect: number): { eye: Vec3; target: Vec3 } {
  const [x, y, z] = LAPTOPS[id];
  const target: Vec3 = [x + SCREEN_CENTER.back, y + SCREEN_CENTER.up, z];
  const span = 2 * Math.tan((fovDeg * Math.PI) / 360) * SCREEN_FILL;
  const dist = Math.max(SCREEN.h / span, SCREEN.w / (span * aspect));
  // a tela olha para oeste (−x) e um pouco para cima
  const nx = -Math.cos(LID_TILT);
  const ny = Math.sin(LID_TILT);
  return { eye: [target[0] + nx * dist, target[1] + ny * dist, target[2]], target };
}

/** Cafeteira sobre a mesa do café (o modelo já sobe até o tampo). */
export const COFFEE_MACHINE = { pos: [4.05, APT_Y, -4.55] as Vec3, size: [0.3, 0.3] as [number, number] };

/** Área da cama que responde ao E. */
export const BED_SPOT = { center: [2.4, APT_Y + 0.28, -3.85] as Vec3, size: [1.4, 0.56, 1.9] as Vec3 };

/** Mesa do iFood, na recepção. */
export const FOOD_SPOT: Placed = { pos: [9.5, FLOOR_Y.lobby + 0.751, 4.1], rotY: 0.3 };

/** A caixa do primeiro dia, no corredor em frente à porta. */
export const BOX_START: Placed = { pos: [2.5, APT_Y, 0.55], rotY: 0.15 };

/** Onde se acorda a cada dia. */
export const WAKE = { pos: [3.7, APT_Y, -2.4] as Vec3, yawDeg: 30 };
