import { Model } from '../models/Model';
import { SoftMesh } from './SoftMesh';
import type { FootProps } from './types';

const POTS = ['#b9b2a4', '#9b5d43', '#4a5256'];

// Potted plant. `w` is the pot area; the leaves spread about twice as wide.
export function Plant({ w, seed = 0 }: FootProps) {
  return (
    <group scale={w / 0.4}>
      <Model name="pot" colors={{ clay: POTS[seed % POTS.length] }} />
      <group position={[0, 0.34, 0]} rotation={[0, seed * 1.7, 0]} scale={0.7}>
        <SoftMesh model="plant" mesh="PlantStems" color="#6d7f45" />
        <SoftMesh model="plant" mesh="PlantLeaves" color="#4f7044" roughness={0.55} thin />
      </group>
    </group>
  );
}
