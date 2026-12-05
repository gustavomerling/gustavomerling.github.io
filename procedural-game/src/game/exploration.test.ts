import { describe, expect, it } from 'vitest'
import { CELL, roomCenter } from '../world/dungeon'
import { generateLevel } from '../world/level'
import { createExploration, resetExploration, stepExploration } from './exploration'

function setup(seed: number) {
  const level = generateLevel(seed)
  const state = createExploration()
  resetExploration(state, level)
  return { level, state }
}

describe('névoa do minimapa', () => {
  it('começa vendo só a sala de spawn', () => {
    const { level, state } = setup(4)
    level.dungeon.rooms.forEach((_, i) => expect(state.rooms[i]).toBe(i === level.dungeon.spawn ? 1 : 0))
    expect([...state.corridors].every((v) => v === 0)).toBe(true)
  })

  it('pisar numa célula do corredor revela o corredor inteiro, e só ele', () => {
    const { level, state } = setup(4)
    const cell = level.dungeon.corridors[0].cells[1]
    stepExploration(state, { x: (cell.x + 0.5) * CELL, z: (cell.z + 0.5) * CELL })
    expect(state.corridors[0]).toBe(1)
    // Corredores podem se cruzar: os outros só aparecem se essa célula for deles também.
    level.dungeon.corridors.forEach((c, i) => {
      if (i > 0 && !c.cells.some((k) => k.x === cell.x && k.z === cell.z)) expect(state.corridors[i]).toBe(0)
    })
  })

  it('entrar na sala revela a sala e sobe a versão uma vez só', () => {
    const { level, state } = setup(4)
    const exit = level.dungeon.exit
    const c = roomCenter(level.dungeon.rooms[exit])
    const before = state.version
    stepExploration(state, { x: c.x * CELL, z: c.z * CELL })
    stepExploration(state, { x: c.x * CELL, z: c.z * CELL })
    expect(state.rooms[exit]).toBe(1)
    expect(state.version).toBe(before + 1)
  })

  it('fora do mapa não quebra nem revela nada', () => {
    const { state } = setup(4)
    const before = state.version
    stepExploration(state, { x: -5, z: 1e4 })
    expect(state.version).toBe(before)
  })
})
