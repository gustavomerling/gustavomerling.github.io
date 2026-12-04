import { eachPx, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

const COVERS: RGB[] = [
  [110, 32, 26], // vinho
  [40, 58, 92], // anil
  [44, 76, 40], // verde
  [96, 70, 36], // couro cru
  [70, 34, 70], // púrpura
  [130, 100, 60], // camurça
  [30, 30, 34], // preto
  [150, 58, 30], // laranja queimado
  [86, 46, 30], // castanho
]
const VELLUM: RGB = [196, 178, 140]
const GILT: RGB = [196, 156, 70]
const BACK: RGB = [18, 12, 8]

/** Uma "coisa" na prateleira, da esquerda para a direita. */
type Slot =
  | { kind: 'book'; x0: number; x1: number; top: number; color: RGB; ribs: number; gilt: number; label: RGB | null; labelY: number }
  | { kind: 'gap'; x0: number; x1: number }
  | { kind: 'pile'; x0: number; x1: number; layers: { y0: number; y1: number; color: RGB; inset: number }[] }

function jitter(rng: Rng, c: RGB): RGB {
  const k = 0.8 + rng() * 0.35
  return [c[0] * k, c[1] * k, c[2] * k]
}

/** Monta a prateleira: livros de larguras/alturas variadas, vãos e às vezes uma pilha deitada. */
function layout(rng: Rng): Slot[] {
  const slots: Slot[] = []
  // A estante de cada variante tem um "gosto": mais grossos ou mais finos, mais ou menos cheia
  const wMin = 2 + Math.floor(rng() * 2)
  const wSpan = 3 + Math.floor(rng() * 3)
  const gapChance = 0.04 + rng() * 0.1
  const pileAt = rng() < 0.55 ? Math.floor(rng() * 48) : -1
  const palette = Array.from({ length: 3 + Math.floor(rng() * 4) }, () => COVERS[Math.floor(rng() * COVERS.length)])
  let x = 0
  while (x < 64) {
    if (pileAt >= 0 && x >= pileAt && !slots.some((s) => s.kind === 'pile')) {
      // Pilha de livros deitados
      const w = Math.min(64 - x, 10 + Math.floor(rng() * 7))
      const layers: { y0: number; y1: number; color: RGB; inset: number }[] = []
      let y = 64
      const n = 2 + Math.floor(rng() * 4)
      for (let i = 0; i < n && y > 20; i++) {
        const t = 3 + Math.floor(rng() * 4)
        layers.push({ y0: y - t, y1: y, color: jitter(rng, palette[Math.floor(rng() * palette.length)]), inset: Math.floor(rng() * 3) })
        y -= t
      }
      slots.push({ kind: 'pile', x0: x, x1: x + w, layers })
      x += w
      continue
    }
    if (rng() < gapChance) {
      const w = Math.min(64 - x, 2 + Math.floor(rng() * 4))
      slots.push({ kind: 'gap', x0: x, x1: x + w })
      x += w
      continue
    }
    const w = Math.min(64 - x, wMin + Math.floor(rng() * wSpan))
    const vellum = rng() < 0.08
    slots.push({
      kind: 'book',
      x0: x,
      x1: x + w,
      top: 4 + Math.floor(rng() * 24),
      color: vellum ? VELLUM : jitter(rng, palette[Math.floor(rng() * palette.length)]),
      ribs: rng() < 0.5 ? 2 + Math.floor(rng() * 3) : 0,
      gilt: rng() < 0.6 ? 1 + Math.floor(rng() * 2) : 0,
      label: rng() < 0.35 ? (rng() < 0.5 ? [30, 24, 20] : [120, 30, 24]) : null,
      labelY: 0.15 + rng() * 0.15,
    })
    x += w
  }
  return slots
}

/**
 * Lombadas numa prateleira. Cada variante sorteia a paleta da estante,
 * espessuras, vãos, livros encadernados em pergaminho, nervuras, filetes
 * dourados, etiquetas e às vezes uma pilha de livros deitados.
 * Um ladrilho = uma prateleira (64 px = 1 m; escuro onde não há livro).
 */
export const bookSpines: TextureDef = {
  id: 'book-spines',
  name: 'Lombadas de Livros',
  category: 'detail',
  size: 64,
  seed: 77,
  relief: 5,
  variants: 8,
  paint(img, rng, height) {
    const slots = layout(rng)
    eachPx(
      img,
      (x, y) => {
        const s = slots.find((k) => x >= k.x0 && x < k.x1)!
        if (s.kind === 'gap') return px(BACK, 0.05)

        if (s.kind === 'pile') {
          const l = s.layers.find((k) => y >= k.y0 && y < k.y1)
          if (!l || x < s.x0 + l.inset || x >= s.x1 - (2 - l.inset)) return px(BACK, 0.05)
          // Lombada deitada: arredondada na vertical
          const fy = (y - l.y0 + 0.5) / (l.y1 - l.y0)
          const round = Math.sin(fy * Math.PI)
          let c = scaleRGB(l.color, 0.6 + round * 0.5)
          if (x === s.x0 + l.inset + 2) c = scaleRGB(GILT, 0.8)
          return px(c, 0.3 + round * 0.4)
        }

        const bx = x
        if (y < s.top) return px(BACK, 0.05)
        const fx = (bx - s.x0 + 0.5) / (s.x1 - s.x0)
        const round = Math.sin(fx * Math.PI)
        let c = scaleRGB(s.color, 0.6 + round * 0.5)
        let h = 0.35 + round * 0.4
        const fy = (y - s.top) / (64 - s.top)

        // Nervuras (cordões sob o couro): faixa clara em relevo + sombra embaixo
        for (let r = 1; r <= s.ribs; r++) {
          const ry = s.top + Math.round(((64 - s.top) * r) / (s.ribs + 1))
          if (y === ry) {
            c = scaleRGB(c, 1.25)
            h += 0.25
          } else if (y === ry + 1) c = scaleRGB(c, 0.7)
        }
        // Filetes dourados perto do topo e da base
        if (s.gilt && (y === s.top + 2 || y === 61 || (s.gilt > 1 && (y === s.top + 4 || y === 59)))) c = scaleRGB(GILT, 0.7 + round * 0.4)
        // Etiqueta com o "título" (pontinhos dourados)
        if (s.label && s.x1 - s.x0 >= 3 && Math.abs(fy - s.labelY) < 0.07 && bx > s.x0 && bx < s.x1 - 1) {
          c = mixRGB(s.label, GILT, (bx + y) % 3 === 0 ? 0.6 : 0)
          h = 0.5
        }
        return px(c, h)
      },
      height,
    )
  },
}
