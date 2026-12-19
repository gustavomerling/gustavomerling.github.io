import type { DoorDef, Vec2, WorldBox } from './types';

const EPS = 1e-3;
const same = (p: Vec2, q: Vec2) => Math.abs(p[0] - q[0]) < EPS && Math.abs(p[1] - q[1]) < EPS;

/** Vãos de porta para os batentes (planta). Portas duplas que se encontram no meio viram um vão só. */
export function doorSpans(doors: DoorDef[]): { a: Vec2; b: Vec2 }[] {
  const out: { a: Vec2; b: Vec2 }[] = [];
  const used = new Set<string>();
  for (const d of doors) {
    if (used.has(d.id)) continue;
    const twin = doors.find((o) => o.id !== d.id && !used.has(o.id) && same(o.closed, d.closed));
    if (twin) {
      used.add(twin.id);
      out.push({ a: d.hinge, b: twin.hinge });
    } else out.push({ a: d.hinge, b: d.closed });
    used.add(d.id);
  }
  return out;
}

const BASE_H = 0.09;
const BASE_OUT = 0.012;

/** Rodapés: uma faixa baixa, um pouco mais grossa que a parede, em cada pedaço que toca o piso. */
export function baseboards(solid: WorldBox[], floorY: number): WorldBox[] {
  const out: WorldBox[] = [];
  for (const b of solid) {
    const bottom = b.center[1] - b.size[1] / 2;
    if (Math.abs(bottom - floorY) > EPS || b.size[1] < 0.5) continue;
    const thinX = b.size[0] < b.size[2];
    out.push({
      center: [b.center[0], floorY + BASE_H / 2, b.center[2]],
      size: thinX ? [b.size[0] + BASE_OUT * 2, BASE_H, b.size[2]] : [b.size[0], BASE_H, b.size[2] + BASE_OUT * 2],
    });
  }
  return out;
}
