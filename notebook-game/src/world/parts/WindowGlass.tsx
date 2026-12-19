import type { WorldBox } from '../plan/types';

/** Vidro de janela: só brilho frio de dia nublado, sem exterior modelado. */
export function WindowGlass({ boxes }: { boxes: WorldBox[] }) {
  return (
    <>
      {boxes.map((b, i) => (
        <mesh key={i} position={b.center}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color="#9fc4c4" emissive="#b8d8dc" emissiveIntensity={1.1} roughness={0.2} />
        </mesh>
      ))}
    </>
  );
}
