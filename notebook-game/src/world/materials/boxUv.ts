import { BufferAttribute, type BufferGeometry } from 'three';

type Vec3 = [number, number, number];

/**
 * Rewrites the UVs in meters, projecting each face on its dominant axis: the texture keeps its real scale on any
 * block. `along` (0 x, 1 y, 2 z) is the axis the texture's horizontal follows, e.g. the grain of a board.
 * `offset` (world center) makes neighbor pieces of the same wall continue the pattern.
 */
export function boxUv<G extends BufferGeometry>(geo: G, meters: number, along?: number, offset: Vec3 = [0, 0, 0]): G {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = new Float32Array(pos.count * 2);
  const p: Vec3 = [0, 0, 0];
  for (let i = 0; i < pos.count; i++) {
    const n = [Math.abs(nor.getX(i)), Math.abs(nor.getY(i)), Math.abs(nor.getZ(i))];
    const face = n[0] > n[1] && n[0] > n[2] ? 0 : n[1] > n[2] ? 1 : 2;
    let u = face === 0 ? 2 : 0;
    let v = face === 1 ? 2 : 1;
    if (along === v) [u, v] = [v, u];
    p[0] = pos.getX(i) + offset[0];
    p[1] = pos.getY(i) + offset[1];
    p[2] = pos.getZ(i) + offset[2];
    uv[i * 2] = p[u] / meters;
    uv[i * 2 + 1] = p[v] / meters;
  }
  geo.setAttribute('uv', new BufferAttribute(uv, 2));
  return geo;
}

export const longestAxis = (s: Vec3) => (s[0] >= s[1] && s[0] >= s[2] ? 0 : s[1] >= s[2] ? 1 : 2);
