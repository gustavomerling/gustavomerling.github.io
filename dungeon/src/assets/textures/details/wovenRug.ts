import { createFbm, eachPx, hash, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

/** Paletas de tinturaria: campo, motivo, borda, escuro (contorno), claro (fios de destaque). */
interface Palette {
  field: RGB
  accent: RGB
  border: RGB
  dark: RGB
  light: RGB
}
const PALETTES: Palette[] = [
  { field: [124, 34, 28], accent: [178, 132, 58], border: [38, 40, 70], dark: [24, 18, 22], light: [206, 186, 140] }, // vermelho/ouro/anil
  { field: [40, 52, 96], accent: [196, 170, 120], border: [120, 46, 30], dark: [20, 20, 34], light: [220, 204, 168] }, // anil/creme/ferrugem
  { field: [58, 78, 44], accent: [176, 140, 60], border: [92, 52, 30], dark: [26, 28, 18], light: [196, 180, 130] }, // verde/ocre
  { field: [30, 26, 28], accent: [150, 36, 30], border: [168, 150, 112], dark: [12, 10, 10], light: [210, 196, 160] }, // preto/vermelho/marfim
  { field: [84, 40, 72], accent: [190, 150, 70], border: [36, 70, 72], dark: [26, 16, 24], light: [210, 190, 150] }, // púrpura/ouro/verde-água
  { field: [150, 96, 48], accent: [70, 34, 26], border: [52, 40, 30], dark: [30, 20, 14], light: [214, 190, 130] }, // mostarda/castanho
]

type Shape = (x: number, y: number) => number
/** Formas de medalhão (métrica: < raio = dentro). */
const MEDALLIONS: Shape[] = [
  (x, y) => Math.abs(x) + Math.abs(y), // losango
  (x, y) => Math.max(Math.abs(x), Math.abs(y), (Math.abs(x) + Math.abs(y)) * 0.72), // octógono
  (x, y) => Math.hypot(x, y) * 1.1, // roda
  (x, y) => Math.min(Math.max(Math.abs(x) * 2.2, Math.abs(y)), Math.max(Math.abs(x), Math.abs(y) * 2.2)), // cruz
]

/** Padrões do campo, em coordenadas da célula (lx, ly ∈ [-c/2, c/2)). Devolvem 0 = fundo, 1 = motivo, 2 = destaque. */
const FIELD_PATTERNS: ((lx: number, ly: number, c: number, row: number, col: number) => number)[] = [
  // Treliça de losangos com ponto no centro
  (lx, ly, c) => {
    const d = Math.abs(lx) + Math.abs(ly)
    return d < 1.2 ? 2 : d > c / 2 - 1.3 ? 1 : 0
  },
  // Estrelas de oito pontas
  (lx, ly, c) => {
    const d = Math.abs(lx) + Math.abs(ly)
    const a = Math.max(Math.abs(lx), Math.abs(ly))
    return Math.min(d * 0.75, a) < c * 0.2 ? (a < c * 0.08 ? 2 : 1) : 0
  },
  // Listras horizontais alternadas com pontilhado
  (lx, ly, c, row) => (Math.abs(ly) < c * 0.18 ? (row % 2 ? 1 : 2) : Math.abs(ly) > c * 0.42 && ((lx | 0) & 1) ? 1 : 0),
  // Gotas (boteh) alternando direção por coluna
  (lx, ly, c, _row, col) => {
    const s = col % 2 ? 1 : -1
    const d = Math.hypot(lx, ly + c * 0.1)
    const tail = Math.hypot(lx - s * c * 0.18, ly - c * 0.22)
    return d < c * 0.26 ? (d < c * 0.1 ? 2 : 1) : tail < c * 0.08 ? 1 : 0
  },
  // Xadrez de quadradinhos
  (lx, ly, c, row, col) => (Math.max(Math.abs(lx), Math.abs(ly)) < c * 0.3 ? ((row + col) % 2 ? 1 : 2) : 0),
]

/** Motivos da faixa de borda: t = posição ao longo da faixa, s = 0..1 através dela. */
const BORDER_PATTERNS: ((t: number, s: number) => number)[] = [
  (t, s) => (Math.abs((Math.abs((t % 8) - 4) / 4) - s) < 0.22 ? 1 : 0), // zigue-zague
  (t, s) => ((t % 6) < 3 && Math.abs(s - 0.5) < 0.25 ? 2 : 0), // contas
  (t, s) => (Math.abs(s - 0.5) < 0.12 ? 2 : (t % 4 < 2) !== s < 0.5 ? 1 : 0), // dente-de-cão
  (t, s) => (Math.abs(Math.abs((t % 10) - 5) / 5 + s - 1) < 0.25 || Math.abs(s - 0.5) > 0.38 ? 1 : 0), // gregas simplificadas
]

const pick = <T,>(rng: Rng, list: T[]) => list[Math.floor(rng() * list.length)]

/**
 * Tapete tecido. Cada variante sorteia paleta, motivo do campo, tamanho da
 * célula, medalhão central (forma e tamanho), quantas faixas de borda e o
 * motivo delas, franja e desgaste. Um ladrilho = um tapete inteiro.
 */
export const wovenRug: TextureDef = {
  id: 'woven-rug',
  name: 'Tapete Tecido',
  category: 'detail',
  size: 64,
  seed: 1312,
  relief: 2,
  variants: 8,
  paint(img, rng, height) {
    const pal = { ...pick(rng, PALETTES) }
    // Às vezes inverte campo e borda: tapete escuro com borda viva
    if (rng() < 0.3) [pal.field, pal.border] = [pal.border, pal.field]
    const fieldPattern = pick(rng, FIELD_PATTERNS)
    const cell = pick(rng, [8, 10, 12, 16])
    const medallion = rng() < 0.65 ? pick(rng, MEDALLIONS) : null
    const medalR = 9 + Math.floor(rng() * 9)
    const bands = 1 + Math.floor(rng() * 2)
    const bandW = 3 + Math.floor(rng() * 3)
    const bandPatterns = [pick(rng, BORDER_PATTERNS), pick(rng, BORDER_PATTERNS)]
    const fringe = rng() < 0.7
    const wear = createFbm(rng, 3, 3)
    const wearAmount = 0.15 + rng() * 0.35

    const color = (k: number, base: RGB) => (k === 1 ? pal.accent : k === 2 ? pal.light : base)

    eachPx(
      img,
      (x, y, u, v) => {
        const fx = x + 0.5 - 32
        const fy = y + 0.5 - 32
        const ax = Math.abs(fx)
        const ay = Math.abs(fy)
        // Distância até a borda do tapete (0 = beirada)
        const d = 32 - Math.max(ax, ay)
        let c: RGB
        let h = 0.5

        if (fringe && ay > 30) {
          // Franja nas pontas curtas: fios claros alternados
          c = x % 2 ? scaleRGB(pal.light, 0.9) : scaleRGB(pal.light, 0.6)
          h = 0.4
        } else if (d < 1.5) {
          c = pal.dark
        } else {
          // Faixas de borda, de fora para dentro, separadas por um fio escuro
          let inBand = -1
          let s = 0
          let edge = 1.5
          for (let b = 0; b < bands; b++) {
            if (d >= edge && d < edge + bandW) {
              inBand = b
              s = (d - edge) / bandW
            }
            edge += bandW + 1
          }
          if (inBand >= 0) {
            const t = ax > ay ? y : x
            c = color(bandPatterns[inBand](t, s), inBand % 2 ? pal.field : pal.border)
          } else if (d < edge) {
            // Fio escuro entre as faixas e entre a borda e o campo
            c = pal.dark
          } else {
            // Campo: padrão repetido + medalhão por cima
            // Células centradas no meio do tapete: o padrão fica simétrico
            const mod = (n: number) => ((n % cell) + cell) % cell
            const lx = mod(fx + cell / 2) - cell / 2
            const ly = mod(fy + cell / 2) - cell / 2
            const row = Math.floor((fy + cell / 2) / cell)
            const col = Math.floor((fx + cell / 2) / cell)
            c = color(fieldPattern(lx, ly, cell, Math.abs(row), Math.abs(col)), pal.field)
            if (medallion) {
              const m = medallion(fx, fy)
              if (m < medalR) c = m < medalR * 0.4 ? pal.light : m < medalR * 0.55 ? pal.accent : m > medalR - 1.5 ? pal.dark : pal.border
            }
          }
        }
        // Trama + desgaste (mais no meio, onde se pisa)
        const fiber = y % 2 === 0 ? 1.05 : 0.93
        const worn = wear(u, v) * wearAmount * (1.2 - Math.max(ax, ay) / 40)
        c = scaleRGB(mixRGB(c, [96, 80, 64], worn), fiber * (0.95 + hash(x * 7 + y * 131) * 0.1))
        return px(c, h + (y % 2) * 0.1 - worn * 0.2)
      },
      height,
    )
  },
}
