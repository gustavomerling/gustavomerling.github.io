import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/**
 * Funde meshes que compartilham material em UMA malha por material, assando a
 * transformação de cada peça na geometria (relativa a `root`). Menos draw
 * calls, mesmo visual. Usado nos modelos de objetos e móveis.
 *
 * Peças com material em array (multi-material) ficam de fora: fundir faces de
 * materiais diferentes é outro problema.
 */
export function mergeMeshes(root: THREE.Object3D, meshes: readonly THREE.Mesh[]): Map<THREE.Material, THREE.Mesh> {
  root.updateMatrixWorld(true)
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert()
  const groups = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; noShadow: boolean; meshes: THREE.Mesh[] }>()
  for (const o of meshes) {
    if (Array.isArray(o.material)) continue
    const geo = o.geometry.clone()
    geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld))
    const g = groups.get(o.material) ?? { geos: [], noShadow: true, meshes: [] }
    g.geos.push(geo)
    g.noShadow &&= !!o.userData.noShadow
    g.meshes.push(o)
    groups.set(o.material, g)
  }

  const out = new Map<THREE.Material, THREE.Mesh>()
  for (const [material, g] of groups) {
    // Um só já é uma malha: não há o que juntar
    if (g.meshes.length < 2) {
      for (const geo of g.geos) geo.dispose()
      continue
    }
    const geo = mergeGeometries(g.geos)
    for (const x of g.geos) x.dispose()
    // Atributos incompatíveis: deixa as peças originais como estão
    if (!geo) continue
    const mesh = new THREE.Mesh(geo, material)
    if (g.noShadow) mesh.userData.noShadow = true
    for (const m of g.meshes) {
      m.removeFromParent()
      m.geometry.dispose()
    }
    root.add(mesh)
    out.set(material, mesh)
  }
  return out
}

/** Funde todos os meshes de `root` por material, exceto os de `keep`. */
export function mergeStaticMeshes(root: THREE.Object3D, keep: ReadonlySet<THREE.Object3D> = new Set()) {
  const meshes: THREE.Mesh[] = []
  root.traverse((o) => {
    if (o instanceof THREE.Mesh && !keep.has(o)) meshes.push(o)
  })
  return mergeMeshes(root, meshes)
}
