import * as THREE from 'three'
import { parseTextureId, textures, toThreeMaps, variantSeed } from '../assets/textures'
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

export function createMaterialLibrary({ patch }: MaterialLibraryOptions = {}) {
  const cache = new Map<string, THREE.MeshLambertMaterial>()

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

  return {
    /**
     * Material de uma textura. `variant`:
     * - 'solid' (padrão): opaco;
     * - 'glass': usa o alfa da textura, visível dos dois lados e com um leve
     *   brilho próprio (vidro colorido "acende" mesmo na penumbra);
     * - 'cutout': recorte pelo alfa (pixel some ou fica), dos dois lados —
     *   folhagem em planos cruzados.
     */
    get(id: string, variant: MaterialVariant = 'solid'): THREE.MeshLambertMaterial {
      const key = variant === 'solid' ? id : `${id}#${variant}`
      let m = cache.get(key)
      if (!m) {
        // "id:n" = variante n da textura (mesma receita, outra seed)
        const { base, variant: v } = parseTextureId(id)
        const def = textures.find((t) => t.id === base)
        if (def) {
          const { map, normalMap } = toThreeMaps(def, variantSeed(def, v))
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
    },
    dispose() {
      cache.forEach((m) => {
        m.map?.dispose()
        m.normalMap?.dispose()
        m.dispose()
      })
      cache.clear()
    },
  }
}
