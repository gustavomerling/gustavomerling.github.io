import type { Rng } from './rng'

/**
 * Kit de ferramentas para texturas procedurais.
 * Tudo aqui é "tileável": as bordas casam, então a textura repete sem costura.
 */

export type RGB = [number, number, number]

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)
const mod = (n: number, m: number) => ((n % m) + m) % m

export function mixRGB(a: RGB, b: RGB, t: number): RGB {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]
}

export function scaleRGB(c: RGB, s: number): RGB {
  return [c[0] * s, c[1] * s, c[2] * s]
}

export function setPx(img: ImageData, x: number, y: number, c: RGB) {
  const i = (y * img.width + x) * 4
  img.data[i] = c[0] < 0 ? 0 : c[0] > 255 ? 255 : c[0]
  img.data[i + 1] = c[1] < 0 ? 0 : c[1] > 255 ? 255 : c[1]
  img.data[i + 2] = c[2] < 0 ? 0 : c[2] > 255 ? 255 : c[2]
  img.data[i + 3] = 255
}

export function getPx(img: ImageData, x: number, y: number): RGB {
  const i = (mod(y, img.height) * img.width + mod(x, img.width)) * 4
  return [img.data[i], img.data[i + 1], img.data[i + 2]]
}

/** Pixel com cor + altura (0 = fundo, 1 = mais saliente) para o relevo. */
export interface Px {
  c: RGB
  h: number
}

/** Atalho para devolver cor e altura num `eachPx`. */
export const px = (c: RGB, h: number): Px => ({ c, h })

/**
 * Percorre todos os pixels; u,v em [0,1).
 * A função devolve só a cor (altura fica como está) ou `px(cor, altura)`.
 */
export function eachPx(
  img: ImageData,
  fn: (x: number, y: number, u: number, v: number) => RGB | Px,
  height?: Float32Array,
) {
  const { width: w, height: h } = img
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const r = fn(x, y, x / w, y / h)
      if (Array.isArray(r)) setPx(img, x, y, r)
      else {
        setPx(img, x, y, r.c)
        if (height) height[y * w + x] = r.h
      }
    }
}

/**
 * Converte mapa de altura em normal map (espaço tangente, padrão OpenGL:
 * verde = +V). Tileável: as bordas consultam o lado oposto.
 * `strength` multiplica a inclinação: maior = relevo mais marcado.
 */
export function heightToNormal(height: Float32Array, size: number, strength: number): ImageData {
  const out = new ImageData(size, size)
  const at = (x: number, y: number) => height[mod(y, size) * size + mod(x, size)]
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      // Canvas: y cresce para baixo; na textura (flipY) v cresce para cima
      const du = (at(x + 1, y) - at(x - 1, y)) * 0.5 * strength
      const dv = (at(x, y - 1) - at(x, y + 1)) * 0.5 * strength
      const len = Math.hypot(du, dv, 1)
      const i = (y * size + x) * 4
      out.data[i] = ((-du / len) * 0.5 + 0.5) * 255
      out.data[i + 1] = ((-dv / len) * 0.5 + 0.5) * 255
      out.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255
      out.data[i + 3] = 255
    }
  return out
}

/** Suaviza 0→1 entre a e b (útil para chanfros na altura). */
export function ramp(v: number, a: number, b: number) {
  return clamp01((v - a) / (b - a))
}

/**
 * Value noise periódico: grade `cells` x `cells` que se repete.
 * Retorna f(u, v) em [0,1], com u,v em [0,1).
 */
export function createNoise(rng: Rng, cellsX: number, cellsY = cellsX) {
  const grid = new Float32Array(cellsX * cellsY).map(() => rng())
  const at = (ix: number, iy: number) => grid[mod(iy, cellsY) * cellsX + mod(ix, cellsX)]
  return (u: number, v: number) => {
    const x = u * cellsX
    const y = v * cellsY
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    const fx = smooth(x - ix)
    const fy = smooth(y - iy)
    const a = lerp(at(ix, iy), at(ix + 1, iy), fx)
    const b = lerp(at(ix, iy + 1), at(ix + 1, iy + 1), fx)
    return lerp(a, b, fy)
  }
}

/** Fractal (fBm): soma oitavas de ruído, cada uma com o dobro de frequência. */
export function createFbm(rng: Rng, baseCells: number, octaves = 4, baseCellsY = baseCells) {
  const layers = Array.from({ length: octaves }, (_, o) =>
    createNoise(rng, baseCells << o, baseCellsY << o),
  )
  return (u: number, v: number) => {
    let sum = 0
    let amp = 0.5
    let norm = 0
    for (const n of layers) {
      sum += n(u, v) * amp
      norm += amp
      amp *= 0.5
    }
    return sum / norm
  }
}

/**
 * Células de Voronoi periódicas (pedras, paralelepípedos, rachaduras).
 * Retorna distância ao centro mais próximo (f1), ao segundo (f2) e id da célula.
 */
export function createCells(rng: Rng, cells: number, jitter = 0.8) {
  const pts: [number, number][] = []
  for (let j = 0; j < cells; j++)
    for (let i = 0; i < cells; i++)
      pts.push([(i + 0.5 + (rng() - 0.5) * jitter) / cells, (j + 0.5 + (rng() - 0.5) * jitter) / cells])

  return (u: number, v: number) => {
    const ci = Math.floor(u * cells)
    const cj = Math.floor(v * cells)
    let f1 = Infinity
    let f2 = Infinity
    let id = 0
    for (let dj = -1; dj <= 1; dj++)
      for (let di = -1; di <= 1; di++) {
        const ii = ci + di
        const jj = cj + dj
        const k = mod(jj, cells) * cells + mod(ii, cells)
        // desloca o ponto para a cópia vizinha (wrap)
        const px = pts[k][0] + Math.floor(ii / cells)
        const py = pts[k][1] + Math.floor(jj / cells)
        const d = Math.hypot(u - px, v - py) * cells
        if (d < f1) {
          f2 = f1
          f1 = d
          id = k
        } else if (d < f2) f2 = d
      }
    return { f1, f2, id }
  }
}

/** Hash determinístico de um inteiro -> [0,1) (variação por tijolo/tábua). */
export function hash(n: number): number {
  let t = (n * 0x9e3779b1) >>> 0
  t = Math.imul(t ^ (t >>> 15), 0x85ebca6b)
  t = Math.imul(t ^ (t >>> 13), 0xc2b2ae35)
  return ((t ^ (t >>> 16)) >>> 0) / 4294967296
}

/**
 * Reduz a paleta para `levels` tons por canal — aproxima o visual
 * de 256 cores dos jogos de 1996.
 */
export function posterize(img: ImageData, levels = 24) {
  const step = 255 / (levels - 1)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.round(d[i] / step) * step
    d[i + 1] = Math.round(d[i + 1] / step) * step
    d[i + 2] = Math.round(d[i + 2] / step) * step
  }
}
