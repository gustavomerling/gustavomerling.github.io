import { useFrame } from '@react-three/fiber'
import { CylinderCollider, RigidBody, type RapierCollider } from '@react-three/rapier'
import { useRef } from 'react'
import type { Group, Mesh, MeshStandardMaterial } from 'three'
import { BOSS_HAND_HEIGHT, BOSS_HEIGHT, BOSS_RADIUS } from '../game/boss'
import { DEATH_DURATION, windupCharge, type EnemyState } from '../game/enemy'
import { combat } from '../game/runtime'

/** Esfera na mão: cresce e acende no aviso de cada ataque. */
const ORB_RADIUS = 0.32
const ORB_GROW = 1.4
const ORB_GLOW = 8
/** Coroa de pontas em volta da cabeça: gira, e mais rápido quando ele fica furioso. */
const CROWN_SPIKES = 6
const CROWN_Y = BOSS_HEIGHT + 0.25
const CROWN_SPIN = 0.8
const ENRAGED_SPIN = 3
/** O chefe morre mais devagar que um conjurador: o fim da run precisa de um momento. */
const BOSS_DEATH_SCALE = 3

type Parts = {
  group: Group | null
  body: MeshStandardMaterial | null
  orb: Mesh | null
  orbMat: MeshStandardMaterial | null
  crown: Group | null
}

/** Lê o estado e ajusta o visual: some dormindo, vira para o jogador, pisca, carrega, fica rubro furioso, encolhe ao morrer. */
function updateParts(p: Parts, e: EnemyState, dt: number) {
  if (!p.group || !p.body || !p.orb || !p.orbMat || !p.crown) return
  const shrink = e.alive ? 1 : Math.max(0, 1 - e.deadFor / (DEATH_DURATION * BOSS_DEATH_SCALE))
  p.group.visible = e.awake && shrink > 0
  p.group.scale.setScalar(shrink)
  p.group.rotation.y = Math.atan2(combat.player.x - e.body.x, combat.player.z - e.body.z)
  p.body.emissiveIntensity = e.flash > 0 ? 1.2 : e.enraged ? 0.35 : 0
  const charge = windupCharge(e)
  p.orb.scale.setScalar(1 + charge * ORB_GROW)
  p.orbMat.emissiveIntensity = 0.8 + charge * ORB_GLOW
  p.crown.rotation.y += (e.enraged ? ENRAGED_SPIN : CROWN_SPIN) * dt
}

function Crown() {
  return (
    <>
      {Array.from({ length: CROWN_SPIKES }, (_, i) => {
        const a = (i / CROWN_SPIKES) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55]}>
            <coneGeometry args={[0.12, 0.5, 6]} />
            <meshStandardMaterial color="#ffcf5a" emissive="#ffb020" emissiveIntensity={1.5} />
          </mesh>
        )
      })}
    </>
  )
}

/**
 * Chefe em greybox: cápsula grande vinho com coroa dourada e uma esfera magenta na mão (a cor dos projéteis dele).
 * Mesmo esquema do `CasterMesh`: lê `combat.enemies[index]` a cada frame; o colisor só bloqueia o jogador.
 */
export function BossMesh({ index, x, y, z }: { index: number; x: number; y: number; z: number }) {
  const parts = useRef<Parts>({ group: null, body: null, orb: null, orbMat: null, crown: null })
  const collider = useRef<RapierCollider>(null)

  useFrame((_, dt) => {
    const enemy = combat.enemies[index]
    if (!enemy) return
    updateParts(parts.current, enemy, dt)
    const col = collider.current
    const solid = enemy.alive && enemy.awake
    if (col && col.isEnabled() !== solid) col.setEnabled(solid)
  })

  return (
    <>
      <RigidBody type="fixed" colliders={false} position={[x, y, z]}>
        <CylinderCollider ref={collider} args={[BOSS_HEIGHT / 2, BOSS_RADIUS]} position={[0, BOSS_HEIGHT / 2, 0]} />
      </RigidBody>
      <group ref={(g) => void (parts.current.group = g)} position={[x, y, z]}>
        <mesh position-y={BOSS_HEIGHT / 2} castShadow>
          <capsuleGeometry args={[BOSS_RADIUS, BOSS_HEIGHT - BOSS_RADIUS * 2, 6, 16]} />
          <meshStandardMaterial ref={(m) => void (parts.current.body = m)} color="#5b1f3a" emissive="#ff3d8b" emissiveIntensity={0} />
        </mesh>
        <group ref={(g) => void (parts.current.crown = g)} position-y={CROWN_Y}>
          <Crown />
        </group>
        <mesh ref={(m) => void (parts.current.orb = m)} position={[0, BOSS_HAND_HEIGHT, BOSS_RADIUS + 0.3]}>
          <sphereGeometry args={[ORB_RADIUS, 16, 12]} />
          <meshStandardMaterial ref={(m) => void (parts.current.orbMat = m)} color="#8f1f55" emissive="#ff3d8b" toneMapped={false} />
        </mesh>
      </group>
    </>
  )
}
