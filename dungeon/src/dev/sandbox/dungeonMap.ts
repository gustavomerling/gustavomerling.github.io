/**
 * Mapa "dungeon" do sandbox: salas modulares (retangular, salão de pilares,
 * cruz, redonda, octogonal, em L, cripta com nichos, alagada) ligadas por
 * corredores com rampas entre níveis, paredes e tetos fechando tudo, escada
 * em caracol no salão de entrada, portas/grades/arcos nas soleiras, tochas,
 * lampiões e decoração por tema.
 *
 * O gerador mora em world/dungeon; aqui só fica a ponte com o sandbox.
 */

import type { BlockWorld } from '../../world/BlockWorld'
import { buildDungeonBlocks, generateDungeon, type DungeonLayout, type DungeonOptions } from '../../world/dungeon'

export {
  decorateDungeon,
  dungeonAt,
  generateDungeon,
  type DungeonLayout,
  type DungeonOptions,
  type DungeonPlace,
  type DungeonRoom,
  type Door,
  type FloorCell,
  type Pool,
  type RoomTheme,
  type Stair,
} from '../../world/dungeon'

/** Última dungeon montada (para névoa/ambiente consultarem com dungeonAt). */
let current: DungeonLayout | null = null

export function currentDungeon(): DungeonLayout | null {
  return current
}

/** Limpa o mundo e monta a dungeon (chão, paredes, tetos, escada). Móveis/luzes: decorateDungeon. */
export function buildDungeonMap(world: BlockWorld, o: DungeonOptions = {}): DungeonLayout {
  world.clear()
  const layout = generateDungeon(o)
  buildDungeonBlocks(world, layout)
  current = layout
  world.onChange?.()
  return layout
}
