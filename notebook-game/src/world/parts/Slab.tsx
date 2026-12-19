import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import type { WorldBox } from '../plan/types';
import { surfaceTexture, type TextureKind } from '../materials/textures';

interface Props {
  box: WorldBox;
  color: string;
  collide?: boolean;
  roughness?: number;
  texture?: TextureKind;
}

/** Piso ou teto: uma laje. Com `texture`, o topo recebe a textura na escala real. */
export function Slab({ box, color, collide = true, roughness = 0.85, texture }: Props) {
  const map = useMemo(() => (texture ? surfaceTexture(texture, box.size[0], box.size[2]) : null), [texture, box]);
  const mesh = (
    <mesh position={box.center} receiveShadow castShadow>
      <boxGeometry args={box.size} />
      <meshStandardMaterial color={color} roughness={roughness} map={map} />
    </mesh>
  );
  return collide ? <RigidBody type="fixed" colliders="cuboid">{mesh}</RigidBody> : mesh;
}
