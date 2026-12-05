import { createFbm, eachPx, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import { bevel, brickAt } from '../patterns'
import type { TextureDef } from '../types'

const STONE: RGB = [96, 98, 90]
const MORTAR: RGB = [38, 36, 30]
const MOSS_A: RGB = [74, 100, 42]
const MOSS_B: RGB = [40, 62, 28]

/** Blocos de pedra antiga tomados pelo musgo, que nasce nas juntas e sobe pelas faces. */
export const mossStone: TextureDef = {
  id: 'moss-stone',
  name: 'Pedra com Musgo',
  category: 'wall',
  size: 64,
  seed: 5151,
  paint(img, rng, height) {
    const grain = createFbm(rng, 8, 3)
    const moss = createFbm(rng, 4, 4)
    const fuzz = createFbm(rng, 32, 1)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const b = brickAt(u, v, 64, 4, 2)
        const n = grain(u, v)
        const f = fuzz(u, v)
        // Cobertura: forte nas juntas, em manchas pela face; borda felpuda
        const cover = moss(u, v) * 1.3 - b.edge / 9 + (f - 0.5) * 0.4
        if (cover > 0.5) {
          const t = ramp(cover, 0.5, 0.9)
          return px(scaleRGB(mixRGB(MOSS_B, MOSS_A, f * 0.7 + t * 0.3), 0.8 + n * 0.35), 0.45 + f * 0.3 + t * 0.1)
        }
        if (b.edge < 1) return px(scaleRGB(MORTAR, 0.8 + n * 0.4), 0.05 + n * 0.1)
        const h = 0.35 + 0.45 * ramp(b.edge, 1, 3) + (n - 0.5) * 0.3
        // Pedra úmida esverdeada perto do musgo
        const tint = mixRGB(STONE, [84, 96, 70], ramp(cover, 0.2, 0.5))
        return px(scaleRGB(tint, (0.7 + b.rand * 0.35) * (0.75 + n * 0.5) * bevel(b)), h)
      },
      height,
    )
  },
}
