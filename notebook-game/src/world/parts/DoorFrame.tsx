import { DOOR_H, WALL_T } from '../../game/constants';
import { toWorld, yawOf } from '../plan/transform';
import type { Placement, Vec2 } from '../plan/types';

const T = 0.05;
// Clearance between the opening and the jamb: the open leaf swings without crossing the frame.
const GAP = 0.025;
const DEPTH = WALL_T + 0.03;

// Frame (trim) around a door opening: two jambs and the header, stepping a bit off the wall.
export function DoorFrame({ a, b, place, color = '#e9e6df' }: { a: Vec2; b: Vec2; place: Placement; color?: string }) {
  const wa = toWorld(place, a);
  const wb = toWorld(place, b);
  const len = Math.hypot(wb[0] - wa[0], wb[1] - wa[1]);
  const yaw = yawOf([wb[0] - wa[0], wb[1] - wa[1]]);
  const mid: [number, number, number] = [(wa[0] + wb[0]) / 2, place.y, (wa[1] + wb[1]) / 2];
  const mat = <meshStandardMaterial color={color} roughness={0.55} />;
  return (
    <group position={mid} rotation={[0, yaw, 0]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (len / 2 + GAP + T / 2), (DOOR_H + T) / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[T, DOOR_H + T, DEPTH]} />
          {mat}
        </mesh>
      ))}
      <mesh position={[0, DOOR_H + T / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[len + (T + GAP) * 2, T, DEPTH]} />
        {mat}
      </mesh>
    </group>
  );
}
