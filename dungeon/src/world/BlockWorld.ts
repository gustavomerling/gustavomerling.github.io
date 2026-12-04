import * as THREE from 'three'
import { resolveTextureId } from '../assets/textures'
import type { MaterialLibrary } from '../engine/materials'
import { OCCLUSION_LEVELS } from '../engine/vertexOcclusion'

export type Cell = readonly [number, number, number]

/**
 * Alturas dos 4 cantos do topo de um bloco, 0..1 (fração do bloco), na ordem
 * (x0,z0), (x1,z0), (x1,z1), (x0,z1). Bloco sem forma = [1,1,1,1].
 * Dois cantos baixos fazem uma rampa; um, uma quina; vários blocos com
 * cantos compartilhados, uma colina.
 */
export type CornerHeights = readonly [number, number, number, number]

export interface SerializedWorld {
  v: 1
  /** 5º elemento opcional: alturas dos cantos (blocos de terreno). */
  blocks: ([number, number, number, string] | [number, number, number, string, CornerHeights])[]
}

export interface OccupancyListener {
  setSolid(x: number, y: number, z: number, solid: boolean): void
  /** Forma do topo de um bloco sólido (null = cubo cheio). */
  setShape?(x: number, y: number, z: number, corners: CornerHeights | null): void
  clearAll(): void
}

/** Índice do canto (cx, cz ∈ {0,1}) em CornerHeights. */
const cornerIndex = (cx: number, cz: number) => (cz === 0 ? (cx === 0 ? 0 : 1) : cx === 0 ? 3 : 2)

/** Altura (0..1) do topo do bloco no ponto (u, v) ∈ [0,1]² — bilinear, igual ao shader e à colisão. */
export function shapeHeight(h: CornerHeights, u: number, v: number) {
  return (h[0] * (1 - u) + h[1] * u) * (1 - v) + (h[3] * (1 - u) + h[2] * u) * v
}

export interface BlockHit {
  cell: Cell
  normal: Cell
  distance: number
}

/** Lado do chunk em blocos. */
const CHUNK = 16

const keyOf = (x: number, y: number, z: number) => `${x},${y},${z}`
const chunkOf = (v: number) => Math.floor(v / CHUNK)
const chunkKeyOf = (x: number, y: number, z: number) => `${chunkOf(x)},${chunkOf(y)},${chunkOf(z)}`

/**
 * As 6 faces do cubo unitário: normal + 4 cantos (inf-esq, inf-dir, sup-dir, sup-esq,
 * vistos de fora) — assim a textura fica "em pé" nas paredes.
 */
const FACES: { n: Cell; corners: Cell[] }[] = [
  { n: [1, 0, 0], corners: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]] },
  { n: [-1, 0, 0], corners: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] },
  { n: [0, 1, 0], corners: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]] },
  { n: [0, -1, 0], corners: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { n: [0, 0, 1], corners: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
  { n: [0, 0, -1], corners: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]] },
]
const UVS = [0, 0, 1, 0, 1, 1, 0, 1]

interface Chunk {
  blocks: Map<string, { x: number; y: number; z: number; tex: string }>
  mesh: THREE.Mesh | null
  dirty: boolean
}

/**
 * Mundo de blocos 1×1×1 numa grade. A célula (x,y,z) ocupa [x,x+1]×[y,y+1]×[z,z+1].
 *
 * Renderização: blocos agrupados em chunks de 16³; cada chunk vira UMA malha
 * (um grupo por textura), e faces encostadas em outro bloco são descartadas.
 * Mudanças só marcam o chunk como sujo; `update()` reconstrói antes do render.
 */
export class BlockWorld {
  readonly group = new THREE.Group()
  private blocks = new Map<string, string>()
  /** Topo com forma (terreno); ausente = cubo cheio. */
  private shapes = new Map<string, CornerHeights>()
  private chunks = new Map<string, Chunk>()
  private materials: MaterialLibrary
  onChange?: () => void
  /** Recebe cada mudança de ocupação (ex.: VoxelShadowField). */
  occupancy?: OccupancyListener

  constructor(materials: MaterialLibrary) {
    this.materials = materials
  }

  get count() {
    return this.blocks.size
  }

  get chunkCount() {
    return this.chunks.size
  }

  get(x: number, y: number, z: number): string | null {
    return this.blocks.get(keyOf(x, y, z)) ?? null
  }

  isSolid = (x: number, y: number, z: number) => this.blocks.has(keyOf(x, y, z))

  /** Forma do topo do bloco (null = cubo cheio ou sem bloco). */
  shapeOf(x: number, y: number, z: number): CornerHeights | null {
    return this.shapes.get(keyOf(x, y, z)) ?? null
  }

  /**
   * Dá forma ao topo de um bloco existente (null = volta a ser cubo).
   * O bloco de baixo deve ser cheio e os cantos compartilhados com os
   * vizinhos devem bater (ver world/terrain), senão aparecem frestas.
   */
  setShape(x: number, y: number, z: number, corners: CornerHeights | null, silent = false) {
    const k = keyOf(x, y, z)
    if (!this.blocks.has(k)) return
    const full = !corners || corners.every((h) => h >= 1)
    if (full) this.shapes.delete(k)
    else this.shapes.set(k, corners.map((h) => Math.max(0, Math.min(1, h))) as unknown as CornerHeights)
    this.occupancy?.setShape?.(x, y, z, full ? null : this.shapes.get(k)!)
    this.markDirty(x, y, z)
    if (!silent) this.onChange?.()
  }

  /**
   * Para a colisão: se a célula é um bloco COM forma, a maior altura (mundo)
   * do topo sobre o retângulo [x0,x1]×[z0,z1]; senão null (cubo cheio ou vazio:
   * use isSolid). O máximo de uma bilinear num retângulo fica num dos cantos dele.
   */
  cellTop(x: number, y: number, z: number, x0: number, x1: number, z0: number, z1: number): number | null {
    const h = this.shapes.get(keyOf(x, y, z))
    if (!h) return null
    const u0 = Math.max(0, x0 - x)
    const u1 = Math.min(1, x1 - x)
    const v0 = Math.max(0, z0 - z)
    const v1 = Math.min(1, z1 - z)
    return y + Math.max(shapeHeight(h, u0, v0), shapeHeight(h, u1, v0), shapeHeight(h, u1, v1), shapeHeight(h, u0, v1))
  }

  /** Coloca (tex) ou remove (null) um bloco. Retorna o que havia antes. */
  set(x: number, y: number, z: number, tex: string | null, silent = false): string | null {
    const k = keyOf(x, y, z)
    const prev = this.blocks.get(k) ?? null
    if (prev === tex) return tex
    // Bloco removido ou trocado perde a forma
    if (this.shapes.delete(k)) this.occupancy?.setShape?.(x, y, z, null)

    const ck = chunkKeyOf(x, y, z)
    let chunk = this.chunks.get(ck)
    if (tex) {
      this.blocks.set(k, tex)
      if (!chunk) {
        chunk = { blocks: new Map(), mesh: null, dirty: true }
        this.chunks.set(ck, chunk)
      }
      chunk.blocks.set(k, { x, y, z, tex })
    } else {
      this.blocks.delete(k)
      chunk?.blocks.delete(k)
    }
    if ((prev === null) !== (tex === null)) this.occupancy?.setSolid(x, y, z, tex !== null)
    this.markDirty(x, y, z)
    if (!silent) this.onChange?.()
    return prev
  }

  /**
   * Marca o chunk do bloco e, se estiver na borda, os vizinhos — inclusive na
   * diagonal, porque a oclusão dos cantos olha os 26 blocos em volta.
   */
  private markDirty(x: number, y: number, z: number) {
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++)
        for (let dz = -1; dz <= 1; dz++) {
          const c = this.chunks.get(chunkKeyOf(x + dx, y + dy, z + dz))
          if (c) c.dirty = true
        }
  }

  /** Reconstrói as malhas dos chunks sujos. Chame uma vez por frame, antes de renderizar. */
  update(): boolean {
    let rebuilt = false
    for (const [ck, chunk] of this.chunks) {
      if (!chunk.dirty) continue
      chunk.dirty = false
      rebuilt = true
      if (chunk.mesh) {
        this.group.remove(chunk.mesh)
        chunk.mesh.geometry.dispose()
        chunk.mesh = null
      }
      if (chunk.blocks.size === 0) {
        this.chunks.delete(ck)
        continue
      }
      chunk.mesh = this.buildChunkMesh(chunk)
      if (chunk.mesh) this.group.add(chunk.mesh)
    }
    return rebuilt
  }

  /**
   * Quantos vizinhos (0..3) fecham um canto de face: os dois blocos laterais e o
   * diagonal, na camada logo à frente da face. Dois laterais = canto fechado (3).
   */
  private cornerOcclusion(x: number, y: number, z: number, n: Cell, corner: Cell): number {
    // Eixos tangentes à face; o canto aponta para -1 ou +1 em cada um
    const axes = [0, 1, 2].filter((a) => n[a] === 0)
    const base = [x + n[0], y + n[1], z + n[2]]
    const at = (da: number, db: number) => {
      const p = [...base]
      p[axes[0]] += da
      p[axes[1]] += db
      return this.isSolid(p[0], p[1], p[2]) ? 1 : 0
    }
    const sa = corner[axes[0]] ? 1 : -1
    const sb = corner[axes[1]] ? 1 : -1
    const s1 = at(sa, 0)
    const s2 = at(0, sb)
    if (s1 && s2) return 3
    return s1 + s2 + at(sa, sb)
  }

  /**
   * A face aparece? Cubo encostado em cubo some, como antes. Com formas:
   * a lateral só some se o vizinho for pelo menos tão alto nos dois cantos
   * da aresta (rampa encostada em rampa igual: some; cubo ao lado de rampa
   * mais baixa: aparece).
   */
  private faceVisible(x: number, y: number, z: number, shape: CornerHeights | null, f: { n: Cell; corners: Cell[] }) {
    const nx = x + f.n[0]
    const ny = y + f.n[1]
    const nz = z + f.n[2]
    if (!this.isSolid(nx, ny, nz)) return true
    const other = this.shapes.get(keyOf(nx, ny, nz)) ?? null
    // Em cima: topo com forma fica visível mesmo com bloco em cima (fresta)
    if (f.n[1] === 1) return shape !== null
    // Embaixo: o fundo é sempre cheio; só aparece se o de baixo tiver forma
    if (f.n[1] === -1) return other !== null
    if (!other) return false
    // Lateral: compara as alturas nos dois cantos de cima da aresta
    for (const c of f.corners) {
      if (!c[1]) continue
      const own = shape ? shape[cornerIndex(c[0], c[2])] : 1
      const theirs = other[cornerIndex(x + c[0] - nx, z + c[2] - nz)]
      if (theirs < own - 1e-6) return true
    }
    return false
  }

  private buildChunkMesh(chunk: Chunk): THREE.Mesh | null {
    // Faces visíveis agrupadas por textura
    const byTex = new Map<string, { pos: number[]; nor: number[]; uv: number[]; occ: number[]; flip: boolean[] }>()
    for (const b of chunk.blocks.values()) {
      const shape = this.shapes.get(keyOf(b.x, b.y, b.z)) ?? null
      // Altura (0..1) do topo num canto do bloco
      const top = (cx: number, cz: number) => (shape ? shape[cornerIndex(cx, cz)] : 1)
      for (const f of FACES) {
        if (!this.faceVisible(b.x, b.y, b.z, shape, f)) continue
        let buf = byTex.get(b.tex)
        if (!buf) byTex.set(b.tex, (buf = { pos: [], nor: [], uv: [], occ: [], flip: [] }))
        const isTop = f.n[1] === 1
        // Topo inclinado: normal da rampa (média das inclinações em x e z)
        let nx = f.n[0]
        let ny = f.n[1]
        let nz = f.n[2]
        if (shape && isTop) {
          const sx = (shape[1] + shape[2] - shape[0] - shape[3]) / 2
          const sz = (shape[2] + shape[3] - shape[0] - shape[1]) / 2
          const l = Math.hypot(sx, 1, sz)
          nx = -sx / l
          ny = 1 / l
          nz = -sz / l
        }
        const ao: number[] = []
        const hs: number[] = []
        for (const c of f.corners) {
          const h = c[1] ? top(c[0], c[2]) : 0
          hs.push(h)
          buf.pos.push(b.x + c[0], b.y + h, b.z + c[2])
          buf.nor.push(nx, ny, nz)
          ao.push(this.cornerOcclusion(b.x, b.y, b.z, f.n, c))
        }
        buf.occ.push(...ao.map((n) => OCCLUSION_LEVELS[n]))
        if (shape && isTop) {
          // Topo torto: dobra na diagonal cujos cantos têm altura mais parecida
          // (quina = um triângulo plano + um inclinado, sem "telhado" torto)
          buf.flip.push(Math.abs(hs[1] - hs[3]) < Math.abs(hs[0] - hs[2]))
        } else {
          // Diagonal do quad ligando os cantos mais escuros: o degradê fica simétrico
          // (com a outra diagonal aparece uma "dobra" clara/escura torta)
          buf.flip.push(ao[0] + ao[2] < ao[1] + ao[3])
        }
        // Laterais cortadas: a textura é cortada junto (não espremida)
        if (shape && f.n[1] === 0) buf.uv.push(0, 0, 1, 0, 1, hs[2], 0, hs[3])
        else buf.uv.push(...UVS)
      }
    }
    if (byTex.size === 0) return null

    const pos: number[] = []
    const nor: number[] = []
    const uv: number[] = []
    const occ: number[] = []
    const index: number[] = []
    const geometry = new THREE.BufferGeometry()
    const mats: THREE.Material[] = []
    for (const [tex, buf] of byTex) {
      const start = index.length
      const base = pos.length / 3
      const quads = buf.pos.length / 12
      for (let q = 0; q < quads; q++) {
        const v = base + q * 4
        if (buf.flip[q]) index.push(v, v + 1, v + 3, v + 1, v + 2, v + 3)
        else index.push(v, v + 1, v + 2, v, v + 2, v + 3)
      }
      pos.push(...buf.pos)
      nor.push(...buf.nor)
      uv.push(...buf.uv)
      occ.push(...buf.occ)
      geometry.addGroup(start, quads * 6, mats.length)
      mats.push(this.materials.get(tex))
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3))
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    geometry.setAttribute('occlusion', new THREE.Float32BufferAttribute(occ, 1))
    geometry.setIndex(index)
    geometry.computeBoundingSphere()

    const mesh = new THREE.Mesh(geometry, mats)
    mesh.matrixAutoUpdate = false
    return mesh
  }

  /** Raycast contra os blocos: célula atingida e normal da face. */
  raycast(raycaster: THREE.Raycaster): BlockHit | null {
    const hit = raycaster.intersectObjects(this.group.children, false)[0]
    if (!hit?.face) return null
    const n = hit.face.normal
    const normal: Cell = [Math.round(n.x), Math.round(n.y), Math.round(n.z)]
    // Recua um pouco pela normal real para cair dentro do bloco atingido
    // (meio bloco pularia para o bloco de baixo num topo inclinado)
    const cell: Cell = [
      Math.floor(hit.point.x - n.x * 0.01),
      Math.floor(hit.point.y - n.y * 0.01),
      Math.floor(hit.point.z - n.z * 0.01),
    ]
    return { cell, normal, distance: hit.distance }
  }

  clear() {
    for (const c of this.chunks.values()) c.mesh?.geometry.dispose()
    this.chunks.clear()
    this.blocks.clear()
    this.shapes.clear()
    this.group.clear()
    this.occupancy?.clearAll()
  }

  serialize(): SerializedWorld {
    const blocks: SerializedWorld['blocks'] = []
    for (const [k, tex] of this.blocks) {
      const [x, y, z] = k.split(',').map(Number)
      const shape = this.shapes.get(k)
      blocks.push(shape ? [x, y, z, tex, shape] : [x, y, z, tex])
    }
    return { v: 1, blocks }
  }

  load(data: SerializedWorld) {
    this.clear()
    for (const [x, y, z, tex, shape] of data.blocks) {
      this.set(x, y, z, resolveTextureId(tex), true)
      if (shape) this.setShape(x, y, z, shape, true)
    }
    this.onChange?.()
  }

  dispose() {
    this.clear()
  }
}
