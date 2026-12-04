import { createFbm, eachPx, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const DIRT_A: RGB = [92, 68, 44]
const DIRT_B: RGB = [62, 46, 32]

/** Chão de terra batida. */
export const dirt: TextureDef = {
  id: 'dirt',
  name: 'Terra Batida',
  category: 'floor',
  size: 64,
  seed: 31,
  relief: 3,
  paint(img, rng, height) {
    const base = createFbm(rng, 4, 4)
    const speck = createFbm(rng, 32, 1)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const b = base(u, v)
        const s = speck(u, v)
        return px(scaleRGB(mixRGB(DIRT_B, DIRT_A, b), 0.8 + s * 0.35), b * 0.6 + s * 0.4)
      },
      height,
    )
  },
}
