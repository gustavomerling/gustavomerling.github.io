import { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import { useGame } from './store';

// Applies the field of view of the graphics options to the camera.
export function FieldOfView() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const fov = useGame((s) => s.graphics.fov);
  useLayoutEffect(() => {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }, [camera, fov]);
  return null;
}
