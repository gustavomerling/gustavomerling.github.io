import { CURB_WIDTH } from '../track/buildTrack'
import type { Surface, Track } from '../track/types'
import { locate, newLocation, type TrackLocation } from './trackQuery'

export interface CarInput {
  throttle: number
  brake: number
  steer: number
  handbrake: boolean
}

export interface CarAi {
  skill: number
  lane: number
  phase: number
  stuckTime: number
}

export interface Car {
  id: number
  name: string
  color: string
  isPlayer: boolean
  x: number
  y: number
  z: number
  /** Direção: frente = (cos h, sin h) em XZ. */
  heading: number
  vx: number
  vz: number
  /** Velocidade para a frente (m/s, negativa = ré). */
  forward: number
  steer: number
  slip: number
  pitch: number
  roll: number
  wheelSpin: number
  surface: Surface
  loc: TrackLocation
  /** Distância percorrida desde a largada (negativa no grid). */
  travel: number
  lapsDone: number
  lapStart: number
  lapTimes: number[]
  finishTime: number | null
  wrongWay: number
  impact: number
  input: CarInput
  ai: CarAi | null
}

export const CAR_RADIUS = 1.5
const WHEEL_BASE = 2.6
const MAX_STEER = 0.6

interface SurfaceParams {
  accel: number
  maxSpeed: number
  grip: number
  drag: number
}

export const SURFACE_PARAMS: Record<Surface, SurfaceParams> = {
  asphalt: { accel: 15, maxSpeed: 46, grip: 8.5, drag: 0.05 },
  dirt: { accel: 12.5, maxSpeed: 38, grip: 3.2, drag: 0.12 },
}

export function createCar(id: number, name: string, color: string, isPlayer: boolean): Car {
  return {
    id, name, color, isPlayer,
    x: 0, y: 0, z: 0, heading: 0, vx: 0, vz: 0, forward: 0, steer: 0,
    slip: 0, pitch: 0, roll: 0, wheelSpin: 0, surface: 'asphalt',
    loc: newLocation(), travel: 0, lapsDone: 0, lapStart: 0, lapTimes: [],
    finishTime: null, wrongWay: 0, impact: 0,
    input: { throttle: 0, brake: 0, steer: 0, handbrake: false },
    ai: null,
  }
}

/** Põe o carro parado no centro do segmento, alinhado à pista. */
export function placeCar(car: Car, track: Track, seg: number, lateral: number): void {
  const p = track.points[seg]
  const r = track.rights[seg]
  const t = track.tangents[seg]
  car.x = p.x + r.x * lateral
  car.z = p.z + r.z * lateral
  car.y = p.y
  car.heading = Math.atan2(t.z, t.x)
  car.vx = car.vz = car.forward = car.steer = car.slip = 0
  car.loc.seg = seg
  locate(track, car.x, car.z, seg, car.loc)
}

/** Aceleração longitudinal: motor, freio/ré, arrasto e rampa. */
function longitudinal(car: Car, p: SurfaceParams, slope: number): number {
  const { throttle, brake } = car.input
  const v = car.forward
  let acc = 0
  if (throttle > 0) acc += throttle * p.accel * Math.max(0, 1 - Math.max(0, v) / p.maxSpeed)
  if (brake > 0) acc -= v > 0.5 ? brake * 28 : v > -13 ? brake * 9 : 0
  acc -= v * p.drag + Math.sign(v) * v * v * 0.0025
  if (throttle === 0 && brake === 0) acc -= Math.sign(v) * Math.min(Math.abs(v) / 0.016, 1.5)
  return acc - 9.81 * slope * 0.6
}

/** Um passo de física arcade (top-down) com colisão nas bordas da pista. */
export function stepCar(car: Car, track: Track, dt: number): void {
  const p = SURFACE_PARAMS[car.surface]
  const fx = Math.cos(car.heading)
  const fz = Math.sin(car.heading)
  let vf = car.vx * fx + car.vz * fz
  let vl = car.vx * -fz + car.vz * fx
  const tan = track.tangents[car.loc.seg]
  const slope = tan.y * (fx * tan.x + fz * tan.z)
  car.forward = vf
  vf += longitudinal(car, p, slope) * dt

  const speedFactor = Math.min(1, Math.abs(vf) / p.maxSpeed)
  const target = car.input.steer * MAX_STEER * (1 - 0.6 * speedFactor)
  car.steer += (target - car.steer) * Math.min(1, dt * 10)
  const yawBoost = car.input.handbrake ? 1.35 : 1
  car.heading += ((vf * Math.tan(car.steer)) / WHEEL_BASE) * yawBoost * dt

  const grip = p.grip * (car.input.handbrake ? 0.22 : 1)
  vl *= Math.exp(-grip * dt)
  car.vx = fx * vf - fz * vl
  car.vz = fz * vf + fx * vl
  car.forward = vf
  car.slip = Math.min(1, Math.abs(vl) / 9)
  car.roll += (-vl * 0.012 - car.roll) * Math.min(1, dt * 8)
  car.wheelSpin += (vf * dt) / 0.42

  car.x += car.vx * dt
  car.z += car.vz * dt
  collideWalls(car, track)
}

function collideWalls(car: Car, track: Track): void {
  const loc = locate(track, car.x, car.z, car.loc.seg, car.loc)
  car.y = loc.y
  car.surface = track.surfaces[loc.seg]
  // Inclinação do nariz: rampa projetada na direção do carro (positivo = subindo).
  const tan = track.tangents[loc.seg]
  const flat = Math.hypot(tan.x, tan.z) || 1
  const along = (Math.cos(car.heading) * tan.x + Math.sin(car.heading) * tan.z) / flat
  car.pitch = Math.asin(Math.max(-1, Math.min(1, tan.y))) * along
  const limit = track.halfWidth + CURB_WIDTH - 1.05
  const excess = Math.abs(loc.lateral) - limit
  if (excess <= 0) return
  const side = Math.sign(loc.lateral)
  const r = track.rights[loc.seg]
  const nx = r.x * side
  const nz = r.z * side
  car.x -= nx * excess
  car.z -= nz * excess
  const vn = car.vx * nx + car.vz * nz
  if (vn > 0) {
    car.vx -= nx * vn * 1.35
    car.vz -= nz * vn * 1.35
    car.impact = Math.max(car.impact, vn)
  }
  car.vx *= 0.985
  car.vz *= 0.985
}

/** Empurra carros que se encostam (massas iguais). */
export function collideCars(cars: Car[]): void {
  const min = CAR_RADIUS * 2
  for (let i = 0; i < cars.length; i++) {
    for (let j = i + 1; j < cars.length; j++) {
      const a = cars[i]
      const b = cars[j]
      if (Math.abs(a.y - b.y) > 2.5) continue
      const dx = b.x - a.x
      const dz = b.z - a.z
      const d = Math.hypot(dx, dz)
      if (d >= min || d < 1e-4) continue
      const nx = dx / d
      const nz = dz / d
      const push = (min - d) / 2
      a.x -= nx * push
      a.z -= nz * push
      b.x += nx * push
      b.z += nz * push
      const rel = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz
      if (rel >= 0) continue
      const imp = -rel * 0.7
      a.vx -= nx * imp
      a.vz -= nz * imp
      b.vx += nx * imp
      b.vz += nz * imp
      a.impact = Math.max(a.impact, -rel * 0.6)
      b.impact = Math.max(b.impact, -rel * 0.6)
    }
  }
}
