import { createFbm, eachPx, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const IRON: RGB = [92, 96, 104]
const RIVET: RGB = [150, 150, 156]

/** Painéis de ferro rebitados (32 px cada, 2×2 por textura). */
export const ironPlate: TextureDef = {
  id: 'iron-plate',
  name: 'Placa de Ferro',
  category: 'detail',
  size: 64,
  seed: 1066,
  paint(img, rng, height) {
    const scratches = createFbm(rng, 2, 3, 32)
    const P = 32
    eachPx(
      img,
      (x, y, u, v) => {
        const qx = x % P
        const qy = y % P
        const s = scratches(u, v)
        let c = scaleRGB(IRON, 0.8 + s * 0.4)

        // Rebites (cúpulas) nos cantos de cada painel
        for (const cx of [4, P - 5])
          for (const cy of [4, P - 5]) {
            const d = Math.hypot(qx - cx, qy - cy)
            if (d < 2) return px(scaleRGB(RIVET, qx - cx + qy - cy < 0 ? 1.1 : 0.6), 0.6 + 0.4 * Math.sqrt(1 - d / 2))
            if (d < 2.8 && qx > cx && qy > cy) c = scaleRGB(c, 0.6)
          }

        // Emenda entre painéis: um sulco
        const seam = qx === 0 || qy === 0 || qx === P - 1 || qy === P - 1
        if (qx === 0 || qy === 0) return px(scaleRGB(c, 1.35), 0.3)
        if (qx === P - 1 || qy === P - 1) return px(scaleRGB(c, 0.45), 0.3)
        return px(c, seam ? 0.3 : 0.55 + (s - 0.5) * 0.06)
      },
      height,
    )
  },
}
