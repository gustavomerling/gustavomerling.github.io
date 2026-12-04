import { createNoise, setPx, type RGB } from '../textures/lib'
import type { SpriteDef } from './types'

const FRAMES = 4

const FLAME: [number, RGB][] = [
  [0.75, [255, 248, 200]],
  [0.5, [255, 196, 60]],
  [0.28, [238, 116, 30]],
  [0.1, [160, 46, 18]],
]

/** Tocha presa num suporte de ferro, com chama animada. */
export const wallTorch: SpriteDef = {
  id: 'wall-torch',
  name: 'Tocha de Parede',
  width: 16,
  height: 32,
  frames: FRAMES,
  fps: 8,
  seed: 7,
  paint(img, frame, rng) {
    // Ruído periódico em v: deslocar 1/FRAMES por quadro fecha o loop
    const noise = createNoise(rng, 4, 8)

    // Chama (y 0..12), sobe com o tempo
    for (let y = 0; y <= 12; y++)
      for (let x = 0; x < 16; x++) {
        const t = (12 - y) / 12
        const width = 4.6 * (1 - t * 0.7) + 0.5
        const dx = Math.abs(x + 0.5 - 8) / width
        const n = noise(x / 16, (y / 32 + frame / FRAMES) % 1)
        const heat = 1.2 - dx - t * 0.5 + (n - 0.5) * 1.1
        const c = FLAME.find(([min]) => heat > min)
        if (c) setPx(img, x, y, c[1])
      }

    // Cabeça da tocha (pano com piche)
    for (let y = 12; y <= 14; y++)
      for (let x = 6; x <= 9; x++) setPx(img, x, y, y === 12 ? [130, 62, 24] : x === 6 ? [80, 46, 26] : [56, 32, 18])

    // Cabo de madeira
    for (let y = 15; y < 32; y++) {
      setPx(img, 7, y, [122, 82, 46])
      setPx(img, 8, y, [78, 50, 28])
    }

    // Suporte de ferro (anel + braço)
    for (let x = 5; x <= 10; x++) {
      setPx(img, x, 19, [112, 112, 120])
      setPx(img, x, 20, [64, 64, 72])
    }
    for (let y = 21; y <= 23; y++)
      for (let x = 6; x <= 9; x++) setPx(img, x, y, x === 6 ? [88, 88, 96] : [52, 52, 58])
  },
}
