import { Cyl } from './Cyl';
import { SoftMesh } from './SoftMesh';
import type { FootProps } from './types';

const SEAT = ['#5f6d5c', '#6f7d6b'];

// Armchair modeled in Blender (0.78 m), on wooden feet.
export function Armchair({ w }: FootProps) {
  const k = w / 0.8;
  return (
    <group scale={k}>
      {[-1, 1].map((x) => [-1, 1].map((z) => (
        <Cyl key={`${x}${z}`} at={[x * 0.3, 0.075, z * 0.28]} r={[0.022, 0.014, 0.15]} color="#4a3526" />
      )))}
      <SoftMesh model="armchair" mesh="ArmchairFrame" color={SEAT[0]} texture="fabric" />
      <SoftMesh model="armchair" mesh="ArmchairSeat" at={[0, 0.4, 0.09]} color={SEAT[1]} texture="fabric" />
      <SoftMesh model="armchair" mesh="ArmchairBack" at={[0, 0.65, -0.17]} rot={[(80 * Math.PI) / 180, 0, 0]} color={SEAT[1]} texture="fabric" />
    </group>
  );
}
