import { describe, expect, it } from 'vitest'
import { createRng } from '../engine/rng'
import type { Vec3 } from '../engine/vec'
import type { Stage } from '../world/stage'
import { BOSS, BOSS_CYCLE, checkEnrage, createBoss, fanCount, ringCount, stepBoss } from './boss'
import { createCombatState, resetCombat, stepCombat } from './combat'
import { damageEnemy, type EnemyContext, type EnemyState } from './enemy'
import type { ShotSpec } from './projectiles'

const DT = 1 / 60
const OPEN: Stage = { size: 60, blocks: [], enemies: [] }

type Shot = { owner: string; origin: Vec3; dir: Vec3 }

/** Chefe acordado em (0, -12); jogador na origem. Guarda cada disparo. */
function arena() {
  const shots: Shot[] = []
  const boss = createBoss({ x: 0, z: -12 })
  const ctx: EnemyContext = {
    stage: OPEN,
    target: { x: 0, y: 1.2, z: 0 },
    rng: createRng(3),
    fire: (spec: ShotSpec, o: Vec3, d: Vec3) => shots.push({ owner: spec.owner, origin: { ...o }, dir: { ...d } }),
  }
  return { shots, boss, ctx }
}

/** Avança até o próximo ataque sair (ou `limit` s). Devolve os disparos desse ataque. */
function nextAttack(boss: EnemyState, ctx: EnemyContext, shots: Shot[], limit = 10): Shot[] {
  const before = shots.length
  for (let t = 0; t < limit && shots.length === before; t += DT) stepBoss(boss, ctx, DT)
  // A rajada termina ao longo de alguns passos: deixa sair o resto antes de contar.
  for (let t = 0; t < BOSS.burstGap * BOSS.burstCount + DT && boss.volley > 0; t += DT) stepBoss(boss, ctx, DT)
  return shots.slice(before)
}

/** Ângulo no plano em volta de +z: o chefe está em -z e mira para o jogador na origem. */
const angleOf = (d: Vec3) => Math.atan2(d.x, d.z)

describe('chefe', () => {
  it('dormindo não ataca', () => {
    const { shots, boss, ctx } = arena()
    boss.awake = false
    for (let t = 0; t < 10; t += DT) stepBoss(boss, ctx, DT)
    expect(shots.length).toBe(0)
  })

  it('avisa antes de cada ataque e espera o respiro antes do primeiro', () => {
    const { shots, boss, ctx } = arena()
    for (let t = 0; t < BOSS.pause + BOSS.windup - 0.05; t += DT) stepBoss(boss, ctx, DT)
    expect(shots.length).toBe(0)
    expect(boss.windup).toBeGreaterThan(0)
    for (let t = 0; t < 0.1; t += DT) stepBoss(boss, ctx, DT)
    expect(shots.length).toBeGreaterThan(0)
  })

  it('segue o ciclo leque → rajada → anel, todos com projétil do chefe', () => {
    const { shots, boss, ctx } = arena()
    expect(BOSS_CYCLE).toEqual(['fan', 'burst', 'ring'])
    const fan = nextAttack(boss, ctx, shots)
    const burst = nextAttack(boss, ctx, shots)
    const ring = nextAttack(boss, ctx, shots)
    expect(fan.length).toBe(BOSS.fanCount)
    expect(burst.length).toBe(BOSS.burstCount)
    expect(ring.length).toBe(BOSS.ringCount)
    expect(shots.every((s) => s.owner === 'boss')).toBe(true)
  })

  it('o leque é simétrico em volta da mira, com o passo configurado', () => {
    const { shots, boss, ctx } = arena()
    const angles = nextAttack(boss, ctx, shots).map((s) => angleOf(s.dir)).sort((a, b) => a - b)
    const step = (BOSS.fanStep * Math.PI) / 180
    for (let i = 1; i < angles.length; i++) expect(angles[i] - angles[i - 1]).toBeCloseTo(step, 5)
    expect(angles[0] + angles[angles.length - 1]).toBeCloseTo(0, 5)
  })

  it('o anel cobre a volta toda, na horizontal e na altura do peito do jogador', () => {
    const { shots, boss, ctx } = arena()
    nextAttack(boss, ctx, shots)
    nextAttack(boss, ctx, shots)
    const ring = nextAttack(boss, ctx, shots)
    for (const s of ring) {
      expect(s.dir.y).toBe(0)
      expect(s.origin.y).toBeCloseTo(ctx.target.y, 5)
      // Sai de fora do corpo, para não nascer dentro dele.
      expect(Math.hypot(s.origin.x - boss.body.x, s.origin.z - boss.body.z)).toBeGreaterThan(boss.body.radius)
    }
    const sx = ring.reduce((a, s) => a + s.dir.x, 0)
    const sz = ring.reduce((a, s) => a + s.dir.z, 0)
    expect(Math.hypot(sx, sz)).toBeLessThan(1e-9)
  })

  it('fica furioso uma vez só, abaixo do limiar: mais projéteis e respiro menor', () => {
    const { boss } = arena()
    const calm = { fan: fanCount(boss), ring: ringCount(boss) }
    damageEnemy(boss, boss.maxHp * (1 - BOSS.enrageAt) - 1)
    expect(checkEnrage(boss)).toBe(false)
    damageEnemy(boss, 2)
    expect(checkEnrage(boss)).toBe(true)
    expect(checkEnrage(boss)).toBe(false)
    expect(fanCount(boss)).toBe(calm.fan + BOSS.enrageFan)
    expect(ringCount(boss)).toBe(calm.ring + BOSS.enrageRing)
  })

  it('no combate: furioso solta orbes de vida, e o projétil dele vira a causa da morte', () => {
    const state = createCombatState()
    resetCombat(state, { ...OPEN, enemies: [{ x: 0, z: -12, kind: 'boss' }] }, 1)
    const boss = state.enemies[0]
    expect(boss.kind).toBe('boss')
    expect(boss.body.radius).toBeGreaterThan(0.8)
    state.input.origin = { x: 0, y: 1.5, z: 0 }
    state.input.dir = { x: 0, y: 0, z: -1 }
    state.input.cast = true
    for (let t = 0; t < 30 && !boss.enraged; t += DT) stepCombat(state, DT)
    expect(boss.enraged).toBe(true)
    expect(state.loot.items.filter((p) => p.active && p.kind === 'health').length).toBe(BOSS.enrageOrbs)
    state.input.cast = false
    for (let t = 0; t < 10 && state.events.damageTaken === 0; t += DT) stepCombat(state, DT)
    expect(state.events.damageTaken).toBeGreaterThan(0)
    expect(state.lastHitBy).toBe('boss')
  })
})
