import type { BuildingModel, StreetModel } from '../models/registry';
import { ROAD_Y } from './layout';

// What stands in the street, in world coordinates. `turn` is in degrees around y: models face +z, so 90 faces east and -90 faces west.
export interface Prop {
  name: StreetModel;
  at: [number, number, number];
  turn?: number;
  scale?: number | [number, number, number];
  colors?: Record<string, string>;
}

const TERRACE = 8.8; // roof of the 2nd floor, outside the apartment's west window

const tree = (name: StreetModel, x: number, z: number, height: number): Prop => ({ name, at: [x, -0.02, z], turn: (x * 47 + z * 83) % 360, scale: height / 5 });
const bush = (x: number, z: number, k: number): Prop => ({ name: 'bush', at: [x, -0.05, z], turn: (x * 61 + z * 29) % 360, scale: k });
// Parked at the east curb, heading north. The other side is free: with both, the traffic would not fit (outside/trafficSim.ts).
const car = (name: StreetModel, z: number, paint: string): Prop => ({ name, at: [-4.2, ROAD_Y, z], turn: 180, colors: { carPaint: paint } });

export const PROPS: Prop[] = [
  // grass strip in front of the building
  tree('treeRound', -1, -15, 5.5), tree('treeTall', -0.6, -7.5, 5), tree('treeRound', -1.2, 7, 5), tree('treeWide', -0.8, 15, 6), tree('treeRound', -1, 24, 5),
  tree('treeWide', -0.9, -25, 6), tree('treeRound', -1, -36, 5.4), tree('treeRound', -1, 36, 5.6), tree('treeTall', -0.8, 47, 5.6),
  bush(-0.4, -10.6, 1), bush(-1.4, 11, 1.1), bush(-0.6, 19.5, 0.9), bush(-1.2, -19, 1.1),
  // other side of the street
  tree('treeTall', -12.6, -17, 5.6), tree('treeRound', -12.8, 9.4, 5), tree('treeTall', -12.6, 23.5, 5.8), tree('treeTall', -12.6, -34, 5.8), tree('treeRound', -12.8, 39, 5.4),
  // small park to the north, seen from the bedroom window
  tree('treeWide', 5.2, -18.5, 6.4), tree('treeRound', 10.5, -17.5, 5.8), tree('treeRound', 16.5, -10, 5.2), tree('treeWide', 21, -19, 6.8), tree('treeTall', 13.5, -22.5, 5.6),
  tree('treeTall', 17.4, -23.4, 6), tree('treeRound', 8.6, -9.6, 4.4),
  bush(7.4, -16.2, 1.1), bush(13, -10.8, 1), bush(18.2, -16.6, 1.2), bush(11.8, -20.4, 1), bush(24, -15.8, 1.1),
  { name: 'streetBench', at: [9.6, -0.06, -15], turn: 0 },
  { name: 'streetBench', at: [15.4, -0.06, -15], turn: 0 },
  { name: 'bin', at: [12.4, -0.06, -14.9] },
  // behind the building
  tree('treeRound', 19, 6, 6), tree('treeWide', 9, 14, 5.4), tree('treeRound', 19, 17, 5.6), bush(15.6, 9, 1.2),
  // parked cars
  car('hatch', -4.5, '#3d5a73'), car('sedan', 9.6, '#7b2f2b'), car('sedan', -18, '#b9bcbb'), car('van', 21, '#d9d6cc'), car('hatch', -29, '#2c2f33'),
  // sidewalk in front of the reception
  { name: 'planter', at: [5.52, 0, 0.55], turn: 90 },
  { name: 'planter', at: [5.52, 0, 4.45], turn: 90 },
  { name: 'streetBench', at: [2.65, 0, 6.2], turn: -90 },
  { name: 'bin', at: [2.55, 0, 7.4] },
  { name: 'hydrant', at: [2.4, 0, 12.4], turn: -90 },
  { name: 'mailbox', at: [2.5, 0, 8.3], turn: 90 },
  { name: 'bike', at: [5.4, 0, 7.6], turn: 90 },
  { name: 'trafficSign', at: [2.3, 0, -9.5], turn: 0 },
  // other sidewalk
  { name: 'busStop', at: [-12.6, 0, -10], turn: 90 },
  { name: 'streetBench', at: [-16.4, 0, 14.6], turn: 90 },
  { name: 'bin', at: [-11.6, 0, 5.4] },
  { name: 'trafficSign', at: [-11.4, 0, 11.6], turn: 180 },
  { name: 'planter', at: [-17.6, 0, -8.6], turn: 90 },
  { name: 'planter', at: [-17.6, 0, -16.4], turn: 90 },
  // terrace of the 2nd floor, outside the west window
  { name: 'railing', at: [0.06, TERRACE, -3.8], turn: 90, scale: [1.25, 1, 1] },
  { name: 'railing', at: [0.06, TERRACE, -1.3], turn: 90, scale: [1.25, 1, 1] },
  { name: 'railing', at: [0.74, TERRACE, -5.02], scale: [0.69, 1, 1] },
  { name: 'condenser', at: [0.9, TERRACE, -4.2], turn: -90 },
  { name: 'planter', at: [0.5, TERRACE, -1.8], turn: 90, scale: 0.85 },
];

// Parts of the surroundings, each drawn as a whole: from any window only one or two are in view.
export const SECTORS = ['streetNorth', 'streetSouth', 'park', 'back'] as const;
export function sectorOf(x: number, z: number): (typeof SECTORS)[number] {
  const street = x < 0 || (x < 6 && z > -12); // the road and both sidewalks
  if (street) return z < 0 ? 'streetNorth' : 'streetSouth';
  return z < -6 ? 'park' : 'back';
}

export interface Block {
  name: BuildingModel;
  x: number;
  z: number;
  turn: number;
  colors?: Record<string, string>;
}

// Buildings: 12 to 14 m wide, front to the street or to the park.
export const BLOCKS: Block[] = [
  // across the street, facing east
  { name: 'glassOffice', x: -25, z: -57, turn: 90 },
  { name: 'brickBlock', x: -25, z: -42, turn: 90, colors: { brick: '#8a7a68' } },
  { name: 'balconyBlock', x: -25.5, z: -27.5, turn: 90, colors: { stucco: '#c9b28d' } },
  { name: 'concreteBlock', x: -25, z: -12.7, turn: 90 },
  { name: 'brickBlock', x: -25, z: 2.5, turn: 90 },
  { name: 'balconyBlock', x: -25.5, z: 17, turn: 90 },
  { name: 'glassOffice', x: -25, z: 32, turn: 90 },
  { name: 'decoTower', x: -26, z: 47.5, turn: 90 },
  { name: 'brickBlock', x: -25, z: 62, turn: 90, colors: { brick: '#97705a' } },
  // north, across the park, facing south
  { name: 'balconyBlock', x: 13, z: -36.5, turn: 0, colors: { stucco: '#bfc3bd' } },
  { name: 'decoTower', x: 27.5, z: -37, turn: 0 },
  { name: 'brickBlock', x: 41, z: -36, turn: 0, colors: { brick: '#97705a' } },
  // east, facing west
  { name: 'concreteBlock', x: 33, z: -15, turn: -90 },
  { name: 'brickBlock', x: 33, z: 1, turn: -90, colors: { brick: '#8a7a68' } },
  { name: 'glassOffice', x: 33, z: 17, turn: -90 },
  // south, facing north
  { name: 'brickBlock', x: 13, z: 35, turn: 180 },
  { name: 'balconyBlock', x: 27, z: 35.5, turn: 180, colors: { stucco: '#c9b28d' } },
];

// Far away, only silhouettes with windows: x, z, width (x), depth (z), height, color.
export const SKYLINE: [number, number, number, number, number, string][] = [
  [-52, -64, 18, 20, 44, '#8d8478'], [-56, -36, 16, 18, 34, '#9a9a92'], [-50, -10, 14, 18, 40, '#7b7f86'], [-58, 14, 18, 16, 52, '#a39885'],
  [-52, 38, 16, 20, 38, '#857a70'], [-60, 64, 20, 18, 58, '#8f9497'], [-84, -20, 20, 24, 70, '#7f8789'], [-88, 30, 22, 22, 62, '#978c7e'],
  [-22, -96, 18, 16, 48, '#9b9384'], [4, -72, 18, 16, 36, '#7f8789'], [26, -68, 16, 16, 54, '#a0978a'], [48, -74, 20, 18, 42, '#858b92'],
  [14, -104, 22, 18, 72, '#8e8a80'], [72, -52, 18, 20, 50, '#978c7e'], [68, -8, 16, 20, 40, '#8d8478'], [70, 28, 18, 18, 56, '#858b92'],
  [-7, -132, 30, 16, 46, '#8a857b'], [-6, 130, 30, 16, 52, '#8d8478'], // both ends of the street
  [6, 72, 18, 16, 38, '#8e8a80'], [34, 74, 18, 16, 50, '#9a9a92'], [-20, 98, 20, 16, 46, '#7b7f86'],
];
