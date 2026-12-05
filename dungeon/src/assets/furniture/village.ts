import * as THREE from 'three'
import { subSeed, textureVariant } from '../textures'
import { box, cylinder, lathe, noShadow, put } from './geometry'
import type { FurnitureDef } from './types'

/**
 * Móveis de vila (ao ar livre): cerca e porteira, poço redondo, placa,
 * monte de feno, lápides, carrinho de mão, barraca de feira, pilha de
 * caixotes, vasos de flores, espantalho — e a escada de mão e a fogueira.
 */

const ease = (t: number) => t * t * (3 - 2 * t)

/** Mourão com ponta: poste quadrado + pirâmide de 4 lados. */
function post(parent: THREE.Object3D, wood: THREE.Material, x: number, z: number, h: number) {
  put(parent, box(0.1, h, 0.1, wood), x, h / 2, z)
  const tip = noShadow(put(parent, cylinder(0, 0.075, 0.1, wood, 4), x, h + 0.05, z))
  tip.rotation.y = Math.PI / 4
}

/** Segmento de cerca de madeira (ao longo de X): dois mourões e duas travessas. */
export const woodenFence: FurnitureDef = {
  id: 'wooden-fence',
  name: 'Cerca de Madeira',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['oak-wood', 'wood-planks'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    for (const x of [-0.45, 0.45]) post(root, wood, x, 0, 0.9)
    const rail = material('wood-planks')
    for (const y of [0.34, 0.7]) {
      const r = put(root, box(1.0, 0.09, 0.04, rail), 0, y, 0.06)
      // Travessa um pouco torta (cerca velha)
      r.rotation.z = (subSeed(seed, y * 10) - 0.5) * 0.06
    }
    return { root }
  },
}

/** Porteira: abre girando na dobradiça da esquerda (E). */
export const fenceGate: FurnitureDef = {
  id: 'fence-gate',
  name: 'Porteira',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'when-closed',
  openable: true,
  openTime: 0.6,
  textures: ['oak-wood', 'wood-planks', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    for (const x of [-0.46, 0.46]) post(root, wood, x, 0, 0.95)
    const planks = material('wood-planks')
    const hinge = put(root, new THREE.Group(), -0.4, 0, 0)
    const L = 0.8
    // Tábuas verticais, duas travessas e a mão-francesa diagonal
    for (let i = 0; i < 5; i++) put(hinge, box(0.13, 0.78, 0.035, planks), 0.08 + i * 0.16, 0.48, 0)
    for (const y of [0.25, 0.72]) put(hinge, box(L, 0.08, 0.04, wood), L / 2, y, 0.035)
    const diag = put(hinge, box(Math.hypot(L, 0.47) * 0.95, 0.07, 0.04, wood), L / 2, 0.485, 0.035)
    diag.rotation.z = Math.atan2(0.47, L)
    const iron = material('iron-plate')
    for (const y of [0.25, 0.72]) noShadow(put(hinge, box(0.12, 0.04, 0.05, iron), 0.04, y, 0.04))
    return {
      root,
      setOpen(amount, dir) {
        hinge.rotation.y = dir * ease(amount) * 1.55
      },
    }
  },
}

/** Poço redondo de pedra com telhadinho cônico, sarilho e balde. */
export const roundWell: FurnitureDef = {
  id: 'round-well',
  name: 'Poço Redondo',
  category: 'village',
  size: [1, 2, 1],
  blocks: 'always',
  textures: ['old-stone', 'cave-rock', 'oak-wood', 'wood-planks', 'linen'],
  build(material) {
    const root = new THREE.Group()
    const stone = material('old-stone')
    const wood = material('oak-wood')
    // Mureta: perfil oco (sobe por fora, desce por dentro)
    put(root, lathe([[0.36, 0], [0.47, 0], [0.47, 0.72], [0.44, 0.76], [0.36, 0.76], [0.35, 0.05]], stone, 10), 0, 0, 0)
    noShadow(put(root, cylinder(0.35, 0.35, 0.02, material('cave-rock'), 10), 0, 0.32, 0))
    for (const x of [-0.42, 0.42]) put(root, box(0.08, 1.4, 0.08, wood), x, 0.76 + 0.7, 0)
    const axle = put(root, cylinder(0.045, 0.045, 0.9, wood, 6), 0, 1.3, 0)
    axle.rotation.z = Math.PI / 2
    noShadow(put(root, box(0.04, 0.22, 0.04, wood), 0.5, 1.2, 0))
    noShadow(put(root, box(0.015, 0.35, 0.015, material('linen')), 0, 1.1, 0))
    put(root, lathe([[0.07, 0], [0.095, 0.16], [0.085, 0.16], [0.06, 0.02], [0, 0.02]], wood, 8), 0, 0.78, 0)
    // Telhado cônico de tábuas
    put(root, cylinder(0, 0.62, 0.42, material('wood-planks'), 8), 0, 2.0 - 0.21 - 0.02, 0)
    return { root }
  },
}

/** Textura de tábua com texto (placa). Uma por nome, guardada. */
const signMaterials = new Map<string, THREE.MeshLambertMaterial>()
function signMaterial(text: string) {
  let m = signMaterials.get(text)
  if (m) return m
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 16
  const ctx = c.getContext('2d')!
  // Madeira clara com veios, borda escura e letras queimadas
  ctx.fillStyle = '#8a6438'
  ctx.fillRect(0, 0, 64, 16)
  for (let y = 0; y < 16; y += 3) {
    ctx.fillStyle = y % 2 ? '#7a5630' : '#946c40'
    ctx.fillRect(0, y, 64, 1)
  }
  ctx.strokeStyle = '#3a2614'
  ctx.strokeRect(0.5, 0.5, 63, 15)
  ctx.fillStyle = '#24160a'
  ctx.font = 'bold 9px serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 32, 8.5, 60)
  const t = new THREE.CanvasTexture(c)
  t.magFilter = t.minFilter = THREE.NearestFilter
  t.generateMipmaps = false
  t.colorSpace = THREE.SRGBColorSpace
  m = new THREE.MeshLambertMaterial({ map: t })
  signMaterials.set(text, m)
  return m
}

const PLACES = ['Wayrest', 'Daggerfall', 'Moinho', 'Ponte Norte', 'Lago', 'Bosque', 'Cemitério', 'Feira', 'Sentinel', 'Pedra Velha']

/** Placa de caminho: poste com duas tábuas apontando, nomes gerados pelo seed. */
export const signpost: FurnitureDef = {
  id: 'signpost',
  name: 'Placa',
  category: 'village',
  size: [1, 2, 1],
  blocks: 'always',
  textures: ['oak-wood'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    post(root, wood, 0, 0, 1.85)
    const a = Math.floor(seed * PLACES.length)
    const b = (a + 1 + Math.floor(subSeed(seed, 3) * (PLACES.length - 1))) % PLACES.length
    ;[[PLACES[a], 1.55, 1], [PLACES[b], 1.2, -1]].forEach(([name, y, side]) => {
      const text = signMaterial(name as string)
      const plank = put(root, box(0.72, 0.17, 0.04, [wood, wood, wood, wood, text, text], 'stretch'), (side as number) * 0.3, y as number, 0.07)
      plank.rotation.z = (subSeed(seed, y as number) - 0.5) * 0.08
    })
    return { root }
  },
}

/** Monte de feno arredondado, com uns tufos soltos. */
export const haystack: FurnitureDef = {
  id: 'haystack',
  name: 'Monte de Feno',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'always',
  breakable: { hp: 25, material: 'wood', flammable: true },
  textures: ['sand'],
  build(material, seed) {
    const root = new THREE.Group()
    const hay = material('sand')
    put(root, lathe([[0, 0], [0.47, 0], [0.49, 0.22], [0.43, 0.52], [0.27, 0.76], [0, 0.86]], hay, 9), 0, 0, 0)
    for (let i = 0; i < 6; i++) {
      const a = subSeed(seed, i) * Math.PI * 2
      const tuft = noShadow(put(root, box(0.2, 0.03, 0.05, hay), Math.cos(a) * 0.48, 0.02, Math.sin(a) * 0.48))
      tuft.rotation.y = a + 0.4
    }
    return { root }
  },
}

/** Lápide arredondada com montinho de terra na frente. */
export const gravestone: FurnitureDef = {
  id: 'gravestone',
  name: 'Lápide',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['old-stone', 'dirt'],
  build(material, seed) {
    const root = new THREE.Group()
    const stone = material('old-stone')
    const slab = put(root, new THREE.Group(), 0, 0, -0.25)
    put(slab, box(0.46, 0.55, 0.11, stone), 0, 0.275, 0)
    const top = put(slab, cylinder(0.23, 0.23, 0.11, stone, 10), 0, 0.55, 0)
    top.rotation.x = Math.PI / 2
    // Uma cruz entalhada (detalhe)
    const dark = material('cave-rock')
    noShadow(put(slab, box(0.04, 0.22, 0.01, dark), 0, 0.5, 0.056))
    noShadow(put(slab, box(0.14, 0.04, 0.01, dark), 0, 0.55, 0.056))
    // Pedra velha, meio torta
    slab.rotation.z = (seed - 0.5) * 0.12
    slab.rotation.x = (subSeed(seed, 1) - 0.5) * 0.1
    put(root, box(0.5, 0.1, 0.75, material('dirt')), 0, 0.05, 0.15)
    return { root }
  },
}

/** Cruz de pedra musgosa sobre a cova. */
export const graveCross: FurnitureDef = {
  id: 'grave-cross',
  name: 'Cruz de Pedra',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'always',
  textures: ['moss-stone', 'dirt'],
  build(material, seed) {
    const root = new THREE.Group()
    const stone = material('moss-stone')
    const cross = put(root, new THREE.Group(), 0, 0, -0.25)
    put(cross, box(0.12, 0.85, 0.12, stone), 0, 0.425, 0)
    put(cross, box(0.48, 0.12, 0.12, stone), 0, 0.62, 0)
    cross.rotation.z = (seed - 0.5) * 0.14
    put(root, box(0.5, 0.1, 0.75, material('dirt')), 0, 0.05, 0.15)
    return { root }
  },
}

/** Carrinho de mão de duas rodas (ocupa 1×2 células). */
export const handcart: FurnitureDef = {
  id: 'handcart',
  name: 'Carrinho de Mão',
  category: 'village',
  size: [1, 1, 2],
  blocks: 'always',
  textures: ['wood-planks', 'oak-wood', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const planks = material('wood-planks')
    const wood = material('oak-wood')
    const z0 = 0.25
    // Caçamba: fundo e laterais
    put(root, box(0.8, 0.06, 1.1, planks), 0, 0.55, z0)
    for (const x of [-0.39, 0.39]) put(root, box(0.04, 0.28, 1.1, planks), x, 0.72, z0)
    for (const z of [z0 - 0.53, z0 + 0.53]) put(root, box(0.8, 0.28, 0.04, planks), 0, 0.72, z)
    // Rodas com aro de ferro e eixo
    const iron = material('iron-plate')
    for (const x of [-0.47, 0.47]) {
      const w = put(root, cylinder(0.32, 0.32, 0.06, wood, 10), x, 0.32, z0 + 0.1)
      w.rotation.z = Math.PI / 2
      const rim = noShadow(put(root, cylinder(0.33, 0.33, 0.04, iron, 10), x, 0.32, z0 + 0.1))
      rim.rotation.z = Math.PI / 2
    }
    const axle = put(root, cylinder(0.035, 0.035, 0.98, wood, 6), 0, 0.32, z0 + 0.1)
    axle.rotation.z = Math.PI / 2
    // Varais: descem até o chão atrás (onde se pega) e um pé de apoio
    for (const x of [-0.3, 0.3]) {
      const h = put(root, box(0.06, 0.06, 0.95, wood), x, 0.42, -0.62)
      h.rotation.x = -0.3
    }
    put(root, box(0.06, 0.45, 0.06, wood), 0, 0.25, z0 + 0.5)
    return { root }
  },
}

/** Barraca de feira: balcão, quatro postes e toldo listrado inclinado (2×2). */
export const marketStall: FurnitureDef = {
  id: 'market-stall',
  name: 'Barraca de Feira',
  category: 'village',
  size: [2, 2, 1],
  blocks: 'always',
  textures: ['wood-planks', 'oak-wood', 'woven-rug', 'clay'],
  build(material, seed) {
    const root = new THREE.Group()
    const planks = material('wood-planks')
    const wood = material('oak-wood')
    put(root, box(1.8, 0.85, 0.5, planks), 0, 0.425, 0.12)
    put(root, box(1.9, 0.05, 0.6, wood), 0, 0.875, 0.12)
    for (const x of [-0.92, 0.92]) for (const z of [-0.42, 0.42]) put(root, box(0.08, z > 0 ? 1.85 : 2.0, 0.08, wood), x, z > 0 ? 0.925 : 1.0, z)
    // Toldo: cai para a frente (de 2,0 m atrás a 1,85 m na frente) e uma franja
    const cloth = material(textureVariant('woven-rug', seed))
    const awning = put(root, box(2.0, 0.03, 1.05, cloth, 'stretch'), 0, 1.95, 0.02)
    awning.rotation.x = 0.16
    noShadow(put(root, box(2.0, 0.16, 0.02, cloth, 'stretch'), 0, 1.79, 0.55))
    // Mercadorias: potes e caixotinhos no balcão
    const clay = material('clay')
    for (let i = 0; i < 4; i++) {
      const x = -0.7 + i * 0.45
      if (subSeed(seed, i) < 0.5) noShadow(put(root, lathe([[0, 0], [0.07, 0], [0.09, 0.08], [0.05, 0.16], [0.06, 0.18], [0, 0.18]], clay, 7), x, 0.9, 0.1))
      else noShadow(put(root, box(0.22, 0.12, 0.18, wood), x, 0.96, 0.12))
    }
    return { root }
  },
}

/** Pilha de caixotes: um grande embaixo, um menor torto em cima. Quebra tudo junto. */
export const crateStack: FurnitureDef = {
  id: 'crate-stack',
  name: 'Pilha de Caixotes',
  category: 'village',
  size: [1, 2, 1],
  blocks: 'always',
  breakable: { hp: 50, material: 'wood', dropChance: 0.7, flammable: true },
  textures: ['wood-planks', 'oak-wood'],
  build(material, seed) {
    const root = new THREE.Group()
    const planks = material('wood-planks')
    const wood = material('oak-wood')
    const crate = (s: number, y: number, yaw: number, x: number, z: number) => {
      const g = put(root, new THREE.Group(), x, y, z)
      g.rotation.y = yaw
      put(g, box(s, s, s, planks), 0, s / 2, 0)
      for (const zz of [s / 2 + 0.01, -s / 2 - 0.01])
        for (const yy of [0.035, s - 0.035]) noShadow(put(g, box(s + 0.02, 0.07, 0.02, wood), 0, yy, zz))
    }
    crate(0.86, 0, 0, 0, 0)
    crate(0.55, 0.86, (seed - 0.5) * 0.9, (subSeed(seed, 1) - 0.5) * 0.2, (subSeed(seed, 2) - 0.5) * 0.2)
    if (subSeed(seed, 3) > 0.4) crate(0.32, 0.86 + 0.55, subSeed(seed, 4) * 1.5, 0.05, 0)
    return { root }
  },
}

/** Três vasos de barro com flores, no chão (não bloqueia; quebram com um golpe). */
export const flowerPots: FurnitureDef = {
  id: 'flower-pots',
  name: 'Vasos de Flores',
  category: 'village',
  size: [1, 1, 1],
  blocks: 'never',
  breakable: { hp: 1, material: 'clay', dropChance: 0.15 },
  textures: ['clay', 'flowers', 'dirt'],
  build(material, seed) {
    const root = new THREE.Group()
    const clay = material('clay')
    const leaf = material(textureVariant('flowers', seed), 'cutout')
    const pots: [number, number, number][] = [[-0.22, -0.15, 1], [0.2, -0.2, 0.8], [0.02, 0.2, 0.65]]
    pots.forEach(([x, z, s], i) => {
      put(root, lathe([[0, 0], [0.1 * s, 0], [0.14 * s, 0.22 * s], [0.16 * s, 0.25 * s], [0.13 * s, 0.25 * s], [0, 0.2 * s]], clay, 8), x, 0, z)
      // Folhagem: dois planos cruzados de "foliage" em cima do vaso
      for (const r of [0, Math.PI / 2]) {
        const p = noShadow(put(root, box(0.26 * s, 0.22 * s, 0.01, leaf, 'stretch'), x, 0.33 * s, z))
        p.rotation.y = r + subSeed(seed, i)
      }
    })
    return { root }
  },
}

/** Espantalho: estaca, travessa de braços, camisa de linho, cabeça de saco e chapéu. */
export const scarecrow: FurnitureDef = {
  id: 'scarecrow',
  name: 'Espantalho',
  category: 'village',
  size: [1, 2, 1],
  blocks: 'always',
  breakable: { hp: 40, material: 'wood', flammable: true },
  textures: ['oak-wood', 'linen', 'sand', 'leather'],
  build(material, seed) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const cloth = material('linen')
    const straw = material('sand')
    put(root, box(0.08, 1.75, 0.08, wood), 0, 0.875, 0)
    put(root, box(1.1, 0.07, 0.07, wood), 0, 1.42, 0)
    put(root, box(0.4, 0.55, 0.22, cloth), 0, 1.22, 0.02)
    for (const x of [-0.36, 0.36]) {
      put(root, box(0.32, 0.16, 0.16, cloth), x, 1.42, 0)
      // Palha saindo das mangas e da barra
      noShadow(put(root, box(0.08, 0.1, 0.1, straw), x * 1.5, 1.38, 0))
    }
    noShadow(put(root, box(0.36, 0.06, 0.18, straw), 0, 0.93, 0.02))
    const head = put(root, box(0.26, 0.28, 0.24, straw), 0, 1.72, 0.01)
    head.rotation.z = (seed - 0.5) * 0.3
    const leather = material('leather')
    put(root, cylinder(0.24, 0.24, 0.025, leather, 10), 0, 1.87, 0.01)
    put(root, cylinder(0.04, 0.13, 0.22, leather, 8), 0, 1.98, 0.01)
    return { root }
  },
}

/** Escada de mão encostada na parede de trás (-Z): andar para a frente sobe (3 m). */
export const ladder: FurnitureDef = {
  id: 'ladder',
  name: 'Escada de Mão',
  category: 'structure',
  size: [1, 3, 1],
  blocks: 'never',
  climbable: true,
  textures: ['oak-wood'],
  build(material) {
    const root = new THREE.Group()
    const wood = material('oak-wood')
    const z = -0.42
    for (const x of [-0.24, 0.24]) put(root, box(0.06, 3.0, 0.06, wood), x, 1.5, z)
    for (let y = 0.25; y < 3; y += 0.3) put(root, box(0.46, 0.04, 0.05, wood), 0, y, z)
    return { root }
  },
}

/**
 * Fogueira: anel de pedras, lenha cruzada e cinza. E acende/apaga; acesa,
 * descansar perto recupera vida mais rápido.
 */
export const campfire: FurnitureDef = {
  id: 'campfire',
  name: 'Fogueira',
  category: 'light',
  size: [1, 1, 1],
  blocks: 'always',
  openable: true,
  openVerbs: ['acender', 'apagar'],
  openTime: 0.1,
  litWhenOpen: true,
  startsOpen: true,
  warmth: 3.5,
  textures: ['old-stone', 'cave-rock', 'oak-wood', 'tree-bark'],
  build(material, seed) {
    const root = new THREE.Group()
    const stone = material('old-stone')
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + seed
      const s = 0.11 + subSeed(seed, i) * 0.05
      const r = put(root, box(s, s * 0.8, s, stone), Math.cos(a) * 0.36, s * 0.4, Math.sin(a) * 0.36)
      r.rotation.y = a
    }
    noShadow(put(root, cylinder(0.3, 0.3, 0.02, material('cave-rock'), 9), 0, 0.01, 0))
    const bark = material('tree-bark')
    for (let i = 0; i < 4; i++) {
      const log = put(root, cylinder(0.045, 0.05, 0.55, bark, 6), 0, 0.12, 0)
      log.rotation.set(1.15, (i / 4) * Math.PI * 2 + seed, 0, 'YXZ')
    }
    return {
      root,
      flames: [{ sprite: 'hearth-fire', size: [0.72, 0.56], position: [0, 0.3, 0] }],
      lights: [{ position: [0, 0.65, 0], light: { color: 0xff7a2a, intensity: 10, distance: 8, flicker: 0.45, offsetY: 0 } }],
    }
  },
}
