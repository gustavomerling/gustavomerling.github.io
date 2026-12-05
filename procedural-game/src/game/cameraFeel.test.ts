import { describe, expect, it } from 'vitest'
import { createFeelState, FEEL, stepCameraFeel, type FeelMotion, type FeelState } from './cameraFeel'
import { MOVE } from './movement'

const DT = 1 / 120

function run(s: FeelState, m: FeelMotion, seconds: number) {
  let minLift = 0
  let maxLift = 0
  let maxSide = 0
  for (let t = 0; t < seconds; t += DT) {
    stepCameraFeel(s, m, DT)
    minLift = Math.min(minLift, s.lift)
    maxLift = Math.max(maxLift, s.lift)
    maxSide = Math.max(maxSide, Math.abs(s.side))
  }
  return { minLift, maxLift, maxSide }
}

const still: FeelMotion = { speed: 0, grounded: true, landSpeed: 0 }
const walking: FeelMotion = { speed: MOVE.maxSpeed, grounded: true, landSpeed: 0 }
const sprinting: FeelMotion = { speed: MOVE.sprintSpeed, grounded: true, landSpeed: 0 }

describe('stepCameraFeel', () => {
  it('parado não mexe a câmera e fica no FOV base', () => {
    const s = createFeelState()
    const r = run(s, still, 2)
    expect(r.maxLift).toBeCloseTo(0, 9)
    expect(r.minLift).toBeCloseTo(0, 9)
    expect(r.maxSide).toBeCloseTo(0, 9)
    expect(s.fov).toBeCloseTo(FEEL.baseFov, 6)
  })

  it('andando balança dentro da amplitude configurada', () => {
    const s = createFeelState()
    const r = run(s, walking, 3)
    expect(r.maxLift).toBeGreaterThan(FEEL.bobHeight * 0.8)
    expect(r.maxLift).toBeLessThanOrEqual(FEEL.bobHeight + 1e-9)
    expect(r.maxSide).toBeGreaterThan(FEEL.bobSide * 0.8)
    expect(r.maxSide).toBeLessThanOrEqual(FEEL.bobSide + 1e-9)
  })

  it('no ar o balanço some', () => {
    const s = createFeelState()
    run(s, walking, 1)
    run(s, { ...walking, grounded: false }, 1)
    expect(Math.abs(s.lift)).toBeLessThan(1e-3)
    expect(Math.abs(s.side)).toBeLessThan(1e-3)
  })

  it('correndo o FOV abre até base + boost; andando volta ao base', () => {
    const s = createFeelState()
    run(s, sprinting, 3)
    expect(s.fov).toBeCloseTo(FEEL.baseFov + FEEL.sprintFovBoost, 2)
    run(s, walking, 3)
    expect(s.fov).toBeCloseTo(FEEL.baseFov, 2)
  })

  it('aterrissar forte mergulha até o máximo e volta ao zero', () => {
    const s = createFeelState()
    stepCameraFeel(s, { speed: 0, grounded: true, landSpeed: 40 }, DT)
    const r = run(s, still, 3)
    expect(r.minLift).toBeLessThan(-FEEL.landDipMax * 0.7)
    expect(r.minLift).toBeGreaterThanOrEqual(-FEEL.landDipMax * 1.05)
    expect(Math.abs(s.lift)).toBeLessThan(1e-3)
  })

  it('o pico do mergulho respeita o máximo com qualquer amortecimento', () => {
    for (const landDamping of [0.4, 0.7, 1, 1.3]) {
      const cfg = { ...FEEL, landDamping }
      const s = createFeelState(cfg)
      let min = 0
      stepCameraFeel(s, { ...still, landSpeed: 40 }, DT, cfg)
      for (let t = 0; t < 2; t += DT) {
        stepCameraFeel(s, still, DT, cfg)
        min = Math.min(min, s.lift)
      }
      expect(min).toBeLessThan(-FEEL.landDipMax * 0.9)
      expect(min).toBeGreaterThanOrEqual(-FEEL.landDipMax * 1.05)
    }
  })

  it('o mergulho cresce com a velocidade de queda', () => {
    const soft = createFeelState()
    const hard = createFeelState()
    stepCameraFeel(soft, { ...still, landSpeed: FEEL.landMinSpeed + 3 }, DT)
    stepCameraFeel(hard, { ...still, landSpeed: FEEL.landMinSpeed + 8 }, DT)
    expect(run(hard, still, 1).minLift).toBeLessThan(run(soft, still, 1).minLift)
  })

  it('queda abaixo do mínimo não mergulha', () => {
    const s = createFeelState()
    stepCameraFeel(s, { ...still, landSpeed: FEEL.landMinSpeed - 0.5 }, DT)
    expect(run(s, still, 1).minLift).toBeCloseTo(0, 9)
  })

  it('frame enorme não explode a mola', () => {
    const s = createFeelState()
    stepCameraFeel(s, { ...still, landSpeed: 40 }, 2)
    run(s, still, 4)
    expect(Number.isFinite(s.lift)).toBe(true)
    expect(Math.abs(s.lift)).toBeLessThan(1e-3)
  })
})
