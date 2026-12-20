import { useMemo } from 'react';
import { CITY } from './layout';
import { facadeTexture } from '../materials/textures';
import { NightWindows } from './NightWindows';

// Buildings in the distance, with windows that light up at night.
export function City() {
  return (
    <>
      {CITY.map(([x, z, w, d, h, color], i) => (
        <Building key={i} pos={[x, h / 2, z]} size={[w, h, d]} color={color} seed={i + 11} />
      ))}
    </>
  );
}

function Building({ pos, size, color, seed }: { pos: [number, number, number]; size: [number, number, number]; color: string; seed: number }) {
  const map = useMemo(() => facadeTexture(false, Math.max(size[0], size[2]), size[1], seed), [size, seed]);
  const lit = useMemo(() => facadeTexture(true, Math.max(size[0], size[2]), size[1], seed), [size, seed]);
  return (
    <group position={pos}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <NightWindows color={color} map={map} lit={lit} />
      </mesh>
      <mesh position={[0, size[1] / 2 + 0.4, 0]} castShadow>
        <boxGeometry args={[size[0] * 0.3, 0.8, size[2] * 0.3]} />
        <meshStandardMaterial color="#6d6a64" roughness={0.9} />
      </mesh>
    </group>
  );
}
