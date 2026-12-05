import { describe, expect, it } from 'vitest'
import { distanceToBlock, type Block } from './stage'
import { CELL, generateDungeon, roomCenter } from './dungeon'
import { generateLevel, type Level } from './level'
import { COVER_GAP, COVER_HEIGHT, rectGap, WALL_CLEARANCE, type Rect } from './rooms'
import { walkableMask } from './shell'
import { CEILING_TOP, CORRIDOR_HEIGHT, PIT_DEPTH, terrainFootprints } from './terrain'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)
const LEVELS = SEEDS.map((seed) => generateLevel(seed))
/** Raio da cápsula do jogador (m), igual a `render/playerCrouch`. */
const PLAYER_RADIUS = 0.35
const STEP = 0.5

function blockContains(b: Block, x: number, z: number, pad = 0): boolean {
  return Math.abs(x - b.position[0]) < b.size[0] / 2 + pad && Math.abs(z - b.position[2]) < b.size[2] / 2 + pad
}

const bottomOf = (b: Block) => b.position[1] - b.size[1] / 2
const topOf = (b: Block) => b.position[1] + b.size[1] / 2

/** Bloco que barra quem anda no chão (y = 0): nem degrau baixo (autostep), nem teto. */
function obstructs(b: Block): boolean {
  return bottomOf(b) < 1.8 && topOf(b) > 0.4
}

describe('generateLevel', () => {
  it('é determinística e não muda o layout da masmorra', () => {
    expect(generateLevel(1)).toEqual(generateLevel(1))
    expect(generateLevel(1)).not.toEqual(generateLevel(2))
    expect(generateLevel(42).dungeon).toEqual(generateDungeon(42))
  })

  it('cobertura só em sala de combate, dentro da sala, longe da parede, do relevo e com vão entre peças', () => {
    for (const { dungeon, cover, terrain } of LEVELS) {
      dungeon.rooms.forEach((room, i) => {
        const pieces = cover[i]
        if (room.kind !== 'combat') return expect(pieces).toEqual([])
        const relief = terrainFootprints(terrain[i])
        // Sala sem relevo sempre tem cobertura; com relevo, as plataformas e fossos já quebram a linha de tiro.
        if (relief.length === 0) expect(pieces.length).toBeGreaterThanOrEqual(1)
        for (const p of pieces) for (const r of relief) expect(rectGap(p, r)).toBeGreaterThanOrEqual(COVER_GAP)
        for (const p of pieces) {
          expect(p.x).toBeGreaterThanOrEqual(room.x * CELL + WALL_CLEARANCE - 1e-9)
          expect(p.z).toBeGreaterThanOrEqual(room.z * CELL + WALL_CLEARANCE - 1e-9)
          expect(p.x + p.w).toBeLessThanOrEqual((room.x + room.w) * CELL - WALL_CLEARANCE + 1e-9)
          expect(p.z + p.d).toBeLessThanOrEqual((room.z + room.d) * CELL - WALL_CLEARANCE + 1e-9)
        }
        for (let a = 0; a < pieces.length; a++) {
          for (let b = a + 1; b < pieces.length; b++) expect(rectGap(pieces[a], pieces[b])).toBeGreaterThanOrEqual(COVER_GAP)
        }
      })
    }
  })

  it('blocos na altura certa: paredes até o topo, chão grosso até y = 0, cobertura acima do pulo', () => {
    for (const level of LEVELS.slice(0, 50)) {
      for (const b of level.blocks) {
        if (b.kind === 'wall') expect([bottomOf(b), topOf(b)]).toEqual([0, CEILING_TOP])
        if (b.kind === 'floor') expect([bottomOf(b), topOf(b)]).toEqual([-PIT_DEPTH, 0])
        if (b.kind === 'cover') expect([bottomOf(b), topOf(b)]).toEqual([0, COVER_HEIGHT])
        if (b.kind === 'ceiling') expect(topOf(b)).toBe(CEILING_TOP)
      }
    }
  })

  it('toda sala tem teto na altura dela; todo corredor tem teto baixo', () => {
    for (const level of LEVELS.slice(0, 50)) {
      const ceilings = level.blocks.filter((b) => b.kind === 'ceiling')
      level.dungeon.rooms.forEach((room, i) => {
        const c = roomCenter(room)
        const above = ceilings.filter((b) => blockContains(b, c.x * CELL, c.z * CELL))
        expect(above.map(bottomOf)).toEqual([level.terrain[i].height])
      })
      for (const cell of level.dungeon.corridors.flatMap((k) => k.cells)) {
        const above = ceilings.filter((b) => blockContains(b, (cell.x + 0.5) * CELL, (cell.z + 0.5) * CELL))
        expect(above.map(bottomOf)).toEqual([CORRIDOR_HEIGHT])
      }
    }
  })

  it('o chão tem buraco só nos fossos', () => {
    for (const level of LEVELS.slice(0, 50)) {
      const floors = level.blocks.filter((b) => b.kind === 'floor')
      const pits = level.terrain.flatMap((t) => t.pits)
      for (const pit of pits) {
        expect(floors.some((b) => blockContains(b, pit.x + pit.w / 2, pit.z + pit.d / 2))).toBe(false)
      }
      const { x, z } = level.spawn
      // Um pouco fora do centro: o centro da sala pode cair bem na emenda de dois blocos de chão.
      expect(floors.some((b) => blockContains(b, x + 0.01, z + 0.01))).toBe(true)
    }
  })

  it('nenhuma parede ocupa célula de sala ou corredor', () => {
    for (const { dungeon, walls } of LEVELS.slice(0, 50)) {
      const mask = walkableMask(dungeon)
      const cells = Math.sqrt(mask.length)
      for (const w of walls) {
        for (const c of rectCells(w)) expect(mask[(c.z + 1) * cells + (c.x + 1)]).toBe(0)
      }
    }
  })
})

/** Células da grade cobertas por um retângulo de parede. */
function rectCells(r: Rect): { x: number; z: number }[] {
  const cells: { x: number; z: number }[] = []
  for (let z = r.z / CELL; z < (r.z + r.d) / CELL; z++) {
    for (let x = r.x / CELL; x < (r.x + r.w) / CELL; x++) cells.push({ x, z })
  }
  return cells
}

/** Grade fina de amostras (STEP m) cobrindo o mapa com uma célula de borda. */
type Samples = { min: number; n: number }

function samplesFor(level: Level): Samples {
  return { min: -CELL, n: Math.ceil((level.size + 2 * CELL) / STEP) + 1 }
}

function toIndex(s: Samples, x: number, z: number): number {
  return Math.round((z - s.min) / STEP) * s.n + Math.round((x - s.min) / STEP)
}

/** Marca as amostras onde o centro do jogador não cabe (blocos inflados pelo raio). */
function markBlock(blocked: Uint8Array, s: Samples, b: Block): void {
  const clamp = (v: number) => Math.min(s.n - 1, Math.max(0, v))
  const edge = (axis: 0 | 2, sign: number) => (b.position[axis] + sign * (b.size[axis] / 2 + PLAYER_RADIUS) - s.min) / STEP
  for (let j = clamp(Math.floor(edge(2, -1))); j <= clamp(Math.ceil(edge(2, 1))); j++) {
    for (let i = clamp(Math.floor(edge(0, -1))); i <= clamp(Math.ceil(edge(0, 1))); i++) {
      if (blockContains(b, s.min + i * STEP, s.min + j * STEP, PLAYER_RADIUS)) blocked[j * s.n + i] = 1
    }
  }
}

/** Barra o centro do jogador nos blocos que atrapalham no chão e sobre os fossos (sem folga: a beira ainda segura). */
function blockedSamples(level: Level, s: Samples): Uint8Array {
  const blocked = new Uint8Array(s.n * s.n)
  for (const b of level.blocks) if (obstructs(b)) markBlock(blocked, s, b)
  for (const pit of level.terrain.flatMap((t) => t.pits)) {
    const asBlock: Block = { position: [pit.x + pit.w / 2, 0, pit.z + pit.d / 2], size: [pit.w - 2 * PLAYER_RADIUS, 1, pit.d - 2 * PLAYER_RADIUS] }
    markBlock(blocked, s, asBlock)
  }
  return blocked
}

function onBorder(s: Samples, k: number): boolean {
  const i = k % s.n
  const j = Math.floor(k / s.n)
  return i === 0 || j === 0 || i === s.n - 1 || j === s.n - 1
}

/** Flood fill a partir do centro da sala de spawn. */
function reachable(level: Level): { reached: (x: number, z: number) => boolean; leaked: boolean } {
  const s = samplesFor(level)
  const blocked = blockedSamples(level, s)
  const seen = new Uint8Array(s.n * s.n)
  const start = roomCenter(level.dungeon.rooms[level.dungeon.spawn])
  const queue = [toIndex(s, start.x * CELL, start.z * CELL)]
  seen[queue[0]] = 1
  let leaked = false
  while (queue.length > 0) {
    const k = queue.pop() as number
    if (onBorder(s, k)) leaked = true
    for (const next of [k + 1, k - 1, k + s.n, k - s.n]) {
      if (next < 0 || next >= s.n * s.n || seen[next] || blocked[next]) continue
      seen[next] = 1
      queue.push(next)
    }
  }
  return { reached: (x, z) => seen[toIndex(s, x, z)] === 1, leaked }
}
describe('generateLevel: dá para andar', () => {
  it('do spawn alcança todas as portas e o centro da saída, sem vazar para fora das paredes', () => {
    for (const level of LEVELS.slice(0, 40)) {
      const { reached, leaked } = reachable(level)
      expect(leaked).toBe(false)
      for (const c of level.dungeon.corridors) {
        for (const door of c.doors) expect(reached((door.x + 0.5) * CELL, (door.z + 0.5) * CELL)).toBe(true)
      }
      const exit = roomCenter(level.dungeon.rooms[level.dungeon.exit])
      expect(reached(exit.x * CELL, exit.z * CELL)).toBe(true)
    }
  })

  it('do spawn alcança o pé da escada de toda plataforma', () => {
    for (const level of LEVELS.slice(0, 40)) {
      const { reached } = reachable(level)
      for (const p of level.terrain.flatMap((t) => t.platforms)) {
        const [low, next] = [p.stairs[0], p.stairs[1] ?? p]
        const center = (r: Rect) => ({ x: r.x + r.w / 2, z: r.z + r.d / 2 })
        const a = center(low)
        const b = center(next)
        const len = Math.hypot(a.x - b.x, a.z - b.z)
        expect(reached(a.x + ((a.x - b.x) / len) * 1, a.z + ((a.z - b.z) / len) * 1)).toBe(true)
      }
    }
  })
})

describe('generateLevel: spawn do jogador', () => {
  it('nasce no centro da sala de spawn, longe de qualquer bloco', () => {
    for (const level of LEVELS) {
      const room = level.dungeon.rooms[level.dungeon.spawn]
      const c = roomCenter(room)
      expect(level.spawn.x).toBeCloseTo(c.x * CELL)
      expect(level.spawn.z).toBeCloseTo(c.z * CELL)
      for (const b of level.blocks.filter(obstructs)) expect(distanceToBlock(b, level.spawn.x, level.spawn.z)).toBeGreaterThan(2 * PLAYER_RADIUS)
    }
  })

  it('olha para uma porta da sala de spawn', () => {
    for (const level of LEVELS) {
      const { x, z, yaw } = level.spawn
      const lookX = -Math.sin(yaw)
      const lookZ = -Math.cos(yaw)
      const doors = level.dungeon.corridors.flatMap((k) => k.doors).filter((d) => d.room === level.dungeon.spawn)
      const facing = doors.some((d) => {
        const dx = (d.x + 0.5) * CELL - x
        const dz = (d.z + 0.5) * CELL - z
        return (dx * lookX + dz * lookZ) / Math.hypot(dx, dz) > 0.999
      })
      expect(facing).toBe(true)
    }
  })
})

describe('generateLevel: portal de saída', () => {
  it('fica no centro da sala de saída, longe de bloco e de inimigo', () => {
    for (const level of LEVELS) {
      const room = level.dungeon.rooms[level.dungeon.exit]
      const c = roomCenter(room)
      expect(level.portal.x).toBeCloseTo(c.x * CELL)
      expect(level.portal.z).toBeCloseTo(c.z * CELL)
      for (const b of level.blocks.filter(obstructs)) expect(distanceToBlock(b, level.portal.x, level.portal.z)).toBeGreaterThan(2)
      expect(level.enemies.some((e) => e.room === level.dungeon.exit)).toBe(false)
    }
  })
})
