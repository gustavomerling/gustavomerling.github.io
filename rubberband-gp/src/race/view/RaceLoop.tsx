import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { audio } from '../../audio/audio'
import type { RaceSession } from '../session'

const GEARS = [0, 11, 19, 27, 35, 43, 70]

/** Rotação (0..1) dentro da marcha atual: dá o "serrilhado" das trocas. */
function engineRpm(speed: number): number {
  const v = Math.abs(speed)
  for (let g = 1; g < GEARS.length; g++) {
    if (v < GEARS[g]) return 0.22 + 0.78 * ((v - GEARS[g - 1]) / (GEARS[g] - GEARS[g - 1]))
  }
  return 1
}

/** Teclas pressionadas (código físico, então WASD funciona em qualquer layout). */
export function useHeldKeys() {
  const keys = useRef(new Set<string>())
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current.add(e.code)
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault()
    }
    const up = (e: KeyboardEvent) => keys.current.delete(e.code)
    const blur = () => keys.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [])
  return keys
}

/** Lê o teclado, avança a simulação e alimenta o som do motor. Roda antes dos visuais. */
export function RaceLoop({ session }: { session: RaceSession }) {
  const keys = useHeldKeys()
  useFrame((_, delta) => {
    const k = keys.current
    const car = session.player
    if (car.finishTime === null) {
      const has = (...codes: string[]) => codes.some((c) => k.has(c))
      car.input.throttle = has('ArrowUp', 'KeyW') ? 1 : 0
      car.input.brake = has('ArrowDown', 'KeyS') ? 1 : 0
      car.input.steer = (has('ArrowRight', 'KeyD') ? 1 : 0) - (has('ArrowLeft', 'KeyA') ? 1 : 0)
      car.input.handbrake = has('Space')
    }
    session.update(delta)

    let nearest = Infinity
    let rival = 0
    for (const other of session.cars) {
      if (other === car) continue
      const d = Math.hypot(other.x - car.x, other.z - car.z)
      if (d < nearest) {
        nearest = d
        rival = engineRpm(other.forward)
      }
    }
    audio.updateEngine({
      rpm: engineRpm(car.forward),
      throttle: session.phase === 'countdown' ? (k.has('ArrowUp') || k.has('KeyW') ? 1 : 0) : car.input.throttle,
      speed: Math.min(1, Math.abs(car.forward) / 46),
      slip: car.slip > 0.25 && Math.abs(car.forward) > 5 ? car.slip : 0,
      surface: car.surface,
      rivalProximity: Math.max(0, 1 - nearest / 50),
      rivalRpm: rival,
    })
  }, -1)
  return null
}
