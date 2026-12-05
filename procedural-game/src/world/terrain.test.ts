import { describe, expect, it } from 'vitest'
import { createRng } from '../engine/rng'
import { CELL, generateDungeon } from './dungeon'
import { DOOR_CLEAR, FEATURE_GAP, rampCorners, STEP_MAX_RISE, type Platform, type Ramp } from './features'
import { generateLevel } from './level'
import { levelLights } from './lights'
import { rectGap, type Rect } from './rooms'
import { CORRIDOR_HEIGHT, generateTerrain, terrainFootprints } from './terrain'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)
const LEVELS = SEEDS.map((seed) => generateLevel(seed))
const EPS = 1e-9
/** Conjurador em pé (1,9 m) mais folga até o teto. */
const HEADROOM = 2.5

function distanceToRect(r: Rect, x: number, z: number): number {
  return Math.hypot(Math.max(r.x - x, 0, x - (r.x + r.w)), Math.max(r.z - z, 0, z - (r.z + r.d)))
}

function touches(a: Rect, b: Rect): boolean {
  return Math.abs(rectGap(a, b)) < 1e-6
}

describe('relevo das salas', () => {
  it('é determinístico', () => {
    const d = generateDungeon(5)
    expect(generateTerrain(createRng(1), d)).toEqual(generateTerrain(createRng(1), d))
  })

  it('spawn e saída sem relevo; salas mais altas que o corredor', () => {
    for (const { dungeon, terrain } of LEVELS) {
      dungeon.rooms.forEach((room, i) => {
        expect(terrain[i].height).toBeGreaterThan(CORRIDOR_HEIGHT)
        if (room.kind === 'combat') return
        expect(terrain[i].platforms).toEqual([])
        expect(terrain[i].pits).toEqual([])
      })
    }
  })

  it('tudo dentro da sala, longe das portas e com vão entre peças', () => {
    for (const { dungeon, terrain } of LEVELS) {
      dungeon.rooms.forEach((room, i) => {
        const x0 = room.x * CELL
        const z0 = room.z * CELL
        const doors = dungeon.corridors.flatMap((c) => c.doors).filter((d) => d.room === i)
        const pieces = [...terrain[i].platforms.map((p) => [p, ...p.stairs]), ...terrain[i].pits.map((p) => [p])]
        for (const r of terrainFootprints(terrain[i])) {
          expect(r.x).toBeGreaterThanOrEqual(x0 - EPS)
          expect(r.z).toBeGreaterThanOrEqual(z0 - EPS)
          expect(r.x + r.w).toBeLessThanOrEqual(x0 + room.w * CELL + EPS)
          expect(r.z + r.d).toBeLessThanOrEqual(z0 + room.d * CELL + EPS)
          for (const d of doors) expect(distanceToRect(r, (d.x + 0.5) * CELL, (d.z + 0.5) * CELL)).toBeGreaterThanOrEqual(DOOR_CLEAR - EPS)
        }
        const pairs = pieces.flatMap((a, k) => pieces.slice(k + 1).flatMap((b) => a.flatMap((ra) => b.map((rb) => [ra, rb]))))
        for (const [ra, rb] of pairs) expect(rectGap(ra, rb)).toBeGreaterThanOrEqual(FEATURE_GAP - EPS)
      })
    }
  })

  it('fossos alinhados às células da grade', () => {
    for (const { terrain } of LEVELS) {
      for (const p of terrain.flatMap((t) => t.pits)) {
        for (const v of [p.x, p.z, p.w, p.d]) expect(v / CELL).toBeCloseTo(Math.round(v / CELL))
      }
    }
  })

  it('toda plataforma tem escada que sobe andando: degraus colados, cada um até STEP_MAX_RISE acima do anterior', () => {
    const check = (p: Platform) => {
      const chain = [...p.stairs, p]
      expect(chain[0].top).toBeLessThanOrEqual(STEP_MAX_RISE + EPS)
      for (let k = 1; k < chain.length; k++) {
        expect(chain[k].top - chain[k - 1].top).toBeLessThanOrEqual(STEP_MAX_RISE + EPS)
        expect(chain[k].top).toBeGreaterThan(chain[k - 1].top)
        expect(touches(chain[k], chain[k - 1])).toBe(true)
      }
    }
    for (const { terrain } of LEVELS) for (const p of terrain.flatMap((t) => t.platforms)) check(p)
  })

  it('a rampa invisível sai do chão, passa pela quina de cada degrau e chega ao topo colada na plataforma', () => {
    /** Altura da rampa a `t` m da beira alta (0 = colada na plataforma). */
    const length = (r: Ramp) => (r.rise === 'xMin' || r.rise === 'xMax' ? r.w : r.d)
    const fromHigh = (r: Ramp, q: Rect) => {
      if (r.rise === 'xMax') return r.x + r.w - q.x
      if (r.rise === 'xMin') return q.x + q.w - r.x
      if (r.rise === 'zMax') return r.z + r.d - q.z
      return q.z + q.d - r.z
    }
    for (const { terrain } of LEVELS.slice(0, 100)) {
      for (const p of terrain.flatMap((t) => t.platforms)) {
        const r = p.ramp
        expect(r.top).toBe(p.top)
        expect(touches(r, p)).toBe(true)
        expect(Math.atan(r.top / length(r))).toBeLessThan((35 * Math.PI) / 180)
        for (const step of p.stairs) {
          expect(rectGap(step, r)).toBeLessThan(0)
          // A quina de fora do degrau fica na superfície da rampa.
          expect(r.top * (1 - fromHigh(r, step) / length(r))).toBeCloseTo(step.top)
        }
        const ys = rampCorners(r).filter((_, k) => k % 3 === 1)
        expect(ys.filter((y) => y === 0)).toHaveLength(4)
        expect(ys.filter((y) => y === p.top)).toHaveLength(2)
      }
    }
  })

  it('cabe um conjurador em pé em cima de qualquer plataforma', () => {
    for (const { terrain } of LEVELS) {
      for (const t of terrain) for (const p of t.platforms) expect(t.height - p.top).toBeGreaterThanOrEqual(HEADROOM)
    }
  })

  it('aparece de tudo ao longo das seeds: plataforma alta, tablado e fosso', () => {
    const all = LEVELS.flatMap((l) => l.terrain)
    expect(all.filter((t) => t.platforms.some((p) => p.top > 2)).length).toBeGreaterThan(100)
    expect(all.filter((t) => t.platforms.some((p) => p.top < 2)).length).toBeGreaterThan(100)
    expect(all.filter((t) => t.pits.length > 0).length).toBeGreaterThan(100)
  })
})

describe('luzes do nível', () => {
  it('são determinísticas e toda sala tem lâmpada abaixo do teto', () => {
    const level = LEVELS[0]
    expect(levelLights(SEEDS[0], level.dungeon, level.terrain)).toEqual(level.lights)
    for (const level of LEVELS.slice(0, 50)) {
      level.dungeon.rooms.forEach((room, i) => {
        const inside = level.lights.filter(
          (l) => l.fixture && l.x > room.x * CELL && l.x < (room.x + room.w) * CELL && l.z > room.z * CELL && l.z < (room.z + room.d) * CELL,
        )
        expect(inside.length).toBeGreaterThanOrEqual(1)
        for (const l of inside) expect(l.y).toBeLessThan(level.terrain[i].height)
      })
    }
  })

  it('todo corredor tem lâmpada; todo fosso tem brilho de lava', () => {
    for (const level of LEVELS.slice(0, 50)) {
      for (const c of level.dungeon.corridors) {
        const lit = level.lights.some((l) => c.cells.some((k) => Math.floor(l.x / CELL) === k.x && Math.floor(l.z / CELL) === k.z))
        expect(lit).toBe(true)
      }
      const pits = level.terrain.flatMap((t) => t.pits)
      expect(level.lights.filter((l) => !l.fixture)).toHaveLength(pits.length)
    }
  })
})
