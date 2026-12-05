import * as THREE from 'three'
import { box, lathe, put } from '../furniture/geometry'
import type { ItemDef } from './types'

/** Taça de latão com pé. O perfil sobe por fora e volta por dentro (tem bojo oco). */
export const goblet: ItemDef = {
  id: 'goblet',
  name: 'Taça',
  category: 'table',
  radius: 0.045,
  height: 0.14,
  textures: ['brass'],
  build(material) {
    const root = new THREE.Group()
    put(root, lathe([
      [0, 0], [0.036, 0], [0.036, 0.008], [0.01, 0.016], [0.008, 0.06],
      [0.032, 0.076], [0.042, 0.11], [0.044, 0.14], [0.039, 0.14], [0.034, 0.1], [0, 0.088],
    ], material('brass')), 0, 0, 0)
    return { root }
  },
}

/** Jarro de barro com alça. */
export const jug: ItemDef = {
  id: 'jug',
  name: 'Jarro',
  category: 'table',
  radius: 0.1,
  height: 0.22,
  breakable: { hp: 1, material: 'clay', dropChance: 0.2 },
  textures: ['clay'],
  build(material) {
    const root = new THREE.Group()
    const clay = material('clay')
    put(root, lathe([
      [0, 0], [0.06, 0], [0.076, 0.04], [0.08, 0.09], [0.062, 0.15], [0.04, 0.18],
      [0.046, 0.215], [0.04, 0.215], [0.033, 0.185], [0, 0.175],
    ], clay), 0, 0, 0)
    // Alça: dois braços e a pega vertical (os braços ligam a sombra da pega à do bojo)
    put(root, box(0.014, 0.1, 0.018, clay), 0.1, 0.12, 0)
    for (const y of [0.075, 0.165]) put(root, box(0.034, 0.014, 0.018, clay), 0.084, y, 0)
    return { root }
  },
}

/** Tigela funda de barro. */
export const bowl: ItemDef = {
  id: 'bowl',
  name: 'Tigela',
  category: 'table',
  radius: 0.09,
  height: 0.065,
  textures: ['clay'],
  build(material) {
    const root = new THREE.Group()
    put(root, lathe([
      [0, 0], [0.04, 0], [0.072, 0.03], [0.088, 0.064], [0.08, 0.064], [0.062, 0.034], [0, 0.02],
    ], material('clay'), 10), 0, 0, 0)
    return { root }
  },
}

/** Prato raso de barro. */
export const plate: ItemDef = {
  id: 'plate',
  name: 'Prato',
  category: 'table',
  radius: 0.12,
  height: 0.024,
  textures: ['clay'],
  build(material) {
    const root = new THREE.Group()
    put(root, lathe([
      [0, 0], [0.06, 0], [0.11, 0.018], [0.118, 0.024], [0.108, 0.024], [0.06, 0.009], [0, 0.009],
    ], material('clay'), 10), 0, 0, 0)
    return { root }
  },
}
