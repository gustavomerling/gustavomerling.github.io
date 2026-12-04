import { createFbm, eachPx, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const BRASS: RGB = [184, 140, 62]
const TARNISH: RGB = [92, 78, 46]

/** Latão martelado, com manchas escuras de oxidação (taças, castiçais, moedas). */
export const brass: TextureDef = {
  id: 'brass',
  name: 'Latão',
  category: 'detail',
  size: 16,
  seed: 7311,
  relief: 2,
  paint(img, rng, height) {
    const hammer = createFbm(rng, 4, 2)
    const tarnish = createFbm(rng, 2, 3)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const h = hammer(u, v)
        const c = mixRGB(BRASS, TARNISH, ramp(tarnish(u, v), 0.55, 0.85) * 0.8)
        return px(scaleRGB(c, 0.75 + h * 0.5), 0.4 + h * 0.3)
      },
      height,
    )
  },
}
