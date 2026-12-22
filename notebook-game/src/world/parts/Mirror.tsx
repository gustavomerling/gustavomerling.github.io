import { useEffect, useMemo } from 'react';
import { PlaneGeometry, type Camera } from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { PLAYER_LAYER } from '../../game/constants';
import { useGame } from '../../game/store';

interface Props {
  /** Width and height of the glass. */
  size: [number, number];
  position: [number, number, number];
  /** The mirror looks at local +z; rotate to turn. */
  rotationY?: number;
  frame?: string;
}

// The glass changes with the graphics option: never joined with the pieces around.
const LIVE = { live: true };

/** Real mirror: reflects the scene, including the player body (PLAYER_LAYER). Inside a `Zone` it costs nothing while out of sight. */
export function Mirror({ size: [w, h], position, rotationY = 0, frame = '#6b7073' }: Props) {
  const mirrors = useGame((s) => s.graphics.mirrors);
  const mirror = useMemo(() => {
    const res = 768;
    const r = new Reflector(new PlaneGeometry(w, h), {
      textureWidth: res,
      textureHeight: Math.round((res * h) / w),
      color: 0xc4c8ca,
      clipBias: 0.003,
      multisample: 0,
    });
    // the reflection camera also sees the player body
    const base = r.getReflectionCamera.bind(r);
    r.getReflectionCamera = (cam: Camera) => {
      const c = base(cam);
      c.layers.enable(PLAYER_LAYER);
      return c;
    };
    return r;
  }, [w, h]);

  useEffect(() => () => mirror.dispose(), [mirror]);

  return (
    <group position={position} rotation={[0, rotationY, 0]} userData={LIVE}>
      <mesh position={[0, 0, -0.006]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.04, h + 0.04, 0.01]} />
        <meshStandardMaterial color={frame} metalness={0.6} roughness={0.35} />
      </mesh>
      {!mirrors && (
        <mesh position={[0, 0, 0.0005]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial color="#9aa6ab" metalness={0.2} roughness={0.25} />
        </mesh>
      )}
      <primitive object={mirror} visible={mirrors} position={[0, 0, 0.0005]} />
    </group>
  );
}
