import { CAR, FLOOR_Y, WALL_H, WALL_T } from '../../game/constants';
import type { PlanDef } from '../plan/types';

// Corridor 12 x 2 m. The top wall between x 1.5 and 7.5 belongs to the apartment (with the corners, +/- half thickness);
// the opening here covers exactly that, so the two walls do not overlap. The elevator sits at the end (x = 12).
export const corridor: PlanDef = {
  id: 'corridor',
  place: { origin: [0, 0], rot: 0, y: FLOOR_Y.apt },
  size: [12, 2],
  floorColor: '#ffffff',
  floorTexture: 'concrete',
  wallColor: '#a7aca2',
  walls: [
    { a: [0, 0], b: [12, 0], openings: [{ from: 1.5 - WALL_T / 2, to: 7.5 + WALL_T / 2, bottom: 0, top: WALL_H }] },
    { a: [0, 2], b: [12, 2] },
    { a: [0, 0], b: [0, 2] },
    { a: [12, 0], b: [12, 2], openings: [{ from: CAR.doorZ0, to: CAR.doorZ1, bottom: 0, top: 2.1 }] },
  ],
  doors: [
    { id: 'unit-2', hinge: [8, 0], closed: [9, 0], open: [8, -1], locked: true },
    { id: 'unit-3', hinge: [11, 0], closed: [10, 0], open: [11, -1], locked: true },
    { id: 'unit-4', hinge: [4, 2], closed: [5, 2], open: [4, 3], locked: true },
    { id: 'unit-5', hinge: [9, 2], closed: [8, 2], open: [9, 3], locked: true },
  ],
  furniture: [],
  lights: [[2.5, 1], [6.5, 1], [10.5, 1]],
};
