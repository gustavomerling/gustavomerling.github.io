import { describe, expect, it } from 'vitest'
import type { Stage } from '../world/stage'
import { createCombatState, resetCombat, stepCombat, type CombatState } from './combat'
import { CASTER } from './enemy'
import { aimShield, createShieldState, isShieldUp, SHIELD, shieldFraction, shieldHits, stepShield } from './shield'

const DT = 1 / 60
const OPEN: Stage = { size: 40, blocks: [], enemies: [] }
const AHEAD = { x: 0, y: 0, z: -1 }

function hold(s: ReturnType<typeof createShieldState>, held: boolean, seconds: number) {
  for (let t = 0; t < seconds; t += DT) stepShield(s, held, DT)
}

describe('tempo do escudo', () => {
  it('levanta ao segurar e gasta só enquanto levantado', () => {
    const s = createShieldState()
    stepShield(s, true, DT)
    expect(isShieldUp(s)).toBe(true)
    hold(s, true, 2)
    expect(s.energy).toBeCloseTo(SHIELD.duration - 2, 1)
  })

  it('usar 2 s, soltar e levantar de novo na hora gasta os 3 s que sobraram', () => {
    const s = createShieldState()
    hold(s, true, 2)
    stepShield(s, false, DT)
    expect(isShieldUp(s)).toBe(false)
    stepShield(s, true, DT)
    expect(isShieldUp(s)).toBe(true)
    hold(s, true, SHIELD.duration - 2 - 0.2)
    expect(isShieldUp(s)).toBe(true)
    hold(s, true, 0.4)
    expect(isShieldUp(s)).toBe(false)
    expect(s.broken).toBe(true)
  })

  it('sem gastar tudo: espera o atraso e enche no tempo de recarga', () => {
    const s = createShieldState()
    hold(s, true, 2)
    stepShield(s, false, DT)
    const left = s.energy
    hold(s, false, SHIELD.refillDelay - 0.1)
    expect(s.energy).toBe(left)
    hold(s, false, 0.1 + SHIELD.refillTime + 0.05)
    expect(s.energy).toBe(SHIELD.duration)
  })

  it('gastar tudo quebra: não levanta até encher, com atraso e recarga longos', () => {
    const s = createShieldState()
    hold(s, true, SHIELD.duration + 0.1)
    expect(s.broken).toBe(true)
    hold(s, true, SHIELD.brokenDelay + SHIELD.brokenRefillTime - 0.1)
    expect(isShieldUp(s)).toBe(false)
    expect(s.energy).toBeGreaterThan(0)
    hold(s, true, 0.2)
    expect(s.broken).toBe(false)
    expect(isShieldUp(s)).toBe(true)
  })

  it('o HUD mostra a energia de 0 a 1', () => {
    const s = createShieldState()
    expect(shieldFraction(s)).toBe(1)
    hold(s, true, SHIELD.duration / 2)
    expect(shieldFraction(s)).toBeCloseTo(0.5, 1)
  })
})

describe('painel do escudo', () => {
  const EYE = { x: 0, y: 1.6, z: 0 }
  const raised = () => {
    const s = createShieldState()
    aimShield(s, AHEAD)
    stepShield(s, true, DT)
    return s
  }
  const front = (x: number, y: number) => ({ x, y, z: -SHIELD.distance })

  it('para o que encosta no painel: centro, cantos e na altura do peito', () => {
    const s = raised()
    expect(shieldHits(s, EYE, front(0, EYE.y - SHIELD.drop), 0.1)).toBe(true)
    expect(shieldHits(s, EYE, front(SHIELD.width / 2 - 0.05, 1.2), 0.1)).toBe(true)
    expect(shieldHits(s, EYE, front(0, EYE.y - SHIELD.drop + SHIELD.height / 2 - 0.05), 0.1)).toBe(true)
  })

  it('não para o que passa pelo lado, por cima ou já está atrás do painel', () => {
    const s = raised()
    expect(shieldHits(s, EYE, front(SHIELD.width / 2 + 0.3, 1.2), 0.1)).toBe(false)
    expect(shieldHits(s, EYE, front(0, EYE.y - SHIELD.drop + SHIELD.height / 2 + 0.3), 0.1)).toBe(false)
    expect(shieldHits(s, EYE, { x: 0, y: 1.2, z: 0.3 }, 0.1)).toBe(false)
  })

  it('segue a mira também para cima e para baixo', () => {
    const s = raised()
    const k = Math.SQRT1_2
    aimShield(s, { x: 0, y: -k, z: -k })
    const ahead = SHIELD.distance
    const onAim = { x: 0, y: EYE.y - ahead * k, z: -ahead * k }
    expect(shieldHits(s, EYE, onAim, 0.1)).toBe(true)
    expect(shieldHits(s, EYE, front(0, EYE.y), 0.1)).toBe(false)
    aimShield(s, { x: 0, y: 1, z: 0 })
    expect(shieldHits(s, EYE, { x: 0, y: EYE.y + ahead, z: 0 }, 0.1)).toBe(true)
  })

  it('abaixado não para nada', () => {
    const s = createShieldState()
    expect(shieldHits(s, EYE, front(0, 1.2), 0.1)).toBe(false)
  })
})

/** Jogador na origem olhando para -z; um conjurador a 12 m à frente, pronto para atirar. */
function duel(enemyZ: number): CombatState {
  const state = createCombatState()
  resetCombat(state, { ...OPEN, enemies: [{ x: 0, z: enemyZ }] }, 1)
  state.input.eye = { x: 0, y: 1.6, z: 0 }
  state.input.origin = { x: 0, y: 1.5, z: 0 }
  state.input.dir = { x: 0, y: 0, z: -1 }
  state.enemies[0].cooldown = 0
  return state
}

function run(state: CombatState, seconds: number) {
  for (let t = 0; t < seconds; t += DT) stepCombat(state, DT)
}

/** Levanta o escudo só quando o projétil está chegando. */
function guardLate(state: CombatState, enemyZ: number) {
  const travel = (Math.abs(enemyZ) - 1) / CASTER.boltSpeed
  run(state, CASTER.windup + travel - 0.5)
  state.input.guard = true
  run(state, 0.8)
}

describe('escudo no combate', () => {
  it('projétil de frente some no escudo sem dar dano', () => {
    const state = duel(-12)
    guardLate(state, -12)
    expect(state.events.blocked).toBe(1)
    expect(state.events.damageTaken).toBe(0)
  })

  it('o projétil explode no painel, à frente do corpo', () => {
    const state = duel(-12)
    guardLate(state, -12)
    const impact = state.pool.impacts.find((i) => i.owner === 'enemy' && i.age > 0)
    expect(impact?.pos.z).toBeLessThan(-(SHIELD.distance - 0.4))
  })

  it('projétil pelas costas passa e dá dano', () => {
    const state = duel(12)
    guardLate(state, 12)
    expect(state.events.blocked).toBe(0)
    expect(state.events.damageTaken).toBe(CASTER.boltDamage)
  })

  it('com o escudo levantado a bola de fogo não sai', () => {
    const state = duel(-12)
    state.input.guard = true
    state.input.cast = true
    run(state, 0.5)
    expect(state.pool.items.some((p) => p.active && p.owner === 'player')).toBe(false)
  })

  it('reiniciar o nível deixa o escudo pronto', () => {
    const state = duel(-12)
    state.input.guard = true
    run(state, 0.3)
    resetCombat(state, OPEN, 2)
    expect(isShieldUp(state.shield)).toBe(false)
    expect(state.shield.energy).toBe(SHIELD.duration)
    expect(state.shield.broken).toBe(false)
  })
})
