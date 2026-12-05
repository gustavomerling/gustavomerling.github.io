import type { RapierCollider, useRapier } from '@react-three/rapier'
import type { MoveState } from '../game/movement'

export type KinematicController = ReturnType<ReturnType<typeof useRapier>['world']['createCharacterController']>

/** Cápsula de 1,8 m em pé e 1,1 m agachada. O pé fica no lugar: o centro desce `CROUCH_DROP`. */
export const RADIUS = 0.35
export const STAND_HALF = 0.9 - RADIUS
const CROUCH_HALF = 0.2
const CROUCH_DROP = STAND_HALF - CROUCH_HALF
/** Altura do olho a partir do pé (m). */
const STAND_EYE = 1.65
const CROUCH_EYE = 0.95
/** Quão rápido o olho chega na altura nova (1/s). */
const EYE_SHARPNESS = 16

/** Testa se a cápsula agachada sobe o bastante para caber em pé (sem teto em cima). */
function hasHeadroom(col: RapierCollider, kcc: KinematicController): boolean {
  const rise = CROUCH_DROP * 2
  kcc.computeColliderMovement(col, { x: 0, y: rise, z: 0 })
  return kcc.computedMovement().y >= rise - 0.01
}

/**
 * Agacha ou levanta antes de mover. Devolve o deslocamento vertical extra do centro neste passo.
 * Agachar: encolhe já e desce o centro (o pé fica no chão). Levantar: sobe o centro com a
 * cápsula pequena; `syncCrouchShape`, depois do movimento, devolve o tamanho cheio.
 */
export function updateCrouch(wants: boolean, state: MoveState, col: RapierCollider, kcc: KinematicController): number {
  if (wants && !state.crouched) {
    state.crouched = true
    col.setHalfHeight(CROUCH_HALF)
    return -CROUCH_DROP
  }
  if (!wants && state.crouched && hasHeadroom(col, kcc)) {
    state.crouched = false
    return CROUCH_DROP
  }
  return 0
}

/** Deixa o colisor do tamanho do estado (só mexe quando muda). */
export function syncCrouchShape(state: MoveState, col: RapierCollider) {
  const half = state.crouched ? CROUCH_HALF : STAND_HALF
  if (col.halfHeight() !== half) col.setHalfHeight(half)
}

/** Altura do pé a partir do centro do corpo, com o tamanho atual da cápsula. */
export function feetY(centerY: number, state: MoveState): number {
  return centerY - (state.crouched ? CROUCH_HALF : STAND_HALF) - RADIUS
}

/** Altura total da cápsula agora (m): 1,8 em pé, 1,1 agachado. */
export function bodyHeight(state: MoveState): number {
  return ((state.crouched ? CROUCH_HALF : STAND_HALF) + RADIUS) * 2
}

/** Aproxima o olho da altura de pé ou agachado, sem depender do FPS. */
export function smoothEye(eye: number, state: MoveState, dt: number): number {
  const target = state.crouched ? CROUCH_EYE : STAND_EYE
  return eye + (target - eye) * (1 - Math.exp(-EYE_SHARPNESS * dt))
}

export const START_EYE = STAND_EYE
