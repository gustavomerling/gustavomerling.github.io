import type { Track } from '../track/types'
import { SURFACE_PARAMS, type Car } from './car'
import { indexAhead } from './trackQuery'

export type Difficulty = 'easy' | 'normal' | 'hard'

export const DIFFICULTY_SKILL: Record<Difficulty, [number, number]> = {
  easy: [0.78, 0.86],
  normal: [0.87, 0.94],
  hard: [0.95, 1.0],
}

const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

/** Velocidade segura olhando a curvatura dos próximos metros. */
function cornerSpeed(track: Track, car: Car, skill: number): number {
  const n = track.points.length
  const spacing = track.length / n
  const lookahead = Math.ceil((25 + Math.max(0, car.forward) * 1.6) / spacing)
  const latAcc = (car.surface === 'dirt' ? 11 : 17) * skill
  let limit = Infinity
  for (let k = 1; k <= lookahead; k++) {
    const i = (car.loc.seg + k) % n
    const r = track.radius[i]
    if (!Number.isFinite(r)) continue
    const v = Math.sqrt(latAcc * r)
    // Considera a distância disponível para frear até lá (~14 m/s²).
    const reach = Math.sqrt(v * v + 2 * 14 * k * spacing)
    limit = Math.min(limit, reach)
  }
  return limit
}

/**
 * Piloto da IA: mira um ponto à frente na própria faixa e controla a
 * velocidade pela curvatura. "Elástico" leve: quem está longe do jogador
 * acelera um pouco, quem está muito à frente alivia.
 */
export function driveAi(car: Car, track: Track, leaderGap: number, time: number, dt: number): void {
  const ai = car.ai
  if (!ai) return
  const look = 9 + Math.abs(car.forward) * 0.5
  const ti = indexAhead(track, car.loc.seg, look)
  const lane = (ai.lane + Math.sin(time * 0.25 + ai.phase) * 0.18) * track.halfWidth
  const p = track.points[ti]
  const r = track.rights[ti]
  const tx = p.x + r.x * lane
  const tz = p.z + r.z * lane
  const diff = wrapAngle(Math.atan2(tz - car.z, tx - car.x) - car.heading)
  car.input.steer = Math.max(-1, Math.min(1, diff * 2.4))

  const rubber = 1 + Math.max(-0.1, Math.min(0.1, leaderGap / 350))
  const maxV = SURFACE_PARAMS[car.surface].maxSpeed * ai.skill * rubber
  const target = Math.min(maxV, cornerSpeed(track, car, ai.skill))
  car.input.throttle = car.forward < target ? 1 : 0
  car.input.brake = car.forward > target + 2.5 ? 1 : 0
  car.input.handbrake = false

  // Preso na parede: dá ré um pouco esterçando ao contrário.
  ai.stuckTime = Math.abs(car.forward) < 1.5 ? ai.stuckTime + dt : Math.max(0, ai.stuckTime - dt)
  if (ai.stuckTime > 1.2) {
    car.input.throttle = 0
    car.input.brake = 1
    car.input.steer = -car.input.steer
    if (ai.stuckTime > 2.4) ai.stuckTime = 0
  }
}
