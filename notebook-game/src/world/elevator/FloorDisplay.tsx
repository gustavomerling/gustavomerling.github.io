import { displayTexture } from '../materials/signs';
import { Part } from '../furniture/Part';
import { useShownFloor } from './useShownFloor';

interface Props {
  position: [number, number, number];
  rotationY: number;
  width?: number;
}

// Lit display with the current floor of the cabin. Looks at local +z.
export function FloorDisplay({ position, rotationY, width = 0.26 }: Props) {
  const { label, dir } = useShownFloor();
  const h = width / 2;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Part at={[0, 0, 0.008]} size={[width + 0.04, h + 0.04, 0.016]} color="#1b1c1e" metalness={0.5} roughness={0.35} radius={0.005} />
      <mesh position={[0, 0, 0.0175]}>
        <planeGeometry args={[width, h]} />
        <meshBasicMaterial map={displayTexture(label, dir)} />
      </mesh>
    </group>
  );
}
