import { useMemo } from 'react';
import { BUILDING_MASS, COLUMNS, ROOF } from './layout';
import { facadeTexture } from '../materials/textures';
import { NightWindows } from './NightWindows';
import { Slab } from '../parts/Slab';

const FACADE = '#cfc6b6';

// The rest of the building (floors not visited) and the ground floor pillars.
export function BuildingShell() {
  return (
    <>
      {BUILDING_MASS.map((b, i) => (
        <MassBox key={i} center={b.center} size={b.size} seed={i + 3} />
      ))}
      {COLUMNS.map(([x, z], i) => (
        <mesh key={i} position={[x, 1.4, z]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 2.8, 0.4]} />
          <meshStandardMaterial color="#bdb5a6" roughness={0.9} />
        </mesh>
      ))}
      <Slab box={ROOF} color="#6d6a65" roughness={0.95} collide={false} />
    </>
  );
}

function MassBox({ center, size, seed }: { center: [number, number, number]; size: [number, number, number]; seed: number }) {
  const map = useMemo(() => facadeTexture(false, Math.max(size[0], size[2]), size[1], seed), [size, seed]);
  const lit = useMemo(() => facadeTexture(true, Math.max(size[0], size[2]), size[1], seed), [size, seed]);
  return (
    <mesh position={center} castShadow receiveShadow>
      <boxGeometry args={size} />
      <NightWindows color={FACADE} map={map} lit={lit} />
    </mesh>
  );
}
