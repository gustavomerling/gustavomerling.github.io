import type { Area } from '../visibility/areas';
import type { PlanDef, Vec2, WallBand } from './types';

/** The room of a point of the plan: one of `rooms`, or the plan itself. */
export function roomAt(plan: PlanDef, [x, z]: Vec2): Area {
  const room = plan.rooms?.find(({ rect: [rx, rz, w, d] }) => x > rx && x < rx + w && z > rz && z < rz + d);
  return room?.area ?? plan.id;
}

export const roomOfRect = (plan: PlanDef, [x, z, w, d]: [number, number, number, number]) => roomAt(plan, [x + w / 2, z + d / 2]);

/** A wall band belongs to the room it faces. */
export function roomOfBand(plan: PlanDef, { a, b, side }: WallBand): Area {
  const horiz = a[1] === b[1];
  const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  mid[horiz ? 1 : 0] += side * 0.2;
  return roomAt(plan, mid);
}
