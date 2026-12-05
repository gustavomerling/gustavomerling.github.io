import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { Vector3, type DirectionalLight } from 'three'
import type { CameraMode } from '../../game/store'
import type { RaceSession } from '../session'

/**
 * Autorama: segue o carro com o norte (-Z) sempre para o topo da tela; a
 * câmera nunca gira com o carro. Perseguição: atrás do carro.
 * A luz do sol acompanha o alvo para as sombras ficarem nítidas perto do carro.
 */
export function CameraRig({ session, mode }: { session: RaceSession; mode: CameraMode }) {
  const camera = useThree((s) => s.camera)
  const light = useRef<DirectionalLight>(null)
  const v = useMemo(() => ({ pos: new Vector3(), look: new Vector3(), want: new Vector3(), aim: new Vector3(), shake: 0, init: false }), [])

  useFrame((_, delta) => {
    const car = session.player
    const dt = Math.min(delta, 0.05)
    const speed = Math.abs(car.forward)
    const fx = Math.cos(car.heading)
    const fz = Math.sin(car.heading)
    if (mode === 'autorama') {
      const lead = Math.min(8, speed * 0.2)
      v.aim.set(car.x + fx * lead, car.y, car.z + fz * lead)
      v.want.set(v.aim.x, v.aim.y + 42 + speed * 0.3, v.aim.z + 24 + speed * 0.18)
    } else {
      v.aim.set(car.x + fx * 7, car.y + 1, car.z + fz * 7)
      v.want.set(car.x - fx * 13, car.y + 6.5, car.z - fz * 13)
    }
    if (!v.init) {
      v.pos.copy(v.want)
      v.look.copy(v.aim)
      v.init = true
    }
    const k = 1 - Math.exp(-dt * (mode === 'autorama' ? 4 : 6))
    v.pos.lerp(v.want, k)
    v.look.lerp(v.aim, 1 - Math.exp(-dt * 8))
    v.shake = Math.max(v.shake - dt * 3, Math.min(0.9, session.playerImpact * 0.05))
    session.playerImpact = 0
    camera.position.copy(v.pos)
    camera.position.x += (Math.random() - 0.5) * v.shake
    camera.position.y += (Math.random() - 0.5) * v.shake
    camera.up.set(0, 1, 0)
    camera.lookAt(v.look)

    const l = light.current
    if (l) {
      l.position.set(v.look.x + 40, v.look.y + 80, v.look.z + 25)
      l.target.position.copy(v.look)
      l.target.updateMatrixWorld()
    }
  })

  return (
    <directionalLight
      ref={light}
      intensity={2.1}
      color="#fff4e0"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-camera-left={-70}
      shadow-camera-right={70}
      shadow-camera-top={70}
      shadow-camera-bottom={-70}
      shadow-camera-near={10}
      shadow-camera-far={220}
      shadow-bias={-0.0004}
    />
  )
}
