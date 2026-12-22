import { Box3, Vector3 } from 'three';
import { CAR, DOOR_H, FLOOR_Y, WALL_T } from '../../game/constants';
import type { Vec3 } from '../../game/places';
import { buildWalls } from '../plan/buildWalls';
import { toWorld } from '../plan/transform';
import type { PlanDef } from '../plan/types';
import { apartment } from '../plans/apartment';
import { corridor } from '../plans/corridor';
import { reception } from '../plans/reception';

// The world split in areas that can only be seen through their openings.
export const AREAS = ['apartment', 'bathroom', 'corridor', 'reception', 'cabin', 'outside'] as const;
export type Area = (typeof AREAS)[number];

/** Opening between two areas that a door closes. `id` is the one the door reports in `ajar`. */
export interface Doorway {
  id: string;
  between: [Area, Area];
  box: Box3;
}

// Slack around an opening, so nothing pops at its edges.
const MARGIN = 0.15;
const around = (a: Vec3, b: Vec3) => new Box3().setFromPoints([new Vector3(...a), new Vector3(...b)]).expandByScalar(MARGIN);

function doorBox(plan: PlanDef, id: string) {
  const def = plan.doors.find((d) => d.id === id);
  if (!def) throw new Error(`Door ${id} missing in the plan ${plan.id}`);
  const [ax, az] = toWorld(plan.place, def.hinge);
  const [bx, bz] = toWorld(plan.place, def.closed);
  return around([ax, plan.place.y, az], [bx, plan.place.y + DOOR_H, bz]);
}

const elevatorBox = (y: number) => around([CAR.x0 - WALL_T, y, CAR.doorZ0], [CAR.x0, y + DOOR_H, CAR.doorZ1]);

export const landingId = (floor: keyof typeof FLOOR_Y) => `elevator-${floor}`;

export const DOORWAYS: Doorway[] = [
  { id: 'apt-entrance', between: ['apartment', 'corridor'], box: doorBox(apartment, 'apt-entrance') },
  { id: 'apt-bathroom', between: ['apartment', 'bathroom'], box: doorBox(apartment, 'apt-bathroom') },
  { id: landingId('apt'), between: ['corridor', 'cabin'], box: elevatorBox(FLOOR_Y.apt) },
  { id: landingId('lobby'), between: ['reception', 'cabin'], box: elevatorBox(FLOOR_Y.lobby) },
];

/** Windows and glass doors: from these areas the street can be seen. */
export const WINDOWS: { area: Area; box: Box3 }[] = [apartment, corridor, reception].flatMap((plan) => [
  ...buildWalls(plan).glass.map(({ center: [x, y, z], size: [w, h, d] }) => ({
    area: plan.id as Area,
    box: around([x - w / 2, y - h / 2, z - d / 2], [x + w / 2, y + h / 2, z + d / 2]),
  })),
  ...plan.doors.filter((d) => d.glass).map((d) => ({ area: plan.id as Area, box: doorBox(plan, d.id) })),
]);

const between = (v: number, a: number, b: number) => v >= a && v <= b;

/** The area a point is in. Inside a wall or away from the plans (noclip) it is 'outside'. */
export function areaAt({ x, y, z }: { x: number; y: number; z: number }): Area {
  const up = between(y, FLOOR_Y.apt - 0.3, FLOOR_Y.apt + 2.9);
  if (!up && !between(y, FLOOR_Y.lobby - 0.3, FLOOR_Y.lobby + 2.9)) return 'outside';
  if (between(x, CAR.x0, CAR.x1) && between(z, CAR.z0, CAR.z1)) return 'cabin';
  if (!up) return between(x, 6, CAR.x0) && between(z, -0.5, 5.5) ? 'reception' : 'outside';
  if (between(z, 0, 2) && between(x, 0, CAR.x0)) return 'corridor';
  if (!between(z, -5, 0) || !between(x, 1.5, 7.5)) return 'outside';
  return x > 5.5 && z < -3 ? 'bathroom' : 'apartment';
}
