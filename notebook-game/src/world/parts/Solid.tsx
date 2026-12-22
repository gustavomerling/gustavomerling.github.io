import { RigidBody } from '@react-three/rapier';
import type { WorldBox } from '../plan/types';
import type { TextureKind } from '../materials/textures';
import { TexturedBox } from './TexturedBox';

interface Props {
  boxes: WorldBox[];
  color: string;
  roughness?: number;
  collide?: boolean;
  texture?: TextureKind;
}

// Fixed boxes with collision (walls, floors). One collision cuboid per box.
export function Solid({ boxes, color, roughness = 0.9, collide = true, texture }: Props) {
  const meshes = boxes.map((b, i) => <TexturedBox key={i} box={b} color={color} roughness={roughness} texture={texture} />);
  return collide ? <RigidBody type="fixed" colliders="cuboid">{meshes}</RigidBody> : <>{meshes}</>;
}
