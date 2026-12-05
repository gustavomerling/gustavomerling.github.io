/** Utilidades determinísticas do gerador de construções (mesma seed = mesma casa). */

/** mulberry32: RNG pequeno e determinístico. */
export function createRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export type Rng = () => number

export const key2 = (x: number, z: number) => `${x},${z}`
export const key3 = (x: number, y: number, z: number) => `${x},${y},${z}`
export const int = (r: Rng, min: number, max: number) => min + Math.floor(r() * (max - min + 1))
export const pick = <T>(r: Rng, list: readonly T[]): T => list[Math.floor(r() * list.length)]
export const chance = (r: Rng, p: number) => r() < p

/** Embaralha (Fisher–Yates) uma cópia da lista. */
export function shuffle<T>(r: Rng, list: readonly T[]): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Escolha ponderada: [valor, peso][]. */
export function weighted<T>(r: Rng, list: readonly (readonly [T, number])[]): T {
  const total = list.reduce((s, [, w]) => s + w, 0)
  let t = r() * total
  for (const [v, w] of list) {
    t -= w
    if (t <= 0) return v
  }
  return list[list.length - 1][0]
}

/** Hash estável 0..1 de uma célula (variação de textura sem gastar o RNG). */
export function hash3(x: number, y: number, z: number, salt = 0) {
  const s = Math.sin(x * 127.1 + y * 269.5 + z * 311.7 + salt * 74.7) * 43758.5453
  return s - Math.floor(s)
}
