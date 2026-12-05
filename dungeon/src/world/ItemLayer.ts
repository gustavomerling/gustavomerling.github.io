import * as THREE from 'three'
import type { MaterialSource } from '../assets/furniture'
import { findItem, type ItemDef, type ItemModel } from '../assets/items'
import { Billboard } from '../engine/Billboard'
import { FlexPlane, type FlexBody } from '../engine/flex'
import { DistanceLod, hideDistance } from '../engine/lod'
import type { LightSource } from '../engine/LightPool'
import { mergeMeshes, mergeStaticMeshes } from '../engine/mergeMeshes'
import { wind } from '../engine/Wind'
import { frameBox, meshShadowBoxes, type ShadowBox } from '../engine/shadowBoxes'

/** [x, y, z, yaw, id] — centro da base, livre (fora da grade). */
export type SerializedItem = [number, number, number, number, string]

interface Instance {
  key: number
  def: ItemDef
  model: ItemModel
  flames: Billboard[]
  /** Planos que vergam (arbustos). */
  flex: FlexPlane[]
  sources: LightSource[]
  /** Caixas de sombra, recalculadas quando o objeto se move. */
  boxes: ShadowBox[]
  /** Caixas que seguem um plano que verga: posição de repouso + o plano. */
  flexBoxes: { box: ShadowBox; min: THREE.Vector3; max: THREE.Vector3; plane: FlexPlane }[]
  /** Cortado/queimado, esperando rebrotar (ver hide). */
  hidden?: boolean
  /** Exposição ao vento (0 abrigado .. 1 ao ar livre) e quando reavaliar. */
  exposure: number
  exposureAt: number
}

const off = new THREE.Vector3()

/** Acima disso o objeto vira UMA caixa só (moedas): economiza o orçamento de caixas. */
const MAX_PIECES = 6

export interface ItemHit {
  key: number
  def: ItemDef
  distance: number
  /** Ponto atingido e normal da face (mundo): topo de um livro aceita outro objeto. */
  point: THREE.Vector3
  normal: THREE.Vector3
  object: THREE.Object3D
}

/** Variação estável por posição: o mesmo lugar dá sempre a mesma pilha de livros. */
function seedAt(p: THREE.Vector3) {
  const s = Math.sin(p.x * 12.9898 + p.y * 37.719 + p.z * 78.233) * 43758.5453
  return s - Math.floor(s)
}

/**
 * Objetos pequenos sobre superfícies (taças, livros, moedas, vasos).
 * Posição livre em metros; não bloqueiam o jogador. Fazem sombra com
 * caixas (uma por peça, ou uma só se o objeto tiver muitas peças).
 */
export class ItemLayer {
  readonly group = new THREE.Group()
  onChange?: () => void

  private items = new Map<number, Instance>()
  private lod = new DistanceLod()
  private nextKey = 1
  private material: MaterialSource
  private sources: LightSource[] = []

  constructor(material: MaterialSource) {
    this.material = material
  }

  get count() {
    return this.items.size
  }

  /** Luz das velas, para o LightPool. */
  get lightSources(): LightSource[] {
    return this.sources
  }

  /** Coloca um objeto; `key` só para recolocar o mesmo (desfazer). Retorna a chave. */
  add(pos: THREE.Vector3, yaw: number, id: string, silent = false, key?: number): number | null {
    const def = findItem(id)
    if (!def) return null
    const k = key ?? this.nextKey++
    if (key !== undefined) this.nextKey = Math.max(this.nextKey, key + 1)

    const model = def.build(this.material, seedAt(pos))
    // Menos draw calls: a vegetação (dezenas de planos por arbusto) vira um
    // plano por material que verga junto; o resto vira uma malha por material.
    // Modelos animados (esqueleto de personagem) ficam peça por peça.
    let flexParts = model.flex ?? []
    if (!model.animate) {
      if (flexParts.length > 1) {
        const merged = [...mergeMeshes(model.root, flexParts.map((f) => f.mesh)).values()]
        if (merged.length) flexParts = merged.map((mesh) => ({ mesh, stiffness: flexParts[0].stiffness }))
      }
      mergeStaticMeshes(model.root, new Set(flexParts.map((f) => f.mesh)))
    }
    model.root.position.copy(pos)
    model.root.rotation.y = yaw
    model.root.traverse((o) => (o.userData.item = k))
    this.group.add(model.root)
    model.root.updateMatrixWorld(true)

    const flames = (model.flames ?? []).map((f) => {
      const b = new Billboard(f.sprite, f.size[0], f.size[1])
      b.mesh.userData.item = k
      b.mesh.userData.flame = true
      this.group.add(b.mesh)
      return b
    })
    const sources = (model.lights ?? []).map((l, i) => ({
      position: new THREE.Vector3(),
      light: l.light,
      phase: flames[i]?.phase ?? Math.random(),
    }))
    const flex = flexParts.map((f) => new FlexPlane(f.mesh, f.stiffness))
    const inst: Instance = { key: k, def, model, flames, flex, sources, boxes: [], flexBoxes: [], exposure: 1, exposureAt: -Infinity }
    // LOD: objeto pequeno some de longe (a chama da vela continua: brilho de longe é bom)
    this.lod.add(model.root, hideDistance(Math.max(def.height, def.radius * 2)))
    this.place(inst)
    this.items.set(k, inst)
    this.refreshSources()
    if (!silent) this.onChange?.()
    return k
  }

  /** Remove; retorna o necessário para recolocar (desfazer). */
  remove(key: number): { pos: THREE.Vector3; yaw: number; id: string; key: number } | null {
    const inst = this.items.get(key)
    if (!inst) return null
    const info = { pos: inst.model.root.position.clone(), yaw: inst.model.root.rotation.y, id: inst.def.id, key }
    this.dispose1(inst)
    this.refreshSources()
    this.onChange?.()
    return info
  }

  /** Base de cada objeto, de baixo para cima (para assentar os de baixo primeiro). */
  list(): { key: number; pos: THREE.Vector3 }[] {
    return [...this.items.values()]
      .map((i) => ({ key: i.key, pos: i.model.root.position }))
      .sort((a, b) => a.pos.y - b.pos.y)
  }

  /**
   * Esconde/mostra sem remover nem salvar (arbusto cortado ou queimado que
   * vai rebrotar): sai da cena, da mira, da sombra e da luz.
   */
  hide(key: number, hidden: boolean) {
    const inst = this.items.get(key)
    if (!inst || !!inst.hidden === hidden) return
    inst.hidden = hidden
    const parts = [inst.model.root, ...inst.flames.map((f) => f.mesh)]
    if (hidden) parts.forEach((p) => this.group.remove(p))
    else parts.forEach((p) => this.group.add(p))
    this.refreshSources()
  }

  /** Def e posição de um objeto (arbusto atingido). */
  info(key: number): { def: ItemDef; pos: THREE.Vector3 } | null {
    const inst = this.items.get(key)
    return inst ? { def: inst.def, pos: inst.model.root.position } : null
  }

  /** Muda só a altura (objeto caiu porque o móvel de baixo sumiu). */
  setHeight(key: number, y: number) {
    const inst = this.items.get(key)
    if (!inst) return
    inst.model.root.position.y = y
    this.place(inst)
  }

  raycast(raycaster: THREE.Raycaster): ItemHit | null {
    for (const hit of raycaster.intersectObjects(this.group.children, true)) {
      if (hit.object.userData.flame) continue
      const inst = this.items.get(hit.object.userData.item as number)
      if (!inst) continue
      const normal = hit.face
        ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
        : new THREE.Vector3(0, 1, 0)
      return { key: inst.key, def: inst.def, distance: hit.distance, point: hit.point, normal, object: inst.model.root }
    }
    return null
  }

  /** Caixas de sombra de todos os objetos (somam-se às dos móveis no VoxelShadowField). */
  shadowBoxes(): ShadowBox[] {
    const out: ShadowBox[] = []
    // Objeto escondido pelo LOD não faz sombra
    for (const inst of this.items.values()) if (inst.model.root.visible && !inst.hidden) out.push(...inst.boxes)
    return out
  }

  update(time: number, camera: THREE.Camera) {
    this.lod.update(camera.position)
    for (const inst of this.items.values()) {
      if (!inst.flames.length) continue
      this.refreshExposure(inst, time)
      for (const f of inst.flames) {
        f.update(time, camera)
        // Chama deitando com o vento (só ao ar livre): inclina no plano do sprite,
        // na componente do vento que atravessa a tela
        const m = f.mesh
        if (inst.exposure > 0.01) {
          const ws = wind.at(m.position.x, m.position.z, time)
          const ry = m.rotation.y
          const across = ws.x * Math.cos(ry) - ws.z * Math.sin(ry)
          m.rotation.z = Math.max(-0.35, Math.min(0.35, -across * 0.09 * inst.exposure))
        } else m.rotation.z = 0
      }
    }
  }

  /**
   * Abrigo do vento: `exposure(x, y, z)` (0 = sob telhado .. 1 = céu aberto),
   * definido por quem monta a cena. Reavaliado a cada poucos segundos.
   */
  exposure?: (x: number, y: number, z: number) => number

  private refreshExposure(inst: Instance, time: number) {
    if (!this.exposure || time < inst.exposureAt) return
    // Escalonado pela chave: não reavalia todos no mesmo quadro
    inst.exposureAt = time + 3 + (inst.key % 7) * 0.1
    const p = inst.model.root.position
    inst.exposure = this.exposure(p.x, p.y + 0.2, p.z)
    for (const f of inst.flex) f.exposure = inst.exposure
  }

  /**
   * Personagens com esqueleto: anima os visíveis e refaz as caixas de sombra
   * (uma por parte do corpo, no referencial do boneco) para a sombra andar junto.
   */
  animate(dt: number, time: number) {
    const step = Math.min(dt, 0.1)
    for (const inst of this.items.values()) {
      const { model } = inst
      if (!model.animate || !model.root.visible || inst.hidden) continue
      model.animate(step, time)
      model.root.updateMatrixWorld(true)
      const yaw = model.root.rotation.y
      const boxes: ShadowBox[] = []
      model.root.traverse((o) => o instanceof THREE.Mesh && !o.userData.noShadow && boxes.push(frameBox([o], yaw)))
      inst.boxes = boxes
    }
  }

  private lastBody = new WeakMap<FlexBody, THREE.Vector3>()

  /**
   * Vegetação: vento e quem passa (jogador, NPCs) vergam os arbustos.
   * A velocidade de cada corpo vem da posição do quadro anterior.
   */
  updateFlex(dt: number, time: number, bodies: readonly FlexBody[]) {
    if (dt <= 0) return
    const vel = bodies.map((b) => {
      const last = this.lastBody.get(b)
      const v = last ? new THREE.Vector2((b.position.x - last.x) / dt, (b.position.z - last.z) / dt) : new THREE.Vector2()
      // Teleporte (respawn, noclip rápido) não vira um tapa na planta
      if (v.length() > 12) v.set(0, 0)
      if (last) last.copy(b.position)
      else this.lastBody.set(b, b.position.clone())
      return v
    })
    const step = Math.min(dt, 0.1)
    for (const inst of this.items.values()) {
      // Longe (escondido pelo LOD): nem vento nem mola
      if (!inst.flex.length || !inst.model.root.visible || inst.hidden) continue
      this.refreshExposure(inst, time)
      for (const f of inst.flex) f.step(step, time, bodies, vel)
      // Sombra em tempo real: cada faixa da silhueta anda junto com o plano naquela altura
      for (const fb of inst.flexBoxes) {
        fb.plane.offsetAt((fb.min.y + fb.max.y) / 2, off)
        // Mundo → referencial girado da caixa
        const c = Math.cos(fb.box.yaw)
        const s = Math.sin(fb.box.yaw)
        const ox = c * off.x - s * off.z
        const oz = s * off.x + c * off.z
        fb.box.min.set(fb.min.x + ox, fb.min.y + off.y, fb.min.z + oz)
        fb.box.max.set(fb.max.x + ox, fb.max.y + off.y, fb.max.z + oz)
      }
    }
  }

  clear() {
    for (const inst of [...this.items.values()]) this.dispose1(inst)
    this.sources = []
  }

  serialize(): SerializedItem[] {
    const r = (v: number) => Math.round(v * 1000) / 1000
    return [...this.items.values()].map((i) => {
      const p = i.model.root.position
      return [r(p.x), r(p.y), r(p.z), r(i.model.root.rotation.y), i.def.id]
    })
  }

  load(data: SerializedItem[]) {
    this.clear()
    for (const [x, y, z, yaw, id] of data) this.add(new THREE.Vector3(x, y, z), yaw, id, true)
    this.onChange?.()
  }

  dispose() {
    this.clear()
  }

  // --- interno ---

  /** Recalcula chamas, luzes e caixas de sombra a partir da posição do modelo. */
  private place(inst: Instance) {
    const root = inst.model.root
    root.updateMatrixWorld(true)
    const pieces: THREE.Mesh[] = []
    root.traverse((o) => o instanceof THREE.Mesh && !o.userData.noShadow && pieces.push(o))
    // Muitas peças (moedas): uma caixa só, girada com o objeto. Vegetação
    // segue o caminho normal: cada plano vira caixas de silhueta, que andam
    // junto com a vergadura (flexBoxes).
    inst.flexBoxes = []
    if (pieces.length > MAX_PIECES) inst.boxes = [frameBox(pieces, root.rotation.y)]
    else
      inst.boxes = pieces.flatMap((mesh) => {
        const boxes = meshShadowBoxes(mesh)
        const plane = inst.flex.find((f) => f.target === mesh)
        if (plane) for (const box of boxes) inst.flexBoxes.push({ box, min: box.min.clone(), max: box.max.clone(), plane })
        return boxes
      })
    ;(inst.model.flames ?? []).forEach((f, i) => inst.flames[i].mesh.position.copy(root.localToWorld(new THREE.Vector3(...f.position))))
    ;(inst.model.lights ?? []).forEach((l, i) => inst.sources[i].position.copy(root.localToWorld(new THREE.Vector3(...l.position))))
  }

  private refreshSources() {
    this.sources = [...this.items.values()].filter((i) => !i.hidden).flatMap((i) => i.sources)
  }

  private dispose1(inst: Instance) {
    this.lod.removeWithin(inst.model.root)
    this.group.remove(inst.model.root)
    for (const f of inst.flames) {
      this.group.remove(f.mesh)
      f.dispose()
    }
    // Geometrias são do modelo; materiais são compartilhados
    inst.model.root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
    this.items.delete(inst.key)
  }
}
