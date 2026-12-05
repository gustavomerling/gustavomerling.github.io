import { KeyboardControls, PointerLockControls, Stats } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense } from 'react'
import { keyMap } from '../game/controls'
import { useGame } from '../game/store'
import { hasUrlParam } from '../game/url'
import type { Level } from '../world/level'
import { CombatSystem } from './CombatSystem'
import { GateMeshes } from './GateMeshes'
import { LevelLights } from './LevelLights'
import { LevelMesh } from './LevelMesh'
import { PlayerController } from './PlayerController'
import { PortalMesh } from './PortalMesh'
import { ShieldMesh } from './ShieldMesh'

/** `?debug` na URL desenha os colisores do Rapier (lido a cada montagem: a rota pode mudar sem recarregar). */
const debugPhysics = () => hasUrlParam('debug')

/** O nível chega pronto (gerado uma vez por seed na página): desenho, combate, portões e minimapa usam os mesmos dados. */
export function GameCanvas({ level }: { level: Level }) {
  const seed = useGame((s) => s.seed)
  // Run encerrada (morte ou vitória) ou loja aberta: o mundo congela mesmo antes do pointer lock soltar (a troca é assíncrona).
  const running = useGame((s) => s.playing && !s.death && !s.victory && !s.shopOpen)
  const setPlaying = useGame((s) => s.setPlaying)
  return (
    <KeyboardControls map={keyMap}>
      <Canvas camera={{ fov: 75, position: [level.spawn.x, 1.7, level.spawn.z] }} dpr={[1, 2]}>
        <LevelLights key={`luz${seed}`} lights={level.lights} />
        {/* Passo variável: um passo por frame, câmera sem tremor em monitor de 144 Hz. */}
        <Suspense fallback={null}>
          <Physics timeStep="vary" paused={!running} debug={debugPhysics()}>
            <LevelMesh key={`l${seed}`} level={level} />
            <PlayerController key={`j${seed}`} spawn={level.spawn} />
            <GateMeshes key={`g${seed}`} level={level} />
            <CombatSystem key={`c${seed}`} level={level} seed={seed} />
          </Physics>
        </Suspense>
        <PortalMesh key={`p${seed}`} level={level} />
        <ShieldMesh />
        <PointerLockControls selector="#start" onLock={() => setPlaying(true)} onUnlock={() => setPlaying(false)} />
        {import.meta.env.DEV && <Stats />}
      </Canvas>
    </KeyboardControls>
  )
}
