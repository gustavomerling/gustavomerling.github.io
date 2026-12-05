import { describe, expect, it } from 'vitest'
import { createRng, hashSeed } from './rng'

describe('createRng', () => {
  it('repete a mesma sequência para o mesmo seed', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect(Array.from({ length: 5 }, a.next)).toEqual(Array.from({ length: 5 }, b.next))
  })

  it('respeita os limites de int', () => {
    const rng = createRng(7)
    for (let i = 0; i < 1000; i++) {
      const n = rng.int(3, 6)
      expect(n).toBeGreaterThanOrEqual(3)
      expect(n).toBeLessThanOrEqual(6)
    }
  })
})

describe('hashSeed', () => {
  it('é estável e diferencia textos', () => {
    expect(hashSeed('abc')).toBe(hashSeed('abc'))
    expect(hashSeed('abc')).not.toBe(hashSeed('abd'))
  })
})
