import type { CombatState } from './combat'

/**
 * Fossos de lava: o pé passou de `fallDepth` abaixo do chão = caiu. O jogador leva dano e volta
 * para o último chão firme (o render guarda onde foi). Cair não mata na hora: custa vida, não a run.
 */
export const PIT = {
  damage: 15,
  /** Quanto abaixo do chão (m) o pé precisa estar para contar como queda: pulo ou degrau não disparam. */
  fallDepth: 1.2,
}

export function fellIntoPit(feet: number): boolean {
  return feet < -PIT.fallDepth
}

/** Soma o dano da queda aos eventos do combate (o `CombatSystem` passa ao store). */
export function hurtByPit(state: CombatState) {
  state.events.damageTaken += PIT.damage
  state.lastHitBy = 'pit'
}
