import { CAR, FLOOR_Y, PORTAL_JAMB, WALL_H, WALL_T } from '../../game/constants';
import type { PlanDef, Vec2, WallBand } from '../plan/types';

const H = WALL_T / 2;
const DOOR = '#6a4c38';
const PAINT = '#b9bcae';
const NORTH_DOORS: Vec2[] = [[2, 3], [8, 9], [10, 11]];
const SOUTH_DOORS: Vec2[] = [[4, 5], [8, 9]];

// Painted wainscot with a wooden rail on top.
function wainscot(line: Pick<WallBand, 'a' | 'b' | 'side' | 'skip'>): WallBand[] {
  return [
    { ...line, y: [0, 1], out: 0.01, color: '#5d6c62', texture: 'plaster', roughness: 0.6 },
    { ...line, y: [1, 1.045], out: 0.024, color: '#7a5c44', texture: 'grain', roughness: 0.5 },
  ];
}

// Corridor 12 x 2 m. The top wall between x 1.5 and 7.5 belongs to the apartment (with the corners, +/- half thickness);
// the opening here covers exactly that, so the two walls do not overlap. The elevator sits at the end (x = 12).
export const corridor: PlanDef = {
  id: 'corridor',
  place: { origin: [0, 0], rot: 0, y: FLOOR_Y.apt },
  size: [12, 2],
  floorColor: '#ffffff',
  floorTexture: 'concrete',
  wallColor: PAINT,
  walls: [
    { a: [0, 0], b: [12, 0], openings: [{ from: 1.5 - H, to: 7.5 + H, bottom: 0, top: WALL_H }] },
    { a: [0, 2], b: [12, 2] },
    { a: [0, 0], b: [0, 2], openings: [{ from: 0.5, to: 1.5, bottom: 1.1, top: 2.2, glass: true }] },
    { a: [12, 0], b: [12, 2], openings: [{ from: CAR.doorZ0, to: CAR.doorZ1, bottom: 0, top: 2.1, frame: PORTAL_JAMB / 2 }] },
  ],
  bands: [
    ...wainscot({ a: [H, 0], b: [12 - H, 0], side: 1, skip: NORTH_DOORS }),
    ...wainscot({ a: [H, 2], b: [12 - H, 2], side: -1, skip: SOUTH_DOORS }),
    ...wainscot({ a: [0, H], b: [0, 2 - H], side: 1 }),
    // the apartment's wall gets the corridor paint on this side
    { a: [1.5 - H, 0], b: [7.5 + H, 0], side: 1, skip: [[2, 3]], y: [1.045, 2.61], out: 0.004, color: PAINT, texture: 'plaster' },
    { a: [2, 0], b: [3, 0], side: 1, y: [2.1, 2.61], out: 0.004, color: PAINT, texture: 'plaster' },
  ],
  doors: [
    { id: 'unit-2', hinge: [8, 0], closed: [9, 0], open: [8, -1], locked: true, color: DOOR },
    { id: 'unit-3', hinge: [11, 0], closed: [10, 0], open: [11, -1], locked: true, color: DOOR },
    { id: 'unit-4', hinge: [4, 2], closed: [5, 2], open: [4, 3], locked: true, color: DOOR },
    { id: 'unit-5', hinge: [9, 2], closed: [8, 2], open: [9, 3], locked: true, color: DOOR },
  ],
  furniture: [
    { kind: 'rug', rect: [1.1, 0.6, 10.4, 0.8], seed: 3 },
    { kind: 'doormat', rect: [2.1, 0.13, 0.8, 0.42] },
    { kind: 'doormat', rect: [8.1, 0.13, 0.8, 0.42] },
    { kind: 'doormat', rect: [4.1, 1.45, 0.8, 0.42] },
    { kind: 'doorPlate', rect: [3.12, H + 0.004, 0.13, 0.01], lift: 1.5, seed: 301 },
    { kind: 'doorPlate', rect: [9.12, H, 0.13, 0.01], lift: 1.5, seed: 302 },
    { kind: 'doorPlate', rect: [9.75, H, 0.13, 0.01], lift: 1.5, seed: 303 },
    { kind: 'doorPlate', rect: [5.12, 1.9, 0.13, 0.01], lift: 1.5, turn: 2, seed: 304 },
    { kind: 'doorPlate', rect: [7.75, 1.9, 0.13, 0.01], lift: 1.5, turn: 2, seed: 305 },
    { kind: 'sconce', rect: [1.25, H + 0.004, 0.1, 0.12], lift: 1.75 },
    { kind: 'sconce', rect: [5.4, H + 0.004, 0.1, 0.12], lift: 1.75 },
    { kind: 'sconce', rect: [9.45, H, 0.1, 0.12], lift: 1.75 },
    { kind: 'sconce', rect: [3.3, 1.79, 0.1, 0.12], lift: 1.75, turn: 2 },
    { kind: 'sconce', rect: [10.3, 1.79, 0.1, 0.12], lift: 1.75, turn: 2 },
    { kind: 'picture', rect: [6.55, H + 0.004, 0.42, 0.025], lift: 1.3, seed: 3 },
    { kind: 'extinguisher', rect: [6.3, 1.76, 0.2, 0.14], lift: 0.55, turn: 2 },
    { kind: 'plant', rect: [0.32, 1.28, 0.4, 0.4], seed: 1 },
  ],
  lights: [[2.5, 1], [6.5, 1], [10.5, 1]],
};
