import * as THREE from 'three'
import { box, lathe, noShadow, put } from '../furniture/geometry'
import type { ItemDef } from './types'

/** Pote grande de barro (ânfora sem alças) com tampa de madeira. Quebra com um golpe. */
export const clayPot: ItemDef = {
  id: 'clay-pot',
  name: 'Pote de Barro',
  category: 'table',
  radius: 0.17,
  height: 0.44,
  breakable: { hp: 1, material: 'clay', dropChance: 0.45 },
  textures: ['clay', 'oak-wood'],
  build(material, seed) {
    const root = new THREE.Group()
    const s = 0.9 + seed * 0.25
    put(root, lathe([
      [0, 0], [0.09 * s, 0], [0.15 * s, 0.1 * s], [0.17 * s, 0.22 * s], [0.13 * s, 0.34 * s],
      [0.08 * s, 0.38 * s], [0.09 * s, 0.42 * s], [0.075 * s, 0.42 * s], [0, 0.4 * s],
    ], material('clay'), 10), 0, 0, 0)
    noShadow(put(root, box(0.13 * s, 0.025, 0.13 * s, material('oak-wood')), 0, 0.43 * s, 0))
    return { root }
  },
}
