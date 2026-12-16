import { Fragment, useEffect, useMemo } from 'react'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import {
  BoxGeometry,
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three'
import { CHAMBER_01, type ChamberBoxKind, type Vec3 } from '../chamber/chamber01'
import { PANEL, PANEL_STYLES } from '../game/constants'

// BoxGeometry face order: +x, -x, +y, -y, +z, -z. Each face uses UVs 0..1;
// we scale them by the face size so the panel texture tiles every PANEL.size
// meters uniformly on every surface regardless of box dimensions.
function createPanelBoxGeometry(size: Vec3, panelSize: number): BoxGeometry {
  const geometry = new BoxGeometry(size[0], size[1], size[2])
  const uv = geometry.getAttribute('uv')
  const faceSize: readonly (readonly [number, number])[] = [
    [size[2], size[1]],
    [size[2], size[1]],
    [size[0], size[2]],
    [size[0], size[2]],
    [size[0], size[1]],
    [size[0], size[1]],
  ]

  for (let face = 0; face < 6; face++) {
    const [uSize, vSize] = faceSize[face]
    for (let corner = 0; corner < 4; corner++) {
      const index = face * 4 + corner
      uv.setXY(index, (uv.getX(index) * uSize) / panelSize, (uv.getY(index) * vSize) / panelSize)
    }
  }
  uv.needsUpdate = true
  return geometry
}

function createPanelTexture(kind: ChamberBoxKind): CanvasTexture {
  const { color, seamColor } = PANEL_STYLES[kind]
  const resolution = PANEL.textureResolution
  const canvas = document.createElement('canvas')
  canvas.width = resolution
  canvas.height = resolution
  const context = canvas.getContext('2d')
  if (context) {
    context.fillStyle = color
    context.fillRect(0, 0, resolution, resolution)

    // Each tile draws half of the seam on every edge; adjacent tiles complete it.
    const seamPx = (PANEL.seamWidth / PANEL.size) * resolution
    const edge = Math.max(1, Math.round(seamPx / 2))
    context.fillStyle = seamColor
    context.fillRect(0, 0, resolution, edge)
    context.fillRect(0, resolution - edge, resolution, edge)
    context.fillRect(0, 0, edge, resolution)
    context.fillRect(resolution - edge, 0, edge, resolution)
  }

  const texture = new CanvasTexture(canvas)
  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = PANEL.anisotropy
  return texture
}

export function ChamberMeshes() {
  const textures = useMemo<Record<ChamberBoxKind, CanvasTexture>>(
    () => ({
      floor: createPanelTexture('floor'),
      wall: createPanelTexture('wall'),
      pool: createPanelTexture('pool'),
      tank: createPanelTexture('tank'),
      ledge: createPanelTexture('ledge'),
    }),
    [],
  )

  const geometries = useMemo(
    () =>
      CHAMBER_01.boxes.map((box) => ({
        id: box.id,
        geometry: createPanelBoxGeometry(box.size, PANEL.size),
      })),
    [],
  )

  const geometryById = useMemo(
    () => new Map(geometries.map(({ id, geometry }) => [id, geometry])),
    [geometries],
  )

  useEffect(
    () => () => {
      Object.values(textures).forEach((texture) => texture.dispose())
      geometries.forEach(({ geometry }) => geometry.dispose())
    },
    [textures, geometries],
  )

  return (
    <RigidBody type="fixed" colliders={false}>
      {CHAMBER_01.boxes.map((box) => {
        const style = PANEL_STYLES[box.kind]
        const [x, y, z] = box.position
        const [width, height, depth] = box.size
        return (
          <Fragment key={box.id}>
            <CuboidCollider
              args={[width / 2, height / 2, depth / 2]}
              position={[x, y, z]}
            />
            <mesh
              geometry={geometryById.get(box.id)}
              position={[x, y, z]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                map={textures[box.kind]}
                roughness={style.roughness}
                metalness={style.metalness}
              />
            </mesh>
          </Fragment>
        )
      })}
    </RigidBody>
  )
}
