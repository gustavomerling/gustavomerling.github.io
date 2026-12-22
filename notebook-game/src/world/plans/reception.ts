import { FLOOR_Y, PORTAL_JAMB, WALL_T } from '../../game/constants';
import type { PlanDef, WallBand } from '../plan/types';

const H = WALL_T / 2;

// Stone wainscot with a wooden rail.
function wainscot(line: Pick<WallBand, 'a' | 'b' | 'side' | 'skip'>): WallBand[] {
  return [
    { ...line, y: [0, 0.95], out: 0.01, color: '#a39a8a', texture: 'plaster', roughness: 0.45 },
    { ...line, y: [0.95, 0.99], out: 0.024, color: '#7a5c44', texture: 'grain', roughness: 0.5 },
  ];
}

// Reception 6 x 6 m on the ground floor. Rotated 90°: the elevator (north on the plan) sits east, on the same vertical as the corridor.
// `turn` is in world directions: 3 looks west (from the elevator wall to the street), 0 south, 2 north, 1 east.
export const reception: PlanDef = {
  id: 'reception',
  place: { origin: [12, -0.5], rot: 90, y: FLOOR_Y.lobby },
  size: [6, 6],
  floorColor: '#ffffff',
  floorTexture: 'tile',
  wallColor: '#d8d0c0',
  walls: [
    { a: [0, 0], b: [6, 0], openings: [{ from: 0.8, to: 2.2, bottom: 0, top: 2.1, frame: PORTAL_JAMB / 2 }] },
    // glass front: a window on each side of the street door
    { a: [0, 6], b: [6, 6], openings: [{ from: 0.45, to: 1.7, bottom: 0.5, top: 2.1, glass: true }, { from: 4.3, to: 5.55, bottom: 0.5, top: 2.1, glass: true }] },
    { a: [0, 0], b: [0, 6] },
    { a: [6, 0], b: [6, 6] },
  ],
  bands: [
    // slatted panel behind the counter
    { a: [2.55, 0], b: [6 - H, 0], side: 1, y: [0.09, 2.61], out: 0.026, color: '#a57b57', texture: 'slats', roughness: 0.55 },
    ...wainscot({ a: [0, H], b: [0, 6 - H], side: 1 }),
    ...wainscot({ a: [6, H], b: [6, 6 - H], side: -1 }),
  ],
  doors: [
    { id: 'street-l', hinge: [2, 6], closed: [3, 6], open: [2, 7], locked: true, glass: true },
    { id: 'street-r', hinge: [4, 6], closed: [3, 6], open: [4, 7], locked: true, glass: true },
  ],
  furniture: [
    // reception desk
    { kind: 'counter', rect: [3.4, 0.75, 2, 0.8] },
    { kind: 'deskChair', rect: [4.15, 0.2, 0.45, 0.45], turn: 2 },
    { kind: 'buildingSign', rect: [3.5, H + 0.026, 1.8, 0.02], lift: 1.85, turn: 3 },
    { kind: 'pendant', rect: [3.65, 1, 0.3, 0.3], lift: 2.68 },
    { kind: 'pendant', rect: [4.25, 1, 0.3, 0.3], lift: 2.68 },
    { kind: 'pendant', rect: [4.85, 1, 0.3, 0.3], lift: 2.68 },
    { kind: 'plant', rect: [2.72, 0.42, 0.4, 0.4], seed: 2 },
    // mail wall
    { kind: 'lockers', rect: [0.15, 2.4, 0.5, 3], turn: 3 },
    { kind: 'noticeBoard', rect: [H, 0.75, 0.03, 1.1], lift: 1.2, turn: 0 },
    // center and delivery table
    { kind: 'rug', rect: [1.2, 2.1, 2.1, 2.8], seed: 2 },
    { kind: 'doormat', rect: [2.15, 5.2, 1.7, 0.6] },
    { kind: 'table', rect: [3.9, 2.2, 1.4, 0.6], turn: 1 },
    { kind: 'clock', rect: [5.88, 2.34, 0.03, 0.34], lift: 1.75, turn: 2 },
    // waiting area
    { kind: 'armchair', rect: [5.05, 3.1, 0.8, 0.8], turn: 2 },
    { kind: 'sideTable', rect: [5.3, 3.97, 0.42, 0.42] },
    { kind: 'armchair', rect: [5.05, 4.46, 0.8, 0.8], turn: 2 },
    { kind: 'picture', rect: [5.885, 3.9, 0.025, 0.5], lift: 1.3, turn: 2, seed: 6 },
    { kind: 'bench', rect: [4.3, 5.42, 1.25, 0.42] },
    { kind: 'plant', rect: [0.85, 5.28, 0.4, 0.4], seed: 0 },
  ],
  lights: [[2, 2], [4, 4]],
};
