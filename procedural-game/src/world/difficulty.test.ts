import { describe, expect, it } from 'vitest'
import { BASE_THREAT, DEPTH_CAP, floorThreat, isBossFloor, RUN_FLOORS } from './difficulty'
import { ENEMIES_CAP, ENEMIES_MAX, roomEnemyCap } from './enemies'
import { generateLevel } from './level'

// 40 seeds × 7 andares: cada nível leva ~15 ms (mapa grande), mais que isso estoura o tempo do teste.
const SEEDS = Array.from({ length: 40 }, (_, i) => i * 7919 + 1)
const FLOORS = [1, 2, 3, 4, 5, DEPTH_CAP, DEPTH_CAP + 5]

/** Conjuradores por sala (o chefe do último andar fica de fora: ele não entra no orçamento). */
function countPerRoom(seed: number, floor: number): number[] {
  const level = generateLevel(seed, floor)
  return level.dungeon.rooms.map((_, i) => level.enemies.filter((e) => e.room === i && e.kind !== 'boss').length)
}

describe('floorThreat', () => {
  it('andar 1 é a base: nada a mais, tudo ×1', () => {
    expect(BASE_THREAT).toEqual({ floor: 1, extraEnemies: 0, boltSpeed: 1, fireInterval: 1 })
    expect(floorThreat(0)).toEqual(floorThreat(1))
  })

  it('nunca fica mais fácil ao descer e para de subir no DEPTH_CAP', () => {
    for (let f = 2; f <= DEPTH_CAP + 4; f++) {
      const a = floorThreat(f - 1)
      const b = floorThreat(f)
      expect(b.extraEnemies).toBeGreaterThanOrEqual(a.extraEnemies)
      expect(b.boltSpeed).toBeGreaterThanOrEqual(a.boltSpeed)
      expect(b.fireInterval).toBeLessThanOrEqual(a.fireInterval)
    }
    const top = floorThreat(DEPTH_CAP)
    expect({ ...floorThreat(DEPTH_CAP + 10), floor: DEPTH_CAP }).toEqual(top)
    expect(top.fireInterval).toBeGreaterThan(0.4)
    expect(top.boltSpeed).toBeLessThan(2)
  })

  it('o último andar da run já é mais duro que o 1 nas três coisas', () => {
    const last = floorThreat(RUN_FLOORS)
    expect(last.extraEnemies).toBeGreaterThan(0)
    expect(last.boltSpeed).toBeGreaterThan(1)
    expect(last.fireInterval).toBeLessThan(1)
  })

  it('a curva cobre a run inteira e sobe todo andar, sem degrau maior que o do andar anterior ×2', () => {
    expect(DEPTH_CAP).toBe(RUN_FLOORS)
    const pressure = (f: number) => {
      const t = floorThreat(f)
      return ((1 + t.extraEnemies) * t.boltSpeed) / t.fireInterval
    }
    for (let f = 2; f <= RUN_FLOORS; f++) {
      expect(pressure(f)).toBeGreaterThan(pressure(f - 1))
      expect(pressure(f) - pressure(f - 1)).toBeLessThan(2 * (pressure(2) - pressure(1)) + 1e-9)
    }
  })

  it('só o último andar é do chefe', () => {
    for (let f = 1; f < RUN_FLOORS; f++) expect(isBossFloor(f)).toBe(false)
    expect(isBossFloor(RUN_FLOORS)).toBe(true)
  })
})

describe('generateLevel por andar', () => {
  it('é determinístico por seed + andar, e o andar 1 é o padrão', () => {
    expect(generateLevel(9, 4)).toEqual(generateLevel(9, 4))
    expect(generateLevel(9, 1)).toEqual(generateLevel(9))
    expect(generateLevel(9).threat).toEqual(BASE_THREAT)
    expect(generateLevel(9, 5).threat).toEqual(floorThreat(5))
  })

  // Do andar 1 para o 2 só muda a sala que vira loja: isso está em `shop.test.ts`.
  it('o andar não mexe no layout nem na cobertura', () => {
    const a = generateLevel(31, 2)
    const b = generateLevel(31, 6)
    expect(b.dungeon).toEqual(a.dungeon)
    expect(b.cover).toEqual(a.cover)
    expect(b.blocks).toEqual(a.blocks)
  })

  it('cada sala tem no máximo o teto do andar, nunca acima de ENEMIES_CAP', () => {
    for (const seed of SEEDS) {
      for (const floor of FLOORS) {
        const cap = roomEnemyCap(floorThreat(floor))
        expect(cap).toBeLessThanOrEqual(ENEMIES_CAP)
        for (const n of countPerRoom(seed, floor)) expect(n).toBeLessThanOrEqual(cap)
      }
    }
    expect(roomEnemyCap(BASE_THREAT)).toBe(ENEMIES_MAX)
  }, 30_000)

  it('mais fundo, cada sala mantém os inimigos do andar anterior e só ganha mais (menos a que virou loja)', () => {
    for (const seed of SEEDS.slice(0, 20)) {
      for (let floor = 2; floor <= RUN_FLOORS; floor++) {
        const shallow = generateLevel(seed, floor - 1).enemies
        const level = generateLevel(seed, floor)
        const shop = level.shop?.room
        for (const e of shallow.filter((k) => k.room !== shop)) expect(level.enemies).toContainEqual(e)
      }
    }
  }, 30_000)

  it('mais fundo, nenhuma sala perde inimigo (menos a loja) e o total do andar cresce', () => {
    let first = 0
    let last = 0
    for (const seed of SEEDS) {
      const shallow = countPerRoom(seed, 1)
      const deep = countPerRoom(seed, 5)
      const shop = generateLevel(seed, 5).shop?.room
      shallow.forEach((n, i) => i !== shop && expect(deep[i]).toBeGreaterThanOrEqual(n))
      first += shallow.reduce((a, n) => a + n, 0)
      last += deep.reduce((a, n) => a + n, 0)
    }
    expect(last).toBeGreaterThan(first * 1.2)
  })
})
