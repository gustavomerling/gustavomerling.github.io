import { CAR, FLOOR_Y, type Floor } from '../game/constants';
import { APT_DOOR, type Vec3 } from '../game/places';
import { toWorld } from '../world/plan/transform';
import type { PlanDef } from '../world/plan/types';
import { apartment } from '../world/plans/apartment';
import { corridor } from '../world/plans/corridor';
import { reception } from '../world/plans/reception';
import { areaAt } from '../world/visibility/areas';
import type { SoundName } from './recipes';

const PLANS: PlanDef[] = [apartment, corridor, reception];

// The middle of each piece of furniture of a kind, and how much floor it covers, in the world.
function spots(plans: PlanDef[], kinds: string[]) {
  return plans.flatMap((plan) =>
    plan.furniture
      .filter((f) => kinds.includes(f.kind))
      .map(({ rect: [x, z, w, d], lift = 0 }) => {
        const [ax, az] = toWorld(plan.place, [x, z]);
        const [bx, bz] = toWorld(plan.place, [x + w, z + d]);
        return { x0: Math.min(ax, bx), x1: Math.max(ax, bx), z0: Math.min(az, bz), z1: Math.max(az, bz), y: plan.place.y + lift };
      }),
  );
}

const middle = ([s]: ReturnType<typeof spots>, up = 0): Vec3 => [(s.x0 + s.x1) / 2, s.y + up, (s.z0 + s.z1) / 2];

export const FRIDGE = middle(spots([apartment], ['fridge']), 0.4);
export const LOBBY_CLOCK = middle(spots([reception], ['clock']));
export const FRONT_DOOR: Vec3 = [APT_DOOR[0], APT_DOOR[1] + 1.4, APT_DOOR[2]];
/** The elevator doors on a floor. */
export const landing = (floor: Floor): Vec3 => [CAR.x0, FLOOR_Y[floor] + 1.2, (CAR.doorZ0 + CAR.doorZ1) / 2];

const RUGS = spots(PLANS, ['rug', 'doormat']);
const FLOOR = { apartment: 'stepWood', bathroom: 'stepTile', corridor: 'stepStone', reception: 'stepTile', cabin: 'stepMetal', outside: 'stepStone' } as const;

/** The step of the floor under these feet. */
export function stepAt(feet: { x: number; y: number; z: number }): SoundName {
  const onRug = RUGS.some((r) => feet.x > r.x0 && feet.x < r.x1 && feet.z > r.z0 && feet.z < r.z1 && Math.abs(feet.y - r.y) < 0.5);
  return onRug ? 'stepCarpet' : FLOOR[areaAt(feet)];
}
