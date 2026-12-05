import * as THREE from 'three'
import type { MaterialSource } from '../assets/furniture/types'
import { buildTree, treeSpec, type TreeSpec, type TrunkShape } from '../assets/trees'
import { octagonBoxes, type ShadowBox } from '../engine/shadowBoxes'
import { wind } from '../engine/Wind'
import { shapeHeight, type BlockWorld, type Cell } from './BlockWorld'

/** [x, y, z, seed] — célula do chão onde a árvore nasce + seed (0..1) que sorteia a árvore inteira. */
export type SerializedTree = [number, number, number, number]

/** Cilindro vertical que bloqueia o jogador (um pedaço de tronco). */
export interface Collider {
  x: number
  z: number
  r: number
  y0: number
  y1: number
}

interface Tree {
  key: string
  cell: Cell
  spec: TreeSpec
  root: THREE.Group
  /** Altura (mundo) do chão no centro da célula: onde o tronco sai da terra. */
  baseY: number
  trunk: TrunkShape
  trunkMesh: THREE.Mesh
  leaves: THREE.Mesh
  phase: number
  boxes: ShadowBox[]
  colliders: Collider[]
}

const cellKey = (x: number, y: number, z: number) => `${x},${y},${z}`

/**
 * Árvores plantadas no mundo. Não mexem nos blocos: o tronco sai do chão no
 * centro da célula (na altura do terreno, inclinado ou não), continua para
 * dentro da terra e as raízes mergulham nela. As células por onde o tronco
 * passa ficam reservadas (não dá para construir ali); a colisão é por cilindros.
 */
export class TreeLayer {
  readonly group = new THREE.Group()
  onChange?: () => void
  private trees = new Map<string, Tree>()
  /** célula do chão/tronco → chave da árvore */
  private cells = new Map<string, string>()
  private world: BlockWorld
  private material: MaterialSource
  private leafMaterial: MaterialSource
  private allColliders: Collider[] = []

  /** `leafMaterial`: material das folhas (de preferência sem sombras de voxel: são muitas camadas). */
  constructor(world: BlockWorld, material: MaterialSource, leafMaterial: MaterialSource = material) {
    this.world = world
    this.material = material
    this.leafMaterial = leafMaterial
  }

  get count() {
    return this.trees.size
  }

  get colliders(): readonly Collider[] {
    return this.allColliders
  }

  private trunkCells(cell: Cell, spec: TreeSpec): Cell[] {
    return Array.from({ length: spec.height }, (_, i) => [cell[0], cell[1] + 1 + i, cell[2]] as Cell)
  }

  /** Altura do chão no centro da célula (topo inclinado ou cheio). */
  private groundY(cell: Cell) {
    const shape = this.world.shapeOf(...cell)
    return cell[1] + (shape ? shapeHeight(shape, 0.5, 0.5) : 1)
  }

  /** Cabe uma árvore com essa seed, nascendo do bloco de chão `cell`? */
  canPlant(cell: Cell, seed: number, blocked?: (c: Cell) => boolean) {
    if (!this.world.isSolid(...cell) || this.cells.has(cellKey(...cell))) return false
    return this.trunkCells(cell, treeSpec(seed)).every((c) => !this.world.isSolid(...c) && !this.cells.has(cellKey(...c)) && !blocked?.(c))
  }

  plant(cell: Cell, seed: number, silent = false): string {
    const key = cellKey(...cell)
    if (this.trees.has(key)) this.remove(key, true)
    const spec = treeSpec(seed)
    // Saves antigos tinham raiz/tronco como blocos próprios: viram chão / ar
    let touched = false
    if (this.world.get(...cell)?.startsWith('tree-')) {
      this.world.set(...cell, this.groundNear(cell), true)
      touched = true
    }
    const trunkCells = this.trunkCells(cell, spec)
    for (const c of trunkCells)
      if (this.world.get(...c)?.startsWith('tree-')) {
        this.world.set(...c, null, true)
        touched = true
      }
    if (touched) this.world.onChange?.()

    const model = buildTree(this.material, spec, this.leafMaterial)
    const baseY = this.groundY(cell)
    const base = new THREE.Vector3(cell[0] + 0.5, baseY, cell[2] + 0.5)
    model.root.position.copy(base)
    model.root.traverse((o) => (o.userData.tree = key))
    this.group.add(model.root)
    model.root.updateMatrixWorld(true)

    // Colisão: um cilindro por metro de tronco, seguindo a curva
    const colliders: Collider[] = []
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity
    for (let y = 0; y < spec.height; y++) {
      const c = model.trunk.at(y + 0.5)
      const r = model.trunk.at(y).r
      colliders.push({ x: base.x + c.x, z: base.z + c.z, r, y0: baseY + y - 0.3, y1: baseY + y + 1 })
      x0 = Math.min(x0, base.x + c.x)
      x1 = Math.max(x1, base.x + c.x)
      z0 = Math.min(z0, base.z + c.z)
      z1 = Math.max(z1, base.z + c.z)
    }
    // Sombra: só 2 caixas por árvore (tronco e copa). Caixa de sombra custa em
    // TODO pixel iluminado, então pouco e grosso vale mais que muito e justo.
    const tr = model.trunk.at(0).r * 0.6
    const boxes: ShadowBox[] = [
      { min: new THREE.Vector3(x0 - tr, baseY, z0 - tr), max: new THREE.Vector3(x1 + tr, baseY + spec.height, z1 + tr), yaw: 0 },
    ]
    const crown = new THREE.Box3()
    for (const t of model.tufts) crown.expandByPoint(t.p.clone().add(base))
    if (!crown.isEmpty()) {
      // Copa em faixas de altura, cada uma um octógono em degraus com o raio
      // dos tufos daquela faixa: a sombra acompanha o volume da copa (mais
      // larga embaixo, afunilando em cima) em vez de uma caixa quadrada.
      const c = crown.getCenter(new THREE.Vector3())
      const y0 = crown.min.y
      const y1 = crown.max.y
      const cuts = y1 - y0 > 1.2 ? [0.5, 1] : [1]
      let prev = y0
      for (const cut of cuts) {
        const top = y0 + (y1 - y0) * cut
        let r = 0
        for (const t of model.tufts) {
          const ty = t.p.y + base.y
          if (ty < prev || ty > top) continue
          r = Math.max(r, Math.hypot(t.p.x + base.x - c.x, t.p.z + base.z - c.z) + t.size * 0.5)
        }
        if (r > 0.15) boxes.push(...octagonBoxes(c.x, c.z, r, prev, top))
        prev = top
      }
    }

    this.trees.set(key, {
      key, cell, spec, root: model.root, baseY, trunk: model.trunk, trunkMesh: model.trunkMesh,
      leaves: model.leaves, phase: Math.random() * Math.PI * 2, boxes, colliders,
    })
    for (const c of [cell, ...trunkCells]) this.cells.set(cellKey(...c), key)
    this.refreshColliders()
    if (!silent) this.onChange?.()
    return key
  }

  treeAt(x: number, y: number, z: number): string | null {
    return this.cells.get(cellKey(x, y, z)) ?? null
  }

  remove(key: string, silent = false): { cell: Cell; seed: number } | null {
    const t = this.trees.get(key)
    if (!t) return null
    for (const c of [t.cell, ...this.trunkCells(t.cell, t.spec)]) this.cells.delete(cellKey(...c))
    this.drop(t)
    this.refreshColliders()
    if (!silent) this.onChange?.()
    return { cell: t.cell, seed: t.spec.seed }
  }

  trunkOf(key: string): Cell[] {
    const t = this.trees.get(key)
    return t ? this.trunkCells(t.cell, t.spec) : []
  }

  /** Ponto na casca para uma tocha presa em (célula de tronco, normal lateral). */
  trunkFace(cell: Cell, normal: Cell): THREE.Vector3 | null {
    if (normal[1] !== 0) return null
    const key = this.cells.get(cellKey(...cell))
    const t = key ? this.trees.get(key) : undefined
    if (!t || cellKey(...cell) === t.key) return null
    const y = Math.min(t.spec.height - 0.2, Math.max(0.4, cell[1] + 0.5 - t.baseY))
    const c = t.trunk.at(y)
    return new THREE.Vector3(t.cell[0] + 0.5 + c.x + normal[0] * c.r, t.baseY + y, t.cell[2] + 0.5 + c.z + normal[2] * c.r)
  }

  /** Tronco atingido pelo raio: célula de tronco e o lado mais perto, como numa face de bloco. */
  raycastTrunk(raycaster: THREE.Raycaster): { cell: Cell; normal: Cell; distance: number } | null {
    const hit = raycaster.intersectObjects([...this.trees.values()].map((t) => t.trunkMesh), false)[0]
    const t = hit && this.trees.get(hit.object.userData.tree as string)
    if (!hit || !t) return null
    const y = Math.min(t.cell[1] + t.spec.height, Math.max(t.cell[1] + 1, Math.floor(hit.point.y)))
    const c = t.trunk.at(hit.point.y - t.baseY)
    const dx = hit.point.x - (t.cell[0] + 0.5 + c.x)
    const dz = hit.point.z - (t.cell[2] + 0.5 + c.z)
    const normal: Cell = Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0, 0] : [0, 0, Math.sign(dz) || 1]
    return { cell: [t.cell[0], y, t.cell[2]], normal, distance: hit.distance }
  }

  /** Qualquer parte da árvore atingida pelo raio. */
  raycast(raycaster: THREE.Raycaster): { key: string; distance: number } | null {
    const hit = raycaster.intersectObjects(this.group.children, true)[0]
    const key = hit?.object.userData.tree as string | undefined
    return key ? { key, distance: hit.distance } : null
  }

  /**
   * Vento (global, ver Wind): a copa inteira se inclina a favor do vento e
   * balança em volta disso; rajadas passam de árvore em árvore.
   */
  update(time: number) {
    for (const t of this.trees.values()) {
      const p = t.phase
      const ws = wind.at(t.cell[0] + 0.5, t.cell[2] + 0.5, time)
      const s = Math.min(3, ws.strength)
      // Inclinação média + balanço (mais rápido e amplo com vento forte)
      const lean = 0.022 * s
      const quick = 1 + s * 0.25
      const sway = (Math.sin(time * 1.1 * quick + p) * 0.03 + Math.sin(time * 2.3 * quick + p * 1.7) * 0.012) * (0.5 + 0.5 * s)
      // Balanço quase todo na direção do vento, um pouco de lado
      const side = Math.sin(time * 0.9 + p * 2.1) * 0.008 * s
      t.leaves.position.set(ws.dx * (lean + sway) - ws.dz * side, 0, ws.dz * (lean + sway) + ws.dx * side)
    }
  }

  shadowBoxes(): ShadowBox[] {
    const out: ShadowBox[] = []
    for (const t of this.trees.values()) out.push(...t.boxes)
    return out
  }

  clear() {
    for (const t of [...this.trees.values()]) this.drop(t)
    this.cells.clear()
    this.refreshColliders()
  }

  serialize(): SerializedTree[] {
    return [...this.trees.values()].map((t) => [...t.cell, t.spec.seed] as SerializedTree)
  }

  load(data: SerializedTree[]) {
    this.clear()
    for (const [x, y, z, seed] of data) this.plant([x, y, z], seed, true)
    this.onChange?.()
  }

  private refreshColliders() {
    this.allColliders = [...this.trees.values()].flatMap((t) => t.colliders)
  }

  private groundNear([x, y, z]: Cell): string {
    const votes = new Map<string, number>()
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const tex = this.world.get(x + dx, y, z + dz)
      if (tex && !tex.startsWith('tree-')) votes.set(tex, (votes.get(tex) ?? 0) + 1)
    }
    let best = 'meadow'
    let n = 0
    for (const [tex, c] of votes) if (c > n) [best, n] = [tex, c]
    return best
  }

  private drop(t: Tree) {
    this.group.remove(t.root)
    t.root.traverse((o) => {
      if (o instanceof THREE.Mesh) o.geometry.dispose()
    })
    this.trees.delete(t.key)
  }
}
