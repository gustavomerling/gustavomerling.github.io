import * as THREE from 'three'
import { cylinder, lathe, put } from '../furniture/geometry'
import type { MaterialSource } from '../furniture'
import { subSeed, textureVariant } from '../textures'
import type { ItemDef } from './types'

/**
 * Vaso de barro com terra e uma planta em 3 planos cruzados (o truque
 * clássico: de qualquer ângulo parece volumosa). `s` escala tudo.
 * A seed escolhe a variante da folhagem, o tamanho e o giro da planta.
 * Os planos fazem sombra pela silhueta (ver cutoutBoxes).
 */
function pot(material: MaterialSource, s: number, leaves: string, seed: number) {
  const root = new THREE.Group()
  const H = 0.15 * s
  put(root, lathe([
    [0, 0], [0.065 * s, 0], [0.085 * s, H * 0.9], [0.096 * s, H], [0.084 * s, H], [0, H * 0.85],
  ], material('clay')), 0, 0, 0)
  put(root, cylinder(0.08 * s, 0.08 * s, 0.004, material('dirt'), 8), 0, H * 0.9, 0)
  const size = 0.42 * s * (0.85 + subSeed(seed, 5) * 0.3)
  const leaf = material(textureVariant(leaves, subSeed(seed, 3)), 'cutout')
  for (let i = 0; i < 3; i++) {
    const plane = put(root, new THREE.Mesh(new THREE.PlaneGeometry(size, size), leaf), 0, H * 0.85 + size / 2, 0)
    plane.rotation.y = (i * Math.PI) / 3 + seed * Math.PI
  }
  return root
}

export const pottedPlant: ItemDef = {
  id: 'potted-plant',
  name: 'Vaso com Planta',
  category: 'plant',
  radius: 0.12,
  height: 0.55,
  breakable: { hp: 1, material: 'clay' },
  textures: ['clay', 'dirt', 'foliage'],
  build: (material, seed) => ({ root: pot(material, 1, 'foliage', seed) }),
}

export const flowerPot: ItemDef = {
  id: 'flower-pot',
  name: 'Vaso de Flores',
  category: 'plant',
  radius: 0.08,
  height: 0.36,
  breakable: { hp: 1, material: 'clay' },
  textures: ['clay', 'dirt', 'flowers'],
  build: (material, seed) => ({ root: pot(material, 0.65, 'flowers', seed) }),
}
