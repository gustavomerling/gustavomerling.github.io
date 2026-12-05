import { createCells, createFbm, eachPx, hash, mixRGB, px, ramp, scaleRGB, type RGB } from '../lib'
import type { TextureDef } from '../types'

const SAND_DRY: RGB = [156, 138, 102]
const SAND_WET: RGB = [100, 88, 66]
const PEBBLE_A: RGB = [122, 116, 106]
const PEBBLE_B: RGB = [82, 76, 70]

/** Areia molhada de margem com cascalho miúdo (beira de lago e rio). */
export const sand: TextureDef = {
  id: 'sand',
  name: 'Areia da Margem',
  category: 'floor',
  size: 64,
  seed: 7717,
  relief: 3,
  paint(img, rng, height) {
    const wet = createFbm(rng, 3, 3)
    const grain = createFbm(rng, 32, 1)
    const warp = createFbm(rng, 2, 2)
    const stones = createCells(rng, 9, 0.9)
    eachPx(
      img,
      (_x, _y, u, v) => {
        // Manchas úmidas (mais escuras) e grão fino
        const w = ramp(wet(u, v), 0.35, 0.7)
        const g = grain(u, v)
        // Marcas de onda: faixas deformadas, 6 por bloco (repete sem costura)
        const rp = 0.5 + 0.5 * Math.sin((v + warp(u, v) * 0.6) * Math.PI * 12)
        let c = scaleRGB(mixRGB(SAND_DRY, SAND_WET, w), 0.86 + g * 0.24 + rp * 0.06)
        let h = 0.3 + g * 0.25 + rp * 0.12
        // Só algumas células viram pedrinha; o resto é areia
        const { f1, id } = stones(u, v)
        const r = hash(id + 3)
        const radius = 0.22 + r * 0.3
        if (r < 0.35 && f1 < radius) {
          const peb = mixRGB(PEBBLE_A, PEBBLE_B, hash(id + 11))
          c = scaleRGB(mixRGB(peb, SAND_WET, w * 0.3), (1.15 - f1 * 1.2) * (0.85 + g * 0.2))
          h = 0.6 + 0.35 * (1 - f1 / radius)
        }
        return px(c, h)
      },
      height,
    )
  },
}
