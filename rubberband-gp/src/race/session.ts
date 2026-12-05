import { mulberry32 } from '../simulation/rubberBand'
import type { Track } from '../track/types'
import { DIFFICULTY_SKILL, driveAi, type Difficulty } from './ai'
import { collideCars, createCar, placeCar, stepCar, type Car } from './car'
import { indexAtDistance } from './trackQuery'

export type RacePhase = 'countdown' | 'racing' | 'finished'

export interface RaceConfig {
  laps: number
  opponents: number
  difficulty: Difficulty
}

export interface RaceEvents {
  countdown?: (step: number) => void
  lap?: (car: Car, lapTime: number, best: boolean, final: boolean) => void
  finish?: (car: Car, position: number) => void
  impact?: (car: Car, strength: number) => void
}

const RIVALS = [
  { name: 'Borracha', color: '#2f80ed' },
  { name: 'Estilingue', color: '#f2c94c' },
  { name: 'Ligeirinho', color: '#27ae60' },
  { name: 'Turbo Tito', color: '#9b51e0' },
  { name: 'Vovó Veloz', color: '#f2994a' },
]
export const PLAYER_COLOR = '#e2553d'
const COUNTDOWN = 3.6
const STEP = 1 / 120

/** Estado completo de uma corrida (fora do React: muda a cada frame). */
export class RaceSession {
  cars: Car[] = []
  phase: RacePhase = 'countdown'
  /** Tempo desde o início da contagem; a corrida começa em COUNTDOWN. */
  clock = 0
  bestLap = Infinity
  paused = false
  /** Maior batida do jogador desde a última leitura (tremida da câmera). */
  playerImpact = 0
  private acc = 0
  private lastCount = 4

  constructor(public track: Track, public config: RaceConfig, public events: RaceEvents = {}) {
    const rng = mulberry32(track.seed + 17)
    const [lo, hi] = DIFFICULTY_SKILL[config.difficulty]
    const total = config.opponents + 1
    for (let k = 0; k < total; k++) {
      const isPlayer = k === total - 1
      const rival = RIVALS[k % RIVALS.length]
      const car = createCar(k, isPlayer ? 'Você' : rival.name, isPlayer ? PLAYER_COLOR : rival.color, isPlayer)
      if (!isPlayer) car.ai = { skill: lo + (hi - lo) * rng(), lane: (rng() - 0.5) * 0.7, phase: rng() * 6, stuckTime: 0 }
      this.gridCar(car, k)
      this.cars.push(car)
    }
  }

  private gridCar(car: Car, slot: number): void {
    const row = Math.floor(slot / 2)
    const back = 10 + row * 9 + (slot % 2) * 3
    const seg = indexAtDistance(this.track, -back)
    placeCar(car, this.track, seg, (slot % 2 === 0 ? -1 : 1) * this.track.halfWidth * 0.45)
    car.travel = -back
  }

  get player(): Car {
    return this.cars[this.cars.length - 1]
  }

  /** Tempo de corrida (0 até a largada). */
  get raceTime(): number {
    return Math.max(0, this.clock - COUNTDOWN)
  }

  /** Ordem atual: quem terminou primeiro, depois quem andou mais. */
  standings(): Car[] {
    return [...this.cars].sort((a, b) => {
      if (a.finishTime !== null || b.finishTime !== null) {
        return (a.finishTime ?? Infinity) - (b.finishTime ?? Infinity)
      }
      return b.travel - a.travel
    })
  }

  update(dt: number): void {
    if (this.paused) return
    this.acc += Math.min(dt, 0.1)
    while (this.acc >= STEP) {
      this.acc -= STEP
      this.tick(STEP)
    }
  }

  private tick(dt: number): void {
    this.clock += dt
    this.tickCountdown()
    if (this.clock < COUNTDOWN) return
    const time = this.raceTime
    for (const car of this.cars) {
      if (car.ai || car.finishTime !== null) {
        if (!car.ai) car.ai = { skill: 0.85, lane: 0, phase: 0, stuckTime: 0 }
        driveAi(car, this.track, this.player.travel - car.travel, time, dt)
      }
      const before = car.loc.along
      stepCar(car, this.track, dt)
      this.advance(car, before, time, dt)
    }
    collideCars(this.cars)
    for (const car of this.cars) {
      if (car.impact > 2) {
        this.events.impact?.(car, car.impact)
        if (car.isPlayer) this.playerImpact = Math.max(this.playerImpact, car.impact)
      }
      car.impact = 0
    }
  }

  private tickCountdown(): void {
    const remaining = Math.ceil(COUNTDOWN - this.clock)
    if (remaining < this.lastCount && remaining >= 0) {
      this.lastCount = remaining
      this.events.countdown?.(remaining)
      if (remaining === 0) {
        this.phase = 'racing'
        for (const car of this.cars) if (car.ai) car.ai.stuckTime = 0
      }
    }
  }

  /** Distância percorrida, voltas e contramão. */
  private advance(car: Car, before: number, time: number, dt: number): void {
    const L = this.track.length
    let delta = car.loc.along - before
    if (delta > L / 2) delta -= L
    if (delta < -L / 2) delta += L
    car.travel += delta
    const t = this.track.tangents[car.loc.seg]
    const along = car.vx * t.x + car.vz * t.z
    car.wrongWay = along < -3 ? car.wrongWay + dt : Math.max(0, car.wrongWay - dt * 2)
    if (car.finishTime !== null || car.travel < (car.lapsDone + 1) * L) return
    car.lapsDone++
    const lapTime = time - car.lapStart
    car.lapTimes.push(lapTime)
    car.lapStart = time
    const best = car.isPlayer && lapTime < this.bestLap
    if (car.isPlayer) this.bestLap = Math.min(this.bestLap, lapTime)
    if (car.lapsDone >= this.config.laps) {
      car.finishTime = time
      const position = this.cars.filter((c) => c.finishTime !== null).length
      this.events.finish?.(car, position)
      if (car.isPlayer) this.phase = 'finished'
      return
    }
    this.events.lap?.(car, lapTime, best, car.lapsDone === this.config.laps - 1)
  }

  /** R: volta o jogador para o centro da pista, parado. */
  resetPlayer(): void {
    const car = this.player
    placeCar(car, this.track, car.loc.seg, 0)
  }

  /** Tempo estimado de chegada para quem ainda não terminou. */
  estimatedFinish(car: Car): number {
    if (car.finishTime !== null) return car.finishTime
    const total = this.config.laps * this.track.length
    const avg = Math.max(8, car.travel / Math.max(1, this.raceTime))
    return this.raceTime + (total - car.travel) / avg
  }
}
