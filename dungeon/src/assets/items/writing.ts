import * as THREE from 'three'
import { subSeed, textureVariant } from '../textures'
import { createRng } from '../textures/rng'
import { box, cylinder, lathe, noShadow, put, uvRegion } from '../furniture/geometry'
import type { MaterialSource } from '../furniture'
import type { ItemDef } from './types'

/**
 * Encadernação: qual variante da textura de couro (desenho da gravação) e
 * qual dos 4 quadrantes (cor). Tudo sai da seed do livro.
 */
interface Binding {
  tex: string
  q: number
}
const binding = (seed: number): Binding => ({
  tex: textureVariant('leather', subSeed(seed, 11)),
  q: Math.floor(subSeed(seed, 12) * 4),
})

/** Caixa de couro de um dos 4 quadrantes do atlas. */
function leatherBox(material: MaterialSource, w: number, h: number, d: number, b: Binding) {
  return uvRegion(box(w, h, d, material(b.tex), 'stretch'), (b.q & 1) * 0.5, (b.q >> 1) * 0.5, 0.5, 0.5)
}

const COVER = 0.004

/**
 * Livro fechado deitado: capas e lombada (-X) de couro, miolo de pergaminho.
 * Base em y=0. A sombra é uma caixa só, do tamanho do livro (o miolo).
 */
function closedBook(material: MaterialSource, w: number, t: number, d: number, b: Binding) {
  const g = new THREE.Group()
  for (const y of [COVER / 2, t - COVER / 2]) noShadow(put(g, leatherBox(material, w, COVER, d, b), 0, y, 0))
  noShadow(put(g, leatherBox(material, COVER, t, d, b), -w / 2 + COVER / 2, t / 2, 0))
  put(g, box(w - COVER - 0.006, t - 2 * COVER, d - 0.01, material('parchment')), (COVER - 0.006) / 2, t / 2, 0)
  return g
}

const seeded = (seed: number) => createRng(Math.floor(seed * 4294967296))

export const book: ItemDef = {
  id: 'book',
  name: 'Livro',
  category: 'writing',
  radius: 0.13,
  height: 0.04,
  textures: ['leather', 'parchment'],
  build(material, seed) {
    const root = new THREE.Group()
    root.add(closedBook(material, 0.16, 0.036, 0.22, binding(seed)))
    return { root }
  },
}

/** Pilha de 2 a 4 livros de tamanhos, cores e gravações diferentes, meio tortos. */
export const bookStack: ItemDef = {
  id: 'book-stack',
  name: 'Pilha de Livros',
  category: 'writing',
  radius: 0.14,
  height: 0.14,
  textures: ['leather', 'parchment'],
  build(material, seed) {
    const rng = seeded(seed)
    const root = new THREE.Group()
    const n = 2 + Math.floor(rng() * 3)
    let y = 0
    for (let i = 0; i < n; i++) {
      // Os de baixo maiores
      const w = 0.17 - i * 0.012 - rng() * 0.02
      const d = 0.23 - i * 0.015 - rng() * 0.03
      const t = 0.028 + rng() * 0.02
      const b = put(root, closedBook(material, w, t, d, binding(rng())), (rng() - 0.5) * 0.02, y, (rng() - 0.5) * 0.02)
      b.rotation.y = (rng() - 0.5) * 0.6
      y += t
    }
    return { root }
  },
}

/** Livro aberto: duas metades em V raso; cada livro com outro texto e diagrama. */
export const openBook: ItemDef = {
  id: 'open-book',
  name: 'Livro Aberto',
  category: 'writing',
  radius: 0.16,
  height: 0.03,
  textures: ['leather', 'parchment', 'manuscript'],
  build(material, seed) {
    const root = new THREE.Group()
    const b = binding(seed)
    const p = material('parchment')
    // Página da esquerda e da direita com variantes diferentes
    const pages = [material(textureVariant('manuscript', subSeed(seed, 1))), material(textureVariant('manuscript', subSeed(seed, 2)))]
    ;[-1, 1].forEach((side, i) => {
      // Gira em torno da lombada (x=0); a borda de fora sobe um pouco
      const half = put(root, new THREE.Group(), 0, 0.004, 0)
      half.rotation.z = side * 0.07
      noShadow(put(half, leatherBox(material, 0.15, COVER, 0.21, b), side * 0.075, 0, 0))
      put(half, box(0.14, 0.014, 0.2, [p, p, pages[i], p, p, p], 'stretch'), side * 0.072, 0.009, 0)
    })
    return { root }
  },
}

/** Rolo de pergaminho amarrado com fita, com as pontas da vareta de madeira. */
export const scroll: ItemDef = {
  id: 'scroll',
  name: 'Pergaminho',
  category: 'writing',
  radius: 0.14,
  height: 0.045,
  textures: ['parchment', 'leather', 'oak-wood'],
  build(material, seed) {
    const root = new THREE.Group()
    const R = 0.022
    const L = 0.24
    const roll = put(root, cylinder(R, R, L, material('parchment')), 0, R, 0)
    roll.rotation.z = Math.PI / 2
    const b = binding(seed)
    const ribbon = noShadow(put(root, uvRegion(cylinder(R + 0.002, R + 0.002, 0.014, material(b.tex)), (b.q & 1) * 0.5, (b.q >> 1) * 0.5, 0.5, 0.5), 0.02, R, 0))
    ribbon.rotation.z = Math.PI / 2
    for (const s of [-1, 1]) {
      const knob = noShadow(put(root, cylinder(0.009, 0.009, 0.03, material('oak-wood'), 6), s * (L / 2 + 0.012), R, 0))
      knob.rotation.z = Math.PI / 2
    }
    return { root }
  },
}

/** Pergaminho aberto sobre a mesa, enrolado nas duas pontas. */
export const openScroll: ItemDef = {
  id: 'open-scroll',
  name: 'Pergaminho Aberto',
  category: 'writing',
  radius: 0.15,
  height: 0.03,
  textures: ['manuscript', 'parchment'],
  build(material, seed) {
    const root = new THREE.Group()
    const p = material('parchment')
    const m = material(textureVariant('manuscript', seed))
    put(root, box(0.2, 0.002, 0.24, [p, p, m, p, p, p], 'stretch'), 0, 0.001, 0)
    const R = 0.014
    for (const s of [-1, 1]) {
      const roll = put(root, cylinder(R, R, 0.21, p), 0, R, s * (0.12 + R * 0.6))
      roll.rotation.z = Math.PI / 2
    }
    return { root }
  },
}

/** Tinteiro de barro com uma pena. */
export const inkwell: ItemDef = {
  id: 'inkwell',
  name: 'Tinteiro e Pena',
  category: 'writing',
  radius: 0.05,
  height: 0.2,
  textures: ['clay', 'cave-rock', 'linen'],
  build(material) {
    const root = new THREE.Group()
    put(root, lathe([[0, 0], [0.032, 0], [0.035, 0.03], [0.016, 0.045], [0.016, 0.052], [0, 0.052]], material('clay')), 0, 0, 0)
    // Tinta: um disco escuro na boca
    noShadow(put(root, cylinder(0.013, 0.013, 0.002, material('cave-rock'), 6), 0, 0.053, 0))
    // Pena: haste + plumagem, inclinada para fora (fina demais para uma caixa de sombra justa)
    const quill = noShadow(put(root, new THREE.Group(), 0, 0.03, 0))
    quill.rotation.z = -0.35
    const feather = material('linen')
    put(quill, box(0.003, 0.17, 0.003, feather), 0, 0.085, 0)
    put(quill, box(0.002, 0.12, 0.026, feather), 0, 0.12, 0.006)
    noShadow(quill)
    return { root }
  },
}
