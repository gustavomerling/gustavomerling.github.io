import { createFbm, eachPx, mixRGB, px, type RGB } from '../lib'
import type { TextureDef } from '../types'

const DARK: RGB = [58, 34, 18]
const LIGHT: RGB = [118, 76, 42]

/** Madeira maciça de móvel: só veios, sem tábuas (pernas, tampos, molduras). */
export const oakWood: TextureDef = {
  id: 'oak-wood',
  name: 'Madeira de Carvalho',
  category: 'detail',
  size: 32,
  seed: 812,
  relief: 2,
  paint(img, rng, height) {
    // Ruído esticado em U: veios longos na horizontal
    const grain = createFbm(rng, 2, 3, 8)
    const knots = createFbm(rng, 3, 2)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const g = grain(u, v)
        const stripe = (Math.sin((v * 32 + g * 9) * 1.6) + 1) / 2
        const k = knots(u, v)
        const c = mixRGB(DARK, LIGHT, 0.25 + stripe * 0.45 + (k - 0.5) * 0.3)
        return px(c, 0.5 + stripe * 0.12)
      },
      height,
    )
  },
}
