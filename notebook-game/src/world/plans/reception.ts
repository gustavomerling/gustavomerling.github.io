import { FLOOR_Y } from '../../game/constants';
import type { PlanDef } from '../plan/types';

// Reception 6 x 6 m on the ground floor. Rotated 90°: the elevator (north on the plan) sits east, on the same vertical as the corridor.
export const reception: PlanDef = {
  id: 'reception',
  place: { origin: [12, -0.5], rot: 90, y: FLOOR_Y.lobby },
  size: [6, 6],
  floorColor: '#ffffff',
  floorTexture: 'tile',
  wallColor: '#cbc3b4',
  walls: [
    { a: [0, 0], b: [6, 0], openings: [{ from: 0.8, to: 2.2, bottom: 0, top: 2.1 }] },
    { a: [0, 6], b: [6, 6] },
    { a: [0, 0], b: [0, 6] },
    { a: [6, 0], b: [6, 6] },
  ],
  doors: [
    { id: 'street-l', hinge: [2, 6], closed: [3, 6], open: [2, 7], locked: true, glass: true },
    { id: 'street-r', hinge: [4, 6], closed: [3, 6], open: [4, 7], locked: true, glass: true },
  ],
  furniture: [
    { kind: 'counter', rect: [3.4, 0.75, 2, 0.8] },
    { kind: 'lockers', rect: [0.15, 2.4, 0.5, 3] },
    { kind: 'table', rect: [3.9, 2.2, 1.4, 0.6] },
    { kind: 'bench', rect: [5.2, 3.6, 0.6, 1.8] },
  ],
  lights: [[2, 2], [4, 4]],
};
