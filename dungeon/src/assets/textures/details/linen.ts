import { createFbm, eachPx, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const BASE: RGB = [176, 162, 132]

/** Linho cru de trama visível (lençol, colchão, sacos). */
export const linen: TextureDef = {
  id: 'linen',
  name: 'Linho',
  category: 'detail',
  size: 32,
  seed: 4401,
  relief: 2,
  paint(img, rng, height) {
    const dirt = createFbm(rng, 2, 3)
    eachPx(
      img,
      (x, y, u, v) => {
        // Trama: fios alternados por cima/por baixo
        const over = (x + y) % 2 === 0
        const thread = x % 2 === 0 ? (over ? 1.08 : 0.9) : over ? 0.94 : 1.02
        const c = scaleRGB(BASE, thread * (0.85 + dirt(u, v) * 0.25))
        return px(c, over ? 0.6 : 0.4)
      },
      height,
    )
  },
}
