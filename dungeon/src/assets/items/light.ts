import * as THREE from 'three'
import { cylinder, lathe, put } from '../furniture/geometry'
import type { ItemDef } from './types'

/** Castiçal de latão com vela acesa. Luz fraca e próxima (vai para o mesmo pool das tochas). */
export const candle: ItemDef = {
  id: 'candle',
  name: 'Vela',
  category: 'light',
  radius: 0.05,
  height: 0.15,
  textures: ['brass', 'linen'],
  build(material) {
    const root = new THREE.Group()
    put(root, lathe([
      [0, 0], [0.05, 0], [0.05, 0.01], [0.04, 0.014], [0.014, 0.016], [0.014, 0.032], [0, 0.032],
    ], material('brass')), 0, 0, 0)
    const H = 0.11
    put(root, cylinder(0.018, 0.018, H, material('linen'), 6), 0, 0.03 + H / 2, 0)
    const top = 0.03 + H
    return {
      root,
      flames: [{ sprite: 'candle-flame', size: [0.06, 0.1], position: [0, top + 0.04, 0] }],
      // Acima da chama: a vela não pode tapar a própria luz
      lights: [{ position: [0, top + 0.12, 0], light: { color: 0xffb45a, intensity: 2.5, distance: 4, flicker: 0.15, offsetY: 0 } }],
    }
  },
}
