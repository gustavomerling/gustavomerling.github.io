import type { TextureKind } from '../materials/textures';

// Plantas baixas no mesmo sistema do documento de design: x para a direita, z para baixo, 1 unidade = 1 m.
export type Vec2 = [number, number];

/** rot 0: planta igual ao mundo. rot 90: o "norte" da planta (z negativo) aponta para o leste do mundo (x positivo). */
export interface Placement {
  origin: Vec2;
  rot: 0 | 90;
  y: number;
}

export interface Opening {
  from: number; // distância desde `a` ao longo da parede
  to: number;
  bottom?: number; // peitoril (0 = porta)
  top?: number; // verga
  glass?: boolean;
}

export interface WallDef {
  a: Vec2;
  b: Vec2;
  openings?: Opening[];
}

/** Porta como no desenho: dobradiça, ponta fechada e ponta aberta (o arco tracejado). */
export interface DoorDef {
  id: string;
  hinge: Vec2;
  closed: Vec2;
  open: Vec2;
  locked?: boolean;
  /** Porta de vidro (moldura de alumínio): dá para ver através. */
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
  /** Textura do piso (a cor vira só um tom por cima). */
  floorTexture?: TextureKind;
  /** Remendos de piso por cima do principal (ex.: azulejo do banheiro). */
  floorPatches?: { rect: [number, number, number, number]; texture: TextureKind }[];
  wallColor: string;
  walls: WallDef[];
  doors: DoorDef[];
  furniture: FurnitureDef[];
  lights: Vec2[];
}

/** Caixa já no mundo: centro e tamanho. */
export interface WorldBox {
  center: [number, number, number];
  size: [number, number, number];
}
