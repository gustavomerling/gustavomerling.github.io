import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, Matrix4, type Fog, type HemisphereLight, type InstancedMesh, type PointLight, type Vector3 } from 'three'
import { LIGHTING } from '../game/lighting'
import type { LightSpot } from '../world/lights'

/**
 * Luz do nível fechado: ambiente fraco, névoa escura e um grupo fixo de luzes pontuais que, a cada frame,
 * vão para as lâmpadas mais próximas da câmera. A quantidade de luzes nunca muda: o shader compila uma vez só.
 */

/** Quantas luzes pontuais acesas ao mesmo tempo. Mudar isso recompila os materiais. */
const POOL = 14
/** Lâmpada mais longe que isso da câmera (m) vai apagando até `FADE_FAR`: sem estalo ao trocar de lâmpada. */
const FADE_NEAR = 38
const FADE_FAR = 48
const BACKGROUND = '#07080b'
const FOG_NEAR = 12
const FIXTURE_SIZE: [number, number, number] = [0.6, 0.18, 0.6]

type Nearest = { index: Int32Array; dist2: Float64Array }

/** As `POOL` lâmpadas mais próximas de `p`, em ordem (inserção numa lista fixa, sem alocar). */
function pickNearest(lights: LightSpot[], p: Vector3, out: Nearest) {
  out.index.fill(-1)
  out.dist2.fill(Infinity)
  for (let k = 0; k < lights.length; k++) {
    const s = lights[k]
    const d = (s.x - p.x) ** 2 + (s.y - p.y) ** 2 + (s.z - p.z) ** 2
    if (d >= out.dist2[POOL - 1]) continue
    let i = POOL - 1
    while (i > 0 && out.dist2[i - 1] > d) {
      out.dist2[i] = out.dist2[i - 1]
      out.index[i] = out.index[i - 1]
      i--
    }
    out.dist2[i] = d
    out.index[i] = k
  }
}

function fade(dist: number): number {
  return Math.min(1, Math.max(0, (FADE_FAR - dist) / (FADE_FAR - FADE_NEAR)))
}

/** Liga a luz `light` à lâmpada `spot` (ou apaga, se não há lâmpada para ela). */
function aim(light: PointLight, spot: LightSpot | undefined, dist2: number) {
  if (!spot) {
    light.intensity = 0
    return
  }
  light.position.set(spot.x, spot.y, spot.z)
  light.color.setHex(spot.color)
  light.distance = spot.range
  const gain = spot.fixture ? LIGHTING.lampGain : LIGHTING.lavaGain
  light.intensity = spot.intensity * gain * fade(Math.sqrt(dist2))
}

/** Luminárias: caixinhas que brilham na cor da sala, todas num `InstancedMesh`. */
function Fixtures({ lights }: { lights: LightSpot[] }) {
  const ref = useRef<InstancedMesh>(null)
  const lamps = useMemo(() => lights.filter((l) => l.fixture), [lights])
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new Matrix4()
    const c = new Color()
    lamps.forEach((l, i) => {
      m.makeScale(...FIXTURE_SIZE).setPosition(l.x, l.y + 0.25, l.z)
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, c.setHex(l.color).multiplyScalar(2))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [lamps])
  return (
    <instancedMesh key={lamps.length} ref={ref} args={[undefined, undefined, lamps.length]}>
      <boxGeometry />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

export function LevelLights({ lights }: { lights: LightSpot[] }) {
  const pool = useRef<(PointLight | null)[]>([])
  const hemi = useRef<HemisphereLight>(null)
  const fog = useRef<Fog>(null)
  const nearest = useMemo<Nearest>(() => ({ index: new Int32Array(POOL), dist2: new Float64Array(POOL) }), [])

  useFrame(({ camera }) => {
    pickNearest(lights, camera.position, nearest)
    for (let i = 0; i < POOL; i++) {
      const light = pool.current[i]
      if (light) aim(light, lights[nearest.index[i]], nearest.dist2[i])
    }
    if (hemi.current) hemi.current.intensity = LIGHTING.ambient
    if (fog.current) fog.current.far = LIGHTING.fogFar
  })

  return (
    <>
      <color attach="background" args={[BACKGROUND]} />
      <fog ref={fog} attach="fog" args={[BACKGROUND, FOG_NEAR, LIGHTING.fogFar]} />
      <hemisphereLight ref={hemi} args={['#8a93a3', '#1a1612', LIGHTING.ambient]} />
      {Array.from({ length: POOL }, (_, i) => (
        <pointLight key={i} ref={(l) => void (pool.current[i] = l)} decay={2} intensity={0} />
      ))}
      <Fixtures lights={lights} />
    </>
  )
}
