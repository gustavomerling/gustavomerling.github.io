import type { TextureKind } from '../materials/textures';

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
}

export type FurnitureKind =
  | 'bed' | 'coffeeTable' | 'coffeeMachine' | 'chair' | 'desk' | 'laptop' | 'deskChair'
  | 'sink' | 'toilet' | 'shower' | 'counter' | 'lockers' | 'table' | 'bench';

export interface FurnitureDef {
  kind: FurnitureKind;
  rect: [number, number, number, number]; // x, z, largura, profundidade (planta)
}

export interface PlanDef {
  id: string;
  place: Placement;
  size: Vec2;
  floorColor: string;
  // Floor texture (the color becomes just a tint on top).
  floorTexture?: TextureKind;
  /** Floor patches on top of the main one (e.g.: bathroom tiles). */
  floorPatches?: { rect: [number, number, number, number]; texture: TextureKind }[];
  wallColor: string;
  walls: WallDef[];
  doors: DoorDef[];
  furniture: FurnitureDef[];
  lights: Vec2[];
}

// Box already in the world: center and size.
export interface WorldBox {
  center: [number, number, number];
  size: [number, number, number];
}
