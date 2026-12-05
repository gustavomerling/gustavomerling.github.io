import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import type { Car } from '../car'

const WHEELS: [number, number, boolean][] = [
  [1.35, 0.95, true],
  [1.35, -0.95, true],
  [-1.3, 0.95, false],
  [-1.3, -0.95, false],
]

/** Carrinho low-poly; frente no +X local. Sincroniza com o estado a cada frame. */
export function CarModel({ car }: { car: Car }) {
  const root = useRef<Group>(null)
  const body = useRef<Group>(null)
  const fronts = useRef<(Group | null)[]>([])
  const spins = useRef<(Group | null)[]>([])
  const marker = useRef<Group>(null)

  useFrame((state) => {
    const g = root.current
    if (!g) return
    g.position.set(car.x, car.y + 0.02, car.z)
    // YZX: inclina na rampa (Z local) e depois gira para o rumo (Y).
    g.rotation.set(0, -car.heading, car.pitch, 'YZX')
    if (body.current) body.current.rotation.x = car.roll
    for (const f of fronts.current) if (f) f.rotation.y = -car.steer
    for (const s of spins.current) if (s) s.rotation.z = -car.wheelSpin
    if (marker.current) marker.current.position.y = 3.4 + Math.sin(state.clock.elapsedTime * 4) * 0.25
  })

  return (
    <group ref={root}>
      <group ref={body}>
        <mesh position={[0, 0.62, 0]} castShadow>
          <boxGeometry args={[4.2, 0.55, 1.95]} />
          <meshStandardMaterial color={car.color} flatShading roughness={0.45} />
        </mesh>
        <mesh position={[1.55, 0.5, 0]} castShadow>
          <boxGeometry args={[1.1, 0.35, 1.9]} />
          <meshStandardMaterial color={car.color} flatShading roughness={0.45} />
        </mesh>
        <mesh position={[-0.35, 1.12, 0]} castShadow>
          <boxGeometry args={[1.9, 0.5, 1.55]} />
          <meshStandardMaterial color="#1c2431" flatShading roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[0.6, 0.91, 0]}>
          <boxGeometry args={[1.6, 0.04, 0.42]} />
          <meshStandardMaterial color="#f4f1e6" />
        </mesh>
        <mesh position={[-2.0, 1.2, 0]} castShadow>
          <boxGeometry args={[0.45, 0.1, 2.0]} />
          <meshStandardMaterial color="#1a1d22" flatShading />
        </mesh>
        <mesh position={[-1.95, 0.98, 0]}>
          <boxGeometry args={[0.15, 0.4, 1.2]} />
          <meshStandardMaterial color="#1a1d22" />
        </mesh>
        <mesh position={[2.11, 0.62, 0.62]}>
          <boxGeometry args={[0.05, 0.16, 0.38]} />
          <meshStandardMaterial color="#fff6c8" emissive="#fff1a0" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[2.11, 0.62, -0.62]}>
          <boxGeometry args={[0.05, 0.16, 0.38]} />
          <meshStandardMaterial color="#fff6c8" emissive="#fff1a0" emissiveIntensity={0.8} />
        </mesh>
      </group>
      {WHEELS.map(([x, z, front], i) => (
        <group key={i} position={[x, 0.42, z]} ref={(el) => void (front ? (fronts.current[i] = el) : null)}>
          <group ref={(el) => void (spins.current[i] = el)}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.42, 0.42, 0.38, 8]} />
              <meshStandardMaterial color="#17191d" flatShading roughness={0.9} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, z > 0 ? 0.2 : -0.2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.02, 6]} />
              <meshStandardMaterial color="#c9ced6" flatShading />
            </mesh>
          </group>
        </group>
      ))}
      {car.isPlayer && (
        <group ref={marker}>
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.7, 1.2, 4]} />
            <meshStandardMaterial color="#f2c94c" emissive="#f2c94c" emissiveIntensity={0.5} flatShading />
          </mesh>
        </group>
      )}
    </group>
  )
}
