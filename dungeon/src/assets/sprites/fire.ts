import { createNoise, setPx, type RGB } from '../textures/lib'
import type { SpriteDef } from './types'

const FRAMES = 4

const FLAME: [number, RGB][] = [
  [0.8, [255, 246, 196]],
  [0.55, [255, 192, 56]],
  [0.3, [236, 110, 28]],
  [0.12, [150, 40, 16]],
]

/** Fogo de lareira sobre toras, chama animada em loop. */
export const hearthFire: SpriteDef = {
  id: 'hearth-fire',
  name: 'Fogo de Lareira',
  width: 32,
  height: 24,
  frames: FRAMES,
  fps: 8,
  seed: 31,
  paint(img, frame, rng) {
    const noise = createNoise(rng, 6, 6)
    // Chamas: três línguas de fogo de alturas diferentes
    const tongues = [
      [10, 0.75],
      [16, 1],
      [23, 0.7],
    ]
    for (let y = 0; y < 19; y++)
      for (let x = 0; x < 32; x++) {
        const t = (19 - y) / 19
        let heat = -1
        for (const [cx, h] of tongues) {
          const width = 6 * (1 - t / h) + 0.5
          if (width <= 0) continue
          heat = Math.max(heat, 1.15 - Math.abs(x + 0.5 - cx) / width - t / h * 0.4)
        }
        const n = noise(x / 32, (y / 24 + frame / FRAMES) % 1)
        heat += (n - 0.5) * 0.9
        const c = FLAME.find(([min]) => heat > min)
        if (c) setPx(img, x, y, c[1])
      }
    // Toras cruzadas
    for (let x = 4; x < 28; x++) {
      const y1 = 19 + Math.floor((x - 4) / 8)
      const y2 = 22 - Math.floor((x - 4) / 8)
      for (const y of [y1, y2]) {
        setPx(img, x, y, [92, 56, 30])
        if (y + 1 < 24) setPx(img, x, y + 1, [52, 30, 16])
      }
    }
    // Brasas
    for (let x = 6; x < 26; x += 3) setPx(img, x, 23, (x + frame) % 2 ? [255, 120, 30] : [180, 50, 20])
  },
}

/** Chaminha de vela (pequena, para candelabros e altares). */
export const candleFlame: SpriteDef = {
  id: 'candle-flame',
  name: 'Chama de Vela',
  width: 6,
  height: 10,
  frames: FRAMES,
  fps: 6,
  seed: 5,
  paint(img, frame) {
    const sway = [0, 0.4, 0, -0.4][frame]
    for (let y = 0; y < 10; y++)
      for (let x = 0; x < 6; x++) {
        const t = (9 - y) / 9
        const width = 2.4 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.9) + 0.2
        const d = Math.abs(x + 0.5 - 3 - sway * (1 - t)) / width
        const heat = 1.1 - d - Math.max(0, 0.35 - t) * 1.5
        const c = FLAME.find(([min]) => heat > min)
        if (c && t > 0.05) setPx(img, x, y, c[1])
      }
  },
}
