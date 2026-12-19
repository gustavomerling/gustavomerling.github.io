interface Props {
  position: [number, number, number]; // ponto no teto
  intensity?: number;
}

/** Luminária de teto: placa acesa + luz pontual fria. */
export function CeilingLight({ position, intensity = 3 }: Props) {
  const [x, y, z] = position;
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[0.5, 0.03, 0.5]} />
        <meshStandardMaterial color="#ffffff" emissive="#e8f0ff" emissiveIntensity={2} />
      </mesh>
      <pointLight position={[0, -0.25, 0]} intensity={intensity} distance={9} decay={1.6} color="#dfe8ff" />
    </group>
  );
}
