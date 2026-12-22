import '../world/light/skipDarkLights';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PCFShadowMap } from 'three';
import { Physics } from '@react-three/rapier';
import { World } from '../world/World';
import { SceneDirector } from '../world/SceneDirector';
import { SoundDirector } from '../audio/SoundDirector';
import { Player } from '../player/Player';
import { Interactor } from '../interaction/Interactor';
import { VhsEffects } from '../fx/VhsEffects';
import { ReadyFlag } from '../fx/ReadyFlag';
import { FieldOfView } from './FieldOfView';
import { MouseLook } from './MouseLook';
import { pixelRatio } from './graphics';
import { useGame } from './store';

// 3D scene: physics, world, player, interaction and post-processing.
export function GameCanvas() {
  const resolution = useGame((s) => s.graphics.resolution);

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
        <FieldOfView />
        <SceneDirector />
        <SoundDirector />
        <Interactor />
        <VhsEffects />
        <ReadyFlag />
      </Suspense>
      <MouseLook />
    </Canvas>
  );
}
