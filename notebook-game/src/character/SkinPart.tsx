import { RoundedBox } from '@react-three/drei';
import type { PartSpec } from './types';

// One visual mesh of a bone (shape + color), with shadow.
export function SkinPart({ part }: { part: PartSpec }) {
  const mat = <meshStandardMaterial color={part.color} roughness={part.roughness ?? 0.75} />;
  switch (part.shape) {
    case 'capsule':
      return (
        <mesh position={part.center} rotation={part.rot} castShadow receiveShadow>
          <capsuleGeometry args={[part.radius, Math.max(0.001, part.length - part.radius * 2), 6, 14]} />
          {mat}
        </mesh>
      );
    case 'sphere':
      return (
        <mesh position={part.center} rotation={part.rot} scale={part.scale} castShadow receiveShadow>
          <sphereGeometry args={[part.radius, 22, 16, 0, Math.PI * 2, 0, part.thetaLength ?? Math.PI]} />
          {mat}
        </mesh>
      );
    case 'cylinder':
      return (
        <mesh position={part.center} rotation={part.rot} castShadow receiveShadow>
          <cylinderGeometry args={[part.radius, part.radius, part.length, 16]} />
          {mat}
        </mesh>
      );
    case 'box': {
      const r = Math.min(part.radius ?? 0, Math.min(...part.size) / 2 - 1e-4);
      return r > 0.001 ? (
        <RoundedBox args={part.size} radius={r} smoothness={3} position={part.center} rotation={part.rot} castShadow receiveShadow>
          {mat}
        </RoundedBox>
      ) : (
        <mesh position={part.center} rotation={part.rot} castShadow receiveShadow>
          <boxGeometry args={part.size} />
          {mat}
        </mesh>
      );
    }
  }
}
