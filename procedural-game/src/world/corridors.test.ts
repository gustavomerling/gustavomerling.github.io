import { describe, expect, it } from 'vitest'
import { createRng } from '../engine/rng'
import { doorSlots, lPath, routeCorridors, type Cell, type Corridor } from './corridors'
import { generateDungeon, MAP_CELLS, type Room } from './dungeon'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)
const DUNGEONS = SEEDS.map((seed) => generateDungeon(seed))

function inside(cell: Cell, r: Room): boolean {
  return cell.x >= r.x && cell.x < r.x + r.w && cell.z >= r.z && cell.z < r.z + r.d
}

function touches(cell: Cell, r: Room): boolean {
  const around = [
    { x: cell.x + 1, z: cell.z },
    { x: cell.x - 1, z: cell.z },
    { x: cell.x, z: cell.z + 1 },
    { x: cell.x, z: cell.z - 1 },
  ]
  return around.some((c) => inside(c, r))
}

/** Quantas vezes o corredor muda de direção. */
function turns(cells: Cell[]): number {
  let count = 0
  for (let i = 2; i < cells.length; i++) {
    const before = cells[i - 1].x - cells[i - 2].x
    const now = cells[i].x - cells[i - 1].x
    if (before !== now) count++
  }
  return count
}

function forEachCorridor(fn: (c: Corridor, rooms: Room[]) => void): void {
  for (const d of DUNGEONS) for (const c of d.corridors) fn(c, d.rooms)
}

describe('corredores da masmorra', () => {
  it('são determinísticos por seed', () => {
    expect(generateDungeon(42).corridors).toEqual(generateDungeon(42).corridors)
  })

  it('existe um corredor para cada ligação, na mesma ordem', () => {
    for (const d of DUNGEONS) {
      expect(d.corridors.map((c) => [c.a, c.b])).toEqual(d.edges)
    }
  })

  it('nenhum corredor atravessa sala nenhuma (nem as que ele liga)', () => {
    forEachCorridor((c, rooms) => {
      for (const cell of c.cells) for (const r of rooms) expect(inside(cell, r)).toBe(false)
    })
  })

  it('nenhum corredor encosta em outra sala; nas suas, só a porta encosta', () => {
    forEachCorridor((c, rooms) => {
      c.cells.forEach((cell, i) => {
        const isEnd = i === 0 || i === c.cells.length - 1
        rooms.forEach((r, ri) => {
          const ownDoor = (i === 0 && ri === c.a) || (i === c.cells.length - 1 && ri === c.b)
          if (!isEnd || !ownDoor) expect(touches(cell, r)).toBe(false)
        })
      })
    })
  })

  it('vai de porta a porta, contínuo, dentro do mapa e com no máximo uma curva', () => {
    forEachCorridor((c) => {
      const [from, to] = c.doors
      expect(c.cells[0]).toEqual({ x: from.x, z: from.z })
      expect(c.cells[c.cells.length - 1]).toEqual({ x: to.x, z: to.z })
      for (let i = 1; i < c.cells.length; i++) {
        const step = Math.abs(c.cells[i].x - c.cells[i - 1].x) + Math.abs(c.cells[i].z - c.cells[i - 1].z)
        expect(step).toBe(1)
      }
      for (const cell of c.cells) {
        expect(Math.min(cell.x, cell.z)).toBeGreaterThanOrEqual(0)
        expect(Math.max(cell.x, cell.z)).toBeLessThan(MAP_CELLS)
      }
      expect(turns(c.cells)).toBeLessThanOrEqual(1)
    })
  })

  it('portas ficam na borda da sala certa, fora das quinas', () => {
    forEachCorridor((c, rooms) => {
      const [from, to] = c.doors
      expect(from.room).toBe(c.a)
      expect(to.room).toBe(c.b)
      for (const door of c.doors) {
        expect(doorSlots(rooms[door.room], door.room, door.side)).toContainEqual(door)
      }
    })
  })

  it('pode deixar sem corredor uma ligação que não cabe em L', () => {
    const rooms: Room[] = [
      { x: 0, z: 0, w: 5, d: 21, kind: 'combat' },
      { x: 8, z: 0, w: 5, d: 21, kind: 'combat' },
      { x: 16, z: 0, w: 5, d: 21, kind: 'combat' },
    ]
    // Salas da altura do mapa: a do meio bloqueia toda reta entre 0 e 2 e não sobra espaço para L.
    const routed = routeCorridors(createRng(1), rooms, [[0, 2], [0, 1]], 21)
    expect(routed[0]).toBeNull()
    expect(routed[1]).not.toBeNull()
  })
})

describe('lPath', () => {
  it('sai da porta na direção da parede antes de virar', () => {
    const cells = lPath({ room: 0, side: 'xMax', x: 5, z: 2 }, { room: 1, side: 'zMin', x: 9, z: 7 })
    expect(cells[1]).toEqual({ x: 6, z: 2 })
    expect(cells).toContainEqual({ x: 9, z: 2 })
    expect(cells).toHaveLength(4 + 5 + 1)
  })
})
