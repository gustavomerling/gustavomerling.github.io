import { describe, expect, it } from 'vitest'
import { applyCollision, climbScale, createMoveState, jumpSpeed, MOVE, stepMovement, type MoveInput, type MoveState } from './movement'
import { COVER_HEIGHT } from '../world/rooms'

const DT = 1 / 120
const IDLE: MoveInput = { wishX: 0, wishZ: 0, jump: false, sprint: false, crouch: false }
const RIGHT: MoveInput = { ...IDLE, wishX: 1 }

function grounded(): MoveState {
  return { ...createMoveState(), grounded: true }
}

/** Simula `seconds` num chão plano infinito, como o controller faria. */
function simulate(state: MoveState, input: MoveInput, seconds: number) {
  let maxY = 0
  let y = 0
  for (let t = 0; t < seconds; t += DT) {
    stepMovement(state, input, DT)
    const dy = Math.max(-y, state.vy * DT)
    y += dy
    maxY = Math.max(maxY, y)
    applyCollision(state, { dx: state.vx * DT, dy, dz: state.vz * DT, grounded: y <= 0 }, state.vy * DT, DT)
  }
  return { y, maxY }
}

describe('stepMovement', () => {
  it('chega à velocidade máxima no chão em pouco mais de 0,1 s', () => {
    const s = grounded()
    simulate(s, RIGHT, 0.12)
    expect(s.vx).toBeCloseTo(MOVE.maxSpeed, 5)
  })

  it('para rápido ao soltar as teclas', () => {
    const s = grounded()
    s.vx = MOVE.maxSpeed
    simulate(s, IDLE, 0.15)
    expect(s.vx).toBe(0)
  })

  it('diagonal não é mais rápida que reto', () => {
    const s = grounded()
    simulate(s, { ...IDLE, wishX: Math.SQRT1_2, wishZ: Math.SQRT1_2 }, 0.5)
    expect(Math.hypot(s.vx, s.vz)).toBeCloseTo(MOVE.maxSpeed, 5)
  })

  it('pulo segurado alcança a altura configurada', () => {
    const s = grounded()
    const { maxY } = simulate(s, { ...IDLE, jump: true }, MOVE.jumpTimeToApex + 0.1)
    expect(maxY).toBeGreaterThan(MOVE.jumpHeight * 0.93)
    expect(maxY).toBeLessThan(MOVE.jumpHeight * 1.07)
  })

  it('toque curto no pulo dá um pulo mais baixo', () => {
    const s = grounded()
    simulate(s, { ...IDLE, jump: true }, 0.05)
    const { maxY } = simulate(s, IDLE, MOVE.jumpTimeToApex + 0.1)
    expect(maxY).toBeLessThan(MOVE.jumpHeight * 0.65)
  })

  it('segurar o pulo não pula de novo ao aterrissar', () => {
    const s = grounded()
    simulate(s, { ...IDLE, jump: true }, 1.5)
    expect(s.grounded).toBe(true)
    expect(s.vy).toBe(0)
  })

  it('coyote time: pula logo depois de sair da borda', () => {
    const s = grounded()
    stepMovement(s, IDLE, DT)
    s.grounded = false
    stepMovement(s, { ...IDLE, jump: true }, 0.05)
    expect(s.vy).toBe(jumpSpeed(MOVE))
  })

  it('sem coyote depois do tempo: não pula no ar', () => {
    const s = grounded()
    stepMovement(s, IDLE, DT)
    s.grounded = false
    stepMovement(s, IDLE, MOVE.coyoteTime + 0.05)
    stepMovement(s, { ...IDLE, jump: true }, DT)
    expect(s.vy).toBeLessThan(0)
  })

  it('jump buffer: pulo apertado antes de tocar o chão vale ao tocar', () => {
    const s = createMoveState()
    s.vy = -5
    stepMovement(s, { ...IDLE, jump: true }, DT)
    expect(s.vy).toBeLessThan(0)
    s.grounded = true
    stepMovement(s, { ...IDLE, jump: true }, DT)
    expect(s.vy).toBe(jumpSpeed(MOVE))
  })

  it('consegue inverter o strafe no ar', () => {
    const s = createMoveState()
    s.vx = MOVE.maxSpeed
    for (let i = 0; i < 60; i++) stepMovement(s, { ...IDLE, wishX: -1 }, DT)
    expect(s.vx).toBeLessThan(0)
  })

  it('Shift corre mais rápido que andar', () => {
    const s = grounded()
    simulate(s, { ...RIGHT, sprint: true }, 0.5)
    expect(s.vx).toBeCloseTo(MOVE.sprintSpeed, 5)
  })

  it('agachado anda devagar, mesmo segurando Shift', () => {
    const s = grounded()
    s.crouched = true
    simulate(s, { ...RIGHT, sprint: true, crouch: true }, 0.5)
    expect(s.vx).toBeCloseTo(MOVE.crouchSpeed, 5)
  })

  it('mudar o MOVE ao vivo muda o pulo', () => {
    const cfg = { ...MOVE, jumpHeight: MOVE.jumpHeight * 2 }
    const s = grounded()
    stepMovement(s, { ...IDLE, jump: true }, DT, cfg)
    expect(s.vy).toBe(jumpSpeed(cfg))
    expect(jumpSpeed(cfg)).toBeGreaterThan(jumpSpeed(MOVE))
  })

  it('é determinístico', () => {
    const a = grounded()
    const b = grounded()
    simulate(a, { ...IDLE, wishX: 0.6, wishZ: 0.8, jump: true }, 1)
    simulate(b, { ...IDLE, wishX: 0.6, wishZ: 0.8, jump: true }, 1)
    expect(a).toEqual(b)
  })
})

describe('applyCollision', () => {
  it('zera a velocidade que bateu na parede', () => {
    const s = grounded()
    s.vx = MOVE.maxSpeed
    applyCollision(s, { dx: 0, dy: 0, dz: 0, grounded: true }, 0, DT)
    expect(s.vx).toBe(0)
  })

  it('zera a subida ao bater no teto', () => {
    const s = createMoveState()
    s.vy = 5
    s.jumping = true
    applyCollision(s, { dx: 0, dy: 0, dz: 0, grounded: false }, 5 * DT, DT)
    expect(s.vy).toBe(0)
  })
})

describe('pulo × cobertura', () => {
  /** Autostep do controller (m), igual a `render/PlayerController`. */
  const MAX_STEP = 0.4

  it('o pulo mais alto não alcança o topo da cobertura das salas', () => {
    const { maxY } = simulate(grounded(), { ...IDLE, jump: true }, 1.5)
    expect(maxY + MAX_STEP).toBeLessThan(COVER_HEIGHT)
  })
})

describe('subida de escada (rampa)', () => {
  // O controller do Rapier projeta o passo no plano da rampa: sobra cos²θ do horizontal, e o resto vira subida.
  const SLOPE = Math.atan(0.35 / 0.6)
  const KEEP = Math.cos(SLOPE) ** 2

  /** Sobe a rampa por `seconds`, como o PlayerController: pede, compensa com `climbScale`, aplica. */
  function climb(seconds: number) {
    const s = grounded()
    let x = 0
    for (let t = 0; t < seconds; t += DT) {
      stepMovement(s, RIGHT, DT)
      const want = s.vx * DT
      const k = climbScale(want, 0, want * KEEP, 0)
      const dx = want * k * KEEP
      x += dx
      applyCollision(s, { dx, dy: dx * Math.tan(SLOPE), dz: 0, grounded: true }, s.vy * DT, DT)
    }
    return { s, x }
  }

  it('sobe na mesma velocidade horizontal do chão', () => {
    const { s, x } = climb(1)
    expect(s.vx).toBeCloseTo(MOVE.maxSpeed, 5)
    expect(x).toBeGreaterThan(MOVE.maxSpeed * 0.95)
  })

  it('climbScale não amplia quando é parede (quase não andou) nem quando não encurtou', () => {
    expect(climbScale(1, 0, 1, 0)).toBe(1)
    expect(climbScale(1, 0, 0.1, 0)).toBe(1)
    expect(climbScale(1, 0, 0.1, 0.1)).toBe(1)
    expect(climbScale(1, 0, KEEP, 0)).toBeCloseTo(1 / KEEP, 9)
    expect(climbScale(1, 0, 0.5, 0)).toBeLessThanOrEqual(1.6)
  })
})
