import { RigidBody } from '@react-three/rapier';
import type { WorldBox } from '../plan/types';

interface Props {
  boxes: WorldBox[];
  color: string;
  roughness?: number;
}

/** Caixas fixas com colisão (paredes, pisos). Uma cuboide de colisão por caixa. */
export function Solid({ boxes, color, roughness = 0.9 }: Props) {
  return (
    <RigidBody type="fixed" colliders="cuboid">
      {boxes.map((b, i) => (
        <mesh key={i} position={b.center}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color={color} roughness={roughness} />
        </mesh>
      ))}
    </RigidBody>
  );
}
