/** Head geometry shared by face, hair and bust drawing. */

import type { FaceShape } from './person';

export interface HeadBox {
  cx: number;
  cy: number;
  /** Half width of the face. */
  fw: number;
  /** Half height of the face. */
  fh: number;
  /** Scale: 1 at the 64 px avatar (size 13). */
  k: number;
  /** Scale a design length (avatar pixels) to this head. */
  u: (v: number) => number;
  /** Same as u, never below 1. */
  u1: (v: number) => number;
  /** Fraction of the face height, rounded. */
  h: (f: number) => number;
}

const SHAPES: Record<FaceShape, [number, number]> = {
  oval: [1, 1.23],
  round: [1.07, 1.13],
  long: [0.92, 1.32],
  square: [1.02, 1.17],
};

export function headBox(face: FaceShape, cx: number, cy: number, size: number): HeadBox {
  const [sw, sh] = SHAPES[face];
  const fw = Math.max(2, Math.round(size * sw));
  const fh = Math.max(3, Math.round(size * sh));
  const k = size / 13;
  const u = (v: number) => Math.round(v * k);
  return {
    cx: Math.round(cx),
    cy: Math.round(cy),
    fw,
    fh,
    k,
    u,
    u1: (v: number) => Math.max(1, u(v)),
    h: (f: number) => Math.round(fh * f),
  };
}
