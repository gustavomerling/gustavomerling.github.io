import { RigidBody } from '@react-three/rapier';
import type { WorldBox } from '../plan/types';

interface Props {
  boxes: WorldBox[];
  color: string;
  roughness?: number;
  collide?: boolean;
}

// Fixed boxes with collision (walls, floors). One collision cuboid per box.
export function Solid({ boxes, color, roughness = 0.9, collide = true }: Props) {
  const meshes = boxes.map((b, i) => (
    <mesh key={i} position={b.center} castShadow receiveShadow>
      <boxGeometry args={b.size} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  ));
  return collide ? <RigidBody type="fixed" colliders="cuboid">{meshes}</RigidBody> : <>{meshes}</>;
}
