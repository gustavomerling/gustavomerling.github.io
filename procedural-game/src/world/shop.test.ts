import { describe, expect, it } from 'vitest'
import { RUN_FLOORS } from './difficulty'
import { CELL, roomCenter } from './dungeon'
import { generateLevel } from './level'
import { pickShopRoom, SHOP_FROM_FLOOR } from './shop'

// Cada nível leva ~15 ms: poucas seeds por teste.
const SEEDS = Array.from({ length: 16 }, (_, i) => i * 65537 + 5)

function degree(level: ReturnType<typeof generateLevel>, room: number): number {
  return level.dungeon.edges.filter(([a, b]) => a === room || b === room).length
}

describe('sala de loja', () => {
  it('não existe antes do andar 2 e existe em todo andar a partir dele, inclusive no do chefe', () => {
    for (const seed of SEEDS.slice(0, 6)) {
      for (let floor = 1; floor <= RUN_FLOORS; floor++) {
        const level = generateLevel(seed, floor)
        const shops = level.dungeon.rooms.filter((r) => r.kind === 'shop')
        expect(shops.length).toBe(floor >= SHOP_FROM_FLOOR ? 1 : 0)
        expect(level.shop !== null).toBe(floor >= SHOP_FROM_FLOOR)
      }
    }
  })

  it('mesma seed, mesma sala de loja, em qualquer andar', () => {
    for (const seed of SEEDS.slice(0, 6)) {
      const room = generateLevel(seed, 2).shop?.room
      expect(generateLevel(seed, 2).shop).toEqual(generateLevel(seed, 2).shop)
      for (let floor = 3; floor <= RUN_FLOORS; floor++) expect(generateLevel(seed, floor).shop?.room).toBe(room)
    }
  })

  it('é uma sala de combate do andar 1: nunca o início nem a saída; sem saída se houver uma', () => {
    for (const seed of SEEDS) {
      const plain = generateLevel(seed, 1)
      const room = pickShopRoom(seed, plain.dungeon)
      expect(plain.dungeon.rooms[room].kind).toBe('combat')
      const deadEnds = plain.dungeon.rooms.filter((r, i) => r.kind === 'combat' && degree(plain, i) === 1)
      if (deadEnds.length > 0) expect(degree(plain, room)).toBe(1)
    }
  })

  it('não tem inimigo, relevo nem cobertura; o altar fica no centro, no chão livre', () => {
    for (const seed of SEEDS) {
      const level = generateLevel(seed, 2)
      const shop = level.shop!
      const c = roomCenter(level.dungeon.rooms[shop.room])
      expect(shop).toEqual({ room: shop.room, x: c.x * CELL, z: c.z * CELL })
      expect(level.enemies.some((e) => e.room === shop.room)).toBe(false)
      expect(level.terrain[shop.room].platforms).toEqual([])
      expect(level.terrain[shop.room].pits).toEqual([])
      expect(level.cover[shop.room]).toEqual([])
    }
  })

  it('as outras salas ficam iguais às do andar sem loja', () => {
    for (const seed of SEEDS.slice(0, 8)) {
      const plain = generateLevel(seed, 1)
      const shopped = generateLevel(seed, 2)
      const room = shopped.shop!.room
      plain.dungeon.rooms.forEach((r, i) => {
        if (i === room) return
        expect(shopped.dungeon.rooms[i]).toEqual(r)
        expect(shopped.terrain[i]).toEqual(plain.terrain[i])
        expect(shopped.cover[i]).toEqual(plain.cover[i])
      })
    }
  })
})
