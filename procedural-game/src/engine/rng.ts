/** Gerador determinístico (mulberry32). Toda aleatoriedade do jogo passa por aqui. */
export type Rng = {
  /** Float em [0, 1). */
  next: () => number
  /** Inteiro em [min, max]. */
  int: (min: number, max: number) => number
  /** Float em [min, max). */
  range: (min: number, max: number) => number
  pick: <T>(items: readonly T[]) => T
}

export function createRng(seed: number): Rng {
  let state = seed >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const range = (min: number, max: number) => min + next() * (max - min)
  const int = (min: number, max: number) => Math.floor(range(min, max + 1))
  const pick = <T,>(items: readonly T[]) => items[int(0, items.length - 1)]
  return { next, int, range, pick }
}

/** Converte qualquer texto (ex.: ?seed=abc) num seed numérico estável. */
export function hashSeed(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  }
  return h >>> 0
}
