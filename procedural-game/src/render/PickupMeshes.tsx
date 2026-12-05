import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Object3D, type InstancedMesh } from 'three'
import { LOOT, type LootPool, type PickupKind } from '../game/loot'

const COIN_RADIUS = 0.17
const ORB_RADIUS = 0.2
/** Giro (rad/s) e balanço (m) de quem está parado no chão: chama o olho no escuro da masmorra. */
const SPIN = 3
const BOB = 0.07
const dummy = new Object3D()

/** Desenha só os pickups do tipo pedido; os outros ficam com escala 0. */
function drawKind(mesh: InstancedMesh, pool: LootPool, kind: PickupKind, time: number) {
  for (let i = 0; i < pool.items.length; i++) {
    const p = pool.items[i]
    const show = p.active && p.kind === kind
    const resting = show && !p.pulled && p.age >= LOOT.popTime
    const phase = time * SPIN + i * 1.7
    dummy.position.set(p.pos.x, p.pos.y + (resting ? Math.sin(phase) * BOB : 0), p.pos.z)
    // Ordem YXZ: a moeda (cilindro) fica em pé pelo x e gira em volta do eixo vertical do mundo.
    dummy.rotation.set(kind === 'gold' ? Math.PI / 2 : 0, phase, 0, 'YXZ')
    dummy.scale.setScalar(show ? 1 : 0)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
  }
  mesh.instanceMatrix.needsUpdate = true
}

/** Moedas e orbes de vida: um `InstancedMesh` por tipo, do tamanho do pool (dois draw calls). */
export function PickupMeshes({ pool }: { pool: LootPool }) {
  const coins = useRef<InstancedMesh>(null)
  const orbs = useRef<InstancedMesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (coins.current) drawKind(coins.current, pool, 'gold', t)
    if (orbs.current) drawKind(orbs.current, pool, 'health', t)
  })

  const count = pool.items.length
  return (
    <>
      <instancedMesh ref={coins} args={[undefined, undefined, count]} frustumCulled={false}>
        <cylinderGeometry args={[COIN_RADIUS, COIN_RADIUS, 0.05, 16]} />
        <meshStandardMaterial color="#ffc23a" emissive="#b57400" emissiveIntensity={0.8} metalness={0.7} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={orbs} args={[undefined, undefined, count]} frustumCulled={false}>
        <octahedronGeometry args={[ORB_RADIUS, 0]} />
        <meshBasicMaterial color="#4dff8a" toneMapped={false} />
      </instancedMesh>
    </>
  )
}
