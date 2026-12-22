import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { BoxGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { boxUv, longestAxis } from '../materials/boxUv';
import { sharedTexture, tileMeters, type TextureKind } from '../materials/textures';

interface Props {
  at: [number, number, number]; // center, relative to the furniture foot
  size: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  /** Radius of the rounded corners (0 = straight block). */
  radius?: number;
  rot?: [number, number, number];
  /** Texture at real scale, tinted by `color`. Wood grain follows the longest side. */
  texture?: TextureKind;
}

// Basic block of any furniture, with shadow. With `radius`, corners get rounded.
export function Part({ at, size, color, roughness = 0.8, metalness = 0, emissive, emissiveIntensity = 0.6, radius = 0, rot, texture }: Props) {
  const [sx, sy, sz] = size;
  const r = Math.min(radius, Math.min(sx, sy, sz) / 2 - 1e-4);
  const textured = useMemo(() => {
    if (!texture) return null;
    const geo = r > 0.001 ? new RoundedBoxGeometry(sx, sy, sz, 2, r) : new BoxGeometry(sx, sy, sz);
    return boxUv(geo, tileMeters(texture), longestAxis([sx, sy, sz]));
  }, [texture, sx, sy, sz, r]);
  const mat = (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      map={texture ? sharedTexture(texture) : null}
      emissive={emissive ?? '#000000'}
      emissiveIntensity={emissive ? emissiveIntensity : 0}
    />
  );
  if (textured) {
    return (
      <mesh geometry={textured} position={at} rotation={rot} castShadow receiveShadow>
        {mat}
      </mesh>
    );
  }
  if (r > 0.001) {
    return (
      <RoundedBox args={size} radius={r} smoothness={2} position={at} rotation={rot} castShadow receiveShadow>
        {mat}
      </RoundedBox>
    );
  }
  return (
    <mesh position={at} rotation={rot} castShadow receiveShadow>
      <boxGeometry args={size} />
      {mat}
    </mesh>
  );
}
