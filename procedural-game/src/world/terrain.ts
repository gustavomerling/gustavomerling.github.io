import type { Rng } from '../engine/rng'
import { CELL, type Dungeon, type Room } from './dungeon'
import { proposeBlock, proposeLedge, proposePit, type Platform, type Ramp, type RoomPlan, type Surface } from './features'
import type { Rect } from './rooms'

/**
 * Altura e relevo de cada sala: teto, plataformas com escada e fossos de lava.
 * Spawn e saída têm só a altura (o centro delas precisa ficar livre). Metros da grade.
 */

/** Pé-direito dos corredores (m). */
export const CORRIDOR_HEIGHT = 4
/** Topo das paredes e dos tetos (m): acima da sala mais alta. */
export const CEILING_TOP = 13
/** Profundidade dos fossos (m): o chão é um bloco dessa espessura. */
export const PIT_DEPTH = 6
/** Altura das salas sem relevo (spawn e saída). */
const PLAIN_HEIGHT = 7
/** Sala com lado menor a partir disso (m) é alta e pode ter mezanino e torre. */
const TALL_MIN_SIDE = 20
/** Altura mínima (m) para caber plataforma alta com um conjurador em pé em cima. */
export const TALL_HEIGHT = 8.5
const TOWER_SIZE: [number, number] = [4, 6]
const DAIS_SIZE: [number, number] = [5, 8]
const DAIS_TOP = 1.05
const PITS_MAX = 2

export type RoomTerrain = {
  /** Altura do teto (m). */
  height: number
  platforms: Platform[]
  /** Buracos no chão, alinhados às células. */
  pits: Rect[]
}

function roomHeight(rng: Rng, room: Room): number {
  if (room.kind !== 'combat') return PLAIN_HEIGHT
  const tall = Math.min(room.w, room.d) * CELL >= TALL_MIN_SIDE
  const h = tall ? rng.range(9, 12) : rng.range(6.5, 8.5)
  return Math.round(h * 2) / 2
}

function planFor(dungeon: Dungeon, index: number, height: number): RoomPlan {
  const room = dungeon.rooms[index]
  const doors = dungeon.corridors
    .flatMap((c) => c.doors)
    .filter((d) => d.room === index)
    .map((d) => ({ x: (d.x - room.x + 0.5) * CELL, z: (d.z - room.z + 0.5) * CELL, side: d.side }))
  return { W: room.w * CELL, D: room.d * CELL, height, doors, taken: [] }
}

function keep(plan: RoomPlan, platforms: Platform[], p: Platform | null) {
  if (!p) return
  platforms.push(p)
  plan.taken.push(p, p.ramp)
}

/** Sorteia o relevo de uma sala de combate em metros locais. */
function planCombat(rng: Rng, plan: RoomPlan): { platforms: Platform[]; pits: Rect[] } {
  const platforms: Platform[] = []
  if (plan.height >= TALL_HEIGHT && rng.next() < 0.7) keep(plan, platforms, proposeLedge(rng, plan))
  if (plan.height >= TALL_HEIGHT && rng.next() < 0.6) {
    const top = Math.min(rng.range(2.8, 4), plan.height - 4)
    keep(plan, platforms, proposeBlock(rng, plan, TOWER_SIZE, top))
  }
  if (rng.next() < 0.5) keep(plan, platforms, proposeBlock(rng, plan, DAIS_SIZE, DAIS_TOP))
  const pits: Rect[] = []
  const wanted = rng.int(0, PITS_MAX)
  for (let i = 0; i < wanted; i++) {
    const pit = proposePit(rng, plan)
    if (!pit) break
    pits.push(pit)
    plan.taken.push(pit)
  }
  return { platforms, pits }
}

function shift<T extends Rect>(r: T, dx: number, dz: number): T {
  return { ...r, x: r.x + dx, z: r.z + dz }
}

function toWorld(t: { platforms: Platform[]; pits: Rect[] }, room: Room): Omit<RoomTerrain, 'height'> {
  const dx = room.x * CELL
  const dz = room.z * CELL
  return {
    platforms: t.platforms.map((p) => ({ ...shift(p, dx, dz), stairs: p.stairs.map((s) => shift(s, dx, dz)), ramp: shift(p.ramp, dx, dz) })),
    pits: t.pits.map((p) => shift(p, dx, dz)),
  }
}

/** Relevo de todas as salas, na ordem de `dungeon.rooms`. */
export function generateTerrain(rng: Rng, dungeon: Dungeon): RoomTerrain[] {
  return dungeon.rooms.map((room, i) => {
    const height = roomHeight(rng, room)
    if (room.kind !== 'combat') return { height, platforms: [], pits: [] }
    return { height, ...toWorld(planCombat(rng, planFor(dungeon, i, height)), room) }
  })
}

/** Plataformas e degraus da sala como superfícies sólidas (do chão até o topo). */
export function raisedSurfaces(t: RoomTerrain): Surface[] {
  return t.platforms.flatMap((p) => [p, ...p.stairs])
}

/** Rampas invisíveis de todas as escadas do nível. */
export function levelRamps(terrain: RoomTerrain[]): Ramp[] {
  return terrain.flatMap((t) => t.platforms.map((p) => p.ramp))
}

/** Tudo que ocupa chão na sala (a rampa cobre a escada e passa um pouco dela): a cobertura e os inimigos evitam. */
export function terrainFootprints(t: RoomTerrain): Rect[] {
  return [...t.platforms.flatMap((p) => [p, p.ramp]), ...t.pits]
}
