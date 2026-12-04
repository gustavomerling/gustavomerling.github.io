import * as THREE from 'three'
import { textureVariant } from '../textures'
import { box, cylinder, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

const ease = (t: number) => t * t * (3 - 2 * t)

/** Coluna de pedra de 3 m: base, fuste octogonal e capitel. */
export const stoneColumn: FurnitureDef = {
  id: 'stone-column',
  name: 'Coluna de Pedra',
  category: 'structure',
  size: [1, 3, 1],
  blocks: 'always',
  textures: ['old-stone', 'stone-wall'],
  build(material) {
    const root = new THREE.Group()
    const stone = material('stone-wall')
    put(root, box(0.85, 0.22, 0.85, stone), 0, 0.11, 0)
    put(root, box(0.7, 0.1, 0.7, stone), 0, 0.27, 0)
    put(root, cylinder(0.27, 0.3, 2.4, material('old-stone')), 0, 0.32 + 1.2, 0)
    put(root, box(0.7, 0.12, 0.7, stone), 0, 2.78, 0)
    put(root, box(0.85, 0.16, 0.85, stone), 0, 2.92, 0)
    return { root }
  },
}

/**
 * Grade levadiça de ferro (1×2). E ergue/baixa; fechada barra a passagem mas
 * deixa a luz passar entre as barras (cada barra faz sua sombra).
 */
export const ironGate: FurnitureDef = {
  id: 'iron-gate',
  name: 'Grade de Ferro',
  category: 'structure',
  size: [1, 2, 1],
  blocks: 'when-closed',
  openable: true,
  openVerbs: ['erguer', 'baixar'],
  openTime: 1.3,
  textures: ['iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const iron = material('iron-plate')
    const grid = put(root, new THREE.Group(), 0, 0, 0)
    for (let i = 0; i < 5; i++) {
      const x = -0.38 + i * 0.19
      put(grid, box(0.05, 1.9, 0.05, iron), x, 0.97, 0)
      // Pontas afiadas embaixo
      noShadow(put(grid, cylinder(0.0, 0.035, 0.08, iron, 4), x, 0.0, 0)).rotation.x = Math.PI
    }
    for (const y of [0.35, 1.05, 1.75]) put(grid, box(0.92, 0.06, 0.06, iron), 0, y, 0)
    return {
      root,
      setOpen(amount) {
        // Sobe para dentro da parede de cima (fica escondida nos blocos)
        grid.position.y = ease(amount) * 1.85
      },
    }
  },
}

/** Poço de pedra com telhadinho e sarilho. */
export const well: FurnitureDef = {
  id: 'well',
  name: 'Poço',
  category: 'structure',
  size: [1, 2, 1],
  blocks: 'always',
  textures: ['old-stone', 'cave-rock', 'oak-wood', 'wood-planks', 'linen'],
  build(material) {
    const root = new THREE.Group()
    const stone = material('old-stone')
    const wood = material('oak-wood')
    // Mureta quadrada (4 lados) + água escura lá dentro
    const S = 0.92
    const T = 0.14
    const H = 0.7
    put(root, box(S, H, T, stone), 0, H / 2, S / 2 - T / 2)
    put(root, box(S, H, T, stone), 0, H / 2, -S / 2 + T / 2)
    for (const x of [-S / 2 + T / 2, S / 2 - T / 2]) put(root, box(T, H, S - T * 2, stone), x, H / 2, 0)
    noShadow(put(root, box(S - T * 2, 0.02, S - T * 2, material('cave-rock')), 0, 0.3, 0))
    // Postes, sarilho e corda
    for (const x of [-0.4, 0.4]) put(root, box(0.08, 1.55, 0.08, wood), x, H + 0.6, 0)
    const axle = put(root, cylinder(0.05, 0.05, 0.84, wood, 6), 0, 1.25, 0)
    axle.rotation.z = Math.PI / 2
    noShadow(put(root, box(0.02, 0.6, 0.02, material('linen')), 0, 0.95, 0))
    noShadow(put(root, box(0.04, 0.2, 0.04, wood), 0.47, 1.25, 0))
    // Telhado de duas águas
    const planks = material('wood-planks')
    for (const side of [-1, 1]) {
      const r = put(root, box(1.0, 0.04, 0.6, planks), 0, 1.68, side * 0.2)
      r.rotation.x = side * 0.6
    }
    return { root }
  },
}

/** Altar de pedra com toalha e duas velas. */
export const altar: FurnitureDef = {
  id: 'altar',
  name: 'Altar',
  category: 'structure',
  size: [2, 1, 1],
  blocks: 'always',
  textures: ['old-stone', 'stone-wall', 'linen', 'woven-rug'],
  build(material, seed) {
    const root = new THREE.Group()
    put(root, box(1.55, 0.8, 0.6, material('old-stone')), 0, 0.4, 0)
    put(root, box(1.85, 0.1, 0.78, material('stone-wall')), 0, 0.85, 0)
    // Toalha caindo na frente
    noShadow(put(root, box(0.5, 0.01, 0.8, material('linen')), 0, 0.905, 0))
    noShadow(put(root, box(0.5, 0.45, 0.01, material(textureVariant('woven-rug', seed)), 'stretch'), 0, 0.68, 0.4))
    const wax = material('linen')
    for (const x of [-0.7, 0.7]) put(root, cylinder(0.04, 0.04, 0.22, wax, 6), x, 1.01, 0)
    return {
      root,
      flames: [-0.7, 0.7].map((x) => ({ sprite: 'candle-flame', size: [0.08, 0.14] as const, position: [x, 1.19, 0] as const })),
      lights: [{ position: [0, 1.3, 0.15], light: { color: 0xffbe6a, intensity: 4, distance: 5, flicker: 0.12, offsetY: 0 } }],
    }
  },
}
