// Câmera isométrica 2:1 (elevação atan(0.5), azimute 45°) e projeção "na tela" para testar oclusão.
import * as THREE from 'three';
import { WATER_LAYER } from './layers';

/** Retângulo na tela (unidades de mundo) e profundidade (maior = mais perto da câmera). */
export interface ScreenBox {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  d: number;
}

export interface Screen {
  sx(x: number, y: number, z: number): number;
  sy(x: number, y: number, z: number): number;
  sd(x: number, z: number): number;
  /** Caixa de um objeto vertical: centro (x, z), de y0 a y1, raio r. */
  boxOf(x: number, z: number, y0: number, y1: number, r: number): ScreenBox;
  overlaps(a: ScreenBox, b: ScreenBox): boolean;
  /** Direções no chão que correspondem a "cima" e "direita" na tela (para mover com o teclado). */
  groundUp: THREE.Vector3;
  groundRight: THREE.Vector3;
}

export function createCamera(): { camera: THREE.OrthographicCamera; screen: Screen } {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
  const el = Math.atan(0.5);
  const az = Math.PI / 4;
  const d = 200;
  camera.position.set(Math.cos(el) * Math.cos(az) * d, Math.sin(el) * d, Math.cos(el) * Math.sin(az) * d);
  camera.lookAt(0, 0, 0);
  camera.layers.enable(WATER_LAYER);
  camera.updateMatrixWorld();
  // A câmera nunca gira: direita, cima e "para a câmera" são fixos. Projeção = produto escalar.
  const R = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const U = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  const F = new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion);
  const sx = (x: number, y: number, z: number) => x * R.x + y * R.y + z * R.z;
  const sy = (x: number, y: number, z: number) => x * U.x + y * U.y + z * U.z;
  const sd = (x: number, z: number) => x * F.x + z * F.z;
  const screen: Screen = {
    sx,
    sy,
    sd,
    boxOf(x, z, y0, y1, r) {
      const cx = sx(x, 0, z);
      return { x0: cx - r, x1: cx + r, y0: sy(x, y0, z) - r * 0.5, y1: sy(x, y1, z) + r * 0.5, d: sd(x, z) };
    },
    overlaps: (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0,
    groundUp: new THREE.Vector3(-F.x, 0, -F.z).normalize(),
    groundRight: new THREE.Vector3(R.x, 0, R.z).normalize(),
  };
  return { camera, screen };
}
