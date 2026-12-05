import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useRef } from 'react'
import type { Mesh } from 'three'
import { ALTAR_HEIGHT, ALTAR_SIZE, SHOP_REACH } from '../game/shop'
import type { ShopSpot } from '../world/shop'

const GOLD = '#ffc95a'
const STONE = '#6b5f7a'
/** Cristal flutuando acima do altar (m) e quanto ele sobe e desce. */
const GEM_Y = ALTAR_HEIGHT + 0.9
const BOB = 0.12
const SPIN = 1.2

/**
 * Altar da loja no centro da sala: pedestal com colisor, cristal dourado girando por cima e um anel no chão
 * marcando até onde a tecla E abre a loja. Sem luz própria: a cor vem das lâmpadas da sala
 * (uma luz a mais mudaria o número de luzes e recompilaria os shaders).
 */
export function ShopMesh({ shop }: { shop: ShopSpot }) {
  const gem = useRef<Mesh>(null)
  useFrame((state, dt) => {
    const g = gem.current
    if (!g) return
    g.rotation.y += SPIN * dt
    g.position.y = GEM_Y + Math.sin(state.clock.elapsedTime * 2) * BOB
  })
  const half = ALTAR_SIZE / 2
  return (
    <group position={[shop.x, 0, shop.z]}>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider position={[0, ALTAR_HEIGHT / 2, 0]} args={[half, ALTAR_HEIGHT / 2, half]} />
      </RigidBody>
      <mesh position-y={ALTAR_HEIGHT / 2}>
        <boxGeometry args={[ALTAR_SIZE, ALTAR_HEIGHT, ALTAR_SIZE]} />
        <meshStandardMaterial color={STONE} roughness={0.8} />
      </mesh>
      <mesh position-y={ALTAR_HEIGHT + 0.03}>
        <boxGeometry args={[ALTAR_SIZE + 0.15, 0.06, ALTAR_SIZE + 0.15]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.4} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh ref={gem} position-y={GEM_Y}>
        <octahedronGeometry args={[0.35]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.6} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.02}>
        <ringGeometry args={[SHOP_REACH - 0.08, SHOP_REACH + 0.08, 48]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.45} />
      </mesh>
    </group>
  )
}
