import { describe, expect, it } from 'vitest'
import { createRng } from '../engine/rng'
import type { Capsule } from '../engine/vec'
import { generateLevel } from '../world/level'
import type { Stage } from '../world/stage'
import { sphereHitsStage } from './collision'
import { createCombatState, resetCombat, stepCombat } from './combat'
import { clearLoot, createLootPool, dropLoot, groundBelow, LOOT, stepLoot, type LootGain, type LootPool } from './loot'

const DT = 1 / 60
const OPEN: Stage = { size: 40, blocks: [], enemies: [] }
/** Plataforma 4×4 com topo a 3 m, centrada em (0, 0). */
const LEDGE: Stage = { size: 40, blocks: [{ position: [0, 1.5, 0], size: [4, 3, 4], kind: 'platform' }], enemies: [] }

function body(x: number, z: number, bottom = 0): Capsule {
  return { x, z, bottom, top: bottom + 1.9, radius: 0.45 }
}

/** Jogador longe: nada é puxado. */
const FAR = body(100, 100)

function settle(pool: LootPool, player: Capsule, canHeal: boolean, seconds: number): LootGain {
  const gain = { gold: 0, healed: 0 }
  for (let t = 0; t < seconds; t += DT) stepLoot(pool, { player, canHeal }, DT, gain)
  return gain
}

function active(pool: LootPool) {
  return pool.items.filter((p) => p.active)
}

function dropMany(stage: Stage, seed: number, at: Capsule, times: number): LootPool {
  const pool = createLootPool()
  const ctx = { stage, rng: createRng(seed) }
  for (let i = 0; i < times; i++) dropLoot(pool, ctx, at)
  settle(pool, FAR, false, 1)
  return pool
}

describe('loot', () => {
  it('mesma seed, mesmos pickups no mesmo lugar', () => {
    const a = active(dropMany(OPEN, 9, body(5, 5), 6))
    const b = active(dropMany(OPEN, 9, body(5, 5), 6))
    expect(a.map((p) => [p.kind, p.value, p.pos.x, p.pos.z])).toEqual(b.map((p) => [p.kind, p.value, p.pos.x, p.pos.z]))
  })

  it('cada inimigo solta de 2 a 4 moedas e às vezes vida', () => {
    const pool = dropMany(OPEN, 3, body(5, 5), 20)
    const coins = active(pool).filter((p) => p.kind === 'gold').length
    const orbs = active(pool).filter((p) => p.kind === 'health').length
    expect(coins).toBeGreaterThanOrEqual(20 * LOOT.coinsMin)
    expect(coins).toBeLessThanOrEqual(20 * LOOT.coinsMax)
    expect(orbs).toBeGreaterThan(0)
    expect(orbs).toBeLessThan(20)
  })

  it('o que cai do inimigo na plataforma fica em cima dela, mesmo na beirada', () => {
    const pool = dropMany(LEDGE, 5, body(1.7, 1.7, 3), 10)
    for (const p of active(pool)) {
      expect(p.pos.y).toBeCloseTo(3 + LOOT.hover)
      expect(groundBelow(LEDGE, p.pos.x, p.pos.z, 3)).toBe(3)
    }
  })

  it('jogador perto coleta o ouro; vida cheia deixa o orbe no chão', () => {
    const pool = dropMany(OPEN, 3, body(5, 5), 20)
    const orbs = active(pool).filter((p) => p.kind === 'health')
    const full = settle(pool, body(5, 5), false, 2)
    expect(full.gold).toBe(active(dropMany(OPEN, 3, body(5, 5), 20)).filter((p) => p.kind === 'gold').length * LOOT.coinValue)
    expect(full.healed).toBe(0)
    expect(active(pool)).toHaveLength(orbs.length)
    const hurt = settle(pool, body(5, 5), true, 2)
    expect(hurt.healed).toBe(orbs.length * LOOT.healthValue)
    expect(active(pool)).toHaveLength(0)
  })

  it('pickup longe do jogador não é puxado', () => {
    const pool = dropMany(OPEN, 1, body(5, 5), 1)
    expect(settle(pool, body(5 + LOOT.magnetRadius + 2, 5), true, 2)).toEqual({ gold: 0, healed: 0 })
    clearLoot(pool)
    expect(active(pool)).toHaveLength(0)
  })

  it('matar um conjurador no combate solta loot no pé dele; o ouro vai para os eventos', () => {
    const state = createCombatState()
    resetCombat(state, { ...OPEN, enemies: [{ x: 0, z: -10 }] }, 1)
    state.input.origin = { x: 0, y: 1.5, z: 0 }
    state.input.dir = { x: 0, y: 0, z: -1 }
    state.input.cast = true
    for (let t = 0; t < 8 && state.enemies[0].alive; t += DT) stepCombat(state, DT)
    state.input.cast = false
    expect(state.enemies[0].alive).toBe(false)
    expect(active(state.loot).length).toBeGreaterThanOrEqual(LOOT.coinsMin)
    state.player.z = -10
    for (let t = 0; t < 2; t += DT) stepCombat(state, DT)
    expect(state.events.gold).toBeGreaterThanOrEqual(LOOT.coinsMin * LOOT.coinValue)
  })

  it('no nível gerado, todo pickup pousa no chão do inimigo e fora dos blocos', () => {
    for (const seed of [11, 42, 2024]) {
      const level = generateLevel(seed)
      const pool = createLootPool()
      const ctx = { stage: level, rng: createRng(seed) }
      for (const e of level.enemies) {
        dropLoot(pool, ctx, body(e.x, e.z, e.y ?? 0))
        settle(pool, FAR, false, 1)
        for (const p of active(pool)) {
          const floor = p.pos.y - LOOT.hover
          expect(groundBelow(level, p.pos.x, p.pos.z, floor)).toBeCloseTo(e.y ?? 0)
          expect(sphereHitsStage(level, p.pos, 0.2)).toBe(false)
        }
        clearLoot(pool)
      }
    }
  })
})
