import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useMemo, useRef } from 'react'
import { Color, Object3D, type InstancedMesh } from 'three'
import type { RaceSession } from '../session'

const MAX = 420
const SMOKE = new Color('#e9e9e6')
const DUST = new Color('#b48a58')

interface Particle {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  vz: number
  life: number
  max: number
  size: number
}

/** Fumaça de derrapagem no asfalto e poeira na terra (cubinhos low-poly). */
export function Particles({ session }: { session: RaceSession }) {
  const ref = useRef<InstancedMesh>(null)
  const pool = useMemo<Particle[]>(
    () => Array.from({ length: MAX }, () => ({ x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 1 })),
    [],
  )
  const state = useMemo(() => ({ next: 0, obj: new Object3D(), carry: new Map<number, number>() }), [])

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    for (let i = 0; i < MAX; i++) mesh.setColorAt(i, SMOKE)
  }, [])

  const emit = (x: number, y: number, z: number, dirt: boolean, speed: number) => {
    const p = pool[state.next]
    state.next = (state.next + 1) % MAX
    p.x = x + (Math.random() - 0.5) * 0.6
    p.y = y + 0.3
    p.z = z + (Math.random() - 0.5) * 0.6
    p.vx = (Math.random() - 0.5) * 2
    p.vz = (Math.random() - 0.5) * 2
    p.vy = 1 + Math.random() * 1.5 + speed * 0.02
    p.max = p.life = dirt ? 0.9 + Math.random() * 0.5 : 0.7 + Math.random() * 0.4
    p.size = dirt ? 0.9 : 0.7
    ref.current?.setColorAt(state.next === 0 ? MAX - 1 : state.next - 1, dirt ? DUST : SMOKE)
  }

  useFrame((_, delta) => {
    const mesh = ref.current
    if (!mesh) return
    const dt = session.paused ? 0 : Math.min(delta, 0.05)
    for (const car of session.cars) {
      const speed = Math.abs(car.forward)
      const dirt = car.surface === 'dirt'
      const rate = dirt ? (speed > 5 ? 12 + speed * 1.4 : 0) : car.slip > 0.3 && speed > 6 ? car.slip * 70 : 0
      const acc = (state.carry.get(car.id) ?? 0) + rate * dt
      const n = Math.floor(acc)
      state.carry.set(car.id, acc - n)
      const bx = car.x - Math.cos(car.heading) * 1.6
      const bz = car.z - Math.sin(car.heading) * 1.6
      for (let k = 0; k < n; k++) emit(bx, car.y, bz, dirt, speed)
    }
    const o = state.obj
    for (let i = 0; i < MAX; i++) {
      const p = pool[i]
      if (p.life > 0) {
        p.life -= dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.z += p.vz * dt
        p.vy *= 0.96
      }
      const k = Math.max(0, p.life / p.max)
      const s = p.life > 0 ? p.size * (1.6 - k) * Math.min(1, k * 4) : 0
      o.position.set(p.x, p.y, p.z)
      o.rotation.set(p.x * 3, p.z * 2, 0)
      o.scale.setScalar(s)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, MAX]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial transparent opacity={0.75} flatShading roughness={1} depthWrite={false} />
    </instancedMesh>
  )
}
