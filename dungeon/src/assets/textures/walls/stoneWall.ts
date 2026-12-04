import { createFbm, eachPx, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import { bevel, brickAt } from '../patterns'
import type { TextureDef } from '../types'

const STONE: RGB = [118, 106, 92]
const MORTAR: RGB = [42, 37, 32]

/** Parede de blocos de pedra, 64x64. */
export const stoneWall: TextureDef = {
  id: 'stone-wall',
  name: 'Parede de Pedra',
  category: 'wall',
  size: 64,
  seed: 1337,
  paint(img, rng, height) {
    const grain = createFbm(rng, 8, 3)
    const stain = createFbm(rng, 2, 3)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const b = brickAt(u, v, 64, 4, 2)
        const n = grain(u, v)
        if (b.edge < 1) return px(scaleRGB(MORTAR, 0.8 + n * 0.4), 0.05 + n * 0.1)
        const tone = 0.72 + b.rand * 0.38
        const s = tone * (0.75 + n * 0.5) * bevel(b) * (0.85 + stain(u, v) * 0.3)
        // Bloco sobe do rejunte até o topo em ~3 px, com textura áspera por cima
        const h = 0.35 + 0.45 * ramp(b.edge, 1, 3.5) + (n - 0.5) * 0.25
        return px(scaleRGB(mixRGB(STONE, [96, 98, 100], b.rand), s), h)
      },
      height,
    )
  },
}
