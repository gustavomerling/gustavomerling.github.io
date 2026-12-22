import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { CAR, FLOOR_Y, WALL_H, WALL_T } from '../../game/constants';
import { useGame } from '../../game/store';
import { Batch } from '../batch/Batch';
import { CeilingLight } from '../parts/CeilingLight';
import { Zone } from '../visibility/Zone';
import { CabinInterior } from './CabinInterior';

const W = CAR.x1 - CAR.x0;
const D = CAR.z1 - CAR.z0;
const CX = (CAR.x0 + CAR.x1) / 2;
const CZ = (CAR.z0 + CAR.z1) / 2;
const METAL = '#8e9599';

// Shell of the cabin: floor and three walls (center, size), relative to the floor height.
const SHELL: { at: [number, number, number]; size: [number, number, number]; color: string }[] = [
  { at: [CX, -0.1, CZ], size: [W, 0.2, D], color: '#3b3d3f' },
  { at: [CX, WALL_H / 2, CAR.z0 - WALL_T / 2], size: [W, WALL_H, WALL_T], color: METAL },
  { at: [CX, WALL_H / 2, CAR.z1 + WALL_T / 2], size: [W, WALL_H, WALL_T], color: METAL },
  { at: [CAR.x1 + WALL_T / 2, WALL_H / 2, CZ], size: [WALL_T, WALL_H, D + WALL_T * 2], color: METAL },
];

// The cabin itself: always there, it holds the light in.
const CABIN = (
  <>
    {SHELL.map(({ at, size, color }, i) => (
      <mesh key={i} position={at} castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} metalness={i ? 0.7 : 0} roughness={i ? 0.35 : 0.6} />
      </mesh>
    ))}
    {/* thick ceiling over the walls, casting shadow: otherwise the sun enters the cabin */}
    <mesh position={[CX + WALL_T / 2, WALL_H + 0.2, CZ]} castShadow receiveShadow>
      <boxGeometry args={[W + WALL_T, 0.4, D + WALL_T * 2]} />
      <meshStandardMaterial color="#c9cccc" metalness={0.5} roughness={0.4} />
    </mesh>
  </>
);
const INTERIOR = <CabinInterior />;

/**
 * Elevator cabin, stopped on the current floor. The trip is a cut: cabin and player change floor together.
 * The colliders exist on both floors all the time, so the ground is never rebuilt under the player.
 */
export function ElevatorCar() {
  const floor = useGame((s) => s.elevator.floor);
  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        {Object.values(FLOOR_Y).map((y) =>
          SHELL.map(({ at, size }, i) => (
            <CuboidCollider key={`${y}${i}`} position={[at[0], y + at[1], at[2]]} args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
          )),
        )}
      </RigidBody>
      <group position={[0, FLOOR_Y[floor], 0]}>
        <Batch moving>{CABIN}</Batch>
        <Zone area="cabin" stamp={floor}>
          {INTERIOR}
        </Zone>
      </group>
      <CeilingLight position={[CX, FLOOR_Y[floor] + WALL_H, CZ]} area="cabin" intensity={3} />
    </>
  );
}
