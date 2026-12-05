import type { Rng } from '../engine/rng'
import type { Edge } from './graph'
import type { Room } from './dungeon'

/**
 * Corredores em L porta a porta (M3, passo 2). Tudo em células da grade.
 * Uma porta é a célula de corredor logo fora da parede da sala; o corredor vai de porta a porta
 * com no máximo uma curva e nunca entra nem encosta em outra sala.
 */

/** Células da quina da sala que não recebem porta (a parede precisa de canto). */
const DOOR_INSET = 1

export type Side = 'xMin' | 'xMax' | 'zMin' | 'zMax'

export type Cell = { x: number; z: number }

/** Célula fora da sala, encostada no lado `side` dela. */
export type Door = Cell & { room: number; side: Side }

export type Corridor = {
  a: number
  b: number
  doors: [Door, Door]
  /** Da porta de `a` até a porta de `b`, uma célula por passo (vizinhas em x ou z). */
  cells: Cell[]
}

const SIDES: readonly Side[] = ['xMin', 'xMax', 'zMin', 'zMax']
const NEIGHBORS: readonly Cell[] = [
  { x: 1, z: 0 },
  { x: -1, z: 0 },
  { x: 0, z: 1 },
  { x: 0, z: -1 },
]
const OUTSIDE = -2
const FREE = -1

/** Dono de cada célula: índice da sala ou FREE. */
type Occupancy = { size: number; owner: Int16Array }

function buildOccupancy(rooms: Room[], size: number): Occupancy {
  const owner = new Int16Array(size * size).fill(FREE)
  rooms.forEach((r, i) => {
    for (let z = r.z; z < r.z + r.d; z++) owner.fill(i, z * size + r.x, z * size + r.x + r.w)
  })
  return { size, owner }
}

function ownerAt(occ: Occupancy, x: number, z: number): number {
  if (x < 0 || z < 0 || x >= occ.size || z >= occ.size) return OUTSIDE
  return occ.owner[z * occ.size + x]
}

function isXSide(side: Side): boolean {
  return side === 'xMin' || side === 'xMax'
}

/** Coordenada fixa da porta: a linha/coluna logo fora do lado. */
function outsideLine(room: Room, side: Side): number {
  if (side === 'xMin') return room.x - 1
  if (side === 'xMax') return room.x + room.w
  if (side === 'zMin') return room.z - 1
  return room.z + room.d
}

/** Todas as portas possíveis num lado da sala, sem as quinas. */
export function doorSlots(room: Room, index: number, side: Side): Door[] {
  const alongZ = isXSide(side)
  const start = alongZ ? room.z : room.x
  const length = alongZ ? room.d : room.w
  const fixed = outsideLine(room, side)
  const doors: Door[] = []
  for (let t = start + DOOR_INSET; t < start + length - DOOR_INSET; t++) {
    doors.push(alongZ ? { room: index, side, x: fixed, z: t } : { room: index, side, x: t, z: fixed })
  }
  return doors
}

/** Só vale abrir porta num lado se a outra sala passa além dele. */
function faces(room: Room, other: Room, side: Side): boolean {
  if (side === 'xMin') return other.x < room.x
  if (side === 'xMax') return other.x + other.w > room.x + room.w
  if (side === 'zMin') return other.z < room.z
  return other.z + other.d > room.z + room.d
}

function segment(from: Cell, to: Cell): Cell[] {
  const steps = Math.abs(to.x - from.x) + Math.abs(to.z - from.z)
  const sx = Math.sign(to.x - from.x)
  const sz = Math.sign(to.z - from.z)
  return Array.from({ length: steps + 1 }, (_, i) => ({ x: from.x + sx * i, z: from.z + sz * i }))
}

/** Sai da porta na direção da parede (x ou z), faz no máximo uma curva e chega na outra porta. */
export function lPath(from: Door, to: Door): Cell[] {
  const corner = isXSide(from.side) ? { x: to.x, z: from.z } : { x: from.x, z: to.z }
  return [...segment(from, corner), ...segment(corner, to).slice(1)]
}

function isDoorOf(cell: Cell, door: Door, room: number): boolean {
  return door.room === room && door.x === cell.x && door.z === cell.z
}

/** Nenhuma célula dentro de sala ou fora do mapa; só as duas portas encostam em sala (na sua). */
function isClear(occ: Occupancy, path: Cell[], from: Door, to: Door): boolean {
  for (const c of path) {
    if (ownerAt(occ, c.x, c.z) !== FREE) return false
    for (const n of NEIGHBORS) {
      const room = ownerAt(occ, c.x + n.x, c.z + n.z)
      if (room >= 0 && !isDoorOf(c, from, room) && !isDoorOf(c, to, room)) return false
    }
  }
  return true
}

function facingDoors(rooms: Room[], self: number, other: number): Door[] {
  const room = rooms[self]
  return SIDES.filter((s) => faces(room, rooms[other], s)).flatMap((s) => doorSlots(room, self, s))
}

function candidates(occ: Occupancy, rooms: Room[], [a, b]: Edge): Corridor[] {
  const found: Corridor[] = []
  const toDoors = facingDoors(rooms, b, a)
  for (const from of facingDoors(rooms, a, b)) {
    for (const to of toDoors) {
      const cells = lPath(from, to)
      if (isClear(occ, cells, from, to)) found.push({ a, b, doors: [from, to], cells })
    }
  }
  return found
}

/** Corredor em L mais curto entre as salas da ligação (sorteio entre empates), ou null se não há. */
function routeCorridor(rng: Rng, occ: Occupancy, rooms: Room[], edge: Edge): Corridor | null {
  const found = candidates(occ, rooms, edge)
  if (found.length === 0) return null
  const shortest = Math.min(...found.map((c) => c.cells.length))
  return rng.pick(found.filter((c) => c.cells.length === shortest))
}

/** Um corredor por ligação; null na posição da ligação que não coube em L. */
export function routeCorridors(rng: Rng, rooms: Room[], edges: Edge[], mapCells: number): (Corridor | null)[] {
  const occ = buildOccupancy(rooms, mapCells)
  return edges.map((edge) => routeCorridor(rng, occ, rooms, edge))
}
