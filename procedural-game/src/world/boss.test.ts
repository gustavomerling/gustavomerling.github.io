import { describe, expect, it } from 'vitest'
import { RUN_FLOORS } from './difficulty'
import { CELL, roomCenter } from './dungeon'
import { generateLevel } from './level'

const SEEDS = Array.from({ length: 20 }, (_, i) => i * 104729 + 3)

describe('chefe no último andar', () => {
  it('só o último andar tem chefe, e ele é um só', () => {
    for (const seed of SEEDS.slice(0, 8)) {
      for (let floor = 1; floor < RUN_FLOORS; floor++) {
        const level = generateLevel(seed, floor)
        expect(level.final).toBe(false)
        expect(level.enemies.some((e) => e.kind === 'boss')).toBe(false)
      }
      const last = generateLevel(seed, RUN_FLOORS)
      expect(last.final).toBe(true)
      expect(last.enemies.filter((e) => e.kind === 'boss').length).toBe(1)
    }
  })

  it('nasce no centro da sala de saída, no chão, e é o único inimigo dela', () => {
    for (const seed of SEEDS) {
      const level = generateLevel(seed, RUN_FLOORS)
      const boss = level.enemies[level.enemies.length - 1]
      const exit = level.dungeon.exit
      const c = roomCenter(level.dungeon.rooms[exit])
      expect(boss).toEqual({ x: c.x * CELL, z: c.z * CELL, y: 0, room: exit, kind: 'boss' })
      expect(level.enemies.filter((e) => e.room === exit)).toEqual([boss])
      // O portal (que aparece quando ele morre) fica onde ele estava.
      expect(level.portal).toEqual({ x: boss.x, z: boss.z })
    }
  })

  it('a sala do chefe tem espaço para desviar: nada de cobertura nem relevo', () => {
    for (const seed of SEEDS) {
      const level = generateLevel(seed, RUN_FLOORS)
      const exit = level.dungeon.exit
      expect(level.cover[exit]).toEqual([])
      expect(level.terrain[exit].platforms).toEqual([])
      expect(level.terrain[exit].pits).toEqual([])
    }
  })

  it('é determinístico, e o chefe vem por último: os conjuradores antes dele são comuns', () => {
    for (const seed of SEEDS.slice(0, 8)) {
      const last = generateLevel(seed, RUN_FLOORS)
      expect(last).toEqual(generateLevel(seed, RUN_FLOORS))
      expect(last.enemies.slice(0, -1).every((e) => e.kind === undefined)).toBe(true)
    }
  })
})
