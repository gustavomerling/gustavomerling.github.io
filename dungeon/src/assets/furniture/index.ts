import { woodenChair } from './chair'
import { anvil, cauldron } from './craft'
import { woodenDoorFixture } from './door'
import { bed, longTable, rug, stool, throne, woodenBench, woodenTable } from './house'
import { candelabra, fireplace } from './lighting'
import { barrel, bookshelf, chest, crate, wardrobe } from './storage'
import { altar, ironGate, stoneColumn, well } from './structures'
import { leadedWindow, shutteredWindow } from './windows'
import {
  campfire,
  crateStack,
  fenceGate,
  flowerPots,
  graveCross,
  gravestone,
  handcart,
  haystack,
  ladder,
  marketStall,
  roundWell,
  scarecrow,
  signpost,
  woodenFence,
} from './village'
import type { FurnitureDef } from './types'

export type {
  Breakable,
  FurnitureDef,
  FurnitureModel,
  FurnitureBlocking,
  FurnitureCategory,
  FurnitureFlame,
  FurnitureLight,
  MaterialSource,
} from './types'
export { FURNITURE_CATEGORY_LABELS } from './types'
export { makeWindow, type WindowOptions, type WindowFrame, type WindowInfill } from './windows'

/** Registro de móveis/objetos 3D de cenário. Todo móvel novo entra aqui. */
export const furniture: FurnitureDef[] = [
  // Casa
  woodenChair,
  stool,
  woodenBench,
  woodenTable,
  longTable,
  bed,
  throne,
  rug,
  // Armazenamento
  chest,
  barrel,
  crate,
  bookshelf,
  wardrobe,
  // Luz e fogo
  fireplace,
  candelabra,
  campfire,
  // Estruturas
  woodenDoorFixture,
  shutteredWindow,
  leadedWindow,
  ironGate,
  stoneColumn,
  well,
  altar,
  ladder,
  // Ofícios
  cauldron,
  anvil,
  // Vila
  woodenFence,
  fenceGate,
  roundWell,
  signpost,
  haystack,
  gravestone,
  graveCross,
  handcart,
  marketStall,
  crateStack,
  flowerPots,
  scarecrow,
]

export function findFurniture(id: string): FurnitureDef | undefined {
  return furniture.find((f) => f.id === id)
}

export const BLOCKING_LABELS: Record<FurnitureDef['blocks'], string> = {
  always: 'sempre bloqueia',
  'when-closed': 'bloqueia quando fechado',
  never: 'não bloqueia',
}
