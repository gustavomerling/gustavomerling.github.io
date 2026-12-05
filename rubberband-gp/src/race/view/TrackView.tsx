import { useFrame } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { DoubleSide, Object3D, type InstancedMesh, type MeshStandardMaterial } from 'three'
import { CURB_WIDTH } from '../../track/buildTrack'
import { buildPillars, buildRailGeometry, buildRoadGeometry, buildStartLine } from '../../track/geometry'
import type { Terrain } from '../../track/terrain'
import type { Track } from '../../track/types'
import type { RaceSession } from '../session'

/** Asfalto, zebras, guard-rails, pilares e terreno. Tudo gerado uma vez. */
export function TrackView({ track, terrain }: { track: Track; terrain: Terrain }) {
  const road = useMemo(() => buildRoadGeometry(track), [track])
  const rails = useMemo(() => buildRailGeometry(track), [track])
  const start = useMemo(() => buildStartLine(track), [track])
  const ground = useMemo(() => terrain.buildGeometry(), [terrain])
  const horizonY = useMemo(() => Math.min(-1.5, ...track.points.map((p) => p.y - 2)), [track])
  useEffect(
    () => () => [road, rails, start, ground].forEach((g) => g.dispose()),
    [road, rails, start, ground],
  )
  return (
    <>
      <mesh geometry={ground} receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={1} />
      </mesh>
      {/* Horizonte: abaixo do ponto mais fundo da pista para não cobrir as trincheiras. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, horizonY, 0]}>
        <planeGeometry args={[6000, 6000]} />
        <meshStandardMaterial color="#6f9a4d" roughness={1} />
      </mesh>
      <mesh geometry={road} receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={0.92} />
      </mesh>
      <mesh geometry={rails} castShadow receiveShadow>
        <meshStandardMaterial vertexColors flatShading roughness={0.7} side={DoubleSide} />
      </mesh>
      <mesh geometry={start} receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.8} />
      </mesh>
      <Pillars track={track} />
    </>
  )
}

function Pillars({ track }: { track: Track }) {
  const pillars = useMemo(() => buildPillars(track), [track])
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new Object3D()
    pillars.forEach((p, i) => {
      o.position.set(p.x, p.height / 2 - 0.5, p.z)
      o.rotation.set(0, p.angle, 0)
      o.scale.set(1, p.height + 1, 1)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [pillars])
  if (pillars.length === 0) return null
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, pillars.length]} castShadow receiveShadow>
      <boxGeometry args={[track.halfWidth * 1.1, 1, 1.6]} />
      <meshStandardMaterial color="#a3a9b1" flatShading roughness={0.85} />
    </instancedMesh>
  )
}

/** Pórtico da largada com as cinco luzes da contagem. */
export function StartGantry({ track, session }: { track: Track; session: RaceSession }) {
  const lights = useRef<(MeshStandardMaterial | null)[]>([])
  const p = track.points[0]
  const t = track.tangents[0]
  const span = track.halfWidth + CURB_WIDTH + 1.8
  const angle = -Math.atan2(t.z, t.x)
  useFrame(() => {
    const lit = Math.floor(session.clock / 0.72)
    const go = session.phase !== 'countdown'
    lights.current.forEach((m, i) => {
      if (!m) return
      const on = go || i < lit
      m.color.set(go ? '#3ad07a' : on ? '#ff3b2f' : '#3a1512')
      m.emissive.set(go ? '#22c55e' : on ? '#ff2a1a' : '#000000')
    })
  })
  return (
    <group position={[p.x, p.y, p.z]} rotation={[0, angle, 0]}>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, 3.6, s * span]} castShadow>
          <boxGeometry args={[0.7, 7.2, 0.7]} />
          <meshStandardMaterial color="#2b313b" flatShading />
        </mesh>
      ))}
      <mesh position={[0, 7.1, 0]} castShadow>
        <boxGeometry args={[1.2, 1.4, span * 2 + 0.7]} />
        <meshStandardMaterial color="#e2553d" flatShading />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[-0.65, 7.1, (i - 2) * 1.5]}>
          <boxGeometry args={[0.15, 0.9, 0.9]} />
          <meshStandardMaterial ref={(m) => void (lights.current[i] = m)} emissiveIntensity={1.6} />
        </mesh>
      ))}
    </group>
  )
}

