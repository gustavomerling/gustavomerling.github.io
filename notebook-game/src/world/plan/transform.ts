import type { Placement, Vec2, WorldBox } from './types';

export function toWorld(p: Placement, [lx, lz]: Vec2): Vec2 {
  return p.rot === 0 ? [p.origin[0] + lx, p.origin[1] + lz] : [p.origin[0] - lz, p.origin[1] + lx];
}

/** Retângulo da planta → caixa no mundo, de `y0` a `y1` acima do piso do andar. */
export function rectToBox(p: Placement, x: number, z: number, w: number, d: number, y0: number, y1: number): WorldBox {
  const [ax, az] = toWorld(p, [x, z]);
  const [bx, bz] = toWorld(p, [x + w, z + d]);
  return {
    center: [(ax + bx) / 2, p.y + (y0 + y1) / 2, (az + bz) / 2],
    size: [Math.abs(bx - ax), y1 - y0, Math.abs(bz - az)],
  };
}

/** Ângulo (rotação Y do three) que leva o eixo +x local até a direção `d`. */
export function yawOf(d: Vec2): number {
  return Math.atan2(-d[1], d[0]);
}
