import * as THREE from 'three'
import { box } from './geometry'
import type { FurnitureDef } from './types'

const W = 1 // vão (uma célula)
const H = 2 // altura (duas células)
const POST = 0.08 // espessura do batente
const FRAME_DEPTH = 0.26
const LINTEL = 0.1
const PANEL_W = W - POST * 2
const PANEL_H = H - LINTEL - 0.02
const PANEL_T = 0.08

/**
 * Porta de madeira num batente, ocupando 1×2 células.
 * Fechada, bloqueia passagem e luz; aberta (E), gira 90° na dobradiça
 * para longe de quem abriu.
 */
export const woodenDoorFixture: FurnitureDef = {
  id: 'wooden-door',
  name: 'Porta de Madeira',
  category: 'structure',
  size: [1, 2, 1],
  blocks: 'when-closed',
  // Fechada, a porta veda o vão inteiro: marca as células no campo de voxels
  voxelShadow: true,
  openable: true,
  openTime: 0.45,
  textures: ['wooden-door', 'oak-wood', 'iron-plate'],
  build(material) {
    const root = new THREE.Group()
    const frameMat = material('oak-wood')
    const doorMat = material('wooden-door')
    const ironMat = material('iron-plate')

    // Batente: dois montantes + verga
    for (const side of [-1, 1]) {
      const post = box(POST, H, FRAME_DEPTH, frameMat)
      post.position.set(side * (W / 2 - POST / 2), H / 2, 0)
      root.add(post)
    }
    const lintel = box(W, LINTEL, FRAME_DEPTH, frameMat)
    lintel.position.set(0, H - LINTEL / 2, 0)
    root.add(lintel)

    // Folha: gira em torno da dobradiça (lado -X)
    const hinge = new THREE.Group()
    hinge.position.set(-PANEL_W / 2, 0, 0)
    root.add(hinge)

    // Frente e verso com a textura da porta inteira; bordas em madeira
    const panel = box(PANEL_W, PANEL_H, PANEL_T, [frameMat, frameMat, frameMat, frameMat, doorMat, doorMat], 'stretch')
    // No verso (-Z), espelha o U para a argola ficar do lado oposto à dobradiça também por trás
    const uv = panel.geometry.getAttribute('uv') as THREE.BufferAttribute
    for (let k = 20; k < 24; k++) uv.setX(k, 1 - uv.getX(k))
    panel.position.set(PANEL_W / 2, 0.01 + PANEL_H / 2, 0)
    hinge.add(panel)

    // Dobradiças de ferro (saem um pouco da folha)
    for (const y of [0.35, PANEL_H - 0.35]) {
      const knuckle = box(0.05, 0.16, PANEL_T + 0.04, ironMat)
      knuckle.position.set(0.02, y, 0)
      hinge.add(knuckle)
    }

    return {
      root,
      setOpen(amount, dir) {
        // Suaviza início e fim do movimento
        const e = amount * amount * (3 - 2 * amount)
        hinge.rotation.y = dir * e * (Math.PI / 2)
      },
    }
  },
}
