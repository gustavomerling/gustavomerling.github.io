import { CELL, MAP_CELLS, type Dungeon } from './dungeon'
import { COVER_HEIGHT, type Rect } from './rooms'
import type { Block, BlockKind } from './stage'
import { CEILING_TOP, CORRIDOR_HEIGHT, PIT_DEPTH, type RoomTerrain } from './terrain'

/**
 * A casca sólida do nível em blocos: paredes, chão (com os fossos vazados), tetos, plataformas e cobertura.
 * Máscaras por célula da grade, mescladas em retângulos para ter poucos blocos.
 */

/** A grade tem uma célula de borda em volta do mapa (salas podem encostar na beira). */
const GRID = MAP_CELLS + 2

function index(x: number, z: number): number {
  return (z + 1) * GRID + (x + 1)
}

/** Marca as células do retângulo `r` (em células) com `value`. */
function markRect(mask: Uint8Array, r: Rect, value: number) {
  for (let z = r.z; z < r.z + r.d; z++) for (let x = r.x; x < r.x + r.w; x++) mask[index(x, z)] = value
}

/** 1 onde dá para andar: salas e corredores. */
export function walkableMask(dungeon: Dungeon): Uint8Array {
  const mask = new Uint8Array(GRID * GRID)
  for (const r of dungeon.rooms) markRect(mask, r, 1)
  for (const c of dungeon.corridors) for (const cell of c.cells) mask[index(cell.x, cell.z)] = 1
  return mask
}

function touchesWalkable(mask: Uint8Array, x: number, z: number): boolean {
  for (let dz = -1; dz <= 1; dz++) {
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx
      const nz = z + dz
      if (nx >= -1 && nz >= -1 && nx <= MAP_CELLS && nz <= MAP_CELLS && mask[index(nx, nz)]) return true
    }
  }
  return false
}

/** Parede = célula sólida vizinha (inclusive na diagonal) de uma célula onde se anda. */
function wallMask(walkable: Uint8Array): Uint8Array {
  const walls = new Uint8Array(GRID * GRID)
  for (let z = -1; z <= MAP_CELLS; z++) {
    for (let x = -1; x <= MAP_CELLS; x++) {
      if (!walkable[index(x, z)] && touchesWalkable(walkable, x, z)) walls[index(x, z)] = 1
    }
  }
  return walls
}

function runLength(mask: Uint8Array, x: number, z: number): number {
  let w = 0
  while (x + w <= MAP_CELLS && mask[index(x + w, z)]) w++
  return w
}

function rowIsSet(mask: Uint8Array, x: number, z: number, w: number): boolean {
  for (let i = 0; i < w; i++) if (!mask[index(x + i, z)]) return false
  return true
}

/** Junta as células marcadas em retângulos (corrida em x, depois estende em z), em metros. */
export function mergeCells(mask: Uint8Array): Rect[] {
  const left = mask.slice()
  const rects: Rect[] = []
  for (let z = -1; z <= MAP_CELLS; z++) {
    for (let x = -1; x <= MAP_CELLS; x++) {
      if (!left[index(x, z)]) continue
      const w = runLength(left, x, z)
      let d = 1
      while (z + d <= MAP_CELLS && rowIsSet(left, x, z + d, w)) d++
      for (let j = 0; j < d; j++) left.fill(0, index(x, z + j), index(x, z + j) + w)
      rects.push({ x: x * CELL, z: z * CELL, w: w * CELL, d: d * CELL })
    }
  }
  return rects
}

/** Caixa sobre o retângulo, de `bottom` a `top` (m). */
export function boxBlock(r: Rect, bottom: number, top: number, kind: BlockKind): Block {
  const h = top - bottom
  return { position: [r.x + r.w / 2, bottom + h / 2, r.z + r.d / 2], size: [r.w, h, r.d], kind }
}

/** Chão: tudo onde se anda menos as células dos fossos. */
function floorMask(walkable: Uint8Array, terrain: RoomTerrain[]): Uint8Array {
  const mask = walkable.slice()
  for (const t of terrain) {
    for (const p of t.pits) markRect(mask, { x: p.x / CELL, z: p.z / CELL, w: p.w / CELL, d: p.d / CELL }, 0)
  }
  return mask
}

function corridorMask(dungeon: Dungeon): Uint8Array {
  const mask = new Uint8Array(GRID * GRID)
  for (const c of dungeon.corridors) for (const cell of c.cells) mask[index(cell.x, cell.z)] = 1
  return mask
}

/** Teto de cada sala na altura dela e dos corredores mais baixo; os dois são maciços até `CEILING_TOP`. */
function ceilingBlocks(dungeon: Dungeon, terrain: RoomTerrain[]): Block[] {
  const rooms = dungeon.rooms.map((r, i) =>
    boxBlock({ x: r.x * CELL, z: r.z * CELL, w: r.w * CELL, d: r.d * CELL }, terrain[i].height, CEILING_TOP, 'ceiling'),
  )
  const halls = mergeCells(corridorMask(dungeon)).map((r) => boxBlock(r, CORRIDOR_HEIGHT, CEILING_TOP, 'ceiling'))
  return [...rooms, ...halls]
}

export type Shell = { walls: Rect[]; blocks: Block[] }

export function buildShell(dungeon: Dungeon, terrain: RoomTerrain[], cover: Rect[][]): Shell {
  const walkable = walkableMask(dungeon)
  const walls = mergeCells(wallMask(walkable))
  const blocks = [
    ...walls.map((r) => boxBlock(r, 0, CEILING_TOP, 'wall')),
    ...mergeCells(floorMask(walkable, terrain)).map((r) => boxBlock(r, -PIT_DEPTH, 0, 'floor')),
    ...ceilingBlocks(dungeon, terrain),
    ...terrain.flatMap((t) => t.platforms).map((p) => boxBlock(p, 0, p.top, 'platform')),
    ...terrain.flatMap((t) => t.platforms.flatMap((p) => p.stairs)).map((s) => boxBlock(s, 0, s.top, 'step')),
    ...cover.flat().map((r) => boxBlock(r, 0, COVER_HEIGHT, 'cover')),
  ]
  return { walls, blocks }
}
