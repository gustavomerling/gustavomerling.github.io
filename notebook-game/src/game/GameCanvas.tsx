import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PCFShadowMap } from 'three';
import { PointerLockControls } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { World } from '../world/World';
import { Player } from '../player/Player';
import { Interactor } from '../interaction/Interactor';
import { VhsEffects } from '../fx/VhsEffects';
import { ReadyFlag } from '../fx/ReadyFlag';
import { useGame } from './store';

/** Cena 3D: física, mundo, jogador, interação e pós-processamento. */
export function GameCanvas() {
  const setLocked = useGame((s) => s.setLocked);
  const menuScreen = useGame((s) => s.menuScreen);
  
  return (
    <Canvas
      camera={{ fov: 70, near: 0.05, far: 1000 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false }}
      shadows={{ enabled: true, type: PCFShadowMap }}
    >
      <Suspense fallback={null}>
        <Physics timeStep="vary" gravity={[0, -9.81, 0]}>
          <World />
          <Player />
        </Physics>
        <Interactor />
        <VhsEffects />
        <ReadyFlag />
      </Suspense>
      {!menuScreen && (
        <PointerLockControls onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} />
      )}
    </Canvas>
  );
}
