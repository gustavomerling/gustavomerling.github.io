import { Matrix4, Quaternion, Vector3 } from 'three';

const UP = new Vector3(0, 1, 0);

/** Gira um item deitado (face +y) para ficar de pé na parede, com a face na normal (nx, nz). */
export function wallQuat(nx: number, nz: number): Quaternion {
  const n = new Vector3(nx, 0, nz).normalize();
  const x = new Vector3().crossVectors(UP, n).normalize();
  const z = new Vector3().crossVectors(x, n);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, n, z));
}
