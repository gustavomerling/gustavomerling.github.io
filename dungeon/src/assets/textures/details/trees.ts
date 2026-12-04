import { createFbm, createNoise, eachPx, hash, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

/**
 * Tons de casca. A variante sorteia um (o primeiro número do rng).
 */
const BARK_TONES: RGB[] = [
  [96, 70, 48], // castanho
  [66, 52, 40], // castanho escuro
  [118, 110, 98], // cinza (faia)
  [106, 70, 50], // avermelhado
  [86, 80, 60], // cinza-oliva
  [150, 142, 124], // claro (bétula)
]
const BARK_SEED = 6101

const pick = <T,>(rng: Rng, list: T[]) => list[Math.floor(rng() * list.length)]

/** Casca de tronco: sulcos verticais e algumas rachaduras. Repete na vertical (tronco empilhado sem costura). */
export const treeBark: TextureDef = {
  id: 'tree-bark',
  name: 'Casca de Árvore',
  category: 'detail',
  size: 32,
  seed: BARK_SEED,
  relief: 4,
  variants: 6,
  paint(img, rng, height) {
    const tone = scaleRGB(pick(rng, BARK_TONES), 0.92 + rng() * 0.16)
    const dark = scaleRGB(tone, 0.45)
    const light = mixRGB(tone, [200, 190, 170], 0.18)
    // Ruído esticado na vertical: sulcos longos
    const ridges = createFbm(rng, 8, 3, 2)
    const wobble = createNoise(rng, 4, 4)
    const moss = createFbm(rng, 3, 3)
    const mossy = rng() < 0.4
    eachPx(
      img,
      (_x, _y, u, v) => {
        const r = ridges(u + (wobble(u, v) - 0.5) * 0.08, v)
        const furrow = r < 0.42
        // Faixas finas na horizontal (lenticelas da bétula / placas da casca)
        const band = hash(Math.floor(v * 32) * 31 + Math.floor(u * 6)) < 0.08
        let c = furrow ? mixRGB(dark, tone, (r - 0.25) * 3) : mixRGB(tone, light, (r - 0.42) * 1.6)
        if (band && !furrow) c = scaleRGB(c, 0.7)
        if (mossy && moss(u, v) > 0.62) c = mixRGB(c, [70, 96, 44], 0.55)
        return px(c, furrow ? 0.2 + r * 0.4 : 0.5 + r * 0.4)
      },
      height,
    )
  },
}

/** Tons de folhagem: maioria verde, alguns de outono. */
const LEAF_TONES: RGB[] = [
  [62, 104, 42],
  [44, 86, 38],
  [86, 118, 46],
  [52, 92, 66],
  [78, 96, 40],
  [60, 110, 50],
  [150, 112, 40], // amarelando
  [156, 74, 36], // outono
]

/**
 * Tufo de copa: um punhado de folhinhas num contorno irregular, com
 * TRANSPARÊNCIA recortada (material 'cutout'). Não repete: vai inteiro num
 * plano, e vários planos cruzados formam um tufo (como os arbustos).
 */
export const leaves: TextureDef = {
  id: 'leaves',
  name: 'Tufo de Folhas',
  category: 'detail',
  size: 32,
  seed: 6202,
  relief: 2,
  variants: 8,
  paint(img, rng, height) {
    const tone = scaleRGB(pick(rng, LEAF_TONES), 0.9 + rng() * 0.2)
    const S = 32
    const alpha = new Uint8Array(S * S)
    const col: (RGB | null)[] = Array(S * S).fill(null)
    const hgt = new Float32Array(S * S).fill(0.3)
    // Raminhos do centro para fora (aparecem nos buracos)
    const twig = scaleRGB(tone, 0.45)
    for (let k = 0; k < 5; k++) {
      const a = rng() * Math.PI * 2
      for (let r = 0; r < 11; r += 0.5) {
        const x = Math.floor(16 + Math.cos(a) * r)
        const y = Math.floor(17 + Math.sin(a) * r * 0.8)
        col[y * S + x] = twig
        hgt[y * S + x] = 0.4
      }
    }
    // Folhinhas: elipses pequenas espalhadas num contorno redondo e irregular
    const lobes = Array.from({ length: 5 }, () => [rng() * Math.PI * 2, 0.8 + rng() * 0.35] as const)
    const reach = (a: number) => 13 * Math.max(...lobes.map(([la, s]) => s * (0.75 + 0.25 * Math.cos(a - la))))
    for (let i = 0; i < 70; i++) {
      const a = rng() * Math.PI * 2
      const d = Math.sqrt(rng()) * reach(a)
      const cx = 16 + Math.cos(a) * d
      const cy = 16.5 + Math.sin(a) * d * 0.85
      const dir = rng() * Math.PI
      const len = 2 + rng() * 1.6
      const wid = 1 + rng() * 0.7
      // Folhas da borda e de baixo mais escuras (volume)
      const shade = (0.7 + rng() * 0.45) * (1 - Math.max(0, cy - 16) / 40)
      const c = mixRGB(scaleRGB(tone, shade), [210, 220, 130], rng() * 0.12)
      const dx = Math.cos(dir)
      const dy = Math.sin(dir)
      for (let y = Math.floor(cy - 4); y <= cy + 4; y++)
        for (let x = Math.floor(cx - 4); x <= cx + 4; x++) {
          if (x < 0 || y < 0 || x >= S || y >= S) continue
          const rx = x + 0.5 - cx
          const ry = y + 0.5 - cy
          const s = (rx * dx + ry * dy) / len
          const t = (-rx * dy + ry * dx) / wid
          const q = s * s + t * t
          if (q > 1) continue
          col[y * S + x] = q > 0.6 ? scaleRGB(c, 0.8) : c
          hgt[y * S + x] = 0.5 + (1 - q) * 0.4
        }
    }
    eachPx(
      img,
      (x, y) => {
        const c = col[y * S + x]
        alpha[y * S + x] = c ? 255 : 0
        return px(c ?? [0, 0, 0], hgt[y * S + x])
      },
      height,
    )
    for (let i = 0; i < alpha.length; i++) img.data[i * 4 + 3] = alpha[i]
  },
}
/** Gramado: chão de grama curta, com folhas desenhadas e um ou outro trevo/florzinha. */
export const meadow: TextureDef = {
  id: 'meadow',
  name: 'Gramado',
  category: 'floor',
  size: 64,
  seed: 6303,
  relief: 2,
  variants: 4,
  paint(img, rng, height) {
    const base = mixRGB([58, 92, 38], [84, 108, 44], rng())
    const patch = createFbm(rng, 4, 3)
    const S = 64
    const col = new Float32Array(S * S).fill(-1)
    const hgt = new Float32Array(S * S).fill(0.3)
    // Folhas de grama: tracinhos quase verticais, com volta nas bordas (repete)
    for (let i = 0; i < 900; i++) {
      const x0 = rng() * S
      const y0 = rng() * S
      const len = 2 + rng() * 4
      const lean = (rng() - 0.5) * 0.9
      const shade = 0.7 + rng() * 0.6
      for (let k = 0; k < len; k++) {
        const x = Math.floor(x0 + lean * k + S) % S
        const y = Math.floor(y0 - k + S) % S
        col[y * S + x] = shade * (0.85 + (k / len) * 0.3)
        hgt[y * S + x] = 0.5 + (k / len) * 0.4
      }
    }
    // Florzinhas e trevos esparsos
    const dots: [number, number, RGB][] = Array.from({ length: 6 }, () => [
      Math.floor(rng() * S),
      Math.floor(rng() * S),
      pick(rng, [[230, 226, 200], [220, 200, 80], [180, 120, 200]] as RGB[]),
    ])
    eachPx(
      img,
      (x, y, u, v) => {
        for (const [dx, dy, c] of dots) if (Math.abs(x - dx) + Math.abs(y - dy) <= 1) return px(c, 0.9)
        const p = patch(u, v)
        const ground = mixRGB(scaleRGB(base, 0.55), [70, 56, 36], p < 0.38 ? 0.5 : 0)
        const s = col[y * S + x]
        const c = s < 0 ? ground : mixRGB(scaleRGB(base, s), [150, 160, 70], (p - 0.5) * 0.4)
        return px(c, hgt[y * S + x])
      },
      height,
    )
  },
}
