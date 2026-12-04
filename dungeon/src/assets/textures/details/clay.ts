import { createFbm, eachPx, hash, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const CLAY: RGB = [156, 88, 54]

/** Cerâmica de barro cozido: anéis do torno e pintinhas de areia (jarros, vasos, pratos). */
export const clay: TextureDef = {
  id: 'clay',
  name: 'Barro Cozido',
  category: 'detail',
  size: 16,
  seed: 6620,
  relief: 2,
  paint(img, rng, height) {
    const blot = createFbm(rng, 2, 3)
    eachPx(
      img,
      (x, y, u, v) => {
        // Anéis horizontais do torno
        const ring = y % 4 === 0 ? 0.88 : y % 4 === 2 ? 1.06 : 1
        const grit = hash(x * 131 + y * 17) > 0.92 ? 1.25 : 1
        const c = scaleRGB(CLAY, ring * grit * (0.82 + blot(u, v) * 0.3))
        return px(c, y % 4 === 0 ? 0.35 : 0.55)
      },
      height,
    )
  },
}
