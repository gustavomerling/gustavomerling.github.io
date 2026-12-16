import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { CuboidCollider, Physics, RigidBody } from '@react-three/rapier'
import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
  type DirectionalLight,
} from 'three'
import {
  BACKGROUND_COLOR,
  CAMERA,
  FLOOR,
  GRAVITY,
  LIGHTS,
} from '../game/constants'

const PANEL_TEXTURE_SIZE = 256

function createFloorTexture(): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = PANEL_TEXTURE_SIZE
  canvas.height = PANEL_TEXTURE_SIZE
  const context = canvas.getContext('2d')
  if (context) {
    context.fillStyle = FLOOR.color
    context.fillRect(0, 0, PANEL_TEXTURE_SIZE, PANEL_TEXTURE_SIZE)

    // Each tile draws half of the seam on every edge; adjacent tiles complete it.
    const seamPx = (FLOOR.seamWidth / FLOOR.panelSize) * PANEL_TEXTURE_SIZE
    const edge = Math.max(1, Math.round(seamPx / 2))
    context.fillStyle = FLOOR.seamColor
    context.fillRect(0, 0, PANEL_TEXTURE_SIZE, edge)
    context.fillRect(0, PANEL_TEXTURE_SIZE - edge, PANEL_TEXTURE_SIZE, edge)
    context.fillRect(0, 0, edge, PANEL_TEXTURE_SIZE)
    context.fillRect(PANEL_TEXTURE_SIZE - edge, 0, edge, PANEL_TEXTURE_SIZE)
  }

  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(FLOOR.width / FLOOR.panelSize, FLOOR.depth / FLOOR.panelSize)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function Lights() {
  const keyRef = useRef<DirectionalLight>(null)

  useLayoutEffect(() => {
    const key = keyRef.current
    if (!key) return
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.camera.left = -12
    key.shadow.camera.right = 12
    key.shadow.camera.top = 12
    key.shadow.camera.bottom = -12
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

function StaticFloor() {
  const halfWidth = FLOOR.width / 2
  const halfDepth = FLOOR.depth / 2
  const halfThickness = FLOOR.thickness / 2
  const floorTexture = useMemo(() => createFloorTexture(), [])

  useEffect(() => () => floorTexture.dispose(), [floorTexture])

  return (
    <RigidBody
      type="fixed"
      colliders={false}
      position={[0, -halfThickness, 0]}
    >
      <CuboidCollider args={[halfWidth, halfThickness, halfDepth]} />
      <mesh receiveShadow>
        <boxGeometry args={[FLOOR.width, FLOOR.thickness, FLOOR.depth]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={FLOOR.roughness}
          metalness={FLOOR.metalness}
        />
      </mesh>
    </RigidBody>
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
          <StaticFloor />
        </Physics>
      </Suspense>
    </Canvas>
  )
}
