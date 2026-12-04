import * as THREE from 'three'
import { createRng } from '../textures/rng'
import { cylinder, put } from '../furniture/geometry'
import type { ItemDef } from './types'

const R = 0.016
const T = 0.004

/** Pilhas de moedas de latão + algumas soltas. Quantidade e arranjo variam com o lugar. */
export const coins: ItemDef = {
  id: 'coins',
  name: 'Moedas',
  category: 'treasure',
  radius: 0.08,
  height: 0.03,
  textures: ['brass'],
  build(material, seed) {
    const rng = createRng(Math.floor(seed * 4294967296))
    const root = new THREE.Group()
    const brass = material('brass')
    // Uma geometria só para todas as moedas
    const coin = cylinder(R, R, T, brass, 7)
    const stacks = 2 + Math.floor(rng() * 3)
    for (let s = 0; s < stacks; s++) {
      const a = rng() * Math.PI * 2
      const d = s === 0 ? 0 : 0.03 + rng() * 0.03
      const x = Math.cos(a) * d
      const z = Math.sin(a) * d
      const n = 1 + Math.floor(rng() * 6)
      for (let i = 0; i < n; i++) {
        const c = put(root, new THREE.Mesh(coin.geometry, brass), x + (rng() - 0.5) * 0.004, T / 2 + i * T, z + (rng() - 0.5) * 0.004)
        c.rotation.y = rng() * Math.PI
      }
    }
    // Soltas, deitadas e um pouco inclinadas
    for (let i = 0; i < 3; i++) {
      const a = rng() * Math.PI * 2
      const d = 0.05 + rng() * 0.03
      const c = put(root, new THREE.Mesh(coin.geometry, brass), Math.cos(a) * d, T / 2, Math.sin(a) * d)
      c.rotation.set((rng() - 0.5) * 0.2, rng() * Math.PI, 0)
    }
    return { root }
  },
}
