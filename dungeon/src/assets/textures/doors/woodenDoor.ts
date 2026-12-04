import { createFbm, eachPx, hash, mixRGB, px, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const WOOD_LIGHT: RGB = [116, 74, 40]
const WOOD_DARK: RGB = [64, 38, 20]
const IRON: RGB = [64, 64, 70]

/** Porta de tábuas verticais com faixas de ferro e argola. */
export const woodenDoor: TextureDef = {
  id: 'wooden-door',
  name: 'Porta de Madeira',
  category: 'door',
  size: 64,
  seed: 55,
  paint(img, rng, height) {
    const grain = createFbm(rng, 24, 3, 2)
    const COLS = 4
    const plankW = 64 / COLS
    const bands = [
      [9, 15],
      [49, 55],
    ]
    eachPx(
      img,
      (x, y, u, v) => {
        // Argola (anel) do lado direito
        const rx = x - 50
        const ry = y - 34
        const dist = Math.hypot(rx, ry)
        if (dist >= 3 && dist < 5 && ry > -2) return px(scaleRGB(IRON, 1.3 - (ry + 5) * 0.06), 1)
        if (Math.hypot(x - 50, y - 31) < 1.6) return px(scaleRGB(IRON, 0.8), 0.95)

        // Faixas de ferro com rebites (ficam acima da madeira)
        for (const [a, b] of bands) {
          if (y >= a && y <= b) {
            if (x % plankW === 8 && y === a + 3) return px([150, 150, 156], 1)
            const c = y === a ? scaleRGB(IRON, 1.35) : y === b ? scaleRGB(IRON, 0.55) : IRON
            return px(c, 0.8)
          }
        }

        const col = Math.floor(x / plankW)
        const p = x - col * plankW
        if (p === 0) return px([24, 14, 8], 0.05)
        const r = hash(col + 11)
        const g = grain(u, (v + r) % 1)
        const stripe = (Math.sin((u * 64 + g * 10) * 1.9) + 1) / 2
        let c = mixRGB(WOOD_DARK, WOOD_LIGHT, 0.3 + stripe * 0.4 + r * 0.2)
        if (p === 1) c = scaleRGB(c, 1.15)
        if (p === plankW - 1) c = scaleRGB(c, 0.7)
        // sombra das faixas
        if (bands.some(([, b]) => y === b + 1)) c = scaleRGB(c, 0.6)
        const h = p === 1 || p === plankW - 1 ? 0.35 : 0.5 + stripe * 0.08
        return px(c, h)
      },
      height,
    )
  },
}
