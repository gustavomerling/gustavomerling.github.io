import { clamp01, mixRGB, setPx, type RGB } from '../textures/lib'
import type { SpriteDef } from './types'

const IRON: RGB = [72, 70, 74]
const IRON_LIT: RGB = [118, 114, 116]
const IRON_DARK: RGB = [44, 42, 46]
const GLASS_DIM: RGB = [110, 62, 18]
const GLASS_LIT: RGB = [255, 222, 130]

/** Brilho da vela por quadro: tremulação sutil. */
const FLICKER = [1, 0.88, 0.96, 0.84]

/** Lampião de ferro pendurado por corrente. O topo do sprite encosta no teto. */
export const hangingLantern: SpriteDef = {
  id: 'hanging-lantern',
  name: 'Lampião Pendurado',
  width: 16,
  height: 32,
  frames: FLICKER.length,
  fps: 6,
  seed: 3,
  paint(img, frame) {
    // Corrente
    for (let y = 0; y <= 8; y++) {
      if (y % 3 === 0) {
        setPx(img, 7, y, IRON_LIT)
        setPx(img, 8, y, IRON)
      } else setPx(img, y % 3 === 1 ? 7 : 8, y, IRON_DARK)
    }
    // Argola
    for (let x = 6; x <= 9; x++) setPx(img, x, 9, x === 6 ? IRON_LIT : IRON)
    setPx(img, 6, 10, IRON)
    setPx(img, 9, 10, IRON_DARK)

    // Tampa (trapézio)
    const cap: [number, number, number][] = [
      [11, 6, 9],
      [12, 5, 10],
      [13, 4, 11],
    ]
    for (const [y, a, b] of cap) for (let x = a; x <= b; x++) setPx(img, x, y, y === 11 ? IRON_LIT : IRON)

    // Corpo com vidro iluminado
    const flick = FLICKER[frame]
    for (let y = 14; y <= 25; y++)
      for (let x = 4; x <= 11; x++) {
        if (x === 4 || y === 14) setPx(img, x, y, IRON_LIT)
        else if (x === 11 || y === 25) setPx(img, x, y, IRON_DARK)
        else if (y === 19) setPx(img, x, y, IRON)
        else {
          const d = Math.hypot(x + 0.5 - 8, (y - 21) * 0.8)
          if (d < 1.2) setPx(img, x, y, [255, 252, 225])
          else setPx(img, x, y, mixRGB(GLASS_DIM, GLASS_LIT, clamp01(1 - d / 5.5) * flick))
        }
      }

    // Base
    for (let x = 5; x <= 10; x++) setPx(img, x, 26, IRON)
    for (let x = 6; x <= 9; x++) setPx(img, x, 27, IRON_DARK)
    setPx(img, 7, 28, IRON)
    setPx(img, 8, 28, IRON_DARK)
  },
}
