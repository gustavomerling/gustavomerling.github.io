/**
 * Ruído determinístico para o mundo infinito: hash inteiro, value noise 2D
 * (interpolação quíntica), fbm, ruído "ridged" e domain warp. Tudo puro
 * (sem three, sem Math.random): mesma seed = mesmo mundo, em qualquer ordem
 * de geração dos chunks.
 */

/** Hash inteiro de (x, z, seed) → uint32 (mistura no estilo do murmur/xxhash). */
export function hashInt(x: number, z: number, seed: number): number {
  let h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(z | 0, 0x165667b1) ^ Math.imul(seed | 0, 0x9e3779b1)
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b)
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35)
  return (h ^ (h >>> 16)) >>> 0
}

/** Hash 0..1 de uma posição inteira. */
export function hash01(x: number, z: number, seed: number): number {
  return hashInt(x, z, seed) / 4294967296
}

/** Deriva uma seed nova de uma seed + um "canal" (cada ruído usa o seu). */
export function subSeed(seed: number, k: number): number {
  return hashInt(k, 0x5bd1e995, seed)
}

/** mulberry32: RNG pequeno para quando a ordem das escolhas é fixa (lotes, ruas). */
export function createRng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const quintic = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)

/** Value noise 2D em [-1, 1], contínuo e com derivada contínua. */
export function valueNoise(x: number, z: number, seed: number): number {
  const ix = Math.floor(x)
  const iz = Math.floor(z)
  const fx = quintic(x - ix)
  const fz = quintic(z - iz)
  const a = hash01(ix, iz, seed)
  const b = hash01(ix + 1, iz, seed)
  const c = hash01(ix, iz + 1, seed)
  const d = hash01(ix + 1, iz + 1, seed)
  const top = a + (b - a) * fx
  const bot = c + (d - c) * fx
  return (top + (bot - top) * fz) * 2 - 1
}

/**
 * fbm: soma de oitavas de value noise. Resultado normalizado para ~[-1, 1]
 * (divide pela soma das amplitudes). Cada oitava gira um pouco (evita os
 * eixos da grade aparecerem no relevo).
 */
export function fbm(x: number, z: number, seed: number, octaves = 4, gain = 0.5, lacunarity = 2): number {
  let sum = 0
  let amp = 1
  let norm = 0
  let px = x
  let pz = z
  for (let o = 0; o < octaves; o++) {
    sum += amp * valueNoise(px, pz, seed + o * 1013)
    norm += amp
    amp *= gain
    // Rotação de ~37° + escala a cada oitava
    const rx = px * 0.8 - pz * 0.6
    const rz = px * 0.6 + pz * 0.8
    px = rx * lacunarity + 17.3
    pz = rz * lacunarity - 9.1
  }
  return sum / norm
}

/** Ridged fbm em [0, 1]: cristas finas (1 - |ruído|), bom para serras. */
export function ridged(x: number, z: number, seed: number, octaves = 3, gain = 0.5): number {
  let sum = 0
  let amp = 1
  let norm = 0
  let px = x
  let pz = z
  for (let o = 0; o < octaves; o++) {
    const n = 1 - Math.abs(valueNoise(px, pz, seed + o * 733))
    sum += amp * n * n
    norm += amp
    amp *= gain
    const rx = px * 0.8 - pz * 0.6
    const rz = px * 0.6 + pz * 0.8
    px = rx * 2 + 5.7
    pz = rz * 2 + 3.3
  }
  return sum / norm
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
