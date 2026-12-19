import { RoundedBox } from '@react-three/drei';

interface Props {
  at: [number, number, number]; // centro, relativo ao pé do móvel
  size: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  /** Raio das quinas arredondadas (0 = bloco reto). */
  radius?: number;
  rot?: [number, number, number];
}

/** Bloco básico de qualquer móvel, com sombra. Com `radius`, as quinas ficam arredondadas. */
export function Part({ at, size, color, roughness = 0.8, metalness = 0, emissive, emissiveIntensity = 0.6, radius = 0, rot }: Props) {
  const mat = (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      emissive={emissive ?? '#000000'}
      emissiveIntensity={emissive ? emissiveIntensity : 0}
    />
  );
  const r = Math.min(radius, Math.min(...size) / 2 - 1e-4);
  if (r > 0.001) {
    return (
      <RoundedBox args={size} radius={r} smoothness={2} position={at} rotation={rot} castShadow receiveShadow>
        {mat}
      </RoundedBox>
    );
  }
  return (
    <mesh position={at} rotation={rot} castShadow receiveShadow>
      <boxGeometry args={size} />
      {mat}
    </mesh>
  );
}
