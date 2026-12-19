import { forwardRef } from 'react';
import type { Mesh } from 'three';

interface Props {
  center: [number, number, number];
  size: [number, number, number];
}

/** Caixa invisível que só serve de alvo para o raio do E (ex.: a cama inteira). */
export const Hotspot = forwardRef<Mesh, Props>(function Hotspot({ center, size }, ref) {
  return (
    <mesh ref={ref} position={center}>
      <boxGeometry args={size} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
});
