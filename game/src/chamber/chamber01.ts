// Chamber 01 ("Rising Tide") geometry — single source of truth for visuals,
// Rapier colliders and SPH boundaries (see DESIGN.md §4, §5).
//
// All geometry is axis-aligned boxes described by their center position and
// full size in meters. Floor top surface sits at y = 0.

export type Vec3 = readonly [number, number, number]

export type ChamberBoxKind = 'floor' | 'wall' | 'pool' | 'tank' | 'ledge'

export interface ChamberBox {
  id: string
  kind: ChamberBoxKind
  /** Box center in world space. */
  position: Vec3
  /** Full box extents [x, y, z]. */
  size: Vec3
}

const FLOOR_THICKNESS = 0.8
const FLOOR_CENTER_Y = -FLOOR_THICKNESS / 2

const ROOM_HALF_WIDTH = 8
const ROOM_HALF_DEPTH = 7
const WALL_HEIGHT = 5
const WALL_THICKNESS = 0.4

// Pool basin carved into the floor: x [-6, 0], z [0, 4], depth 0.8.
const POOL_MIN_X = -6
const POOL_MAX_X = 0
const POOL_MIN_Z = 0
const POOL_MAX_Z = 4
const POOL_WIDTH = POOL_MAX_X - POOL_MIN_X
const POOL_DEPTH = POOL_MAX_Z - POOL_MIN_Z
const POOL_BASIN_THICKNESS = 0.3
const POOL_BOTTOM_Y = -FLOOR_THICKNESS

// Open-top tank sits on the floor next to the exit ledge (back-center-left).
const TANK_CENTER_X = 0
const TANK_CENTER_Z = -4.9
const TANK_WALL_THICKNESS = 0.12
const TANK_INNER_SIZE = 2.4
const TANK_OUTER_SIZE = TANK_INNER_SIZE + TANK_WALL_THICKNESS * 2
const TANK_SLAB_THICKNESS = 0.12
const TANK_HEIGHT = 2.2
const TANK_WALL_HEIGHT = TANK_HEIGHT - TANK_SLAB_THICKNESS
const TANK_WALL_CENTER_Y = TANK_SLAB_THICKNESS + TANK_WALL_HEIGHT / 2

// Solid exit ledge at the far end of the chamber, top at y = 2.2.
const LEDGE_CENTER_X = 4.2
const LEDGE_CENTER_Z = -5
const LEDGE_WIDTH = 5
const LEDGE_DEPTH = 3
const LEDGE_HEIGHT = 2.2

const boxes: readonly ChamberBox[] = [
  // Floor, split around the pool opening (all panels are 0.8 m thick).
  {
    id: 'floor-west',
    kind: 'floor',
    position: [-7, FLOOR_CENTER_Y, 0],
    size: [2, FLOOR_THICKNESS, ROOM_HALF_DEPTH * 2],
  },
  {
    id: 'floor-east',
    kind: 'floor',
    position: [4, FLOOR_CENTER_Y, 0],
    size: [8, FLOOR_THICKNESS, ROOM_HALF_DEPTH * 2],
  },
  {
    id: 'floor-south',
    kind: 'floor',
    position: [-3, FLOOR_CENTER_Y, 5.5],
    size: [POOL_WIDTH, FLOOR_THICKNESS, 3],
  },
  {
    id: 'floor-north',
    kind: 'floor',
    position: [-3, FLOOR_CENTER_Y, -3.5],
    size: [POOL_WIDTH, FLOOR_THICKNESS, 7],
  },

  // Pool basin: recessed floor slab; the floor opening forms the basin walls.
  {
    id: 'pool-basin-floor',
    kind: 'pool',
    position: [
      (POOL_MIN_X + POOL_MAX_X) / 2,
      POOL_BOTTOM_Y - POOL_BASIN_THICKNESS / 2,
      (POOL_MIN_Z + POOL_MAX_Z) / 2,
    ],
    size: [POOL_WIDTH, POOL_BASIN_THICKNESS, POOL_DEPTH],
  },

  // Room perimeter walls (interior x [-8, 8], z [-7, 7], height 5).
  {
    id: 'wall-north',
    kind: 'wall',
    position: [0, WALL_HEIGHT / 2, -ROOM_HALF_DEPTH - WALL_THICKNESS / 2],
    size: [ROOM_HALF_WIDTH * 2 + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS],
  },
  {
    id: 'wall-south',
    kind: 'wall',
    position: [0, WALL_HEIGHT / 2, ROOM_HALF_DEPTH + WALL_THICKNESS / 2],
    size: [ROOM_HALF_WIDTH * 2 + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS],
  },
  {
    id: 'wall-west',
    kind: 'wall',
    position: [-ROOM_HALF_WIDTH - WALL_THICKNESS / 2, WALL_HEIGHT / 2, 0],
    size: [WALL_THICKNESS, WALL_HEIGHT, ROOM_HALF_DEPTH * 2],
  },
  {
    id: 'wall-east',
    kind: 'wall',
    position: [ROOM_HALF_WIDTH + WALL_THICKNESS / 2, WALL_HEIGHT / 2, 0],
    size: [WALL_THICKNESS, WALL_HEIGHT, ROOM_HALF_DEPTH * 2],
  },

  // Open-top tank: bottom slab + four walls.
  {
    id: 'tank-floor',
    kind: 'tank',
    position: [TANK_CENTER_X, TANK_SLAB_THICKNESS / 2, TANK_CENTER_Z],
    size: [TANK_OUTER_SIZE, TANK_SLAB_THICKNESS, TANK_OUTER_SIZE],
  },
  {
    id: 'tank-wall-west',
    kind: 'tank',
    position: [
      TANK_CENTER_X - TANK_INNER_SIZE / 2 - TANK_WALL_THICKNESS / 2,
      TANK_WALL_CENTER_Y,
      TANK_CENTER_Z,
    ],
    size: [TANK_WALL_THICKNESS, TANK_WALL_HEIGHT, TANK_OUTER_SIZE],
  },
  {
    id: 'tank-wall-east',
    kind: 'tank',
    position: [
      TANK_CENTER_X + TANK_INNER_SIZE / 2 + TANK_WALL_THICKNESS / 2,
      TANK_WALL_CENTER_Y,
      TANK_CENTER_Z,
    ],
    size: [TANK_WALL_THICKNESS, TANK_WALL_HEIGHT, TANK_OUTER_SIZE],
  },
  {
    id: 'tank-wall-south',
    kind: 'tank',
    position: [
      TANK_CENTER_X,
      TANK_WALL_CENTER_Y,
      TANK_CENTER_Z + TANK_INNER_SIZE / 2 + TANK_WALL_THICKNESS / 2,
    ],
    size: [TANK_INNER_SIZE, TANK_WALL_HEIGHT, TANK_WALL_THICKNESS],
  },
  {
    id: 'tank-wall-north',
    kind: 'tank',
    position: [
      TANK_CENTER_X,
      TANK_WALL_CENTER_Y,
      TANK_CENTER_Z - TANK_INNER_SIZE / 2 - TANK_WALL_THICKNESS / 2,
    ],
    size: [TANK_INNER_SIZE, TANK_WALL_HEIGHT, TANK_WALL_THICKNESS],
  },

  // Solid raised exit ledge at the far end of the chamber.
  {
    id: 'exit-ledge',
    kind: 'ledge',
    position: [LEDGE_CENTER_X, LEDGE_HEIGHT / 2, LEDGE_CENTER_Z],
    size: [LEDGE_WIDTH, LEDGE_HEIGHT, LEDGE_DEPTH],
  },
]

export const CHAMBER_01 = {
  name: 'Test Chamber 01',
  boxes,
  /** Interior water volume of the pool basin (used later for SPH seeding/bounds). */
  poolBounds: {
    min: [POOL_MIN_X, POOL_BOTTOM_Y, POOL_MIN_Z] as Vec3,
    max: [POOL_MAX_X, 0, POOL_MAX_Z] as Vec3,
  },
  /** Interior cavity of the open-top tank (used later for glass, water and float). */
  tankBounds: {
    min: [
      TANK_CENTER_X - TANK_INNER_SIZE / 2,
      TANK_SLAB_THICKNESS,
      TANK_CENTER_Z - TANK_INNER_SIZE / 2,
    ] as Vec3,
    max: [TANK_CENTER_X + TANK_INNER_SIZE / 2, TANK_HEIGHT, TANK_CENTER_Z + TANK_INNER_SIZE / 2] as Vec3,
  },
  exitLedgeTopY: LEDGE_HEIGHT,
} as const
