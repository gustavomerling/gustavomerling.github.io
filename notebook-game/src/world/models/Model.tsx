import { slotMaterial, slotOf } from './slotMaterials';
import { useModelParts, type ModelName } from './registry';

interface Props {
  name: ModelName;
  // Colors that replace the palette, by slot.
  colors?: Record<string, string>;
  at?: [number, number, number];
  rot?: [number, number, number];
  scale?: number | [number, number, number];
  // false = the E ray goes through it (street, decoration out of reach).
  ray?: boolean;
}

const NO_RAY = { raycast: () => null };

// A Blender model: one mesh per material slot. Glass casts no shadow.
export function Model({ name, colors, at, rot, scale, ray = true }: Props) {
  const parts = useModelParts(name);
  return (
    <group position={at} rotation={rot} scale={scale}>
      {parts.map(({ slot, geometry }) => (
        <mesh key={slot} geometry={geometry} material={slotMaterial(slot, colors?.[slot])} castShadow={!slotOf(slot).opacity} receiveShadow {...(ray ? null : NO_RAY)} />
      ))}
    </group>
  );
}
