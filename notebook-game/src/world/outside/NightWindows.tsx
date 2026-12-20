import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MeshStandardMaterial, Texture } from 'three';
import { skyNow } from '../sky/skyState';

// Facade material: dark windows by day, some lit when it gets dark.
export function NightWindows({ color, map, lit }: { color: string; map: Texture; lit: Texture }) {
  const ref = useRef<MeshStandardMaterial>(null);
  useFrame(() => {
    if (ref.current) ref.current.emissiveIntensity = (1 - skyNow.day) * 1.6;
  });
  return <meshStandardMaterial ref={ref} color={color} map={map} emissive="#ffffff" emissiveMap={lit} roughness={0.85} />;
}
