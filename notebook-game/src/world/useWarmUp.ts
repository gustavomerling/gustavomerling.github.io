import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { Object3D } from 'three';

const FRAMES = 4;

/**
 * The first frames draw the whole world, even behind the camera: every shader, texture and model goes to the graphics card
 * now, under the menu, and not in the middle of the game when a door opens. Returns whether that is still going on.
 */
export function useWarmUp() {
  const scene = useThree((s) => s.scene);
  const frame = useRef(0);
  const freed = useRef<Object3D[]>([]);

  useFrame(() => {
    if (frame.current > FRAMES) return;
    frame.current++;
    if (frame.current === FRAMES - 1) {
      scene.traverse((o) => {
        if (!o.frustumCulled) return;
        o.frustumCulled = false;
        freed.current.push(o);
      });
    } else if (frame.current === FRAMES) {
      for (const o of freed.current) o.frustumCulled = true;
      freed.current = [];
    }
  });

  return () => frame.current < FRAMES;
}
