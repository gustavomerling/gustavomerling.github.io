import { afterEach, describe, expect, it } from 'vitest'
import { liveShield, SHIELD, SHIELD_DEFAULTS } from './shield'
import { FIREBALL, FIREBALL_DEFAULTS, liveFireball } from './spells'
import { applyUpgrades, nextCost, purchase, statsWith, UPGRADES } from './upgrades'

afterEach(() => {
  Object.assign(FIREBALL, FIREBALL_DEFAULTS)
  applyUpgrades({})
})

describe('tabela de upgrades', () => {
  it('ids únicos, preços positivos e subindo por nível', () => {
    expect(new Set(UPGRADES.map((u) => u.id)).size).toBe(UPGRADES.length)
    for (const u of UPGRADES) {
      expect(u.costs.length).toBeGreaterThan(0)
      u.costs.forEach((c, i) => expect(c).toBeGreaterThan(i === 0 ? 0 : u.costs[i - 1]))
    }
  })

  it('todo mod mexe num parâmetro que existe na magia do slot', () => {
    for (const u of UPGRADES) {
      const base: object = u.target === 'fireball' ? FIREBALL_DEFAULTS : SHIELD_DEFAULTS
      for (const m of u.mods) expect(Object.keys(base)).toContain(m.stat)
    }
  })

  it('no nível máximo, todo parâmetro continua positivo', () => {
    const maxed = Object.fromEntries(UPGRADES.map((u) => [u.id, u.costs.length]))
    const stats = statsWith(maxed)
    for (const v of [...Object.values(stats.fireball), ...Object.values(stats.shield)]) expect(v).toBeGreaterThan(0)
  })
})

describe('applyUpgrades', () => {
  it('sem upgrades, a magia em jogo é a base', () => {
    applyUpgrades({})
    expect(liveFireball).toEqual(FIREBALL)
    expect(liveShield).toEqual(SHIELD)
  })

  it('soma e multiplica por nível, sem acumular ao rodar de novo', () => {
    const levels = { 'fireball-damage': 2, 'fireball-rate': 1, 'shield-duration': 1 }
    applyUpgrades(levels)
    applyUpgrades(levels)
    expect(liveFireball.damage).toBe(FIREBALL.damage + 8)
    expect(liveFireball.cooldown).toBeCloseTo(FIREBALL.cooldown * 0.85)
    expect(liveShield.duration).toBe(SHIELD.duration + 1.5)
    expect(liveFireball.speed).toBe(FIREBALL.speed)
  })

  it('o painel muda a base e o upgrade vale por cima', () => {
    FIREBALL.damage = 20
    applyUpgrades({ 'fireball-damage': 1 })
    expect(liveFireball.damage).toBe(24)
  })
})

describe('purchase', () => {
  it('cobra o preço do próximo nível e sobe um', () => {
    const first = purchase({}, 100, 'fireball-damage')
    expect(first).toEqual({ levels: { 'fireball-damage': 1 }, gold: 100 - UPGRADES[0].costs[0] })
  })

  it('recusa sem ouro, no máximo ou id desconhecido', () => {
    const u = UPGRADES[0]
    expect(purchase({}, u.costs[0] - 1, u.id)).toBeNull()
    expect(purchase({ [u.id]: u.costs.length }, 9999, u.id)).toBeNull()
    expect(nextCost(u, u.costs.length)).toBeNull()
    expect(purchase({}, 9999, 'nao-existe')).toBeNull()
  })
})
