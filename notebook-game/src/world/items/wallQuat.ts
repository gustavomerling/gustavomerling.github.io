import { Matrix4, Quaternion, Vector3 } from 'three';

const UP = new Vector3(0, 1, 0);

// Rotates a lying item (face +y) to stand on the wall, with the face on the normal (nx, nz).
export function wallQuat(nx: number, nz: number): Quaternion {
  const n = new Vector3(nx, 0, nz).normalize();
  const x = new Vector3().crossVectors(UP, n).normalize();
  const z = new Vector3().crossVectors(x, n);
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, n, z));
}
