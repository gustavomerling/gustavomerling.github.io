import * as THREE from 'three'
import type { MaterialSource } from '../assets/furniture/types'
import { findProp, type PropDef } from '../assets/props'
import { Billboard } from '../engine/Billboard'
import type { LightSource } from '../engine/LightPool'
import { createMaterialLibrary, type MaterialLibrary } from '../engine/materials'
import { Mirror } from '../engine/Mirror'
import type { Cell } from './BlockWorld'

/** [x, y, z, nx, ny, nz, propId] — célula do bloco de apoio + normal da face. */
export type SerializedProp = [number, number, number, number, number, number, string]

interface PropInstance {
  def: PropDef
  cell: Cell
  normal: Cell
  /** O que está no grupo: o mesh do billboard ou a raiz do modelo 3D. */
  object: THREE.Mesh
  billboard?: Billboard
  mirror?: Mirror
  source?: LightSource
}

/** Regras de "só reflete quando olhamos para ele". */
export interface MirrorSettings {
  /** Distância máxima (m) do olho ao espelho para refletir. */
  maxDistance: number
  /** Quantos espelhos (os mais próximos) podem ser redesenhados por quadro. */
  maxPerFrame: number
  /** Redesenha cada espelho a cada N chamadas de updateMirrors (1 = todo quadro). */
  interval: number
}

/**
 * Props presos em faces de blocos. Cada face aceita no máximo um prop;
 * a chave é "célula|normal".
 */
export class PropLayer {
  readonly group = new THREE.Group()
  private items = new Map<string, PropInstance>()
  private sources: LightSource[] = []
  onChange?: () => void

  /** Materiais dos props com modelo 3D (espelho). Sem isso, usa uma biblioteca própria (sem sombras de voxel). */
  private material: MaterialSource
  private ownMaterials: MaterialLibrary | null = null

  /**
   * Ponto da superfície para (célula, normal) quando não é a face de um bloco
   * (tronco de árvore). null = face do bloco, como sempre.
   */
  faceOf?: (cell: Cell, normal: Cell) => THREE.Vector3 | null

  // Cada espelho redesenhado é uma passada extra da cena inteira: 1 por quadro
  // a cada 2 quadros já é indistinguível a olho nu.
  readonly mirrorSettings: MirrorSettings = { maxDistance: 9, maxPerFrame: 1, interval: 2 }
  /**
   * Ganchos em volta dos reflexos de um quadro (chamados só se algum espelho
   * for redesenhado): ex.: mostrar a cabeça do jogador antes e escondê-la depois.
   * Um par por quadro, envolvendo todos os espelhos desenhados nele.
   */
  beforeMirror?: () => void
  afterMirror?: () => void
  /** Espelhos redesenhados no último updateMirrors (diagnóstico). */
  mirrorsRendered = 0
  private mirrorFrame = 0

  constructor(material?: MaterialSource) {
    this.material =
      material ??
      ((id, variant) => {
        this.ownMaterials ??= createMaterialLibrary()
        return this.ownMaterials.get(id, variant)
      })
  }

  static key(cell: Cell, normal: Cell) {
    return `${cell.join(',')}|${normal.join(',')}`
  }

  get count() {
    return this.items.size
  }

  /** Fontes de luz ativas, para o LightPool. */
  get lightSources(): LightSource[] {
    return this.sources
  }

  get(cell: Cell, normal: Cell): string | null {
    return this.items.get(PropLayer.key(cell, normal))?.def.id ?? null
  }

  /** Coloca (propId) ou remove (null). Retorna o que havia antes. */
  set(cell: Cell, normal: Cell, propId: string | null, silent = false): string | null {
    const k = PropLayer.key(cell, normal)
    const prev = this.items.get(k)
    if ((prev?.def.id ?? null) === propId) return propId

    if (prev) {
      this.group.remove(prev.object)
      if (prev.billboard) this.group.remove(prev.billboard.mesh)
      disposeInstance(prev)
      this.items.delete(k)
    }
    const def = propId ? findProp(propId) : undefined
    if (def) {
      const t = placement(def, cell, normal, this.faceOf?.(cell, normal))
      let object: THREE.Mesh
      let billboard: Billboard | undefined
      let mirror: Mirror | undefined
      let phase = Math.random()
      let flameLocal: THREE.Vector3 | undefined
      if (def.model) {
        const model = def.model(this.material)
        object = model.root
        // Frente do modelo (+Z) para a normal da face
        object.rotation.y = Math.atan2(normal[0], normal[2])
        if (model.mirror) mirror = new Mirror(model.mirror.surface, model.mirror.width, model.mirror.height)
        if (model.flame) {
          billboard = new Billboard(model.flame.sprite, model.flame.size[0], model.flame.size[1])
          flameLocal = model.flame.position
          phase = billboard.phase
        }
      } else {
        billboard = new Billboard(def.sprite, def.size[0], def.size[1])
        object = billboard.mesh
        phase = billboard.phase
      }
      object.position.copy(t.center)
      object.userData.prop = { cell, normal } satisfies { cell: Cell; normal: Cell }
      this.group.add(object)
      object.updateMatrixWorld(true)
      // Chama de modelo 3D: billboard solto no grupo (gira sozinho para a câmera)
      let lightAt = t.center.clone().add(new THREE.Vector3(0, def.light?.offsetY ?? 0, 0))
      if (billboard && billboard.mesh !== object) {
        const flame = object.localToWorld(flameLocal ?? new THREE.Vector3())
        billboard.mesh.position.copy(flame)
        billboard.mesh.userData.prop = object.userData.prop
        billboard.mesh.userData.flame = true
        this.group.add(billboard.mesh)
        lightAt = flame.clone().add(new THREE.Vector3(0, 0.05, 0))
      }
      const source = def.light ? { position: lightAt, light: def.light, phase } : undefined
      this.items.set(k, { def, cell, normal, object, billboard, mirror, source })
    }
    this.sources = [...this.items.values()].flatMap((i) => (i.source ? [i.source] : []))
    if (!silent) this.onChange?.()
    return prev?.def.id ?? null
  }

  /** Dado um objeto atingido por raycast, qual prop é? */
  identify(obj: THREE.Object3D): { cell: Cell; normal: Cell; def: PropDef } | null {
    const info = obj.userData.prop as { cell: Cell; normal: Cell } | undefined
    if (!info) return null
    const item = this.items.get(PropLayer.key(info.cell, info.normal))
    return item ? { cell: item.cell, normal: item.normal, def: item.def } : null
  }

  update(time: number, camera: THREE.Camera) {
    for (const i of this.items.values()) i.billboard?.update(time, camera)
  }

  /**
   * Reflexos dos espelhos. Chamar uma vez por quadro, ANTES do render principal
   * (depois de posicionar câmera, corpo, monstros etc., para o reflexo sair do
   * mesmo quadro). Só redesenha espelhos no frustum, de frente para a câmera e
   * a até `mirrorSettings.maxDistance`; no máximo `maxPerFrame` (os mais
   * próximos). Os demais visíveis mostram o último reflexo; os outros, vidro escuro.
   */
  updateMirrors(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.mirrorsRendered = 0
    const frame = ++this.mirrorFrame
    const mirrors: Mirror[] = []
    for (const i of this.items.values()) if (i.mirror) mirrors.push(i.mirror)
    if (mirrors.length === 0) return

    scene.updateMatrixWorld()
    if (!camera.parent) camera.updateMatrixWorld()
    _proj.multiplyMatrices(camera.projectionMatrix, _inv.copy(camera.matrixWorld).invert())
    _frustum.setFromProjectionMatrix(_proj)
    _eye.setFromMatrixPosition(camera.matrixWorld)

    const { maxDistance, maxPerFrame, interval } = this.mirrorSettings
    const visible: { m: Mirror; d: number }[] = []
    for (const m of mirrors) {
      const d = m.visibleFrom(_eye, _frustum, maxDistance)
      if (d < 0) m.showReflection(false)
      else visible.push({ m, d })
    }
    visible.sort((a, b) => a.d - b.d)

    let hooked = false
    try {
      visible.forEach(({ m }, idx) => {
        const due = m.lastFrame < 0 || frame - m.lastFrame >= Math.max(1, interval)
        if (idx < maxPerFrame && due) {
          if (!hooked) {
            hooked = true
            this.beforeMirror?.()
          }
          if (m.render(renderer, scene, camera)) {
            m.lastFrame = frame
            this.mirrorsRendered++
          }
        }
        // Fora do orçamento: fica com o último reflexo (ou vidro escuro, se nunca refletiu)
        m.showReflection(true)
      })
    } finally {
      if (hooked) this.afterMirror?.()
    }
  }

  clear() {
    for (const i of this.items.values()) disposeInstance(i)
    this.items.clear()
    this.group.clear()
    this.sources = []
  }

  serialize(): SerializedProp[] {
    return [...this.items.values()].map((i) => [...i.cell, ...i.normal, i.def.id] as SerializedProp)
  }

  load(data: SerializedProp[]) {
    this.clear()
    for (const [x, y, z, nx, ny, nz, id] of data) this.set([x, y, z], [nx, ny, nz], id, true)
    this.onChange?.()
  }

  dispose() {
    this.clear()
    this.ownMaterials?.dispose()
    this.ownMaterials = null
  }
}

const _proj = new THREE.Matrix4()
const _inv = new THREE.Matrix4()
const _frustum = new THREE.Frustum()
const _eye = new THREE.Vector3()

/** Libera o que é da instância (geometrias, render target); materiais da biblioteca ficam. */
function disposeInstance(i: PropInstance) {
  i.billboard?.dispose()
  if (i.billboard?.mesh === i.object) return
  i.mirror?.dispose()
  i.object.traverse((o) => {
    if (o instanceof THREE.Mesh) o.geometry.dispose()
  })
}

/** Onde o sprite fica, dado o bloco de apoio e a face. */
export function placement(def: PropDef, cell: Cell, normal: Cell, surface?: THREE.Vector3 | null) {
  const [nx, ny, nz] = normal
  // Centro da face (ou o ponto dado: casca de tronco)
  const face = surface?.clone() ?? new THREE.Vector3(cell[0] + 0.5 + nx * 0.5, cell[1] + 0.5 + ny * 0.5, cell[2] + 0.5 + nz * 0.5)
  const [, h] = def.size
  const center = face.clone()
  if (def.mount === 'wall') center.add(new THREE.Vector3(nx, 0, nz).multiplyScalar(def.wallOffset ?? 0.2)).add(new THREE.Vector3(0, 0.05, 0))
  else if (def.mount === 'ceiling') center.y -= h / 2
  else center.y += h / 2
  return { center }
}
