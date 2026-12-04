import { setPx, type RGB } from '../textures/lib'
import type { SpriteDef } from './types'

const OAK_LIGHT: RGB = [150, 104, 60]
const OAK: RGB = [112, 74, 40]
const OAK_DARK: RGB = [70, 44, 24]
const BRASS: RGB = [214, 172, 78]
const BRASS_DARK: RGB = [142, 104, 38]

/**
 * Ícone do espelho de parede (moldura de carvalho, cantos de latão, vidro).
 * Não é desenhado no mundo — o espelho é um modelo 3D —, serve de miniatura
 * no catálogo de props e no /dev. 16×32 como a tocha, com o espelho no meio.
 */
export const mirrorIcon: SpriteDef = {
  id: 'mirror',
  name: 'Espelho (ícone)',
  width: 16,
  height: 32,
  frames: 1,
  fps: 1,
  seed: 11,
  paint(img) {
    const x0 = 1
    const x1 = 14
    const y0 = 5
    const y1 = 26
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const edge = x === x0 || x === x1 || y === y0 || y === y1
        const frame = x <= x0 + 1 || x >= x1 - 1 || y <= y0 + 1 || y >= y1 - 1
        if (edge) setPx(img, x, y, x === x0 || y === y0 ? OAK_LIGHT : OAK_DARK)
        else if (frame) setPx(img, x, y, OAK)
        else {
          // Vidro: azul-acinzentado escurecendo para baixo, com dois reflexos diagonais
          const t = (y - y0) / (y1 - y0)
          const d = x - x0 + (y1 - y)
          const shine = d % 9 === 0 || d % 9 === 1 ? 1 : d % 9 === 4 ? 0.5 : 0
          setPx(img, x, y, [
            118 - t * 50 + shine * 70,
            134 - t * 52 + shine * 70,
            150 - t * 50 + shine * 64,
          ])
        }
      }
    // Cantos de latão
    for (const [cx, cy] of [
      [x0, y0],
      [x1 - 1, y0],
      [x0, y1 - 1],
      [x1 - 1, y1 - 1],
    ])
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) setPx(img, cx + dx, cy + dy, dx + dy === 0 ? BRASS : BRASS_DARK)
    // Plaquinha de latão no topo
    for (let x = 6; x <= 9; x++) setPx(img, x, y0 - 1, x === 6 ? BRASS : BRASS_DARK)
  },
}
