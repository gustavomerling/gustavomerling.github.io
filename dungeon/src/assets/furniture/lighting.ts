import * as THREE from 'three'
import { box, cylinder, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

/**
 * Lareira de pedra (2 células de largura, encostada na parede de trás).
 * O fogo é um sprite animado; a luz fica na boca da lareira, fora das pedras,
 * então os batentes projetam sombra nas paredes ao lado.
 */
export const fireplace: FurnitureDef = {
  id: 'fireplace',
  name: 'Lareira',
  category: 'light',
  size: [2, 2, 1],
  blocks: 'always',
  textures: ['stone-wall', 'cobblestone', 'cave-rock', 'oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const stone = material('stone-wall')
    const D = 0.6
    const z = -0.5 + D / 2
    // Base, batentes, verga, coifa
    put(root, box(1.9, 0.15, D + 0.15, material('cobblestone')), 0, 0.075, z + 0.075)
    for (const x of [-0.75, 0.75]) put(root, box(0.4, 1.1, D, stone), x, 0.7, z)
    put(root, box(1.9, 0.3, D, stone), 0, 1.4, z)
    put(root, box(1.5, 0.45, D - 0.15, stone), 0, 1.775, z - 0.07)
    // Fundo da boca, enegrecido
    put(root, box(1.1, 1.1, 0.06, material('cave-rock')), 0, 0.7, -0.47)
    // Prateleira de madeira (consolo)
    noShadow(put(root, box(2.0, 0.07, 0.3, material('oak-wood')), 0, 1.58, z + 0.18))
    return {
      root,
      flames: [{ sprite: 'hearth-fire', size: [0.85, 0.64], position: [0, 0.15 + 0.32, -0.15] }],
      lights: [
        {
          position: [0, 0.65, 0.12],
          light: { color: 0xff7428, intensity: 11, distance: 8, flicker: 0.45, offsetY: 0 },
        },
      ],
    }
  },
}

/** Candelabro de ferro de pé, três velas. */
export const candelabra: FurnitureDef = {
  id: 'candelabra',
  name: 'Candelabro',
  category: 'light',
  size: [1, 2, 1],
  blocks: 'always',
  textures: ['iron-plate', 'linen'],
  build(material) {
    const root = new THREE.Group()
    const iron = material('iron-plate')
    // Pés em cruz, haste, braço
    put(root, box(0.42, 0.04, 0.08, iron), 0, 0.02, 0)
    put(root, box(0.08, 0.04, 0.42, iron), 0, 0.02, 0)
    put(root, cylinder(0.025, 0.035, 1.3, iron, 6), 0, 0.67, 0)
    put(root, box(0.62, 0.04, 0.04, iron), 0, 1.32, 0)
    const wax = material('linen')
    const xs = [-0.29, 0, 0.29]
    for (const x of xs) {
      noShadow(put(root, cylinder(0.04, 0.03, 0.04, iron, 6), x, 1.36, 0))
      put(root, cylinder(0.025, 0.025, x === 0 ? 0.2 : 0.15, wax, 6), x, x === 0 ? 1.48 : 1.455, 0)
    }
    return {
      root,
      flames: xs.map((x) => ({ sprite: 'candle-flame', size: [0.07, 0.12] as const, position: [x, x === 0 ? 1.64 : 1.59, 0] as const })),
      lights: [{ position: [0, 1.72, 0], light: { color: 0xffb45a, intensity: 5, distance: 6, flicker: 0.15, offsetY: 0 } }],
    }
  },
}
