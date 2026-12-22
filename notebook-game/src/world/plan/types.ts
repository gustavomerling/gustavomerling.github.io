import type { TextureKind } from '../materials/textures';
import type { Area } from '../visibility/areas';

// Floor plans in the same system as the design document: x to the right, z down, 1 unit = 1 m.
export type Vec2 = [number, number];

/** rot 0: plan matches the world. rot 90: the plan's "north" (negative z) points to the world's east (positive x). */
export interface Placement {
  origin: Vec2;
  rot: 0 | 90;
  y: number;
}

export interface Opening {
  from: number; // distance from `a` along the wall
  to: number;
  bottom?: number; // sill (0 = door)
  top?: number; // verga
  glass?: boolean;
  // How far the frame covers the wall beside the opening: the baseboard ends hidden inside it.
  frame?: number;
}

export interface WallDef {
  a: Vec2;
  b: Vec2;
  openings?: Opening[];
}

// Door as drawn: hinge, closed tip and open tip (the dashed arc).
export interface DoorDef {
  id: string;
  hinge: Vec2;
  closed: Vec2;
  open: Vec2;
  locked?: boolean;
  // Glass door (aluminum frame): you can see through.
  glass?: boolean;
  color?: string;
}

export type FurnitureKind =
  | 'bed' | 'coffeeTable' | 'coffeeMachine' | 'chair' | 'desk' | 'laptop' | 'deskChair'
  | 'sink' | 'toilet' | 'shower' | 'counter' | 'lockers' | 'table' | 'bench'
  // back at -z, front at +z: aim them with `turn`
  | 'nightstand' | 'wardrobe' | 'bookcase' | 'wallShelf' | 'shoeBench' | 'coatHooks'
  | 'rug' | 'doormat' | 'curtain' | 'towel' | 'plant' | 'fridge' | 'airConditioner'
  | 'deskLamp' | 'penCup' | 'papers' | 'coffeeTray'
  | 'picture' | 'clock' | 'noticeBoard' | 'doorPlate' | 'buildingSign' | 'switchPlate'
  | 'sconce' | 'extinguisher' | 'armchair' | 'sideTable' | 'pendant';

export interface FurnitureDef {
  kind: FurnitureKind;
  rect: [number, number, number, number]; // x, z, largura, profundidade (planta)
  // Quarter turns in the world: the front (+z) looks at 0 south, 1 east, 2 north, 3 west.
  turn?: 0 | 1 | 2 | 3;
  // Height of the base above the floor (things on tables and walls).
  lift?: number;
  // Variation: color, print or number.
  seed?: number;
}

/** Strip covering one side of a wall: tiles, wainscot, rail or another paint. `a`-`b` is the wall line. */
export interface WallBand {
  a: Vec2;
  b: Vec2;
  // Side of the wall it covers, on the perpendicular axis of the plan.
  side: 1 | -1;
  // Stretches without the strip (doors), in plan coordinates along the wall.
  skip?: Vec2[];
  y: Vec2;
  // How far it steps out of the wall. Doors frames step out 0.015.
  out: number;
  color: string;
  texture?: TextureKind;
  roughness?: number;
}

export interface PlanDef {
  id: Area;
  place: Placement;
  size: Vec2;
  floorColor: string;
  // Floor texture (the color becomes just a tint on top).
  floorTexture?: TextureKind;
  /** Floor patches on top of the main one (e.g.: bathroom tiles). */
  floorPatches?: { rect: [number, number, number, number]; texture: TextureKind }[];
  wallColor: string;
  /** Closed rooms inside the plan (x, z, width, depth), drawn only when they can be seen. */
  rooms?: { area: Area; rect: [number, number, number, number] }[];
  walls: WallDef[];
  doors: DoorDef[];
  bands?: WallBand[];
  furniture: FurnitureDef[];
  lights: Vec2[];
}

// Box already in the world: center and size.
export interface WorldBox {
  center: [number, number, number];
  size: [number, number, number];
}
