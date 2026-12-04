import * as THREE from 'three'
import type { MaterialSource } from '../furniture/types'
import type { PropModel } from './index'

const UP = new THREE.Vector3(0, 1, 0)

/**
 * Tocha de parede: suporte de ferro na parede e o cabo saindo INCLINADO a 45°
 * para fora, com a chama (sprite) em pé na ponta. Origem na face da parede, +Z para fora.
 * Vale para paredes e troncos (no tronco a "face" é a casca).
 */
export function buildWallTorch(material: MaterialSource): PropModel {
  const iron = material('iron-plate')
  const wood = material('oak-wood')
  const rag = material('leather')

  // Caixa invisível que cobre a tocha: é o que a mira acerta para remover
  const root = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.6, 0.42), new THREE.MeshBasicMaterial({ visible: false }))
  root.geometry.translate(0, 0.08, 0.21)

  const box = (mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
    m.position.set(x, y, z)
    root.add(m)
    return m
  }
  // Chapa na parede e braço até o aro
  box(iron, 0.08, 0.16, 0.025, 0, -0.08, 0.0125)
  box(iron, 0.025, 0.025, 0.11, 0, -0.12, 0.07)
  const ring = new THREE.Vector3(0, -0.1, 0.13)
  box(iron, 0.075, 0.02, 0.075, ring.x, ring.y, ring.z).userData.noShadow = true

  // Cabo a 45°: passa pelo aro
  const dir = new THREE.Vector3(0, Math.SQRT1_2, Math.SQRT1_2)
  const len = 0.46
  const base = ring.clone().addScaledVector(dir, -0.16)
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.016, len, 6), wood)
  stick.position.copy(base).addScaledVector(dir, len / 2)
  stick.quaternion.setFromUnitVectors(UP, dir)
  root.add(stick)
  // Pano enrolado na ponta
  const tip = base.clone().addScaledVector(dir, len)
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 6), rag)
  head.position.copy(tip).addScaledVector(dir, -0.05)
  head.quaternion.copy(stick.quaternion)
  root.add(head)

  return {
    root,
    flame: { sprite: 'candle-flame', size: [0.16, 0.27], position: tip.clone().add(new THREE.Vector3(0, 0.11, 0)) },
  }
}
