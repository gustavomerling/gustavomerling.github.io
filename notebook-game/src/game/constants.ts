// Medidas do mundo, em metros. 1 quadrado da planta = 1 m.
export const WALL_H = 2.7;
export const WALL_T = 0.18;
export const DOOR_H = 2.1;

/** Altura do piso de cada andar. O apartamento e o corredor ficam no 3º andar. */
export const FLOOR_Y = { lobby: 0, apt: 9 } as const;
export type Floor = keyof typeof FLOOR_Y;

/** Cabine do elevador (mundo). A porta fica na face oeste, x = CAR.x0. */
export const CAR = { x0: 12, x1: 14, z0: 0, z1: 2, doorZ0: 0.3, doorZ1: 1.7 } as const;

export const PLAYER = {
  radius: 0.3,
  halfHeight: 0.55, // cápsula: 2 × 0,55 + 2 × 0,3 = 1,7 m
  eye: 1.6, // olhos acima dos pés
  walk: 1.7,
  run: 3.4,
  fly: 6,
  flyRun: 12,
  reach: 2.4, // alcance do E
} as const;

export const ELEVATOR_TIMING = { doors: 1.1, slide: 0.9, travel: 2.6 } as const;

/** Camada do corpo do jogador: não aparece na câmera em primeira pessoa, só em espelhos e sombras. */
export const PLAYER_LAYER = 1;
