import { ConvexHullCollider, CuboidCollider, RigidBody } from '@react-three/rapier'
import { useLayoutEffect, useRef } from 'react'
import { Color, Matrix4, Quaternion, Vector3, type InstancedMesh } from 'three'
import { rampCorners } from '../world/features'
import type { Level } from '../world/level'
import type { BlockKind } from '../world/stage'
import { levelRamps, PIT_DEPTH } from '../world/terrain'

const KIND_COLOR: Record<BlockKind, Color> = {
  wall: new Color('#7d838c'),
  floor: new Color('#5a5f66'),
  ceiling: new Color('#3d4047'),
  cover: new Color('#a9aeb6'),
  platform: new Color('#8f877a'),
  step: new Color('#8f877a'),
}
const LAVA_COLOR = '#ff5a1a'
/** A lava fica um pouco acima do fundo do fosso (m): o fundo do chão não pisca com ela. */
const LAVA_LIFT = 0.3

/** Escreve um bloco por instância: caixa unitária escalada para o tamanho do bloco, cor pelo tipo. */
function useBlockInstances(level: Level) {
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new Matrix4()
    const q = new Quaternion()
    const pos = new Vector3()
    const scale = new Vector3()
    level.blocks.forEach((b, i) => {
      m.compose(pos.fromArray(b.position), q, scale.fromArray(b.size))
      mesh.setMatrixAt(i, m)
      mesh.setColorAt(i, KIND_COLOR[b.kind ?? 'wall'])
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [level])
  return ref
}

/** Lava no fundo de cada fosso: plano que brilha sozinho (a luz laranja vem de `LevelLights`). */
function Lava({ level }: { level: Level }) {
  const pits = level.terrain.flatMap((t) => t.pits)
  return (
    <>
      {pits.map((p, i) => (
        <mesh key={i} rotation-x={-Math.PI / 2} position={[p.x + p.w / 2, -PIT_DEPTH + LAVA_LIFT, p.z + p.d / 2]}>
          <planeGeometry args={[p.w, p.d]} />
          <meshBasicMaterial color={LAVA_COLOR} toneMapped={false} />
        </mesh>
      ))}
    </>
  )
}

/**
 * Desenha o nível e seus colisores: todos os blocos (paredes, chão com os fossos vazados, tetos,
 * plataformas, escadas, cobertura) num só `InstancedMesh`, um `CuboidCollider` por bloco (menos degraus),
 * uma rampa invisível (`ConvexHullCollider`) sobre cada escada, e a lava dos fossos.
 * O chão tem `PIT_DEPTH` de espessura: o controller não atravessa em queda rápida.
 */
export function LevelMesh({ level }: { level: Level }) {
  const blocks = useBlockInstances(level)
  return (
    <RigidBody type="fixed" colliders={false}>
      <instancedMesh key={level.blocks.length} ref={blocks} args={[undefined, undefined, level.blocks.length]}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.9} />
      </instancedMesh>
      {level.blocks.map((b, i) =>
        // Degrau não colide: quem sobe é a rampa (o autostep tropeçava na quina de cada degrau).
        b.kind === 'step' ? null : <CuboidCollider key={i} position={b.position} args={[b.size[0] / 2, b.size[1] / 2, b.size[2] / 2]} />,
      )}
      {levelRamps(level.terrain).map((r, i) => (
        <ConvexHullCollider key={`r${i}`} args={[new Float32Array(rampCorners(r))]} />
      ))}
      <Lava level={level} />
    </RigidBody>
  )
}
