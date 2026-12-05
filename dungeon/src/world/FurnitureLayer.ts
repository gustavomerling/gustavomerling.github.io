import * as THREE from 'three'
import { findFurniture, type FurnitureDef, type FurnitureModel, type MaterialSource } from '../assets/furniture'
import { Billboard } from '../engine/Billboard'
import type { LightSource } from '../engine/LightPool'
import { DistanceLod } from '../engine/lod'
import { mergeStaticMeshes } from '../engine/mergeMeshes'
import { meshShadowBoxes, type ShadowBox } from '../engine/shadowBoxes'
import type { Cell, OccupancyListener } from './BlockWorld'

/** [x, y, z, rotação 0..3, id, aberto 0/1] — célula de origem (canto mínimo). */
export type SerializedFurniture = [number, number, number, number, string, number]

interface Instance {
  key: string
  def: FurnitureDef
  origin: Cell
  rot: number
  cells: Cell[]
  model: FurnitureModel
  flames: Billboard[]
  sources: LightSource[]
  /** Caixas de sombra (recalculadas só durante animação) */
  boxes: ShadowBox[]
  open: boolean
  /** lado para onde abre (±1) */
  dir: number
  /** animação atual 0 (fechado) .. 1 (aberto) */
  t: number
}

export interface FurnitureHit {
  key: string
  def: FurnitureDef
  origin: Cell
  rot: number
  open: boolean
  distance: number
  object: THREE.Object3D
  /** Ponto atingido e normal da face (mundo) — para empilhar em cima. */
  point: THREE.Vector3
  normal: THREE.Vector3
}

const cellKey = (x: number, y: number, z: number) => `${x},${y},${z}`

/** Células ocupadas por um móvel com rotação `rot` (passos de 90° em Y). */
export function footprint(def: FurnitureDef, origin: Cell, rot: number): Cell[] {
  const [w, h, d] = def.size
  const [W, D] = rot % 2 ? [d, w] : [w, d]
  const out: Cell[] = []
  for (let x = 0; x < W; x++)
    for (let y = 0; y < h; y++)
      for (let z = 0; z < D; z++) out.push([origin[0] + x, origin[1] + y, origin[2] + z])
  return out
}

/** Centro da base do móvel no mundo (para o modelo e para o contorno). */
export function furnitureCenter(def: FurnitureDef, origin: Cell, rot: number) {
  const [w, , d] = def.size
  const [W, D] = rot % 2 ? [d, w] : [w, d]
  return new THREE.Vector3(origin[0] + W / 2, origin[1], origin[2] + D / 2)
}

/** Rotação (0..3) para o móvel ficar de frente para quem olha com esse yaw. */
export function rotationFacing(yaw: number) {
  return ((Math.round(yaw / (Math.PI / 2)) % 4) + 4) % 4
}

/**
 * Móveis 3D apoiados na grade: portas, mesas, baús... Cada um ocupa células
 * inteiras (para colisão) mas o modelo pode ter qualquer forma; a sombra usa
 * a caixa de cada peça.
 */
export class FurnitureLayer {
  readonly group = new THREE.Group()
  /** Avisado quando a solidez de uma célula muda (sombras de voxel). */
  occupancy?: OccupancyListener
  onChange?: () => void

  private items = new Map<string, Instance>()
  private lod = new DistanceLod()
  /** célula → chave do móvel que a ocupa */
  private cells = new Map<string, string>()
  private material: MaterialSource
  private sources: LightSource[] = []

  constructor(material: MaterialSource) {
    this.material = material
  }

  get count() {
    return this.items.size
  }

  /** Fontes de luz dos móveis (lareira, velas...), para o LightPool. */
  get lightSources(): LightSource[] {
    return this.sources
  }

  /** Alguma peça ocupa a célula? (impede construir blocos ali) */
  occupies(x: number, y: number, z: number) {
    return this.cells.has(cellKey(x, y, z))
  }

  /** A célula bloqueia passagem agora? */
  isSolid = (x: number, y: number, z: number) => {
    const k = this.cells.get(cellKey(x, y, z))
    return k ? this.blocking(this.items.get(k)!) : false
  }

  canPlace(def: FurnitureDef, origin: Cell, rot: number, blockSolid: (x: number, y: number, z: number) => boolean) {
    return footprint(def, origin, rot).every(([x, y, z]) => !blockSolid(x, y, z) && (def.floorCover || !this.occupies(x, y, z)))
  }

  /** Coloca (id) ou remove (null) o móvel com origem em `origin`. Retorna o que havia. */
  set(origin: Cell, rot: number, id: string | null, silent = false, openArg?: boolean): { id: string; rot: number } | null {
    const def = id ? findFurniture(id) : undefined
    // Sem estado explícito: fogueira nasce acesa (startsOpen), o resto fechado
    const open = openArg ?? !!def?.startsOpen
    // Tapetes usam outra "camada" de chave, para dividir a célula com um móvel
    const key = (def?.floorCover ? 'f:' : '') + cellKey(...origin)
    const prev = this.items.get(key) ?? (id === null ? this.items.get('f:' + cellKey(...origin)) : undefined)
    const prevInfo = prev ? { id: prev.def.id, rot: prev.rot } : null
    if (prev) this.remove(prev)

    if (def) {
      // Variação estável por célula (qual tapete, quais livros...)
      const s = Math.sin(origin[0] * 12.9898 + origin[1] * 37.719 + origin[2] * 78.233 + rot * 3.1) * 43758.5453
      const model = def.build(this.material, s - Math.floor(s))
      model.root.position.copy(furnitureCenter(def, origin, rot))
      model.root.rotation.y = rot * (Math.PI / 2)
      model.root.traverse((o) => (o.userData.furniture = key))
      this.group.add(model.root)
      model.root.updateMatrixWorld(true)
      // Móvel que não abre nunca se mexe: as caixas de sombra podem ser
      // calculadas das peças originais (formato exato) e o modelo fundido por
      // material (menos draw calls). Portas/gavetas ficam peça por peça.
      const staticBoxes = def.openable ? null : this.boxesOf(model.root)
      if (!def.openable) {
        mergeStaticMeshes(model.root)
        // As malhas fundidas são novas: marca de novo de quem são (mira, quebrar)
        model.root.traverse((o) => (o.userData.furniture = key))
      }
      // LOD: alças, aros, pregos e afins somem de longe
      this.lod.addDetails(model.root)

      const flames = (model.flames ?? []).map((f) => {
        const b = new Billboard(f.sprite, f.size[0], f.size[1])
        b.mesh.position.copy(model.root.localToWorld(new THREE.Vector3(...f.position)))
        b.mesh.userData.furniture = key
        b.mesh.userData.noShadow = true
        b.mesh.userData.flame = true
        // Fogueira apagada: chama escondida
        b.mesh.visible = !def.litWhenOpen || open
        this.group.add(b.mesh)
        return b
      })
      const sources = (model.lights ?? []).map((l, i) => ({
        position: model.root.localToWorld(new THREE.Vector3(...l.position)),
        light: l.light,
        phase: flames[i]?.phase ?? Math.random(),
      }))

      const inst: Instance = {
        key, def, origin, rot, model, flames, sources,
        cells: footprint(def, origin, rot),
        boxes: staticBoxes ?? [],
        open, dir: 1, t: open ? 1 : 0,
      }
      model.setOpen?.(inst.t, inst.dir)
      if (def.openable) inst.boxes = this.computeBoxes(inst)
      this.items.set(key, inst)
      if (!def.floorCover) for (const c of inst.cells) this.cells.set(cellKey(...c), key)
      this.applyOccupancy(inst)
    }
    this.refreshSources()
    if (!silent) this.onChange?.()
    return prevInfo
  }

  /** Fontes de luz acesas (fogueira apagada não conta). */
  private refreshSources() {
    this.sources = [...this.items.values()].filter((i) => !i.def.litWhenOpen || i.open).flatMap((i) => i.sources)
  }

  /** Avisado ao abrir/fechar (rangido de porta, fogueira acendendo). */
  onToggle?: (def: FurnitureDef, position: THREE.Vector3, open: boolean) => void

  /** Def, centro da base (mundo) e estado de um móvel. */
  info(key: string): { def: FurnitureDef; center: THREE.Vector3; open: boolean; origin: Cell; rot: number } | null {
    const inst = this.items.get(key)
    return inst ? { def: inst.def, center: inst.model.root.position, open: inst.open, origin: inst.origin, rot: inst.rot } : null
  }

  /** Chave do móvel dono de um objeto da cena (sobe pelos pais), ou null. */
  static keyOf(o: THREE.Object3D | null | undefined): string | null {
    for (let p = o; p; p = p.parent) if (typeof p.userData.furniture === 'string') return p.userData.furniture
    return null
  }

  /** Chaves dos móveis com centro a menos de `r` de `p` (explosão). Preenche `out`. */
  keysNear(p: THREE.Vector3, r: number, out: string[]) {
    out.length = 0
    for (const inst of this.items.values()) if (inst.model.root.position.distanceToSquared(p) < r * r) out.push(inst.key)
    return out
  }

  /** A célula tem algo de subir (escada de mão)? */
  climbableAt = (x: number, y: number, z: number) => {
    const k = this.cells.get(cellKey(x, y, z))
    return k ? !!this.items.get(k)?.def.climbable : false
  }

  /** Algum móvel aceso que aquece (fogueira, lareira) a menos do seu raio de `p`? */
  warmthNear(p: THREE.Vector3): boolean {
    for (const inst of this.items.values()) {
      const r = inst.def.warmth
      if (!r || (inst.def.litWhenOpen && !inst.open)) continue
      if (inst.model.root.position.distanceToSquared(p) < r * r) return true
    }
    return false
  }

  /** Chave que um móvel teria nesta origem (tapetes usam outra camada). */
  static keyFor(def: FurnitureDef, origin: Cell) {
    return (def.floorCover ? 'f:' : '') + cellKey(...origin)
  }

  /** Remove pelo identificador; retorna o necessário para recolocar (desfazer). */
  removeKey(key: string): { origin: Cell; rot: number; id: string; open: boolean } | null {
    const inst = this.items.get(key)
    if (!inst) return null
    this.remove(inst)
    this.onChange?.()
    return { origin: inst.origin, rot: inst.rot, id: inst.def.id, open: inst.open }
  }

  /** Móvel mais próximo atingido pelo raio (ou null). */
  raycast(raycaster: THREE.Raycaster): FurnitureHit | null {
    const hits = raycaster.intersectObjects(this.group.children, true)
    for (const hit of hits) {
      const key = hit.object.userData.furniture as string | undefined
      const inst = key ? this.items.get(key) : undefined
      if (!inst) continue
      const normal = hit.face
        ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
        : new THREE.Vector3(0, 1, 0)
      return {
        key: inst.key, def: inst.def, origin: inst.origin, rot: inst.rot, open: inst.open,
        distance: hit.distance, object: inst.model.root, point: hit.point, normal,
      }
    }
    return null
  }

  /**
   * Assento de um móvel no mundo: posição do olho e o yaw de quem senta
   * (olhando para a frente do móvel, +Z local). null se não for assento.
   */
  seatOf(key: string): { eye: THREE.Vector3; yaw: number; pitch: number } | null {
    const inst = this.items.get(key)
    const seat = inst?.def.seat
    if (!inst || !seat) return null
    inst.model.root.updateMatrixWorld()
    const eye = inst.model.root.localToWorld(new THREE.Vector3(...seat.eye))
    // A câmera olha para -Z; para olhar para +Z local, soma meia volta
    return { eye, yaw: inst.rot * (Math.PI / 2) + Math.PI, pitch: seat.pitch ?? 0 }
  }

  /**
   * Abre/fecha. `viewer` define o lado: a porta abre para longe de quem a empurra.
   * `blocked(cell)` impede fechar em cima de alguém. Retorna false se não deu.
   */
  toggle(key: string, viewer: THREE.Vector3, blocked?: (c: Cell) => boolean): boolean {
    const inst = this.items.get(key)
    if (!inst?.def.openable) return false
    if (inst.open && inst.def.blocks === 'when-closed' && blocked && inst.cells.some(blocked)) return false
    if (!inst.open) {
      // Em que lado do móvel (Z local) está quem abre?
      const local = inst.model.root.worldToLocal(viewer.clone())
      inst.dir = local.z >= 0 ? 1 : -1
    }
    inst.open = !inst.open
    // Bloqueio muda já ao começar a abrir, e só no fim ao fechar (ver update)
    if (inst.open) this.applyOccupancy(inst)
    if (inst.def.litWhenOpen) {
      for (const f of inst.flames) f.mesh.visible = inst.open
      this.refreshSources()
    }
    this.onToggle?.(inst.def, inst.model.root.position, inst.open)
    this.onChange?.()
    return true
  }

  update(dt: number, time: number, camera: THREE.Camera) {
    this.lod.update(camera.position)
    for (const inst of this.items.values()) {
      for (const f of inst.flames) f.update(time, camera)
      const target = inst.open ? 1 : 0
      if (inst.t === target) continue
      const step = dt / (inst.def.openTime ?? 0.4)
      inst.t = inst.open ? Math.min(1, inst.t + step) : Math.max(0, inst.t - step)
      inst.model.setOpen?.(inst.t, inst.dir)
      inst.boxes = this.computeBoxes(inst)
      if (inst.t === 0) this.applyOccupancy(inst)
    }
  }

  /**
   * Uma caixa de mundo por peça (mesh), para a sombra com o formato exato.
   * Rotações de 90° mantêm as caixas justas; durante a animação de abrir a
   * caixa fica um pouco maior que a peça (imperceptível).
   */
  shadowBoxes(): ShadowBox[] {
    const out: ShadowBox[] = []
    for (const inst of this.items.values()) out.push(...inst.boxes)
    return out
  }

  /** Reaplica a solidez de todos os móveis (ex.: depois que o mundo limpou o campo de sombras). */
  reapplyOccupancy() {
    for (const inst of this.items.values()) this.applyOccupancy(inst)
  }

  clear() {
    for (const inst of [...this.items.values()]) this.remove(inst)
    this.sources = []
  }

  serialize(): SerializedFurniture[] {
    return [...this.items.values()].map((i) => [...i.origin, i.rot, i.def.id, i.open ? 1 : 0] as SerializedFurniture)
  }

  load(data: SerializedFurniture[]) {
    this.clear()
    for (const [x, y, z, rot, id, open] of data) this.set([x, y, z], rot, id, true, open === 1)
    this.onChange?.()
  }

  dispose() {
    this.clear()
  }

  // --- interno ---

  private computeBoxes(inst: Instance): ShadowBox[] {
    inst.model.root.updateMatrixWorld(true)
    return this.boxesOf(inst.model.root)
  }

  /** Uma caixa de sombra por peça visível (antes de qualquer fusão). */
  private boxesOf(root: THREE.Object3D): ShadowBox[] {
    const out: ShadowBox[] = []
    root.traverse((o) => {
      if (o instanceof THREE.Mesh && !o.userData.noShadow) out.push(...meshShadowBoxes(o))
    })
    return out
  }

  /** Bloqueia agora? Porta conta como aberta assim que começa a abrir, e fechada só quando termina de fechar. */
  private blocking(inst: Instance) {
    if (inst.def.blocks === 'always') return true
    if (inst.def.blocks === 'never') return false
    return !inst.open && inst.t === 0
  }

  private applyOccupancy(inst: Instance) {
    if (!inst.def.voxelShadow) return
    const solid = this.blocking(inst)
    for (const c of inst.cells) this.occupancy?.setSolid(...c, solid)
  }

  private remove(inst: Instance) {
    this.lod.removeWithin(inst.model.root)
    if (!inst.def.floorCover)
      for (const c of inst.cells) {
        this.cells.delete(cellKey(...c))
        if (inst.def.voxelShadow) this.occupancy?.setSolid(...c, false)
      }
    this.group.remove(inst.model.root)
    for (const f of inst.flames) {
      this.group.remove(f.mesh)
      f.dispose()
    }
    // Geometrias são do modelo; materiais são compartilhados (não descartar)
    inst.model.root.traverse((o) => {
      if (o instanceof THREE.Mesh) o.geometry.dispose()
    })
    this.items.delete(inst.key)
    this.refreshSources()
  }
}
