import { useRef } from 'react';
import type { Mesh } from 'three';
import { playSound } from '../../audio/playSound';
import { useInteractable } from '../../interaction/useInteractable';

interface Props {
  position: [number, number, number];
  rotationY?: number;
  label: string;
  lit: boolean;
  onPress: () => void;
}

// It lights up: never joined with the pieces around.
const LIVE = { live: true };

// Wall button (call on the floor or cabin panel). Lights up when active.
export function CallButton({ position, rotationY = 0, label, lit, onPress }: Props) {
  const btn = useRef<Mesh>(null);
  useInteractable(btn, {
    label: () => label,
    use: () => {
      playSound('button');
      onPress();
    },
  });
  return (
    <group position={position} rotation={[0, rotationY, 0]} userData={LIVE}>
      <mesh>
        <boxGeometry args={[0.12, 0.18, 0.015]} />
        <meshStandardMaterial color="#9da3a6" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={btn} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.015, 20]} />
        <meshStandardMaterial
          color={lit ? '#ffd27a' : '#e8e8e8'}
          emissive={lit ? '#ffb43a' : '#000000'}
          emissiveIntensity={lit ? 2 : 0}
        />
      </mesh>
    </group>
  );
}
