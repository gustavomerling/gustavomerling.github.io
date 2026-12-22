import { signTexture } from '../materials/signs';
import { Model } from '../models/Model';
import type { FootProps } from './types';

// Fire extinguisher on its bracket, with the sign above.
export function Extinguisher({ d }: FootProps) {
  return (
    <>
      <Model name="extinguisher" />
      <mesh position={[0, 0.95, -d / 2 + 0.004]}>
        <planeGeometry args={[0.2, 0.2]} />
        <meshStandardMaterial map={signTexture('FIRE', { ink: '#ffffff', back: '#a82420', ratio: 1, font: '800 {px}px Arial, sans-serif' })} roughness={0.6} />
      </mesh>
    </>
  );
}
