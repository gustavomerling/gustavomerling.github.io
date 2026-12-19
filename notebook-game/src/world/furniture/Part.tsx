interface Props {
  at: [number, number, number]; // centro, relativo ao pé do móvel
  size: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
}

/** Bloco básico de qualquer móvel. */
export function Part({ at, size, color, roughness = 0.8, metalness = 0, emissive }: Props) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        emissive={emissive ?? '#000000'}
        emissiveIntensity={emissive ? 0.6 : 0}
      />
    </mesh>
  );
}
