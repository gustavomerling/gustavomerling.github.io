import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// Only what the rig uses from OrbitControls.
type ControlsLike = { target: { set: (x: number, y: number, z: number) => void }; update: () => void };

// Aims the /3d camera at (0, targetY, 0) from `dist`, re-aiming when `id` changes.
export function CameraRig({ id, targetY, dist }: { id: string; targetY: number; dist: number }) {
  const camera = useThree((s) => s.camera);
  const controls = useRef<ControlsLike>(null);

  useEffect(() => {
    camera.position.set(dist * 0.7, targetY + dist * 0.45, dist * 0.85);
    camera.lookAt(0, targetY, 0);
    if (controls.current) {
      controls.current.target.set(0, targetY, 0);
      controls.current.update();
    }
  }, [id, camera, targetY, dist]);

  return (
    <OrbitControls
      ref={(c) => {
        controls.current = c;
      }}
      makeDefault
      enableDamping
      target={[0, targetY, 0]}
    />
  );
}
