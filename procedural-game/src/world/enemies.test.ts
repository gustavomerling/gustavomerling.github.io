import { describe, expect, it } from 'vitest'
import { CELL } from './dungeon'
import {
  distanceToRect,
  doorCenter,
  ENEMIES_MAX,
  ENEMY_COVER_GAP,
  ENEMY_DOOR_DISTANCE,
  ENEMY_SPACING,
  ENEMY_WALL_GAP,
} from './enemies'
import { generateLevel } from './level'
import { distanceToBlock, type Block } from './stage'

/** Altura do conjurador (m), igual a `game/enemy`. */
const BODY = 1.9
const bottomOf = (b: Block) => b.position[1] - b.size[1] / 2
const topOf = (b: Block) => b.position[1] + b.size[1] / 2

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)
const LEVELS = SEEDS.map((seed) => generateLevel(seed))
const EPS = 1e-9

describe('inimigos do nível', () => {
  it('são determinísticos', () => {
    expect(generateLevel(9).enemies).toEqual(generateLevel(9).enemies)
    expect(generateLevel(9).enemies).not.toEqual(generateLevel(10).enemies)
  })

  it('só em sala de combate, de 1 a ENEMIES_MAX por sala', () => {
    for (const { dungeon, enemies } of LEVELS) {
      dungeon.rooms.forEach((room, i) => {
        const count = enemies.filter((e) => e.room === i).length
        if (room.kind !== 'combat') return expect(count).toBe(0)
        expect(count).toBeGreaterThanOrEqual(1)
        expect(count).toBeLessThanOrEqual(ENEMIES_MAX)
      })
    }
  })

  it('dentro da sala, longe da parede e da cobertura; nenhum bloco atravessa o corpo', () => {
    for (const level of LEVELS) {
      for (const e of level.enemies) {
        const room = level.dungeon.rooms[e.room as number]
        const y = e.y ?? 0
        expect(e.x).toBeGreaterThanOrEqual(room.x * CELL + ENEMY_WALL_GAP - EPS)
        expect(e.z).toBeGreaterThanOrEqual(room.z * CELL + ENEMY_WALL_GAP - EPS)
        expect(e.x).toBeLessThanOrEqual((room.x + room.w) * CELL - ENEMY_WALL_GAP + EPS)
        expect(e.z).toBeLessThanOrEqual((room.z + room.d) * CELL - ENEMY_WALL_GAP + EPS)
        for (const r of level.cover[e.room as number]) expect(distanceToRect(r, e.x, e.z)).toBeGreaterThanOrEqual(ENEMY_COVER_GAP)
        for (const b of level.blocks) {
          const clear = topOf(b) <= y + EPS || bottomOf(b) >= y + BODY || distanceToBlock(b, e.x, e.z) >= ENEMY_COVER_GAP
          expect(clear).toBe(true)
        }
      }
    }
  })

  it('pisa em algo sólido: chão ou topo de plataforma, nunca sobre fosso', () => {
    for (const level of LEVELS) {
      for (const e of level.enemies) {
        const y = e.y ?? 0
        const support = level.blocks.some((b) => Math.abs(topOf(b) - y) < EPS && distanceToBlock(b, e.x, e.z) === 0)
        expect(support).toBe(true)
        for (const pit of level.terrain[e.room as number].pits) expect(distanceToRect(pit, e.x, e.z)).toBeGreaterThanOrEqual(ENEMY_COVER_GAP)
      }
    }
  })

  it('sala com plataforma põe conjurador em cima dela', () => {
    let rooms = 0
    let above = 0
    for (const level of LEVELS) {
      level.terrain.forEach((t, i) => {
        if (!t.platforms.some((p) => p.top > 2)) return
        rooms++
        if (level.enemies.some((e) => e.room === i && (e.y ?? 0) > 0)) above++
      })
    }
    expect(rooms).toBeGreaterThan(50)
    expect(above / rooms).toBeGreaterThan(0.9)
  })

  it('longe das portas da sala e uns dos outros', () => {
    for (const { dungeon, enemies } of LEVELS) {
      const doors = dungeon.corridors.flatMap((c) => c.doors)
      for (const e of enemies) {
        for (const d of doors.filter((k) => k.room === e.room)) {
          const c = doorCenter(d)
          expect(Math.hypot(c.x - e.x, c.z - e.z)).toBeGreaterThanOrEqual(ENEMY_DOOR_DISTANCE)
        }
        const mates = enemies.filter((o) => o !== e && o.room === e.room)
        for (const o of mates) expect(Math.hypot(o.x - e.x, o.z - e.z)).toBeGreaterThanOrEqual(ENEMY_SPACING)
      }
    }
  })
})
