import { createRng } from '../engine/rng'
import type { Level, Portal } from '../world/level'
import type { EncounterState } from './encounters'

/**
 * Descer de andar: pisar no portal da sala de saída gera o próximo nível.
 * A seed do andar seguinte sai da seed atual, então a run inteira se repete a partir da seed do primeiro andar.
 */

/** Raio do gatilho em volta do centro do portal (m). Menor que o anel desenhado: é preciso entrar nele. */
export const PORTAL_RADIUS = 1.1
/** Sal do RNG da seed do próximo andar. */
const FLOOR_SALT = 0x9e3779b9

/** Seed do andar seguinte: determinística a partir da seed atual. */
export function nextFloorSeed(seed: number): number {
  return createRng((seed ^ FLOOR_SALT) >>> 0).int(0, 2 ** 32 - 1)
}

/**
 * O portal só funciona com a sala de saída limpa. Num andar comum ela não tem inimigo e já começa limpa;
 * no último, o chefe guarda a sala e o portal aparece quando ele morre.
 * `encounters.level` precisa ser o nível perguntado: na troca de andar os dois não mudam no mesmo frame.
 */
export function isPortalOpen(encounters: EncounterState, level: Level): boolean {
  return encounters.level === level && encounters.rooms[level.dungeon.exit]?.phase === 'cleared'
}

/** O jogador (centro do corpo, no chão) está dentro do portal? Não aloca. */
export function isOnPortal(portal: Portal, player: { x: number; z: number }): boolean {
  const dx = player.x - portal.x
  const dz = player.z - portal.z
  return dx * dx + dz * dz < PORTAL_RADIUS * PORTAL_RADIUS
}
