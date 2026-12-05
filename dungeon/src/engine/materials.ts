import * as THREE from 'three'
import { DEFAULT_RELIEF, parseTextureId, renderMaps, textures, variantSeed } from '../assets/textures'
import {
  BLEND_EDGES,
  composeBlend,
  makeBlendSource,
  type BlendEdge,
  type BlendEdges,
  type BlendMaps,
  type BlendSkirt,
  type BlendSource,
} from './textureBlend'
import { patchVertexOcclusion } from './vertexOcclusion'

/**
 * Cache de materiais por id de textura. Id desconhecido => o clássico
 * xadrez roxo/preto de "textura faltando".
 */
export type MaterialLibrary = ReturnType<typeof createMaterialLibrary>

export type MaterialVariant = 'solid' | 'glass' | 'cutout'

export interface MaterialLibraryOptions {
  /** Chamado uma vez para cada material criado (ex.: injetar sombras de voxel). */
  patch?: (material: THREE.MeshLambertMaterial) => void
}

/** Mesclas em cache (cada uma é uma combinação composta em canvas). Acima disso, sem mescla. */
const MAX_BLENDS = 512
/** ms de composição síncrona por tarefa (edição de bloco: aparece na hora). */
const SYNC_BUDGET = 8
/** ms por fatia da fila (carga do mapa: compõe aos poucos, sem travar). */
const SLICE_BUDGET = 6
/** Franja quantizada em 1/8 de bloco (menos combinações distintas). */
const quant = (h: number) => Math.round(h * 8) / 8

export function createMaterialLibrary({ patch }: MaterialLibraryOptions = {}) {
  const cache = new Map<string, THREE.MeshLambertMaterial>()
  const blends = new Map<string, THREE.MeshLambertMaterial>()
  /** Altura crua de cada textura (do renderMaps), para a mescla. */
  const heights = new Map<string, Float32Array>()
  /** Texels prontos por "id@tamanho" (lidos do canvas uma vez só). */
  const sources = new Map<string, BlendSource>()

  // Fila de composições: o material nasce com a textura pura e troca o mapa quando fica pronto
  const queue: (() => void)[] = []
  let pump: ReturnType<typeof setTimeout> | null = null
  let syncSpent = 0
  let syncReset = false

  const missing = () => {
    const c = document.createElement('canvas')
    c.width = c.height = 16
    const ctx = c.getContext('2d')!
    for (let y = 0; y < 2; y++)
      for (let x = 0; x < 2; x++) {
        ctx.fillStyle = (x + y) % 2 ? '#000' : '#f0f'
        ctx.fillRect(x * 8, y * 8, 8, 8)
      }
    const t = new THREE.CanvasTexture(c)
    t.magFilter = t.minFilter = THREE.NearestFilter
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }

  const canvasTexture = (canvas: HTMLCanvasElement, colorSpace: THREE.ColorSpace) => {
    const t = new THREE.CanvasTexture(canvas)
    t.magFilter = t.minFilter = THREE.NearestFilter
    t.generateMipmaps = false
    t.colorSpace = colorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    return t
  }

  /**
   * Material de uma textura. `variant`:
   * - 'solid' (padrão): opaco;
   * - 'glass': usa o alfa da textura, visível dos dois lados e com um leve
   *   brilho próprio (vidro colorido "acende" mesmo na penumbra);
   * - 'cutout': recorte pelo alfa (pixel some ou fica), dos dois lados —
   *   folhagem em planos cruzados.
   */
  const get = (id: string, variant: MaterialVariant = 'solid'): THREE.MeshLambertMaterial => {
    const key = variant === 'solid' ? id : `${id}#${variant}`
    let m = cache.get(key)
    if (!m) {
      // "id:n" = variante n da textura (mesma receita, outra seed)
      const { base, variant: v } = parseTextureId(id)
      const def = textures.find((t) => t.id === base)
      if (def) {
        // Mesmo que toThreeMaps, mas guardando a altura (usada nas mesclas)
        const maps = renderMaps(def, variantSeed(def, v))
        heights.set(id, maps.height)
        const map = canvasTexture(maps.color, THREE.SRGBColorSpace)
        const normalMap = (def.relief ?? DEFAULT_RELIEF) > 0 ? canvasTexture(maps.normal, THREE.NoColorSpace) : null
        m = new THREE.MeshLambertMaterial({ map, normalMap })
        if (variant === 'glass') {
          m.transparent = true
          m.depthWrite = false
          m.side = THREE.DoubleSide
          m.emissive.set(0xffffff)
          m.emissiveMap = map
          m.emissiveIntensity = 0.3
        } else if (variant === 'cutout') {
          m.alphaTest = 0.5
          m.side = THREE.DoubleSide
        }
      } else m = new THREE.MeshLambertMaterial({ map: missing() })
      // Quem acerta a superfície (espada, flecha) quer saber de que é feita
      m.userData.textureId = id
      patchVertexOcclusion(m)
      patch?.(m)
      cache.set(key, m)
    }
    return m
  }

  const mapsOf = (m: THREE.MeshLambertMaterial): BlendMaps => ({
    color: m.map!.image as HTMLCanvasElement,
    normal: (m.normalMap?.image as HTMLCanvasElement) ?? null,
  })

  const sourceOf = (id: string, size: number) => {
    const k = `${id}@${size}`
    let s = sources.get(k)
    if (!s) {
      const m = get(id)
      sources.set(k, (s = makeBlendSource(mapsOf(m), heights.get(id) ?? null, size)))
    }
    return s
  }

  const runTimed = (job: () => void) => {
    const t0 = performance.now()
    job()
    return performance.now() - t0
  }

  const pumpQueue = () => {
    pump = null
    const t0 = performance.now()
    while (queue.length && performance.now() - t0 < SLICE_BUDGET) queue.shift()!()
    if (queue.length) pump = setTimeout(pumpQueue, 0)
  }

  /** Compõe já, se sobra orçamento nesta tarefa; senão, entra na fila. */
  const schedule = (job: () => void) => {
    if (syncSpent < SYNC_BUDGET && !queue.length) {
      syncSpent += runTimed(job)
      if (!syncReset) {
        syncReset = true
        setTimeout(() => {
          syncSpent = 0
          syncReset = false
        }, 0)
      }
      return
    }
    queue.push(job)
    pump ??= setTimeout(pumpQueue, 0)
  }

  /**
   * Material da textura `id` mesclada com os vizinhos de cada borda/canto do
   * quad (ex.: grama dissolvendo em terra) e, opcionalmente, com a franja de
   * grama no alto de uma lateral. Sem vizinhos, é o material normal.
   */
  const blend = (id: string, edges: BlendEdges): THREE.MeshLambertMaterial => {
    const baseId = parseTextureId(id).base
    // Agrupa por textura vizinha: cada uma vira UMA camada com várias bordas
    const byId = new Map<string, BlendEdge[]>()
    for (const e of BLEND_EDGES) {
      const n = edges[e]
      if (!n || parseTextureId(n).base === baseId) continue
      let list = byId.get(n)
      if (!list) byId.set(n, (list = []))
      list.push(e)
    }
    const s = edges.skirt
    const skirt: BlendSkirt | null =
      s && parseTextureId(s.id).base !== baseId ? { id: s.id, left: quant(s.left), right: quant(s.right) } : null
    if (!byId.size && !skirt) return get(id)
    const layers = [...byId].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    const key =
      `${id}|${layers.map(([n, es]) => `${n}:${es.join('')}`).join(',')}` +
      (skirt ? `|~${skirt.id}@${skirt.left},${skirt.right}` : '')
    const hit = blends.get(key)
    if (hit) return hit
    // Orçamento estourado: fica a textura pura (a mescla é só um enfeite)
    if (blends.size >= MAX_BLENDS) return get(id)
    const base = get(id)
    // Nasce com os mapas da textura pura (mesma estrutura de shader: trocar depois não recompila)
    const m = new THREE.MeshLambertMaterial({ map: base.map, normalMap: base.normalMap })
    m.userData.textureId = id
    patchVertexOcclusion(m)
    patch?.(m)
    blends.set(key, m)
    schedule(() => {
      if (blends.get(key) !== m) return
      const size = (base.map!.image as HTMLCanvasElement).width
      const out = composeBlend(
        baseId,
        sourceOf(id, size),
        layers.map(([n, es]) => ({ id: parseTextureId(n).base, edges: es, src: sourceOf(n, size) })),
        skirt ? { ...skirt, src: sourceOf(skirt.id, size) } : null,
        base.normalMap !== null,
      )
      m.map = canvasTexture(out.color, THREE.SRGBColorSpace)
      if (out.normal) m.normalMap = canvasTexture(out.normal, THREE.NoColorSpace)
      m.userData.ownsMaps = true
    })
    return m
  }

  const dispose = () => {
    queue.length = 0
    if (pump) clearTimeout(pump)
    pump = null
    cache.forEach((m) => {
      m.map?.dispose()
      m.normalMap?.dispose()
      m.dispose()
    })
    cache.clear()
    blends.forEach((m) => {
      // Mescla ainda na fila usa os mapas da textura pura (já liberados acima)
      if (m.userData.ownsMaps) {
        m.map?.dispose()
        m.normalMap?.dispose()
      }
      m.dispose()
    })
    blends.clear()
    heights.clear()
    sources.clear()
  }

  return { get, blend, dispose }
}
