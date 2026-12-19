// Câmera isométrica 2:1 (elevação atan(0.5)) que gira em 4 ângulos de 90° (azimute 45° + k·90°).
import * as THREE from 'three';
import { WATER_LAYER } from './layers';

/** Elevação da câmera e distância até o alvo. */
const ELEV = Math.atan(0.5);
const DIST = 200;

export interface Screen {
  /** Direções no chão que correspondem a "cima" e "direita" na tela (para mover com o teclado). */
  groundUp: THREE.Vector3;
  groundRight: THREE.Vector3;
  /** Sinal (±1) da direção da câmera no chão em x e z: as paredes desse lado da casa ficam "de frente". */
  facing: { x: number; z: number };
  /** Põe a câmera no azimute `az` olhando para `target` e atualiza as direções acima. */
  aim(target: THREE.Vector3, az: number): void;
}

/** Azimute do ângulo k (0..3). */
export const azOf = (k: number) => Math.PI / 4 + (k * Math.PI) / 2;

export function createCamera(): { camera: THREE.OrthographicCamera; screen: Screen } {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
  camera.layers.enable(WATER_LAYER);
  const R = new THREE.Vector3();
  const F = new THREE.Vector3();
  const screen: Screen = {
    groundUp: new THREE.Vector3(),
    groundRight: new THREE.Vector3(),
    facing: { x: 1, z: 1 },
    aim(target, az) {
      camera.position.set(Math.cos(ELEV) * Math.cos(az) * DIST, Math.sin(ELEV) * DIST, Math.cos(ELEV) * Math.sin(az) * DIST).add(target);
      camera.lookAt(target);
      camera.updateMatrixWorld();
      R.set(1, 0, 0).applyQuaternion(camera.quaternion);
      F.set(0, 0, 1).applyQuaternion(camera.quaternion);
      screen.groundUp.set(-F.x, 0, -F.z).normalize();
      screen.groundRight.set(R.x, 0, R.z).normalize();
      screen.facing.x = Math.cos(az) >= 0 ? 1 : -1;
      screen.facing.z = Math.sin(az) >= 0 ? 1 : -1;
    },
  };
  screen.aim(new THREE.Vector3(), azOf(0));
  return { camera, screen };
}
