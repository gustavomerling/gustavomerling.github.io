import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { PlaneGeometry, Vector3, type Camera } from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { PLAYER_LAYER } from '../../game/constants';

interface Props {
  /** Largura e altura do vidro. */
  size: [number, number];
  position: [number, number, number];
  /** O espelho olha para +z local; gire para virar. */
  rotationY?: number;
  /** Só reflete com a câmera mais perto que isto (cada espelho redesenha a cena). */
  range?: number;
  frame?: string;
}

const pos = new Vector3();

/** Espelho de verdade: reflete a cena, inclusive o corpo do jogador (camada PLAYER_LAYER). */
export function Mirror({ size: [w, h], position, rotationY = 0, range = 6, frame = '#6b7073' }: Props) {
  const mirror = useMemo(() => {
    const res = 768;
    const r = new Reflector(new PlaneGeometry(w, h), {
      textureWidth: res,
      textureHeight: Math.round((res * h) / w),
      color: 0xc4c8ca,
      clipBias: 0.003,
      multisample: 0,
    });
    // a câmera do reflexo também enxerga o corpo do jogador
    const base = r.getReflectionCamera.bind(r);
    r.getReflectionCamera = (cam: Camera) => {
      const c = base(cam);
      c.layers.enable(PLAYER_LAYER);
      return c;
    };
    return r;
  }, [w, h]);

  useEffect(() => () => mirror.dispose(), [mirror]);

  useFrame(({ camera }) => {
    mirror.getWorldPosition(pos);
    mirror.visible = pos.distanceTo(camera.position) < range;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, -0.006]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.04, h + 0.04, 0.01]} />
        <meshStandardMaterial color={frame} metalness={0.6} roughness={0.35} />
      </mesh>
      <primitive object={mirror} position={[0, 0, 0.0005]} />
    </group>
  );
}
