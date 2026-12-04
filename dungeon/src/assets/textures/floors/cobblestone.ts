import { createCells, createFbm, eachPx, hash, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const STONE_A: RGB = [108, 106, 110]
const STONE_B: RGB = [122, 108, 92]
const GAP: RGB = [34, 30, 26]

/** Piso de paralelepípedos irregulares (Voronoi). */
export const cobblestone: TextureDef = {
  id: 'cobblestone',
  name: 'Paralelepípedos',
  category: 'floor',
  size: 64,
  seed: 9001,
  paint(img, rng, height) {
    const cells = createCells(rng, 5, 0.7)
    const grain = createFbm(rng, 8, 3)
    eachPx(
      img,
      (_x, _y, u, v) => {
        const { f1, f2, id } = cells(u, v)
        const n = grain(u, v)
        const border = f2 - f1
        if (border < 0.1) return px(scaleRGB(GAP, 0.8 + n * 0.4), 0.05)
        const r = hash(id + 17)
        const base = mixRGB(STONE_A, STONE_B, r)
        // Pedra abaulada: mais clara no centro, escura na borda
        const dome = 1.15 - f1 * 0.45
        const rim = border < 0.18 ? 0.75 : 1
        // Altura: sobe rápido na borda e arredonda no topo
        const h = 0.3 + 0.55 * Math.sqrt(ramp(border, 0.1, 0.45)) + (n - 0.5) * 0.15
        return px(scaleRGB(base, (0.7 + r * 0.3) * dome * rim * (0.8 + n * 0.4)), h)
      },
      height,
    )
  },
}
