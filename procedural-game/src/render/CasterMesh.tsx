import { useFrame } from '@react-three/fiber'
import { CylinderCollider, RigidBody, type RapierCollider } from '@react-three/rapier'
import { useRef } from 'react'
import type { Group, Mesh, MeshStandardMaterial } from 'three'
import { CASTER_HEIGHT, CASTER_RADIUS, DEATH_DURATION, windupCharge, type EnemyState } from '../game/enemy'
import { combat } from '../game/runtime'

/** Esfera na mão do conjurador: cresce e acende durante o aviso de disparo. */
const ORB_HEIGHT = 1.4
const ORB_RADIUS = 0.16
const ORB_GROW = 1.2
const ORB_GLOW = 6

type Parts = { group: Group | null; body: MeshStandardMaterial | null; orb: Mesh | null; orbMat: MeshStandardMaterial | null }

/** Lê o estado do inimigo e ajusta o visual: some dormindo, vira para o jogador, pisca, carrega, encolhe ao morrer. */
function updateParts(p: Parts, e: EnemyState) {
  if (!p.group || !p.body || !p.orb || !p.orbMat) return
  const shrink = e.alive ? 1 : Math.max(0, 1 - e.deadFor / DEATH_DURATION)
  p.group.visible = e.awake && shrink > 0
  p.group.scale.setScalar(shrink)
  p.group.rotation.y = Math.atan2(combat.player.x - e.body.x, combat.player.z - e.body.z)
  p.body.emissiveIntensity = e.flash > 0 ? 1.2 : 0
  const charge = windupCharge(e)
  p.orb.scale.setScalar(1 + charge * ORB_GROW)
  p.orbMat.emissiveIntensity = 0.6 + charge * ORB_GLOW
}

/**
 * Conjurador em greybox: cápsula vermelha com uma esfera roxa na mão (a cor dos projéteis dele).
 * Só aparece quando a sala dele acorda. `y` é a altura do pé (chão ou topo de plataforma).
 * O colisor só bloqueia o jogador; quem decide acerto de projétil é `game/combat`.
 */
export function CasterMesh({ index, x, y, z }: { index: number; x: number; y: number; z: number }) {
  const parts = useRef<Parts>({ group: null, body: null, orb: null, orbMat: null })
  const collider = useRef<RapierCollider>(null)

  useFrame(() => {
    // Lido a cada frame, não guardado: o combate pode ter trocado a lista (reset, StrictMode).
    const enemy = combat.enemies[index]
    if (!enemy) return
    updateParts(parts.current, enemy)
    const col = collider.current
    // Dormindo está invisível: também não bloqueia ninguém.
    const solid = enemy.alive && enemy.awake
    if (col && col.isEnabled() !== solid) col.setEnabled(solid)
  })

  return (
    <>
      <RigidBody type="fixed" colliders={false} position={[x, y, z]}>
        <CylinderCollider ref={collider} args={[CASTER_HEIGHT / 2, CASTER_RADIUS]} position={[0, CASTER_HEIGHT / 2, 0]} />
      </RigidBody>
      <group ref={(g) => void (parts.current.group = g)} position={[x, y, z]}>
        <mesh position-y={CASTER_HEIGHT / 2} castShadow>
          <capsuleGeometry args={[CASTER_RADIUS, CASTER_HEIGHT - CASTER_RADIUS * 2, 4, 12]} />
          <meshStandardMaterial ref={(m) => void (parts.current.body = m)} color="#a8423c" emissive="#ffffff" emissiveIntensity={0} />
        </mesh>
        <mesh ref={(m) => void (parts.current.orb = m)} position={[0, ORB_HEIGHT, CASTER_RADIUS + 0.12]}>
          <sphereGeometry args={[ORB_RADIUS, 16, 12]} />
          <meshStandardMaterial ref={(m) => void (parts.current.orbMat = m)} color="#6b2a8f" emissive="#c45cff" toneMapped={false} />
        </mesh>
      </group>
    </>
  )
}
