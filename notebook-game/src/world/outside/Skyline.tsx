import { useMemo } from 'react';
import { facadeTexture } from '../materials/textures';
import { NightWindows } from './NightWindows';
import { SKYLINE } from './streetPlan';

// Towers in the distance, behind the modeled buildings.
export function Skyline() {
  return (
    <>
      {SKYLINE.map(([x, z, w, d, h, color], i) => (
        <Tower key={i} pos={[x, h / 2, z]} w={w} d={d} h={h} color={color} seed={i + 11} />
      ))}
    </>
  );
}

function Tower({ pos, w, d, h, color, seed }: { pos: [number, number, number]; w: number; d: number; h: number; color: string; seed: number }) {
  const map = useMemo(() => facadeTexture(false, Math.max(w, d), h, seed), [w, d, h, seed]);
  const lit = useMemo(() => facadeTexture(true, Math.max(w, d), h, seed), [w, d, h, seed]);
  return (
    <mesh position={pos}>
      <boxGeometry args={[w, h, d]} />
      <NightWindows color={color} map={map} lit={lit} />
    </mesh>
  );
}
