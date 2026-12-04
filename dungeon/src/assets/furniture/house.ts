import * as THREE from 'three'
import { textureVariant } from '../textures'
import { box, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

/** Altura do olho acima do assento para quem está sentado. */
const SIT_EYE = 0.75

/** Mesa quadrada de quatro pernas. */
export const woodenTable: FurnitureDef = {
  id: 'wooden-table',
  name: 'Mesa',
  category: 'house',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    put(root, box(0.9, 0.06, 0.9, wood), 0, 0.75, 0)
    for (const x of [-0.38, 0.38]) for (const z of [-0.38, 0.38]) put(root, box(0.07, 0.72, 0.07, wood), x, 0.36, z)
    // Saia (aba sob o tampo)
    noShadow(put(root, box(0.78, 0.08, 0.78, wood), 0, 0.68, 0))
    return { root }
  },
}

/** Mesa comprida de taverna (2 células). */
export const longTable: FurnitureDef = {
  id: 'long-table',
  name: 'Mesa Comprida',
  category: 'house',
  size: [2, 1, 1],
  blocks: 'always',
  textures: ['wood-planks', 'oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const top = material('wood-planks')
    const wood = material('oak-wood')
    put(root, box(1.9, 0.07, 0.85, top), 0, 0.76, 0)
    // Cavaletes nas pontas + travessa longa
    for (const x of [-0.75, 0.75]) {
      put(root, box(0.08, 0.72, 0.6, wood), x, 0.36, 0)
      noShadow(put(root, box(0.12, 0.06, 0.75, wood), x, 0.03, 0))
    }
    put(root, box(1.5, 0.08, 0.06, wood), 0, 0.2, 0)
    return { root }
  },
}

/** Banco comprido; senta no meio. */
export const woodenBench: FurnitureDef = {
  id: 'wooden-bench',
  name: 'Banco Comprido',
  category: 'house',
  size: [2, 1, 1],
  blocks: 'always',
  seat: { eye: [0, 0.45 + SIT_EYE, 0] },
  textures: ['oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    put(root, box(1.8, 0.06, 0.34, wood), 0, 0.45, 0)
    for (const x of [-0.72, 0.72]) put(root, box(0.06, 0.42, 0.3, wood), x, 0.21, 0)
    put(root, box(1.4, 0.06, 0.04, wood), 0, 0.16, 0)
    return { root }
  },
}

/** Banquinho de três pés (aqui quatro, mais firme). */
export const stool: FurnitureDef = {
  id: 'stool',
  name: 'Banquinho',
  category: 'house',
  size: [1, 1, 1],
  blocks: 'always',
  seat: { eye: [0, 0.5 + SIT_EYE, 0] },
  textures: ['oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    put(root, box(0.36, 0.06, 0.36, wood), 0, 0.5, 0)
    for (const x of [-0.13, 0.13]) for (const z of [-0.13, 0.13]) put(root, box(0.05, 0.47, 0.05, wood), x, 0.235, z)
    noShadow(put(root, box(0.3, 0.03, 0.03, wood), 0, 0.18, 0.13))
    noShadow(put(root, box(0.3, 0.03, 0.03, wood), 0, 0.18, -0.13))
    return { root }
  },
}

/** Cama de solteiro com colchão de linho, travesseiro e manta. E: deitar (cabeça no travesseiro). */
export const bed: FurnitureDef = {
  id: 'bed',
  name: 'Cama',
  category: 'house',
  size: [1, 1, 2],
  blocks: 'always',
  // Olho logo acima do travesseiro, olhando para o teto, pés para +Z
  seat: { eye: [0, 0.78, -0.6], pitch: 1.25, pose: 'lie' },
  textures: ['oak-wood', 'wood-planks', 'linen', 'woven-rug'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const cloth = material('linen')
    // Pés da cama: cabeceira (atrás, -Z) mais alta
    for (const x of [-0.43, 0.43]) {
      put(root, box(0.08, 0.95, 0.08, wood), x, 0.475, -0.92)
      put(root, box(0.08, 0.6, 0.08, wood), x, 0.3, 0.92)
    }
    put(root, box(0.8, 0.4, 0.05, material('wood-planks')), 0, 0.68, -0.92)
    put(root, box(0.8, 0.2, 0.05, wood), 0, 0.48, 0.92)
    for (const x of [-0.43, 0.43]) put(root, box(0.06, 0.16, 1.76, wood), x, 0.3, 0)
    // Colchão, travesseiro e manta
    put(root, box(0.82, 0.18, 1.78, cloth), 0, 0.46, 0)
    noShadow(put(root, box(0.5, 0.08, 0.28, cloth), 0, 0.59, -0.68))
    noShadow(put(root, box(0.86, 0.03, 1.1, material(textureVariant('woven-rug', seed)), 'stretch'), 0, 0.565, 0.3))
    return { root }
  },
}

/** Trono de madeira com almofada; senta com E. */
export const throne: FurnitureDef = {
  id: 'throne',
  name: 'Trono',
  category: 'house',
  size: [1, 2, 1],
  blocks: 'always',
  seat: { eye: [0, 0.58 + SIT_EYE, 0.04] },
  textures: ['oak-wood', 'woven-rug', 'iron-plate'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const cloth = material(textureVariant('woven-rug', seed))
    put(root, box(0.72, 0.5, 0.6, wood), 0, 0.25, 0)
    put(root, box(0.76, 0.06, 0.64, wood), 0, 0.53, 0)
    // Encosto alto com pináculos
    put(root, box(0.72, 1.3, 0.1, wood), 0, 0.56 + 0.65, -0.27)
    for (const x of [-0.33, 0.33]) {
      noShadow(put(root, box(0.1, 0.18, 0.1, material('iron-plate')), x, 1.95, -0.27))
      // Braços
      put(root, box(0.1, 0.06, 0.55, wood), x, 0.82, 0.02)
      put(root, box(0.07, 0.24, 0.07, wood), x, 0.68, 0.24)
    }
    // Almofada e tapeçaria no encosto
    noShadow(put(root, box(0.56, 0.05, 0.5, cloth, 'stretch'), 0, 0.585, 0.02))
    noShadow(put(root, box(0.5, 0.8, 0.02, cloth, 'stretch'), 0, 1.25, -0.215))
    return { root }
  },
}

/** Tapete 2×2 no chão; outros móveis podem ficar em cima. */
export const rug: FurnitureDef = {
  id: 'rug',
  name: 'Tapete',
  category: 'house',
  size: [2, 1, 2],
  blocks: 'never',
  floorCover: true,
  textures: ['woven-rug'],
  build(material, seed) {
    const root = new THREE.Group()
    noShadow(put(root, box(1.9, 0.012, 1.9, material(textureVariant('woven-rug', seed)), 'stretch'), 0, 0.006, 0))
    return { root }
  },
}
