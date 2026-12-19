import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Object3D, Vector3, type SpotLight } from 'three';
import { PLAYER_LAYER } from '../../game/constants';
import { playerBridge } from '../../player/playerBridge';

interface Props {
  position: [number, number, number]; // ponto no teto
  intensity?: number;
}

/** Até onde o jogador precisa estar para a sombra desta luz ser refeita a cada quadro. */
const SHADOW_RANGE = 8;

/** Luminária de teto: cúpula acesa + spot para baixo, com sombra (refeita só com o jogador por perto). */
export function CeilingLight({ position, intensity = 5 }: Props) {
  const [x, y, z] = position;
  const light = useRef<SpotLight>(null);
  const target = useMemo(() => new Object3D(), []);
  const at = useMemo(() => new Vector3(x, y, z), [x, y, z]);

  useLayoutEffect(() => {
    const l = light.current;
    if (!l) return;
    l.target = target;
    l.shadow.autoUpdate = false;
    l.shadow.needsUpdate = true;
    l.shadow.camera.layers.enable(PLAYER_LAYER);
  }, [target]);

  useFrame(() => {
    const l = light.current;
    if (l && playerBridge.pos.distanceTo(at) < SHADOW_RANGE) l.shadow.needsUpdate = true;
  });

  return (
    <group position={[x, y, z]}>
      <mesh position={[0, -0.035, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.07, 28]} />
        <meshStandardMaterial color="#ffffff" emissive="#fff3df" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0, -0.005, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.012, 28]} />
        <meshStandardMaterial color="#d4d4d0" metalness={0.5} roughness={0.4} />
      </mesh>
      <spotLight
        ref={light}
        position={[0, -0.09, 0]}
        angle={1.25}
        penumbra={0.8}
        intensity={intensity}
        distance={10}
        decay={1.4}
        color="#ffeedd"
        castShadow
        shadow-mapSize={[512, 512]}
        // sem bias e com near longe da lâmpada: senão a luz do cômodo vizinho vaza nas quinas das paredes
        shadow-bias={0}
        shadow-normalBias={0.01}
        shadow-camera-near={0.25}
        shadow-camera-far={10}
      />
      <primitive object={target} position={[0.001, -2, 0]} />
    </group>
  );
}
