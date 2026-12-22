// World measurements, in meters. 1 square on the floor plan = 1 m.
export const WALL_H = 2.7;
export const WALL_T = 0.18;
export const DOOR_H = 2.1;
/** Wooden frame of a door: jamb width, and the clearance from the opening where the open leaf swings. */
export const DOOR_FRAME = { width: 0.05, gap: 0.025 } as const;
/** Width of the steel jamb around the elevator openings. */
export const PORTAL_JAMB = 0.035;

// Height of each floor. The apartment and the hallway are on the 3rd floor.
export const FLOOR_Y = { lobby: 0, apt: 9 } as const;
export type Floor = keyof typeof FLOOR_Y;

// Elevator cabin (world). The door is on the west face, x = CAR.x0.
export const CAR = { x0: 12, x1: 14, z0: 0, z1: 2, doorZ0: 0.3, doorZ1: 1.7 } as const;

export const PLAYER = {
  radius: 0.24, // 20% thinner than 0.3: fits through doors without snagging
  halfHeight: 0.61, // capsule: 2 x 0.61 + 2 x 0.24 = 1.7 m
  eye: 1.6, // eyes above feet
  walk: 1.7,
  run: 3.4,
  stride: [0.92, 1.32], // meters per step, walking and running
  fly: 6,
  flyRun: 12,
  reach: 2.4, // reach of E
} as const;

export const ELEVATOR_TIMING = { doors: 1.1, slide: 0.9, travel: 2.6 } as const;

// Player body layer: not visible in the first-person camera, only in mirrors and shadows.
export const PLAYER_LAYER = 1;
