import { PerspectiveCamera, type Camera, type Vector3 } from 'three'
import type { FeelMotion, FeelState } from '../game/cameraFeel'
import type { MoveState } from '../game/movement'

/**
 * Anota o que o feel precisa do passo de física. Chamar depois de `applyCollision`, com o
 * `grounded` e o `vy` de antes da colisão: assim dá para saber se tocou o chão agora e com que força.
 */
export function trackMotion(out: FeelMotion, state: MoveState, wasGrounded: boolean, vyBefore: number) {
  out.speed = Math.hypot(state.vx, state.vz)
  out.landSpeed = !wasGrounded && state.grounded ? Math.max(0, -vyBefore) : 0
  out.grounded = state.grounded
}

/**
 * Põe a câmera no olho com o balanço e o mergulho do feel. O lateral vai para a direita
 * da direção horizontal `forward` (normalizada). Só mexe na projeção quando o FOV muda.
 */
export function placeCamera(camera: Camera, eye: Vector3, forward: Vector3, feel: FeelState) {
  camera.position.set(eye.x - forward.z * feel.side, eye.y + feel.lift, eye.z + forward.x * feel.side)
  if (camera instanceof PerspectiveCamera && Math.abs(camera.fov - feel.fov) > 1e-3) {
    camera.fov = feel.fov
    camera.updateProjectionMatrix()
  }
}
