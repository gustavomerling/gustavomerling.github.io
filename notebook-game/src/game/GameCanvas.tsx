import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PCFShadowMap } from 'three';
import { PointerLockControls } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { World } from '../world/World';
import { SeatedPerf } from '../world/SeatedPerf';
import { Player } from '../player/Player';
import { Interactor } from '../interaction/Interactor';
import { VhsEffects } from '../fx/VhsEffects';
import { ReadyFlag } from '../fx/ReadyFlag';
import { FieldOfView } from './FieldOfView';
import { pixelRatio } from './graphics';
import { useGame } from './store';

// 3D scene: physics, world, player, interaction and post-processing.
export function GameCanvas() {
  const setLocked = useGame((s) => s.setLocked);
  const menuScreen = useGame((s) => s.menuScreen);
  const resolution = useGame((s) => s.graphics.resolution);
  // With the phone or the note open the mouse is theirs: the view stays still.
  const looking = useGame((s) => !s.modal);

  return (
    <Canvas
      camera={{ fov: 70, near: 0.05, far: 1000 }}
      dpr={pixelRatio(resolution)}
      gl={{ antialias: false }}
      shadows={{ enabled: true, type: PCFShadowMap }}
    >
      <Suspense fallback={null}>
        <Physics timeStep="vary" gravity={[0, -9.81, 0]}>
          <World />
          <Player />
        </Physics>
        <SeatedPerf />
        <FieldOfView />
        <Interactor />
        <VhsEffects />
        <ReadyFlag />
      </Suspense>
      {!menuScreen && (
        <PointerLockControls pointerSpeed={looking ? 1 : 0} onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} />
      )}
    </Canvas>
  );
}
