import { Suspense, useLayoutEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import type { DirectionalLight } from 'three'
import {
  BACKGROUND_COLOR,
  CAMERA,
  GRAVITY,
  LIGHTS,
} from '../game/constants'
import { ChamberMeshes } from './ChamberMeshes'

function Lights() {
  const keyRef = useRef<DirectionalLight>(null)

  useLayoutEffect(() => {
    const key = keyRef.current
    if (!key) return
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.camera.left = -14
    key.shadow.camera.right = 14
    key.shadow.camera.top = 14
    key.shadow.camera.bottom = -14
    key.shadow.camera.near = 0.5
    key.shadow.camera.far = 40
    key.shadow.bias = -0.0005
    key.shadow.normalBias = 0.02
    key.shadow.camera.updateProjectionMatrix()
  }, [])

  return (
    <>
      <hemisphereLight
        color={LIGHTS.skyColor}
        groundColor={LIGHTS.groundColor}
        intensity={LIGHTS.hemisphereIntensity}
      />
      <directionalLight
        ref={keyRef}
        color={LIGHTS.keyColor}
        intensity={LIGHTS.keyIntensity}
        position={LIGHTS.keyPosition}
        castShadow
      />
      <directionalLight
        color={LIGHTS.fillColor}
        intensity={LIGHTS.fillIntensity}
        position={LIGHTS.fillPosition}
      />
      <pointLight
        color={LIGHTS.accentColor}
        intensity={LIGHTS.accentIntensity}
        distance={LIGHTS.accentDistance}
        decay={2}
        position={LIGHTS.accentPosition}
      />
    </>
  )
}

export function GameCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{
        fov: CAMERA.fov,
        near: CAMERA.near,
        far: CAMERA.far,
        position: CAMERA.position,
      }}
      onCreated={({ camera }) => {
        camera.lookAt(...CAMERA.target)
      }}
    >
      <color attach="background" args={[BACKGROUND_COLOR]} />
      <fog attach="fog" args={[BACKGROUND_COLOR, 16, 38]} />
      <Lights />
      <Suspense fallback={null}>
        <Physics gravity={GRAVITY}>
          <ChamberMeshes />
        </Physics>
      </Suspense>
    </Canvas>
  )
}
