import { createFbm, eachPx, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const PLASTER: RGB = [172, 156, 124]

/** Parede rebocada, com manchas de sujeira mais fortes perto do chão. */
export const plasterWall: TextureDef = {
  id: 'plaster-wall',
  name: 'Reboco',
  category: 'wall',
  size: 64,
  seed: 777,
  relief: 3,
  paint(img, rng, height) {
    const surface = createFbm(rng, 8, 3)
    const dirt = createFbm(rng, 2, 2)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const n = surface(u, v)
        const grime = 0.8 + dirt(u, v) * 0.3 - v * 0.12
        // Reboco é quase liso: só ondulações suaves de aplicação
        return px(scaleRGB(PLASTER, (0.82 + n * 0.3) * grime), 0.5 + (n - 0.5) * 0.7)
      },
      height,
    )
  },
}
