import { FLOOR_Y, WALL_T } from '../../game/constants';

const H = WALL_T / 2;
import type { PlanDef } from '../plan/types';

// Studio apartment 6 x 5 m. The entrance (bottom, left) opens to the corridor.
export const apartment: PlanDef = {
  id: 'apartment',
  place: { origin: [1.5, -5], rot: 0, y: FLOOR_Y.apt },
  size: [6, 5],
  floorColor: '#ffffff',
  floorTexture: 'wood',
  floorPatches: [{ rect: [4 + H, H, 2 - WALL_T, 2 - WALL_T], texture: 'smallTile' }],
  wallColor: '#c4c8c6',
  walls: [
    { a: [0, 0], b: [6, 0], openings: [{ from: 2, to: 4, bottom: 0.9, top: 2.1, glass: true }] },
    { a: [0, 0], b: [0, 5], openings: [{ from: 2.4, to: 4, bottom: 0.9, top: 2.1, glass: true }] },
    { a: [6, 0], b: [6, 5] },
    { a: [0, 5], b: [6, 5] },
    // banheiro
    { a: [4, 0], b: [4, 2] },
    { a: [4, 2], b: [6, 2] },
  ],
  doors: [
    { id: 'apt-entrance', hinge: [0.5, 5], closed: [1.5, 5], open: [0.5, 4] },
    { id: 'apt-bathroom', hinge: [4.2, 2], closed: [5.1, 2], open: [4.2, 1.1] },
  ],
  // Coffee machine and notebooks are interactive: they live in world/routine (positions in game/places.ts).
  furniture: [
    { kind: 'bed', rect: [0.2, 0.2, 1.4, 1.9] },
    { kind: 'coffeeTable', rect: [2.3, 0.25, 1.2, 0.7] },
    { kind: 'chair', rect: [2.7, 1.05, 0.4, 0.4] },
    { kind: 'desk', rect: [5.3, 2.5, 0.7, 1.8] },
    { kind: 'deskChair', rect: [4.7, 3.1, 0.45, 0.45] },
    { kind: 'sink', rect: [4.15, H + 0.01, 0.4, 0.55] },
    { kind: 'toilet', rect: [4.65, 0.15, 0.5, 0.4] },
    { kind: 'shower', rect: [5.3, 0.1, 0.65, 0.9] },
  ],
  lights: [[2.2, 2.8], [5, 1]],
};
