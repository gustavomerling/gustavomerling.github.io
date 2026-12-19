interface Props {
  at: [number, number, number];
  /** Raio em cima, raio embaixo, altura. */
  r: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  rot?: [number, number, number];
  segments?: number;
  emissive?: string;
}

/** Cilindro (pernas, canos, bacias), com sombra. */
export function Cyl({ at, r, color, roughness = 0.6, metalness = 0, rot, segments = 16, emissive }: Props) {
  return (
    <mesh position={at} rotation={rot} castShadow receiveShadow>
      <cylinderGeometry args={[r[0], r[1], r[2], segments]} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} emissive={emissive ?? '#000000'} emissiveIntensity={emissive ? 1 : 0} />
    </mesh>
  );
}
