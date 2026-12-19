import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MeshStandardMaterial, PointLight } from 'three';
import { LAMPS } from './layout';
import { skyNow } from '../sky/skyState';

/** Postes da rua: acendem quando escurece. */
export function StreetLamps() {
  return (
    <>
      {LAMPS.map(([x, z, dir], i) => (
        <Lamp key={i} x={x} z={z} dir={dir} />
      ))}
    </>
  );
}

function Lamp({ x, z, dir }: { x: number; z: number; dir: number }) {
  const light = useRef<PointLight>(null);
  const bulb = useRef<MeshStandardMaterial>(null);
  useFrame(() => {
    const on = Math.max(0, 1 - skyNow.day * 1.6);
    if (light.current) {
      light.current.intensity = on * 14;
      light.current.visible = on > 0.01;
    }
    if (bulb.current) bulb.current.emissiveIntensity = 0.1 + on * 3;
  });
  const arm = 1.1 * dir;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 2.6, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 5.2, 10]} />
        <meshStandardMaterial color="#3a3d40" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[arm / 2, 5.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, Math.abs(arm), 8]} />
        <meshStandardMaterial color="#3a3d40" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[arm, 5.08, 0]}>
        <boxGeometry args={[0.45, 0.1, 0.22]} />
        <meshStandardMaterial ref={bulb} color="#fff1c9" emissive="#ffcf80" />
      </mesh>
      <pointLight ref={light} position={[arm, 4.9, 0]} distance={16} decay={1.6} color="#ffc977" />
    </group>
  );
}
