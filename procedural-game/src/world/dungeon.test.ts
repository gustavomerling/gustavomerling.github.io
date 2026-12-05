import { describe, expect, it } from 'vitest'
import {
  generateDungeon,
  MAP_CELLS,
  ROOM_COUNT_MAX,
  ROOM_COUNT_MIN,
  ROOM_MAX,
  ROOM_MIN,
  roomsOverlap,
} from './dungeon'
import { hopDistances, minimumSpanningTree } from './graph'

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 1)
const DUNGEONS = SEEDS.map((seed) => generateDungeon(seed))

describe('generateDungeon', () => {
  it('é determinística por seed', () => {
    expect(generateDungeon(1)).toEqual(generateDungeon(1))
    expect(generateDungeon(1)).not.toEqual(generateDungeon(2))
  })

  it('gera de 6 a 10 salas dentro do mapa, com tamanho válido', () => {
    for (const { rooms } of DUNGEONS) {
      expect(rooms.length).toBeGreaterThanOrEqual(ROOM_COUNT_MIN)
      expect(rooms.length).toBeLessThanOrEqual(ROOM_COUNT_MAX)
      for (const r of rooms) {
        expect(Math.min(r.w, r.d)).toBeGreaterThanOrEqual(ROOM_MIN)
        expect(Math.max(r.w, r.d)).toBeLessThanOrEqual(ROOM_MAX)
        expect(r.x).toBeGreaterThanOrEqual(0)
        expect(r.z).toBeGreaterThanOrEqual(0)
        expect(r.x + r.w).toBeLessThanOrEqual(MAP_CELLS)
        expect(r.z + r.d).toBeLessThanOrEqual(MAP_CELLS)
        expect(Number.isInteger(r.x) && Number.isInteger(r.z)).toBe(true)
      }
    }
  })

  it('não sobrepõe salas e deixa espaço para corredor', () => {
    for (const { rooms } of DUNGEONS) {
      for (let a = 0; a < rooms.length; a++) {
        for (let b = a + 1; b < rooms.length; b++) expect(roomsOverlap(rooms[a], rooms[b])).toBe(false)
      }
    }
  })

  it('deixa todas as salas alcançáveis a partir do spawn', () => {
    for (const d of DUNGEONS) {
      expect(hopDistances(d.rooms.length, d.edges, d.spawn)).not.toContain(-1)
    }
  })

  it('não repete ligação nem liga sala a ela mesma', () => {
    for (const d of DUNGEONS) {
      const keys = d.edges.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`)
      expect(new Set(keys).size).toBe(keys.length)
      for (const [a, b] of d.edges) expect(a).not.toBe(b)
    }
  })

  it('spawn tem duas saídas e a saída é a sala mais longe dele', () => {
    for (const d of DUNGEONS) {
      expect(d.spawn).not.toBe(d.exit)
      expect(d.edges.filter(([a, b]) => a === d.spawn || b === d.spawn).length).toBeGreaterThanOrEqual(2)
      const hops = hopDistances(d.rooms.length, d.edges, d.spawn)
      expect(hops[d.exit]).toBe(Math.max(...hops))
      expect(d.rooms[d.spawn].kind).toBe('spawn')
      expect(d.rooms[d.exit].kind).toBe('exit')
      expect(d.rooms.filter((r) => r.kind === 'combat').length).toBe(d.rooms.length - 2)
    }
  })

  it('às vezes cria loops (mais ligações que a árvore)', () => {
    expect(DUNGEONS.some((d) => d.edges.length > d.rooms.length - 1)).toBe(true)
  })
})

describe('minimumSpanningTree', () => {
  it('liga todos os nós com n-1 arestas de menor peso', () => {
    const edges = [
      { a: 0, b: 1, weight: 1 },
      { a: 1, b: 2, weight: 5 },
      { a: 0, b: 2, weight: 2 },
      { a: 2, b: 3, weight: 1 },
    ]
    const tree = minimumSpanningTree(4, edges)
    expect(tree).toHaveLength(3)
    expect(tree.reduce((sum, e) => sum + e.weight, 0)).toBe(4)
  })
})
