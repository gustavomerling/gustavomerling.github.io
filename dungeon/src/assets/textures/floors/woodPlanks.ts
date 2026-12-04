import { createFbm, eachPx, hash, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const WOOD_LIGHT: RGB = [128, 86, 48]
const WOOD_DARK: RGB = [78, 48, 26]
const GAP: RGB = [26, 16, 10]

/** Assoalho de tábuas horizontais com veios e pregos. */
export const woodPlanks: TextureDef = {
  id: 'wood-planks',
  name: 'Tábuas de Madeira',
  category: 'floor',
  size: 64,
  seed: 2024,
  paint(img, rng, height) {
    // Veio esticado: pouca variação horizontal, muita vertical
    const grain = createFbm(rng, 2, 3, 24)
    const knots = createFbm(rng, 4, 2)
    const ROWS = 4
    const plankH = 64 / ROWS
    eachPx(
      img,
      (x, _y, u, v) => {
        const row = Math.floor(v * ROWS)
        const py = (v * ROWS - row) * plankH
        const r = hash(row + 3)
        const joint = Math.floor(r * 64)
        const dx = (((x - joint) % 64) + 64) % 64

        if (py < 1) return px(GAP, 0)
        if (dx === 0) return px(scaleRGB(GAP, 1.4), 0.15)

        const g = grain((u + r) % 1, v)
        const stripe = (Math.sin((v * 64 + g * 12) * 1.7) + 1) / 2
        let c = mixRGB(WOOD_DARK, WOOD_LIGHT, 0.35 + stripe * 0.35 + r * 0.3)
        c = scaleRGB(c, 0.85 + knots(u, v) * 0.3)
        if (py < 2) c = scaleRGB(c, 1.15)
        if (py > plankH - 1.5) c = scaleRGB(c, 0.7)

        // Pregos perto da junta
        if ((dx === 2 || dx === 62) && (Math.floor(py) === 4 || Math.floor(py) === plankH - 4))
          return px([40, 40, 44], 0.9)

        // Tábua: bordas arredondadas + veio levemente marcado
        const edge = Math.min(py - 1, plankH - py)
        return px(c, 0.35 + 0.3 * ramp(edge, 0, 2) + stripe * 0.08)
      },
      height,
    )
  },
}
