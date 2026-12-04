import * as THREE from 'three'
import { noShadow, put } from '../furniture/geometry'
import type { MaterialSource } from '../furniture'
import { subSeed, textureVariant } from '../textures'
import type { FlexPart, ItemDef, ItemModel } from './types'

/**
 * "MecÃ¢nica de arbusto": a planta Ã© feita de TOUCEIRAS, cada uma com 2â€“3
 * planos recortados cruzados. Cada plano verga sozinho (mola prÃ³pria, ver
 * engine/flex): quem passa abre caminho e a planta volta balanÃ§ando.
 * Para uma planta nova basta combinar touceiras (tamanho, textura, quantas,
 * quÃ£o moles). SÃ³ as touceiras principais fazem sombra (orÃ§amento de caixas).
 */
interface Tuft {
  texture: string
  size: number
  x: number
  z: number
  rot: number
  planes: number
  stiffness: number
  shadow: boolean
}

function buildPlant(material: MaterialSource, tufts: Tuft[]): ItemModel {
  const root = new THREE.Group()
  const flex: FlexPart[] = []
  for (const t of tufts) {
    const mat = material(t.texture, 'cutout')
    for (let i = 0; i < t.planes; i++) {
      // 4 segmentos na altura: o plano curva ao vergar, nÃ£o sÃ³ inclina
      const mesh = put(root, new THREE.Mesh(new THREE.PlaneGeometry(t.size, t.size, 1, 4), mat), t.x, t.size / 2 - 0.02, t.z)
      mesh.rotation.y = t.rot + (i * Math.PI) / t.planes
      if (!t.shadow) noShadow(mesh)
      flex.push({ mesh, stiffness: t.stiffness })
    }
  }
  return { root, flex }
}

/** Touceiras menores em volta da principal. */
function ring(seed: number, k: number, count: number, dist: [number, number], make: (x: number, z: number, i: number) => Tuft): Tuft[] {
  const a0 = subSeed(seed, k) * Math.PI * 2
  return Array.from({ length: count }, (_, i) => {
    const a = a0 + (i / count) * Math.PI * 2 + (subSeed(seed, k + i + 1) - 0.5) * 0.8
    const d = dist[0] + subSeed(seed, k + i + 20) * (dist[1] - dist[0])
    return make(Math.cos(a) * d, Math.sin(a) * d, i)
  })
}

export const bush: ItemDef = {
  id: 'bush',
  name: 'Arbusto',
  category: 'ground',
  radius: 0.5,
  height: 0.9,
  textures: ['foliage'],
  build(material, seed) {
    const tex = textureVariant('foliage', subSeed(seed, 1))
    const main = 1.15 * (0.85 + subSeed(seed, 2) * 0.35)
    const n = 2 + Math.floor(subSeed(seed, 3) * 3)
    return buildPlant(material, [
      { texture: tex, size: main, x: 0, z: 0, rot: seed * Math.PI, planes: 3, stiffness: 0.8, shadow: true },
      ...ring(seed, 10, n, [0.16, 0.28], (x, z, i) => ({
        texture: tex,
        size: main * (0.6 + subSeed(seed, 40 + i) * 0.25),
        x,
        z,
        rot: subSeed(seed, 50 + i) * Math.PI,
        planes: 2,
        stiffness: 1.1,
        shadow: false,
      })),
    ])
  },
}

export const floweringBush: ItemDef = {
  id: 'flowering-bush',
  name: 'Arbusto Florido',
  category: 'ground',
  radius: 0.45,
  height: 0.8,
  textures: ['flowers', 'foliage'],
  build(material, seed) {
    const bloom = textureVariant('flowers', subSeed(seed, 1))
    const leaves = textureVariant('foliage', subSeed(seed, 4))
    const main = 0.95 * (0.85 + subSeed(seed, 2) * 0.35)
    const n = 2 + Math.floor(subSeed(seed, 3) * 2)
    return buildPlant(material, [
      { texture: bloom, size: main, x: 0, z: 0, rot: seed * Math.PI, planes: 3, stiffness: 0.9, shadow: true },
      ...ring(seed, 10, n, [0.14, 0.24], (x, z, i) => ({
        texture: i % 2 ? bloom : leaves,
        size: main * (0.55 + subSeed(seed, 40 + i) * 0.3),
        x,
        z,
        rot: subSeed(seed, 50 + i) * Math.PI,
        planes: 2,
        stiffness: 1.2,
        shadow: false,
      })),
    ])
  },
}

export const tallGrass: ItemDef = {
  id: 'tall-grass',
  name: 'Capim Alto',
  category: 'ground',
  radius: 0.45,
  height: 0.7,
  textures: ['grass'],
  build(material, seed) {
    const a = textureVariant('grass', subSeed(seed, 1))
    const b = textureVariant('grass', subSeed(seed, 5))
    const n = 5 + Math.floor(subSeed(seed, 3) * 3)
    return buildPlant(
      material,
      ring(seed, 10, n, [0.02, 0.3], (x, z, i) => ({
        texture: i % 3 ? a : b,
        size: 0.6 + subSeed(seed, 40 + i) * 0.3,
        x,
        z,
        rot: subSeed(seed, 50 + i) * Math.PI,
        planes: 2,
        // Capim Ã© leve: volta rÃ¡pido e balanÃ§a mais
        stiffness: 1.3 + subSeed(seed, 60 + i) * 0.5,
        shadow: i < 3,
      })),
    )
  },
}
