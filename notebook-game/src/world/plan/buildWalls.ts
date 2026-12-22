import { DOOR_FRAME, DOOR_H, WALL_H, WALL_T } from '../../game/constants';
import { rectToBox } from './transform';
import type { DoorDef, Opening, PlanDef, Vec2, WallDef, WorldBox } from './types';

const EPS = 1e-3;
const DOOR_COVER = DOOR_FRAME.gap + DOOR_FRAME.width / 2;
// Baseboard: a low strip, a bit thicker than the wall. Sills lower than this have none.
const BASE_H = 0.09;
const BASE_OUT = 0.012;
const BASE_SILL = 0.5;

// Openings of the doors that sit on this wall, in distance from `a`.
function doorOpenings(w: WallDef, doors: DoorDef[]): Opening[] {
  const horiz = Math.abs(w.a[1] - w.b[1]) < EPS;
  const axis = horiz ? 0 : 1;
  const line = horiz ? w.a[1] : w.a[0];
  const start = Math.min(w.a[axis], w.b[axis]);
  const end = Math.max(w.a[axis], w.b[axis]);
  const out: Opening[] = [];
  for (const d of doors) {
    const on = (p: Vec2) => Math.abs(p[1 - axis] - line) < EPS && p[axis] >= start - EPS && p[axis] <= end + EPS;
    if (!on(d.hinge) || !on(d.closed)) continue;
    const s = Math.min(d.hinge[axis], d.closed[axis]) - start;
    const e = Math.max(d.hinge[axis], d.closed[axis]) - start;
    out.push({ from: s, to: e, bottom: 0, top: DOOR_H, frame: DOOR_COVER });
  }
  return out;
}

// Joins touching identical openings (double door becomes a single opening).
function merge(list: Opening[]): Opening[] {
  const sorted = [...list].sort((p, q) => p.from - q.from);
  const out: Opening[] = [];
  for (const o of sorted) {
    const last = out[out.length - 1];
    if (last && o.from <= last.to + EPS && last.bottom === o.bottom && last.top === o.top && !last.glass === !o.glass) {
      last.to = Math.max(last.to, o.to);
    } else out.push({ ...o });
  }
  return out;
}

export interface WallPieces {
  solid: WorldBox[];
  glass: WorldBox[];
  bases: WorldBox[];
}

// Converts the plan walls into solid boxes (with door and window openings), glass and baseboards.
export function buildWalls(plan: PlanDef): WallPieces {
  const solid: WorldBox[] = [];
  const glass: WorldBox[] = [];
  const bases: WorldBox[] = [];
  for (const w of plan.walls) {
    const horiz = Math.abs(w.a[1] - w.b[1]) < EPS;
    const axis = horiz ? 0 : 1;
    const flip = w.a[axis] > w.b[axis];
    const start = Math.min(w.a[axis], w.b[axis]);
    const len = Math.abs(w.b[axis] - w.a[axis]);
    const line = horiz ? w.a[1] : w.a[0];
    // explicit openings are measured from `a`; normalize to the smaller side
    const explicit = (w.openings ?? []).map((o) => (flip ? { ...o, from: len - o.to, to: len - o.from } : o));
    const openings = merge([...explicit, ...doorOpenings(w, plan.doors)]);

    const piece = (s0: number, s1: number, y0: number, y1: number, into: WorldBox[], thick = WALL_T, out = 0) => {
      if (s1 - s0 < EPS || y1 - y0 < EPS) return;
      const a0 = start + s0 - (s0 < EPS ? WALL_T / 2 + out : 0);
      const a1 = start + s1 + (s1 > len - EPS ? WALL_T / 2 + out : 0);
      const box = horiz
        ? rectToBox(plan.place, a0, line - thick / 2, a1 - a0, thick, y0, y1)
        : rectToBox(plan.place, line - thick / 2, a0, thick, a1 - a0, y0, y1);
      into.push(box);
    };

    const base = (s0: number, s1: number) => piece(s0, s1, 0, BASE_H, bases, WALL_T + BASE_OUT * 2, BASE_OUT);

    let cursor = 0;
    let baseFrom = 0;
    for (const o of openings) {
      const frame = o.frame ?? 0;
      piece(cursor, o.from, 0, WALL_H, solid);
      const bottom = o.bottom ?? 0;
      const top = o.top ?? WALL_H;
      piece(o.from, o.to, 0, bottom, solid);
      if (bottom < BASE_SILL) {
        base(baseFrom, o.from - frame);
        baseFrom = o.to + frame;
      }
      piece(o.from, o.to, top, WALL_H, solid);
      if (o.glass) piece(o.from, o.to, bottom, top, glass, 0.03);
      cursor = o.to;
    }
    piece(cursor, len, 0, WALL_H, solid);
    base(baseFrom, len);
  }
  return { solid, glass, bases };
}
