import { Model } from '../models/Model';
import { SoftMesh } from './SoftMesh';
import type { FootProps } from './types';

// Wide single bed, upholstered headboard on the smaller z side: draped duvet and pillows over the frame.
export function Bed({ w, d }: FootProps) {
  return (
    <group scale={[w / 1.4, 1, d / 1.9]}>
      <Model name="bedFrame" />
      <SoftMesh model="bed" mesh="Duvet" color="#61768c" texture="fabric" />
      {[-0.32, 0.32].map((x) => (
        <SoftMesh key={x} model="bed" mesh="Pillow" at={[x, 0.545, -0.67]} rot={[0.12, x * 0.25, 0]} color="#f3f1ec" texture="fabric" />
      ))}
    </group>
  );
}
