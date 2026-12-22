import { useMemo } from 'react';
import { BoxGeometry } from 'three';
import type { WorldBox } from '../plan/types';
import { boxUv } from '../materials/boxUv';
import { sharedTexture, tileMeters, type TextureKind } from '../materials/textures';

interface Props {
  box: WorldBox;
  color: string;
  roughness: number;
  texture?: TextureKind;
}

// World box whose texture follows world coordinates: neighbor pieces of a wall match without a seam.
export function TexturedBox({ box, color, roughness, texture }: Props) {
  const geo = useMemo(() => {
    const g = new BoxGeometry(...box.size);
    return texture ? boxUv(g, tileMeters(texture), undefined, box.center) : g;
  }, [box, texture]);
  return (
    <mesh geometry={geo} position={box.center} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={roughness} map={texture ? sharedTexture(texture) : null} />
    </mesh>
  );
}
