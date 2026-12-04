import { createFbm, eachPx, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const ROCK_DARK: RGB = [52, 48, 46]
const ROCK_LIGHT: RGB = [112, 102, 92]

/** Rocha bruta de caverna. A mesma altura do ruído gera o "emboss" e o relevo real. */
export const caveRock: TextureDef = {
  id: 'cave-rock',
  name: 'Rocha de Caverna',
  category: 'ceiling',
  size: 64,
  seed: 666,
  // Ruído suave tem pouca inclinação por pixel: precisa de mais força
  relief: 12,
  paint(img, rng, height) {
    const heightMap = createFbm(rng, 4, 5)
    const tint = createFbm(rng, 2, 2)
    const d = 1 / 64
    eachPx(
      img,
      (_x, _y, u, v) => {
        const h = heightMap(u, v)
        // Ridged: dobra o ruído para criar cristas
        const ridge = 1 - Math.abs(h * 2 - 1)
        // Luz "pintada" vinda de cima-esquerda (complementa a luz dinâmica)
        const light = Math.max(-0.3, Math.min(0.3, (heightMap(u - d, v - d) - heightMap(u + d, v + d)) * 4))
        const c = mixRGB(ROCK_DARK, ROCK_LIGHT, 0.25 + ridge * 0.55)
        const warm = mixRGB(c, scaleRGB(c, 1.1), tint(u, v))
        return px(scaleRGB(warm, 0.9 + light), h * 0.6 + ridge * 0.4)
      },
      height,
    )
  },
}
