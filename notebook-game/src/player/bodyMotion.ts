import type { useRapier } from '@react-three/rapier';
import { PLAYER } from '../game/constants';

type Rapier = ReturnType<typeof useRapier>;
type World = Rapier['world'];
type Collider = ReturnType<World['getCollider']>;
interface Vec {
  x: number;
  y: number;
  z: number;
}

// Feet -> center of the capsule.
export const CENTER = PLAYER.halfHeight + PLAYER.radius;
const GRAVITY = 20;
const MAX_FALL = 30;
// Anything lower than this is stepped over (rugs, thresholds) instead of blocking.
const STEP = 0.2;
// Longest slice of movement solved at once: thinner than the radius, so a door leaf is never crossed.
const SLICE = 0.08;
const PASSES = 6;
const SKIN = 0.002;
const NO_TURN = { x: 0, y: 0, z: 0, w: 1 };
const DOWN = { x: 0, y: -1, z: 0 };

/**
 * Moves the player capsule: slides along walls and lands on the floor.
 * Replaces Rapier's KinematicCharacterController, which freezes when the capsule rests on a vertical edge
 * (door jambs, open leaves), even when walking away from it. Here every step is taken and then pushed out of
 * whatever it entered, so a corner can only deflect the player, never hold them.
 */
export function createBodyMotion({ world, rapier }: Pick<Rapier, 'world' | 'rapier'>) {
  // The torso ignores the floor: its lowest point is STEP above the feet.
  const torso = new rapier.Capsule(PLAYER.halfHeight - STEP / 2, PLAYER.radius);
  const foot = new rapier.Ball(PLAYER.radius * 0.8);
  const at = { x: 0, y: 0, z: 0 };
  const touching: Collider[] = [];
  let fall = 0;
  let grounded = false;

  const pushOut = (self: Collider) => {
    for (let pass = 0; pass < PASSES; pass++) {
      let deepest = SKIN / 2;
      let px = 0;
      let pz = 0;
      const center = { x: at.x, y: at.y + STEP / 2, z: at.z };
      // gathered first: Rapier does not allow another query inside the callback
      touching.length = 0;
      world.intersectionsWithShape(center, NO_TURN, torso, (c) => touching.push(c) > 0, undefined, undefined, self);
      for (const other of touching) {
        const c = other.isSensor() ? null : other.contactShape(torso, center, NO_TURN, 0);
        if (!c || c.distance >= 0) continue;
        const flat = Math.hypot(c.normal1.x, c.normal1.z);
        const depth = SKIN - c.distance;
        if (flat < 0.3 || depth <= deepest) continue;
        deepest = depth;
        px = (c.normal1.x / flat) * depth;
        pz = (c.normal1.z / flat) * depth;
      }
      if (px === 0 && pz === 0) return;
      at.x += px;
      at.z += pz;
    }
  };

  const land = (self: Collider, dt: number) => {
    fall = Math.min(fall + GRAVITY * dt, MAX_FALL);
    const drop = fall * dt;
    // from the center down to the feet, plus this frame's fall (on the ground, also down a small step)
    const feet = CENTER - PLAYER.radius * 0.8;
    const reach = feet + (grounded ? Math.max(drop, STEP) : drop);
    const hit = world.castShape(at, NO_TURN, DOWN, foot, 0, reach, true, undefined, undefined, self);
    grounded = hit !== null;
    if (hit) {
      at.y += feet - hit.time_of_impact;
      fall = 0;
    } else at.y -= drop;
  };

  return {
    /** Next center of the capsule after walking `dx`, `dz` and falling for `dt`. */
    step(self: Collider, from: Vec, dx: number, dz: number, dt: number): Vec {
      at.x = from.x;
      at.y = from.y;
      at.z = from.z;
      const slices = Math.max(1, Math.ceil(Math.hypot(dx, dz) / SLICE));
      for (let i = 0; i < slices; i++) {
        at.x += dx / slices;
        at.z += dz / slices;
        pushOut(self);
      }
      land(self, dt);
      return { ...at };
    },
    // After a teleport or noclip.
    reset() {
      fall = 0;
      grounded = false;
    },
  };
}
