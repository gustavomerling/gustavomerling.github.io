import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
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
  return (
    <Canvas camera={{ fov: 70, near: 0.05, far: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
      <Suspense fallback={null}>
        <Physics timeStep="vary" gravity={[0, -9.81, 0]}>
          <World />
          <Player />
        </Physics>
        <Interactor />
        <VhsEffects />
        <ReadyFlag />
      </Suspense>
      <PointerLockControls onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} />
    </Canvas>
  );
}
