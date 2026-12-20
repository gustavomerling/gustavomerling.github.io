import { forwardRef } from 'react';
import type { Mesh } from 'three';

interface Props {
  center: [number, number, number];
  size: [number, number, number];
}

// Invisible box that only serves as a target for the E ray (e.g.: the whole bed).
export const Hotspot = forwardRef<Mesh, Props>(function Hotspot({ center, size }, ref) {
  return (
    <mesh ref={ref} position={center}>
      <boxGeometry args={size} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
});
