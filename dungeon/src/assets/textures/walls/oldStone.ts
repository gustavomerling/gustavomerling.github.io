import { createFbm, eachPx, px, ramp, scaleRGB, type RGB } from '../lib'
import { bevel, brickAt } from '../patterns'
import type { TextureDef } from '../types'

const STONE: RGB = [100, 100, 92]
const MORTAR: RGB = [40, 38, 34]

/** Blocos de pedra antiga, mais acinzentados que a Parede de Pedra. */
export const oldStone: TextureDef = {
  id: 'old-stone',
  name: 'Pedra Antiga',
  category: 'wall',
  size: 64,
  seed: 4242,
  paint(img, rng, height) {
    const grain = createFbm(rng, 8, 3)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const b = brickAt(u, v, 64, 4, 2)
        const n = grain(u, v)
        if (b.edge < 1) return px(scaleRGB(MORTAR, 0.8 + n * 0.4), 0.05 + n * 0.1)
        const h = 0.35 + 0.45 * ramp(b.edge, 1, 3) + (n - 0.5) * 0.3
        return px(scaleRGB(STONE, (0.7 + b.rand * 0.35) * (0.75 + n * 0.5) * bevel(b)), h)
      },
      height,
    )
  },
}
