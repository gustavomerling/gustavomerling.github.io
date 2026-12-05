import * as THREE from 'three'
import { subSeed, textureVariant } from '../textures'
import { box, cylinder, lathe, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

const ease = (t: number) => t * t * (3 - 2 * t)

/** Baú com cintas de ferro; a tampa abre (E) girando na dobradiça de trás. */
export const chest: FurnitureDef = {
  id: 'chest',
  name: 'Baú',
  category: 'storage',
  size: [1, 1, 1],
  blocks: 'always',
  openable: true,
  openTime: 0.5,
  textures: ['wood-planks', 'oak-wood', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const planks = material('wood-planks')
    const iron = material('iron-plate')
    const W = 0.8
    const D = 0.5
    const H = 0.42

    // Caixa aberta em cima: fundo + 4 paredes (o interior aparece quando abre)
    put(root, box(W, 0.04, D, planks), 0, 0.02, 0)
    put(root, box(W, H, 0.04, planks), 0, H / 2, D / 2 - 0.02)
    put(root, box(W, H, 0.04, planks), 0, H / 2, -D / 2 + 0.02)
    for (const x of [-W / 2 + 0.02, W / 2 - 0.02]) put(root, box(0.04, H, D - 0.08, planks), x, H / 2, 0)
    // Cintas de ferro e fechadura
    for (const x of [-0.25, 0.25]) noShadow(put(root, box(0.06, H + 0.01, D + 0.02, iron), x, H / 2, 0))
    noShadow(put(root, box(0.1, 0.12, 0.03, iron), 0, H - 0.08, D / 2 + 0.01))

    // Tampa: gira em torno da aresta de trás
    const hinge = put(root, new THREE.Group(), 0, H, -D / 2)
    put(hinge, box(W + 0.02, 0.1, D + 0.02, material('oak-wood')), 0, 0.05, D / 2)
    for (const x of [-0.25, 0.25]) noShadow(put(hinge, box(0.06, 0.11, D + 0.04, iron), x, 0.05, D / 2))

    return {
      root,
      setOpen(amount) {
        hinge.rotation.x = -ease(amount) * 1.9
      },
    }
  },
}

/** Barril de aduelas com aros de ferro. */
export const barrel: FurnitureDef = {
  id: 'barrel',
  name: 'Barril',
  category: 'storage',
  size: [1, 1, 1],
  blocks: 'always',
  breakable: { hp: 45, material: 'wood', dropChance: 0.5, flammable: true },
  textures: ['oak-wood', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    // Bojo: perfil [raio, altura] de baixo para cima
    put(root, lathe([[0.27, 0], [0.32, 0.2], [0.34, 0.43], [0.32, 0.66], [0.27, 0.86]], wood), 0, 0, 0)
    put(root, cylinder(0.27, 0.27, 0.02, wood), 0, 0.85, 0)
    const iron = material('iron-plate')
    for (const [y, r] of [[0.12, 0.31], [0.74, 0.31], [0.43, 0.345]])
      noShadow(put(root, cylinder(r, r, 0.04, iron), 0, y, 0))
    return { root }
  },
}

/**
 * Caixote de tábuas com reforços. Ocupa a célula inteira na altura (1 m),
 * então um caixote empilhado encosta exatamente no de baixo.
 */
export const crate: FurnitureDef = {
  id: 'crate',
  name: 'Caixote',
  category: 'storage',
  size: [1, 1, 1],
  blocks: 'always',
  stackable: true,
  breakable: { hp: 30, material: 'wood', dropChance: 0.5, flammable: true },
  textures: ['wood-planks', 'oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const S = 0.9 // largura/profundidade
    const H = 0.995 // altura: um fio abaixo de 1 m para as faces não brigarem com o de cima
    put(root, box(S, H, S, material('wood-planks')), 0, H / 2, 0)
    // Moldura + ripa diagonal na frente e atrás
    const wood = material('oak-wood')
    for (const z of [S / 2 + 0.01, -S / 2 - 0.01]) {
      for (const y of [0.04, H - 0.04]) noShadow(put(root, box(S + 0.02, 0.08, 0.02, wood), 0, y, z))
      for (const x of [-S / 2 + 0.04, S / 2 - 0.04]) noShadow(put(root, box(0.08, H, 0.02, wood), x, H / 2, z))
      const diag = noShadow(put(root, box(Math.hypot(S, H) * 0.88, 0.08, 0.02, wood), 0, H / 2, z))
      diag.rotation.z = Math.atan2(H, S)
    }
    return { root }
  },
}

/** Estante encostada na parede (atrás = -Z), cheia de livros. */
export const bookshelf: FurnitureDef = {
  id: 'bookshelf',
  name: 'Estante de Livros',
  category: 'storage',
  size: [1, 2, 1],
  blocks: 'always',
  textures: ['oak-wood', 'book-spines'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const D = 0.4
    const z = -0.5 + D / 2
    for (const x of [-0.45, 0.45]) put(root, box(0.05, 1.9, D, wood), x, 0.95, z)
    put(root, box(0.95, 0.05, D, wood), 0, 1.925, z)
    put(root, box(0.85, 1.9, 0.03, wood), 0, 0.95, -0.485)
    // Prateleiras + fileira de livros em cada vão
    const shelves = [0.05, 0.5, 0.95, 1.4]
    for (const y of shelves) noShadow(put(root, box(0.85, 0.04, D, wood), 0, y, z))
    shelves.forEach((y, i) => {
      // Lombadas na frente (+Z), resto em madeira escura. Cada prateleira com outra variante.
      const books = material(textureVariant('book-spines', subSeed(seed, i)))
      const row = box(0.84, 0.4, 0.28, [wood, wood, wood, wood, books, wood], 'stretch')
      noShadow(put(root, row, 0, y + 0.22, z + 0.04))
    })
    return { root }
  },
}

/** Guarda-roupa de duas portas que abrem para a frente (E). */
export const wardrobe: FurnitureDef = {
  id: 'wardrobe',
  name: 'Guarda-roupa',
  category: 'storage',
  size: [1, 2, 1],
  blocks: 'always',
  openable: true,
  openTime: 0.55,
  textures: ['oak-wood', 'wood-planks', 'linen', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const D = 0.55
    const z = -0.5 + D / 2
    const front = z + D / 2
    // Carcaça oca: fundo, laterais, topo, base
    put(root, box(0.9, 1.85, 0.03, material('wood-planks')), 0, 0.95, -0.485)
    for (const x of [-0.45, 0.45]) put(root, box(0.04, 1.9, D, wood), x, 0.95, z)
    put(root, box(0.96, 0.08, D + 0.04, wood), 0, 1.92, z)
    put(root, box(0.9, 0.1, D, wood), 0, 0.05, z)
    // Roupas penduradas
    const cloth = material('linen')
    noShadow(put(root, box(0.8, 0.03, 0.03, wood), 0, 1.7, z))
    for (const x of [-0.25, 0, 0.27]) noShadow(put(root, box(0.2, 0.9, 0.35, cloth), x, 1.2, z))

    // Portas com dobradiça nas laterais
    const iron = material('iron-plate')
    const doors = [-1, 1].map((side) => {
      const hinge = put(root, new THREE.Group(), side * 0.45, 0.1, front)
      const leaf = put(hinge, box(0.44, 1.78, 0.03, wood), -side * 0.22, 0.89, 0.015)
      void leaf
      noShadow(put(hinge, box(0.03, 0.14, 0.04, iron), -side * 0.4, 0.95, 0.04))
      return { hinge, side }
    })

    return {
      root,
      setOpen(amount) {
        for (const { hinge, side } of doors) hinge.rotation.y = side * ease(amount) * 1.8
      },
    }
  },
}
