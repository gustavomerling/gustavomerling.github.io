import { createFbm, eachPx, hash, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

const PAPER: RGB = [214, 192, 146]
const STAIN: RGB = [150, 112, 66]

/** Fundo de pergaminho: tom sorteado, manchas, beiradas gastas. */
function paperColor(rng: Rng, size: number) {
  const stain = createFbm(rng, 2, 4)
  const tone = 0.9 + rng() * 0.15
  const warm = rng() * 0.25
  const base = mixRGB(scaleRGB(PAPER, tone), STAIN, warm)
  const stainAmount = 0.4 + rng() * 0.4
  return (x: number, y: number, u: number, v: number): RGB => {
    const edge = Math.min(x, y, size - 1 - x, size - 1 - y)
    const c = mixRGB(base, STAIN, ramp(stain(u, v), 0.5, 0.9) * stainAmount + (edge < 2 ? 0.3 : 0))
    return scaleRGB(c, 0.95 + hash(x * 7 + y * 89) * 0.08)
  }
}

/** Pergaminho liso (rolos fechados, miolo de livro). */
export const parchment: TextureDef = {
  id: 'parchment',
  name: 'Pergaminho',
  category: 'detail',
  size: 32,
  seed: 5150,
  relief: 1,
  paint(img, rng, height) {
    const paper = paperColor(rng, 32)
    eachPx(img, (x, y, u, v) => px(paper(x, y, u, v), 0.5), height)
  },
}

// --- Manuscrito ---

const S = 64
/** Tintas: 0 = papel. */
const INKS: RGB[] = [
  [0, 0, 0],
  [52, 36, 28], // 1 tinta ferrogálica
  [150, 34, 28], // 2 vermelho (rubrica)
  [44, 60, 130], // 3 azul
  [196, 156, 70], // 4 ouro
  [60, 100, 50], // 5 verde
]

type Ink = Uint8Array

function plot(ink: Ink, x: number, y: number, c: number) {
  if (x >= 0 && y >= 0 && x < S && y < S) ink[y * S + x] = c
}

/** Diagramas que podem ocupar um bloco da página. */
const DIAGRAMS: ((ink: Ink, x0: number, y0: number, w: number, h: number, rng: Rng) => void)[] = [
  // Astrolábio: círculos concêntricos e raios
  (ink, x0, y0, w, h, rng) => {
    const cx = x0 + w / 2
    const cy = y0 + h / 2
    const r = Math.min(w, h) / 2 - 1
    const rays = 6 + Math.floor(rng() * 7)
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy)
        const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx)
        if (Math.abs(d - r) < 0.6 || Math.abs(d - r * 0.6) < 0.5) plot(ink, x, y, 1)
        else if (d < r && Math.abs(((a / (Math.PI * 2)) * rays + 10) % 1 - 0.5) > 0.47) plot(ink, x, y, 1)
        else if (d < 1.5) plot(ink, x, y, 2)
      }
  },
  // Estrela (pentagrama) num círculo vermelho
  (ink, x0, y0, w, h) => {
    const cx = x0 + w / 2
    const cy = y0 + h / 2
    const r = Math.min(w, h) / 2 - 1
    const pts = Array.from({ length: 5 }, (_, i) => {
      const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5
      return [cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9]
    })
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        if (Math.abs(Math.hypot(x + 0.5 - cx, y + 0.5 - cy) - r) < 0.6) plot(ink, x, y, 2)
        for (let i = 0; i < 5; i++) {
          const [ax, ay] = pts[i]
          const [bx, by] = pts[(i + 1) % 5]
          const vx = bx - ax
          const vy = by - ay
          const t = Math.max(0, Math.min(1, ((x + 0.5 - ax) * vx + (y + 0.5 - ay) * vy) / (vx * vx + vy * vy)))
          if (Math.hypot(x + 0.5 - ax - vx * t, y + 0.5 - ay - vy * t) < 0.55) plot(ink, x, y, 1)
        }
      }
  },
  // Tabela (contas, calendário)
  (ink, x0, y0, w, h, rng) => {
    const cols = 3 + Math.floor(rng() * 3)
    const rows = Math.floor(h / 4)
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const gx = (x - x0) % Math.floor(w / cols) === 0
        if (y === y0 || y === y0 + rows * 4 || gx && y < y0 + rows * 4) plot(ink, x, y, y === y0 ? 2 : 1)
        else if ((y - y0) % 4 === 2 && hash(x * 13 + y * 7) > 0.45 && !gx) plot(ink, x, y, 1)
      }
  },
  // Iluminura: quadro colorido com moldura dourada e uma figura simples
  (ink, x0, y0, w, h, rng) => {
    const bg = rng() < 0.5 ? 3 : 2
    for (let y = y0; y < y0 + h; y++)
      for (let x = x0; x < x0 + w; x++) {
        const e = Math.min(x - x0, y - y0, x0 + w - 1 - x, y0 + h - 1 - y)
        const fx = (x - x0) / w - 0.5
        const fy = (y - y0) / h
        if (e === 0) plot(ink, x, y, 4)
        else if (Math.abs(fx) < 0.12 && fy > 0.35 && fy < 0.85) plot(ink, x, y, 5) // corpo
        else if (Math.hypot(fx, (fy - 0.25) * (h / w)) < 0.1) plot(ink, x, y, 4) // cabeça/auréola
        else if (fy > 0.85) plot(ink, x, y, 5) // chão
        else plot(ink, x, y, bg)
      }
  },
]

/** Escreve uma linha de "palavras" (manchas de tinta de 2 px de altura). */
function writeLine(ink: Ink, rng: Rng, x0: number, x1: number, y: number, color: number, ragged: boolean) {
  let x = x0
  const end = ragged ? x0 + Math.floor((x1 - x0) * (0.3 + rng() * 0.5)) : x1
  while (x < end) {
    const len = Math.min(end - x, 2 + Math.floor(rng() * 5))
    for (let i = 0; i < len; i++) {
      plot(ink, x + i, y, color)
      // Hastes de letras altas
      if (rng() < 0.3) plot(ink, x + i, y - 1, color)
    }
    x += len + 1
  }
}

/**
 * Página manuscrita. Cada variante sorteia: uma ou duas colunas, espaçamento,
 * capitular (cor e tamanho), título em vermelho, parágrafos com ¶, um
 * diagrama (astrolábio, estrela, tabela ou iluminura) e às vezes uma vinha
 * pintada na margem.
 */
export const manuscript: TextureDef = {
  id: 'manuscript',
  name: 'Manuscrito',
  category: 'detail',
  size: S,
  seed: 5151,
  relief: 1,
  variants: 10,
  paint(img, rng, height) {
    const paper = paperColor(rng, S)
    const ink: Ink = new Uint8Array(S * S)

    const margin = 5 + Math.floor(rng() * 3)
    const top = 6 + Math.floor(rng() * 3)
    const bottom = S - 6
    const cols = rng() < 0.35 ? 2 : 1
    const gutter = 3
    const colW = Math.floor((S - margin * 2 - (cols - 1) * gutter) / cols)
    const leading = rng() < 0.5 ? 3 : 4

    // Diagrama: ocupa a metade de baixo de uma coluna, ou um bloco no meio
    let diagram: { x0: number; y0: number; w: number; h: number } | null = null
    if (rng() < 0.5) {
      const h = 18 + Math.floor(rng() * 10)
      const col = cols === 2 ? Math.floor(rng() * 2) : 0
      const w = cols === 2 ? colW : Math.min(colW, h + 6)
      const x0 = margin + col * (colW + gutter) + Math.floor((colW - w) / 2)
      const y0 = rng() < 0.5 ? bottom - h : top + 10
      diagram = { x0, y0, w, h }
      DIAGRAMS[Math.floor(rng() * DIAGRAMS.length)](ink, x0, y0, w, h, rng)
    }

    // Capitular
    const capLines = 2 + Math.floor(rng() * 2)
    const capSize = capLines * leading
    const capColor = [2, 3, 4][Math.floor(rng() * 3)]
    for (let y = 0; y < capSize; y++)
      for (let x = 0; x < capSize; x++) {
        const e = Math.min(x, y, capSize - 1 - x, capSize - 1 - y)
        // Letra estilizada: um traço claro dentro do bloco colorido
        const glyph = e > 0 && (x === Math.floor(capSize / 2) || (y === Math.floor(capSize / 3) && x > 1 && x < capSize - 2))
        plot(ink, margin + x, top - 1 + y, glyph ? 4 : e === 0 ? 1 : capColor)
      }

    const heading = rng() < 0.5
    for (let c = 0; c < cols; c++) {
      const x0 = margin + c * (colW + gutter)
      const x1 = x0 + colW
      let lineNo = 0
      for (let y = top + 1; y < bottom; y += leading, lineNo++) {
        const inDiagram = diagram && x0 < diagram.x0 + diagram.w && x1 > diagram.x0 && y >= diagram.y0 - 2 && y < diagram.y0 + diagram.h + 1
        if (inDiagram) continue
        const besideCap = c === 0 && y < top - 1 + capSize + 1
        const start = besideCap ? x0 + capSize + 2 : x0
        const color = heading && c === 0 && lineNo === 0 ? 2 : 1
        // Parágrafo: linha curta, e a seguinte começa com ¶ vermelho
        const paragraphEnd = rng() < 0.15
        writeLine(ink, rng, start, x1, y, color, paragraphEnd)
        if (paragraphEnd && y + leading < bottom) {
          plot(ink, x0, y + leading, 2)
          plot(ink, x0, y + leading - 1, 2)
        }
      }
    }

    // Vinha na margem esquerda
    if (rng() < 0.4) {
      const flower = [2, 3, 4][Math.floor(rng() * 3)]
      for (let y = top; y < bottom; y++) {
        const x = 2 + Math.round(Math.sin(y * 0.5) * 1.2)
        plot(ink, x, y, 5)
        if (y % 7 === 0) plot(ink, x + (Math.sin(y * 0.5) > 0 ? -1 : 1), y, flower)
      }
    }

    eachPx(
      img,
      (x, y, u, v) => {
        const k = ink[y * S + x]
        if (k) return px(scaleRGB(INKS[k], 0.9 + hash(x * 3 + y * 5) * 0.2), 0.45)
        return px(paper(x, y, u, v), 0.5)
      },
      height,
    )
  },
}
