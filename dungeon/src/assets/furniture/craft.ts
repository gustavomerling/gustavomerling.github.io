import * as THREE from 'three'
import { box, cylinder, lathe, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

/** Caldeirão de ferro sobre três pés, com ensopado dentro. */
export const cauldron: FurnitureDef = {
  id: 'cauldron',
  name: 'Caldeirão',
  category: 'craft',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['iron-plate', 'cave-rock'],
  build(material) {
    const root = new THREE.Group()
    const iron = material('iron-plate')
    // Casco por fora (de baixo para cima) e por dentro (de cima para baixo: normais para dentro)
    const outer: [number, number][] = [[0.05, 0.12], [0.3, 0.16], [0.4, 0.34], [0.38, 0.58], [0.34, 0.64]]
    const inner: [number, number][] = [[0.31, 0.64], [0.34, 0.56], [0.35, 0.36], [0.26, 0.2], [0.05, 0.17]]
    put(root, lathe(outer, iron, 10), 0, 0, 0)
    noShadow(put(root, lathe(inner, iron, 10), 0, 0, 0))
    // Borda e ensopado
    noShadow(put(root, cylinder(0.36, 0.36, 0.04, iron, 10), 0, 0.64, 0))
    noShadow(put(root, cylinder(0.34, 0.34, 0.01, material('cave-rock'), 10), 0, 0.5, 0))
    // Pés
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2
      put(root, box(0.05, 0.18, 0.05, iron), Math.cos(a) * 0.24, 0.09, Math.sin(a) * 0.24)
    }
    return { root }
  },
}

/** Bigorna sobre um toco de madeira. */
export const anvil: FurnitureDef = {
  id: 'anvil',
  name: 'Bigorna',
  category: 'craft',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['oak-wood', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const iron = material('iron-plate')
    put(root, cylinder(0.24, 0.27, 0.45, material('oak-wood')), 0, 0.225, 0)
    put(root, box(0.36, 0.06, 0.22, iron), 0, 0.48, 0)
    put(root, box(0.18, 0.12, 0.14, iron), 0, 0.57, 0)
    put(root, box(0.5, 0.12, 0.2, iron), -0.04, 0.69, 0)
    // Chifre (cone deitado para +X)
    const horn = put(root, cylinder(0.0, 0.08, 0.24, iron, 6), 0.32, 0.7, 0)
    horn.rotation.z = -Math.PI / 2
    // Martelo largado em cima
    noShadow(put(root, box(0.04, 0.03, 0.26, material('oak-wood')), -0.1, 0.765, 0.02))
    noShadow(put(root, box(0.1, 0.05, 0.05, iron), -0.1, 0.775, 0.14))
    return { root }
  },
}
