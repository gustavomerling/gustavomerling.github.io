import { eachPx, hash, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

const LEAD: RGB = [46, 46, 52]

interface Glass {
  c: RGB
  /** opacidade 0..255 */
  a: number
  /** peso no sorteio */
  w: number
}

const CLEAR: Glass = { c: [150, 176, 150], a: 110, w: 1 }
const PALE: Glass = { c: [188, 186, 150], a: 120, w: 1 }
const AMBER: Glass = { c: [196, 150, 60], a: 170, w: 1 }
const GOLDEN: Glass = { c: [214, 186, 90], a: 160, w: 1 }
const RUBY: Glass = { c: [150, 40, 36], a: 185, w: 1 }
const BLUE: Glass = { c: [50, 72, 150], a: 185, w: 1 }
const GREEN: Glass = { c: [52, 116, 64], a: 175, w: 1 }
const VIOLET: Glass = { c: [96, 52, 120], a: 185, w: 1 }

/** Esquemas de cor: quais vidros e com que peso. */
const SCHEMES: { glass: Glass[]; weights: number[] }[] = [
  { glass: [CLEAR, AMBER, RUBY, BLUE], weights: [6, 1, 1, 1] }, // casa: quase tudo claro
  { glass: [PALE, CLEAR], weights: [3, 2] }, // simples, sem cor
  { glass: [RUBY, BLUE, GOLDEN, GREEN, VIOLET], weights: [3, 3, 2, 1, 1] }, // capela: rico
  { glass: [AMBER, GOLDEN, PALE, RUBY], weights: [3, 3, 2, 1] }, // quente
  { glass: [BLUE, GREEN, CLEAR, VIOLET], weights: [3, 2, 2, 1] }, // frio
]

/** Resultado de um desenho para um pixel: é chumbo? qual peça de vidro (id)? brilho da borda (0..1). */
interface Cell {
  lead: boolean
  id: number
  /** peça "especial" (centro de rodela, faixa da borda): pode usar outra cor */
  role: number
  edge: number
}

type Design = (x: number, y: number, s: number) => Cell

const DESIGNS: Design[] = [
  // Losangos
  (x, y, s) => {
    const a = (x + y) % s
    const b = (x - y + 64) % s
    return { lead: a === 0 || b === 0, id: Math.floor((x + y) / s) * 31 + Math.floor((x - y + 64) / s), role: 0, edge: Math.min(a, s - a, b, s - b) / (s / 2) }
  },
  // Quadrados (vidraça de taverna)
  (x, y, s) => {
    const a = x % s
    const b = y % s
    return { lead: a === 0 || b === 0, id: Math.floor(x / s) * 17 + Math.floor(y / s), role: 0, edge: Math.min(a, s - a, b, s - b) / (s / 2) }
  },
  // Rodelas (fundos de garrafa) com os vãos entre elas
  (x, y, s) => {
    const cx = Math.floor(x / s) * s + s / 2
    const cy = Math.floor(y / s) * s + s / 2
    const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy)
    const r = s / 2 - 0.5
    if (Math.abs(d - r) < 0.7) return { lead: true, id: 0, role: 0, edge: 0 }
    if (d < r) return { lead: false, id: Math.floor(x / s) * 17 + Math.floor(y / s), role: d < r * 0.3 ? 2 : 1, edge: 1 - d / r }
    // Vão entre 4 rodelas: peça própria
    return { lead: false, id: 999 + Math.round(x / s) * 17 + Math.round(y / s), role: 0, edge: 0.3 }
  },
  // Faixa de borda colorida + losangos no meio
  (x, y, s) => {
    const e = Math.min(x, y, 31 - x, 31 - y)
    if (e === 4) return { lead: true, id: 0, role: 0, edge: 0 }
    if (e < 4) {
      const t = e === Math.min(x, 31 - x) ? y : x
      return { lead: t % 6 === 0, id: 500 + Math.floor(t / 6) + (x < y ? 50 : 0), role: 3, edge: Math.min(t % 6, 6 - (t % 6)) / 3 }
    }
    const a = (x + y) % s
    const b = (x - y + 64) % s
    return { lead: a === 0 || b === 0, id: Math.floor((x + y) / s) * 31 + Math.floor((x - y + 64) / s), role: 0, edge: Math.min(a, s - a, b, s - b) / (s / 2) }
  },
]

function weighted(rng: number, glass: Glass[], weights: number[]): Glass {
  const total = weights.reduce((a, b) => a + b, 0)
  let r = rng * total
  for (let i = 0; i < glass.length; i++) if ((r -= weights[i]) < 0) return glass[i]
  return glass[0]
}

const pick = <T,>(rng: Rng, list: T[]) => list[Math.floor(rng() * list.length)]

/**
 * Vitral: peças de vidro unidas por chumbo, com TRANSPARÊNCIA (canal alfa:
 * chumbo opaco, vidro translúcido). Use com o material 'glass'.
 * Cada variante sorteia o desenho (losangos, quadrados, rodelas, borda
 * colorida), o tamanho das peças e o esquema de cores. Um ladrilho = um painel.
 */
export const leadedGlass: TextureDef = {
  id: 'leaded-glass',
  name: 'Vitral de Chumbo',
  category: 'detail',
  size: 32,
  seed: 1250,
  relief: 3,
  variants: 8,
  paint(img, rng, height) {
    const design = pick(rng, DESIGNS)
    // Rodelas precisam caber inteiras no painel (32 / 8 = 4 por lado)
    const s = design === DESIGNS[2] ? 8 : pick(rng, [6, 8, 8, 10])
    const scheme = pick(rng, SCHEMES)
    const salt = Math.floor(rng() * 1e6)
    // Cor fixa para peças especiais (centro de rodela, faixa da borda)
    const special = pick(rng, [AMBER, RUBY, BLUE, GOLDEN, GREEN])
    const alpha = new Uint8Array(32 * 32)
    eachPx(
      img,
      (x, y) => {
        const i = y * 32 + x
        const border = x === 0 || y === 0 || x === 31 || y === 31
        const cell = design(x, y, s)
        if (border || cell.lead) {
          alpha[i] = 255
          return px(scaleRGB(LEAD, (x + y) % 4 === 0 ? 1.25 : 1), 0.8)
        }
        const g = cell.role >= 2 ? special : weighted(hash(cell.id * 7 + salt), scheme.glass, scheme.weights)
        alpha[i] = g.a
        // Vidro soprado: mais grosso (claro) nas bordas da peça, bolhas aqui e ali
        const bubble = hash(x * 131 + y * 17 + salt) > 0.96 ? 1.2 : 1
        return px(scaleRGB(g.c, (0.85 + (1 - cell.edge) * 0.25) * bubble), 0.3 + cell.edge * 0.1)
      },
      height,
    )
    for (let i = 0; i < alpha.length; i++) img.data[i * 4 + 3] = alpha[i]
  },
}
