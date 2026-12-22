import { FLOOR_Y, WALL_T } from '../../game/constants';
import type { PlanDef, WallBand } from '../plan/types';

const H = WALL_T / 2;
const DOOR = '#6a4c38';

// Bathroom tiles, up to the door height.
const tiles: Pick<WallBand, 'y' | 'out' | 'color' | 'texture' | 'roughness'> = {
  y: [0, 2.1], out: 0.008, color: '#dfe8e6', texture: 'wallTile', roughness: 0.28,
};

// Studio apartment 6 x 5 m. The entrance (bottom, left) opens to the corridor.
export const apartment: PlanDef = {
  id: 'apartment',
  place: { origin: [1.5, -5], rot: 0, y: FLOOR_Y.apt },
  size: [6, 5],
  floorColor: '#ffffff',
  floorTexture: 'wood',
  floorPatches: [{ rect: [4 + H, H, 2 - WALL_T, 2 - WALL_T], texture: 'smallTile' }],
  wallColor: '#d3d0c6',
  rooms: [{ area: 'bathroom', rect: [4, 0, 2, 2] }],
  walls: [
    { a: [0, 0], b: [6, 0], openings: [{ from: 2, to: 4, bottom: 0.9, top: 2.1, glass: true }] },
    { a: [0, 0], b: [0, 5], openings: [{ from: 2.4, to: 4, bottom: 0.9, top: 2.1, glass: true }] },
    { a: [6, 0], b: [6, 5] },
    { a: [0, 5], b: [6, 5] },
    // banheiro
    { a: [4, 0], b: [4, 2] },
    { a: [4, 2], b: [6, 2] },
  ],
  bands: [
    // accent paint behind the bed
    { a: [H, 0], b: [2, 0], side: 1, y: [0.09, 2.61], out: 0.004, color: '#7f8f8b', texture: 'plaster' },
    { ...tiles, a: [4 + H, 0], b: [6 - H, 0], side: 1 },
    { ...tiles, a: [4, H], b: [4, 2 - H], side: 1 },
    { ...tiles, a: [6, H], b: [6, 2 - H], side: -1 },
    { ...tiles, a: [4 + H, 2], b: [6 - H, 2], side: -1, skip: [[4.2, 5.1]] },
  ],
  doors: [
    { id: 'apt-entrance', hinge: [0.5, 5], closed: [1.5, 5], open: [0.5, 4], color: DOOR },
    { id: 'apt-bathroom', hinge: [4.2, 2], closed: [5.1, 2], open: [4.2, 1.1], color: '#d9d4c8' },
  ],
  // Coffee machine and notebooks are interactive: they live in world/routine (positions in game/places.ts).
  furniture: [
    // sleeping corner
    { kind: 'bed', rect: [0.2, 0.2, 1.4, 1.9] },
    { kind: 'nightstand', rect: [1.67, 0.22, 0.4, 0.4] },
    { kind: 'picture', rect: [0.42, H + 0.004, 0.4, 0.025], lift: 1.3, seed: 2 },
    { kind: 'picture', rect: [0.98, H + 0.004, 0.4, 0.025], lift: 1.3, seed: 1 },
    { kind: 'curtain', rect: [1.75, 0.1, 2.14, 0.1] },
    { kind: 'curtain', rect: [0.1, 2.24, 0.1, 1.9], turn: 1 },
    { kind: 'rug', rect: [1.95, 2.3, 2.3, 1.5], seed: 0 },
    // coffee
    { kind: 'coffeeTable', rect: [2.3, 0.25, 1.2, 0.7] },
    { kind: 'coffeeTray', rect: [3.02, 0.36, 0.34, 0.24], lift: 0.75 },
    { kind: 'chair', rect: [2.7, 1.05, 0.4, 0.4] },
    // work
    { kind: 'desk', rect: [5.3, 2.5, 0.7, 1.8] },
    { kind: 'deskChair', rect: [4.7, 3.1, 0.45, 0.45] },
    { kind: 'deskLamp', rect: [5.72, 3.22, 0.16, 0.16], lift: 0.74, turn: 3 },
    { kind: 'papers', rect: [5.36, 3.15, 0.24, 0.3], lift: 0.74 },
    { kind: 'penCup', rect: [5.62, 4.02, 0.1, 0.24], lift: 0.74, turn: 3 },
    { kind: 'wallShelf', rect: [5.72, 2.75, 0.19, 1.2], lift: 1.55, turn: 3 },
    { kind: 'airConditioner', rect: [5.71, 2.95, 0.2, 0.85], lift: 2.2, turn: 3 },
    { kind: 'fridge', rect: [5.42, 2.1, 0.47, 0.39], turn: 3 },
    // entrance and south wall
    { kind: 'shoeBench', rect: [0.1, 4.08, 0.3, 0.78], turn: 1 },
    { kind: 'coatHooks', rect: [H, 4.2, 0.1, 0.66], lift: 1.62, turn: 1 },
    { kind: 'switchPlate', rect: [1.68, 4.9, 0.085, 0.01], lift: 1.05, turn: 2 },
    { kind: 'wardrobe', rect: [1.95, 4.38, 1.2, 0.52], turn: 2 },
    { kind: 'bookcase', rect: [3.35, 4.6, 0.95, 0.3], turn: 2 },
    { kind: 'picture', rect: [3.6, 4.885, 0.45, 0.025], lift: 1.35, turn: 2, seed: 4 },
    { kind: 'plant', rect: [4.6, 4.25, 0.36, 0.36], seed: 0 },
    // bathroom
    { kind: 'sink', rect: [4.15, H + 0.01, 0.4, 0.55] },
    { kind: 'toilet', rect: [4.65, 0.15, 0.5, 0.4] },
    { kind: 'shower', rect: [5.3, 0.1, 0.65, 0.9] },
    { kind: 'rug', rect: [5.22, 1.12, 0.6, 0.42], lift: 0.004, seed: 1 },
    { kind: 'towel', rect: [5.82, 1.2, 0.08, 0.5], lift: 1.35, turn: 3 },
  ],
  lights: [[2.2, 2.8], [5, 1]],
};
