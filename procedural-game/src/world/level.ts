import { createRng } from '../engine/rng'
import { CELL, generateDungeon, MAP_CELLS, roomCenter, type Dungeon } from './dungeon'
import { floorThreat, isBossFloor, type Threat } from './difficulty'
import { bossSpawn, roomEnemies } from './enemies'
import { levelLights, type LightSpot } from './lights'
import { roomCover, type Rect } from './rooms'
import { buildShell } from './shell'
import { hasShop, pickShopRoom, placeShop, type ShopSpot } from './shop'
import type { Block, EnemySpawn, Stage } from './stage'
import { generateTerrain, PIT_DEPTH, terrainFootprints, type RoomTerrain } from './terrain'

/**
 * Nível pronto para o 3D: masmorra + relevo + cobertura + casca (paredes, chão, tetos), convertidos em `Block[]`.
 * Metros a partir do canto da grade; o chão vai de 0 a `size` em x e z (y = 0, menos nos fossos).
 */

/** Sal do RNG da cobertura: o layout da masmorra de um seed não muda por causa dela. */
const COVER_SALT = 0x5bd1e995
/** Sal do RNG dos inimigos: mudar a regra deles não mexe na cobertura nem no layout. */
const ENEMY_SALT = 0x27d4eb2f
/** Sal do RNG do relevo (alturas, plataformas, fossos). */
const TERRAIN_SALT = 0x165667b1

/** Onde o jogador nasce (m, no chão) e para onde olha (yaw do three: 0 = olhando para -z). */
export type PlayerSpawn = { x: number; z: number; yaw: number }

/** Portal de saída (m, no chão): pisar nele leva ao próximo andar. */
export type Portal = { x: number; z: number }

export type Level = Stage & {
  dungeon: Dungeon
  /** Lado do mapa (m). */
  size: number
  /** Altura e relevo por sala, na ordem de `dungeon.rooms`. */
  terrain: RoomTerrain[]
  /** Cobertura por sala, na ordem de `dungeon.rooms`. */
  cover: Rect[][]
  walls: Rect[]
  /** Tudo que é sólido (paredes, chão, tetos, plataformas, cobertura), para colisão e desenho. */
  blocks: Block[]
  /** Luzes das salas, dos corredores e da lava. */
  lights: LightSpot[]
  spawn: PlayerSpawn
  /** No centro da sala de saída (que não tem cobertura nem inimigo). */
  portal: Portal
  /** Inimigos das salas de combate (`room` = índice em `dungeon.rooms`). */
  enemies: EnemySpawn[]
  /** Dificuldade do andar: o combate lê dela a escala dos projéteis inimigos. */
  threat: Threat
  /** Último andar da run: o chefe guarda a sala de saída e o portal dela leva à vitória. */
  final: boolean
  /** Altar da loja (a partir do andar 2) ou null. */
  shop: ShopSpot | null
}

/**
 * Centro da sala de spawn (que não tem cobertura), virado para a primeira porta dela:
 * o jogador nasce olhando para uma saída, não para a parede.
 */
export function playerSpawn(dungeon: Dungeon): PlayerSpawn {
  const c = roomCenter(dungeon.rooms[dungeon.spawn])
  const x = c.x * CELL
  const z = c.z * CELL
  const door = dungeon.corridors.flatMap((k) => k.doors).find((d) => d.room === dungeon.spawn)
  if (!door) return { x, z, yaw: 0 }
  const dx = (door.x + 0.5) * CELL - x
  const dz = (door.z + 0.5) * CELL - z
  return { x, z, yaw: Math.atan2(-dx, -dz) }
}

/** Centro da sala de saída. */
export function exitPortal(dungeon: Dungeon): Portal {
  const c = roomCenter(dungeon.rooms[dungeon.exit])
  return { x: c.x * CELL, z: c.z * CELL }
}

/** Um RNG por sala, com seed sorteada do mestre: uma sala que pede mais inimigos num andar fundo
 * não desloca o sorteio das outras. Assim o andar N tem os inimigos do andar 1 e mais alguns. */
function levelEnemies(seed: number, floor: Parameters<typeof roomEnemies>[1]): EnemySpawn[] {
  const enemyRng = createRng((seed ^ ENEMY_SALT) >>> 0)
  const roomSeeds = floor.dungeon.rooms.map(() => enemyRng.int(0, 2 ** 32 - 1))
  return roomSeeds.flatMap((s, i) => roomEnemies(createRng(s), floor, i))
}

/**
 * Nível do andar `floor` (a partir de 1). O andar só mexe nos inimigos e na `threat`:
 * layout, relevo e cobertura dependem só da seed. No último andar, o chefe nasce na sala de saída.
 * A partir do andar 2, uma sala de combate vira loja (`world/shop`) depois de tudo gerado: as outras não mudam.
 */
export function generateLevel(seed: number, floor = 1): Level {
  const threat = floorThreat(floor)
  const final = isBossFloor(floor)
  const base = generateDungeon(seed)
  const baseTerrain = generateTerrain(createRng((seed ^ TERRAIN_SALT) >>> 0), base)
  const coverRng = createRng((seed ^ COVER_SALT) >>> 0)
  const baseCover = base.rooms.map((room, i) => roomCover(coverRng, room, terrainFootprints(baseTerrain[i])))
  const casters = levelEnemies(seed, { dungeon: base, cover: baseCover, terrain: baseTerrain, threat })
  const shopRoom = hasShop(floor) ? pickShopRoom(seed, base) : -1
  const parts = { dungeon: base, terrain: baseTerrain, cover: baseCover, enemies: casters }
  const { dungeon, terrain, cover, enemies: kept, shop } = placeShop(parts, shopRoom)
  // O chefe entra por último: os índices dos conjuradores são os mesmos de um andar sem chefe.
  const enemies = final ? [...kept, bossSpawn(dungeon)] : kept
  const { walls, blocks } = buildShell(dungeon, terrain, cover)
  return {
    dungeon,
    size: MAP_CELLS * CELL,
    terrain,
    cover,
    walls,
    blocks,
    lights: levelLights(seed, dungeon, terrain),
    spawn: playerSpawn(dungeon),
    portal: exitPortal(dungeon),
    enemies,
    threat,
    final,
    shop,
    floorY: -PIT_DEPTH,
  }
}
