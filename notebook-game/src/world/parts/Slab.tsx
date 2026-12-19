import { RigidBody } from '@react-three/rapier';
import type { WorldBox } from '../plan/types';

interface Props {
  box: WorldBox;
  color: string;
  collide?: boolean;
  roughness?: number;
}

/** Piso ou teto: uma laje. */
export function Slab({ box, color, collide = true, roughness = 0.85 }: Props) {
  const mesh = (
    <mesh position={box.center}>
      <boxGeometry args={box.size} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
  return collide ? <RigidBody type="fixed" colliders="cuboid">{mesh}</RigidBody> : mesh;
}
