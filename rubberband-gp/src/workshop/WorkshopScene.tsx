import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import type { Vector3 } from 'three'
import { BandSim } from './BandSim'

interface Props {
  seed: number
  dropKey: number
  length: number
  onSettled: (points: Vector3[]) => void
  onMoving: () => void
}

/** Mesa com tapete de corte: o elástico cai aqui, em miniatura. */
export function WorkshopScene(props: Props) {
  return (
    <Canvas shadows camera={{ position: [0, 34, 30], fov: 45 }} className="scene">
      <color attach="background" args={['#2a211b']} />
      <fog attach="fog" args={['#2a211b', 70, 140]} />
      <hemisphereLight args={['#fff3e0', '#3a2a20', 0.9]} />
      <directionalLight
        position={[18, 30, 12]}
        intensity={1.9}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-36}
        shadow-camera-right={36}
        shadow-camera-top={36}
        shadow-camera-bottom={-36}
      />
      {/* Tampo de madeira */}
      <mesh position={[0, -0.6, 0]} receiveShadow>
        <boxGeometry args={[110, 1.2, 80]} />
        <meshStandardMaterial color="#8a5a36" roughness={0.8} />
      </mesh>
      {/* Tapete de corte */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[70, 56]} />
        <meshStandardMaterial color="#1f5c4a" roughness={0.9} />
      </mesh>
      <gridHelper args={[56, 28, '#5fa58c', '#2f7a63']} position={[0, 0.02, 0]} />
      {/* Régua */}
      <mesh position={[0, 0.15, 30.5]} castShadow>
        <boxGeometry args={[48, 0.3, 3]} />
        <meshStandardMaterial color="#f2c94c" roughness={0.5} />
      </mesh>
      <BandSim {...props} />
      <OrbitControls
        makeDefault
        target={[0, 0, 0]}
        maxPolarAngle={Math.PI / 2.4}
        minDistance={18}
        maxDistance={80}
        enablePan={false}
      />
    </Canvas>
  )
}
