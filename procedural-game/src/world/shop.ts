import { createRng } from '../engine/rng'
import { CELL, roomCenter, type Dungeon } from './dungeon'
import type { Rect } from './rooms'
import type { EnemySpawn } from './stage'
import type { RoomTerrain } from './terrain'

/**
 * Sala de loja: a partir de `SHOP_FROM_FLOOR`, uma sala de combate vira loja (sem inimigos, sem relevo,
 * sem cobertura), com um altar no centro onde se gasta o ouro. Prefere sala sem saída (um desvio do caminho).
 * A escolha depende só da seed: o andar só decide se a loja existe.
 */

/** Primeiro andar com loja: no andar 1 ainda não há ouro para gastar. */
export const SHOP_FROM_FLOOR = 2
/** Sal do RNG da loja: escolher a sala não mexe no resto do nível. */
const SHOP_SALT = 0x61c88647

/** Altar da loja (m, no chão), no centro da sala `room`. */
export type ShopSpot = { room: number; x: number; z: number }

export function hasShop(floor: number): boolean {
  return floor >= SHOP_FROM_FLOOR
}

function degreeOf(dungeon: Dungeon, room: number): number {
  return dungeon.edges.filter(([a, b]) => a === room || b === room).length
}

/** Índice da sala de loja: uma sala de combate, de preferência sem saída. -1 se não houver sala de combate. */
export function pickShopRoom(seed: number, dungeon: Dungeon): number {
  const combat = dungeon.rooms.flatMap((r, i) => (r.kind === 'combat' ? [i] : []))
  if (combat.length === 0) return -1
  const deadEnds = combat.filter((i) => degreeOf(dungeon, i) === 1)
  return createRng((seed ^ SHOP_SALT) >>> 0).pick(deadEnds.length > 0 ? deadEnds : combat)
}

type LevelParts = { dungeon: Dungeon; terrain: RoomTerrain[]; cover: Rect[][]; enemies: EnemySpawn[] }

/**
 * Transforma a sala `room` em loja depois de o nível ser gerado com ela como combate: assim o relevo,
 * a cobertura e os inimigos das outras salas são os mesmos de um andar sem loja. A sala mantém a altura.
 */
export function placeShop(parts: LevelParts, room: number): LevelParts & { shop: ShopSpot | null } {
  if (room < 0) return { ...parts, shop: null }
  const rooms = parts.dungeon.rooms.map((r, i) => (i === room ? { ...r, kind: 'shop' as const } : r))
  const c = roomCenter(rooms[room])
  return {
    dungeon: { ...parts.dungeon, rooms },
    terrain: parts.terrain.map((t, i) => (i === room ? { height: t.height, platforms: [], pits: [] } : t)),
    cover: parts.cover.map((list, i) => (i === room ? [] : list)),
    enemies: parts.enemies.filter((e) => e.room !== room),
    shop: { room, x: c.x * CELL, z: c.z * CELL },
  }
}
