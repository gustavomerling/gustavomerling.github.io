import { bush, floweringBush, tallGrass } from './bushes'
import { villager } from './characters'
import { candle } from './light'
import { flowerPot, pottedPlant } from './plants'
import { bowl, goblet, jug, plate } from './tableware'
import { coins } from './treasure'
import { clayPot } from './pottery'
import { book, bookStack, inkwell, openBook, openScroll, scroll } from './writing'
import type { ItemDef } from './types'

export type { ItemDef, ItemCategory, ItemModel, FlexPart } from './types'
export { ITEM_CATEGORY_LABELS } from './types'

/** Registro de objetos de superfície. Todo objeto novo entra aqui. */
export const items: ItemDef[] = [
  // Mesa e cozinha
  goblet,
  jug,
  bowl,
  plate,
  clayPot,
  // Escrita
  book,
  bookStack,
  openBook,
  scroll,
  openScroll,
  inkwell,
  // Tesouro
  coins,
  // Plantas
  pottedPlant,
  flowerPot,
  // Plantas de chão (vergam quando alguém passa)
  bush,
  floweringBush,
  tallGrass,
  // Luz
  candle,
  // Personagens (com esqueleto animado)
  villager,
]

export function findItem(id: string): ItemDef | undefined {
  return items.find((i) => i.id === id)
}
