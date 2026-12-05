import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { DoubleSide, type Group, type Mesh, type PointLight } from 'three'
import { isPortalOpen, PORTAL_RADIUS } from '../game/floors'
import { encounters } from '../game/runtime'
import type { Level } from '../world/level'

/** Raio do anel em pé (m): um pouco maior que o gatilho, para o jogador ver onde entrar. */
const RING_RADIUS = PORTAL_RADIUS + 0.3
const RING_Y = RING_RADIUS + 0.15
/** Giro do anel (rad/s): gira em torno do eixo vertical, aparece de qualquer lado. */
const SPIN = 0.9
/** Azul para descer; dourado no último andar, onde o portal é a vitória. */
const COLOR = '#6fd3ff'
const FINAL_COLOR = '#ffd36f'
const LIGHT = 25
/** Quanto tempo o portal leva para crescer ao abrir (s). */
const OPEN_TIME = 0.6

type Parts = { root: Group | null; spin: Group | null; veil: Mesh | null; light: PointLight | null; grow: number }

/** Fechado: some, e a luz fica em 0 (não apaga: mudar o número de luzes recompila os shaders). */
function updatePortal(p: Parts, open: boolean, time: number, dt: number) {
  p.grow = open ? Math.min(1, p.grow + dt / OPEN_TIME) : 0
  if (p.root) {
    p.root.visible = p.grow > 0
    p.root.scale.setScalar(p.grow)
  }
  if (p.light) p.light.intensity = LIGHT * p.grow
  if (p.spin) p.spin.rotation.y += SPIN * dt
  if (p.veil) p.veil.scale.setScalar(0.92 + 0.06 * Math.sin(time * 3))
}

/**
 * Portal de saída no centro da sala de saída: anel em pé girando, véu translúcido dentro dele,
 * círculo no chão marcando o gatilho e uma luz. Só aparece com a sala limpa (no último andar, com o chefe
 * morto) e cresce ao abrir. Sem colisor: o jogador passa por dentro.
 */
export function PortalMesh({ level }: { level: Level }) {
  const parts = useRef<Parts>({ root: null, spin: null, veil: null, light: null, grow: 0 })
  const color = level.final ? FINAL_COLOR : COLOR
  useFrame((state, dt) => updatePortal(parts.current, isPortalOpen(encounters, level), state.clock.elapsedTime, dt))
  return (
    <group position={[level.portal.x, 0, level.portal.z]}>
      <group ref={(g) => void (parts.current.root = g)} visible={false}>
        <group ref={(g) => void (parts.current.spin = g)} position={[0, RING_Y, 0]}>
          <mesh>
            <torusGeometry args={[RING_RADIUS, 0.12, 12, 48]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          </mesh>
          <mesh ref={(m) => void (parts.current.veil = m)}>
            <circleGeometry args={[RING_RADIUS, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.28} side={DoubleSide} depthWrite={false} />
          </mesh>
        </group>
        <mesh rotation-x={-Math.PI / 2} position-y={0.02}>
          <ringGeometry args={[PORTAL_RADIUS - 0.1, PORTAL_RADIUS + 0.1, 48]} />
          <meshBasicMaterial color={color} transparent opacity={0.7} />
        </mesh>
      </group>
      <pointLight ref={(l) => void (parts.current.light = l)} position={[0, RING_Y, 0]} color={color} intensity={0} distance={12} />
    </group>
  )
}
