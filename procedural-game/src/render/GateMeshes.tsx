import { useFrame } from '@react-three/fiber'
import { CuboidCollider, RigidBody, type RapierCollider } from '@react-three/rapier'
import { useRef } from 'react'
import type { Mesh } from 'three'
import { isRoomLocked } from '../game/encounters'
import { encounters } from '../game/runtime'
import { CELL } from '../world/dungeon'
import type { Level } from '../world/level'
import type { Rect } from '../world/rooms'
import { CORRIDOR_HEIGHT } from '../world/terrain'

/** Portão: barreira na célula da porta, visível e sólida só com a sala trancada. */
function Gate({ room, rect }: { room: number; rect: Rect }) {
  const mesh = useRef<Mesh>(null)
  const collider = useRef<RapierCollider>(null)
  const cx = rect.x + rect.w / 2
  const cz = rect.z + rect.d / 2

  useFrame(() => {
    const locked = isRoomLocked(encounters, room)
    if (mesh.current) mesh.current.visible = locked
    const col = collider.current
    if (col && col.isEnabled() !== locked) col.setEnabled(locked)
  })

  return (
    <>
      <RigidBody type="fixed" colliders={false} position={[cx, CORRIDOR_HEIGHT / 2, cz]}>
        <CuboidCollider ref={collider} args={[rect.w / 2, CORRIDOR_HEIGHT / 2, rect.d / 2]} />
      </RigidBody>
      <mesh ref={mesh} position={[cx, CORRIDOR_HEIGHT / 2, cz]} visible={false}>
        <boxGeometry args={[rect.w * 0.98, CORRIDOR_HEIGHT, rect.d * 0.98]} />
        <meshStandardMaterial color="#5a1010" emissive="#ff3a2a" emissiveIntensity={0.8} transparent opacity={0.55} />
      </mesh>
    </>
  )
}

/**
 * Portões das salas de combate. Os dados vêm do nível (portas por sala), não do estado do combate:
 * cada portão lê a fase da sala em `encounters` a cada frame.
 */
export function GateMeshes({ level }: { level: Level }) {
  const doors = level.dungeon.corridors.flatMap((c) => c.doors)
  // Uma porta pode servir a dois corredores: um portão por célula.
  const unique = new Map(doors.map((d) => [`${d.x},${d.z}`, d]))
  const fenced = [...unique.values()].filter((d) => level.enemies.some((e) => e.room === d.room))
  return (
    <>
      {fenced.map((d) => (
        <Gate key={`${d.x},${d.z}`} room={d.room} rect={{ x: d.x * CELL, z: d.z * CELL, w: CELL, d: CELL }} />
      ))}
    </>
  )
}
