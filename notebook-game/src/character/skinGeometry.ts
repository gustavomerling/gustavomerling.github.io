import {
  BoxGeometry, BufferAttribute, BufferGeometry, CapsuleGeometry, Color, CylinderGeometry, Euler, Float32BufferAttribute, Matrix3, Matrix4, Quaternion, SphereGeometry, Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BONE_IDS } from './skeleton';
import type { BoneId, PartSpec } from './types';

function shapeOf(part: PartSpec): BufferGeometry {
  switch (part.shape) {
    case 'capsule':
      return new CapsuleGeometry(part.radius, Math.max(0.001, part.length - part.radius * 2), 6, 14);
    case 'sphere':
      return new SphereGeometry(part.radius, 22, 16, 0, Math.PI * 2, 0, part.thetaLength ?? Math.PI);
    case 'cylinder':
      return new CylinderGeometry(part.radius, part.radius, part.length, 16);
    case 'box': {
      const r = Math.min(part.radius ?? 0, Math.min(...part.size) / 2 - 1e-4);
      return r > 0.001 ? new RoundedBoxGeometry(...part.size, 3, r) : new BoxGeometry(...part.size);
    }
  }
}

const v = new Vector3();
const scale = new Vector3();
const color = new Color();
const matrix = new Matrix4();
const normals = new Matrix3();

/** Every part of a character in one geometry: each vertex is written in the space of its bone and carries its color. */
export function skinGeometry(skin: Record<BoneId, PartSpec[]>): BufferGeometry {
  const position: number[] = [];
  const normal: number[] = [];
  const paint: number[] = [];
  const bone: number[] = [];
  const index: number[] = [];
  BONE_IDS.forEach((id, b) => {
    for (const part of skin[id]) {
      const g = shapeOf(part);
      const { position: p, normal: n } = g.attributes;
      scale.fromArray(part.shape === 'sphere' && part.scale ? part.scale : [1, 1, 1]);
      matrix.compose(v.fromArray(part.center), new Quaternion().setFromEuler(new Euler(...(part.rot ?? [0, 0, 0]))), scale);
      normals.getNormalMatrix(matrix);
      color.set(part.color);
      const from = position.length / 3;
      for (let i = 0; i < p.count; i++) {
        position.push(...v.fromBufferAttribute(p, i).applyMatrix4(matrix).toArray());
        normal.push(...v.fromBufferAttribute(n, i).applyMatrix3(normals).normalize().toArray());
        paint.push(color.r, color.g, color.b);
        bone.push(b, 0, 0, 0);
      }
      const corners = g.index?.count ?? p.count;
      for (let i = 0; i < corners; i++) index.push(from + (g.index ? g.index.getX(i) : i));
      g.dispose();
    }
  });
  const out = new BufferGeometry();
  const count = position.length / 3;
  out.setAttribute('position', new Float32BufferAttribute(position, 3));
  out.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  out.setAttribute('color', new Float32BufferAttribute(paint, 3));
  out.setAttribute('skinIndex', new BufferAttribute(new Uint16Array(bone), 4));
  out.setAttribute('skinWeight', new BufferAttribute(new Float32Array(count * 4).map((_, i) => (i % 4 ? 0 : 1)), 4));
  out.setIndex(index);
  return out;
}
