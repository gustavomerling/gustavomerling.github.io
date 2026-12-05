import { describe, expect, it } from 'vitest'
import { RUN_FLOORS } from '../world/difficulty'
import { generateLevel } from '../world/level'
import { createCombatState, resetCombat } from './combat'
import { createEncounters, resetEncounters, stepEncounters } from './encounters'
import { damageEnemy } from './enemy'
import { isOnPortal, isPortalOpen, nextFloorSeed, PORTAL_RADIUS } from './floors'

describe('nextFloorSeed', () => {
  it('é determinística, muda a seed e fica em 32 bits sem sinal', () => {
    for (let seed = 1; seed < 2000; seed += 37) {
      const next = nextFloorSeed(seed)
      expect(next).toBe(nextFloorSeed(seed))
      expect(next).not.toBe(seed)
      expect(Number.isInteger(next)).toBe(true)
      expect(next).toBeGreaterThanOrEqual(0)
      expect(next).toBeLessThan(2 ** 32)
    }
  })

  it('andares seguidos não repetem seed', () => {
    const seen = new Set<number>()
    let seed = 42
    for (let i = 0; i < 50; i++) {
      seen.add(seed)
      seed = nextFloorSeed(seed)
    }
    expect(seen.size).toBe(50)
  })
})

describe('isPortalOpen', () => {
  function setup(floor: number) {
    const level = generateLevel(11, floor)
    const combat = createCombatState()
    resetCombat(combat, level, 11)
    const encounters = createEncounters()
    resetEncounters(encounters, level, combat.enemies)
    return { level, combat, encounters }
  }

  it('andar comum: aberto desde o início (a saída não tem inimigo)', () => {
    const { level, encounters } = setup(1)
    expect(isPortalOpen(encounters, level)).toBe(true)
  })

  it('último andar: fechado até o chefe morrer', () => {
    const { level, combat, encounters } = setup(RUN_FLOORS)
    const far = { x: -100, z: -100 }
    expect(isPortalOpen(encounters, level)).toBe(false)
    const boss = combat.enemies.find((e) => e.kind === 'boss')
    if (!boss) throw new Error('sem chefe')
    damageEnemy(boss, boss.maxHp)
    stepEncounters(encounters, far, combat.enemies)
    expect(isPortalOpen(encounters, level)).toBe(true)
  })

  it('encontros de outro nível (troca de andar no meio) não abrem o portal', () => {
    const { encounters } = setup(1)
    expect(isPortalOpen(encounters, generateLevel(12, 1))).toBe(false)
  })
})

describe('isOnPortal', () => {
  const portal = { x: 10, z: 20 }
  it('dispara só dentro do raio', () => {
    expect(isOnPortal(portal, { x: 10, z: 20 })).toBe(true)
    expect(isOnPortal(portal, { x: 10 + PORTAL_RADIUS * 0.9, z: 20 })).toBe(true)
    expect(isOnPortal(portal, { x: 10, z: 20 + PORTAL_RADIUS * 1.1 })).toBe(false)
  })
})
