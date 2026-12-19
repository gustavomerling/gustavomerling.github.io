import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, MeshBasicMaterial } from 'three';
import { skyNow } from './skyState';

/** Lua: um disco claro no céu do leste-norte, que aparece quando escurece. */
export function Moon() {
  const ref = useRef<Mesh>(null);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const night = 1 - skyNow.day;
    m.visible = night > 0.05;
    (m.material as MeshBasicMaterial).opacity = night;
  });
  return (
    <mesh ref={ref} position={[150, 160, -260]} userData={{ noRay: true }}>
      <sphereGeometry args={[9, 24, 16]} />
      <meshBasicMaterial color="#e9ecf2" transparent fog={false} />
    </mesh>
  );
}
