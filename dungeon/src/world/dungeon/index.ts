/**
 * Gerador de dungeon modular. Fluxo:
 *   generateDungeon (planta) → buildDungeonBlocks (blocos) → decorateDungeon (camadas).
 * dungeonAt responde "este ponto está dentro da dungeon?" (névoa, ambiente...).
 */

export {
  cellCorners,
  cornerHeight,
  dungeonAt,
  generateDungeon,
  isPool,
  LEVEL,
  STAIR,
  STAIR_STEPS,
  type DungeonLayout,
  type DungeonOptions,
  type DungeonPlace,
  type DungeonRoom,
  type Door,
  type FloorCell,
  type Pool,
  type RoomTheme,
  type Stair,
} from './layout'
export { buildDungeonBlocks } from './build'
export { decorateDungeon } from './decorate'
export {
  crossTemplate,
  cryptTemplate,
  floodedTemplate,
  lTemplate,
  octagonTemplate,
  pillaredTemplate,
  randomTemplate,
  rectTemplate,
  roundTemplate,
  SIDES,
  transformTemplate,
  EAST,
  NORTH,
  SOUTH,
  WEST,
  type Port,
  type RoomShape,
  type RoomTemplate,
  type Side,
  type XZ,
} from './templates'
