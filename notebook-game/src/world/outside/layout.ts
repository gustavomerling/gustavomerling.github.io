import type { TextureKind } from '../materials/textures';
import type { WorldBox } from '../plan/types';
import { WALL_T } from '../../game/constants';

const H = WALL_T / 2; // half wall: the volume touches the outer face of the walls

// Outdoor area, in world coordinates. The reception opens west (glass door at x = 6):
// sidewalk, grass strip, street and the sidewalk on the other side. The upper floors advance over pilotis (x 0-6).

const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): WorldBox => ({
  center: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2],
  size: [x1 - x0, y1 - y0, z1 - z0],
});

// Ground: each piece with its texture. The street runs along z; the fronts across it start at x = -18.4.
const NS = 110; // how far the street goes, north and south
export const GROUND: { box: WorldBox; texture: TextureKind }[] = [
  { box: box(-200, 200, -0.24, -0.16, -200, 200), texture: 'grass' },
  { box: box(-3, 2, -0.2, -0.03, -NS, NS), texture: 'grass' }, // grass strip between the sidewalk and the street
  { box: box(2, 6, -0.12, 0, -NS, NS), texture: 'pavement' }, // front sidewalk
  { box: box(-0.5, 2, -0.12, 0, -5.5, 2.5), texture: 'pavement' }, // floor under the pilotis
  { box: box(6, 14.5, -0.12, 0, -5.5, -0.56), texture: 'pavement' },
  { box: box(-11, -3, -0.2, -0.12, -NS, NS), texture: 'asphalt' }, // street
  { box: box(-32, -11, -0.12, 0, -NS, NS), texture: 'pavement' }, // sidewalk and lots on the other side
  { box: box(6, 46, -0.12, 0, -46, -27), texture: 'pavement' }, // lots to the north, across the small park
  { box: box(6, 34, -0.2, -0.06, -14.4, -12.6), texture: 'pavement' }, // park path
  { box: box(25, 46, -0.12, 0, -26, 26.9), texture: 'pavement' }, // lots to the east
  { box: box(6, 40, -0.12, 0, 27, 46), texture: 'pavement' }, // lots to the south
];

// Curb: edges a bit higher between sidewalk and street.
export const CURBS: WorldBox[] = [box(-3.15, -3, -0.12, 0.02, -NS, NS), box(-11, -10.85, -0.12, 0.02, -NS, NS)];

// The two lanes of traffic: where cars drive (x) and to which side (z). Between them, the dashed line; to the east, the parked cars.
export const LANES = [
  { x: -6.65, dir: -1 },
  { x: -9.4, dir: 1 },
] as const;
export const ROAD_Y = -0.12; // street level, below the sidewalk

/** Dashed line between the lanes. */
export const LANE_DASHES: WorldBox[] = Array.from({ length: 44 }, (_, i) => box(-8.1, -7.94, -0.12, -0.115, -108 + i * 5, -106 + i * 5));

// Volume of the building not visited: 1st and 2nd floors over the pilotis and the neighboring units of the 3rd.
export const BUILDING_MASS: WorldBox[] = [
  box(-H, 14 + H, 2.8, 8.8, -5 - H, 2 + H),
  box(7.5 + H, 14 + H, 8.8, 12.1, -5 - H, -H), // topo = teto do 3º (9 + 2,7 + 0,4),
];

// Single roof over the whole top of the building (with eaves), covering the elevator shaft and the slab joints.
const ROOF_MARGIN = 0.6;
export const ROOF: WorldBox = box(-H - ROOF_MARGIN, 14 + H + ROOF_MARGIN, 12.08, 12.5, -5 - H - ROOF_MARGIN, 2 + H + ROOF_MARGIN);

// Pillars under the building.
export const COLUMNS: [number, number][] = [
  [0.25, -4.8], [0.25, -1.5], [0.25, 1.8], [3, -4.8], [3, -1.5], [3, 1.8], [5.75, -4.8], [5.75, -2.6], [9, -4.8], [13.8, -4.8],
];

// Light posts: x, z and where the arm points (+1 = east, -1 = west).
export const LAMPS: [number, number, number][] = [
  [2.35, -6, -1], [2.35, 10, -1], [-11.4, 2, 1], [-11.4, 18, 1],
];
