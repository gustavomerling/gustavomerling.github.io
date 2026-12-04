import * as THREE from 'three'
import { box } from './geometry'
import type { FurnitureDef } from './types'

const SEAT_Y = 0.46 // altura do assento
const SEAT = 0.44 // largura/profundidade do assento
const SEAT_T = 0.05
const LEG = 0.05
const BACK_H = 0.5 // encosto acima do assento

/** Cadeira simples de madeira, encosto de ripas. E: sentar / levantar. */
export const woodenChair: FurnitureDef = {
  id: 'wooden-chair',
  name: 'Cadeira de Madeira',
  category: 'house',
  size: [1, 1, 1],
  blocks: 'always',
  // Olho de quem senta: um pouco atrás do centro, ~0.75 m acima do assento
  seat: { eye: [0, SEAT_Y + 0.75, -0.06] },
  textures: ['oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const h = SEAT / 2 - LEG / 2

    // Assento
    const seat = box(SEAT, SEAT_T, SEAT, wood)
    seat.position.set(0, SEAT_Y - SEAT_T / 2, 0)
    root.add(seat)

    // Pernas; as de trás sobem e viram os montantes do encosto (atrás = -Z)
    for (const x of [-h, h])
      for (const z of [-h, h]) {
        const back = z < 0
        const len = back ? SEAT_Y + BACK_H : SEAT_Y - SEAT_T
        const leg = box(LEG, len, LEG, wood)
        leg.position.set(x, len / 2, z)
        root.add(leg)
      }

    // Travessas entre as pernas (dão firmeza visual)
    for (const z of [-h, h]) {
      const rail = box(SEAT - LEG * 2, 0.035, 0.03, wood)
      rail.position.set(0, 0.14, z)
      root.add(rail)
    }

    // Ripas do encosto
    for (const y of [SEAT_Y + 0.22, SEAT_Y + BACK_H - 0.05]) {
      const slat = box(SEAT - LEG * 2, 0.08, 0.03, wood)
      slat.position.set(0, y, -h)
      root.add(slat)
    }

    return { root }
  },
}
