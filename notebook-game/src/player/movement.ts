import { Vector3 } from 'three';
import { PLAYER } from '../game/constants';

const forward = new Vector3();
const right = new Vector3();
const UP = new Vector3(0, 1, 0);

/** Vetor de caminhada no plano (m/s) a partir das teclas e da direção da câmera. */
export function walkVelocity(keys: Set<string>, cameraDir: Vector3, out: Vector3): Vector3 {
  const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  forward.set(cameraDir.x, 0, cameraDir.z).normalize();
  right.crossVectors(forward, UP);
  out.set(0, 0, 0).addScaledVector(forward, f).addScaledVector(right, r);
  if (out.lengthSq() > 0) out.normalize();
  const run = keys.has('ShiftLeft') || keys.has('ShiftRight');
  return out.multiplyScalar(run ? PLAYER.run : PLAYER.walk);
}
