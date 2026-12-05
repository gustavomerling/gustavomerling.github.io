import { CELL, MAP_CELLS } from '../world/dungeon'
import type { Level } from '../world/level'

/**
 * Névoa de guerra do minimapa: quais salas e corredores o jogador já pisou.
 * Sala conta ao pisar em qualquer célula dela; corredor aparece inteiro ao pisar numa célula dele.
 * `version` sobe a cada descoberta: o minimapa só redesenha o fundo quando ela muda.
 */
export type ExplorationState = {
  rooms: Uint8Array
  corridors: Uint8Array
  /** Célula da grade → índice do corredor + 1 (0 = nenhum). */
  corridorAt: Int16Array
  /** Célula da grade → índice da sala + 1 (0 = nenhuma). */
  roomAt: Int16Array
  version: number
  /** Nível destas tabelas (ver `EncounterState.level`). */
  level: Level | null
}

export function createExploration(): ExplorationState {
  return { rooms: new Uint8Array(0), corridors: new Uint8Array(0), corridorAt: new Int16Array(0), roomAt: new Int16Array(0), version: 0, level: null }
}

/** Monta as tabelas do nível. A sala de spawn já começa vista (o jogador nasce nela). */
export function resetExploration(state: ExplorationState, level: Level) {
  const { rooms, corridors, spawn } = level.dungeon
  state.rooms = new Uint8Array(rooms.length)
  state.corridors = new Uint8Array(corridors.length)
  state.roomAt = new Int16Array(MAP_CELLS * MAP_CELLS)
  state.corridorAt = new Int16Array(MAP_CELLS * MAP_CELLS)
  rooms.forEach((r, i) => {
    for (let z = r.z; z < r.z + r.d; z++) state.roomAt.fill(i + 1, z * MAP_CELLS + r.x, z * MAP_CELLS + r.x + r.w)
  })
  corridors.forEach((c, i) => {
    for (const cell of c.cells) state.corridorAt[cell.z * MAP_CELLS + cell.x] = i + 1
  })
  state.rooms[spawn] = 1
  state.level = level
  state.version++
}

/** Marca o que está sob o jogador. Não aloca. */
export function stepExploration(state: ExplorationState, player: { x: number; z: number }) {
  const cx = Math.floor(player.x / CELL)
  const cz = Math.floor(player.z / CELL)
  if (cx < 0 || cz < 0 || cx >= MAP_CELLS || cz >= MAP_CELLS) return
  const k = cz * MAP_CELLS + cx
  const room = state.roomAt[k] - 1
  if (room >= 0 && !state.rooms[room]) {
    state.rooms[room] = 1
    state.version++
  }
  const corridor = state.corridorAt[k] - 1
  if (corridor >= 0 && !state.corridors[corridor]) {
    state.corridors[corridor] = 1
    state.version++
  }
}
