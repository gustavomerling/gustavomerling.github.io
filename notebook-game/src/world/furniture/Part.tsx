import { RoundedBox } from '@react-three/drei';

interface Props {
  at: [number, number, number]; // center, relative to the furniture foot
  size: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  /** Radius of the rounded corners (0 = straight block). */
  radius?: number;
  rot?: [number, number, number];
}

// Basic block of any furniture, with shadow. With `radius`, corners get rounded.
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
