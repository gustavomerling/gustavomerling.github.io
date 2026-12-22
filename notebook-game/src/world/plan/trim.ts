import { WALL_H, WALL_T } from '../../game/constants';
import { rectToBox } from './transform';
import type { DoorDef, Placement, Vec2, WallBand, WorldBox } from './types';

const EPS = 1e-3;
const same = (p: Vec2, q: Vec2) => Math.abs(p[0] - q[0]) < EPS && Math.abs(p[1] - q[1]) < EPS;

// Door openings for the frames (plan). Double doors that meet in the middle become a single opening.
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

// Baseboards: a low strip, a bit thicker than the wall, on each piece that touches the floor.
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

const CROWN_H = 0.07;
const CROWN_OUT = 0.02;
const CEILING = WALL_H - 0.02; // underside of the ceiling slab

// Crown molding: a strip under the ceiling on each piece that reaches it.
export function crowns(solid: WorldBox[], floorY: number): WorldBox[] {
  return solid
    .filter((b) => Math.abs(b.center[1] + b.size[1] / 2 - floorY - WALL_H) < EPS)
    .map((b) => {
      const thinX = b.size[0] < b.size[2];
      return {
        center: [b.center[0], floorY + CEILING - CROWN_H / 2, b.center[2]],
        size: thinX ? [b.size[0] + CROWN_OUT * 2, CROWN_H, b.size[2]] : [b.size[0], CROWN_H, b.size[2] + CROWN_OUT * 2],
      };
    });
}

/** Pieces of a wall band: the stretch from `a` to `b` minus the `skip` parts. */
export function bandBoxes(place: Placement, band: WallBand): WorldBox[] {
  const horiz = Math.abs(band.a[1] - band.b[1]) < EPS;
  const axis = horiz ? 0 : 1;
  const line = band.a[1 - axis];
  const near = band.side > 0 ? line + WALL_T / 2 : line - WALL_T / 2 - band.out;
  const end = Math.max(band.a[axis], band.b[axis]);
  let from = Math.min(band.a[axis], band.b[axis]);
  const out: WorldBox[] = [];
  const piece = (to: number) => {
    if (to - from < EPS) return;
    out.push(
      horiz
        ? rectToBox(place, from, near, to - from, band.out, band.y[0], band.y[1])
        : rectToBox(place, near, from, band.out, to - from, band.y[0], band.y[1]),
    );
  };
  for (const [s, e] of [...(band.skip ?? [])].sort((p, q) => p[0] - q[0])) {
    piece(s);
    from = e;
  }
  piece(end);
  return out;
}
