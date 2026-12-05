import { CELL } from '../world/dungeon'
import type { Level } from '../world/level'
import type { Rect } from '../world/rooms'
import type { Block } from '../world/stage'
import { CORRIDOR_HEIGHT } from '../world/terrain'
import type { EnemyState } from './enemy'

/**
 * Salas de combate como encontros: a sala dorme até o jogador entrar nela (`idle`),
 * acorda e tranca as portas (`active`) e só abre de novo quando todos os inimigos dela morrem (`cleared`).
 * TS puro: o render lê `phase` para ligar os portões; o minimapa lê para pintar as salas.
 */

export type RoomPhase = 'idle' | 'active' | 'cleared'

export type Encounter = {
  /** Chão da sala (m). */
  area: Rect
  /** Células das portas da sala (m): viram portões enquanto a sala está ativa. */
  gates: Rect[]
  /** Os mesmos portões como blocos de parede: param projéteis enquanto a sala está trancada. */
  barriers: Block[]
  /** Índices em `combat.enemies`. */
  enemies: number[]
  phase: RoomPhase
  /** Inimigos vivos na sala (atualizado a cada passo). */
  left: number
}

export type EncounterState = {
  /** Um por sala, na ordem de `dungeon.rooms`. Sala sem inimigo já começa `cleared`. */
  rooms: Encounter[]
  /** Sala ativa (portas trancadas) ou -1. */
  active: number
  /** Nível destes encontros: quem lê (minimapa) confere antes, porque troca de andar e reset não caem no mesmo frame. */
  level: Level | null
}

/**
 * Quanto o jogador precisa estar dentro da sala para ela acordar (m). Maior que o raio do jogador:
 * ao trancar, o corpo já está todo na sala e o portão (na célula da porta, fora dela) não prende ninguém.
 */
export const WAKE_INSET = 1

export function createEncounters(): EncounterState {
  return { rooms: [], active: -1, level: null }
}

/** Monta os encontros do nível. `enemies` vem na mesma ordem de `level.enemies` (como o combate cria). */
export function resetEncounters(state: EncounterState, level: Level, enemies: EnemyState[]) {
  const { rooms, corridors } = level.dungeon
  const doors = corridors.flatMap((c) => c.doors)
  state.active = -1
  state.level = level
  state.rooms = rooms.map((room, i): Encounter => {
    const mine = level.enemies.flatMap((e, k) => (e.room === i ? [k] : []))
    const gates = doors.filter((d) => d.room === i).map((d) => ({ x: d.x * CELL, z: d.z * CELL, w: CELL, d: CELL }))
    return {
      area: { x: room.x * CELL, z: room.z * CELL, w: room.w * CELL, d: room.d * CELL },
      gates,
      barriers: gates.map(gateBlock),
      enemies: mine,
      phase: mine.length > 0 ? 'idle' : 'cleared',
      left: mine.length,
    }
  })
  for (const r of state.rooms) for (const k of r.enemies) enemies[k].awake = false
}

function gateBlock(g: Rect): Block {
  return { position: [g.x + g.w / 2, CORRIDOR_HEIGHT / 2, g.z + g.d / 2], size: [g.w, CORRIDOR_HEIGHT, g.d] }
}

function isInside(area: Rect, x: number, z: number): boolean {
  return (
    x > area.x + WAKE_INSET && x < area.x + area.w - WAKE_INSET && z > area.z + WAKE_INSET && z < area.z + area.d - WAKE_INSET
  )
}

function countAlive(r: Encounter, enemies: EnemyState[]): number {
  let n = 0
  for (const k of r.enemies) if (enemies[k].alive) n++
  return n
}

function wake(state: EncounterState, index: number, enemies: EnemyState[]) {
  const r = state.rooms[index]
  r.phase = 'active'
  state.active = index
  for (const k of r.enemies) enemies[k].awake = true
}

/** Um passo: conta os vivos, acorda a sala em que o jogador entrou e abre a que ficou limpa. Não aloca. */
export function stepEncounters(state: EncounterState, player: { x: number; z: number }, enemies: EnemyState[]) {
  for (let i = 0; i < state.rooms.length; i++) {
    const r = state.rooms[i]
    if (r.phase === 'cleared') continue
    r.left = countAlive(r, enemies)
    if (r.left === 0) {
      r.phase = 'cleared'
      if (state.active === i) state.active = -1
      continue
    }
    if (r.phase === 'idle' && state.active === -1 && isInside(r.area, player.x, player.z)) wake(state, i, enemies)
  }
}

/** Portas da sala `room` trancadas agora? */
export function isRoomLocked(state: EncounterState, room: number): boolean {
  return state.rooms[room]?.phase === 'active'
}

const NO_BARRIERS: Block[] = []

/** Portões que param projéteis agora: os da sala trancada, ou nenhum. Não aloca. */
export function activeBarriers(state: EncounterState): Block[] {
  return state.active >= 0 ? state.rooms[state.active].barriers : NO_BARRIERS
}
