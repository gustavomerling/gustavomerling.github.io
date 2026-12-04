import { hash } from './lib'

/**
 * Layout de tijolos em fileiras alternadas.
 * Retorna a posição local dentro do tijolo e distâncias às bordas em pixels.
 */
export function brickAt(u: number, v: number, size: number, rows: number, cols: number) {
  const y = v * rows
  const row = Math.floor(y)
  const x = u * cols + (row % 2) * 0.5
  const colRaw = Math.floor(x)
  const col = ((colRaw % cols) + cols) % cols
  const fx = x - colRaw
  const fy = y - row
  const bw = size / cols
  const bh = size / rows
  return {
    row,
    col,
    /** valor aleatório estável por tijolo */
    rand: hash(row * 131 + col * 7 + 1),
    fx,
    fy,
    /** distância em pixels até a borda mais próxima */
    edge: Math.min(fx * bw, (1 - fx) * bw, fy * bh, (1 - fy) * bh),
    /** pixels a partir do topo / até a base do tijolo */
    top: fy * bh,
    bottom: (1 - fy) * bh,
    left: fx * bw,
    right: (1 - fx) * bw,
  }
}

/** Fator de luz de "chanfro": topo/esquerda claros, base/direita escuros. */
export function bevel(b: { top: number; bottom: number; left: number; right: number }, width = 1.5) {
  if (b.top < width || b.left < width) return 1.18
  if (b.bottom < width || b.right < width) return 0.72
  return 1
}
