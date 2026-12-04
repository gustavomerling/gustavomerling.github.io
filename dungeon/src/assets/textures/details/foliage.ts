import { eachPx, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

/** Verdes possíveis da folha (cada variante sorteia um, com um leve desvio). */
const GREENS: RGB[] = [
  [64, 108, 44], // verde médio
  [46, 90, 40], // verde escuro
  [92, 122, 48], // verde-amarelado
  [58, 96, 70], // verde-azulado
  [84, 100, 40], // oliva
  [110, 96, 42], // folha secando
]
const PETALS: RGB[] = [
  [196, 60, 54], // vermelho
  [216, 196, 84], // amarelo
  [150, 96, 190], // lilás
  [226, 226, 214], // branco
  [214, 120, 160], // rosa
  [70, 96, 196], // azul
  [222, 130, 50], // laranja
]
const HEARTS: RGB[] = [
  [230, 200, 80],
  [90, 50, 30],
  [240, 236, 200],
]

interface Leaf {
  x: number
  y: number
  /** direção da folha (unitária) */
  dx: number
  dy: number
  len: number
  wid: number
  shade: number
}

/** Forma da folha: largura (0..1) ao longo do comprimento f (0 = base, 1 = ponta). */
type LeafShape = (f: number) => number
const SHAPES: LeafShape[] = [
  (f) => Math.sin(Math.PI * f), // oval
  (f) => Math.sin(Math.PI * Math.min(1, f * 1.6)) * (1 - f * 0.6), // lança (larga na base)
  (f) => Math.sin(Math.PI * f) * 0.5, // capim (fina)
  (f) => Math.sqrt(Math.max(0, Math.sin(Math.PI * f))), // redonda
]

/** Forma da flor: está dentro? (rx, ry relativos ao centro, r = raio) e é o miolo? */
type Bloom = (rx: number, ry: number, r: number) => 0 | 1 | 2
const BLOOMS: Bloom[] = [
  // Bolinha com miolo
  (rx, ry, r) => {
    const d = Math.hypot(rx, ry)
    return d < r * 0.4 ? 2 : d < r ? 1 : 0
  },
  // Quatro pétalas em cruz
  (rx, ry, r) => {
    const d = Math.hypot(rx, ry)
    if (d < r * 0.35) return 2
    return d < r && Math.min(Math.abs(rx), Math.abs(ry)) < r * 0.45 ? 1 : 0
  },
  // Sino (pendente, mais largo embaixo)
  (rx, ry, r) => (ry > -r && ry < r * 0.8 && Math.abs(rx) < r * (0.4 + (ry + r) * 0.35 / r) ? 1 : 0),
  // Margarida: anel de pétalas e miolo grande
  (rx, ry, r) => {
    const d = Math.hypot(rx, ry)
    if (d < r * 0.5) return 2
    const a = Math.atan2(ry, rx)
    return d < r * (0.8 + 0.3 * Math.cos(a * 6)) ? 1 : 0
  },
]

const pick = <T,>(rng: Rng, list: T[]) => list[Math.floor(rng() * list.length)]

/** Folhas saindo de um ponto na base, abrindo em leque para cima. */
function makeLeaves(rng: Rng, count: number, spread: number, len: [number, number], wid: [number, number], reach: number): Leaf[] {
  const leaves: Leaf[] = []
  for (let i = 0; i < count; i++) {
    // Ângulos estratificados: o leque fica cheio por igual, sem bolos
    const a = (((i + 0.2 + rng() * 0.6) / count) * 2 - 1) * spread
    const dist = 4 + rng() * reach
    const dx = Math.sin(a)
    const dy = -Math.cos(a)
    leaves.push({
      x: 16 + dx * dist,
      y: 31 + dy * dist,
      dx,
      dy,
      len: len[0] + rng() * (len[1] - len[0]),
      wid: wid[0] + rng() * (wid[1] - wid[0]),
      shade: 0.75 + rng() * 0.5,
    })
  }
  return leaves
}

/**
 * Folhagem com TRANSPARÊNCIA recortada (use o material 'cutout'). A textura
 * inteira é uma planta: base no meio de baixo. Vai em planos cruzados.
 * Cada variante sorteia o verde, o formato e o número de folhas, o quanto
 * a planta abre, e — nas flores — a cor, o formato e o tamanho das flores.
 */
function makeFoliage(id: string, name: string, seed: number, flowers: boolean, onlyShape?: number): TextureDef {
  return {
    id,
    name,
    category: 'detail',
    size: 32,
    seed,
    relief: 2,
    variants: 8,
    paint(img, rng, height) {
      const green = scaleRGB(pick(rng, GREENS), 0.9 + rng() * 0.2)
      const stem = scaleRGB(green, 0.7)
      const sorted = pick(rng, SHAPES)
      const shape = onlyShape === undefined ? sorted : SHAPES[onlyShape]
      const grass = shape === SHAPES[2]
      // Folha redonda é larga: menos folhas, senão vira um bolo só
      const round = shape === SHAPES[3]
      const count = (flowers ? 9 : 11) + Math.floor(rng() * 6) + (grass ? 8 : 0) - (round ? 4 : 0)
      const spread = 0.9 + rng() * 0.45
      const leaves = makeLeaves(
        rng,
        count,
        spread,
        grass ? [7, 12] : [4, 8],
        grass ? [1, 1.6] : round ? [1.4, 2.2] : [1.6, 3.2],
        flowers ? 12 + rng() * 6 : 10 + rng() * 10,
      )
      // Flores: uma ou duas cores, formato e tamanho; só em parte das folhas
      const petals = [pick(rng, PETALS), pick(rng, PETALS)]
      const heart = pick(rng, HEARTS)
      const bloom = pick(rng, BLOOMS)
      const bloomR = 1.4 + rng() * 1.2
      const bloomChance = 0.45 + rng() * 0.45
      const blooms = flowers ? leaves.filter(() => rng() < bloomChance) : []
      const bloomColor = new Map(blooms.map((l) => [l, rng() < 0.75 ? petals[0] : petals[1]]))
      const alpha = new Uint8Array(32 * 32)
      eachPx(
        img,
        (x, y) => {
          const i = y * 32 + x
          let best: { c: RGB; h: number } | null = null
          // Flores por cima de tudo
          for (const l of blooms) {
            const cx = l.x + l.dx * l.len * 0.95
            const cy = l.y + l.dy * l.len * 0.95
            const k = bloom(x + 0.5 - cx, y + 0.5 - cy, bloomR)
            if (k) {
              best = k === 2 ? { c: heart, h: 0.9 } : { c: scaleRGB(bloomColor.get(l)!, 0.85 + l.shade * 0.2), h: 0.8 }
              break
            }
          }
          if (!best)
            for (const l of leaves) {
              // Coordenadas na folha: ao longo (s) e de lado (t)
              const rx = x + 0.5 - l.x
              const ry = y + 0.5 - l.y
              const s = rx * l.dx + ry * l.dy
              const t = rx * -l.dy + ry * l.dx
              const f = (s + l.len * 0.3) / (l.len * 1.3)
              if (f <= 0 || f >= 1) continue
              const w = l.wid * shape(f)
              if (Math.abs(t) < w) {
                // Contorno escuro separa folhas sobrepostas
                const rib = Math.abs(t) < 0.5 || Math.abs(t) > w - 0.6
                // Ponta mais clara, base mais escura
                const c = mixRGB(scaleRGB(green, l.shade), [200, 210, 120], f * 0.12)
                best = { c: scaleRGB(c, (rib ? 0.75 : 1) * (t > 0 ? 1.08 : 0.92)), h: rib ? 0.5 : 0.7 }
                break
              }
            }
          // Hastes: da base (16,31) até cada folha
          if (!best)
            for (const l of leaves) {
              const vx = l.x - 16
              const vy = l.y - 31
              const k = Math.max(0, Math.min(1, ((x + 0.5 - 16) * vx + (y + 0.5 - 31) * vy) / (vx * vx + vy * vy)))
              if (Math.hypot(x + 0.5 - 16 - vx * k, y + 0.5 - 31 - vy * k) < 0.6) {
                best = { c: stem, h: 0.5 }
                break
              }
            }
          alpha[i] = best ? 255 : 0
          return best ? px(best.c, best.h) : px([0, 0, 0], 0.5)
        },
        height,
      )
      for (let i = 0; i < alpha.length; i++) img.data[i * 4 + 3] = alpha[i]
    },
  }
}

/** Folhagem verde (vasos, arbustos). */
export const foliage = makeFoliage('foliage', 'Folhagem', 8812, false)
/** Folhagem com flores. */
export const flowers = makeFoliage('flowers', 'Flores', 8813, true)
/** Capim: só folhas finas e compridas (touceiras de capim alto). */
export const grass = makeFoliage('grass', 'Capim', 8814, false, 2)
