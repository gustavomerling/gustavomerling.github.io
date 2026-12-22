import { DoubleSide, FrontSide } from 'three';
import { sharedTexture, type TextureKind } from '../materials/textures';
import { useSoftGeometry, type SoftModel } from './softModels';

interface Props {
  model: SoftModel;
  mesh: string;
  color: string;
  at?: [number, number, number];
  rot?: [number, number, number];
  scale?: number | [number, number, number];
  roughness?: number;
  texture?: TextureKind;
  // Thin sheets (curtain, leaf) are seen from both sides.
  thin?: boolean;
}

const NO_RAY = () => null;

// Mesh modeled in Blender, colored here. The E ray goes through it, to the simple piece behind.
export function SoftMesh({ model, mesh, color, at, rot, scale, roughness = 0.95, texture, thin }: Props) {
  const geometry = useSoftGeometry(model, mesh, texture);
  return (
    <mesh geometry={geometry} position={at} rotation={rot} scale={scale} raycast={NO_RAY} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={roughness} map={texture ? sharedTexture(texture) : null} side={thin ? DoubleSide : FrontSide} />
    </mesh>
  );
}
