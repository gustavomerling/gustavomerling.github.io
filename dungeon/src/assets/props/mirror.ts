import * as THREE from 'three'
import { box, put } from '../furniture/geometry'
import type { MaterialSource } from '../furniture/types'
import type { PropModel } from './index'

/** Tamanho total do espelho (moldura inclusa), em metros. */
export const MIRROR_SIZE: [number, number] = [0.6, 0.9]

/**
 * Espelho de parede: tábua de fundo, moldura de carvalho, cantos e plaquinha de
 * latão, e o vidro (plano) que recebe o reflexo. Coordenadas locais: costas na
 * parede em z = 0, frente para +Z, centro do espelho na origem.
 */
export function buildMirror(material: MaterialSource): PropModel {
  const [W, H] = MIRROR_SIZE
  const oak = material('oak-wood')
  const brass = material('brass')
  const bar = 0.06 // largura da moldura
  const back = 0.02 // espessura da tábua de fundo
  const depth = 0.05 // profundidade da moldura (à frente da tábua)

  // Raiz = tábua de fundo cobrindo o espelho inteiro: o raycast do sandbox não é
  // recursivo, então a raiz precisa ser um Mesh do tamanho do prop
  const root = box(W, H, back, oak)
  root.geometry.translate(0, 0, 0.002 + back / 2)

  const zf = back + depth / 2
  put(root, box(W, bar, depth, oak), 0, H / 2 - bar / 2, zf)
  put(root, box(W, bar, depth, oak), 0, -H / 2 + bar / 2, zf)
  put(root, box(bar, H - bar * 2, depth, oak), -W / 2 + bar / 2, 0, zf)
  put(root, box(bar, H - bar * 2, depth, oak), W / 2 - bar / 2, 0, zf)

  // Cantos de latão sobre a moldura
  const cap = 0.085
  const zc = back + depth + 0.006
  for (const sx of [-1, 1])
    for (const sy of [-1, 1]) put(root, box(cap, cap, 0.012, brass), sx * (W / 2 - cap / 2 + 0.005), sy * (H / 2 - cap / 2 + 0.005), zc)
  // Plaquinha no topo
  put(root, box(0.14, 0.035, 0.012, brass), 0, H / 2 - bar / 2, zc)

  // Vidro: recuado dentro da moldura (a moldura fica à frente, e aparece no próprio reflexo)
  const gw = W - bar * 2
  const gh = H - bar * 2
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh))
  put(root, surface, 0, 0, back + 0.012)

  return { root, mirror: { surface, width: gw, height: gh } }
}
